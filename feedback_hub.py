#!/usr/bin/env python3
import argparse
import contextlib
import hashlib
import json
import os
import re
import ssl
import secrets
import signal
import socket
import sqlite3
import threading
import time
import urllib.error
import urllib.parse
import urllib.request
from http.cookies import CookieError, SimpleCookie
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parent
ADMIN_ACCOUNT_ID = '65e3a747ff26a96eca9b'
ADMIN_EMAIL = 'bukao660bugaiming@qq.com'
DEFAULT_HUB_PORT = 18765
FB_KINDS = ('idea', 'model', 'ref')
FB_KIND_LABELS = {'idea': '功能构想', 'model': '新伙伴建模', 'ref': '建模参考'}
LOCAL_ORIGIN_RE = re.compile(r'^https?://(127\.0\.0\.1|localhost)(:\d{1,5})?$')

_FB_LOCK = threading.RLock()
_FB_READY = set()
_NO_PROXY_OPENER = urllib.request.build_opener(urllib.request.ProxyHandler({}))


def _weather_ssl_context():
    ctx = ssl.create_default_context()
    if ctx.get_ca_certs():
        return ctx
    cands = []
    try:
        import certifi
        cands.append(certifi.where())
    except Exception:
        pass
    if os.environ.get('SSL_CERT_FILE'):
        cands.append(os.environ['SSL_CERT_FILE'])
    cands += ['/etc/ssl/cert.pem', '/usr/local/etc/openssl@3/cert.pem', '/opt/homebrew/etc/openssl@3/cert.pem']
    for p in cands:
        if p and os.path.exists(p):
            try:
                return ssl.create_default_context(cafile=p)
            except Exception:
                pass
    return ctx


_HTTPS_DIRECT_OPENER = urllib.request.build_opener(urllib.request.ProxyHandler({}), urllib.request.HTTPSHandler(context=_weather_ssl_context()))
_HTTPS_ENV_OPENER = urllib.request.build_opener(urllib.request.HTTPSHandler(context=_weather_ssl_context()))


def now():
    return int(time.time() * 1000)


def auth_db_path():
    return Path(os.environ.get('FOCUSPET_DB') or str(ROOT / 'data' / 'focuspet.sqlite3'))


def feedback_db_path():
    return Path(os.environ.get('FOCUSPET_FEEDBACK_DB') or str(ROOT / 'data' / 'focuspet-feedback.sqlite3'))


def connect_auth_ro():
    uri = 'file:' + urllib.parse.quote(str(auth_db_path())) + '?mode=ro'
    c = sqlite3.connect(uri, uri=True, timeout=10)
    c.row_factory = sqlite3.Row
    return c


@contextlib.contextmanager
def connect_fb():
    p = feedback_db_path()
    with _FB_LOCK:
        key = str(p.resolve())
        first = key not in _FB_READY
        if first:
            p.parent.mkdir(parents=True, exist_ok=True)
        c = sqlite3.connect(str(p), timeout=15)
        c.row_factory = sqlite3.Row
        try:
            c.execute('PRAGMA busy_timeout=10000')
            if first:
                c.executescript('''
CREATE TABLE IF NOT EXISTS feedback(
 id TEXT PRIMARY KEY,
 uid TEXT NOT NULL,
 name TEXT NOT NULL,
 fpid TEXT NOT NULL DEFAULT '',
 kind TEXT NOT NULL,
 title TEXT NOT NULL,
 content TEXT NOT NULL,
 ref TEXT NOT NULL DEFAULT '',
 created INTEGER NOT NULL,
 is_read INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS idx_feedback_created ON feedback(created DESC);
CREATE INDEX IF NOT EXISTS idx_feedback_uid ON feedback(uid, created DESC);
CREATE TABLE IF NOT EXISTS daily_plan(
 date TEXT PRIMARY KEY,
 bg_id TEXT NOT NULL DEFAULT '',
 poem_id TEXT NOT NULL DEFAULT '',
 updated_by TEXT NOT NULL DEFAULT '',
 updated_at INTEGER NOT NULL DEFAULT 0
);
''')
                c.commit()
                _FB_READY.add(key)
            yield c
            c.commit()
        except Exception:
            c.rollback()
            raise
        finally:
            c.close()


class HubError(Exception):
    def __init__(self, status, message):
        super().__init__(message)
        self.status = status
        self.message = message


def cookie_token(cookie_header, name='fp_session'):
    try:
        co = SimpleCookie(cookie_header or '')
        return co[name].value if name in co else ''
    except CookieError:
        return ''


def session_user(cookie_header):
    tok = cookie_token(cookie_header, 'fp_session')
    if not tok or len(tok) > 256:
        return None
    th = hashlib.sha256(tok.encode()).hexdigest()
    with contextlib.closing(connect_auth_ro()) as c:
        row = c.execute(
            'SELECT u.id, u.name, u.login, u.role, u.fpid, u.created, u.disabled, u.last_seen, u.wx_openid, u.data '
            'FROM users u JOIN sessions s ON u.id=s.uid '
            'WHERE s.token=? AND s.expires>? AND u.disabled=0 LIMIT 1',
            (th, now()),
        ).fetchone()
    return dict(row) if row else None


def is_admin_user(u):
    return bool(u and u.get('id') == ADMIN_ACCOUNT_ID)


def require_login(u):
    if not u:
        raise HubError(401, '请先登录后再使用此功能')


def require_admin(u):
    require_login(u)
    if not is_admin_user(u):
        raise HubError(403, '此内容仅供管理者本人查阅')


def _safe_int(v, default=0):
    try:
        return int(v)
    except (TypeError, ValueError):
        return default


def user_summary(row):
    try:
        dd = json.loads(row['data'] or '{}')
    except Exception:
        dd = {}
    if not isinstance(dd, dict):
        dd = {}
    recs = dd.get('records') if isinstance(dd.get('records'), list) else []
    seconds = 0
    count = 0
    for r in recs:
        if isinstance(r, dict):
            seconds += max(0, _safe_int(r.get('seconds'), 0))
            count += 1
    pets = [p for p in dd.get('pets', []) if isinstance(p, dict)] if isinstance(dd.get('pets'), list) else []
    pt = pets[0].get('type') if pets else dd.get('buddyBreedType')
    pt = pt if isinstance(pt, int) and 0 <= pt <= 20 else 0
    av = dd.get('avatar') if isinstance(dd.get('avatar'), str) else ''
    if not (av.startswith('pet:') and av[4:].isdigit()):
        av = f'pet:{pt}'
    login = str(row['login'] or '')
    sys_role = str(row['role'] or 'user')
    is_demo = login.startswith('demo:')
    goal = _safe_int(dd.get('goal'), 60)
    return {
        'id': row['id'],
        'name': row['name'],
        'fpid': row['fpid'] or '',
        'created': _safe_int(row['created'], 0),
        'lastSeen': _safe_int(row['last_seen'], 0),
        'disabled': bool(row['disabled']),
        'systemRole': sys_role,
        'isDemo': is_demo,
        'isManager': row['id'] == ADMIN_ACCOUNT_ID,
        'wx': bool(row['wx_openid']),
        'seconds': seconds,
        'count': count,
        'pets': len(pets),
        'goal': goal if 1 <= goal <= 1440 else 60,
        'avatar': av,
        'petType': pt,
    }



