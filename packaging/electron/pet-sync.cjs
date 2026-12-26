'use strict';

const fs = require('fs');
const http = require('http');
const https = require('https');
const path = require('path');
const { spawn } = require('child_process');

const TOKEN_DIR_RE = /^(?:[0-9a-f]{16}|buddy)$/;
const FRAME_NAME_RE = /^([0-9]{1,2})_(idle|walk|sleep|dance|touch)_([0-9])\.png$/;
const POSE_COUNTS = { idle: 3, walk: 4, sleep: 2, dance: 4, touch: 4 };
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

let tmpCounter = 0;

class SyncHttpError extends Error {
  constructor(status, message) {
    super(message || `HTTP ${status}`);
    this.name = 'SyncHttpError';
    this.status = status;
  }
}

function normalizeOrigin(raw) {
  const s = String(raw || '').trim().replace(/\/+$/, '');
  if (!s) throw new Error('服务器地址不能为空');
  let u;
  try {
    u = new URL(s);
  } catch {
    throw new Error('服务器地址格式不正确');
  }
  if (u.protocol !== 'http:' && u.protocol !== 'https:') {
    throw new Error('服务器地址需以 https:// 或 http:// 开头');
  }
  if (!u.hostname || u.username || u.password) {
    throw new Error('服务器地址不能包含账号密码信息');
  }
  return u.origin + (u.pathname === '/' ? '' : u.pathname.replace(/\/+$/, ''));
}

function isValidTokenDir(token) {
  return typeof token === 'string' && TOKEN_DIR_RE.test(token);
}

function isValidFrameName(fname) {
  if (typeof fname !== 'string') return false;
  const m = FRAME_NAME_RE.exec(fname);
  if (!m) return false;
  const pt = Number(m[1]);
  const idx = Number(m[3]);
  if (pt < 0 || idx >= POSE_COUNTS[m[2]]) return false;
  return true;
}

function atomicWriteFileSync(targetPath, data, mode) {
  const dir = path.dirname(targetPath);
  fs.mkdirSync(dir, { recursive: true });
  tmpCounter += 1;
  const tmp = path.join(dir, `.${path.basename(targetPath)}.tmp.${process.pid}.${tmpCounter}`);
  try {
    fs.writeFileSync(tmp, data);
    if (mode !== undefined && process.platform !== 'win32') {
      fs.chmodSync(tmp, mode);
    }
    fs.renameSync(tmp, targetPath);
    if (mode !== undefined) {
      try { fs.chmodSync(targetPath, mode); } catch {}
    }
  } finally {
    try { if (fs.existsSync(tmp)) fs.unlinkSync(tmp); } catch {}
  }
}

function atomicWriteJsonSync(targetPath, obj, mode = 0o600) {
  atomicWriteFileSync(targetPath, JSON.stringify(obj), mode);
}

function readJsonSafe(p, fallback = null) {
  try {
    return JSON.parse(fs.readFileSync(p, 'utf8'));
  } catch {
    return fallback;
  }
}

function requestRaw(origin, apiPath, { method = 'GET', body = null, cookie = '', timeoutMs = 8000 } = {}) {
  return new Promise((resolve, reject) => {
    let u;
    try {
      u = new URL(normalizeOrigin(origin) + apiPath);
    } catch (e) {
      reject(new SyncHttpError(0, e.message));
      return;
    }
    const mod = u.protocol === 'https:' ? https : http;
    const payload = body !== null && body !== undefined ? Buffer.from(JSON.stringify(body), 'utf8') : null;
    const headers = { Accept: 'application/json', Connection: 'close' };
    if (payload) {
      headers['Content-Type'] = 'application/json';
      headers['Content-Length'] = Buffer.byteLength(payload);
    }
    if (cookie) headers.Cookie = cookie;
    const req = mod.request(u, { method, headers, timeout: timeoutMs }, (res) => {
      const chunks = [];
      let total = 0;
      res.on('data', (c) => {
        total += c.length;
        if (total > 8 * 1024 * 1024) {
          req.destroy(new Error('响应体过大'));
          return;
        }
        chunks.push(c);
      });
      res.on('end', () => {
        resolve({ status: res.statusCode || 0, headers: res.headers, buffer: Buffer.concat(chunks) });
      });
      res.on('error', (err) => reject(err));
    });
    req.on('timeout', () => req.destroy(new Error('请求超时')));
    req.on('error', (err) => reject(new SyncHttpError(0, err.message || String(err))));
    if (payload) req.write(payload);
    req.end();
  });
}

