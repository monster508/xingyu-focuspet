'use strict';

const fs = require('fs');
const path = require('path');
const { app, BrowserWindow, Tray, Menu, ipcMain, session, shell, nativeImage } = require('electron');
const {
  normalizeOrigin,
  readJsonSafe,
  atomicWriteJsonSync,
  pickSessionToken,
  syncCloudPetOnce,
  clearPetSessionArtifacts,
  PetChildManager,
} = require('./pet-sync.cjs');

const PARTITION = 'persist:xingyu';
const CLIENT_CONFIG_NAME = 'client-config.json';
const PACKAGED_CLOUD_CONFIG_NAME = 'cloud-config.json';

let isQuitting = false;
let quittingCleaned = false;
let mainWindow = null;
let setupWindow = null;
let tray = null;
let syncTimer = null;
let statusTimer = null;
let syncInFlight = false;
let lastGoodSyncAt = 0;
let lastSyncMessage = '等待连接';
let activeSessionKey = null;
let lastSpawnAttemptAt = 0;

const petManager = new PetChildManager({
  logger: (msg) => {
    if (process.env.FOCUSPET_DEBUG_LOG === '1') console.log('[pet]', msg);
  },
  onExit: () => {
    lastSpawnAttemptAt = Date.now();
    refreshTrayMenuSoon();
  },
});

function clientConfigPath() {
  return path.join(app.getPath('userData'), CLIENT_CONFIG_NAME);
}

function readClientConfig() {
  const raw = readJsonSafe(clientConfigPath(), {}) || {};
  return {
    cloudOrigin: typeof raw.cloudOrigin === 'string' ? raw.cloudOrigin : '',
    petEnabled: raw.petEnabled !== false,
  };
}

function writeClientConfig(patch) {
  const next = Object.assign(readClientConfig(), patch);
  atomicWriteJsonSync(clientConfigPath(), next, 0o600);
  return next;
}

function packagedDefaultOrigin() {
  const candidates = [];
  if (process.resourcesPath) candidates.push(path.join(process.resourcesPath, PACKAGED_CLOUD_CONFIG_NAME));
  candidates.push(path.join(__dirname, '..', PACKAGED_CLOUD_CONFIG_NAME));
  for (const p of candidates) {
    const obj = readJsonSafe(p, null);
    if (obj && typeof obj.cloudOrigin === 'string' && obj.cloudOrigin.trim()) {
      try { return normalizeOrigin(obj.cloudOrigin); } catch {}
    }
  }
  return '';
}

function effectiveOrigin(cfg = readClientConfig()) {
  const envRaw = String(process.env.FOCUSPET_CLOUD_ORIGIN || '').trim();
  if (envRaw) {
    try { return normalizeOrigin(envRaw); } catch {}
  }
  if (cfg.cloudOrigin) {
    try { return normalizeOrigin(cfg.cloudOrigin); } catch {}
  }
  return packagedDefaultOrigin();
}

function petCacheDir() {
  return path.join(app.getPath('userData'), 'pet-cache');
}

function iconPath() {
  if (app.isPackaged) return path.join(process.resourcesPath, 'icons', '1024.png');
  return path.join(__dirname, '..', 'icons', '1024.png');
}

function trayIcon() {
  const p = app.isPackaged
    ? path.join(process.resourcesPath, 'icons', 'tray.png')
    : path.join(__dirname, '..', 'icons', 'tray.png');
  let img = nativeImage.createFromPath(p);
  if (process.platform === 'darwin' && !img.isEmpty()) img = img.resize({ width: 18, height: 18 });
  return img;
}

function petBinPath() {
  const envBin = String(process.env.FOCUSPET_PET_BIN || '').trim();
  if (envBin) return envBin;
  const name = process.platform === 'win32' ? 'FocusPetCat.exe' : 'FocusPetCat';
  if (app.isPackaged) return path.join(process.resourcesPath, 'desktop-pet', name);
  return path.join(app.getPath('userData'), 'pet-bin-dev', name);
}

function isSafeExternalHttp(url) {
  try {
    const u = new URL(url);
    return u.protocol === 'https:' || u.protocol === 'http:';
  } catch {
    return false;
  }
}

function attachNavigationGuards(win) {
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (isSafeExternalHttp(url)) {
      const origin = effectiveOrigin();
      try {
        if (origin && new URL(url).origin === new URL(origin).origin) {
          return { action: 'allow' };
        }
      } catch {}
      shell.openExternal(url);
    }
    return { action: 'deny' };
  });
  win.webContents.on('will-navigate', (event, url) => {
    if (!isSafeExternalHttp(url)) {
      event.preventDefault();
      return;
    }
    const origin = effectiveOrigin();
    try {
      if (origin && new URL(url).origin === new URL(origin).origin) return;
    } catch {}
    event.preventDefault();
    shell.openExternal(url);
  });
}