# ---------- 每日天幕与每日小诗：系统自动轮换 + 管理者提前一日预定 ----------
LUNAR_FEST_TABLE = {"2024":"02-09|02-10|02-24|06-10|08-10|09-17|10-11","2025":"01-28|01-29|02-12|05-31|08-29|10-06|10-29","2026":"02-16|02-17|03-03|06-19|08-19|09-25|10-18","2027":"02-05|02-06|02-20|06-09|08-08|09-15|10-08","2028":"01-25|01-26|02-09|05-28|08-26|10-03|10-26","2029":"02-12|02-13|02-27|06-16|08-16|09-22|10-16","2030":"02-02|02-03|02-17|06-05|08-05|09-12|10-05","2031":"01-22|01-23|02-06|06-24|08-24|10-01|10-24","2032":"02-10|02-11|02-25|06-12|08-12|09-19|10-12","2033":"01-30|01-31|02-14|06-01|08-01|09-08|10-01","2034":"02-18|02-19|03-05|06-20|08-20|09-27|10-20","2035":"02-07|02-08|02-22|06-10|08-10|09-16|10-09","2036":"01-27|01-28|02-11|05-30|08-28|10-04|10-27","2037":"02-14|02-15|03-01|06-18|08-17|09-24|10-17","2038":"02-03|02-04|02-18|06-07|08-07|09-13|10-07","2039":"01-23|01-24|02-07|05-27|08-26|10-02|10-26","2040":"02-11|02-12|02-26|06-14|08-14|09-20|10-14"}
DAILY_PLAN_MAX_DAYS = 90
_DAILY_BG_CACHE = None
_POEM_CACHE = None
_WEATHER_CACHE = {}
LUNAR_FEST_KEYS = ('chuxi', 'cny', 'lantern', 'dragon', 'qixi', 'mid', 'chongyang')
SOLAR_FESTIVALS = {
    '01-01': ('newyear', '节日 · 元旦新章'),
    '06-01': ('childrens', '节日 · 六一儿童节'),
    '10-01': ('national', '节日 · 国庆节'),
    '10-31': ('halloween', '节日 · 万圣夜'),
    '12-25': ('xmas', '节日 · 圣诞节'),
    '12-31': ('celebrate', '节日 · 跨年焰火'),
}
SEASON_POOLS = {
    0: (['balloon', 'wxdawn', 'mist', 'rain', 'terrace', 'lotus'], '春季'),
    1: (['balloon', 'lotus', 'terrace', 'saltstar', 'wxdawn', 'storm', 'rain', 'desert'], '夏季'),
    2: (['maple', 'wxdawn', 'saltstar', 'mist', 'terrace', 'balloon', 'desert'], '秋季'),
    3: (['snowpal', 'rime', 'saltstar', 'wxdawn', 'mist', 'storm'], '冬季'),
}
WEATHER_CITIES = {
    '北京': (39.9042, 116.4074), '上海': (31.2304, 121.4737), '杭州': (30.2741, 120.1551),
    '成都': (30.5728, 104.0668), '广州': (23.1291, 113.2644), '深圳': (22.5431, 114.0579),
    '武汉': (30.5928, 114.3055), '西安': (34.3416, 108.9398),
}
WMO_LABELS = {
    0: '晴朗无云', 1: '大部晴朗', 2: '局部多云', 3: '阴天', 45: '有雾', 48: '雾凇凝结',
    51: '小毛毛雨', 53: '毛毛雨', 55: '较强毛毛雨', 56: '冻毛毛雨', 57: '强冻毛毛雨',
    61: '小雨', 63: '中雨', 65: '大雨', 66: '冻雨', 67: '强冻雨',
    71: '小雪', 73: '中雪', 75: '大雪', 77: '雪粒',
    80: '阵雨', 81: '较强阵雨', 82: '强阵雨', 85: '阵雪', 86: '强阵雪',
    95: '雷雨', 96: '雷雨伴冰雹', 99: '强雷雨伴冰雹',
}


def _daily_bg_catalog():
    global _DAILY_BG_CACHE
    if _DAILY_BG_CACHE is None:
        _DAILY_BG_CACHE = json.loads((ROOT / 'public' / 'daily-bg.json').read_text(encoding='utf-8'))
    return _DAILY_BG_CACHE


def _daily_bg_map():
    return {x['id']: x for x in _daily_bg_catalog()}


def _poem_catalog():
    global _POEM_CACHE
    if _POEM_CACHE is None:
        items = json.loads((ROOT / 'public' / 'poems.json').read_text(encoding='utf-8'))
        _POEM_CACHE = (items, {p['id']: p for p in items})
    return _POEM_CACHE


def planned_poem_id_for_date(ds):
    if not _valid_date_str(ds):
        return ''
    p = feedback_db_path()
    if not p.exists():
        return ''
    try:
        uri = 'file:' + urllib.parse.quote(str(p)) + '?mode=ro'
        c = sqlite3.connect(uri, uri=True, timeout=3)
        try:
            r = c.execute('SELECT poem_id FROM daily_plan WHERE date=?', (ds,)).fetchone()
            return str(r[0] or '') if r else ''
        finally:
            c.close()
    except Exception:
        return ''


def today_str():
    tf = os.environ.get('FOCUSPET_TEST_DATE_FILE')
    if tf:
        try:
            v = Path(tf).read_text(encoding='utf-8').strip()
            if re.match(r'^\d{4}-\d{2}-\d{2}$', v) and __import__('datetime').date.fromisoformat(v).isoformat() == v:
                return v
        except Exception:
            pass
    return time.strftime('%Y-%m-%d', time.localtime())


def shift_day(ds, n):
    from datetime import date as _d, timedelta as _td
    return (_d.fromisoformat(ds) + _td(days=n)).isoformat()


def _valid_date_str(v):
    from datetime import date as _d
    if not isinstance(v, str) or not re.match(r'^\d{4}-\d{2}-\d{2}$', v):
        return False
    try:
        return _d.fromisoformat(v).isoformat() == v
    except ValueError:
        return False


def _query_val(query, key, default=''):
    if not isinstance(query, dict):
        return default
    v = query.get(key, default)
    if isinstance(v, list):
        return str(v[0]) if v else default
    return str(v) if v is not None else default


_SEASON_CYCLE_CACHE = {}


def _season_cycle_pool(y, sk, cyc):
    import random as _rnd
    key = (y, sk)
    lst = _SEASON_CYCLE_CACHE.get(key)
    if lst is None:
        lst = []
        _SEASON_CYCLE_CACHE[key] = lst
    base_pool = SEASON_POOLS[sk][0]
    while len(lst) <= cyc:
        c = len(lst)
        rnd = _rnd.Random(int.from_bytes(hashlib.sha256(f'focuspet-daily-bg|{y}|{sk}|{c}'.encode()).digest()[:8], 'big'))
        pool = list(base_pool)
        rnd.shuffle(pool)
        if lst:
            prev_last = lst[-1][-1]
            guard = 0
            while pool[0] == prev_last and guard < len(pool):
                pool.append(pool.pop(0))
                guard += 1
        lst.append(pool)
    return lst[cyc]


