#!/usr/bin/env python3
"""Smoke test for the PyInstaller local-bundle backend binary.

Runs the frozen binary from a fresh temp directory outside the repo so no
repo config.json, database or public/ directory can be used by accident.
Uses PATH stubs for pkill/pgrep that only log invocations and never signal
any process, and never calls an external LLM API.
"""
import http.cookiejar
import json
import os
import re
import shutil
import stat
import subprocess
import sys
import tempfile
import time
import urllib.error
import urllib.request
from pathlib import Path

SSL_PROXY_OFF_OPENER = urllib.request.build_opener(urllib.request.ProxyHandler({}))


class Client:
    def __init__(self, origin):
        self.origin = origin
        self.cj = http.cookiejar.CookieJar()
        self.opener = urllib.request.build_opener(
            urllib.request.ProxyHandler({}),
            urllib.request.HTTPCookieProcessor(self.cj),
        )

    def req(self, method, path, body=None, timeout=20):
        data = None
        headers = {'Accept': 'application/json'}
        if body is not None:
            data = json.dumps(body, ensure_ascii=False).encode('utf-8')
            headers['Content-Type'] = 'application/json'
            headers['Origin'] = self.origin
        req = urllib.request.Request(self.origin + path, data=data, headers=headers, method=method)
        try:
            with self.opener.open(req, timeout=timeout) as r:
                raw = r.read()
                ct = r.headers.get('Content-Type', '')
                if 'application/json' in ct:
                    return r.status, json.loads(raw.decode('utf-8')), raw
                return r.status, None, raw
        except urllib.error.HTTPError as e:
            raw = e.read()
            try:
                obj = json.loads(raw.decode('utf-8'))
            except Exception:
                obj = {'error': raw.decode('utf-8', 'replace')[:200]}
            return e.code, obj, raw


def http_ok(url, timeout=1.5):
    try:
        req = urllib.request.Request(url, method='GET')
        with SSL_PROXY_OFF_OPENER.open(req, timeout=timeout) as r:
            r.read(64)
            return r.status == 200
    except Exception:
        return False


def make_stub_bin(stub_dir, log_path):
    stub_dir.mkdir(parents=True, exist_ok=True)
    for name in ('pkill', 'pgrep'):
        script = stub_dir / (name + '.py')
        script.write_text(
            '#!/usr/bin/env python3\n'
            'import sys\n'
            f'with open({str(log_path)!r}, "a", encoding="utf-8") as f:\n'
            f'    f.write({name!r} + " " + " ".join(sys.argv[1:]) + "\\n")\n'
            'sys.exit(1)\n',
            encoding='utf-8',
        )
        script.chmod(0o755)
        posix_path = stub_dir / name
        posix_path.write_text(
            f'#!/bin/sh\nexec "{sys.executable}" "{script}" "$@"\n',
            encoding='utf-8',
        )
        posix_path.chmod(0o755)
        bat_path = stub_dir / (name + '.bat')
        bat_path.write_text(f'@"{sys.executable}" "{script}" %*\r\n', encoding='utf-8')


def build_env(sandbox, port_file):
    env = dict(os.environ)
    for k in (
        'FOCUSPET_CLOUD_MODE', 'FOCUSPET_SECURE_COOKIE', 'FOCUSPET_SUPER_UID',
        'FOCUSPET_MANAGER_CLAIM_CODE', 'FOCUSPET_LLM_PROVIDER', 'FOCUSPET_LLM_BASE_URL',
        'FOCUSPET_LLM_MODEL', 'FOCUSPET_LLM_API_KEY', 'DEEPSEEK_API_KEY', 'OPENAI_API_KEY',
    ):
        env.pop(k, None)
    data_dir = sandbox / 'data'
    cache_dir = sandbox / 'cache'
    env.update({
        'FOCUSPET_LOCAL_BUNDLE': '1',
        'PYTHONUTF8': '1',
        'PYTHONIOENCODING': 'utf-8',
        'FOCUSPET_DB': str(data_dir / 'focuspet.sqlite3'),
        'FOCUSPET_FEEDBACK_DB': str(data_dir / 'focuspet-feedback.sqlite3'),
        'FOCUSPET_DESKTOP_STATE': str(cache_dir / 'hub-desktop-state.json'),
        'FOCUSPET_DESKTOP_FRAMES': str(data_dir / 'hub-desktop-frames'),
        'FOCUSPET_LOCAL_AI_FILE': str(sandbox / 'ai' / 'local-ai.json'),
        'FOCUSPET_PORT_FILE': str(port_file),
        'PATH': str(sandbox / 'stubbin') + os.pathsep + env.get('PATH', ''),
    })
    return env


def dump_backend_log(log_path):
    try:
        text = Path(log_path).read_text(encoding='utf-8', errors='replace')
    except Exception as e:
        print('Could not read backend log: %s' % e, flush=True)
        return
    print('=== BACKEND LOG TAIL BEGIN ===\n%s\n=== BACKEND LOG TAIL END ===' % text[-12000:], flush=True)


