#!/usr/bin/env python3
import argparse
import contextlib
import hashlib
import json
import os
import re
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


def handle_api(method, path, query, body, cookie_header, native=True):
    is_hub = (
        path in ('/api/hub/ping', '/api/hub/summary', '/api/hub/users')
        or path in ('/api/feedback', '/api/feedback/read', '/api/feedback/mine')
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
        print('Hub API error:', path, type(e).__name__, flush=True)
        return 500, {'error': '建议服务暂时繁忙，请稍后再试，或通过管理者邮箱投递'}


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
            self._send_json(403, {'error': '请求来源不受信任'})
            return
        body = None
        if method == 'POST':
            try:
                n = int(self.headers.get('Content-Length', '0'))
            except ValueError:
                n = -1
            if n < 0 or n > 131072:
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

    def log_message(self, fmt, *args):
        print('Hub', self.command, urllib.parse.urlsplit(self.path).path, flush=True)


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