def auto_daily_bg(ds):
    """纯日期函数：节日/节气优先，其余按季节气象池确定性轮换且相邻日不重复。"""
    from datetime import date as _d
    dt = _d.fromisoformat(ds)
    md = f'{dt.month:02d}-{dt.day:02d}'
    y = dt.year
    row = LUNAR_FEST_TABLE.get(str(y))
    if row:
        parts = row.split('|')
        lut = dict(zip(LUNAR_FEST_KEYS, parts))
        if md == lut.get('chuxi'):
            return 'festspring', '节日 · 除夕'
        if md == lut.get('cny'):
            return 'festspring', '节日 · 春节'
        lunar_map = {
            'lantern': ('festlantern', '节日 · 元宵节'),
            'dragon': ('festdragon', '节日 · 端午节'),
            'qixi': ('festqixi', '节日 · 七夕节'),
            'mid': ('festmid', '节日 · 中秋节'),
            'chongyang': ('chongyang', '节日 · 重阳节'),
        }
        for k, val in lunar_map.items():
            if lut.get(k) == md:
                return val
    if md in SOLAR_FESTIVALS:
        return SOLAR_FESTIVALS[md]
    qm = int(y % 100 * 0.2422 + 4.81) - int(y % 100 / 4)
    if md == f'04-{qm:02d}':
        return 'rain', '节气 · 清明时节'
    if dt.month in (3, 4, 5):
        sk = 0
    elif dt.month in (6, 7, 8):
        sk = 1
    elif dt.month in (9, 10, 11):
        sk = 2
    else:
        sk = 3
    base_pool, sname = SEASON_POOLS[sk]
    clen = len(base_pool)
    cyc, pos = divmod(max(0, dt.toordinal() - _d(1970, 1, 1).toordinal()), clen)
    pool = _season_cycle_pool(y, sk, cyc)
    return pool[pos % clen], f'系统自动 · {sname}气象轮换'


def _resolve_bg_item(ds, row=None):
    bg_map = _daily_bg_map()
    if row and row.get('bg_id') in bg_map:
        item = dict(bg_map[row['bg_id']])
        item['source'] = 'manager'
        item['reasonLabel'] = '管理者预定天幕'
        return item
    aid, reason = auto_daily_bg(ds)
    item = dict(bg_map[aid])
    item['source'] = 'system'
    item['reasonLabel'] = reason
    return item


def _auto_bg_only(ds):
    aid, reason = auto_daily_bg(ds)
    item = dict(_daily_bg_map()[aid])
    item['source'] = 'system'
    item['reasonLabel'] = reason
    return item


def pick_daily_poem_for(d, uid, day_s):
    """与 server.py pick_daily_poem 完全一致的系统默认选诗规则。"""
    from datetime import date as _d, timedelta as _td
    items, pmap = _poem_catalog()
    yest = (_d.fromisoformat(day_s) - _td(days=1)).isoformat()
    ck = d.get('checkins') if isinstance(d.get('checkins'), dict) else {}
    y_pid = (ck.get(yest) or {}).get('poemId') if isinstance(ck.get(yest), dict) else None
    raw_hist = d.get('poemHistory') if isinstance(d.get('poemHistory'), list) else []
    hist = [x for x in raw_hist if x in pmap]
    used = set(hist)
    pool = [p for p in items if p['id'] not in used and p['id'] != y_pid]
    if not pool:
        recent = set(hist[-9:])
        pool = [p for p in items if p['id'] not in recent and p['id'] != y_pid]
    h = hashlib.sha256(f'{uid}|{day_s}'.encode('utf-8')).digest()
    return pool[int.from_bytes(h[:4], 'big') % len(pool)]


def _get_plan_row(ds):
    with connect_fb() as c:
        r = c.execute('SELECT date, bg_id, poem_id, updated_at FROM daily_plan WHERE date=?', (ds,)).fetchone()
    return {'date': r['date'], 'bg_id': r['bg_id'], 'poem_id': r['poem_id'], 'updated_at': r['updated_at']} if r else None


def _daily_payload(u, query):
    ds = today_str()
    tmr = shift_day(ds, 1)
    adm = is_admin_user(u)
    with connect_fb() as c:
        rows = c.execute('SELECT date, bg_id, poem_id, updated_at FROM daily_plan WHERE date>=? ORDER BY date ASC LIMIT 150', (ds,)).fetchall()
    plan_map = {r['date']: {'bg_id': r['bg_id'], 'poem_id': r['poem_id'], 'updated_at': r['updated_at']} for r in rows}
    bg_map = _daily_bg_map()
    pmap = _poem_catalog()[1]
    today_row = plan_map.get(ds)
    tmr_row = plan_map.get(tmr)
    tmr_bg = _resolve_bg_item(tmr, tmr_row)
    out = {
        'ok': True,
        'date': ds,
        'tomorrowDate': tmr,
        'serverNow': now(),
        'bg': _resolve_bg_item(ds, today_row),
        'tomorrowBg': {k: tmr_bg[k] for k in ('id', 'name', 'group', 'tag', 'desc', 'source')},
        'tomorrowBgSource': tmr_bg['source'],
        'poemManaged': bool(today_row and today_row.get('poem_id')),
        'catalog': _daily_bg_catalog(),
        'isAdmin': adm,
    }
    if adm:
        try:
            ud = json.loads(u.get('data') or '{}')
        except Exception:
            ud = {}
        if not isinstance(ud, dict):
            ud = {}
        for_s = _query_val(query, 'for', tmr).strip() or tmr
        if not _valid_date_str(for_s) or for_s < ds:
            raise HubError(400, '仅可查阅当日或未来日期的安排详情')
        f_row = plan_map.get(for_s)
        f_bg = _resolve_bg_item(for_s, f_row)
        f_auto_bg = _auto_bg_only(for_s)
        f_pid = (f_row or {}).get('poem_id') or ''
        f_poem = pmap.get(f_pid)
        f_auto_poem = pick_daily_poem_for(ud, u['id'], for_s)
        plans_list = []
        for r in rows:
            if r['date'] < tmr:
                continue
            pr = plan_map[r['date']]
            pb = _resolve_bg_item(r['date'], pr)
            plans_list.append({
                'date': r['date'],
                'bgId': pr['bg_id'],
                'poemId': pr['poem_id'],
                'bgName': pb['name'],
                'poemTitle': pmap[pr['poem_id']]['title'] if pr['poem_id'] in pmap else '',
                'updatedAt': pr['updated_at'],
            })
        out['admin'] = {
            'forDate': {
                'date': for_s,
                'bg': f_bg,
                'autoBg': f_auto_bg,
                'plan': {'bgId': f_row['bg_id'], 'poemId': f_row['poem_id']} if f_row else None,
                'poem': f_poem,
                'autoPoem': f_auto_poem,
            },
            'todayPlan': {'bgId': (today_row or {}).get('bg_id', ''), 'poemId': (today_row or {}).get('poem_id', '')},
            'plans': plans_list[:60],
        }
    return out


def _save_daily_plan(u, body):
    require_admin(u)
    if not isinstance(body, dict):
        raise HubError(400, '请求格式有误')
    ds = str(body.get('date') or '').strip()
    if not _valid_date_str(ds):
        raise HubError(400, '日期格式无效，请使用 YYYY-MM-DD')
    t = today_str()
    min_d, max_d = shift_day(t, 1), shift_day(t, DAILY_PLAN_MAX_DAYS)
    if ds < min_d:
        raise HubError(400, '按规则须提前一天预定：仅可设置明日或更晚日期的安排，当日内容不作更改')
    if ds > max_d:
        raise HubError(400, f'预定日期最远支持未来 {DAILY_PLAN_MAX_DAYS} 天')
    bg_map, pmap = _daily_bg_map(), _poem_catalog()[1]
    old = _get_plan_row(ds) or {'bg_id': '', 'poem_id': ''}
    bg_id = old['bg_id'] if 'bgId' not in body else str(body.get('bgId') or '').strip()
    poem_id = old['poem_id'] if 'poemId' not in body else str(body.get('poemId') or '').strip()
    if bg_id and bg_id not in bg_map:
        raise HubError(400, '所选天幕不在每日背景图鉴中')
    if poem_id and poem_id not in pmap:
        raise HubError(400, '所选小诗不在诗库中')
    with connect_fb() as c:
        if not bg_id and not poem_id:
            c.execute('DELETE FROM daily_plan WHERE date=?', (ds,))
        else:
            c.execute(
                'INSERT INTO daily_plan(date, bg_id, poem_id, updated_by, updated_at) VALUES(?,?,?,?,?) '
                'ON CONFLICT(date) DO UPDATE SET bg_id=excluded.bg_id, poem_id=excluded.poem_id, updated_by=excluded.updated_by, updated_at=excluded.updated_at',
                (ds, bg_id, poem_id, u['id'], now()),
            )
    if bg_id or poem_id:
        msg = f'已保存 {ds[5:7]} 月 {ds[8:10]} 日的预定安排；未指定的项目仍将按系统默认执行。'
    else:
        msg = f'已清除 {ds[5:7]} 月 {ds[8:10]} 日的全部预定，当日天幕与小诗恢复系统自动安排。'
    q = {'for': [ds]}
    out = _daily_payload(u, q)
    out['message'] = msg
    return out


