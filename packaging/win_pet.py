"""FocusPet Windows desktop companion cat (pure stdlib tkinter).

Two modes:
- Standalone: launched directly. Logs in with username/password against a
  configurable cloud origin, caches only the fp_session token locally, and
  polls /api/cloud-pet/state every 3 seconds.
- Managed: launched by the Electron shell with FOCUSPET_STATE_FILE and
  FOCUSPET_SERVER_ORIGIN set. Reads the local state file maintained by the
  Electron main process and reuses the sibling pet-session-cookie file.

The pet only ever touches its own window/process. It never starts or kills
other processes by name and never writes to shared server state files.
"""

from __future__ import annotations

import http.cookies
import json
import os
import queue
import random
import re
import sys
import threading
import time
import urllib.error
import urllib.request
import webbrowser
from pathlib import Path

APP_DIR_NAME = "FocusPet"
COOKIE_NAME = "fp_session"
SESSION_COOKIE_FILE = "pet-session-cookie"
STANDALONE_COOKIE_FILE = "session-cookie"
CONFIG_FILE = "pet-config.json"
STATE_FILE_NAME = "desktop-pet-live.json"

TRANSPARENT_KEY = "#ff00ff"
COLOR_BG = "#eef6ff"
COLOR_CARD = "#ffffff"
COLOR_BLUE = "#3f7fd9"
COLOR_NAVY = "#1f2b5c"
COLOR_MUTED = "#5b6b8c"
COLOR_BORDER = "#dbe9fb"

POSE_INTERVALS_MS = {
    "idle": 420,
    "walk": 170,
    "sleep": 700,
    "dance": 160,
    "touch": 180,
}
POSE_COUNTS = {"idle": 3, "walk": 4, "sleep": 2, "dance": 4, "touch": 4}
BREED_FALLBACK_NAMES = {
    0: "雪球", 1: "小橘", 2: "团子", 3: "魔法猫",
    4: "布丁", 5: "金豆", 6: "奶盖", 12: "星灵",
}
SCALE = 3

TOKEN_DIR_RE = re.compile(r"(?:[0-9a-f]{16}|buddy)")
FRAME_NAME_RE = re.compile(r"([0-9]{1,2})_(idle|walk|sleep|dance|touch)_([0-9])\.png")
PNG_MAGIC = b"\x89PNG\r\n\x1a\n"


class ApiError(Exception):
    def __init__(self, message, status=0):
        super().__init__(message)
        self.status = status


def normalize_origin(raw):
    s = str(raw or "").strip()
    s = re.sub(r"/+$", "", s)
    if not re.match(r"^https?://[^\s/]+(?::\d+)?(?:/.*)?$", s):
        raise ValueError("服务器地址需以 https:// 或 http:// 开头")
    return s


def default_base_dir(env=None):
    env = env if env is not None else os.environ
    override = str(env.get("FOCUSPET_WIN_PET_HOME") or "").strip()
    if override:
        return Path(override).expanduser()
    if sys.platform == "win32":
        appdata = str(env.get("APPDATA") or "").strip()
        if appdata:
            return Path(appdata) / APP_DIR_NAME
    return Path.home() / f".{APP_DIR_NAME.lower()}-pet"


def atomic_write_bytes(path, data, mode=None):
    path = Path(path)
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.parent / f".{path.name}.tmp.{os.getpid()}.{threading.get_ident()}"
    try:
        with open(tmp, "wb") as f:
            f.write(data)
            f.flush()
            os.fsync(f.fileno())
        if mode is not None and sys.platform != "win32":
            os.chmod(tmp, mode)
        os.replace(tmp, path)
        if mode is not None:
            try:
                os.chmod(path, mode)
            except OSError:
                pass
    finally:
        if tmp.exists():
            try:
                tmp.unlink()
            except OSError:
                pass


def atomic_write_json(path, obj, mode=None):
    raw = json.dumps(obj, ensure_ascii=False, separators=(",", ":")).encode("utf-8")
    atomic_write_bytes(path, raw, mode=mode)


def read_json_file(path, default=None):
    try:
        return json.loads(Path(path).read_text(encoding="utf-8"))
    except Exception:
        return default


def cookie_header_from_token(raw):
    v = str(raw or "").strip()
    if not v:
        return ""
    return v if "fp_session=" in v else f"{COOKIE_NAME}={v}"