function createMainWindow(origin) {
  if (mainWindow && !mainWindow.isDestroyed()) {
    if (origin) mainWindow.loadURL(origin + '/');
    if (mainWindow.isMinimized()) mainWindow.restore();
    mainWindow.show();
    mainWindow.focus();
    return mainWindow;
  }
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 840,
    minWidth: 960,
    minHeight: 640,
    title: '星屿伴读',
    icon: nativeImage.createFromPath(iconPath()),
    backgroundColor: '#eef6ff',
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      partition: PARTITION,
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      spellcheck: false,
    },
  });
  attachNavigationGuards(mainWindow);
  mainWindow.on('close', (event) => {
    if (!isQuitting) {
      event.preventDefault();
      mainWindow.hide();
    }
  });
  mainWindow.on('closed', () => { mainWindow = null; });
  if (origin) mainWindow.loadURL(origin + '/');
  return mainWindow;
}

function openSetupWindow() {
  if (setupWindow && !setupWindow.isDestroyed()) {
    setupWindow.show();
    setupWindow.focus();
    return;
  }
  setupWindow = new BrowserWindow({
    width: 470,
    height: 330,
    resizable: false,
    minimizable: false,
    title: '设置服务器地址',
    icon: nativeImage.createFromPath(iconPath()),
    backgroundColor: '#eef6ff',
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });
  setupWindow.on('closed', () => { setupWindow = null; });
  setupWindow.loadFile(path.join(__dirname, 'setup.html'));
}

async function stopAndClearPet(reason) {
  activeSessionKey = null;
  clearPetSessionArtifacts(petCacheDir());
  await petManager.stop(4000);
  lastSyncMessage = reason || '桌面猫已暂停';
  refreshTrayMenuSoon();
}

async function syncTick() {
  if (syncInFlight || isQuitting) return;
  const cfg = readClientConfig();
  if (!cfg.petEnabled) {
    if (petManager.isRunning()) await stopAndClearPet('桌面猫已隐藏');
    return;
  }
  let origin = '';
  try {
    origin = effectiveOrigin(cfg);
  } catch {
    origin = '';
  }
  if (!origin) {
    if (petManager.isRunning()) await stopAndClearPet('未设置服务器地址');
    return;
  }

  syncInFlight = true;
  try {
    const ses = session.fromPartition(PARTITION);
    const cookies = await ses.cookies.get({ url: origin, name: 'fp_session' });
    const token = pickSessionToken(cookies);
    if (!token) {
      if (activeSessionKey || petManager.isRunning()) {
        await stopAndClearPet('等待登录');
      }
      lastSyncMessage = '登录后显示桌面猫';
      refreshTrayMenuSoon();
      return;
    }

    const cacheDir = petCacheDir();
    const res = await syncCloudPetOnce({ origin, cookieToken: token, cacheDir });
    lastGoodSyncAt = Date.now();
    activeSessionKey = `${origin}|${res.uid}`;
    lastSyncMessage = '桌面猫运行中';

    const bin = petBinPath();
    const stateFile = path.join(cacheDir, 'desktop-pet-live.json');
    if (!petManager.isRunning()) {
      const sinceLast = Date.now() - lastSpawnAttemptAt;
      if (sinceLast >= 3000) {
        lastSpawnAttemptAt = Date.now();
        if (!fs.existsSync(bin)) {
          lastSyncMessage = '未找到桌面猫程序组件';
        } else {
          petManager.start({
            binPath: bin,
            args: [],
            stateFile,
            origin,
          });
        }
      }
    }
    refreshTrayMenuSoon();
  } catch (e) {
    if (e && (e.status === 401 || e.status === 403)) {
      if (activeSessionKey || petManager.isRunning()) {
        await stopAndClearPet('登录已失效，请重新登录');
      }
      lastSyncMessage = '登录已失效';
    } else {
      lastSyncMessage = petManager.isRunning() ? '桌面猫运行中（同步稍后重试）' : '连接云端稍后重试';
    }
    refreshTrayMenuSoon();
  } finally {
    syncInFlight = false;
  }
}