REBIND_POEM_SQL = (
    "UPDATE users SET data = json_set("
    "json_patch(data, ?1), "
    "'$.poemHistory', "
    "CASE WHEN EXISTS (SELECT 1 FROM json_each(COALESCE(json_extract(data,'$.poemHistory'),'[]')) WHERE value=?2) "
    "THEN COALESCE(json_extract(data,'$.poemHistory'),'[]') "
    "ELSE json_insert(COALESCE(json_extract(data,'$.poemHistory'),'[]'),'$[#]',?2) END"
    ") WHERE id=?3"
)


def _rebind_today_poem(u):
    require_login(u)
    ds = today_str()
    row = _get_plan_row(ds)
    pid = (row or {}).get('poem_id') or ''
    pmap = _poem_catalog()[1]
    if not pid or pid not in pmap:
        return {'ok': True, 'changed': False, 'reason': 'system', 'date': ds}
    c = sqlite3.connect(str(auth_db_path()), timeout=10, isolation_level=None)
    try:
        c.execute('PRAGMA busy_timeout=8000')
        raw = c.execute('SELECT data FROM users WHERE id=?', (u['id'],)).fetchone()
        if not raw:
            return {'ok': True, 'changed': False, 'reason': 'no_user', 'date': ds}
        try:
            d = json.loads(raw[0] or '{}')
        except Exception:
            d = {}
        ck = d.get('checkins') if isinstance(d.get('checkins'), dict) else {}
        rec = ck.get(ds)
        pd = d.get('poemDict') if isinstance(d.get('poemDict'), dict) else {}
        if not isinstance(rec, dict):
            return {'ok': True, 'changed': False, 'reason': 'not_checked_in', 'date': ds}
        if pd.get(ds):
            return {'ok': True, 'changed': False, 'reason': 'dict_done', 'date': ds, 'poemId': rec.get('poemId')}
        if rec.get('poemId') == pid:
            return {'ok': True, 'changed': False, 'reason': 'already', 'date': ds, 'poemId': pid}
        patch = json.dumps({'checkins': {ds: {'poemId': pid}}}, ensure_ascii=False)
        cur = c.execute(REBIND_POEM_SQL, (patch, pid, u['id']))
        return {'ok': True, 'changed': bool(cur.rowcount), 'reason': 'rebound' if cur.rowcount else 'noop', 'date': ds, 'poemId': pid}
    finally:
        c.close()


def _weather_bg_for_code(code):
    if code == 0:
        return 'balloon'
    if code in (1, 2):
        return 'wxdawn'
    if code == 3:
        return 'mist'
    if code == 45:
        return 'mist'
    if code == 48:
        return 'rime'
    if code in (51, 53, 56, 61, 80):
        return 'rain'
    if code in (55, 57, 63, 65, 66, 67, 81, 82):
        return 'storm' if code in (65, 82) else 'rain'
    if code in (71, 73, 75, 77, 85, 86):
        return 'snowpal'
    if code in (95, 96, 99):
        return 'storm'
    return 'balloon'


def _daily_weather(u, query):
    require_login(u)
    city = _query_val(query, 'city', '北京').strip() or '北京'
    if city not in WEATHER_CITIES:
        raise HubError(400, '暂不支持该城市，请选择预设城市查询实时气象')
    cached_hit = _WEATHER_CACHE.get(city)
    if cached_hit and now() - cached_hit[0] < 600000:
        out = dict(cached_hit[1])
        out['cached'] = True
        return out
    lat, lon = WEATHER_CITIES[city]
    url = ('https://api.open-meteo.com/v1/forecast?latitude=' + f'{lat:.4f}&longitude={lon:.4f}'
           '&current=temperature_2m,weather_code&timezone=Asia%2FShanghai')
    data = None
    for opener in (lambda: _HTTPS_DIRECT_OPENER.open(url, timeout=5.0), lambda: _HTTPS_ENV_OPENER.open(url, timeout=6.0)):
        try:
            with opener() as r:
                data = json.loads(r.read().decode('utf-8'))
            break
        except Exception:
            continue
    if not isinstance(data, dict) or not isinstance(data.get('current'), dict):
        raise HubError(503, '实时气象服务暂未连通，请稍后再试，或参考系统季节气象轮换')
    cur = data['current']
    try:
        code = int(cur.get('weather_code', 0))
        temp = round(float(cur.get('temperature_2m', 0)), 1)
    except (TypeError, ValueError):
        raise HubError(503, '实时气象数据格式异常，请稍后再试')
    bg_id = _weather_bg_for_code(code)
    bg = dict(_daily_bg_map()[bg_id])
    out = {
        'ok': True, 'city': city, 'temp': temp, 'code': code,
        'weatherLabel': WMO_LABELS.get(code, '天气变化'),
        'suggestedBgId': bg_id, 'bg': bg,
        'observedAt': str(cur.get('time') or ''), 'cached': False,
    }
    _WEATHER_CACHE[city] = (now(), out)
    return out


def _fb_row_dict(r):
    return {
        'id': r['id'],
        'uid': r['uid'],
        'name': r['name'],
        'fpid': r['fpid'] or '',
        'kind': r['kind'],
        'kindLabel': FB_KIND_LABELS.get(r['kind'], '建议'),
        'title': r['title'],
        'content': r['content'],
        'ref': r['ref'] or '',
        'created': r['created'],
        'read': bool(r['is_read']),
    }


def _validate_feedback(b):
    kind = str(b.get('kind') or '').strip()
    if kind not in FB_KINDS:
        raise HubError(400, '请选择建言的类别')
    title = str(b.get('title') or '').strip()
    if not title:
        raise HubError(400, '请填写建言标题')
    if len(title) > 60:
        raise HubError(400, '建言标题请控制在 60 字以内')
    content = str(b.get('content') or '').strip()
    if not content:
        raise HubError(400, '请填写具体的建议内容')
    if len(content) > 2000:
        raise HubError(400, '建议内容请控制在 2000 字以内，较长篇幅可通过邮件投递')
    ref = str(b.get('ref') or '').strip()
    if ref:
        if len(ref) > 300 or re.search(r'\s', ref) or not (ref.startswith('https://') or ref.startswith('http://')):
            raise HubError(400, '参考链接需以 https:// 或 http:// 开头，且不超过 300 字符')
    return kind, title, content, ref


def _list_users_payload():
    with contextlib.closing(connect_auth_ro()) as c:
        rows = c.execute(
            'SELECT id, login, name, role, created, disabled, data, fpid, wx_openid, last_seen '
            'FROM users ORDER BY created DESC LIMIT 1000'
        ).fetchall()
    users = [user_summary(r) for r in rows]
    stats = {
        'total': len(users),
        'registered': sum(1 for x in users if x['systemRole'] == 'user' and not x['isDemo']),
        'demo': sum(1 for x in users if x['isDemo']),
        'system': sum(1 for x in users if x['systemRole'] != 'user' and not x['isDemo']),
        'online': sum(1 for x in users if not x['disabled'] and now() - x['lastSeen'] < 300000),
    }
    return {'ok': True, 'users': users, 'stats': stats, 'serverNow': now()}