def extract_session_token(set_cookie_values):
    if not set_cookie_values:
        return None
    if isinstance(set_cookie_values, str):
        set_cookie_values = [set_cookie_values]
    for raw in set_cookie_values:
        jar = http.cookies.SimpleCookie()
        try:
            jar.load(raw)
        except http.cookies.CookieError:
            continue
        morsel = jar.get(COOKIE_NAME)
        if morsel is not None and morsel.value:
            return morsel.value
    return None


def safe_frame_name(fname):
    s = str(fname or "")
    if not FRAME_NAME_RE.fullmatch(s):
        raise ValueError("帧文件名不合法")
    m = FRAME_NAME_RE.fullmatch(s)
    pt = int(s.split("_", 1)[0])
    pose = m.group(2)
    idx = int(m.group(3))
    if idx >= POSE_COUNTS[pose]:
        raise ValueError("帧序号超出范围")
    return s if pt >= 0 else s


def safe_token_dir(token):
    t = str(token or "")
    if not TOKEN_DIR_RE.fullmatch(t):
        raise ValueError("外观目录标识不合法")
    return t


def format_focus_bubble(state):
    focus = state.get("focus") if isinstance(state, dict) else None
    if not isinstance(focus, dict) or not focus.get("active"):
        return ""
    el = int(max(0.0, float(focus.get("elapsed") or 0)))
    mm, ss = divmod(el, 60)
    hh, mm = divmod(mm, 60)
    clock = f"{hh:02d}:{mm:02d}:{ss:02d}" if hh else f"{mm:02d}:{ss:02d}"
    subj = str(focus.get("subject") or "").strip()
    label = "专注中" if focus.get("running", True) else "专注暂停"
    return f"{subj} · {label} {clock}" if subj else f"{label} {clock}"


class CloudPetClient:
    def __init__(self, origin, opener=None, timeout=12):
        self.origin = normalize_origin(origin)
        self.opener = opener or urllib.request.build_opener()
        self.timeout = timeout

    def _request(self, method, path, body=None, cookie="", timeout=None):
        data = None
        headers = {"Accept": "application/json"}
        if body is not None:
            data = json.dumps(body, ensure_ascii=False).encode("utf-8")
            headers["Content-Type"] = "application/json"
        ck = cookie_header_from_token(cookie)
        if ck:
            headers["Cookie"] = ck
        req = urllib.request.Request(self.origin + path, data=data, headers=headers, method=method)
        try:
            with self.opener.open(req, timeout=timeout or self.timeout) as resp:
                raw = resp.read()
                return resp.status, resp.headers, raw
        except urllib.error.HTTPError as e:
            raw = e.read()
            msg = ""
            try:
                obj = json.loads(raw.decode("utf-8", "replace"))
                if isinstance(obj, dict):
                    msg = str(obj.get("error") or "").strip()
            except Exception:
                pass
            raise ApiError(msg or f"请求失败（HTTP {e.code}）", status=e.code)
        except urllib.error.URLError as e:
            raise ApiError(f"无法连接服务器：{getattr(e, 'reason', e)}")
        except TimeoutError:
            raise ApiError("连接服务器超时")

    def login(self, name, password):
        st, headers, raw = self._request("POST", "/api/login", {
            "name": str(name or "").strip(),
            "password": str(password or ""),
            "remember": True,
        })
        obj = json.loads(raw.decode("utf-8", "replace") or "{}")
        if st != 200 or not obj.get("ok"):
            raise ApiError(str(obj.get("error") or "登录未成功"), status=st)
        get_all = getattr(headers, "get_all", None)
        sc = get_all("Set-Cookie") if callable(get_all) else headers.get("Set-Cookie")
        token = extract_session_token(sc)
        if not token:
            raise ApiError("服务器未返回登录凭证")
        return token

    def get_state(self, token):
        st, _, raw = self._request("GET", "/api/cloud-pet/state", cookie=token)
        obj = json.loads(raw.decode("utf-8", "replace") or "{}")
        state = obj.get("state") if isinstance(obj, dict) else None
        if st != 200 or not isinstance(state, dict):
            raise ApiError(str(obj.get("error") or "获取桌面状态失败"), status=st)
        return state

    def switch_pet(self, token, pet_id="", breed_type=None):
        body = {}
        if pet_id:
            body["petId"] = str(pet_id)
        elif breed_type is not None:
            body["breedType"] = int(breed_type)
        else:
            raise ApiError("缺少伙伴标识", status=400)
        st, _, raw = self._request("POST", "/api/cloud-pet/switch", body, cookie=token)
        obj = json.loads(raw.decode("utf-8", "replace") or "{}")
        if st != 200 or not obj.get("ok"):
            raise ApiError(str(obj.get("error") or "切换伙伴失败"), status=st)
        return obj.get("state") if isinstance(obj.get("state"), dict) else None

    def chat(self, token, message, pet_name, history):
        st, _, raw = self._request("POST", "/api/pet-chat", {
            "message": str(message or "")[:2000],
            "petName": str(pet_name or "")[:16],
            "history": list(history or [])[-10:],
        }, cookie=token, timeout=45)
        obj = json.loads(raw.decode("utf-8", "replace") or "{}")
        if st == 200 and obj.get("ok") and str(obj.get("reply") or "").strip():
            return str(obj["reply"]).strip()
        err = str(obj.get("error") or "").strip()
        if err == "尚未配置大模型 API Key" or obj.get("configured") is False:
            return "云端还没配置 AI 对话密钥，我先把这句话记下，稍后再聊也可以"
        return err or "暂时没收到回复，请稍后再试"

    def fetch_frame(self, token, filename, auth_token):
        t = safe_token_dir(token)
        fn = safe_frame_name(filename)
        _, _, raw = self._request("GET", f"/api/cloud-pet/frame/{t}/{fn}", cookie=auth_token, timeout=15)
        if not raw.startswith(PNG_MAGIC) or len(raw) > 2 * 1024 * 1024:
            raise ApiError("帧图片格式无效")
        return raw