def spawn_backend(bin_path, sandbox, port_file, log_fh):
    try:
        if port_file.exists():
            port_file.unlink()
    except OSError:
        pass
    env = build_env(sandbox, port_file)
    kwargs = dict(cwd=str(sandbox), env=env, stdin=subprocess.DEVNULL, stdout=log_fh, stderr=subprocess.STDOUT)
    if os.name == 'posix':
        kwargs['start_new_session'] = True
    log_path = Path(log_fh.name) if getattr(log_fh, 'name', None) and not isinstance(log_fh, int) else sandbox / 'backend.log'
    proc = subprocess.Popen([str(bin_path), '--host', '127.0.0.1', '--port', '0', '--no-browser'], **kwargs)
    deadline = time.time() + 60
    origin = ''
    while time.time() < deadline:
        if proc.poll() is not None:
            log_fh.flush()
            dump_backend_log(log_path)
            raise RuntimeError('backend exited early with code %s' % proc.returncode)
        if port_file.is_file():
            txt = port_file.read_text(encoding='utf-8').strip()
            if txt.isdigit() and 0 < int(txt) < 65536:
                candidate = 'http://127.0.0.1:' + txt
                if http_ok(candidate + '/'):
                    origin = candidate
                    break
        time.sleep(0.2)
    if not origin:
        log_fh.flush()
        dump_backend_log(log_path)
        raise RuntimeError('backend did not become ready within 60s')
    return proc, origin


def stop_backend(proc):
    if proc is None or proc.poll() is not None:
        return
    proc.terminate()
    try:
        proc.wait(timeout=12)
    except subprocess.TimeoutExpired:
        proc.kill()
        proc.wait(timeout=8)


def check_no_secret_in_files(root_dir):
    for p in Path(root_dir).rglob('*'):
        if not p.is_file():
            continue
        low = p.name.lower()
        assert not low.endswith('.sqlite3'), 'unexpected sqlite DB bundled: %s' % p
        assert low != 'config.json', 'unexpected config.json bundled: %s' % p