def _list_feedback_payload():
    with connect_fb() as c:
        rows = c.execute('SELECT * FROM feedback ORDER BY created DESC LIMIT 500').fetchall()
        tot, unr = c.execute('SELECT COUNT(*), COALESCE(SUM(CASE WHEN is_read=0 THEN 1 ELSE 0 END),0) FROM feedback').fetchone()
    return {'ok': True, 'items': [_fb_row_dict(r) for r in rows], 'total': tot or 0, 'unread': unr or 0, 'email': ADMIN_EMAIL}


# ---------- 管理者自由衣橱、账号详情查阅与公开资料标签 ----------
_SHOP_MAP_CACHE = None
_SPECIES_NAMES_CACHE = None

PROFILE_GENDERS = ('保密', '男', '女')
ZODIAC_LIST = ('白羊座', '金牛座', '双子座', '巨蟹座', '狮子座', '处女座', '天秤座', '天蝎座', '射手座', '摩羯座', '水瓶座', '双鱼座')
MBTI_CODES = ('ISTJ', 'ISFJ', 'INFJ', 'INTJ', 'ISTP', 'ISFP', 'INFP', 'INTP', 'ESTP', 'ESFP', 'ENFP', 'ENTP', 'ESTJ', 'ESFJ', 'ENFJ', 'ENTJ')
_ZODIAC_BOUNDARIES = (
    ((1, 20), '水瓶座'), ((2, 19), '双鱼座'), ((3, 21), '白羊座'), ((4, 20), '金牛座'),
    ((5, 21), '双子座'), ((6, 22), '巨蟹座'), ((7, 23), '狮子座'), ((8, 23), '处女座'),
    ((9, 23), '天秤座'), ((10, 24), '天蝎座'), ((11, 23), '射手座'), ((12, 22), '摩羯座'),
)


def _shop_map():
    global _SHOP_MAP_CACHE
    if _SHOP_MAP_CACHE is None:
        try:
            arr = json.loads((ROOT / 'public' / 'shop.json').read_text(encoding='utf-8'))
            _SHOP_MAP_CACHE = {str(x['id']): x for x in arr if isinstance(x, dict) and x.get('id')}
        except Exception:
            _SHOP_MAP_CACHE = {}
    return _SHOP_MAP_CACHE


def _species_names():
    global _SPECIES_NAMES_CACHE
    if _SPECIES_NAMES_CACHE is None:
        try:
            raw = (ROOT / 'public' / 'species.js').read_text(encoding='utf-8')
            arr, _ = json.JSONDecoder().raw_decode(raw[raw.index('['):])
            _SPECIES_NAMES_CACHE = {i: str(it.get('name') or '伙伴') for i, it in enumerate(arr) if isinstance(it, dict)}
        except Exception:
            _SPECIES_NAMES_CACHE = {}
    return _SPECIES_NAMES_CACHE


def _clean_text(v):
    if v is None:
        return ''
    s = v if isinstance(v, str) else str(v)
    return ''.join(ch for ch in s if ord(ch) >= 32 and ord(ch) != 127).strip()


def _zodiac_for(birthday):
    if not _valid_date_str(birthday):
        return ''
    md = (int(birthday[5:7]), int(birthday[8:10]))
    if md < (1, 20) or md >= (12, 22):
        return '摩羯座'
    cur = '摩羯座'
    for start, name in _ZODIAC_BOUNDARIES:
        if md >= start:
            cur = name
    return cur


def sanitize_profile_info(raw, strict=False):
    src = raw if isinstance(raw, dict) else {}
    gender = str(src.get('gender') or '保密').strip()
    if gender not in PROFILE_GENDERS:
        if strict:
            raise HubError(400, '性别选项有误，请选择男、女或保密')
        gender = '保密'
    birthday = str(src.get('birthday') or '').strip()
    if birthday:
        if not _valid_date_str(birthday) or not ('1900-01-01' <= birthday <= today_str()):
            if strict:
                raise HubError(400, '请选择有效的出生日期（1900 年 1 月 1 日至今日之间）')
            birthday = ''
    zodiac = _zodiac_for(birthday) if birthday else str(src.get('zodiac') or '').strip()
    if zodiac not in ZODIAC_LIST:
        if strict and zodiac:
            raise HubError(400, '请选择正确的十二星座')
        zodiac = ''
    mbti = str(src.get('mbti') or '').strip().upper()
    if mbti not in MBTI_CODES:
        if strict and mbti:
            raise HubError(400, '请选择正确的 16 型 MBTI 人格')
        mbti = ''
    region = _clean_text(src.get('region'))
    if len(region) > 12:
        if strict:
            raise HubError(400, '地区信息请控制在 12 个字以内')
        region = region[:12]
    raw_tags = src.get('tags') if isinstance(src.get('tags'), list) else []
    if strict and 'tags' in src and not isinstance(src.get('tags'), list):
        raise HubError(400, '个性标签格式有误')
    tags = []
    for t in raw_tags:
        ct = _clean_text(t)
        if not ct:
            continue
        if len(ct) > 8:
            if strict:
                raise HubError(400, '每个个性标签请控制在 8 个字以内')
            ct = ct[:8]
        if ct not in tags:
            tags.append(ct)
    if strict and len(tags) > 4:
        raise HubError(400, '个性标签最多选择 4 个')
    if not strict:
        tags = tags[:4]
    return {'gender': gender, 'birthday': birthday, 'zodiac': zodiac, 'mbti': mbti, 'region': region, 'tags': tags}


def _open_auth_rw():
    c = sqlite3.connect(str(auth_db_path()), timeout=10, isolation_level=None)
    c.execute('PRAGMA busy_timeout=8000')
    return c


def _sync_desktop_bubble_only(d, uid):
    try:
        st = Path(os.environ.get('FOCUSPET_DESKTOP_STATE') or str(ROOT / 'data' / 'desktop-pet-live.json'))
        if not st.is_file():
            return
        prev = json.loads(st.read_text(encoding='utf-8'))
        if not isinstance(prev, dict) or str(prev.get('uid') or '') != str(uid):
            return
        nb = str(d.get('bubbleStyle') or '')
        if str(prev.get('bubbleStyle') or '') == nb:
            return
        prev['bubbleStyle'] = nb
        prev['updatedAt'] = now()
        tmp = st.with_name(st.name + f'.tmp.{os.getpid()}.hub')
        tmp.write_text(json.dumps(prev, ensure_ascii=False), encoding='utf-8')
        os.replace(tmp, st)
    except Exception:
        pass


def _read_user_data_row(c, uid):
    raw = c.execute('SELECT data FROM users WHERE id=?', (uid,)).fetchone()
    if not raw:
        raise HubError(404, '未找到该账号的数据记录')
    try:
        d = json.loads(raw[0] or '{}')
    except Exception:
        d = {}
    return d if isinstance(d, dict) else {}