def sync_state_frames(client, state, frames_root, token, auth_token):
    """Download missing frames into frames_root/<frameToken>/ and return state with local frameDir."""
    ft = safe_token_dir(state.get("frameToken") or "")
    files = state.get("frameFiles") or []
    if not isinstance(files, list) or not files:
        raise ApiError("服务器未返回帧列表")
    local_dir = Path(frames_root) / ft
    local_dir.mkdir(parents=True, exist_ok=True)
    root_resolved = Path(frames_root).resolve()
    local_resolved = local_dir.resolve()
    if local_resolved.parent != root_resolved:
        raise ApiError("帧缓存目录异常")
    for fname in files:
        fn = safe_frame_name(fname)
        dest = local_dir / fn
        if dest.exists() and dest.stat().st_size > 0:
            continue
        png = client.fetch_frame(ft, fn, auth_token)
        atomic_write_bytes(dest, png)
    out = dict(state)
    out["frameDir"] = str(local_resolved)
    return out


def load_local_state_file(path):
    obj = read_json_file(path, None)
    if isinstance(obj, dict) and isinstance(obj.get("pet"), dict) and obj.get("frameDir"):
        return obj
    return None


def read_token_file(path):
    try:
        return Path(path).read_text(encoding="utf-8").strip()
    except Exception:
        return ""


