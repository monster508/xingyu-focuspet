#!/usr/bin/env python3
"""账户专属维护层：统一维护会话身份解析、账户私有数据原子读写与关系边界。"""

import datetime
import hashlib
import json
import os
import re
import sqlite3
import time
import urllib.parse
from http.cookies import CookieError, SimpleCookie
from pathlib import Path

ROOT = Path(__file__).resolve().parent
ADMIN_ACCOUNT_ID = '65e3a747ff26a96eca9b'
NO_CHANGE = object()

SESSION_SELECT = (
    'SELECT u.id, u.name, u.login, u.role, u.fpid, u.created, u.disabled, u.last_seen, u.wx_openid, u.data '
    'FROM users u JOIN sessions s ON u.id=s.uid '
    'WHERE s.token=? AND s.expires>? AND u.disabled=0 LIMIT 1'
)


class UserStoreError(Exception):
    def __init__(self, status, message):
        super().__init__(message)
        self.status = status
        self.message = message


def auth_db_path():
    return Path(os.environ.get('FOCUSPET_DB') or str(ROOT / 'data' / 'focuspet.sqlite3'))


def now_ms():
    return int(time.time() * 1000)


def today_str():
    tf = os.environ.get('FOCUSPET_TEST_DATE_FILE')
    if tf:
        try:
            v = Path(tf).read_text(encoding='utf-8').strip()
            if re.match(r'^\d{4}-\d{2}-\d{2}$', v) and datetime.date.fromisoformat(v).isoformat() == v:
                return v
        except Exception:
            pass
    return time.strftime('%Y-%m-%d', time.localtime())


def connect_ro():
    uri = 'file:' + urllib.parse.quote(str(auth_db_path())) + '?mode=ro'
    c = sqlite3.connect(uri, uri=True, timeout=10)
    c.row_factory = sqlite3.Row
    return c


def connect_rw(timeout=15.0):
    c = sqlite3.connect(str(auth_db_path()), timeout=timeout, isolation_level=None)
    c.row_factory = sqlite3.Row
    c.execute('PRAGMA busy_timeout=%d' % max(1000, int(timeout * 1000)))
    return c


def begin_immediate(c):
    if not c.in_transaction:
        c.execute('BEGIN IMMEDIATE')


def cookie_token(cookie_header, name='fp_session'):
    try:
        co = SimpleCookie(cookie_header or '')
        return co[name].value if name in co else ''
    except CookieError:
        return ''


def session_user_by_token(token, conn=None):
    if not token or not isinstance(token, str) or len(token) > 256:
        return None
    th = hashlib.sha256(token.encode()).hexdigest()
    own = conn is None
    c = connect_ro() if own else conn
    try:
        row = c.execute(SESSION_SELECT, (th, now_ms())).fetchone()
        return dict(row) if row else None
    finally:
        if own:
            c.close()


def session_user_by_cookie(cookie_header):
    return session_user_by_token(cookie_token(cookie_header, 'fp_session'))


def _decode_data(raw_row):
    try:
        d = json.loads(raw_row[0] or '{}')
    except Exception:
        d = {}
    return d if isinstance(d, dict) else {}


def read_user_data(uid, conn=None):
    own = conn is None
    c = connect_ro() if own else conn
    try:
        row = c.execute('SELECT data FROM users WHERE id=?', (uid,)).fetchone()
        return _decode_data(row) if row else None
    finally:
        if own:
            c.close()


def update_user_data(uid, mutator):
    """在 BEGIN IMMEDIATE 事务内读-改-写账户 data，跨进程与跨线程串行化，避免整包覆盖丢更新。

    mutator(d) 原地修改 d 并返回业务结果对象；若返回 NO_CHANGE 则不写库直接回滚。
    返回 (d, mutator结果)；任何异常均回滚后原样抛出。
    """
    c = connect_rw(timeout=15.0)
    try:
        c.execute('BEGIN IMMEDIATE')
        row = c.execute('SELECT data FROM users WHERE id=?', (uid,)).fetchone()
        if not row:
            raise UserStoreError(404, '未找到该账号的数据记录')
        d = _decode_data(row)
        res = mutator(d)
        if res is NO_CHANGE:
            c.execute('ROLLBACK')
            return d, res
        c.execute('UPDATE users SET data=? WHERE id=?', (json.dumps(d, ensure_ascii=False), uid))
        c.execute('COMMIT')
        return d, res
    except Exception:
        try:
            if c.in_transaction:
                c.execute('ROLLBACK')
        except Exception:
            pass
        raise
    finally:
        c.close()


def is_friend(conn, a, b):
    return bool(conn.execute(
        "SELECT 1 FROM friends WHERE ((a=? AND b=?) OR (a=? AND b=?)) AND status='accepted' LIMIT 1",
        (a, b, b, a),
    ).fetchone())