def _save_profile_info(u, body):
    require_login(u)
    if not isinstance(body, dict):
        raise HubError(400, '请求格式有误')
    src = body.get('profileInfo') if isinstance(body.get('profileInfo'), dict) else body
    clean = sanitize_profile_info(src, strict=True)
    bio_given = 'bio' in body
    bio_val = _clean_text(body.get('bio'))
    if bio_given and len(bio_val) > 60:
        raise HubError(400, '个性签名请控制在 60 字以内')
    c = _open_auth_rw()
    try:
        d = _read_user_data_row(c, u['id'])
        if not bio_given:
            bio_val = _clean_text(d.get('bio'))[:60]
        d['profileInfo'] = clean
        d['bio'] = bio_val
        cur = c.execute('UPDATE users SET data=? WHERE id=?', (json.dumps(d, ensure_ascii=False), u['id']))
        if not cur.rowcount:
            raise HubError(404, '未找到当前登录账号')
    finally:
        c.close()
    return {'ok': True, 'profileInfo': clean, 'bio': bio_val, 'message': '个人资料与标签已保存'}


def _get_profile_info(u, query):
    require_login(u)
    uid = _query_val(query, 'uid', '').strip() or str(u['id'])
    if len(uid) > 64:
        raise HubError(400, '账号编号有误')
    with contextlib.closing(connect_auth_ro()) as c:
        row = c.execute('SELECT id, data FROM users WHERE id=? AND disabled=0', (uid,)).fetchone()
    if not row:
        raise HubError(404, '未找到该用户的公开资料')
    try:
        d = json.loads(row['data'] or '{}')
    except Exception:
        d = {}
    if not isinstance(d, dict):
        d = {}
    pi = sanitize_profile_info(d.get('profileInfo'))
    pub_pi = {k: pi[k] for k in ('gender', 'zodiac', 'mbti', 'region', 'tags')}
    return {
        'ok': True,
        'uid': row['id'],
        'profileInfo': pub_pi,
        'bio': _clean_text(d.get('bio'))[:60],
    }


def _manager_shop(u, body):
    require_admin(u)
    if not isinstance(body, dict):
        raise HubError(400, '请求格式有误')
    op = str(body.get('op') or body.get('action') or '').strip()
    if op not in ('buy', 'buyOnly', 'buyEquip', 'equip', 'unequip', 'seed'):
        raise HubError(400, '不支持的操作类型')
    item_id = str(body.get('item') or '').strip()
    kind_arg = str(body.get('kind') or '').strip()
    shop = _shop_map()
    z = shop.get(item_id) if item_id else None
    is_bubble = kind_arg == 'bubble' or (z and z.get('kind') == 'bubble')
    c = _open_auth_rw()
    try:
        d = _read_user_data_row(c, u['id'])
        old_bubble = str(d.get('bubbleStyle') or '')
        inv = []
        for x in (d.get('inventory') if isinstance(d.get('inventory'), list) else []):
            if isinstance(x, str) and x and x not in inv:
                inv.append(x)
        d['inventory'] = inv
        msg = ''
        pet_id_out = ''
        if is_bubble:
            if item_id and not z:
                raise HubError(400, '商品不存在')
            d.pop('bubbleSkin', None)
            if op == 'unequip':
                d['bubbleStyle'] = ''
                msg = '已恢复经典默认气泡，未消耗金币'
            elif op == 'buyOnly':
                if not z or z.get('kind') != 'bubble':
                    raise HubError(400, '请指定有效的气泡商品')
                if z.get('archived'):
                    raise HubError(400, '旧版归档商品仅供陈列回顾，不支持实装使用')
                if item_id not in inv:
                    inv.append(item_id)
                msg = f"已将气泡「{z.get('name') or item_id}」收入您的库存，未消耗金币"
            else:
                if not z or z.get('kind') != 'bubble':
                    raise HubError(400, '请指定有效的气泡商品')
                if z.get('archived'):
                    raise HubError(400, '旧版归档商品仅供陈列回顾，不支持实装使用')
                if item_id not in inv:
                    inv.append(item_id)
                d['bubbleStyle'] = item_id
                msg = f"已为您装备气泡「{z.get('name') or item_id}」，未消耗金币"
        elif op == 'buyOnly' and z and z.get('kind') not in ('seed', 'bubble'):
            if not z or z.get('archived'):
                raise HubError(400, '商品不存在或仅供陈列回顾')
            if item_id not in inv:
                inv.append(item_id)
            msg = f"已将「{z.get('name') or item_id}」收入您的衣橱库存，未消耗金币"
        elif op == 'seed' or (z and z.get('kind') == 'seed' and op != 'unequip'):
            if not z or z.get('kind') != 'seed':
                raise HubError(400, '请指定有效的种子商品')
            crop = z.get('crop')
            if not crop:
                raise HubError(400, '种子商品数据有误')
            cnt = _safe_int(body.get('count'), 1)
            if cnt < 1 or cnt > 10:
                raise HubError(400, '单次领取种子数量需在 1 至 10 份之间')
            bag = d.get('seedBag') if isinstance(d.get('seedBag'), dict) else {}
            bag[crop] = max(0, _safe_int(bag.get(crop), 0)) + cnt
            d['seedBag'] = bag
            msg = f"已为您的农场领取「{z.get('name') or crop}」×{cnt}，未消耗金币"
        else:
            pets = [p for p in (d.get('pets') if isinstance(d.get('pets'), list) else []) if isinstance(p, dict) and not p.get('archived')]
            if not pets:
                raise HubError(400, '您当前还没有可装扮的伙伴')
            pet_id = str(body.get('pet') or '').strip()
            if pet_id:
                q = next((p for p in pets if str(p.get('id')) == pet_id), None)
                if not q:
                    raise HubError(400, '未找到指定的目标伙伴')
            else:
                q = next((p for p in pets if str(p.get('id')) == str(d.get('active') or '')), None) or pets[0]
            pt = _safe_int(q.get('type'), -1)
            pet_id_out = str(q.get('id') or '')
            if op == 'unequip':
                slot = kind_arg or (z.get('kind') if z else '')
                if slot not in ('outfit', 'head', 'background', 'accessory'):
                    raise HubError(400, '请指定要卸下的装扮部位')
                q[slot] = ''
                msg = '已卸下对应装扮，恢复初始外观'
            else:
                if not z:
                    raise HubError(400, '商品不存在')
                if z.get('archived'):
                    raise HubError(400, '旧版归档商品仅供陈列回顾，不支持实装使用')
                zkind = z.get('kind')
                if zkind not in ('outfit', 'head', 'background', 'accessory'):
                    raise HubError(400, '该商品不支持伙伴穿戴')
                zpt = z.get('petType')
                if isinstance(zpt, int) and zpt != pt:
                    sp = _species_names().get(zpt, '特定伙伴')
                    raise HubError(400, f'此单品为「{sp}」专属款式，请选择对应品种的伙伴装备')
                if item_id not in inv:
                    inv.append(item_id)
                q[zkind] = item_id
                msg = f"已为伙伴装备「{z.get('name') or item_id}」，未消耗金币"
        c.execute('UPDATE users SET data=? WHERE id=?', (json.dumps(d, ensure_ascii=False), u['id']))
        if is_bubble and str(d.get('bubbleStyle') or '') != old_bubble:
            _sync_desktop_bubble_only(d, u['id'])
        return {
            'ok': True, 'op': op, 'item': item_id, 'petId': pet_id_out,
            'coins': _safe_int(d.get('coins'), 0), 'inventory': inv,
            'bubbleStyle': str(d.get('bubbleStyle') or ''), 'message': msg,
        }
    finally:
        c.close()