def run_login_dialog(initial_origin, base_dir, client_factory=CloudPetClient, parent=None):
    import tkinter as tk

    result = {}
    own_root = parent is None
    root = tk.Tk() if own_root else tk.Toplevel(parent)
    if parent is not None:
        root.transient(parent)
        root.grab_set()
    root.title("星屿伴读桌面猫登录")
    root.configure(bg=COLOR_BG)
    root.resizable(False, False)

    tk.Label(root, text="登录星屿伴读桌面猫", bg=COLOR_BG, fg=COLOR_NAVY,
             font=("Microsoft YaHei UI", 14, "bold")).pack(pady=(18, 6))
    tk.Label(root, text="登录后将在桌面显示你的伙伴，密码不会被保存",
             bg=COLOR_BG, fg=COLOR_MUTED, font=("Microsoft YaHei UI", 9)).pack(pady=(0, 12))

    form = tk.Frame(root, bg=COLOR_CARD, highlightbackground=COLOR_BORDER, highlightthickness=1)
    form.pack(padx=24, fill="x")

    def add_row(label_text, value="", secret=False):
        row = tk.Frame(form, bg=COLOR_CARD)
        row.pack(fill="x", padx=14, pady=5)
        tk.Label(row, text=label_text, width=8, anchor="w", bg=COLOR_CARD, fg=COLOR_NAVY,
                 font=("Microsoft YaHei UI", 9)).pack(side="left")
        ent = tk.Entry(row, show="*" if secret else "", bg="#ffffff", fg=COLOR_NAVY,
                       insertbackground=COLOR_NAVY, relief="solid", bd=1,
                       highlightthickness=1, highlightcolor=COLOR_BLUE, highlightbackground=COLOR_BORDER,
                       font=("Microsoft YaHei UI", 10))
        if value:
            ent.insert(0, value)
        ent.pack(side="left", fill="x", expand=True)
        return ent

    ent_origin = add_row("服务器", initial_origin)
    ent_name = add_row("用户名")
    ent_pw = add_row("密码", secret=True)

    status_var = tk.StringVar(value="")
    tk.Label(root, textvariable=status_var, bg=COLOR_BG, fg=COLOR_MUTED,
             wraplength=330, font=("Microsoft YaHei UI", 9)).pack(pady=(8, 0))

    busy = {"flag": False}

    def do_login(event=None):
        if busy["flag"]:
            return
        try:
            origin = normalize_origin(ent_origin.get())
        except ValueError as e:
            status_var.set(str(e))
            return
        name = ent_name.get().strip()
        pw = ent_pw.get()
        if not name or not pw:
            status_var.set("请填写用户名和密码")
            return
        busy["flag"] = True
        status_var.set("正在登录…")

        def work():
            try:
                client = client_factory(origin)
                token = client.login(name, pw)
                root.after(0, lambda: finish_ok(origin, token))
            except Exception as e:
                msg = str(e) or "登录失败"
                root.after(0, lambda m=msg: finish_fail(m))

        threading.Thread(target=work, daemon=True).start()

    def finish_ok(origin, token):
        cfg_path = Path(base_dir) / CONFIG_FILE
        cfg = read_json_file(cfg_path, {}) or {}
        cfg["serverOrigin"] = origin
        atomic_write_json(cfg_path, cfg, mode=0o600)
        atomic_write_bytes(Path(base_dir) / STANDALONE_COOKIE_FILE,
                           f"{COOKIE_NAME}={token}".encode("utf-8"), mode=0o600)
        result["origin"] = origin
        result["token"] = token
        root.destroy()

    def finish_fail(msg):
        busy["flag"] = False
        status_var.set(msg)

    def on_close():
        root.destroy()

    btns = tk.Frame(root, bg=COLOR_BG)
    btns.pack(pady=(4, 14))
    tk.Button(btns, text="登录并启动", command=do_login, bg=COLOR_BLUE, fg="#ffffff",
              activebackground=COLOR_BLUE, activeforeground="#ffffff", relief="flat",
              padx=18, pady=5, font=("Microsoft YaHei UI", 10, "bold")).pack(side="left", padx=6)
    tk.Button(btns, text="取消", command=on_close, bg=COLOR_CARD, fg=COLOR_NAVY,
              relief="solid", bd=1, padx=14, pady=4,
              font=("Microsoft YaHei UI", 10)).pack(side="left", padx=6)

    root.bind("<Return>", do_login)
    root.protocol("WM_DELETE_WINDOW", on_close)
    root.update_idletasks()
    sw, sh = root.winfo_screenwidth(), root.winfo_screenheight()
    w, h = 380, root.winfo_reqheight()
    root.geometry(f"{w}x{h}+{(sw - w)//2}+{(sh - h)//2}")
    ent_name.focus_set()
    if own_root:
        root.mainloop()
    else:
        parent.wait_window(root)
    return result


