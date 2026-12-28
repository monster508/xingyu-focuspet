#!/usr/bin/env python3
import argparse
import getpass
import hashlib
import os
import re
import secrets
import sqlite3
import sys
from datetime import datetime
from pathlib import Path


def hashpw(p, s):
    return hashlib.pbkdf2_hmac('sha256', p.encode('utf-8'), bytes.fromhex(s), 240000).hex()


def valid_password(p):
    return isinstance(p, str) and 6 <= len(p) <= 128 and bool(re.search(r'[A-Za-z]', p)) and bool(re.search(r'[0-9]', p))


def default_db_path():
    return Path(os.environ.get('FOCUSPET_DB') or Path(__file__).resolve().parent / 'data' / 'focuspet.sqlite3')


def list_accounts(c):
    return c.execute("SELECT name, created FROM users WHERE login NOT LIKE 'demo:%' AND role='user' ORDER BY created DESC").fetchall()


def print_accounts(rows):
    if not rows:
        print('本机数据库里还没有正式注册的账号。')
        return
    print('本机正式账号列表：')
    for i, r in enumerate(rows, 1):
        t = datetime.fromtimestamp((r['created'] or 0) / 1000).strftime('%Y-%m-%d %H:%M') if r['created'] else '-'
        print(f'  {i}. {r["name"]}  （注册时间：{t}）')


def main():
    ap = argparse.ArgumentParser(description='在本机重置星屿伴读账号密码（不需要原密码）')
    ap.add_argument('username', nargs='?', help='要重置密码的用户名；不填则进入交互选择')
    ap.add_argument('--list', action='store_true', help='只列出本机正式账号，不修改密码')
    ap.add_argument('--db', help='指定数据库文件路径（默认取本目录 data/focuspet.sqlite3）')
    args = ap.parse_args()

    db = Path(args.db).expanduser().resolve() if args.db else default_db_path()
    if not db.is_file():
        print(f'没有找到本机数据库文件：{db}\n请先启动一次软件并注册账号，或用 --db 指定数据库路径。')
        return 1

    c = sqlite3.connect(str(db), timeout=20)
    c.row_factory = sqlite3.Row
    c.execute('PRAGMA busy_timeout=15000')
    try:
        t = c.execute("SELECT name FROM sqlite_master WHERE type='table' AND name='users'").fetchone()
        if not t:
            print('数据库里还没有用户表，请先启动软件完成初始化。')
            return 1
        if args.list:
            print_accounts(list_accounts(c))
            return 0

        name = (args.username or '').strip()
        if not name:
            print_accounts(list_accounts(c))
            name = input('请输入要重置密码的用户名：').strip()
        if not name:
            print('用户名不能为空。')
            return 1

        u = c.execute('SELECT * FROM users WHERE login=?', (name.casefold(),)).fetchone()
        if not u:
            u = c.execute('SELECT * FROM users WHERE lower(name)=lower(?)', (name,)).fetchone()
        if not u or str(u['login'] or '').startswith('demo:'):
            print('没有找到这个正式账号（试玩账号不支持找回密码）。可先用 --list 查看本机账号列表。')
            return 1

        print(f'正在为账号「{u["name"]}」重置密码（本机直接重置，不需要原密码）。')
        p = None
        for _ in range(3):
            p1 = getpass.getpass('请输入新密码（输入时不显示字符）：')
            p2 = getpass.getpass('请再输入一次确认：')
            if p1 != p2:
                print('两次输入的密码不一致，请重新输入。')
                continue
            if not valid_password(p1):
                print('密码强度不足：需 6–128 位，且同时包含字母和数字，请重新输入。')
                continue
            p = p1
            break
        if p is None:
            print('连续三次输入不符合要求，已取消，未修改任何数据。')
            return 1

        s = secrets.token_hex(16)
        c.execute('UPDATE users SET salt=?, pw=? WHERE id=?', (s, hashpw(p, s), u['id']))
        c.execute('DELETE FROM sessions WHERE uid=?', (u['id'],))
        c.commit()
        print(f'账号「{u["name"]}」的密码已重置成功，该账号所有旧登录状态已退出。现在可以用新密码登录了。')
        return 0
    finally:
        c.close()


if __name__ == '__main__':
    sys.exit(main())