def _user_detail(u, query):
    require_admin(u)
    uid = _query_val(query, 'id', '').strip() or _query_val(query, 'uid', '').strip()
    if not uid or len(uid) > 64:
        raise HubError(400, '请指定要查阅的账号')
    with contextlib.closing(connect_auth_ro()) as c:
        row = c.execute(
            'SELECT id, login, name, role, created, disabled, data, fpid, wx_openid, last_seen FROM users WHERE id=?',
            (uid,),
        ).fetchone()
        if not row:
            raise HubError(404, '未找到该用户账号')
        summary = user_summary(row)
        try:
            jrows = c.execute('SELECT likes, comments FROM journal_posts WHERE uid=?', (uid,)).fetchall()
        except Exception:
            jrows = []
        like_total = 0
        comment_total = 0
        for jr in jrows:
            try:
                ls = json.loads(jr['likes'] or '[]')
            except Exception:
                ls = []
            if isinstance(ls, list):
                like_total += len(ls)
            try:
                cs = json.loads(jr['comments'] or '[]')
            except Exception:
                cs = []
            if isinstance(cs, list):
                comment_total += len(cs)
        try:
            friends_count = c.execute(
                "SELECT COUNT(*) FROM friends WHERE status='accepted' AND (a=? OR b=?)", (uid, uid)
            ).fetchone()[0] or 0
        except Exception:
            friends_count = 0
    try:
        d = json.loads(row['data'] or '{}')
    except Exception:
        d = {}
    if not isinstance(d, dict):
        d = {}
    sp_names = _species_names()
    pets_out = []
    for p in (d.get('pets') if isinstance(d.get('pets'), list) else []):
        if not isinstance(p, dict) or p.get('archived'):
            continue
        t = _safe_int(p.get('type'), -1)
        xp = max(0, _safe_int(p.get('xp'), 0))
        pets_out.append({
            'id': str(p.get('id') or ''),
            'type': t,
            'speciesName': sp_names.get(t, '伙伴'),
            'level': 1 + int((xp / 60.0) ** 0.5),
            'xp': xp,
            'mood': _safe_int(p.get('mood'), 60),
            'outfit': str(p.get('outfit') or ''),
            'head': str(p.get('head') or ''),
            'background': str(p.get('background') or ''),
            'accessory': str(p.get('accessory') or ''),
            'seconds': max(0, _safe_int(p.get('seconds'), 0)),
        })
    inv = []
    for x in (d.get('inventory') if isinstance(d.get('inventory'), list) else []):
        if isinstance(x, str) and x and x not in inv:
            inv.append(x)
    inv = inv[:500]
    seed_bag = {}
    if isinstance(d.get('seedBag'), dict):
        for k, v in d['seedBag'].items():
            ks = str(k)
            if 0 < len(ks) <= 24:
                cnt = _safe_int(v, 0)
                if cnt > 0:
                    seed_bag[ks] = cnt
    ck = d.get('checkins') if isinstance(d.get('checkins'), dict) else {}
    pd = d.get('poemDict') if isinstance(d.get('poemDict'), dict) else {}
    ck_days = {k for k in ck.keys() if _valid_date_str(k)}
    cur_day = today_str()
    if cur_day not in ck_days:
        cur_day = shift_day(cur_day, -1)
    ck_streak = 0
    while cur_day in ck_days and ck_streak < 10000:
        ck_streak += 1
        cur_day = shift_day(cur_day, -1)
    with connect_fb() as c:
        frows = c.execute('SELECT * FROM feedback WHERE uid=? ORDER BY created DESC LIMIT 30', (uid,)).fetchall()
    av = summary['avatar']
    acct = {
        'id': summary['id'], 'name': summary['name'], 'fpid': summary['fpid'],
        'created': summary['created'], 'lastSeen': summary['lastSeen'], 'disabled': summary['disabled'],
        'systemRole': summary['systemRole'], 'isDemo': summary['isDemo'], 'isManager': summary['isManager'],
        'wx': summary['wx'], 'seconds': summary['seconds'], 'count': summary['count'],
        'petCount': summary['pets'], 'goal': summary['goal'], 'petType': summary['petType'],
        'avatar': av if av.startswith('pet:') else '',
        'bio': _clean_text(d.get('bio'))[:60],
        'profileInfo': sanitize_profile_info(d.get('profileInfo')),
        'coins': _safe_int(d.get('coins'), 0), 'energy': _safe_int(d.get('energy'), 0), 'food': _safe_int(d.get('food'), 0),
        'bubbleStyle': str(d.get('bubbleStyle') or ''),
        'seedBag': seed_bag, 'inventoryCount': len(inv),
        'checkinTotal': len(ck_days), 'checkinStreak': ck_streak, 'poemDictCount': len(pd),
        'journal': {'postCount': len(jrows), 'likeTotal': like_total, 'commentTotal': comment_total},
        'friendsCount': friends_count, 'public': bool(d.get('public', True)),
    }
    return {
        'ok': True, 'user': acct, 'pets': pets_out, 'inventory': inv,
        'feedback': [_fb_row_dict(r) for r in frows], 'serverNow': now(),
    }


def handle_api(method, path, query, body, cookie_header, native=True):
    is_hub = (
        path in ('/api/hub/ping', '/api/hub/summary', '/api/hub/users', '/api/hub/daily')
        or path in ('/api/hub/daily/plan', '/api/hub/daily/rebind-poem', '/api/hub/daily/weather')
        or path in ('/api/feedback', '/api/feedback/read', '/api/feedback/mine')
        or path in ('/api/hub/manager/shop', '/api/hub/user-detail', '/api/hub/profile')
    )
    if not is_hub:
        return None, None
    try:
        if path == '/api/hub/ping' and method == 'GET':
            return 200, {'ok': True, 'native': bool(native), 'service': 'focuspet-hub', 'email': ADMIN_EMAIL}

        u = session_user(cookie_header)

        if path == '/api/hub/summary' and method == 'GET':
            require_login(u)
            adm = is_admin_user(u)
            unr = 0
            if adm:
                with connect_fb() as c:
                    unr = c.execute('SELECT COUNT(*) FROM feedback WHERE is_read=0').fetchone()[0] or 0
            return 200, {'ok': True, 'isAdmin': adm, 'email': ADMIN_EMAIL, 'unread': unr if adm else 0, 'serverNow': now()}

        if path == '/api/hub/users' and method == 'GET':
            require_admin(u)
            return 200, _list_users_payload()

        if path == '/api/hub/manager/shop' and method == 'POST':
            return 200, _manager_shop(u, body)

        if path == '/api/hub/user-detail' and method == 'GET':
            return 200, _user_detail(u, query)

        if path == '/api/hub/profile' and method == 'GET':
            return 200, _get_profile_info(u, query)

        if path == '/api/hub/profile' and method == 'POST':
            return 200, _save_profile_info(u, body)

        if path == '/api/hub/daily' and method == 'GET':
            require_login(u)
            return 200, _daily_payload(u, query)

        if path == '/api/hub/daily/plan' and method == 'POST':
            return 200, _save_daily_plan(u, body)

        if path == '/api/hub/daily/rebind-poem' and method == 'POST':
            return 200, _rebind_today_poem(u)

        if path == '/api/hub/daily/weather' and method == 'GET':
            return 200, _daily_weather(u, query)

        if path == '/api/feedback' and method == 'GET':
            require_admin(u)
            return 200, _list_feedback_payload()

        if path == '/api/feedback/mine' and method == 'GET':
            require_login(u)
            with connect_fb() as c:
                rows = c.execute('SELECT * FROM feedback WHERE uid=? ORDER BY created DESC LIMIT 20', (u['id'],)).fetchall()
            return 200, {'ok': True, 'items': [_fb_row_dict(r) for r in rows]}

        if path == '/api/feedback' and method == 'POST':
            require_login(u)
            if not isinstance(body, dict):
                raise HubError(400, '请求格式有误')
            kind, title, content, ref = _validate_feedback(body)
            with connect_fb() as c:
                recent = c.execute('SELECT COUNT(*) FROM feedback WHERE uid=? AND created>?', (u['id'], now() - 60000)).fetchone()[0]
                if recent >= 6:
                    raise HubError(429, '呈递较为频繁，请稍候片刻再提交')
                fid = secrets.token_hex(10)
                c.execute(
                    'INSERT INTO feedback(id, uid, name, fpid, kind, title, content, ref, created, is_read) VALUES(?,?,?,?,?,?,?,?,?,0)',
                    (fid, u['id'], str(u['name'])[:24], str(u['fpid'] or ''), kind, title, content, ref, now()),
                )
            return 200, {'ok': True, 'id': fid, 'message': '建议已呈递管理者，感谢您的宝贵意见。'}

        if path == '/api/feedback/read' and method == 'POST':
            require_admin(u)
            if not isinstance(body, dict):
                raise HubError(400, '请求格式有误')
            with connect_fb() as c:
                if body.get('all') is True:
                    c.execute('UPDATE feedback SET is_read=1 WHERE is_read=0')
                else:
                    fid = str(body.get('id') or '')
                    if not fid:
                        raise HubError(400, '未指定建言条目')
                    flag = 0 if body.get('read') is False else 1
                    c.execute('UPDATE feedback SET is_read=? WHERE id=?', (flag, fid))
                unr = c.execute('SELECT COUNT(*) FROM feedback WHERE is_read=0').fetchone()[0] or 0
            return 200, {'ok': True, 'unread': unr}

        return 405, {'error': '不支持的请求方式'}
    except HubError as e:
        return e.status, {'error': e.message}
    except Exception as e:
        print('Hub API error:', path, type(e).__name__, str(e)[:200], flush=True)
        return 500, {'error': '服务暂时繁忙，请稍后再试'}