class DesktopCatWindow:
    def __init__(self, root, state_provider, token_provider, origin_provider, on_logout=None):
        import tkinter as tk

        self.tk = tk
        self.root = root
        self.state_provider = state_provider
        self.token_provider = token_provider
        self.origin_provider = origin_provider
        self.on_logout = on_logout

        self.state = {}
        self.pose = "idle"
        self.frame_idx = 0
        self.transient_pose = None
        self.transient_until = 0.0
        self.ambient_pose = None
        self.ambient_until = 0.0
        self.next_ambient = time.time() + random.uniform(18, 35)
        self.photos = {}
        self.last_frame_dir = None
        self.drag_offset = None
        self.drag_moved = False
        self.press_time = 0.0
        self.chat_win = None
        self.chat_log = None
        self.chat_entry = None
        self.chat_history = []
        self.bubble_text = ""
        self.bubble_until = 0.0

        self.bg = COLOR_BG
        root.overrideredirect(True)
        try:
            root.attributes("-topmost", True)
        except Exception:
            pass
        if sys.platform == "win32":
            try:
                root.wm_attributes("-transparentcolor", TRANSPARENT_KEY)
                self.bg = TRANSPARENT_KEY
            except Exception:
                self.bg = COLOR_BG

        self.label = tk.Label(root, bd=0, highlightthickness=0, bg=self.bg, cursor="hand2")
        self.label.pack()

        self.bubble_win = tk.Toplevel(root)
        self.bubble_win.overrideredirect(True)
        try:
            self.bubble_win.attributes("-topmost", True)
        except Exception:
            pass
        self.bubble_win.withdraw()
        self.bubble_label = tk.Label(self.bubble_win, text="", bg=COLOR_CARD, fg=COLOR_NAVY,
                                     highlightbackground=COLOR_BLUE, highlightthickness=1,
                                     font=("Microsoft YaHei UI", 9), padx=8, pady=3)
        self.bubble_label.pack()

        size = 48 * SCALE
        cfg = read_json_file(Path(state_provider.config_dir) / CONFIG_FILE, {}) or {}
        px, py = cfg.get("posX"), cfg.get("posY")
        sw, sh = root.winfo_screenwidth(), root.winfo_screenheight()
        x = px if isinstance(px, int) and 0 <= px < sw - 40 else sw - size - 60
        y = py if isinstance(py, int) and 0 <= py < sh - 40 else sh - size - 110
        self.size = size
        root.geometry(f"{size}x{size}+{x}+{y}")

        self.label.bind("<ButtonPress-1>", self._on_press)
        self.label.bind("<B1-Motion>", self._on_motion)
        self.label.bind("<ButtonRelease-1>", self._on_release)
        self.label.bind("<Button-3>", self._on_right_click)
        self.label.bind("<Double-Button-1>", self._on_double_click)
        root.protocol("WM_DELETE_WINDOW", self.close)

        self.apply_state(state_provider.current_state() or {})
        self._tick()

    def set_transient(self, pose, seconds):
        self.transient_pose = pose
        self.transient_until = time.time() + seconds

    def say(self, text, seconds=4):
        self.bubble_text = str(text or "")[:40]
        self.bubble_until = time.time() + seconds

    def apply_state(self, st):
        if not isinstance(st, dict):
            return
        self.state = st
        fdir = str(st.get("frameDir") or "")
        if fdir and fdir != self.last_frame_dir:
            self.last_frame_dir = fdir
            self._load_photos(fdir)

    def _load_photos(self, fdir):
        self.photos = {}
        p = Path(fdir)
        for pose in POSE_COUNTS:
            imgs = []
            for i in range(POSE_COUNTS[pose]):
                candidates = []
                pt = self.state.get("pet", {}).get("type")
                if isinstance(pt, int) and not isinstance(pt, bool):
                    candidates.append(p / f"{pt}_{pose}_{i}.png")
                files = self.state.get("frameFiles") or []
                for fn in files:
                    m = FRAME_NAME_RE.fullmatch(str(fn))
                    if m and m.group(2) == pose and int(m.group(3)) == i:
                        candidates.append(p / str(fn))
                        break
                loaded = None
                for fp in candidates:
                    try:
                        if fp.is_file():
                            loaded = self.tk.PhotoImage(file=str(fp))
                            if SCALE > 1:
                                loaded = loaded.zoom(SCALE)
                            break
                    except Exception:
                        loaded = None
                if loaded is not None:
                    imgs.append(loaded)
            if imgs:
                self.photos[pose] = imgs

    def current_pose(self, now):
        if self.transient_pose and now < self.transient_until:
            return self.transient_pose
        self.transient_pose = None
        if self.ambient_pose and now < self.ambient_until:
            return self.ambient_pose
        self.ambient_pose = None
        if now >= self.next_ambient:
            self.next_ambient = now + random.uniform(22, 40)
            self.ambient_pose = random.choice(["walk", "sleep", "dance"])
            self.ambient_until = now + (5.0 if self.ambient_pose == "sleep" else 2.5)
            return self.ambient_pose
        return "idle"

    def _tick(self):
        now = time.time()
        st = self.state_provider.current_state()
        if st and st is not self.state:
            self.apply_state(st)

        pose = self.current_pose(now)
        if pose != self.pose:
            self.pose = pose
            self.frame_idx = 0
        imgs = self.photos.get(pose) or self.photos.get("idle") or []
        if imgs:
            self.label.configure(image=imgs[self.frame_idx % len(imgs)], bg=self.bg)
            self.label.image = imgs[self.frame_idx % len(imgs)]
            self.frame_idx = (self.frame_idx + 1) % len(imgs)
            self.root.geometry(f"{self.size}x{self.size}")
        else:
            self.label.configure(text="伙伴", fg=COLOR_NAVY, font=("Microsoft YaHei UI", 14))

        bubble = self.bubble_text if now < self.bubble_until and self.bubble_text else format_focus_bubble(st or {})
        self._update_bubble(bubble)
        self.root.after(POSE_INTERVALS_MS.get(pose, 300), self._tick)

    def _update_bubble(self, text):
        if not text:
            self.bubble_win.withdraw()
            return
        self.bubble_label.configure(text=text)
        self.bubble_win.update_idletasks()
        w = self.bubble_win.winfo_reqwidth()
        x = self.root.winfo_x() + (self.size - w) // 2
        y = max(4, self.root.winfo_y() - self.bubble_win.winfo_reqheight() - 8)
        self.bubble_win.geometry(f"+{max(0, x)}+{y}")
        self.bubble_win.deiconify()

    def _on_press(self, event):
        self.drag_offset = (event.x_root - self.root.winfo_x(), event.y_root - self.root.winfo_y())
        self.drag_moved = False
        self.press_time = time.time()

    def _on_motion(self, event):
        if not self.drag_offset:
            return
        nx = event.x_root - self.drag_offset[0]
        ny = event.y_root - self.drag_offset[1]
        ox, oy = self.root.winfo_x(), self.root.winfo_y()
        if abs(nx - ox) + abs(ny - oy) > 3:
            self.drag_moved = True
        self.root.geometry(f"{self.size}x{self.size}+{nx}+{ny}")

    def _save_pos(self):
        try:
            cfg_path = Path(self.state_provider.config_dir) / CONFIG_FILE
            cfg = read_json_file(cfg_path, {}) or {}
            cfg["posX"] = int(self.root.winfo_x())
            cfg["posY"] = int(self.root.winfo_y())
            atomic_write_json(cfg_path, cfg, mode=0o600)
        except Exception:
            pass

    def _on_release(self, _event):
        self._save_pos()
        self.drag_offset = None
        if not self.drag_moved:
            self.set_transient("touch", 2.0)
            name = (self.state.get("pet") or {}).get("name") or "伙伴"
            self.say(f"{name} 在陪着你学习", seconds=3)

    def _on_double_click(self, _event):
        self.set_transient("dance", 2.4)
        self.say("精神满满，继续加油", seconds=2.5)

    def _on_right_click(self, event):
        menu = self.tk.Menu(self.root, tearoff=0, bg=COLOR_CARD, fg=COLOR_NAVY,
                            activebackground=COLOR_BG, activeforeground=COLOR_BLUE)
        switch_menu = self.tk.Menu(menu, tearoff=0, bg=COLOR_CARD, fg=COLOR_NAVY,
                                   activebackground=COLOR_BG, activeforeground=COLOR_BLUE)
        pets = self.state.get("pets") or []
        cur_id = (self.state.get("pet") or {}).get("id")
        for p in pets[:20]:
            if not isinstance(p, dict):
                continue
            pid = str(p.get("id") or "")
            label = str(p.get("name") or "伙伴")
            if pid and pid == cur_id:
                label = "✓ " + label
            if pid:
                switch_menu.add_command(label=label, command=lambda i=pid: self.request_switch(pet_id=i))
        if not pets:
            for bt, bname in BREED_FALLBACK_NAMES.items():
                switch_menu.add_command(label=bname, command=lambda t=bt: self.request_switch(breed_type=t))
        menu.add_cascade(label="切换伙伴", menu=switch_menu)
        menu.add_command(label="和伙伴聊天", command=self.open_chat)
        menu.add_command(label="打开主界面", command=self.open_web)
        if self.on_logout is not None:
            menu.add_command(label="切换账号 / 服务器", command=self._handle_logout)
        menu.add_separator()
        menu.add_command(label="退出桌面猫", command=self.close)
        try:
            menu.tk_popup(event.x_root, event.y_root)
        finally:
            menu.grab_release()

    def _handle_logout(self):
        if self.on_logout:
            self.on_logout()

    def request_switch(self, pet_id="", breed_type=None):
        origin = self.origin_provider()
        token = self.token_provider()
        if not origin or not token:
            self.say("请先登录后再切换伙伴", seconds=3)
            return

        def work():
            try:
                client = CloudPetClient(origin)
                client.switch_pet(token, pet_id=pet_id, breed_type=breed_type)
                self.root.after(0, lambda: self.set_transient("dance", 2.4))
            except Exception as e:
                msg = str(e)[:30] or "切换失败"
                self.root.after(0, lambda m=msg: self.say(m, seconds=3.5))

        threading.Thread(target=work, daemon=True).start()

    def open_web(self):
        origin = self.origin_provider()
        if not origin:
            self.say("服务器地址未设置", seconds=3)
            return
        webbrowser.open(origin + "/index.html")

    def open_chat(self):
        if self.chat_win is not None and self.chat_win.winfo_exists():
            self.chat_win.lift()
            self.chat_win.focus_force()
            return
        win = self.tk.Toplevel(self.root)
        self.chat_win = win
        name = (self.state.get("pet") or {}).get("name") or "伙伴"
        win.title(f"和{name}聊天")
        win.configure(bg=COLOR_BG)
        win.geometry("360x420")
        try:
            win.attributes("-topmost", True)
        except Exception:
            pass

        log = self.tk.Text(win, wrap="word", state="disabled", bg=COLOR_CARD, fg=COLOR_NAVY,
                           relief="solid", bd=1, highlightthickness=1, highlightbackground=COLOR_BORDER,
                           font=("Microsoft YaHei UI", 10), padx=8, pady=6)
        log.pack(fill="both", expand=True, padx=10, pady=(10, 6))
        self.chat_log = log

        bottom = self.tk.Frame(win, bg=COLOR_BG)
        bottom.pack(fill="x", padx=10, pady=(0, 10))
        ent = self.tk.Entry(bottom, bg=COLOR_CARD, fg=COLOR_NAVY, insertbackground=COLOR_NAVY,
                            relief="solid", bd=1, font=("Microsoft YaHei UI", 10))
        ent.pack(side="left", fill="x", expand=True, ipady=4)
        self.chat_entry = ent

        def send(_e=None):
            text = ent.get().strip()
            if not text:
                return
            origin = self.origin_provider()
            token = self.token_provider()
            if not origin or not token:
                self._append_chat("系统", "请先登录后再聊天")
                return
            ent.delete(0, "end")
            pet_name = (self.state.get("pet") or {}).get("name") or "雪球"
            self._append_chat("我", text)
            self.chat_history.append({"role": "user", "content": text[:800]})
            self.set_transient("touch", 1.6)
            hist = list(self.chat_history[:-1])

            def work():
                try:
                    reply = CloudPetClient(origin, timeout=45).chat(token, text, pet_name, hist)
                except Exception as e:
                    reply = str(e)[:120] or "暂时没连上服务，稍后再聊"
                self.root.after(0, lambda r=reply: self._on_chat_reply(r))

            threading.Thread(target=work, daemon=True).start()

        def on_close():
            self.chat_win = None
            win.destroy()

        btn = self.tk.Button(bottom, text="发送", command=send, bg=COLOR_BLUE, fg="#ffffff",
                             activebackground=COLOR_BLUE, activeforeground="#ffffff",
                             relief="flat", padx=12, font=("Microsoft YaHei UI", 10, "bold"))
        btn.pack(side="left", padx=(6, 0))
        ent.bind("<Return>", send)
        win.protocol("WM_DELETE_WINDOW", on_close)
        ent.focus_set()
        self._append_chat(name, "我在，想聊什么都可以")

    def _on_chat_reply(self, reply):
        name = (self.state.get("pet") or {}).get("name") or "伙伴"
        self.chat_history.append({"role": "assistant", "content": reply[:800]})
        self._append_chat(name, reply)
        first_line = reply.splitlines()[0] if reply else ""
        self.say(first_line[:22], seconds=5)

    def _append_chat(self, who, text):
        if self.chat_log is None:
            return
        try:
            self.chat_log.configure(state="normal")
            self.chat_log.insert("end", f"{who}：{text}\n\n")
            self.chat_log.see("end")
            self.chat_log.configure(state="disabled")
        except Exception:
            pass

    def close(self):
        self._save_pos()
        try:
            self.bubble_win.destroy()
        except Exception:
            pass
        self.root.destroy()


