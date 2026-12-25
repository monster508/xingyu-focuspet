(() => {
'use strict';
const ids = [0, 1, 2, 3, 4, 5, 6, 12];
const $ = id => document.getElementById(id);
const params = new URLSearchParams(location.search);
const shop = () => (typeof shopItems !== 'undefined' && Array.isArray(shopItems)) ? shopItems : [];
const dailyList = () => (Array.isArray(window.DAILY_BG_LIST) ? window.DAILY_BG_LIST : []);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const isoDay = (value = new Date()) => {
  const a = value instanceof Date ? value : new Date(value);
  const y = a.getFullYear(), m = String(a.getMonth() + 1).padStart(2, '0'), d = String(a.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

let stage = $('set');
let meData = null, meUserId = '', dailyInfo = null, dailyFetchedAt = 0;
let currentPetId = null, currentType = ids[0];
let saveChain = Promise.resolve(), pendingSaves = 0, refreshing = false, lastFetchAt = 0, lastMutateAt = 0;
let urlPreviewOutfit = false, urlPreviewHat = false, initialBgParam = params.get('bg') || '';
let lastSelectSig = '', lastInstSig = '', lastLookSig = '', lastWearSig = '';
const dirty = {outfit: false, head: false, bg: false};

const boundPet = () => (currentPetId && meData && Array.isArray(meData.pets))
  ? (meData.pets.find(x => x.id === currentPetId && !x.archived) || null) : null;
const petByType = t => (meData && Array.isArray(meData.pets))
  ? (meData.pets.find(x => x.type === t && !x.archived) || null) : null;
const ownsItem = id => !!id && Array.isArray(meData?.inventory) && meData.inventory.includes(id);
const isMgr = () => !!(dailyInfo && dailyInfo.isAdmin);
const hasOption = (el, v) => [...el.options].some(o => o.value === v);
const isScene = id => !!(id && window.FocusPet3D && FocusPet3D.scenes && Object.prototype.hasOwnProperty.call(FocusPet3D.scenes, id));
const isDailyBg = id => dailyList().some(z => z.id === id) || !!(id && dailyInfo && Array.isArray(dailyInfo.catalog) && dailyInfo.catalog.some(z => z.id === id));
const spInfo = t => {
  try {
    if (typeof species !== 'undefined') {
      if (Array.isArray(species)) return species[t] || species.find(s => s && Number(s.n) === Number(t)) || {name: '伙伴', title: ''};
      if (species[t]) return species[t];
    }
  } catch {}
  return {name: '伙伴', title: ''};
};
const shopItem = id => shop().find(t => t.id === id);
function itemName(id, emptyLabel) {
  if (!id) return emptyLabel;
  const z = shopItem(id);
  if (z && z.name) return z.name;
  const d = dailyList().find(x => x.id === id);
  if (d) return d.name;
  const cat = dailyInfo && Array.isArray(dailyInfo.catalog) ? dailyInfo.catalog.find(x => x.id === id) : null;
  if (cat && cat.name) return cat.name;
  return id;
}

function hubBase() {
  try { if (window.FOCUSPET_HUB_BASE) return String(window.FOCUSPET_HUB_BASE).replace(/\/+$/, ''); } catch {}
  const port = window.FOCUSPET_HUB_PORT || 18765;
  if (location.protocol === 'http:' || location.protocol === 'https:') return `${location.protocol}//${location.hostname}:${port}`;
  return '';
}

async function doFetchJson(url, method, bodyObj, ms = 8000) {
  const ctl = new AbortController();
  const tm = setTimeout(() => ctl.abort(), ms);
  try {
    const r = await fetch(url, {
      method,
      headers: bodyObj !== undefined ? {'Content-Type': 'application/json'} : {},
      body: bodyObj !== undefined ? JSON.stringify(bodyObj) : undefined,
      cache: 'no-store',
      credentials: 'include',
      signal: ctl.signal
    });
    let x = null;
    try { x = await r.json(); } catch {}
    return {ok: r.ok, status: r.status, x};
  } finally { clearTimeout(tm); }
}

async function hubFetch(path, method = 'GET', bodyObj, ms = 8000) {
  const hb = hubBase();
  const cleanPath = String(path).replace(/^\/+/, '');
  let hubErr = null;
  if (hb) {
    try {
      const res = await doFetchJson(hb + '/api/' + cleanPath, method, bodyObj, ms);
      if (res.ok) return res.x;
      if (res.status !== 404 && res.status !== 405) {
        throw Object.assign(Error((res.x && (res.x.error || res.x.message)) || '请求未能完成'), {status: res.status});
      }
      hubErr = Error('边车接口未就绪');
    } catch (e) {
      if (e && e.status && e.status !== 404 && e.status !== 405) throw e;
      hubErr = e;
    }
  }
  try {
    const res = await doFetchJson('/api/' + cleanPath, method, bodyObj, ms);
    if (res.ok) return res.x;
    throw Object.assign(Error((res.x && (res.x.error || res.x.message)) || '请求未能完成'), {status: res.status});
  } catch (e) {
    if (e && e.status) throw e;
    throw hubErr || e;
  }
}

function stageBgModeValue() {
  if (meData && (meData.stageBgMode === 'daily' || meData.stageBgMode === 'shop')) return meData.stageBgMode;
  try {
    const v = localStorage.getItem('fpStageBgMode_' + (meUserId || ''));
    if (v === 'shop' || v === 'daily') return v;
  } catch {}
  return 'shop';
}

function todayDailyBgId() {
  if (!dailyInfo || !dailyInfo.bg) return '';
  if (dailyInfo.date && dailyInfo.date !== isoDay()) return '';
  return isScene(dailyInfo.bg.id) ? dailyInfo.bg.id : '';
}

function effectiveMainBg(own = boundPet()) {
  if (!own) return initialBgParam && isScene(initialBgParam) ? initialBgParam : 'default';
  if (stageBgModeValue() === 'daily') return todayDailyBgId() || own.background || 'default';
  return own.background || 'default';
}

function currentStageTheme() {
  const v = $('bg').value;
  if (v === 'daily') return todayDailyBgId() || 'default';
  return isScene(v) ? v : 'default';
}

function bgLabelFor(val) {
  if (val === 'daily') {
    const tid = todayDailyBgId();
    return tid ? `跟随今日天幕（当前：${itemName(tid, tid)}）` : '跟随今日天幕（每日自动更新）';
  }
  if (val === 'default') return '冰蓝影棚（默认浅色背景）';
  const d = dailyList().find(x => x.id === val);
  if (d) return `${d.name}（每日天幕场景）`;
  return itemName(val, val || '冰蓝影棚');
}

function ensureOption(el, v, label) {
  if (!v) return;
  if (!hasOption(el, v)) {
    const o = document.createElement('option');
    o.value = v; o.textContent = label || itemName(v, v);
    el.appendChild(o);
  }
}

function wear(force = false) {
  const outfit = $('outfit').value || '', hat = $('hat').value || '', theme = currentStageTheme();
  const sig = `${currentType}|${outfit}|${hat}|${theme}`;
  if (force || sig !== lastWearSig) {
    lastWearSig = sig;
    stage.className = 'model3d theme-' + theme;
    try { FocusPet3D.dress(stage, outfit, hat); } catch {}
  }
  const mini = $('bgMiniScene');
  if (mini && mini.dataset.sceneThumb !== theme) mini.dataset.sceneThumb = theme;
  refreshSummary();
}

function refreshSummary() {
  const own = boundPet(), mode = stageBgModeValue();
  $('wsOutfit').textContent = itemName($('outfit').value, '原装（不穿独立服装）');
  $('wsHat').textContent = itemName($('hat').value, '不戴饰品');
  $('wsBg').textContent = bgLabelFor($('bg').value || 'default');
  $('stageModeLabel').textContent = '舞台来源：' + (mode === 'daily' ? '跟随今日天幕' : '我的背景');
  const match = !!(own && !urlPreviewOutfit && !urlPreviewHat && !dirty.outfit && !dirty.head && !dirty.bg
    && ($('outfit').value || '') === (own.outfit || '')
    && ($('hat').value || '') === (own.head || '')
    && currentStageTheme() === effectiveMainBg(own));
  const badge = $('stageMatchBadge');
  if (badge) { badge.textContent = match ? '主页面同款舞台' : (own ? '本地预览搭配' : '自由试穿样模'); badge.classList.toggle('is-local', !match); }
  $('outfitQuick').querySelectorAll('button[data-qval]').forEach(b => b.classList.toggle('on', b.dataset.qval === ($('outfit').value || '')));
  $('hatQuick').querySelectorAll('button[data-qval]').forEach(b => b.classList.toggle('on', b.dataset.qval === ($('hat').value || '')));
}

function freeze(on) {
  $('freeze').setAttribute('aria-pressed', String(on));
  $('freeze').textContent = on ? '继续动作' : '定格动作';
  try { FocusPet3D.freeze(stage, on); } catch {}
}

function fillInstanceSelect() {
  const sel = $('petInstance');
  const list = (meData && Array.isArray(meData.pets)) ? meData.pets.filter(p => !p.archived) : [];
  const sig = list.map(p => `${p.id}:${p.name}:${p.type}`).join('|');
  if (sig !== lastInstSig) {
    lastInstSig = sig;
    sel.innerHTML = list.map(p => {
      const spn = spInfo(p.type).name || '', nm = p.name || spn || String(p.type);
      const label = spn && spn !== nm ? `${nm}（${spn}）` : nm;
      return `<option value="${esc(p.id)}">${esc(label)}</option>`;
    }).join('') + '<option value="">自由试穿样模</option>';
  }
  if (currentPetId && list.some(p => p.id === currentPetId)) sel.value = currentPetId;
  else { sel.value = ''; if (currentPetId) currentPetId = null; }
}

function headItemsFor(t) {
  return shop().filter(x => x.kind === 'head' && !x.archived && (x.petType === undefined || x.petType === t));
}
function outfitItemsFor(t) {
  return shop().filter(x => x.kind === 'outfit' && !x.archived && (x.petType === undefined || x.petType === t));
}

function fillKindSelect(sel, kind, emptyLabel) {
  const cur = sel.value;
  const list = kind === 'head' ? headItemsFor(currentType) : outfitItemsFor(currentType);
  sel.innerHTML = `<option value="">${emptyLabel}</option>` + list.map(t => `<option value="${esc(t.id)}">${esc(t.name)}</option>`).join('');
  sel.value = cur && hasOption(sel, cur) ? cur : '';
}

function fillBgSelect() {
  const cur = $('bg').value;
  const zodiac = shop().filter(t => t.kind === 'background' && !t.archived && t.id !== 'default' && t.zodiac);
  const classic = shop().filter(t => t.kind === 'background' && !t.archived && t.id !== 'default' && !t.zodiac);
  let html = `<option value="default">冰蓝影棚（默认浅色背景）</option><option value="daily">${esc(bgLabelFor('daily'))}</option>`;
  const dl = dailyList();
  if (dl.length) html += `<optgroup label="每日天幕场景">${dl.map(t => `<option value="${esc(t.id)}">${esc(t.name)}</option>`).join('')}</optgroup>`;
  else if (dailyInfo && Array.isArray(dailyInfo.catalog) && dailyInfo.catalog.length) html += `<optgroup label="每日天幕场景">${dailyInfo.catalog.map(t => `<option value="${esc(t.id)}">${esc(t.name || t.id)}</option>`).join('')}</optgroup>`;
  if (zodiac.length) html += `<optgroup label="十二星座背景">${zodiac.map(t => `<option value="${esc(t.id)}">${esc(t.name)}</option>`).join('')}</optgroup>`;
  if (classic.length) html += `<optgroup label="经典场景背景">${classic.map(t => `<option value="${esc(t.id)}">${esc(t.name)}</option>`).join('')}</optgroup>`;
  $('bg').innerHTML = html;
  $('bg').value = cur && hasOption($('bg'), cur) ? cur : 'default';
}

function renderQuickRows() {
  const inv = (meData && Array.isArray(meData.inventory)) ? meData.inventory : [];
  const fits = t => !t.archived && (t.petType === undefined || t.petType === currentType) && inv.includes(t.id);
  const os = shop().filter(t => t.kind === 'outfit' && fits(t)).slice(0, 8);
  const hs = shop().filter(t => t.kind === 'head' && fits(t)).slice(0, 8);
  const build = (arr, kind) => {
    if (!meData || !boundPet()) return '';
    if (!arr.length) return `<span class="st-q-empty">${kind === 'outfit' ? '暂无已拥有服装，可直接在上方下拉框试穿款式' : '暂无已拥有饰品，可直接在上方下拉框试穿款式'}</span>`;
    return `<span class="st-q-label">已拥有</span>` + arr.map(t => `<button type="button" class="st-q-chip" data-qkind="${kind}" data-qval="${esc(t.id)}" title="${esc(t.name)}">${esc(t.name)}</button>`).join('');
  };
  $('outfitQuick').innerHTML = build(os, 'outfit');
  $('hatQuick').innerHTML = build(hs, 'head');
}

function fillSelects(force = false) {
  const inv = meData && Array.isArray(meData.inventory) ? meData.inventory : [];
  const sig = `${currentType}|${inv.join(',')}|${shop().length}|${todayDailyBgId()}|${dailyList().length}`;
  if (!force && sig === lastSelectSig) return false;
  lastSelectSig = sig;
  fillKindSelect($('outfit'), 'outfit', '不穿衣服（原装）');
  fillKindSelect($('hat'), 'head', '不戴饰品');
  fillBgSelect();
  renderQuickRows();
  return true;
}

function updateHeaderLabels() {
  const sp = spInfo(currentType);
  $('number').textContent = 'N° ' + String(Math.max(0, ids.indexOf(currentType)) + 1).padStart(2, '0');
  $('name').textContent = sp.name || '伙伴';
  $('title').textContent = sp.title || '';
  $('cast').querySelectorAll('button[data-id]').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.id === currentType)));
}

function replaceStageForType(t) {
  let prevView = null;
  try { prevView = FocusPet3D.getView ? FocusPet3D.getView(stage) : null; } catch {}
  const next = stage.cloneNode(true);
  next.dataset.pet3d = String(t);
  next.dataset.outfit = ''; next.dataset.head = '';
  delete next.dataset.ready; delete next.dataset.rendered; delete next.dataset.motion; delete next.dataset.renderer;
  next.className = 'model3d theme-' + currentStageTheme();
  const status = next.querySelector('.model-status');
  if (status) { status.hidden = false; status.textContent = '正在加载伙伴…'; status.className = 'model-status'; }
  const autoBtn = next.querySelector('[data-3d="auto"]');
  if (autoBtn) autoBtn.setAttribute('aria-pressed', 'false');
  stage.replaceWith(next); stage = next;
  if (prevView) { try { if (FocusPet3D.restore) FocusPet3D.restore(stage, prevView); } catch {} }
  lastWearSig = '';
  $('freeze').setAttribute('aria-pressed', 'false'); $('freeze').textContent = '定格动作';
}

function syncNote(extra) {
  const p = boundPet(), hint = $('hint');
  let base;
  if (!meData) base = '当前未登录账号，搭配只在本页预览；登录后可自动回显并同步主页面的穿搭与背景。';
  else if (!p) base = '当前为自由试穿样模，搭配只在本页预览，不改动任何已领养伙伴；选择上方「当前伙伴」即可同步账号穿搭。';
  else {
    const parts = [];
    if (dirty.outfit || dirty.head || dirty.bg || urlPreviewOutfit || urlPreviewHat) parts.push('当前含未写入的预览项');
    base = parts.length
      ? `绑定伙伴「${p.name}」：${parts.join('，')}，点击「同步主页面搭配」可恢复主页面当前效果。`
      : `绑定伙伴「${p.name}」：穿搭与舞台背景均与主页面一致。选择已拥有单品会立即保存到账号；未拥有款式仅本地试穿预览，不扣金币。`;
  }
  hint.textContent = extra || base;
}

function applyMainValuesToSelects(forceWear = false) {
  fillInstanceSelect();
  fillSelects(false);
  const own = boundPet();
  if (own) {
    if (own.type !== currentType) { currentType = own.type; replaceStageForType(currentType); fillSelects(true); }
    if (!dirty.outfit && !urlPreviewOutfit) {
      ensureOption($('outfit'), own.outfit || '');
      $('outfit').value = own.outfit || '';
    } else ensureOption($('outfit'), $('outfit').value || '');
    if (!dirty.head && !urlPreviewHat) {
      ensureOption($('hat'), own.head || '');
      $('hat').value = own.head || '';
    }
    if (!dirty.bg) {
      const bv = stageBgModeValue() === 'daily' ? 'daily' : (own.background && (isScene(own.background)) ? own.background : 'default');
      ensureOption($('bg'), bv, bgLabelFor(bv));
      $('bg').value = bv;
    }
  } else if (!lastSelectSig) {
    fillSelects(true);
  }
  if (own && !dirty.bg && !$('bg').value) $('bg').value = 'default';
  updateHeaderLabels();
  wear(forceWear);
}

function resetDirty() {
  dirty.outfit = false; dirty.head = false; dirty.bg = false;
  urlPreviewOutfit = false; urlPreviewHat = false;
}

function chooseSpecies(t) {
  currentType = t;
  const own = petByType(t);
  currentPetId = own ? own.id : null;
  resetDirty();
  lastSelectSig = '';
  if (+stage.dataset.pet3d !== t) replaceStageForType(t);
  fillInstanceSelect();
  fillSelects(true);
  applyMainValuesToSelects(true);
  syncNote(own ? '' : `正在预览「${spInfo(t).name}」样模；当前账号未领养该品种，换装仅在本页预览。`);
}

$('cast').innerHTML = ids.map(i => `<button type="button" data-id="${i}" aria-pressed="false"><img src="${FocusPet3D.portrait(i)}" alt="">${esc(spInfo(i).name)}</button>`).join('');
$('moves').innerHTML = [['idle', '呼吸'], ['walk', '散步'], ['play', '跳跃'], ['feed', '喂食'], ['bath', '洗澡'], ['rest', '小憩'], ['touch', '摸摸'], ['train', '训练'], ['dance', '跳舞']].map(([a, n]) => `<button type="button" data-motion="${a}">${n}</button>`).join('');

async function postEquipApi(petId, kind, item) {
  try {
    const x = await hubFetch('hub/shop/buy-equip', 'POST', {action: 'equip', item, kind, value: petId}, 9000);
    if (x && x.ok !== false) return x;
    throw Error((x && x.message) || '保存失败');
  } catch (e) {
    if (e && e.status && e.status !== 404 && e.status !== 405) throw e;
    const res = await doFetchJson('/api/action', 'POST', {action: 'equip', value: petId, item, kind}, 9000);
    if (res.ok && res.x) return res.x;
    throw Error((res.x && (res.x.error || res.x.message)) || e.message || '保存失败');
  }
}

function desktopBuddyTarget() {
  if (!meData) return null;
  const pets = (Array.isArray(meData.pets) ? meData.pets : []).filter(x => x && !x.archived);
  const bpid = String(meData.buddyPetId || '');
  const bq = bpid ? pets.find(x => x.id === bpid) : null;
  if (bq) return bq;
  const bbt = meData.buddyBreedType;
  if (bbt !== undefined && bbt !== null && bbt !== '' && [0, 1, 2, 3, 4, 5, 6, 12].includes(Number(bbt))) {
    return {id: '', type: Number(bbt), name: '', outfit: '', head: ''};
  }
  const ac = meData.active && meData.active.choice;
  return (ac && pets.find(x => x.id === ac)) || pets[0] || null;
}

function normDesktopLook(bp) {
  let pt = Number(bp.type) || 0;
  if (![0, 1, 2, 3, 4, 5, 6, 12].includes(pt)) pt = 0;
  let slot = String(bp.outfit || ''), head = String(bp.head || '');
  const all = shop();
  const findIt = id => all.find(z => z.id === id);
  const zo = slot ? findIt(slot) : null;
  if (zo && (zo.kind === 'head' || zo.kind === 'accessory')) {
    if (!head && zo.kind === 'head') head = slot;
    slot = '';
  }
  if (slot) {
    const z = findIt(slot);
    if (!z || z.kind !== 'outfit' || (z.petType !== undefined && z.petType !== null && Number(z.petType) !== pt)) slot = '';
  }
  if (head) {
    const zh = findIt(head);
    if (!zh || (zh.kind !== 'head' && zh.kind !== 'accessory') || (zh.petType !== undefined && zh.petType !== null && Number(zh.petType) !== pt)) head = '';
  }
  return {pt, slot, head};
}

async function pushStudioDesktopSync() {
  try {
    if (!meData) return;
    const bp = desktopBuddyTarget();
    if (!bp) return;
    const {pt, slot, head} = normDesktopLook(bp);
    let frames;
    try {
      if (window.FocusPet3D && FocusPet3D.buddyFrames) {
        const fr = FocusPet3D.buddyFrames({id: pt, slot, head});
        if (fr && fr.frames) frames = fr.frames;
      }
    } catch {}
    const body = {
      action: 'sync', claim: true, uid: meUserId || '',
      pet: {id: String(bp.id || ''), type: pt, name: String(bp.name || ''), outfit: slot, head},
      pets: (Array.isArray(meData.pets) ? meData.pets : []).filter(x => x && !x.archived).slice(0, 32).map(x => ({id: x.id, type: x.type, name: x.name, outfit: x.outfit || '', head: x.head || ''})),
    };
    if (frames) body.frames = frames;
    await hubFetch('hub/desktop-pet', 'POST', body, 15000);
  } catch {}
}

function broadcastLookChange(modeVal) {
  try {
    localStorage.setItem('fpPetLookUpdated', String(Date.now()));
    if (modeVal === 'daily' || modeVal === 'shop') localStorage.setItem('fpStageBgMode_' + (meUserId || ''), modeVal);
  } catch {}
}

function queueSync(kind, val) {
  const p = boundPet();
  lastMutateAt = Date.now();
  if (!meData || !p || p.id !== currentPetId) { syncNote(); return Promise.resolve(false); }
  if (kind === 'background') {
    val = val || 'default';
    if (val !== 'daily') val = bgThemeSafe(val);
    const curMain = stageBgModeValue() === 'daily' ? 'daily' : (p.background || 'default');
    if (curMain === val) { dirty.bg = false; syncNote(); refreshSummary(); return Promise.resolve(true); }
    if (val !== 'daily' && !isDailyBg(val) && val !== 'default' && !ownsItem(val) && !isMgr()) {
      dirty.bg = true;
      wear(true);
      syncNote(`「${itemName(val, val)}」尚未拥有，当前仅本地背景预览，不会改动账号；到主页面商店兑换后即可装备。`);
      return Promise.resolve(false);
    }
  } else {
    val = val || '';
    if (val && !ownsItem(val) && !isMgr()) {
      dirty[kind] = true;
      refreshSummary();
      syncNote(`「${itemName(val, val)}」尚未拥有，当前仅本地试穿预览，不会写入账号也不扣金币。`);
      return Promise.resolve(false);
    }
    dirty[kind] = false;
    if ((p[kind] || '') === val) { refreshSummary(); syncNote(); return Promise.resolve(true); }
  }

  const petId = p.id, petName = p.name, targetType = currentType;
  dirty[kind === 'background' ? 'bg' : kind] = false;
  $('hint').textContent = '正在保存并同步到主页面与桌面伙伴…';
  pendingSaves++;
  const task = saveChain.then(async () => {
    try {
      let x;
      if (kind === 'background') {
        if (val === 'daily') {
          x = await hubFetch('hub/profile/prefs', 'POST', {stageBgMode: 'daily'}, 9000);
        } else {
          x = await postEquipApi(petId, 'background', val === 'default' ? '' : val);
        }
      } else {
        x = await postEquipApi(petId, kind, val);
      }
      lastFetchAt = Date.now();
      if (x && x.data) {
        meData = x.data;
        if (kind === 'background' && stageBgModeValue() === 'shop') meData.stageBgMode = 'shop';
      } else {
        await fetchAccount();
      }
      broadcastLookChange(kind === 'background' ? (val === 'daily' ? 'daily' : 'shop') : '');
      await pushStudioDesktopSync();
      if (currentPetId === petId && boundPet()) {
        const cur = boundPet();
        if (kind === 'outfit') $('outfit').value = hasOption($('outfit'), cur.outfit || '') ? (cur.outfit || '') : '';
        else if (kind === 'head') $('hat').value = hasOption($('hat'), cur.head || '') ? (cur.head || '') : '';
        else {
          const bv = stageBgModeValue() === 'daily' ? 'daily' : (cur.background || 'default');
          ensureOption($('bg'), bv, bgLabelFor(bv));
          $('bg').value = bv;
        }
        fillInstanceSelect();
        renderQuickRows();
        updateHeaderLabels();
        wear(true);
        syncNote(`已同步到「${petName}」，主页面舞台与桌面伙伴会同步更新为这套搭配。`);
      } else {
        syncNote(`已为「${petName}」保存所选${kind === 'background' ? '背景' : '穿搭'}。`);
      }
      return true;
    } catch (e) {
      lastFetchAt = Date.now();
      if (currentPetId === petId) {
        syncNote(`本地预览已保留，但未能写入账号：${e && e.message ? e.message : '操作未完成'}`);
        refreshSummary();
      }
      return false;
    }
  });
  saveChain = task.catch(() => {});
  return task.finally(() => { pendingSaves = Math.max(0, pendingSaves - 1); lastMutateAt = Date.now(); });
}

function bgThemeSafe(v) {
  return isScene(v) ? v : 'default';
}

$('petInstance').addEventListener('change', () => {
  const v = $('petInstance').value;
  currentPetId = v || null;
  resetDirty();
  initialBgParam = '';
  const own = boundPet();
  if (own) {
    const prevType = currentType; currentType = own.type;
    if (prevType !== currentType) replaceStageForType(currentType);
  }
  lastSelectSig = '';
  fillInstanceSelect();
  fillSelects(true);
  applyMainValuesToSelects(true);
  syncNote();
});

$('cast').addEventListener('click', e => {
  const b = e.target.closest('button[data-id]');
  if (b) chooseSpecies(+b.dataset.id);
});

function bindQuickRow(elId) {
  $(elId).addEventListener('click', e => {
    const b = e.target.closest('button[data-qval]');
    if (!b) return;
    const kind = b.dataset.qkind, v = b.dataset.qval;
    if (kind === 'outfit') { urlPreviewOutfit = false; dirty.outfit = false; $('outfit').value = v; }
    else { urlPreviewHat = false; dirty.head = false; $('hat').value = v; }
    wear();
    queueSync(kind, v);
  });
}
bindQuickRow('outfitQuick');
bindQuickRow('hatQuick');

$('clear').addEventListener('click', async () => {
  resetDirty();
  initialBgParam = '';
  $('outfit').value = ''; $('hat').value = ''; $('bg').value = 'default';
  lastMutateAt = Date.now();
  wear(true);
  const p = boundPet();
  if (p) {
    await queueSync('outfit', '');
    await queueSync('head', '');
    await queueSync('background', 'default');
  } else syncNote('已清空自由样模的搭配，不影响任何已领养伙伴。');
});

$('syncMainLook').addEventListener('click', async () => {
  resetDirty();
  initialBgParam = '';
  $('hint').textContent = '正在从主页面读取最新搭配与舞台背景…';
  await fetchAccount();
  await loadDailyHub(true);
  applyMainValuesToSelects(true);
  syncNote('已恢复为与主页面完全一致的当前穿搭与舞台背景。');
});

for (const k of ['outfit', 'hat']) $(k).addEventListener('change', () => {
  lastMutateAt = Date.now();
  if (k === 'outfit') {
    urlPreviewOutfit = false; dirty.outfit = false;
    const v = $('outfit').value;
    wear();
    queueSync('outfit', v);
  } else {
    urlPreviewHat = false; dirty.head = false;
    const v = $('hat').value;
    wear();
    queueSync('head', v);
  }
});
$('bg').addEventListener('change', () => {
  lastMutateAt = Date.now();
  dirty.bg = false;
  wear();
  queueSync('background', $('bg').value);
});

$('freeze').addEventListener('click', () => freeze($('freeze').getAttribute('aria-pressed') !== 'true'));
$('moves').addEventListener('click', e => {
  const b = e.target.closest('[data-motion]');
  if (!b) return;
  freeze(false);
  try { FocusPet3D.play(stage, b.dataset.motion); } catch {}
});
$('photo').addEventListener('click', () => {
  const c = stage.querySelector('canvas');
  if (!c) return;
  const link = document.createElement('a');
  link.download = (spInfo(currentType).name || '伙伴') + '.png';
  link.href = c.toDataURL('image/png');
  link.click();
  $('hint').textContent = '照片已生成，可在浏览器下载列表中查看。';
});

async function fetchAccount() {
  try {
    const r = await fetch('/api/me', {cache: 'no-store', credentials: 'include'});
    const x = await r.json().catch(() => null);
    lastFetchAt = Date.now();
    if (r.ok && x && x.data) { meData = x.data; meUserId = x.id || meUserId || ''; return true; }
  } catch {}
  lastFetchAt = Date.now();
  return false;
}

async function loadDailyHub(force = false) {
  if (!force && dailyInfo && Date.now() - dailyFetchedAt < 10 * 60 * 1000) return;
  try {
    const x = await hubFetch('hub/daily', 'GET', undefined, 7000);
    if (x && x.bg) { dailyInfo = x; dailyFetchedAt = Date.now(); }
  } catch {}
}

async function reloadAccountKeepView(force = false) {
  if (refreshing) return;
  if (!force && (pendingSaves > 0 || Date.now() - lastMutateAt < 1200)) return;
  refreshing = true;
  try {
    const ok = await fetchAccount();
    await loadDailyHub(false);
    if (!ok) { $('studioSyncPill').textContent = '离线预览模式'; return; }
    $('studioSyncPill').textContent = '实时同步已开启';
    const prevSig = `${$('outfit').value}|${$('hat').value}|${currentStageTheme()}`;
    applyMainValuesToSelects(false);
    const nextSig = `${$('outfit').value}|${$('hat').value}|${currentStageTheme()}`;
    lastLookSig = nextSig;
    if (prevSig !== nextSig || force) wear(false);
    refreshSummary();
    syncNote();
  } finally { refreshing = false; }
}

let reloadTimer = null;
function scheduleReload() {
  clearTimeout(reloadTimer);
  reloadTimer = setTimeout(() => reloadAccountKeepView(false), 150);
}

window.addEventListener('storage', e => {
  if (e.key === 'fpPetLookUpdated' || (e.key && e.key.indexOf('fpStageBgMode') === 0)) scheduleReload();
});
window.addEventListener('focus', () => { if (Date.now() - lastFetchAt > 2500) reloadAccountKeepView(false); });
document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - lastFetchAt > 2500) reloadAccountKeepView(false); });
setInterval(() => { if (!document.hidden) reloadAccountKeepView(false); }, 4000);