function buildTrayMenu() {
  const cfg = readClientConfig();
  const origin = effectiveOrigin(cfg) || '未设置';
  return Menu.buildFromTemplate([
    {
      label: '显示桌面猫',
      type: 'checkbox',
      checked: cfg.petEnabled,
      click: (item) => {
        writeClientConfig({ petEnabled: !!item.checked });
        if (!item.checked) stopAndClearPet('桌面猫已隐藏');
        else syncTick();
        refreshTrayMenuSoon();
      },
    },
    { label: '打开主界面', click: () => {
      const o = effectiveOrigin();
      if (o) createMainWindow(o);
      else openSetupWindow();
    } },
    { label: '设置服务器地址…', click: () => openSetupWindow() },
    { label: '在浏览器打开', click: () => {
      const o = effectiveOrigin();
      if (o) shell.openExternal(o + '/index.html');
    } },
    { type: 'separator' },
    { label: `状态：${lastSyncMessage}`, enabled: false },
    { label: `服务器：${origin}`, enabled: false },
    { type: 'separator' },
    { label: '退出星屿伴读', click: () => { isQuitting = true; app.quit(); } },
  ]);
}

let menuRefreshQueued = false;
function refreshTrayMenuSoon() {
  if (menuRefreshQueued || !tray) return;
  menuRefreshQueued = true;
  setTimeout(() => {
    menuRefreshQueued = false;
    if (!tray || isQuitting) return;
    tray.setContextMenu(buildTrayMenu());
  }, 200).unref?.();
}

function registerIpc() {
  ipcMain.handle('fp:get-config', () => {
    const cfg = readClientConfig();
    return { cloudOrigin: effectiveOrigin(cfg) || '', petEnabled: cfg.petEnabled, hasExplicitOrigin: !!cfg.cloudOrigin };
  });

  ipcMain.handle('fp:save-cloud-origin', async (event, rawOrigin) => {
    const senderUrl = event.senderFrame ? event.senderFrame.url : '';
    if (!senderUrl.startsWith('file://')) {
      return { ok: false, error: '无权从网页修改客户端设置' };
    }
    let origin = '';
    try {
      origin = normalizeOrigin(rawOrigin);
    } catch (e) {
      return { ok: false, error: e.message || '地址格式不正确' };
    }
    writeClientConfig({ cloudOrigin: origin, petEnabled: true });
    if (setupWindow && !setupWindow.isDestroyed()) setupWindow.close();
    createMainWindow(origin);
    lastSyncMessage = '正在同步桌面猫';
    syncTick();
    return { ok: true, cloudOrigin: origin };
  });

  ipcMain.handle('fp:cancel-setup', (event) => {
    const senderUrl = event.senderFrame ? event.senderFrame.url : '';
    if (senderUrl.startsWith('file://') && setupWindow && !setupWindow.isDestroyed()) setupWindow.close();
    return { ok: true };
  });

  ipcMain.handle('fp:open-setup', () => {
    openSetupWindow();
    return { ok: true };
  });
}

function setupSessionWatch() {
  const ses = session.fromPartition(PARTITION);
  let debounceTimer = null;
  ses.cookies.on('changed', (_event, cookie, cause) => {
    if (!cookie || cookie.name !== 'fp_session') return;
    if (debounceTimer) clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      debounceTimer = null;
      syncTick();
    }, 400);
    if (debounceTimer.unref) debounceTimer.unref();
  });
}

app.whenReady().then(() => {
  app.setName('星屿伴读');
  if (process.platform === 'darwin' && app.dock) {
    const dockIcon = nativeImage.createFromPath(iconPath());
    if (!dockIcon.isEmpty()) app.dock.setIcon(dockIcon);
  }
  registerIpc();
  tray = new Tray(trayIcon());
  tray.setToolTip('星屿伴读');
  tray.on('click', () => {
    const o = effectiveOrigin();
    if (o) {
      if (mainWindow && !mainWindow.isDestroyed() && mainWindow.isVisible()) mainWindow.focus();
      else createMainWindow(o);
    }
  });
  refreshTrayMenuSoon();
  setupSessionWatch();

  const origin = effectiveOrigin();
  if (origin) {
    createMainWindow(origin);
  } else {
    openSetupWindow();
  }

  syncTick();
  syncTimer = setInterval(syncTick, 3000);
  statusTimer = setInterval(refreshTrayMenuSoon, 10000);
});

app.on('activate', () => {
  const o = effectiveOrigin();
  if (o) createMainWindow(o);
});

app.on('window-all-closed', (event) => {
  // Keep desktop companion and tray alive when the window is closed; quit via tray menu.
});

app.on('before-quit', (event) => {
  isQuitting = true;
  if (quittingCleaned) return;
  event.preventDefault();
  quittingCleaned = true;
  if (syncTimer) clearInterval(syncTimer);
  if (statusTimer) clearInterval(statusTimer);
  petManager.stop(3500).finally(() => app.quit());
});