class ManagedStateProvider:
    """Reads the local state file maintained by the Electron shell."""

    def __init__(self, state_file, config_dir):
        self.state_file = Path(state_file)
        self.config_dir = Path(config_dir)
        self._state = None
        self._mtime = None
        self.refresh(force=True)

    def refresh(self, force=False):
        try:
            mt = self.state_file.stat().st_mtime_ns
        except OSError:
            if force:
                self._state = None
            return self._state
        if force or mt != self._mtime:
            st = load_local_state_file(self.state_file)
            if st is not None:
                self._state = st
                self._mtime = mt
        return self._state

    def current_state(self):
        return self.refresh()

    def token(self):
        return read_token_file(self.state_file.parent / SESSION_COOKIE_FILE)


class StandaloneStateProvider:
    def __init__(self, origin, token, config_dir):
        self.origin = origin
        self._token = token
        self.config_dir = Path(config_dir)
        self.frames_dir = self.config_dir / "frames"
        self.client = CloudPetClient(origin)
        self._state = None
        self._lock = threading.Lock()
        self._dirty = threading.Event()
        self._stop = threading.Event()
        self.need_relogin = False

    def token(self):
        return self._token

    def set_token(self, token):
        self._token = token
        self._dirty.set()

    def current_state(self):
        with self._lock:
            return self._state

    def _apply(self, st):
        with self._lock:
            self._state = st
        try:
            atomic_write_json(self.config_dir / STATE_FILE_NAME, st, mode=0o600)
        except Exception:
            pass

    def poll_once(self):
        token = self._token
        st = self.client.get_state(token)
        local_st = sync_state_frames(self.client, st, self.frames_dir, st.get("frameToken"), token)
        self._apply(local_st)
        self.need_relogin = False
        return local_st

    def refresh_now(self):
        self._dirty.set()

    def start_loop(self, on_relogin=None):
        def run():
            while not self._stop.is_set():
                try:
                    if self._dirty.is_set() or self._state is None:
                        self._dirty.clear()
                    self.poll_once()
                except ApiError as e:
                    if e.status in (401, 403):
                        self.need_relogin = True
                        if on_relogin is not None:
                            try:
                                on_relogin()
                            except Exception:
                                pass
                        self._stop.wait(10)
                        continue
                except Exception:
                    pass
                self._stop.wait(3)

        threading.Thread(target=run, daemon=True).start()

    def stop(self):
        self._stop.set()