fetchAccount().then(async () => {
  await loadDailyHub(true);
  let initType = ids[0], initPetId = null;
  const urlPid = params.get('petId'), urlPet = params.get('pet'), pets = (meData && Array.isArray(meData.pets)) ? meData.pets.filter(x => !x.archived) : [];
  if (urlPid && pets.some(x => x.id === urlPid)) {
    const p = pets.find(x => x.id === urlPid); initPetId = p.id; initType = p.type;
  } else if (urlPet !== null && urlPet !== '' && ids.includes(Number(urlPet))) {
    initType = Number(urlPet);
    const same = pets.filter(x => x.type === initType);
    if (same.length) initPetId = (same.find(x => x.id === meData?.active?.choice) || same[0]).id;
  } else if (pets.length) {
    const defP = pets.find(x => x.id === meData?.active?.choice) || pets.find(x => x.outfit || x.head) || pets[0];
    initPetId = defP.id; initType = defP.type;
  }
  currentPetId = initPetId; currentType = initType;
  if (+stage.dataset.pet3d !== initType) replaceStageForType(initType);
  fillInstanceSelect();
  fillSelects(true);
  applyMainValuesToSelects(true);
  let hasUrlLook = false;
  if (params.has('outfit')) {
    const v = params.get('outfit') || '';
    if (v) ensureOption($('outfit'), v);
    if (v !== ($('outfit').value || '')) { $('outfit').value = v; hasUrlLook = true; urlPreviewOutfit = true; }
  }
  if (params.has('hat')) {
    const v = params.get('hat') || '';
    if (v) ensureOption($('hat'), v);
    if (v !== ($('hat').value || '')) { $('hat').value = v; hasUrlLook = true; urlPreviewHat = true; }
  }
  if (!boundPet() && initialBgParam && (isScene(initialBgParam) || initialBgParam === 'daily')) {
    ensureOption($('bg'), initialBgParam, bgLabelFor(initialBgParam));
    $('bg').value = initialBgParam;
  }
  wear(true); freeze(false); updateHeaderLabels(); syncNote();
  lastLookSig = `${$('outfit').value}|${$('hat').value}|${currentStageTheme()}`;
  if (hasUrlLook) syncNote('当前包含链接参数指定的试穿预览，未写入账号；点击「同步主页面搭配」可恢复主页面效果。');
  if (window.FocusPet3D && FocusPet3D.scan) FocusPet3D.scan();
});
})();