def main():
    if len(sys.argv) < 2:
        raise SystemExit('Usage: python smoke_local_backend.py <path-to-focuspet-server-binary>')
    bin_path = Path(sys.argv[1]).resolve()
    assert bin_path.is_file(), 'binary not found: %s' % bin_path

    bundle_dir = bin_path.parent
    internal_dir = bundle_dir / '_internal' if (bundle_dir / '_internal').is_dir() else bundle_dir
    pub_dir = internal_dir / 'public'
    assert pub_dir.is_dir(), 'bundled public dir missing at %s' % pub_dir
    assert (pub_dir / 'index.html').is_file(), 'bundled public/index.html missing'
    assert (pub_dir / 'buddy' / '0_idle_0.png').is_file(), 'bundled public/buddy frames missing'
    assert (pub_dir / 'models').is_dir(), 'bundled public/models dir missing'
    assert not (internal_dir / 'config.json').exists(), 'internal config.json must not exist'
    check_no_secret_in_files(bundle_dir)

    sandbox = Path(tempfile.mkdtemp(prefix='fp_local_smoke_'))
    calls_log = sandbox / 'process_calls.log'
    make_stub_bin(sandbox / 'stubbin', calls_log)
    port_file = sandbox / 'local.port'
    log_path = sandbox / 'backend.log'
    proc = None
    ok = False
    try:
        with open(log_path, 'ab') as log_fh:
            proc, origin = spawn_backend(bin_path, sandbox, port_file, log_fh)
            anonymous = Client(origin)
            st, body, raw = anonymous.req('GET', '/')
            assert st == 200 and 'app.js?v=136' in raw.decode('utf-8', 'replace'), 'unexpected index.html from frozen PUB'

            st, cfg, _ = anonymous.req('GET', '/api/config')
            assert st == 200 and cfg.get('localBundle') is True, cfg

            st, _, _ = anonymous.req('POST', '/api/local-ai/config', {'apiKey': 'sk-TEST_FAKE_UNAUTH'})
            assert st == 401, 'unauth local-ai save must be 401, got %s' % st

            demo = Client(origin)
            st, r, _ = demo.req('POST', '/api/demo', {})
            assert st == 200 and r.get('ok') is True, r
            st, dm, _ = demo.req('GET', '/api/manager/me')
            assert st == 200 and dm.get('isManager') is False and dm.get('isSuperManager') is False, dm

            user_a = Client(origin)
            st, r, _ = user_a.req('POST', '/api/register', {'name': '本机主人', 'password': 'Passw0rd123'})
            assert st == 200 and r.get('ok') is True, r
            st, me_a, _ = user_a.req('GET', '/api/me')
            assert st == 200 and me_a.get('role') == 'user' and me_a.get('isSuperManager') is True, me_a

            user_b = Client(origin)
            st, r, _ = user_b.req('POST', '/api/register', {'name': '第二位用户', 'password': 'Passw0rd456'})
            assert st == 200, r
            st, me_b, _ = user_b.req('GET', '/api/manager/me')
            assert st == 200 and me_b.get('isManager') is False and me_b.get('isSuperManager') is False, me_b

            st, team, _ = user_a.req('GET', '/api/manager/team')
            assert st == 200, team

            st, poems, _ = user_a.req('GET', '/api/hub/daily/poems')
            assert st == 200 and poems.get('ok') is True and poems.get('total', 0) >= 100, (st, str(poems)[:200])

            st, ai0, _ = user_a.req('GET', '/api/pet-chat')
            assert st == 200 and ai0.get('configured') is False and ai0.get('hasKey') is False and ai0.get('localBundle') is True, ai0
            st, chat0, _ = user_a.req('POST', '/api/pet-chat', {'message': '你好', 'petName': '雪球'})
            assert st == 200 and chat0.get('ok') is False and chat0.get('configured') is False, chat0
            assert 'AI 对话设置' in chat0.get('error', ''), chat0

            fake_key = 'sk-TEST_FAKE_LOCAL_SMOKE_0123456789'
            st, saved, _ = user_a.req('POST', '/api/local-ai/config', {
                'provider': 'deepseek', 'baseUrl': 'https://api.deepseek.com/v1',
                'model': 'deepseek-chat', 'apiKey': fake_key,
            })
            assert st == 200 and saved.get('configured') is True and saved.get('hasKey') is True, saved
            assert fake_key not in json.dumps(saved, ensure_ascii=False) and 'apiKey' not in saved, saved

            st, bad_base, _ = user_a.req('POST', '/api/local-ai/config', {'baseUrl': 'ftp://invalid-host'})
            assert st == 400, (st, bad_base)

            ai_file = Path(os.path.join(sandbox, 'ai', 'local-ai.json'))
            assert ai_file.is_file(), 'local-ai.json not written'
            assert fake_key in ai_file.read_text(encoding='utf-8'), 'saved key missing from local-ai.json'
            if os.name == 'posix':
                assert stat.S_IMODE(ai_file.stat().st_mode) == 0o600, 'local-ai.json must be 0600'
                tok_path = sandbox / 'cache' / 'pet-chat-token'
                assert tok_path.is_file(), 'pet-chat-token missing in expected cache dir'
                assert stat.S_IMODE(tok_path.stat().st_mode) == 0o600, 'pet-chat-token must be 0600'

            st, cp_state, _ = user_a.req('GET', '/api/cloud-pet/state')
            assert st == 200 and cp_state.get('ok') is True, cp_state
            st_obj = cp_state['state']
            ft = st_obj['frameToken']
            assert re.fullmatch(r'(?:[0-9a-f]{16}|buddy)', ft or ''), ft
            files = st_obj.get('frameFiles') or []
            assert files, 'frameFiles empty'
            st, _, png = user_a.req('GET', '/api/cloud-pet/frame/%s/%s' % (ft, files[0]))
            assert st == 200 and png[:8] == b'\x89PNG\r\n\x1a\n', 'frame fetch failed'

            for api_path in ('/api/hub/desktop-pet', '/api/desktop-pet'):
                for act in ('start', 'stop', 'status'):
                    st, r, _ = user_a.req('POST', api_path, {'action': act})
                    assert st == 200 and isinstance(r, dict) and r.get('cloudManaged') is True, (api_path, act, st, r)

            stop_backend(proc)
            proc = None
            proc, origin = spawn_backend(bin_path, sandbox, port_file, log_fh)
            user_a2 = Client(origin)
            st, lg, _ = user_a2.req('POST', '/api/login', {'name': '本机主人', 'password': 'Passw0rd123', 'remember': True})
            assert st == 200 and lg.get('ok') is True, lg
            st, me_a2, _ = user_a2.req('GET', '/api/me')
            assert st == 200 and me_a2.get('isSuperManager') is True, me_a2
            st, ai1, _ = user_a2.req('GET', '/api/pet-chat')
            assert st == 200 and ai1.get('configured') is True and ai1.get('hasKey') is True, ai1

            st, cleared, _ = user_a2.req('POST', '/api/local-ai/config', {'clearKey': True})
            assert st == 200 and cleared.get('hasKey') is False and cleared.get('configured') is False, cleared
            assert fake_key not in ai_file.read_text(encoding='utf-8'), 'cleared key still on disk'
        stop_backend(proc)
        proc = None
        assert not calls_log.exists() or not calls_log.read_text(encoding='utf-8').strip(), (
            'pkill/pgrep stubs were invoked! See %s' % calls_log
        )
        ok = True
        print('SMOKE_LOCAL_BACKEND_OK origin_checked=random_port super_first_user=ok ai_persist_clear=ok cloud_pet_frames=ok pkill_calls=0')
    finally:
        stop_backend(proc)
        if ok:
            shutil.rmtree(sandbox, ignore_errors=True)
        else:
            print('Smoke sandbox kept for debugging: %s' % sandbox, flush=True)


if __name__ == '__main__':
    main()
