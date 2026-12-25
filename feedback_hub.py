#!/usr/bin/env python3
import argparse
import base64
import contextlib
import hashlib
import json
import os
import re
import ssl
import secrets
import shutil
import signal
import subprocess
import socket
import sys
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
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))
import user_store
ADMIN_ACCOUNT_ID = '65e3a747ff26a96eca9b'
ADMIN_EMAIL = 'bukao660bugaiming@qq.com'
DEFAULT_HUB_PORT = 18765
FB_KINDS = ('idea', 'model', 'ref', 'poem')
FB_KIND_LABELS = {'idea': '功能构想', 'model': '新伙伴建模', 'ref': '建模参考', 'poem': '小诗投稿'}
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
    return user_store.auth_db_path()


def feedback_db_path():
    return Path(os.environ.get('FOCUSPET_FEEDBACK_DB') or str(ROOT / 'data' / 'focuspet-feedback.sqlite3'))


def connect_auth_ro():
    return user_store.connect_ro()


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
                fb_cols = {r[1] for r in c.execute('PRAGMA table_info(feedback)').fetchall()}
                for col, ddl in (
                    ('reply', "TEXT NOT NULL DEFAULT ''"),
                    ('reply_at', 'INTEGER NOT NULL DEFAULT 0'),
                    ('reply_read', 'INTEGER NOT NULL DEFAULT 0'),
                    ('poem_author', "TEXT NOT NULL DEFAULT ''"),
                    ('poem_kind', "TEXT NOT NULL DEFAULT 'modern'"),
                    ('poem_status', "TEXT NOT NULL DEFAULT ''"),
                    ('poem_id', "TEXT NOT NULL DEFAULT ''"),
                ):
                    if col not in fb_cols:
                        c.execute(f'ALTER TABLE feedback ADD COLUMN {col} {ddl}')
                c.executescript('''
CREATE TABLE IF NOT EXISTS poem_library(
 id TEXT PRIMARY KEY,
 kind TEXT NOT NULL DEFAULT 'modern',
 title TEXT NOT NULL,
 author TEXT NOT NULL,
 dynasty TEXT NOT NULL DEFAULT '',
 lines_json TEXT NOT NULL,
 norm_key TEXT NOT NULL,
 ta_first_key TEXT NOT NULL DEFAULT '',
 source TEXT NOT NULL DEFAULT 'manager',
 contributor TEXT NOT NULL DEFAULT '',
 created INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_poem_library_norm ON poem_library(norm_key);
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
    return user_store.cookie_token(cookie_header, name)


def session_user(cookie_header):
    return user_store.session_user_by_cookie(cookie_header)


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
    '南京': (32.0603, 118.7969), '苏州': (31.2989, 120.5853), '无锡': (31.4912, 120.3119),
    '宁波': (29.8683, 121.5440), '温州': (27.9938, 120.6994), '合肥': (31.8206, 117.2272),
    '福州': (26.0745, 119.2965), '厦门': (24.4798, 118.0894), '南昌': (28.6820, 115.8579),
    '济南': (36.6512, 117.1201), '青岛': (36.0671, 120.3826), '烟台': (37.4638, 121.4479),
    '郑州': (34.7466, 113.6254), '洛阳': (34.6187, 112.4540), '长沙': (28.2282, 112.9388),
    '天津': (39.0842, 117.2000), '重庆': (29.5630, 106.5516), '石家庄': (38.0428, 114.5149),
    '太原': (37.8706, 112.5489), '沈阳': (41.8057, 123.4315), '大连': (38.9140, 121.6147),
    '长春': (43.8171, 125.3235), '哈尔滨': (45.8038, 126.5349), '南宁': (22.8170, 108.3669),
    '桂林': (25.2736, 110.2900), '海口': (20.0440, 110.1999), '三亚': (18.2528, 109.5119),
    '贵阳': (26.6470, 106.6302), '昆明': (25.0389, 102.7183), '拉萨': (29.6525, 91.1721),
    '兰州': (36.0611, 103.8343), '西宁': (36.6171, 101.7782), '银川': (38.4872, 106.2309),
    '乌鲁木齐': (43.8256, 87.6168), '呼和浩特': (40.8426, 111.7492), '香港': (22.3193, 114.1694),
    '澳门': (22.1987, 113.5439), '台北': (25.0330, 121.5654), '徐州': (34.2618, 117.1848),
    '佛山': (23.0215, 113.1214), '东莞': (23.0207, 113.7518), '珠海': (22.2710, 113.5767),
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


def _poem_norm(s):
    return re.sub(r'[\s\W_]+', '', str(s or ''))


def _poem_keys(title, author, lines):
    norm_key = _poem_norm(''.join(lines))
    ta_first = (
        _poem_norm(title).lower() + '|' + _poem_norm(author).lower() + '|'
        + _poem_norm(lines[0] if lines else '').lower()
    )
    return norm_key, ta_first


def _custom_poems():
    p = feedback_db_path()
    if not p.exists():
        return []
    try:
        with connect_fb() as c:
            rows = c.execute('SELECT * FROM poem_library ORDER BY created ASC, id ASC').fetchall()
    except Exception:
        return []
    out = []
    for r in rows:
        try:
            lines = json.loads(r['lines_json'] or '[]')
        except Exception:
            lines = []
        if not isinstance(lines, list):
            lines = []
        out.append({
            'id': r['id'], 'kind': r['kind'] or 'modern', 'title': r['title'], 'author': r['author'],
            'dynasty': r['dynasty'] or '', 'lines': [str(x) for x in lines],
            'source': r['source'] or 'manager', 'contributor': r['contributor'] or '',
        })
    return out


def _all_poems():
    base, _ = _poem_catalog()
    custom = _custom_poems()
    items = list(base) + custom
    return items, {p['id']: p for p in items}


def poem_map_all():
    return _all_poems()[1]


def _validate_poem_fields(body, default_author=''):
    if not isinstance(body, dict):
        raise HubError(400, '请求格式有误')
    title = _clean_text(body.get('title'))
    if not title:
        raise HubError(400, '请填写小诗的诗题')
    if len(title) > 40:
        raise HubError(400, '诗题请控制在 40 字以内')
    author = _clean_text(body.get('author') or body.get('poemAuthor') or default_author or '佚名') or '佚名'
    if len(author) > 30:
        raise HubError(400, '作者或署名请控制在 30 字以内')
    kind = str(body.get('kind') or body.get('poemKind') or 'modern').strip()
    if kind not in ('classic', 'modern'):
        raise HubError(400, '小诗体裁仅支持古典诗词或现代诗')
    dynasty = _clean_text(body.get('dynasty'))
    if dynasty and len(dynasty) > 10:
        raise HubError(400, '朝代请控制在 10 字以内')
    if kind == 'modern':
        dynasty = ''
    raw_lines = body.get('lines')
    if isinstance(raw_lines, str):
        raw_lines = raw_lines.replace('\r\n', '\n').split('\n')
    if not isinstance(raw_lines, list):
        raise HubError(400, '请逐行填写诗句正文')
    lines = [x for x in (_clean_text(v) for v in raw_lines) if x]
    if not (2 <= len(lines) <= 40):
        raise HubError(400, '诗句正文请每行一句，共填写 2–40 句')
    if any(len(x) > 80 for x in lines):
        raise HubError(400, '单句诗句请控制在 80 字以内')
    if len('\n'.join(lines)) > 2000:
        raise HubError(400, '全诗篇幅请控制在 2000 字以内')
    return {'title': title, 'author': author, 'kind': kind, 'dynasty': dynasty, 'lines': lines}


def _find_duplicate_poem(items, title, author, lines):
    norm_key, ta_first = _poem_keys(title, author, lines)
    for p in items:
        plines = [str(x) for x in (p.get('lines') or [])]
        pnorm, pta = _poem_keys(p.get('title', ''), p.get('author', ''), plines)
        if norm_key and pnorm == norm_key:
            return p, 'body'
        if ta_first and pta == ta_first:
            return p, 'ta'
    return None, ''


def _insert_custom_poem(f, source, contributor):
    items, _ = _all_poems()
    dup, _why = _find_duplicate_poem(items, f['title'], f['author'], f['lines'])
    if dup:
        raise HubError(409, f'系统查重未通过：诗库已收录相同篇目《{dup["title"]}》（{dup["author"]}），请勿重复入库')
    max_n = 0
    for p in items:
        m = re.fullmatch(r'u(\d{4,})', str(p.get('id') or ''))
        if m:
            max_n = max(max_n, int(m.group(1)))
    pid = f'u{max_n + 1:04d}'
    norm_key, ta_first = _poem_keys(f['title'], f['author'], f['lines'])
    ts = now()
    with connect_fb() as c:
        while c.execute('SELECT 1 FROM poem_library WHERE id=?', (pid,)).fetchone():
            max_n += 1
            pid = f'u{max_n + 1:04d}'
        c.execute(
            'INSERT INTO poem_library(id, kind, title, author, dynasty, lines_json, norm_key, ta_first_key, source, contributor, created) '
            'VALUES(?,?,?,?,?,?,?,?,?,?,?)',
            (pid, f['kind'], f['title'], f['author'], f['dynasty'], json.dumps(f['lines'], ensure_ascii=False),
             norm_key, ta_first, source, contributor, ts),
        )
    return {
        'id': pid, 'kind': f['kind'], 'title': f['title'], 'author': f['author'], 'dynasty': f['dynasty'],
        'lines': f['lines'], 'source': source, 'contributor': contributor,
    }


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
    return user_store.today_str()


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
    """个人每日随机选诗：未指定小诗时按 uid|date 哈希并结合个人历史去重；管理者指定小诗时优先使用指定篇目。"""
    from datetime import date as _d, timedelta as _td
    items, pmap = _all_poems()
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
    pmap = _all_poems()[1]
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
    bg_map, pmap = _daily_bg_map(), _all_poems()[1]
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




def _rebind_today_poem(u):
    require_login(u)
    ds = today_str()
    row = _get_plan_row(ds)
    pid = (row or {}).get('poem_id') or ''
    pmap = _all_poems()[1]
    if not pid or pid not in pmap:
        return {'ok': True, 'changed': False, 'reason': 'system', 'date': ds}
    info = {}

    def _mut(d):
        ck = d.get('checkins') if isinstance(d.get('checkins'), dict) else {}
        rec = ck.get(ds)
        pd = d.get('poemDict') if isinstance(d.get('poemDict'), dict) else {}
        if not isinstance(rec, dict):
            info.update(changed=False, reason='not_checked_in')
            return user_store.NO_CHANGE
        if pd.get(ds):
            info.update(changed=False, reason='dict_done', poemId=rec.get('poemId'))
            return user_store.NO_CHANGE
        if rec.get('poemId') == pid:
            info.update(changed=False, reason='already', poemId=pid)
            return user_store.NO_CHANGE
        d['checkins'] = ck
        rec['poemId'] = pid
        hist = list(d.get('poemHistory') or []) if isinstance(d.get('poemHistory'), list) else []
        if pid not in hist:
            hist.append(pid)
        d['poemHistory'] = hist[-500:]
        info.update(changed=True, reason='rebound', poemId=pid)
        return True

    d, _ = user_store.update_user_data(u['id'], _mut)
    if not info.get('changed'):
        out = {'ok': True, 'changed': False, 'reason': info['reason'], 'date': ds}
        if 'poemId' in info:
            out['poemId'] = info['poemId']
        return out
    return {'ok': True, 'changed': True, 'reason': 'rebound', 'date': ds, 'poemId': pid, 'serverNow': now()}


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


def _weather_kind_for_code(code, precip=0.0):
    if code in (95, 96, 99):
        return 'storm'
    if code in (71, 73, 75, 77, 85, 86):
        return 'snow'
    if code in (51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82) or precip > 0.05:
        return 'rain'
    if code in (45, 48):
        return 'fog'
    if code in (2, 3):
        return 'cloud'
    return 'sun'


def _parse_weather_latlon(lat_s, lon_s):
    if lat_s == '' or lon_s == '':
        return None
    try:
        lat = float(lat_s)
        lon = float(lon_s)
    except (TypeError, ValueError):
        raise HubError(400, '经纬度参数格式无效')
    if not (-90.0 <= lat <= 90.0 and -180.0 <= lon <= 180.0):
        raise HubError(400, '经纬度超出有效范围')
    return round(lat, 4), round(lon, 4)


def _wx_short_label(code):
    code = _safe_int(code, 0)
    if code == 0:
        return '晴'
    if code == 1:
        return '晴间多云'
    if code == 2:
        return '多云'
    if code == 3:
        return '阴'
    if code in (45, 48):
        return '雾'
    if code in (51, 53, 55, 56, 57):
        return '毛毛雨'
    if code in (61, 80):
        return '小雨'
    if code in (63, 81):
        return '中雨'
    if code in (65, 66, 67, 82):
        return '大雨'
    if code == 71:
        return '小雪'
    if code == 73:
        return '中雪'
    if code in (75, 77):
        return '大雪'
    if code == 85:
        return '阵雪'
    if code == 86:
        return '暴雪'
    if code == 95:
        return '雷雨'
    if code in (96, 99):
        return '雷雨冰雹'
    return WMO_LABELS.get(code, '多云')[:4]


def _daily_weather(u, query):
    require_login(u)
    city_req = (_query_val(query, 'city', '北京') or '').strip() or '北京'
    ll = _parse_weather_latlon(_query_val(query, 'lat', ''), _query_val(query, 'lon', ''))
    if ll is not None:
        lat, lon = ll
        cache_key = f'geo:{lat:.2f},{lon:.2f}'
        city_label = city_req if city_req != '自动定位' else '当前位置'
    else:
        if city_req not in WEATHER_CITIES:
            raise HubError(400, '暂不支持该城市，请选择预设城市查询实时气象')
        lat, lon = WEATHER_CITIES[city_req]
        cache_key = 'city:' + city_req
        city_label = city_req
    label = _query_val(query, 'label', '').strip()[:16]
    if label:
        city_label = label
    cached_hit = _WEATHER_CACHE.get(cache_key)
    if cached_hit and now() - cached_hit[0] < 600000 and cached_hit[1].get('hv') == 2:
        out = dict(cached_hit[1])
        out['city'] = city_label
        out['cached'] = True
        return out
    url = ('https://api.open-meteo.com/v1/forecast?latitude=' + f'{lat:.4f}&longitude={lon:.4f}'
           '&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,precipitation,wind_speed_10m,is_day'
           '&hourly=temperature_2m,weather_code,is_day&daily=temperature_2m_max,temperature_2m_min'
           '&forecast_days=2&timezone=Asia%2FShanghai')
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
        precip = round(float(cur.get('precipitation', 0) or 0), 2)
    except (TypeError, ValueError):
        raise HubError(503, '实时气象数据格式异常，请稍后再试')
    bg_id = _weather_bg_for_code(code)
    bg = dict(_daily_bg_map()[bg_id])
    high, low = temp, temp
    try:
        dmax = (data.get('daily') or {}).get('temperature_2m_max') or []
        dmin = (data.get('daily') or {}).get('temperature_2m_min') or []
        if dmax and dmax[0] is not None:
            high = round(float(dmax[0]), 1)
        if dmin and dmin[0] is not None:
            low = round(float(dmin[0]), 1)
    except (TypeError, ValueError):
        pass
    try:
        feels = round(float(cur.get('apparent_temperature')), 1) if cur.get('apparent_temperature') is not None else temp
    except (TypeError, ValueError):
        feels = temp
    try:
        humidity = max(0, min(100, int(round(float(cur.get('relative_humidity_2m')))))) if cur.get('relative_humidity_2m') is not None else None
    except (TypeError, ValueError):
        humidity = None
    try:
        wind = round(float(cur.get('wind_speed_10m')), 1) if cur.get('wind_speed_10m') is not None else 0.0
    except (TypeError, ValueError):
        wind = 0.0
    hourly = []
    try:
        hh = data.get('hourly') or {}
        times = hh.get('time') or []
        temps = hh.get('temperature_2m') or []
        codes = hh.get('weather_code') or []
        isdays = hh.get('is_day') or []
        cur_h = str(cur.get('time') or '')[:13]
        start_i = 0
        for idx, tv in enumerate(times):
            if str(tv)[:13] >= cur_h:
                start_i = idx
                break
        for k in range(start_i, min(start_i + 8, len(times), len(temps), len(codes))):
            ck = int(codes[k])
            ts = str(times[k])
            hh_txt = ts[11:13]
            hh_label = (str(int(hh_txt)) + '时') if hh_txt.isdigit() else ts[11:16]
            isd = bool(int(isdays[k])) if k < len(isdays) and isdays[k] is not None else True
            hourly.append({
                'time': ts[11:16], 'label': hh_label,
                'temp': round(float(temps[k]), 1), 'code': ck,
                'kind': _weather_kind_for_code(ck, 0), 'labelKind': _wx_short_label(ck), 'isDay': isd,
            })
    except (TypeError, ValueError, IndexError):
        hourly = []
    out = {
        'ok': True, 'hv': 2, 'city': city_label, 'temp': temp, 'code': code,
        'weatherLabel': WMO_LABELS.get(code, '天气变化'),
        'shortLabel': _wx_short_label(code),
        'kind': _weather_kind_for_code(code, precip),
        'isDay': bool(int(cur.get('is_day', 1) or 0) == 1) if cur.get('is_day') is not None else True,
        'precip': precip, 'high': high, 'low': low, 'feelsLike': feels,
        'humidity': humidity, 'wind': wind, 'hourly': hourly,
        'suggestedBgId': bg_id, 'bg': bg,
        'observedAt': str(cur.get('time') or ''), 'cached': False,
        'cityOptions': list(WEATHER_CITIES.keys()),
    }
    _WEATHER_CACHE[cache_key] = (now(), dict(out))
    return out


def _fb_row_dict(r):
    keys = set(r.keys())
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
        'reply': (r['reply'] or '') if 'reply' in keys else '',
        'replyAt': (r['reply_at'] or 0) if 'reply_at' in keys else 0,
        'replyRead': bool(r['reply_read']) if 'reply_read' in keys else False,
        'poemAuthor': (r['poem_author'] or '') if 'poem_author' in keys else '',
        'poemKind': (r['poem_kind'] or 'modern') if 'poem_kind' in keys else 'modern',
        'poemStatus': (r['poem_status'] or '') if 'poem_status' in keys else '',
        'poemId': (r['poem_id'] or '') if 'poem_id' in keys else '',
    }


def _validate_feedback(b):
    kind = str(b.get('kind') or '').strip()
    if kind not in FB_KINDS:
        raise HubError(400, '请选择建言的类别')
    if kind == 'poem':
        pf = _validate_poem_fields({
            'title': b.get('title'),
            'author': b.get('poemAuthor'),
            'kind': b.get('poemKind') or 'modern',
            'lines': str(b.get('content') or '').replace('\r\n', '\n'),
        })
        lines_txt = '\n'.join(pf['lines'])
        items, _ = _all_poems()
        dup, _why = _find_duplicate_poem(items, pf['title'], pf['author'], pf['lines'])
        if dup:
            raise HubError(409, f'诗库中已收录内容相同的小诗《{dup["title"]}》，无需重复投稿')
        cand_norm, cand_ta = _poem_keys(pf['title'], pf['author'], pf['lines'])
        with connect_fb() as c:
            prev_rows = c.execute("SELECT title, content, poem_author, name FROM feedback WHERE kind='poem' ORDER BY created DESC LIMIT 500").fetchall()
        for pr in prev_rows:
            pls = [ln.strip() for ln in str(pr['content'] or '').split('\n') if ln.strip()]
            pn, pta = _poem_keys(pr['title'], pr['poem_author'] or pr['name'], pls)
            if (cand_norm and pn == cand_norm) or (cand_ta and pta == cand_ta):
                raise HubError(409, f'已有相同内容的小诗投稿记录《{pr["title"]}》，无需重复呈递')
        return kind, pf['title'], lines_txt, '', {
            'poem_author': pf['author'] if b.get('poemAuthor') else '',
            'poem_kind': pf['kind'],
            'poem_status': 'pending',
            'poem_lines': pf['lines'],
        }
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
    return kind, title, content, ref, {
        'poem_author': '', 'poem_kind': 'modern', 'poem_status': '', 'poem_lines': [],
    }


def _feedback_stats(c):
    row = c.execute(
        "SELECT COUNT(*), "
        "COALESCE(SUM(CASE WHEN is_read=0 THEN 1 ELSE 0 END),0), "
        "COALESCE(SUM(CASE WHEN COALESCE(reply,'')='' THEN 1 ELSE 0 END),0), "
        "COALESCE(SUM(CASE WHEN COALESCE(reply,'')<>'' THEN 1 ELSE 0 END),0), "
        "COALESCE(SUM(CASE WHEN kind='poem' AND (COALESCE(poem_status,'')='' OR poem_status='pending') THEN 1 ELSE 0 END),0) "
        "FROM feedback"
    ).fetchone()
    return {
        'total': row[0] or 0, 'unread': row[1] or 0, 'unreplied': row[2] or 0,
        'replied': row[3] or 0, 'poemPending': row[4] or 0,
    }


def _fb_unread_for(c, uid):
    return c.execute(
        "SELECT COUNT(*) FROM feedback WHERE uid=? AND COALESCE(reply,'')<>'' AND reply_read=0", (uid,)
    ).fetchone()[0] or 0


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
        st = _feedback_stats(c)
    return {
        'ok': True, 'items': [_fb_row_dict(r) for r in rows], 'total': st['total'], 'unread': st['unread'],
        'stats': st, 'email': ADMIN_EMAIL,
    }


# ---------- 每日签到默写、共享诗库、用户偏好与商店边车 ----------
CHECKIN_COINS_LIB = 20
POEM_DICT_COINS_LIB = 30


def _checkin_streak_lib(ck, ds):
    from datetime import date as _d, timedelta as _td
    cur = _d.fromisoformat(ds)
    if cur.isoformat() not in ck:
        cur -= _td(days=1)
    s = 0
    while cur.isoformat() in ck:
        s += 1
        cur -= _td(days=1)
    return s


def _checkin_state_lib(d, ds, pmap=None):
    if pmap is None:
        pmap = _all_poems()[1]
    ck = d.get('checkins') if isinstance(d.get('checkins'), dict) else {}
    pd = d.get('poemDict') if isinstance(d.get('poemDict'), dict) else {}
    history = [
        dict(date=k, poem=pmap.get(ck[k].get('poemId')))
        for k in sorted(ck.keys(), reverse=True)
        if isinstance(ck[k], dict) and k <= ds and ck[k].get('poemId') in pmap
    ]
    dt = pd.get(ds) if isinstance(pd.get(ds), dict) else None
    row = _get_plan_row(ds)
    plan_pid = (row or {}).get('poem_id') or ''
    return dict(
        date=ds, rewardCoins=CHECKIN_COINS_LIB, checked=ds in ck,
        todayPoem=(pmap.get(ck[ds].get('poemId')) if ds in ck and isinstance(ck[ds], dict) else None),
        streak=_checkin_streak_lib(ck, ds), total=len(ck), history=history[:365],
        dictToday=dt, dictCount=len(pd),
        dictCoins=sum(int(x.get('coins', 0)) for x in pd.values() if isinstance(x, dict)),
        poemManaged=bool(plan_pid and plan_pid in pmap), plannedPoemId=plan_pid if plan_pid in pmap else '',
    )


def _checkin_state_payload(u):
    require_login(u)
    ds = today_str()
    d = {}
    try:
        with contextlib.closing(connect_auth_ro()) as c:
            raw = c.execute('SELECT data FROM users WHERE id=?', (u['id'],)).fetchone()
        d = json.loads(raw[0] or '{}') if raw else {}
        if not isinstance(d, dict):
            d = {}
    except HubError:
        raise
    except Exception:
        d = {}
    st = _checkin_state_lib(d, ds)
    st.update(ok=True, serverNow=now())
    return st


def _daily_checkin(u):
    require_login(u)
    ds = today_str()
    _items, pmap = _all_poems()
    row = _get_plan_row(ds)
    plan_pid = (row or {}).get('poem_id') or ''
    if plan_pid not in pmap:
        plan_pid = ''
    info = {}

    def _mut(d):
        ck = d.get('checkins') if isinstance(d.get('checkins'), dict) else {}
        pd = d.get('poemDict') if isinstance(d.get('poemDict'), dict) else {}
        d['checkins'] = ck
        d['poemDict'] = pd
        d['coins'] = int(d.get('coins') or 0)
        changed = False
        already = ds in ck and isinstance(ck.get(ds), dict)
        if already:
            gained = 0
            rec = ck[ds]
            cur_pid = rec.get('poemId')
            if plan_pid and not pd.get(ds) and cur_pid != plan_pid:
                rec['poemId'] = plan_pid
                cur_pid = plan_pid
                hist = list(d.get('poemHistory') or []) if isinstance(d.get('poemHistory'), list) else []
                if plan_pid not in hist:
                    hist.append(plan_pid)
                d['poemHistory'] = hist[-500:]
                changed = True
            if cur_pid not in pmap:
                poem = pmap.get(plan_pid) or pick_daily_poem_for(d, u['id'], ds)
                rec['poemId'] = poem['id']
                changed = True
            poem = pmap[rec['poemId']]
            msg = '今日已完成签到，今日小诗请查收'
        else:
            poem = (pmap.get(plan_pid) if plan_pid else None) or pick_daily_poem_for(d, u['id'], ds)
            gained = CHECKIN_COINS_LIB
            d['coins'] += gained
            ck[ds] = dict(poemId=poem['id'], coins=gained, time=now())
            hist = list(d.get('poemHistory') or []) if isinstance(d.get('poemHistory'), list) else []
            d['poemHistory'] = (hist + [poem['id']])[-500:]
            changed = True
            msg = f'签到成功！金币 +{gained}，今日小诗《{poem["title"]}》已送达'
        info.update(already=already, gained=gained, poem=poem, msg=msg)
        return True if changed else user_store.NO_CHANGE

    d, _ = user_store.update_user_data(u['id'], _mut)
    already, gained, poem, msg = info['already'], info['gained'], info['poem'], info['msg']
    st = _checkin_state_lib(d, ds, pmap)
    ck_res = dict(date=ds, already=already, rewardCoins=CHECKIN_COINS_LIB, coinsAdded=gained, poem=poem, streak=st['streak'], total=st['total'])
    return {'ok': True, 'data': d, 'message': msg, 'serverNow': now(), 'checkin': ck_res, 'state': dict(st, ok=True)}


def _daily_dictation(u, body):
    require_login(u)
    if not isinstance(body, dict):
        raise HubError(400, '请求格式有误')
    ds = today_str()
    _items, pmap = _all_poems()
    info = {}

    def _mut(d):
        ck = d.get('checkins') if isinstance(d.get('checkins'), dict) else {}
        if ds not in ck or not isinstance(ck[ds], dict) or ck[ds].get('poemId') not in pmap:
            raise HubError(400, '请先完成今日签到领取小诗')
        poem = pmap[ck[ds]['poemId']]
        pd = d.get('poemDict') if isinstance(d.get('poemDict'), dict) else {}
        d['poemDict'] = pd
        rec = pd.get(ds)
        if isinstance(rec, dict) and rec.get('poemId') == poem['id']:
            msg = f'今日默写已通过，{rec.get("coins", POEM_DICT_COINS_LIB)} 金币奖励已入账'
            gained = 0
        else:
            norm = lambda x: re.sub(r'[\s\W_]+', '', str(x or ''))
            lines_in = body.get('lines')
            if not isinstance(lines_in, list) or not (1 <= len(lines_in) <= 60):
                raise HubError(400, '请完成整首小诗默写后再提交')
            exp = [norm(x) for x in poem['lines']]
            got = [norm(x) for x in lines_in]
            wrong = [i + 1 for i in range(min(len(got), len(exp))) if got[i] != exp[i]]
            err_msg = '还有未默写完整的诗句，请补全整首后再提交' if not wrong else f'第 {wrong[0]} 句还没默对，请再检查'
            if len(got) != len(exp) or wrong:
                raise HubError(400, err_msg)
            pd[ds] = dict(poemId=poem['id'], coins=POEM_DICT_COINS_LIB, lines=len(exp), doneAt=now())
            d['coins'] = int(d.get('coins') or 0) + POEM_DICT_COINS_LIB
            gained = POEM_DICT_COINS_LIB
            msg = f'默写全对！金币 +{POEM_DICT_COINS_LIB}'
        info.update(msg=msg, gained=gained)
        return True

    d, _ = user_store.update_user_data(u['id'], _mut)
    return {
        'ok': True, 'data': d, 'message': info['msg'], 'serverNow': now(), 'coinsAdded': info['gained'],
        'state': dict(_checkin_state_lib(d, ds, pmap), ok=True),
    }


def _add_manager_poem(u, body):
    require_admin(u)
    f = _validate_poem_fields(body)
    p = _insert_custom_poem(f, 'manager', '')
    return {
        'ok': True, 'poem': p, 'customCount': len(_custom_poems()),
        'message': f'新小诗《{p["title"]}》已通过查重并收入诗库',
    }


def _all_poems_payload(u):
    require_login(u)
    items, _ = _all_poems()
    base_n = len(_poem_catalog()[0])
    return {'ok': True, 'poems': items, 'customCount': max(0, len(items) - base_n), 'total': len(items), 'serverNow': now()}


PREFS_MSGS = {
    'bubbleDensity': {
        'off': '已关闭悬浮气泡生成', 'low': '飘屏密度已切换为稀疏', 'medium': '飘屏密度已切换为适中', 'high': '飘屏密度已切换为密集',
    },
}

UI_BG_PAGE_KEYS = (
    'focus', 'room', 'farm', 'friends', 'rank', 'dex', 'shop',
    'journal', 'stats', 'tasks', 'settings', 'profile', 'manage', 'visit',
)
WEATHER_FX_MODES = ('auto', 'sun', 'cloud', 'rain', 'snow', 'storm', 'fog', 'off')


def _ui_bg_value_ok(v):
    if not isinstance(v, str):
        return False
    if v in ('daily', 'off', 'default'):
        return True
    z = _shop_map().get(v)
    if isinstance(z, dict) and z.get('kind') == 'background':
        return True
    return v in _daily_bg_map()


def _normalize_weather_geo(s):
    if s == '':
        return ''
    if not isinstance(s, str):
        raise HubError(400, '定位坐标格式无效')
    m = re.fullmatch(r'\s*(-?\d{1,2}(?:\.\d{1,6})?)\s*,\s*(-?\d{1,3}(?:\.\d{1,6})?)\s*', s)
    if not m:
        raise HubError(400, '定位坐标格式无效')
    lat, lon = float(m.group(1)), float(m.group(2))
    if not (-90.0 <= lat <= 90.0 and -180.0 <= lon <= 180.0):
        raise HubError(400, '定位坐标超出有效范围')
    return f'{lat:.4f},{lon:.4f}'


def _save_user_prefs(u, body):
    require_login(u)
    if not isinstance(body, dict):
        raise HubError(400, '请求格式有误')
    updates = {}
    if 'dailyPageBg' in body:
        if not isinstance(body['dailyPageBg'], bool):
            raise HubError(400, '每日限定背景开关取值无效')
        updates['dailyPageBg'] = body['dailyPageBg']
    if 'farmMbti' in body:
        m = str(body['farmMbti'] or '').strip().upper()
        if m and m not in MBTI_CODES:
            raise HubError(400, 'MBTI 类型无效')
        updates['farmMbti'] = m
    if 'bubbleDensity' in body:
        bd = str(body['bubbleDensity'] or '').strip()
        if bd not in ('off', 'low', 'medium', 'high'):
            raise HubError(400, '飘屏气泡密度无效')
        updates['bubbleDensity'] = bd
    if 'bubbleOff' in body:
        bo = body['bubbleOff']
        if not isinstance(bo, bool):
            raise HubError(400, '悬浮气泡开关取值无效')
        updates['bubbleOff'] = bo
        if bo:
            updates['bubbleDensity'] = 'off'
    if 'bubbleRange' in body:
        br = str(body['bubbleRange'] or '').strip()
        if br not in ('full', 'top'):
            raise HubError(400, '飘屏扩散范围无效')
        updates['bubbleRange'] = br
    if 'bubbleMix' in body:
        if not isinstance(body['bubbleMix'], bool):
            raise HubError(400, '气泡混搭取值无效')
        updates['bubbleMix'] = body['bubbleMix']
    if 'stageBgMode' in body:
        sm = str(body['stageBgMode'] or '').strip()
        if sm not in ('daily', 'shop'):
            raise HubError(400, '舞台背景来源取值无效')
        updates['stageBgMode'] = sm
    if 'uiBgGlobal' in body:
        if not _ui_bg_value_ok(body['uiBgGlobal']):
            raise HubError(400, '界面背景取值无效')
        updates['uiBgGlobal'] = body['uiBgGlobal']
    if 'uiBgPages' in body:
        up = body['uiBgPages']
        if not isinstance(up, dict) or len(up) > len(UI_BG_PAGE_KEYS):
            raise HubError(400, '单页界面背景设置无效')
        clean_up = {}
        for pk, pv in up.items():
            if pk not in UI_BG_PAGE_KEYS or not _ui_bg_value_ok(pv):
                raise HubError(400, '单页界面背景设置无效')
            clean_up[pk] = pv
        updates['uiBgPages'] = clean_up
    if 'weatherCity' in body:
        wc = body['weatherCity']
        if not isinstance(wc, str):
            raise HubError(400, '天气城市取值无效，请选择列表中的城市')
        wc = wc.strip()
        if wc not in WEATHER_CITIES and wc != '自动定位':
            raise HubError(400, '天气城市取值无效，请选择列表中的城市')
        updates['weatherCity'] = wc
    if 'weatherGeo' in body:
        updates['weatherGeo'] = _normalize_weather_geo(body['weatherGeo'])
    if 'weatherFx' in body:
        wf = str(body['weatherFx'] or '').strip()
        if wf not in WEATHER_FX_MODES:
            raise HubError(400, '天气动效模式无效')
        updates['weatherFx'] = wf
    if not updates:
        raise HubError(400, '没有需要保存的偏好设置')

    def _mut(d):
        prev_bd = str(d.get('bubbleDensity') or 'medium')
        if updates.get('bubbleOff') is False and 'bubbleDensity' not in body:
            cur_bd = str(d.get('bubbleDensity') or 'off')
            last_bd = str(d.get('bubbleLastDensity') or '')
            updates['bubbleDensity'] = cur_bd if cur_bd in ('low', 'medium', 'high') else (
                last_bd if last_bd in ('low', 'medium', 'high') else 'medium'
            )
        if 'bubbleDensity' in updates:
            updates['bubbleOff'] = updates['bubbleDensity'] == 'off'
            if updates['bubbleDensity'] == 'off':
                if prev_bd in ('low', 'medium', 'high'):
                    d['bubbleLastDensity'] = prev_bd
            else:
                d.pop('bubbleLastDensity', None)
        for k, v in updates.items():
            if k == 'farmMbti' and v == '':
                d.pop('farmMbti', None)
            else:
                d[k] = v
        return True

    d, _ = user_store.update_user_data(u['id'], _mut)
    msg = '偏好设置已保存'
    if 'bubbleDensity' in updates:
        msg = PREFS_MSGS['bubbleDensity'][updates['bubbleDensity']]
    elif 'dailyPageBg' in updates and len(updates) == 1:
        msg = '已启用今日限定页面背景，排行榜明星舞台同步生效' if updates['dailyPageBg'] else '已恢复经典页面背景'
    elif 'uiBgGlobal' in updates or 'uiBgPages' in updates or 'dailyPageBg' in updates:
        msg = '界面背景设置已保存'
    elif 'stageBgMode' in updates:
        msg = '伙伴舞台背景来源已更新'
    elif 'weatherCity' in updates or 'weatherGeo' in updates or 'weatherFx' in updates:
        msg = '天气氛围设置已保存'
    return {'ok': True, 'prefs': updates, 'data': d, 'message': msg}


def _level_of_pet(p):
    try:
        xp = max(0, int(p.get('xp') or 0))
    except Exception:
        xp = 0
    return 1 + int((xp / 60) ** 0.5)


def _shop_buy_equip(u, body):
    require_login(u)
    if not isinstance(body, dict):
        raise HubError(400, '请求格式有误')
    a = str(body.get('action') or body.get('op') or '').strip()
    if a not in ('buy', 'equip'):
        raise HubError(400, '不支持的操作类型')
    item = body.get('item', '')
    if not isinstance(item, str):
        raise HubError(400, '商品参数有误')
    kind_arg = str(body.get('kind') or '').strip()
    shop = _shop_map()
    z = shop.get(item) if item else None
    if (z and z.get('kind') in ('bubble', 'seed')) or kind_arg in ('bubble', 'seed'):
        raise HubError(400, '请通过原生商店通道兑换该商品')
    is_mgr = is_admin_user(u)
    v = body.get('value')

    def _mut(d):
        pets = d.get('pets') if isinstance(d.get('pets'), list) else []
        d['pets'] = pets
        inv = d.get('inventory') if isinstance(d.get('inventory'), list) else []
        d['inventory'] = inv
        d['coins'] = int(d.get('coins') or 0)
        q = next((p for p in pets if isinstance(p, dict) and p.get('id') == v), None)
        if not q and not v:
            q = next((p for p in pets if isinstance(p, dict) and not p.get('archived')), None)
        if not q:
            raise HubError(400, '请先领养宠物')
        if a == 'equip' and item == '':
            kind = kind_arg
            if kind not in ('outfit', 'background', 'head', 'accessory'):
                raise HubError(400, '装扮部位有误')
            q[kind] = ''
            if kind == 'background':
                d['stageBgMode'] = 'shop'
            msg = '已恢复原装'
        elif a == 'equip' and kind_arg == 'background' and item in _daily_bg_map():
            q['background'] = item
            d['stageBgMode'] = 'shop'
            msg = '已装备天幕场景背景'
        else:
            if not z or z.get('kind') not in ('outfit', 'background', 'head', 'accessory'):
                raise HubError(400, '商品不存在')
            if z.get('archived'):
                raise HubError(400, '旧版贴图商品已暂停使用')
            if z.get('petType', q.get('type')) != q.get('type'):
                raise HubError(400, '此单品为专属款式，不适用于该宠物')
            if not is_mgr and _level_of_pet(q) < int(z.get('level') or 1):
                raise HubError(400, '宠物等级不足')
            if a == 'buy':
                if is_mgr:
                    if item not in inv:
                        inv.append(item)
                    msg = '兑换成功并已装备（管理者免费兑换）'
                else:
                    if item in inv:
                        raise HubError(400, '已经拥有')
                    price = int(z.get('price') or 0)
                    if d['coins'] < price:
                        raise HubError(400, '金币不足')
                    d['coins'] -= price
                    inv.append(item)
                    msg = '兑换成功并已装备'
            else:
                if not is_mgr and item not in inv:
                    raise HubError(400, '尚未拥有')
                if item not in inv:
                    inv.append(item)
                msg = '已装备'
            q[z['kind']] = item
            if z['kind'] == 'background':
                d['stageBgMode'] = 'shop'
        return msg

    d, msg = user_store.update_user_data(u['id'], _mut)
    kind_eff = kind_arg if (a == 'equip' and item == '') else (str(z.get('kind') or '') if z else kind_arg)
    if kind_eff in ('outfit', 'head', 'accessory'):
        try:
            desktop_sync_from_data(d, uid=u['id'])
        except Exception:
            pass
    return {'ok': True, 'data': d, 'message': msg, 'serverNow': now()}


# ---------- 意见反馈回复与小诗采用 ----------

def _clean_reply_text(v):
    s = v if isinstance(v, str) else str(v or '')
    s = s.replace('\r\n', '\n').replace('\r', '\n')
    s = ''.join(ch for ch in s if ch == '\n' or (ord(ch) >= 32 and ord(ch) != 127)).strip()
    if len(s) > 1000:
        raise HubError(400, '回复内容请控制在 1000 字以内')
    return s


def _get_fb_row(c, fid):
    return c.execute('SELECT * FROM feedback WHERE id=?', (fid,)).fetchone()


def _feedback_reply(u, body):
    require_admin(u)
    if not isinstance(body, dict):
        raise HubError(400, '请求格式有误')
    fid = str(body.get('id') or '').strip()
    if not fid:
        raise HubError(400, '未指定建言条目')
    txt = _clean_reply_text(body.get('reply'))
    with connect_fb() as c:
        r = _get_fb_row(c, fid)
        if not r:
            raise HubError(404, '未找到该条建言')
        ts = now()
        if txt:
            c.execute('UPDATE feedback SET reply=?, reply_at=?, reply_read=0, is_read=1 WHERE id=?', (txt, ts, fid))
            msg = '回复已保存并送达用户' if not r['reply'] else '回复已更新并同步给用户'
        else:
            c.execute("UPDATE feedback SET reply='', reply_at=0, reply_read=0 WHERE id=?", (fid,))
            msg = '已清除该条回复'
        row = _get_fb_row(c, fid)
        st = _feedback_stats(c)
        item = _fb_row_dict(row)
    return {'ok': True, 'item': item, 'unread': st['unread'], 'stats': st, 'message': msg}


def _feedback_reply_read(u, body):
    require_login(u)
    body = body if isinstance(body, dict) else {}
    with connect_fb() as c:
        if body.get('all') is True:
            c.execute("UPDATE feedback SET reply_read=1 WHERE uid=? AND COALESCE(reply,'')<>'' AND reply_read=0", (u['id'],))
        else:
            fid = str(body.get('id') or '').strip()
            if not fid:
                raise HubError(400, '未指定条目')
            c.execute('UPDATE feedback SET reply_read=1 WHERE id=? AND uid=?', (fid, u['id']))
        rem = _fb_unread_for(c, u['id'])
    return {'ok': True, 'replyUnread': rem, 'serverNow': now()}


def _feedback_adopt_poem(u, body):
    require_admin(u)
    if not isinstance(body, dict):
        raise HubError(400, '请求格式有误')
    fid = str(body.get('id') or '').strip()
    if not fid:
        raise HubError(400, '未指定投稿条目')
    adopt = body.get('adopt') is not False
    with connect_fb() as c:
        r = _get_fb_row(c, fid)
        if not r:
            raise HubError(404, '未找到该条投稿')
        if r['kind'] != 'poem':
            raise HubError(400, '该条目不是小诗投稿')
        st_now = r['poem_status'] or 'pending'
        if not adopt:
            c.execute("UPDATE feedback SET poem_status='rejected', is_read=1 WHERE id=?", (fid,))
            row = _get_fb_row(c, fid)
            st = _feedback_stats(c)
            return {
                'ok': True, 'item': _fb_row_dict(row), 'unread': st['unread'], 'stats': st,
                'message': '已标记为暂不采用',
            }

    # Adopt: deduplicate by poem body (link existing poem if identical text already exists)
    lines = [ln.strip() for ln in str(r['content'] or '').replace('\r\n', '\n').split('\n') if ln.strip()]
    f = _validate_poem_fields({
        'title': r['title'], 'author': r['poem_author'] or r['name'], 'kind': r['poem_kind'] or 'modern', 'lines': lines,
    }, default_author=r['name'])
    norm_key, _ta = _poem_keys(f['title'], f['author'], f['lines'])
    items, pmap = _all_poems()
    linked = None
    for p in items:
        pn, _ = _poem_keys(p['title'], p['author'], p.get('lines') or [])
        if pn and pn == norm_key:
            linked = p
            break
    reused = linked is not None
    if linked is None:
        poem = _insert_custom_poem(f, 'adopted', f['author'])
    else:
        poem = dict(linked)
        if 'source' not in poem:
            poem['source'] = 'builtin'
        poem.setdefault('contributor', '')

    auto_reply = f'您的投稿小诗《{f["title"]}》已被采用并收入全站共享诗库，感谢赐稿！'
    if reused and str(poem.get('source')) != 'adopted':
        auto_reply = f'您的投稿小诗《{f["title"]}》已审核采用；经系统查重，诗库中已有相同篇目《{poem["title"]}》，已为您关联该篇目并供全站共读，感谢赐稿！'
    with connect_fb() as c:
        r2 = _get_fb_row(c, fid)
        already_adopted = (r2['poem_status'] == 'adopted' and r2['poem_id'] == poem['id'])
        if already_adopted:
            row = r2
            msg = '该投稿此前已采用并收入诗库，未重复入库'
        else:
            cur_reply = r2['reply'] or ''
            if cur_reply:
                c.execute(
                    "UPDATE feedback SET poem_status='adopted', poem_id=?, is_read=1 WHERE id=?",
                    (poem['id'], fid),
                )
            else:
                c.execute(
                    "UPDATE feedback SET poem_status='adopted', poem_id=?, is_read=1, reply=?, reply_at=?, reply_read=0 WHERE id=?",
                    (poem['id'], auto_reply, now(), fid),
                )
            row = _get_fb_row(c, fid)
            msg = f'已采用小诗《{f["title"]}》并收入全站共享诗库' if not reused else f'已通过查重关联诗库篇目《{poem["title"]}》并标记采用'
        st = _feedback_stats(c)
        item = _fb_row_dict(row)
    return {'ok': True, 'item': item, 'poem': poem, 'unread': st['unread'], 'stats': st, 'message': msg}


# ---------- 管理者自由衣橱、账号详情查阅与公开资料标签 ----------
_SHOP_MAP_CACHE = None
_SHOP_MAP_MTIME = None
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
    global _SHOP_MAP_CACHE, _SHOP_MAP_MTIME
    mt = None
    try:
        mt = (ROOT / 'public' / 'shop.json').stat().st_mtime_ns
    except Exception:
        mt = None
    if _SHOP_MAP_CACHE is None or mt != _SHOP_MAP_MTIME:
        try:
            arr = json.loads((ROOT / 'public' / 'shop.json').read_text(encoding='utf-8'))
            _SHOP_MAP_CACHE = {str(x['id']): x for x in arr if isinstance(x, dict) and x.get('id')}
            _SHOP_MAP_MTIME = mt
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
    return user_store.connect_rw(timeout=10.0)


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

    def _mut(d):
        nonlocal bio_val
        if not bio_given:
            bio_val = _clean_text(d.get('bio'))[:60]
        d['profileInfo'] = clean
        d['bio'] = bio_val
        return True

    user_store.update_user_data(u['id'], _mut)
    return {'ok': True, 'profileInfo': clean, 'bio': bio_val, 'message': '个人资料与标签已保存'}


def _visit_state(u, query):
    require_login(u)
    target = _query_val(query, 'id', '').strip()
    if not target or len(target) > 64:
        raise HubError(400, '好友账号编号有误')
    ds = today_str()
    with contextlib.closing(connect_auth_ro()) as c:
        trow = c.execute("SELECT data FROM users WHERE id=? AND disabled=0 AND role='user'", (target,)).fetchone()
        if not trow:
            raise HubError(404, '未找到该好友账号')
        try:
            td = json.loads(trow['data'] or '{}')
        except Exception:
            td = {}
        if not isinstance(td, dict):
            td = {}
        allowed = target == str(u['id']) or user_store.is_friend(c, u['id'], target)
        if not allowed or not td.get('public', True):
            raise HubError(403, '仅可查看已互相确认且开放家园的好友互动状态')
    kinds = []
    try:
        with contextlib.closing(connect_auth_ro()) as c:
            kinds = [r[0] for r in c.execute('SELECT kind FROM gifts WHERE a=? AND b=? AND day=?', (u['id'], target, ds)).fetchall()]
    except Exception:
        kinds = []
    return {'ok': True, 'date': ds, 'kinds': kinds, 'serverNow': now()}


def _get_profile_info(u, query):
    require_login(u)
    uid = _query_val(query, 'uid', '').strip() or str(u['id'])
    if len(uid) > 64:
        raise HubError(400, '账号编号有误')
    with contextlib.closing(connect_auth_ro()) as c:
        row = c.execute('SELECT id, data FROM users WHERE id=? AND disabled=0', (uid,)).fetchone()
        if not row:
            raise HubError(404, '未找到该用户的公开资料')
        out_uid = row['id']
        raw_data = row['data']
        friend_or_self = out_uid == str(u['id']) or user_store.is_friend(c, u['id'], out_uid)
    try:
        d = json.loads(raw_data or '{}')
    except Exception:
        d = {}
    if not isinstance(d, dict):
        d = {}
    bio = _clean_text(d.get('bio'))[:60]
    if not friend_or_self and not d.get('public', True):
        return {
            'ok': True,
            'uid': out_uid,
            'limited': True,
            'profileInfo': {'gender': '', 'zodiac': '', 'mbti': '', 'region': '', 'tags': []},
            'bio': bio,
        }
    pi = sanitize_profile_info(d.get('profileInfo'))
    pub_pi = {k: pi[k] for k in ('gender', 'zodiac', 'mbti', 'region', 'tags')}
    return {
        'ok': True,
        'uid': out_uid,
        'profileInfo': pub_pi,
        'bio': bio,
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

    def _mut(d):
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
                if slot == 'background':
                    d['stageBgMode'] = 'shop'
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
                if zkind == 'background':
                    d['stageBgMode'] = 'shop'
                msg = f"已为伙伴装备「{z.get('name') or item_id}」，未消耗金币"
        return {'old_bubble': old_bubble, 'pet_id_out': pet_id_out, 'msg': msg}

    d, info = user_store.update_user_data(u['id'], _mut)
    if is_bubble and str(d.get('bubbleStyle') or '') != info['old_bubble']:
        _sync_desktop_bubble_only(d, u['id'])
    return {
        'ok': True, 'op': op, 'item': item_id, 'petId': info['pet_id_out'],
        'coins': _safe_int(d.get('coins'), 0), 'inventory': d.get('inventory', []),
        'bubbleStyle': str(d.get('bubbleStyle') or ''), 'message': info['msg'],
    }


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


DESKTOP_POSE_COUNTS = {'idle': 3, 'walk': 4, 'sleep': 2, 'dance': 4, 'touch': 4}
DESKTOP_TYPES = (0, 1, 2, 3, 4, 5, 6, 12)
DESKTOP_LOOK_REV = '083'
DESKTOP_BREED_NAMES = {0: '雪球', 1: '橘猫大橘', 2: '浪人小猫', 3: '魔法小猫', 4: '灰猫波波', 5: '金黄团子', 6: '粉猫嘟嘟', 12: '小猫麦麦'}
_DESKTOP_LOCK = threading.RLock()


def _desktop_paths():
    st = Path(os.environ.get('FOCUSPET_DESKTOP_STATE') or str(ROOT / 'data' / 'desktop-pet-live.json'))
    fr = Path(os.environ.get('FOCUSPET_DESKTOP_FRAMES') or str(ROOT / 'data' / 'desktop-frames'))
    return st, fr


def _desktop_atomic(dest, blob):
    dest.parent.mkdir(parents=True, exist_ok=True)
    tmp = dest.with_name(dest.name + f'.tmp.{os.getpid()}.{threading.get_ident()}')
    with open(tmp, 'wb') as fh:
        fh.write(blob)
    os.replace(tmp, dest)


def _desktop_look_raw(pt, slot, head):
    pt = int(pt)
    s = str(slot or '')[:32]
    h = str(head or '')[:32]
    raw = f'{"e2|" if pt == 0 else ""}{pt}|{s}|{h}' + (f'|r{DESKTOP_LOOK_REV}' if (s or h) else '')
    return raw[:160]


def _desktop_dir_name(pt, slot, head):
    return hashlib.sha256(_desktop_look_raw(pt, slot, head).encode()).hexdigest()[:16]


def _desktop_has_frames(fdir, pt):
    pt = int(pt)
    d = Path(fdir)
    return all((d / f'{pt}_{p}_{i}.png').is_file() for p, cnt in DESKTOP_POSE_COUNTS.items() for i in range(cnt))


def _desktop_running():
    if sys.platform != 'darwin':
        return False
    try:
        return subprocess.run(['pgrep', '-x', 'FocusPetCat'], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=3).returncode == 0
    except Exception:
        return False


def _desktop_norm_look(d, q):
    shop = _shop_map()
    pt = _safe_int(q.get('type'), 0)
    if pt not in DESKTOP_TYPES:
        pt = 0
    slot = str(q.get('outfit') or '')[:32]
    head = str(q.get('head') or '')[:32]
    z_out = shop.get(slot) if slot else None
    if z_out and z_out.get('kind') in ('head', 'accessory'):
        if not head and z_out.get('kind') == 'head':
            head = slot
        slot = ''
    if slot:
        z = shop.get(slot)
        zpt = z.get('petType') if z else None
        if not z or z.get('kind') != 'outfit' or (zpt is not None and _safe_int(zpt, -1) != pt):
            slot = ''
    if head:
        zh = shop.get(head)
        hpt = zh.get('petType') if zh else None
        if not zh or zh.get('kind') not in ('head', 'accessory') or (hpt is not None and _safe_int(hpt, -1) != pt):
            head = ''
    return pt, slot, head


def _desktop_brief(q, name_fallback='伙伴'):
    if not q:
        return {'id': '', 'type': 0, 'name': name_fallback, 'outfit': '', 'head': ''}
    try:
        pt, slot, head = _desktop_norm_look(None, q)
    except Exception:
        pt, slot, head = 0, '', ''
    return {
        'id': str(q.get('id') or '')[:40], 'type': pt,
        'name': str(q.get('name') or name_fallback or DESKTOP_BREED_NAMES.get(pt, '伙伴'))[:16],
        'outfit': slot, 'head': head,
    }


def _desktop_pets_brief(pets):
    from collections import Counter
    out = []
    for p in (pets or [])[:32]:
        if not isinstance(p, dict) or p.get('archived'):
            continue
        out.append(_desktop_brief(p))
    cnt = Counter(b['name'] for b in out)
    seen = Counter()
    used = set()
    shop = _shop_map()
    for b in out:
        nm = b['name']
        seen[nm] += 1
        cand = nm
        if cnt[nm] > 1:
            tag = str((shop.get(b['outfit']) or {}).get('name') or '')[:8]
            cand = f'{nm[:14]}·{tag}' if tag else f'{nm[:14]} {seen[nm]}'
        if cand in used:
            cand = f'{cand[:20]} {seen[nm]}'
        used.add(cand)
        b['name'] = cand
    return out


def _desktop_repo_naked_dir():
    d = ROOT / 'public' / 'buddy'
    return d if d.is_dir() else None


def _desktop_naked_dir(out_pt, fr_root):
    pt = int(out_pt)
    ndn = _desktop_dir_name(pt, '', '')
    ndir = Path(fr_root) / ndn
    if _desktop_has_frames(ndir, pt):
        return ndir
    repo = _desktop_repo_naked_dir()
    if repo is not None and _desktop_has_frames(repo, pt):
        return repo
    alt = ROOT / 'desktop-pet' / 'frames'
    if _desktop_has_frames(alt, pt):
        return alt
    return ndir


_NAKED_IDLE_SHA = {}


def _desktop_naked_idle_hashes(out_pt, fr_root):
    pt = int(out_pt)
    ndn = _desktop_dir_name(pt, '', '')
    key = (pt, ndn, str(fr_root))
    if key in _NAKED_IDLE_SHA:
        return _NAKED_IDLE_SHA[key]
    cands = [Path(fr_root) / ndn / f'{pt}_idle_0.png']
    repo = _desktop_repo_naked_dir()
    if repo is not None:
        cands.append(repo / f'{pt}_idle_0.png')
    cands.append(ROOT / 'desktop-pet' / 'frames' / f'{pt}_idle_0.png')
    hs = set()
    for ref in cands:
        try:
            if ref.is_file():
                hs.add(hashlib.sha256(ref.read_bytes()).hexdigest())
        except Exception:
            pass
    res = frozenset(hs)
    _NAKED_IDLE_SHA[key] = res
    return res


def _desktop_naked_idle_sha(out_pt, fr_root):
    ref = Path(_desktop_naked_dir(out_pt, fr_root)) / f'{int(out_pt)}_idle_0.png'
    try:
        return hashlib.sha256(ref.read_bytes()).hexdigest() if ref.is_file() else ''
    except Exception:
        return ''


def _desktop_has_real_frames(fdir, out_pt, slot, head, fr_root):
    pt = int(out_pt)
    d = Path(fdir)
    if not _desktop_has_frames(d, pt):
        return False
    if not slot and not head:
        return True
    ref_hs = _desktop_naked_idle_hashes(pt, fr_root)
    if ref_hs:
        try:
            h = hashlib.sha256((d / f'{pt}_idle_0.png').read_bytes()).hexdigest()
        except Exception:
            return False
        if h in ref_hs:
            return False
    return True

def _desktop_write_state_for_user(d_owner, target_brief, body, prev_live, allow_takeover=True):
    st_file, fr_root = _desktop_paths()
    uid_now = str(d_owner.get('_uid') or '') if isinstance(d_owner, dict) else ''
    live_uid = str((prev_live or {}).get('uid') or '') if isinstance(prev_live, dict) else ''
    if not allow_takeover and (not uid_now or (live_uid and live_uid != uid_now)):
        return False, dict(prev_live or {}, ownerSkipped=True), ''
    out_id = target_brief['id']
    out_pt = int(target_brief['type'])
    out_out = target_brief['outfit']
    out_head = target_brief['head']
    out_dir = _desktop_dir_name(out_pt, out_out, out_head)
    out_fdir = fr_root / out_dir

    pet_in = body.get('pet') if isinstance(body.get('pet'), dict) else {}
    frames = body.get('frames')
    if isinstance(frames, dict) and _safe_int(pet_in.get('type'), -1) == out_pt and str(pet_in.get('outfit') or '')[:32] == out_out and str(pet_in.get('head') or '')[:32] == out_head:
        decoded = {}
        for pname, cnt in DESKTOP_POSE_COUNTS.items():
            lst = frames.get(pname)
            if not isinstance(lst, list) or len(lst) != cnt:
                raise HubError(400, '陪伴帧数量不完整，请重新同步')
            decoded[pname] = []
            for item in lst:
                if not isinstance(item, str) or len(item) > 140000:
                    raise HubError(400, '陪伴帧格式有误')
                try:
                    raw = base64.b64decode(item.encode('ascii'), validate=True)
                except Exception:
                    raise HubError(400, '陪伴帧编码无效')
                if raw[:8] != b'\x89PNG\r\n\x1a\n' or len(raw) >= 102400:
                    raise HubError(400, '陪伴帧图片无效')
                decoded[pname].append(raw)
        out_fdir.mkdir(parents=True, exist_ok=True)
        for pname, lst in decoded.items():
            for i, raw in enumerate(lst):
                _desktop_atomic(out_fdir / f'{out_pt}_{pname}_{i}.png', raw)
        try:
            os.utime(out_fdir, None)
        except Exception:
            pass

    need_frames = not _desktop_has_real_frames(out_fdir, out_pt, out_out, out_head, fr_root)
    if need_frames:
        ndir = _desktop_naked_dir(out_pt, fr_root)
        use_dir = str(ndir.resolve())
        use_key = out_dir + '_n'
    else:
        use_dir = str(out_fdir.resolve())
        use_key = out_dir

    act_d = d_owner.get('active') if isinstance(d_owner, dict) else None
    if isinstance(act_d, dict):
        el = float(act_d.get('elapsed') or 0) + (max(0, now() - act_d['started']) / 1000.0 if act_d.get('started') else 0)
        focus_out = dict(active=True, running=bool(act_d.get('started')), mode=str(act_d.get('mode') or 'down')[:8],
                         elapsed=el, target=float(act_d.get('target') or 0), subject=str(act_d.get('subject') or '')[:24])
    else:
        focus_in = body.get('focus') if isinstance(body.get('focus'), dict) else {}
        focus_out = dict(active=bool(focus_in.get('active')), running=bool(focus_in.get('running')),
                         mode=str(focus_in.get('mode') or 'down')[:8], elapsed=max(0.0, float(focus_in.get('elapsed') or 0)),
                         target=max(0.0, float(focus_in.get('target') or 0)), subject=str(focus_in.get('subject') or '')[:24])

    care_in = body.get('care') if isinstance(body.get('care'), dict) else {}
    hint_in = body.get('hint') if isinstance(body.get('hint'), dict) else None
    hp = str((hint_in or {}).get('pose') or '')
    pets_src = d_owner.get('pets') if isinstance(d_owner, dict) and isinstance(d_owner.get('pets'), list) else (body.get('pets') if isinstance(body.get('pets'), list) else [])
    pets_clean = _desktop_pets_brief(pets_src)
    uid_out = (uid_now or live_uid)

    payload = dict(
        version=1, updatedAt=now(), lookKey=use_key, frameDir=use_dir,
        pet={'id': out_id, 'type': out_pt, 'name': target_brief['name'], 'outfit': out_out, 'head': out_head},
        focus=focus_out,
        care=dict(kind=str(care_in.get('kind') or '')[:16], time=float(care_in.get('time') or 0)),
        hint=(dict(pose=hp, until=float(hint_in.get('until') or 0)) if hp in DESKTOP_POSE_COUNTS and hint_in else None),
        pets=pets_clean or prev_live.get('pets') or [], uid=uid_out,
        bubbleStyle=(str(d_owner.get('bubbleStyle') or '') if isinstance(d_owner, dict) else str(prev_live.get('bubbleStyle') or '')),
        bubbleSkin=(str(d_owner.get('bubbleSkin') or '') if isinstance(d_owner, dict) else str(prev_live.get('bubbleSkin') or '')),
    )
    _desktop_atomic(st_file, json.dumps(payload, ensure_ascii=False).encode('utf-8'))

    try:
        naked_hashes = {_desktop_dir_name(t, '', '') for t in DESKTOP_TYPES}
        protected = set(naked_hashes) | {out_dir, Path(use_dir).name}
        if isinstance(d_owner, dict):
            for p in (d_owner.get('pets') or [])[:64]:
                if isinstance(p, dict) and not p.get('archived'):
                    pt0, s0, h0 = _desktop_norm_look(d_owner, p)
                    protected.add(_desktop_dir_name(pt0, s0, h0))
        dirs = []
        for p in fr_root.iterdir():
            if p.is_dir() and re.fullmatch(r'[0-9a-f]{16}', p.name) and p.name not in protected:
                try:
                    st_m = p.stat().st_mtime
                except Exception:
                    continue
                dirs.append((st_m, p))
        if len(dirs) > 64:
            dirs.sort(key=lambda x: x[0])
            import time as _t
            cutoff = _t.time() - 6 * 3600
            extra = len(dirs) - 64
            for mt, old in dirs:
                if extra <= 0:
                    break
                if mt < cutoff:
                    shutil.rmtree(old, ignore_errors=True)
                    extra -= 1
    except Exception:
        pass
    return need_frames, payload, out_dir


def desktop_sync_from_data(d, pet_id=None, uid=''):
    if not isinstance(d, dict):
        return None
    with _DESKTOP_LOCK:
        st_file, _ = _desktop_paths()
        prev_live = {}
        try:
            prev_live = json.loads(st_file.read_text(encoding='utf-8'))
        except Exception:
            pass
        d2 = dict(d)
        d2['_uid'] = str(uid or d.get('_uid') or '')
        pets = [p for p in (d.get('pets') or []) if isinstance(p, dict) and not p.get('archived')]
        bp_id = str(d.get('buddyPetId') or '')
        bq = next((p for p in pets if p.get('id') == bp_id), None) if bp_id else None
        tb = None
        if bq is not None:
            pt, slot, head = _desktop_norm_look(d2, bq)
            tb = {'id': str(bq['id']), 'type': pt, 'name': str(bq.get('name') or '伙伴')[:16], 'outfit': slot, 'head': head}
        elif d.get('buddyBreedType') in DESKTOP_TYPES:
            bt = int(d.get('buddyBreedType'))
            tb = {'id': '', 'type': bt, 'name': DESKTOP_BREED_NAMES.get(bt, '伙伴'), 'outfit': '', 'head': ''}
        else:
            q = next((p for p in pets if pet_id and p.get('id') == pet_id), None)
            if q is None:
                ac = d.get('active') if isinstance(d.get('active'), dict) else {}
                q = next((p for p in pets if ac.get('choice') and p.get('id') == ac.get('choice')), None) or (pets[0] if pets else None)
            if q is None and pet_id is None and prev_live.get('pet'):
                pp = prev_live.get('pet')
                tb = {'id': str(pp.get('id') or '')[:40], 'type': _safe_int(pp.get('type'), 0),
                      'name': str(pp.get('name') or '伙伴')[:16], 'outfit': '', 'head': ''}
                if tb['outfit'] == '' and pp.get('outfit'):
                    q2 = {'type': tb['type'], 'outfit': pp.get('outfit'), 'head': pp.get('head') or ''}
                    pt, slot, head = _desktop_norm_look(d2, q2)
                    tb['outfit'] = slot
                    tb['head'] = head
            elif q is not None:
                pt, slot, head = _desktop_norm_look(d2, q)
                tb = {'id': str(q['id']), 'type': pt, 'name': str(q.get('name') or '伙伴')[:16], 'outfit': slot, 'head': head}
        if tb is None:
            return None
        need_frames, payload, _ = _desktop_write_state_for_user(d2, tb, {}, prev_live, allow_takeover=False)
        if payload.get('ownerSkipped'):
            return {'skipped': True, 'ownerMismatch': True}
        return {'needFrames': need_frames, 'pet': payload['pet'], 'lookKey': payload['lookKey']}


def _desktop_find_uid_by_pet(pet_id):
    c = user_store.connect_ro()
    try:
        rows = c.execute("SELECT id, data FROM users WHERE disabled=0 AND role='user' ORDER BY created DESC LIMIT 500").fetchall()
        for r in rows:
            try:
                dd = json.loads(r[1] or '{}')
            except Exception:
                continue
            if any(isinstance(p, dict) and p.get('id') == pet_id and not p.get('archived') for p in (dd.get('pets') or [])):
                return str(r[0])
    finally:
        c.close()
    return ''


def _desktop_pet_api(u, body, cookie_header=''):
    if not isinstance(body, dict):
        raise HubError(400, '请求格式有误')
    act_name = str(body.get('action') or 'status')[:24]
    st_file, _ = _desktop_paths()

    if act_name == 'status':
        return {'ok': True, 'running': _desktop_running(), 'supported': sys.platform == 'darwin', 'synced': st_file.is_file()}

    if act_name in ('start', 'stop'):
        require_login(u)
        if sys.platform != 'darwin':
            raise HubError(400, '系统级桌面悬浮小猫目前支持 macOS，网页内悬浮小猫可以直接使用')
        if act_name == 'stop':
            if _desktop_running():
                subprocess.run(['pkill', '-TERM', '-x', 'FocusPetCat'], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=5)
            return {'ok': True, 'running': False, 'message': '桌面小猫已退出'}
        app_bin = ROOT / 'desktop-pet' / 'FocusPetCat.app' / 'Contents' / 'MacOS' / 'FocusPetCat'
        if not app_bin.is_file():
            raise HubError(400, '桌面小猫程序未找到')
        if not _desktop_running():
            env = {k: v for k, v in os.environ.items() if not k.startswith('FOCUSPET_DESKTOP_')}
            env['FOCUSPET_STATE_FILE'] = str(st_file)
            env['FOCUSPET_SERVER_PORT'] = str(env.get('FOCUSPET_SERVER_PORT') or '8765')
            env['FOCUSPET_HUB_PORT'] = str(env.get('FOCUSPET_HUB_PORT') or '18765')
            subprocess.Popen([str(app_bin)], cwd=str(ROOT), env=env, stdin=subprocess.DEVNULL,
                             stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, start_new_session=True)
            time.sleep(0.6)
        return {'ok': True, 'running': _desktop_running(), 'message': '桌面小猫已启动，会自动同步伙伴穿搭'}

    if act_name == 'switchBuddy':
        pet_id = str(body.get('petId') or '')[:40]
        breed_in = body.get('breedType')
        target_uid = u['id'] if u else ''

        if pet_id:
            if not target_uid:
                want_uid = str(body.get('uid') or '')[:40]
                if want_uid:
                    c = user_store.connect_ro()
                    try:
                        row = c.execute("SELECT id FROM users WHERE id=? AND disabled=0 AND role='user'", (want_uid,)).fetchone()
                    finally:
                        c.close()
                    if row and user_store.read_user_data(want_uid) and any(p.get('id') == pet_id and not p.get('archived') for p in (user_store.read_user_data(want_uid).get('pets') or [])):
                        target_uid = want_uid
                if not target_uid:
                    target_uid = _desktop_find_uid_by_pet(pet_id)
            if not target_uid:
                raise HubError(404, '未找到该伙伴所属账号，请先在网页端登录后再切换')
            found_box = {}

            def _mut_sw(d):
                q = next((p for p in (d.get('pets') or []) if isinstance(p, dict) and p.get('id') == pet_id and not p.get('archived')), None)
                if not q:
                    raise HubError(404, '未找到该伙伴或伙伴已归档')
                d['buddyPetId'] = pet_id
                d['buddyBreedType'] = None
                found_box['pet'] = q
                return True

            d_new, _ = user_store.update_user_data(target_uid, _mut_sw)
            d_new['_uid'] = target_uid
            pt, slot, head = _desktop_norm_look(d_new, found_box['pet'])
            tb = {'id': pet_id, 'type': pt, 'name': str(found_box['pet'].get('name') or '伙伴')[:16], 'outfit': slot, 'head': head}
            with _DESKTOP_LOCK:
                prev_live = {}
                try:
                    prev_live = json.loads(st_file.read_text(encoding='utf-8'))
                except Exception:
                    pass
                need_frames, payload, _ = _desktop_write_state_for_user(d_new, tb, {}, prev_live)
            return {'ok': True, 'synced': True, 'petId': pet_id, 'breedType': None, 'needFrames': need_frames,
                    'lookKey': payload['lookKey'], 'pet': payload['pet'], 'buddyPetId': pet_id, 'buddyBreedType': None,
                    'data': {k: v for k, v in d_new.items() if k != '_uid'}, 'serverNow': now()}

        if breed_in is not None:
            bt = _safe_int(breed_in, -1)
            if bt not in DESKTOP_TYPES:
                raise HubError(400, '暂不支持这只小猫')
            d_new = None
            if not target_uid:
                want_uid = str(body.get('uid') or '')[:40]
                if want_uid:
                    c = user_store.connect_ro()
                    try:
                        row = c.execute("SELECT id FROM users WHERE id=? AND disabled=0 AND role='user'", (want_uid,)).fetchone()
                    finally:
                        c.close()
                    if row:
                        target_uid = want_uid
            if target_uid:
                def _mut_bt(d):
                    d['buddyBreedType'] = bt
                    d['buddyPetId'] = ''
                    return True
                d_new, _ = user_store.update_user_data(target_uid, _mut_bt)
                d_new['_uid'] = target_uid
            tb = {'id': '', 'type': bt, 'name': DESKTOP_BREED_NAMES.get(bt, '伙伴'), 'outfit': '', 'head': ''}
            with _DESKTOP_LOCK:
                prev_live = {}
                try:
                    prev_live = json.loads(st_file.read_text(encoding='utf-8'))
                except Exception:
                    pass
                need_frames, payload, _ = _desktop_write_state_for_user(d_new, tb, {}, prev_live)
            return {'ok': True, 'synced': True, 'petId': '', 'breedType': bt, 'needFrames': need_frames,
                    'lookKey': payload['lookKey'], 'pet': payload['pet'], 'buddyPetId': '', 'buddyBreedType': bt,
                    'data': ({k: v for k, v in d_new.items() if k != '_uid'} if d_new else None), 'serverNow': now()}

        raise HubError(400, '缺少伙伴标识')

    if act_name == 'sync':
        with _DESKTOP_LOCK:
            prev_live = {}
            try:
                prev_live = json.loads(st_file.read_text(encoding='utf-8'))
            except Exception:
                pass
            target_uid = u['id'] if u else ''
            if not target_uid:
                want_uid = str(body.get('uid') or prev_live.get('uid') or '')[:40]
                if want_uid:
                    c = user_store.connect_ro()
                    try:
                        row = c.execute('SELECT id FROM users WHERE id=? AND disabled=0', (want_uid,)).fetchone()
                    finally:
                        c.close()
                    if row:
                        target_uid = want_uid

            d_owner = user_store.read_user_data(target_uid) if target_uid else None
            if d_owner is not None:
                d_owner['_uid'] = target_uid

            pet_in = body.get('pet') if isinstance(body.get('pet'), dict) else {}
            tb = None
            if d_owner is not None:
                pets = [p for p in (d_owner.get('pets') or []) if isinstance(p, dict) and not p.get('archived')]
                bp_id = str(d_owner.get('buddyPetId') or '')
                bq = next((p for p in pets if p.get('id') == bp_id), None) if bp_id else None
                bbt = d_owner.get('buddyBreedType')
                if bq is not None:
                    pt, slot, head = _desktop_norm_look(d_owner, bq)
                    tb = {'id': str(bq['id']), 'type': pt, 'name': str(bq.get('name') or '伙伴')[:16], 'outfit': slot, 'head': head}
                elif bbt in DESKTOP_TYPES:
                    bt = int(bbt)
                    tb = {'id': '', 'type': bt, 'name': DESKTOP_BREED_NAMES.get(bt, '伙伴'), 'outfit': '', 'head': ''}
                else:
                    pin_id = str(pet_in.get('id') or '')[:40]
                    q = next((p for p in pets if p.get('id') == pin_id), None) if pin_id else None
                    if q is None and pets:
                        ac = d_owner.get('active') if isinstance(d_owner.get('active'), dict) else {}
                        q = next((p for p in pets if p.get('id') == ac.get('choice')), None) or pets[0]
                    if q is not None:
                        pt, slot, head = _desktop_norm_look(d_owner, q)
                        tb = {'id': str(q['id']), 'type': pt, 'name': str(q.get('name') or '伙伴')[:16], 'outfit': slot, 'head': head}
                        if not str(d_owner.get('buddyPetId') or '') and target_uid:
                            d_owner['buddyPetId'] = str(q['id'])
                            try:
                                user_store.update_user_data(target_uid, lambda _d, _pid=str(q['id']): (True if not _d.get('buddyPetId') and (_d.update({'buddyPetId': _pid}) or True) else user_store.NO_CHANGE))
                            except Exception:
                                pass
            if tb is None:
                tb = _desktop_brief(pet_in if pet_in else {'type': 0}, DESKTOP_BREED_NAMES.get(_safe_int(pet_in.get('type'), 0), '伙伴'))
                if tb['type'] not in DESKTOP_TYPES:
                    tb = {'id': '', 'type': 0, 'name': DESKTOP_BREED_NAMES[0], 'outfit': '', 'head': ''}

            live_uid = str(prev_live.get('uid') or '')
            if u and u.get('id'):
                allow_take = (not live_uid) or (live_uid == target_uid) or bool(body.get('claim'))
            else:
                allow_take = (not live_uid) or (bool(target_uid) and live_uid == target_uid)
            need_frames, payload, _ = _desktop_write_state_for_user(d_owner, tb, body, prev_live, allow_takeover=allow_take)
            if payload.get('ownerSkipped'):
                prev_p = prev_live.get('pet') if isinstance(prev_live.get('pet'), dict) else {}
                return {
                    'ok': True, 'running': _desktop_running(), 'supported': sys.platform == 'darwin',
                    'synced': False, 'ownerMismatch': True, 'needFrames': False,
                    'petId': str(prev_p.get('id') or ''), 'lookKey': str(prev_live.get('lookKey') or ''),
                    'pet': prev_p, 'serverNow': now(),
                }
            return {
                'ok': True, 'running': _desktop_running(), 'supported': sys.platform == 'darwin', 'synced': True,
                'needFrames': need_frames, 'petId': tb['id'],
                'breedType': (None if tb['id'] else tb['type']),
                'lookKey': payload['lookKey'], 'pet': payload['pet'], 'serverNow': now(),
            }

    raise HubError(400, '不支持的桌面宠物操作')


def handle_api(method, path, query, body, cookie_header, native=True):
    is_hub = (
        path in ('/api/hub/ping', '/api/hub/summary', '/api/hub/users', '/api/hub/daily')
        or path in ('/api/hub/daily/plan', '/api/hub/daily/rebind-poem', '/api/hub/daily/weather')
        or path in ('/api/hub/daily/poems', '/api/hub/daily/poems/add', '/api/hub/daily/checkin',
                    '/api/hub/daily/checkin-state', '/api/hub/daily/dictation')
        or path in ('/api/feedback', '/api/feedback/read', '/api/feedback/mine',
                    '/api/feedback/reply', '/api/feedback/reply-read', '/api/feedback/adopt-poem')
        or path in ('/api/hub/manager/shop', '/api/hub/user-detail', '/api/hub/profile', '/api/hub/profile/prefs')
        or path in ('/api/hub/shop/buy-equip', '/api/hub/desktop-pet')
        or path in ('/api/hub/visit/state',)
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
            with connect_fb() as c:
                if adm:
                    unr = c.execute('SELECT COUNT(*) FROM feedback WHERE is_read=0').fetchone()[0] or 0
                reply_unr = _fb_unread_for(c, u['id'])
            return 200, {
                'ok': True, 'isAdmin': adm, 'email': ADMIN_EMAIL,
                'unread': unr if adm else 0, 'replyUnread': reply_unr, 'serverNow': now(),
            }

        if path == '/api/hub/users' and method == 'GET':
            require_admin(u)
            return 200, _list_users_payload()

        if path == '/api/hub/manager/shop' and method == 'POST':
            return 200, _manager_shop(u, body)

        if path == '/api/hub/user-detail' and method == 'GET':
            return 200, _user_detail(u, query)

        if path == '/api/hub/profile' and method == 'GET':
            return 200, _get_profile_info(u, query)

        if path == '/api/hub/visit/state' and method == 'GET':
            return 200, _visit_state(u, query)

        if path == '/api/hub/profile' and method == 'POST':
            return 200, _save_profile_info(u, body)

        if path == '/api/hub/profile/prefs' and method == 'POST':
            return 200, _save_user_prefs(u, body)

        if path == '/api/hub/shop/buy-equip' and method == 'POST':
            return 200, _shop_buy_equip(u, body)

        if path == '/api/hub/desktop-pet' and method == 'POST':
            return 200, _desktop_pet_api(u, body or {}, cookie_header)

        if path == '/api/hub/daily/poems' and method == 'GET':
            return 200, _all_poems_payload(u)

        if path == '/api/hub/daily/poems/add' and method == 'POST':
            return 200, _add_manager_poem(u, body)

        if path == '/api/hub/daily/checkin-state' and method == 'GET':
            return 200, _checkin_state_payload(u)

        if path == '/api/hub/daily/checkin' and method == 'POST':
            return 200, _daily_checkin(u)

        if path == '/api/hub/daily/dictation' and method == 'POST':
            return 200, _daily_dictation(u, body)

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
            kind, title, content, ref, extra = _validate_feedback(body)
            poem_author = extra['poem_author'] or str(u['name'])[:24] if kind == 'poem' else ''
            with connect_fb() as c:
                recent = c.execute('SELECT COUNT(*) FROM feedback WHERE uid=? AND created>?', (u['id'], now() - 60000)).fetchone()[0]
                if recent >= 6:
                    raise HubError(429, '呈递较为频繁，请稍候片刻再提交')
                fid = secrets.token_hex(10)
                c.execute(
                    'INSERT INTO feedback(id, uid, name, fpid, kind, title, content, ref, created, is_read, reply, reply_at, reply_read, poem_author, poem_kind, poem_status, poem_id) '
                    'VALUES(?,?,?,?,?,?,?,?,?,0,?,0,0,?,?,?,?)',
                    (fid, u['id'], str(u['name'])[:24], str(u['fpid'] or ''), kind, title, content, ref, now(), '',
                     poem_author if kind == 'poem' else '', extra['poem_kind'], extra['poem_status'], ''),
                )
            msg = '小诗已呈递管理者，审核采用后将收入全站共享诗库' if kind == 'poem' else '建议已呈递管理者，感谢您的宝贵意见。'
            return 200, {'ok': True, 'id': fid, 'message': msg}

        if path == '/api/feedback/reply' and method == 'POST':
            return 200, _feedback_reply(u, body)

        if path == '/api/feedback/reply-read' and method == 'POST':
            return 200, _feedback_reply_read(u, body)

        if path == '/api/feedback/adopt-poem' and method == 'POST':
            return 200, _feedback_adopt_poem(u, body)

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
    except user_store.UserStoreError as e:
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
            if n < 0 or n > 8388608:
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
    try:
        with connect_fb():
            pass
    except Exception as e:
        print('Sidecar feedback DB warm-up warning:', e, flush=True)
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