async function mapLimit(items, limit, fn) {
  const list = Array.from(items);
  const out = new Array(list.length);
  let next = 0;
  async function worker() {
    while (next < list.length) {
      const idx = next++;
      out[idx] = await fn(list[idx], idx);
    }
  }
  const n = Math.max(1, Math.min(Number(limit) || 1, list.length || 1));
  await Promise.all(Array.from({ length: n }, () => worker()));
  return out;
}

function cookieHeader(tokenOrHeader) {
  const v = String(tokenOrHeader || '').trim();
  if (!v) return '';
  return v.includes('fp_session=') ? v : `fp_session=${v}`;
}

function pickSessionToken(cookies) {
  if (!Array.isArray(cookies)) return '';
  const hit = cookies.find((c) => c && c.name === 'fp_session' && typeof c.value === 'string' && c.value);
  return hit ? hit.value : '';
}

async function syncCloudPetOnce({ origin, cookieToken, cacheDir, concurrency = 4 }) {
  if (!cookieToken) throw new SyncHttpError(401, '未登录');
  const ck = cookieHeader(cookieToken);
  const resp = await requestRaw(origin, '/api/cloud-pet/state', { method: 'GET', cookie: ck, timeoutMs: 8000 });
  let obj = null;
  try { obj = JSON.parse(resp.buffer.toString('utf8')); } catch {}
  if (resp.status !== 200 || !obj || !obj.ok || !obj.state || typeof obj.state !== 'object') {
    throw new SyncHttpError(resp.status || 0, (obj && obj.error) || '获取桌面状态失败');
  }
  const st = obj.state;
  const ft = st.frameToken;
  if (!isValidTokenDir(ft)) throw new SyncHttpError(502, '服务器返回的帧目录标识不合法');
  const files = Array.isArray(st.frameFiles) ? st.frameFiles : [];
  if (!files.length || files.some((f) => !isValidFrameName(f))) {
    throw new SyncHttpError(502, '服务器返回的帧列表不合法');
  }
  const framesRoot = path.resolve(cacheDir, 'frames');
  const localDir = path.resolve(framesRoot, ft);
  if (!localDir.startsWith(framesRoot + path.sep)) {
    throw new SyncHttpError(502, '帧缓存路径越界');
  }
  fs.mkdirSync(localDir, { recursive: true });

  let downloaded = 0;
  let cached = 0;
  await mapLimit(files, concurrency, async (fname) => {
    const dest = path.join(localDir, fname);
    try {
      const stat = fs.statSync(dest);
      if (stat.isFile() && stat.size > 8) {
        cached += 1;
        return;
      }
    } catch {}
    const fr = await requestRaw(origin, `/api/cloud-pet/frame/${ft}/${fname}`, {
      method: 'GET', cookie: ck, timeoutMs: 15000,
    });
    if (fr.status !== 200 || fr.buffer.length < 9 || fr.buffer.length > 2 * 1024 * 1024
        || !fr.buffer.subarray(0, 8).equals(PNG_MAGIC)) {
      throw new SyncHttpError(fr.status || 502, `帧图片下载失败：${fname}`);
    }
    atomicWriteFileSync(dest, fr.buffer);
    downloaded += 1;
  });

  const ckPath = path.join(cacheDir, 'pet-session-cookie');
  let prevCk = null;
  try { prevCk = fs.readFileSync(ckPath, 'utf8'); } catch {}
  if (prevCk !== ck) {
    atomicWriteFileSync(ckPath, Buffer.from(ck, 'utf8'), 0o600);
  }
  const localState = Object.assign({}, st, { frameDir: localDir });
  const stPath = path.join(cacheDir, 'desktop-pet-live.json');
  const nextJson = JSON.stringify(localState);
  const prevJson = readJsonSafe(stPath, null);
  if (prevJson === null || JSON.stringify(prevJson) !== nextJson) {
    atomicWriteJsonSync(stPath, localState, 0o600);
  }
  return { uid: st.uid || '', lookKey: st.lookKey || '', frameDir: localDir, downloaded, cached, state: localState };
}