def main():
    import tkinter as tk

    state_file = str(os.environ.get("FOCUSPET_STATE_FILE") or "").strip()
    base_dir = default_base_dir()
    root = tk.Tk()
    root.title("星屿伴读桌面猫")

    if state_file:
        state_path = Path(state_file)
        provider = ManagedStateProvider(state_path, state_path.parent)

        def get_origin():
            try:
                return normalize_origin(os.environ.get("FOCUSPET_SERVER_ORIGIN") or "")
            except ValueError:
                return ""

        win = DesktopCatWindow(root, provider, provider.token, get_origin, on_logout=None)
        root.mainloop()
        return

    base_dir.mkdir(parents=True, exist_ok=True)
    cfg_path = base_dir / CONFIG_FILE
    cfg = read_json_file(cfg_path, {}) or {}
    origin_raw = os.environ.get("FOCUSPET_SERVER_ORIGIN") or cfg.get("serverOrigin") or ""
    token_file = base_dir / STANDALONE_COOKIE_FILE
    token = read_token_file(token_file)
    origin = ""
    need_login = True
    if origin_raw:
        try:
            origin = normalize_origin(origin_raw)
        except ValueError:
            origin = ""
    if origin and token:
        try:
            CloudPetClient(origin, timeout=8).get_state(token)
            need_login = False
        except Exception:
            need_login = True

    if need_login or not origin:
        root.withdraw()
        res = run_login_dialog(origin_raw, base_dir, CloudPetClient, parent=root)
        if not res.get("token"):
            root.destroy()
            return
        origin = res["origin"]
        token = res["token"]

    prov_box = {"p": StandaloneStateProvider(origin, token, base_dir)}
    try:
        prov_box["p"].poll_once()
    except Exception:
        pass

    relogin_event = threading.Event()

    def request_relogin():
        relogin_event.set()

    prov_box["p"].start_loop(on_relogin=request_relogin)
    win = DesktopCatWindow(
        root, prov_box["p"],
        lambda: prov_box["p"].token(),
        lambda: prov_box["p"].origin,
        on_logout=request_relogin,
    )

    def poll_events():
        try:
            if not root.winfo_exists():
                return
        except Exception:
            return
        if relogin_event.is_set():
            relogin_event.clear()
            win.bubble_win.withdraw()
            root.withdraw()
            res = run_login_dialog(prov_box["p"].origin, base_dir, CloudPetClient, parent=root)
            if res.get("token"):
                prov_box["p"].stop()
                new_prov = StandaloneStateProvider(res["origin"], res["token"], base_dir)
                try:
                    new_prov.poll_once()
                except Exception:
                    pass
                new_prov.start_loop(on_relogin=request_relogin)
                prov_box["p"] = new_prov
                win.state_provider = new_prov
            root.deiconify()
        root.after(1000, poll_events)

    root.protocol("WM_DELETE_WINDOW", win.close)
    root.after(1000, poll_events)
    root.mainloop()


if __name__ == "__main__":
    main()