class HubHandler(BaseHTTPRequestHandler):
    server_version = 'FocusPetHub/1.0'
    protocol_version = 'HTTP/1.1'

    def _origin_allowed(self):
        origin = self.headers.get('Origin') or ''
        if not origin:
            return None, True
        if LOCAL_ORIGIN_RE.match(origin):
            return origin, True
        return None, False

    def _send_json(self, status, obj, cors_origin=None):
        raw = json.dumps(obj, ensure_ascii=False).encode('utf-8')
        self.send_response(status)
        self.send_header('Content-Type', 'application/json; charset=utf-8')
        self.send_header('Content-Length', str(len(raw)))
        self.send_header('Cache-Control', 'no-store')
        self.send_header('X-Content-Type-Options', 'nosniff')
        if cors_origin:
            self.send_header('Access-Control-Allow-Origin', cors_origin)
            self.send_header('Access-Control-Allow-Credentials', 'true')
            self.send_header('Vary', 'Origin')
        if self.close_connection:
            self.send_header('Connection', 'close')
        self.end_headers()
        try:
            self.wfile.write(raw)
        except (BrokenPipeError, ConnectionResetError):
            pass

    def do_OPTIONS(self):
        path = urllib.parse.urlsplit(self.path).path
        cors_origin, ok = self._origin_allowed()
        if not ok or path == '/api/hub/ping':
            if path == '/api/hub/ping':
                self.send_response(204)
                self.send_header('Content-Length', '0')
                self.end_headers()
                return
            self._send_json(403, {'error': '请求来源不受信任'})
            return
        self.send_response(204)
        self.send_header('Access-Control-Allow-Origin', cors_origin)
        self.send_header('Access-Control-Allow-Credentials', 'true')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.send_header('Access-Control-Max-Age', '600')
        self.send_header('Content-Length', '0')
        self.end_headers()

    def _run(self, method):
        path = urllib.parse.urlsplit(self.path).path
        cors_origin, ok = self._origin_allowed()
        if path != '/api/hub/ping' and not ok:
            self.close_connection = True
            self._send_json(403, {'error': '请求来源不受信任'})
            return
        body = None
        if method == 'POST':
            try:
                n = int(self.headers.get('Content-Length', '0'))
            except ValueError:
                n = -1
            if n < 0 or n > 131072:
                self.close_connection = True
                self._send_json(413, {'error': '提交内容篇幅超出限制'}, cors_origin)
                return
            try:
                raw = self.rfile.read(n) if n else b'{}'
                body = json.loads(raw.decode('utf-8') or '{}')
            except (UnicodeDecodeError, json.JSONDecodeError):
                self._send_json(400, {'error': '请求格式有误'}, cors_origin)
                return
            if not isinstance(body, dict):
                self._send_json(400, {'error': '请求格式有误'}, cors_origin)
                return
        query = urllib.parse.parse_qs(urllib.parse.urlsplit(self.path).query)
        st, obj = handle_api(method, path, query, body, self.headers.get('Cookie', ''), native=False)
        if obj is None:
            self._send_json(404, {'error': '接口不存在'}, cors_origin)
            return
        self._send_json(st, obj, cors_origin)

    def do_GET(self):
        self._run('GET')

    def do_POST(self):
        self._run('POST')

    def log_request(self, code='-', size='-'):
        print('Hub', self.command, urllib.parse.urlsplit(self.path).path, code, flush=True)

    def log_message(self, fmt, *args):
        pass


class DualStackHTTPServer(ThreadingHTTPServer):
    daemon_threads = True
    allow_reuse_address = True
    address_family = socket.AF_INET6

    def server_bind(self):
        try:
            self.socket.setsockopt(socket.IPPROTO_IPV6, socket.IPV6_V6ONLY, 0)
        except OSError:
            pass
        super().server_bind()


def make_server(port):
    try:
        return DualStackHTTPServer(('::', port), HubHandler)
    except OSError:
        return ThreadingHTTPServer(('127.0.0.1', port), HubHandler)


def check_native_active(port):
    try:
        with _NO_PROXY_OPENER.open(f'http://127.0.0.1:{port}/api/hub/ping', timeout=3) as r:
            data = json.loads(r.read().decode('utf-8'))
        return bool(data.get('native') is True)
    except Exception:
        return False


def run_sidecar(port=DEFAULT_HUB_PORT, retire_port=8765, retire_seconds=45):
    srv = make_server(port)
    stop_ev = threading.Event()

    def on_term(signum, frame):
        threading.Thread(target=srv.shutdown, daemon=True).start()

    try:
        signal.signal(signal.SIGTERM, on_term)
        signal.signal(signal.SIGINT, on_term)
    except ValueError:
        pass

    if retire_port:
        def watch():
            while not stop_ev.wait(retire_seconds):
                if check_native_active(retire_port):
                    print('Native hub detected on port', retire_port, '— sidecar retiring gracefully.', flush=True)
                    stop_ev.set()
                    srv.shutdown()
                    break
        threading.Thread(target=watch, daemon=True).start()

    print(f'FocusPet hub sidecar listening on [::]:{srv.server_address[1]} (dual-stack), pid={os.getpid()}, fb_db={feedback_db_path()}', flush=True)
    try:
        srv.serve_forever(poll_interval=0.5)
    finally:
        srv.server_close()
        print('FocusPet hub sidecar stopped.', flush=True)


if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('--port', type=int, default=int(os.environ.get('FOCUSPET_HUB_PORT') or DEFAULT_HUB_PORT))
    ap.add_argument('--retire-port', type=int, default=int(os.environ.get('FOCUSPET_RETIRE_PORT') or 8765))
    ap.add_argument('--no-retire', action='store_true')
    ap.add_argument('--retire-seconds', type=int, default=45)
    args = ap.parse_args()
    run_sidecar(port=args.port, retire_port=None if args.no_retire else args.retire_port, retire_seconds=max(5, args.retire_seconds))