function clearPetSessionArtifacts(cacheDir) {
  for (const name of ['pet-session-cookie', 'desktop-pet-live.json']) {
    try { fs.rmSync(path.join(cacheDir, name), { force: true }); } catch {}
  }
}

class PetChildManager {
  constructor({ spawnFn, onExit, logger } = {}) {
    this.spawnFn = spawnFn || spawn;
    this.onExit = onExit || null;
    this.logger = logger || (() => {});
    this.child = null;
    this.stopping = false;
    this.lastExit = null;
    this.lastError = '';
    this.lastStartAt = 0;
  }

  isRunning() {
    return !!(this.child && this.child.exitCode === null && this.child.signalCode === null);
  }

  pid() {
    return this.isRunning() ? this.child.pid : null;
  }

  start({ binPath, args = [], stateFile, origin, extraEnv = {} }) {
    if (this.isRunning()) {
      return { started: false, alreadyRunning: true, pid: this.child.pid };
    }
    if (!binPath || !fs.existsSync(binPath)) {
      throw new Error(`桌面猫程序不存在：${binPath || '(未配置)'}`);
    }
    this.stopping = false;
    this.lastError = '';
    this.lastStartAt = Date.now();
    const env = Object.assign({}, process.env, extraEnv, {
      FOCUSPET_STATE_FILE: String(stateFile || ''),
      FOCUSPET_SERVER_ORIGIN: String(origin || ''),
    });
    const child = this.spawnFn(binPath, args, {
      env,
      stdio: 'ignore',
      detached: false,
      windowsHide: false,
    });
    this.child = child;
    child.on('error', (err) => {
      this.lastError = String((err && err.message) || err);
      this.logger('pet child error: ' + this.lastError);
      if (this.child === child) this.child = null;
    });
    child.on('exit', (code, signal) => {
      this.lastExit = { code, signal, at: Date.now(), intentional: this.stopping };
      if (this.child === child) this.child = null;
      this.logger(`pet child exited code=${code} signal=${signal}`);
      if (this.onExit && !this.stopping) {
        try { this.onExit(code, signal); } catch {}
      }
    });
    return { started: true, pid: child.pid };
  }

  async stop(timeoutMs = 4000) {
    const child = this.child;
    if (!child || child.exitCode !== null || child.signalCode !== null) {
      if (this.child === child) this.child = null;
      return { stopped: true, alreadyExited: true };
    }
    this.stopping = true;
    const pid = child.pid;
    await new Promise((resolve) => {
      let settled = false;
      const finish = () => {
        if (settled) return;
        settled = true;
        resolve();
      };
      child.once('exit', finish);
      try { child.kill('SIGTERM'); } catch { finish(); }
      const t1 = setTimeout(() => {
        if (settled) return;
        try { child.kill('SIGKILL'); } catch {}
        const t2 = setTimeout(finish, 1200);
        if (t2.unref) t2.unref();
      }, timeoutMs);
      if (t1.unref) t1.unref();
    });
    if (this.child === child) this.child = null;
    return { stopped: true, pid };
  }
}

module.exports = {
  SyncHttpError,
  normalizeOrigin,
  isValidTokenDir,
  isValidFrameName,
  atomicWriteFileSync,
  atomicWriteJsonSync,
  readJsonSafe,
  requestRaw,
  mapLimit,
  cookieHeader,
  pickSessionToken,
  syncCloudPetOnce,
  clearPetSessionArtifacts,
  PetChildManager,
};
