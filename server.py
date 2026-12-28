#!/usr/bin/env python3
"""学宠伴读 V0.14 — Python 3.10+ standard library, SQLite."""
import shutil, os, json, sqlite3, secrets, hashlib, hmac, time, re, threading, mimetypes, argparse, urllib.parse, urllib.request, webbrowser, base64, io, zipfile, xml.etree.ElementTree as ET, ssl
from pathlib import Path
from http.server import ThreadingHTTPServer, BaseHTTPRequestHandler
from http.cookies import SimpleCookie
ROOT=Path(__file__).resolve().parent; PUB=ROOT/'public'
import sys as _sys
for _st in (getattr(_sys,'stdout',None),getattr(_sys,'stderr',None)):
 if _st is not None and hasattr(_st,'reconfigure'):
  try:_st.reconfigure(encoding='utf-8',errors='replace')
  except Exception:pass
if str(ROOT) not in _sys.path:_sys.path.insert(0,str(ROOT))
import user_store
mimetypes.add_type('model/gltf-binary','.glb')
UI_BG_PAGE_KEYS=('focus','room','farm','friends','rank','dex','shop','journal','stats','tasks','settings','profile','manage','visit')
WEATHER_CITY_NAMES=('北京','上海','杭州','成都','广州','深圳','武汉','西安','南京','苏州','无锡','宁波','温州','合肥','福州','厦门','南昌','济南','青岛','烟台','郑州','洛阳','长沙','天津','重庆','石家庄','太原','沈阳','大连','长春','哈尔滨','南宁','桂林','海口','三亚','贵阳','昆明','拉萨','兰州','西宁','银川','乌鲁木齐','呼和浩特','香港','澳门','台北','徐州','佛山','东莞','珠海')
_DAILY_BG_IDS_CACHE=None
def _ui_bg_pref_ok(v):
 global _DAILY_BG_IDS_CACHE
 if not isinstance(v,str):return False
 if v in ('daily','off','default'):return True
 z=SHOP.get(v)
 if z and z.get('kind')=='background':return True
 if _DAILY_BG_IDS_CACHE is None:
  try:
   raw=json.loads((PUB/'daily-bg.json').read_text(encoding='utf-8'))
   if isinstance(raw,list):_DAILY_BG_IDS_CACHE={x['id'] for x in raw if isinstance(x,dict) and 'id' in x}
   elif isinstance(raw,dict):
    if isinstance(raw.get('items'),list):_DAILY_BG_IDS_CACHE={x['id'] for x in raw['items'] if isinstance(x,dict) and 'id' in x}
    else:_DAILY_BG_IDS_CACHE=set(raw.keys())
   else:_DAILY_BG_IDS_CACHE=set()
  except Exception:_DAILY_BG_IDS_CACHE=set()
 return v in _DAILY_BG_IDS_CACHE
SHOP={x["id"]:x for x in json.loads((PUB/"shop.json").read_text(encoding="utf-8"))}
SPEC=json.loads((PUB/'species.json').read_text(encoding='utf-8'))
POEMS=json.loads((PUB/'poems.json').read_text(encoding='utf-8'))
POEM_MAP={p['id']:p for p in POEMS}
CHECKIN_COINS=20
POEM_DICT_COINS=30
DB=Path(os.environ.get('FOCUSPET_DB',str(ROOT/'data'/'focuspet.sqlite3'))); DB.parent.mkdir(parents=True,exist_ok=True)
_desktop_lock=threading.Lock()
LOCK=threading.RLock(); CONFIG={}
if (ROOT/'config.json').exists(): CONFIG=json.loads((ROOT/'config.json').read_text(encoding='utf-8'))
WX={k:os.environ.get('WECHAT_'+k.upper(),CONFIG.get('wechat',{}).get(k,'')) for k in ('appid','secret','redirect_uri')}
WXOK=all(WX.values()) and WX['redirect_uri'].startswith('https://')
SECURE=os.environ.get('FOCUSPET_SECURE_COOKIE','0')=='1' or WXOK
CLOUD_MODE=os.environ.get('FOCUSPET_CLOUD_MODE','0')=='1'
LOCAL_BUNDLE=os.environ.get('FOCUSPET_LOCAL_BUNDLE','0')=='1'

def now(): return int(time.time()*1000)
def ident(): return secrets.token_hex(10)
def day(): return user_store.today_str()
def local_day(): return user_store.today_str()

def checkin_streak(checkins):
 from datetime import date as _d, timedelta as _td
 cur=_d.today()
 if cur.isoformat() not in checkins: cur-=_td(days=1)
 s=0
 while cur.isoformat() in checkins: s+=1; cur-=_td(days=1)
 return s

def pick_daily_poem(d,uid,day_str):
 from datetime import date as _d, timedelta as _td
 yest=(_d.fromisoformat(day_str)-_td(days=1)).isoformat()
 y_pid=d.get('checkins',{}).get(yest,{}).get('poemId')
 hist=[x for x in d.get('poemHistory',[]) if x in POEM_MAP]
 used=set(hist)
 pool=[p for p in POEMS if p['id'] not in used and p['id']!=y_pid]
 if not pool:
  recent=set(hist[-9:])
  pool=[p for p in POEMS if p['id'] not in recent and p['id']!=y_pid]
 h=hashlib.sha256(f'{uid}|{day_str}'.encode('utf-8')).digest()
 return pool[int.from_bytes(h[:4],'big')%len(pool)]

_SPECIES_NAMES = None
def species_names():
 global _SPECIES_NAMES
 if _SPECIES_NAMES is None:
  try:
   raw=(PUB/'species.js').read_text(encoding='utf-8')
   arr,_=json.JSONDecoder().raw_decode(raw[raw.index('['):])
   _SPECIES_NAMES={i:str(it.get('name') or '伙伴') for i,it in enumerate(arr) if isinstance(it,dict)}
  except Exception:
   _SPECIES_NAMES={}
 return _SPECIES_NAMES

def all_poems_lib():
 try:
  import sys as _sys
  if str(ROOT) not in _sys.path:_sys.path.insert(0,str(ROOT))
  import feedback_hub
  items,_=feedback_hub._all_poems()
  return items
 except Exception:
  return POEMS

def all_poem_map_lib():
 return {p['id']:p for p in all_poems_lib()}

def planned_daily_poem(day_str):
 try:
  import sys as _sys
  if str(ROOT) not in _sys.path:_sys.path.insert(0,str(ROOT))
  import feedback_hub
  pid=feedback_hub.planned_poem_id_for_date(day_str)
  return all_poem_map_lib().get(pid) if pid else None
 except Exception:
  return None

def checkin_state(d,day_str):
 ck=d.get('checkins',{}); pm=all_poem_map_lib()
 history=[dict(date=k,poem=pm.get(ck[k].get('poemId'))) for k in sorted(ck.keys(),reverse=True) if isinstance(ck.get(k),dict) and k<=day_str and ck[k].get('poemId') in pm]
 pd=d.get('poemDict') if isinstance(d.get('poemDict'),dict) else {}
 dt=pd.get(day_str) if isinstance(pd.get(day_str),dict) else None
 return dict(date=day_str,rewardCoins=CHECKIN_COINS,checked=day_str in ck,todayPoem=(pm.get(ck[day_str].get('poemId')) if day_str in ck and isinstance(ck[day_str],dict) else None),streak=checkin_streak(ck),total=len(ck),history=history[:365],dictToday=dt,dictCount=len(pd),dictCoins=sum(int(x.get('coins',0)) for x in pd.values() if isinstance(x,dict)))
CROPS={
 'clover':dict(name='幸运草',seeds=0,minutes=15,coins=3,sell=1),
 'carrot':dict(name='胡萝卜',seeds=1,minutes=20,coins=5,sell=11),
 'sunflower':dict(name='向日葵',seeds=1,minutes=30,coins=8,sell=15),
 'blueberry':dict(name='蓝莓',seeds=2,minutes=40,coins=9,sell=20),
 'tomato':dict(name='番茄',seeds=2,minutes=45,coins=12,sell=25),
 'corn':dict(name='甜玉米',seeds=2,minutes=50,coins=13,sell=28),
 'strawberry':dict(name='草莓',seeds=2,minutes=60,coins=16,sell=36),
 'peach':dict(name='水蜜桃',seeds=3,minutes=75,coins=20,sell=45),
 'grape':dict(name='紫葡萄',seeds=3,minutes=90,coins=23,sell=56),
 'watermelon':dict(name='大西瓜',seeds=4,minutes=105,coins=28,sell=66),
 'pumpkin':dict(name='金南瓜',seeds=3,minutes=120,coins=34,sell=76),
 'dragonfruit':dict(name='火龙果',seeds=4,minutes=150,coins=40,sell=90),
}
FARM_MAX_PLOTS=24

FARMER_CATALOG_ITEMS=[
 ('char_classic','char','阳光农场主',0),('char_girl','char','元气双马尾',180),('char_boy','char','清爽短发少年',180),('char_bear','char','软萌小熊连体装',260),('char_bunny','char','棉花糖兔兔装',280),('char_cat','char','酷酷奶牛猫装',320),
 ('out_denim','outfit','田园牛仔工装',0),('out_berry','outfit','草莓牛奶裙',120),('out_sailor','outfit','海盐水手服',140),('out_forest','outfit','森林探险装',150),('out_hanfu','outfit','桃夭汉服',260),('out_suit','outfit','绅士小礼服',280),('out_wizard','outfit','星空魔法袍',320),('out_astro','outfit','星际宇航服',420),
 ('hat_straw','hat','经典草帽',0),('hat_none','hat','不戴帽子',0),('hat_bow','hat','樱桃蝴蝶结',90),('hat_beret','hat','画家贝雷帽',110),('hat_cap','hat','学院棒球帽',120),('hat_flower','hat','春日小雏菊花环',160),('hat_wizard','hat','星月魔法帽',200),('hat_crown','hat','闪耀小王冠',260),
]
FARMER_CATALOG={i:{'slot':sl,'name':nm,'price':pr} for i,sl,nm,pr in FARMER_CATALOG_ITEMS}
DEFAULT_FARMER_OWNED=['char_classic','out_denim','hat_straw','hat_none']
def default_farmer(): return dict(char='char_classic',outfit='out_denim',hat='hat_straw',owned=list(DEFAULT_FARMER_OWNED))
def norm_farmer(v):
 fd=v if isinstance(v,dict) else {}
 raw=fd.get('owned');own=[x for x in raw if x in FARMER_CATALOG] if isinstance(raw,list) else []
 for x in DEFAULT_FARMER_OWNED:
  if x not in own:own.append(x)
 out={'owned':own}
 for slot,dft in (('char','char_classic'),('outfit','out_denim'),('hat','hat_straw')):
  val=fd.get(slot)
  out[slot]=val if val in own and FARMER_CATALOG[val]['slot']==slot else dft
 return out
def farm_plot_cost(n): return 50+max(0,n-3)*25
def seed_bag_price(crop):
 z=SHOP.get('seed_'+str(crop))
 if z and isinstance(z.get('price'),int):return z['price']
 return max(1,CROPS.get(crop,CROPS['clover'])['sell']*2)
def crop_clear_refund(crop):
 crop=str(crop or 'clover')
 z=CROPS.get(crop,CROPS['clover'])
 if int(z.get('seeds',0) or 0)<=0:return 0
 sp=seed_bag_price(crop)
 return max(0,min(sp-1,int(sp*0.3)))
ZODIAC_NAMES_12=('白羊座','金牛座','双子座','巨蟹座','狮子座','处女座','天秤座','天蝎座','射手座','摩羯座','水瓶座','双鱼座')
MBTI_TYPES_16=('INTJ','INTP','ENTJ','ENTP','INFJ','INFP','ENFJ','ENFP','ISTJ','ISFJ','ESTJ','ESFJ','ISTP','ISFP','ESTP','ESFP')
def profile_social_tags(d):
 pi=d.get('profileInfo') if isinstance(d.get('profileInfo'),dict) else {}
 z=pi.get('zodiac') if isinstance(pi.get('zodiac'),str) else ''
 m=pi.get('mbti') if isinstance(pi.get('mbti'),str) else ''
 m=m.strip().upper()
 return (z if z in ZODIAC_NAMES_12 else '', m if m in MBTI_TYPES_16 else '')
def fresh(): return dict(pets=[],records=[],tasks=[],plans=[],activePlan='',planChecks={},planRewards={},coins=0,energy=0,food=0,seeds=0,seedBag={},inventory=[],bubbleStyle='',rewardCarry=0,rewardMinutes=0,goal=60,active=None,garden=[None,None,None],barn={},public=True,visits=[],farmer=default_farmer(),bubbleDensity='off',bubbleOff=True,farmMbtiGender='m')
def hashpw(p,s): return hashlib.pbkdf2_hmac('sha256',p.encode(),bytes.fromhex(s),240000).hex()
def connect():
 c=sqlite3.connect(DB,timeout=20); c.row_factory=sqlite3.Row; c.execute('PRAGMA busy_timeout=15000'); return c

def init(admin_password=None):
 with connect() as c:
  c.executescript('''CREATE TABLE IF NOT EXISTS users(id TEXT PRIMARY KEY, login TEXT UNIQUE NOT NULL, name TEXT NOT NULL, salt TEXT NOT NULL, pw TEXT NOT NULL, role TEXT NOT NULL, created INTEGER NOT NULL, data TEXT NOT NULL, disabled INTEGER NOT NULL DEFAULT 0); CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY, uid TEXT NOT NULL, expires INTEGER NOT NULL); CREATE TABLE IF NOT EXISTS friends(a TEXT NOT NULL,b TEXT NOT NULL,status TEXT NOT NULL,PRIMARY KEY(a,b)); CREATE TABLE IF NOT EXISTS gifts(a TEXT,b TEXT,day TEXT,kind TEXT,PRIMARY KEY(a,b,day,kind)); CREATE TABLE IF NOT EXISTS oauth(state TEXT PRIMARY KEY,expires INTEGER NOT NULL); CREATE TABLE IF NOT EXISTS journal_posts(id TEXT PRIMARY KEY, uid TEXT NOT NULL, day TEXT NOT NULL, content TEXT NOT NULL, mood TEXT NOT NULL DEFAULT '', tags TEXT NOT NULL DEFAULT '[]', pet_type INTEGER NOT NULL DEFAULT 0, focus_sec INTEGER NOT NULL DEFAULT 0, likes TEXT NOT NULL DEFAULT '[]', comments TEXT NOT NULL DEFAULT '[]', created INTEGER NOT NULL, updated INTEGER NOT NULL, UNIQUE(uid,day)); CREATE INDEX IF NOT EXISTS idx_journal_day ON journal_posts(day DESC, created DESC);''')
  ucols={r['name'] for r in c.execute('PRAGMA table_info(users)')}
  for col,decl in [('fpid','TEXT'),('wx_openid','TEXT'),('wx_name','TEXT'),('last_seen','INTEGER NOT NULL DEFAULT 0'),('sq_question',"TEXT NOT NULL DEFAULT ''"),('sq_answer_hash',"TEXT NOT NULL DEFAULT ''"),('rc_hash',"TEXT NOT NULL DEFAULT ''")]:
   if col not in ucols:c.execute(f'ALTER TABLE users ADD COLUMN {col} {decl}')
  for r in c.execute('SELECT id FROM users WHERE fpid IS NULL OR fpid=""').fetchall():
   c.execute('UPDATE users SET fpid=? WHERE id=?',(new_fpid(c),r['id']))
  c.execute('CREATE UNIQUE INDEX IF NOT EXISTS idx_users_fpid ON users(fpid)')
  c.execute('CREATE INDEX IF NOT EXISTS idx_users_wx ON users(wx_openid)')
  ensure_notice_tables(c)
  ensure_manager_tables(c)
  if not c.execute("SELECT 1 FROM users WHERE role='admin'").fetchone():
   p=admin_password or os.environ.get('FOCUSPET_ADMIN_PASSWORD') or secrets.token_urlsafe(12)
   if len(p)<8: raise ValueError('管理员密码至少8位')
   create(c,'admin','家园管理员',p,'admin'); print('首次管理员账号：admin  密码：'+p,flush=True)

def valid_password(p): return isinstance(p,str) and 6<=len(p)<=128 and bool(re.search(r'[A-Za-z]',p)) and bool(re.search(r'[0-9]',p))
SEC_QUESTIONS=(
 '我小学班主任的姓氏是什么',
 '我养的第一只宠物叫什么名字',
 '我最喜欢的一道菜是什么',
 '我出生的城市是哪里',
 '我最好的朋友叫什么名字',
 '我上学时印象最深的一位老师是谁',
)
_RC_ALPHABET='ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
_PW_FAILS={}; _PW_FAIL_LOCK=threading.Lock()
def ans_norm(a): return re.sub(r'\s+',' ',str(a or '').strip()).casefold()
def rc_norm(c): return re.sub(r'[^A-Za-z0-9]','',str(c or '')).upper()
def secret_hash(v):
 s=secrets.token_hex(16);return s+'$'+hashlib.pbkdf2_hmac('sha256',v.encode('utf-8'),bytes.fromhex(s),120000).hex()
def secret_verify(v,stored):
 try:
  s,h=str(stored or '').split('$',1)
  if not s or len(h)!=64:return False
  return hmac.compare_digest(hashlib.pbkdf2_hmac('sha256',v.encode('utf-8'),bytes.fromhex(s),120000).hex(),h)
 except Exception:return False
def new_recovery_code():
 raw=''.join(secrets.choice(_RC_ALPHABET) for _ in range(16))
 return '-'.join(raw[i:i+4] for i in range(0,16,4))
def sec_public(u):
 return dict(hasSecQuestion=bool(u['sq_question']),secQuestion=u['sq_question'] or '',hasRecoveryCode=bool(u['rc_hash'])) if 'sq_question' in u.keys() else dict(hasSecQuestion=False,secQuestion='',hasRecoveryCode=False)
def pw_rate_left(key,limit,window=600):
 with _PW_FAIL_LOCK:
  t=now();arr=[x for x in _PW_FAILS.get(key,[]) if t-x<window*1000];_PW_FAILS[key]=arr
  return max(0,limit-len(arr))
def pw_rate_hit(key,window=600):
 with _PW_FAIL_LOCK:
  t=now();arr=[x for x in _PW_FAILS.get(key,[]) if t-x<window*1000];arr.append(t);_PW_FAILS[key]=arr
def pw_rate_clear(key):
 with _PW_FAIL_LOCK:_PW_FAILS.pop(key,None)
def check_new_password_pair(b):
 p=str(b.get('password') or '')
 require(valid_password(p),'密码强度不足：需至少 6 位，且必须同时包含字母和数字')
 if 'password2' in b:require(str(b.get('password2') or '')==p,'两次输入的密码不一致')
 return p
def set_user_password(c,uid,p):
 s=secrets.token_hex(16);c.execute('UPDATE users SET salt=?,pw=? WHERE id=?',(s,hashpw(p,s),uid))
def verify_account_pw(u,p):
 return bool(u) and hmac.compare_digest(u['pw'],hashpw(str(p or ''),u['salt']))
def new_fpid(c):
 for _ in range(200):
  v=str(secrets.randbelow(90000000)+10000000)
  if not c.execute('SELECT 1 FROM users WHERE fpid=?',(v,)).fetchone():return v
 return ident()[:8]
def unique_wx_name(c,base,exclude_id=None):
 base=(re.sub(r'\s+',' ',str(base or '')).strip()[:24] or '微信旅人')
 if len(base)<2:base='微信'+base
 cand=base
 for _ in range(80):
  r=c.execute('SELECT id FROM users WHERE lower(name)=lower(?)',(cand,)).fetchone()
  if not r or (exclude_id and r['id']==exclude_id):return cand
  cand=(base[:18]+'_'+str(secrets.randbelow(90000)+10000))[:24]
 return '微信'+ident()[:8]

def create(c,login,name,p,role='user',wx_openid=None,wx_name=None):
 i=ident(); s=secrets.token_hex(16); fpid=new_fpid(c)
 c.execute('INSERT INTO users(id,login,name,salt,pw,role,created,data,disabled,fpid,wx_openid,wx_name,last_seen) VALUES(?,?,?,?,?,?,?,?,0,?,?,?,?)',(i,login,name,s,hashpw(p,s),role,now(),json.dumps(fresh(),ensure_ascii=False),fpid,wx_openid,wx_name,now()))
 return i

def data(u):
 d=fresh(); d.update(json.loads(u['data'])); d.setdefault('seeds',0); d.setdefault('seedBag',{}); d.setdefault('barn',{}); d.setdefault('plans',[]); d.setdefault('activePlan',''); d.setdefault('planChecks',{}); d.setdefault('planRewards',{}); d.setdefault('checkins',{}); d.setdefault('poemHistory',[]); d.setdefault('poemDict',{})
 if not isinstance(d['checkins'],dict): d['checkins']={}
 if not isinstance(d['poemHistory'],list): d['poemHistory']=[]
 if not isinstance(d['poemDict'],dict): d['poemDict']={}
 d['farmer']=norm_farmer(d.get('farmer'))
 if not isinstance(d.get('garden'),list): d['garden']=[]
 if len(d['garden'])<3: d['garden']=(d['garden']+[None,None,None])[:3]
 if len(d['garden'])>FARM_MAX_PLOTS: d['garden']=d['garden'][:FARM_MAX_PLOTS]
 for pet in d['pets']:
  if pet.get('type')==12 and pet.get('name') in ('科小牛','奶牛麦麦'):pet['name']='小猫麦麦'
  pet.setdefault('xp',int(pet.get('seconds',0)//60)*2);pet.setdefault('outfit','');pet.setdefault('background','');pet.setdefault('head','');pet.setdefault('accessory','');
  old=SHOP.get(pet['outfit'],{});
  if old.get('kind') in ('head','accessory'):
   if not pet[old['kind']]:pet[old['kind']]=pet['outfit']
   pet['outfit']=''
  pet.setdefault('hunger',80);pet.setdefault('cleanliness',90);pet.setdefault('rest',85);pet.setdefault('careLog',[]);pet.setdefault('careAt',now())
  hours=max(0,(now()-pet['careAt'])//3600000)
  if hours:
   pet['hunger']=max(25,pet['hunger']-int(hours)*2);pet['cleanliness']=max(30,pet['cleanliness']-int(hours));pet['rest']=min(100,pet['rest']+int(hours)*3);pet['careAt']+=int(hours)*3600000
 return d

def save(c,u,d): c.execute('UPDATE users SET data=? WHERE id=?',(json.dumps(d,ensure_ascii=False),u['id']))
def public(u):
 d=data(u); zodiac,mbti=profile_social_tags(d); return dict(id=u['id'],fpid=(u['fpid'] or ''),name=u['name'],seconds=sum(r['seconds'] for r in d['records']),count=len(d['records']),pets=len(d['pets']),goal=d['goal'],joined=u['created'],disabled=bool(u['disabled']),visible=d['public'],avatar=avatar_value(d),petType=default_pet_type(d),zodiac=zodiac,mbti=mbti)
def inspect_data(d):
 issues=[]
 if not 3<=len(d['garden'])<=FARM_MAX_PLOTS:issues.append('农田数量异常')
 for i,g in enumerate(d['garden']):
  if not g:continue
  if g.get('crop') not in CROPS:issues.append(f'{i+1} 号地存在未知作物')
  if g.get('readyAt',0)<g.get('plantedAt',0):issues.append(f'{i+1} 号地成熟时间早于播种时间')
  if not 0<=g.get('stolen',0)<=2:issues.append(f'{i+1} 号地被偷次数异常')
 for p in d['pets']:
  if not 0<=p.get('type',-1)<len(SPEC):issues.append(f"宠物 {p.get('name','未命名')} 类型无效")
  if p.get('seconds',0)<0 or p.get('xp',0)<0:issues.append(f"宠物 {p.get('name','未命名')} 时长或经验为负数")
 for k in ('coins','energy','food','seeds'):
  if d.get(k,0)<0:issues.append(f'资源 {k} 为负数')
 for k,v in d['barn'].items():
  if k not in CROPS or not isinstance(v,int) or v<0:issues.append(f'仓库作物 {k} 数量异常')
 unknown=[x for x in d['inventory'] if x not in SHOP]
 if unknown:issues.append('收藏中存在未知商品：'+','.join(unknown))
 return issues
def getuser(c,i): return c.execute('SELECT * FROM users WHERE id=?',(i,)).fetchone()
def require(v,msg='操作不合法'):
 if not v: raise ValueError(msg)
def integer(v,lo,hi):
 require(isinstance(v,int) and not isinstance(v,bool) and lo<=v<=hi,'数值超出范围'); return v

def elapsed(a): return min(43200,max(0,int(a['elapsed']+(now()-a['started'])/1000 if a['started'] else a['elapsed'])))
def level(p): return 1+int((max(0,p.get('xp',0))/60)**0.5)
def reward(d,s):
 m,d['rewardCarry']=divmod(d['rewardCarry']+s,60)
 old=d['rewardMinutes'];d['rewardMinutes']+=m
 d['coins']+=m;d['energy']+=d['rewardMinutes']//2-old//2;d['food']+=d['rewardMinutes']//10-old//10
 return m

def finish(d):
 a=d['active']; require(a,'没有进行中的学习'); s=elapsed(a); s=min(s,a['target']) if a['mode']=='down' else s; d['active']=None
 if s<1:return '学习时间过短，未计入记录'
 p=next((p for p in d['pets'] if p['id']==a['choice']),None)
 if not p and str(a['choice']).startswith('new:'):
  t=int(a['choice'].split(':')[1]); p=next((x for x in d['pets'] if x['type']==t and not x.get('archived')),None)
 if not p:
  t=int(a['choice'].split(':')[1]); used={x.get('name') for x in d['pets'] if not x.get('archived')}; base_nm=SPEC[t]['name']; nm=base_nm; k=2
  while nm in used: nm=f'{base_nm}{k}'[:16]; k+=1
  p=dict(id=ident(),type=t,name=nm,seconds=0,mood=60,xp=0,outfit='',background='',hunger=80,cleanliness=90,rest=85,careLog=[],careAt=now()); d['pets'].append(p)
 p['seconds']+=s; p['mood']=min(100,p['mood']+3);e0,f0=d['energy'],d['food'];m=reward(d,s);d['records'].append(dict(id=ident(),seconds=s,subject=a['subject'],pet=p['name'],end=now()))
 gain=max(1,s//900);d['seeds']=d.get('seeds',0)+gain
 return f'已保存 {s//60} 分 {s%60} 秒，获得 {m} 金币、{d["energy"]-e0} 点能量、{d["food"]-f0} 份食物和 {gain} 粒种子，喂食或注入能量可升级！'
def farm_is_studying(d):
 a=d.get('active') if isinstance(d,dict) else None
 return bool(isinstance(a,dict) and a.get('started'))

def farm_settle_growth(d,t=None):
 t=int(now() if t is None else t)
 last=d.get('farmGrowAt')
 if not isinstance(last,int) or isinstance(last,bool) or last<=0 or last>t+3600000:
  d['farmGrowAt']=t; return True
 last=int(last)
 if t<=last:return False
 idle_ms=0 if farm_is_studying(d) else (t-last)
 d['farmGrowAt']=t
 if idle_ms>0:
  for g in d.get('garden') or []:
   if isinstance(g,dict) and int(g.get('readyAt') or 0)>last:
    g['plantedAt']=int(g.get('plantedAt') or 0)+idle_ms
    g['readyAt']=int(g.get('readyAt') or 0)+idle_ms
 return True

def garden_public(d): return [None if x is None else dict(**x,ready=now()>=x['readyAt']) for x in d['garden']]
PLAN_RANGE=re.compile(r'(\d{1,2})\s*[:：]\s*(\d{2})\s*(?:[-–—~～]+|至|到)\s*(\d{1,2})\s*[:：]\s*(\d{2})')
PLAN_CN_RANGE=re.compile(r'(上午|中午|下午|晚上|凌晨)?\s*(\d{1,2})\s*点(?:\s*(\d{1,2})\s*分)?\s*(?:[-–—~～]+|至|到)\s*(上午|中午|下午|晚上|凌晨)?\s*(\d{1,2})\s*点(?:\s*(\d{1,2})\s*分)?')
PLAN_SINGLE=re.compile(r'(?<!\d)(\d{1,2})\s*[:：]\s*(\d{2})(?!\d)')

def plan_period_hour(period,h):
 if period in ('下午','晚上') and h<12:h+=12
 if period=='中午' and h<11:h+=12
 if period=='凌晨' and h==12:h=0
 return h

def plan_time(text):
 m=PLAN_RANGE.search(text)
 if m:
  h1,m1,h2,m2=map(int,m.groups())
  if h1<24 and h2<24 and m1<60 and m2<60:
   a,b=h1*60+m1,h2*60+m2
   if b<=a:b+=1440
   return m.span(),a,b
 m=PLAN_CN_RANGE.search(text)
 if m:
  p1,h1,m1,p2,h2,m2=m.groups();h1,m1,h2,m2=int(h1),int(m1 or 0),int(h2),int(m2 or 0)
  h1=plan_period_hour(p1,h1);h2=plan_period_hour(p2 or p1,h2)
  if h1<24 and h2<24 and m1<60 and m2<60:
   a,b=h1*60+m1,h2*60+m2
   if b<=a:b+=1440
   return m.span(),a,b
 m=PLAN_SINGLE.search(text)
 if m:
  h,mi=map(int,m.groups())
  if h<24 and mi<60:return m.span(),h*60+mi,None
 return None

def plan_kind(text):
 if re.search(r'午睡|午休',text):return 'nap'
 if re.search(r'夜间睡眠|睡眠|睡觉|入睡',text):return 'sleep'
 if re.search(r'学习|阅读|看书|复习|练习|做题|刷题|背诵|背单词|作业|课程|专业课|数学|英语|语文|物理|化学|生物|错题|考试|实验报告|专注',text):return 'study'
 if re.search(r'早餐|早饭|午饭|午餐|晚饭|晚餐|吃饭|用餐|洗漱|营养餐',text):return 'meal'
 if re.search(r'娱乐|游戏|手机|追剧|影视|小说|休闲',text):return 'play'
 if re.search(r'休息|缓冲|放松|清醒|散步|冥想',text):return 'break'
 if re.search(r'起床|运动|锻炼|通勤|收拾|家务',text):return 'life'
 return 'task'

def plan_duration(kind):
 return {'sleep':420,'nap':60,'meal':45,'study':50,'play':60,'break':15,'life':45,'task':45}[kind]

def docx_plan_text(encoded):
 try:raw=base64.b64decode(encoded.encode('ascii'),validate=True)
 except Exception:raise ValueError('Word 文件内容不完整')
 require(len(raw)<=4194304,'Word 文件不能超过 4 MB')
 try:
  with zipfile.ZipFile(io.BytesIO(raw)) as z:
   info=z.getinfo('word/document.xml');require(info.file_size<=8000000,'Word 正文过大')
   root=ET.fromstring(z.read('word/document.xml'))
 except (zipfile.BadZipFile,KeyError,ET.ParseError):raise ValueError('无法读取该 Word 文件，请确认是有效的 .docx 文件')
 w='{http://schemas.openxmlformats.org/wordprocessingml/2006/main}';lines=[]
 for el in list(root.find(w+'body') or root):
  if el.tag==w+'p':
   s=''.join(t.text or '' for t in el.iter(w+'t')).strip()
   if s:lines.append(s)
  elif el.tag==w+'tbl':
   for row in el.iter(w+'tr'):
    cells=[]
    for cell in row.findall(w+'tc'):
     s=' '.join(''.join(t.text or '' for t in p.iter(w+'t')).strip() for p in cell.findall(w+'p')).strip()
     cells.append(s)
    if any(cells):lines.append(' | '.join(cells))
 return '\n'.join(lines)

def plan_day(value):
 s=str(value or day())
 return s if re.fullmatch(r'\d{4}-\d{2}-\d{2}',s) else day()

def plan_clock(value):
 m=re.fullmatch(r'(\d{1,2}):(\d{2})',str(value or '').strip())
 require(m and int(m.group(1))<24 and int(m.group(2))<60,'时间请使用 HH:MM 格式')
 return int(m.group(1))*60+int(m.group(2))

def plan_item_fields(b):
 title=str(b.get('title') or '').strip();require(bool(title),'任务名称不能为空')
 start=plan_clock(b.get('start'));end=plan_clock(b.get('end'));require(start!=end,'开始和结束时间不能相同')
 if end<start:end+=1440
 require(end-start<=1440,'单个安排不能超过 24 小时')
 kind=b.get('kind');kind=kind if kind in ('sleep','nap','meal','study','play','break','life','task') else plan_kind(title)
 return dict(title=title[:80],detail=str(b.get('detail') or '').strip()[:120],kind=kind,start=start,end=end)

def parse_plan_text(text):
 text=str(text or '').replace('\r\n','\n').replace('\r','\n')[:200000]
 require(text.strip(),'计划文档是空的')
 title='';entries=[]
 details={'sleep':'保证充足睡眠，第二天精神饱满','nap':'短暂午睡，恢复下午的状态','meal':'好好吃饭、简单放松，补充能量','study':'按文档中的重点推进，完成后勾选','play':'自由放松时间，劳逸结合','break':'离开座位活动一下，给大脑留白','life':'整理自己和生活节奏','task':'完成文档中的这一项安排'}
 clean=lambda s:re.sub(r'\s+',' ',re.sub(r'\*\*|__|`','',str(s or '')).replace('<br>',' ').replace('<br/>',' ')).strip()
 for raw in text.split('\n'):
  raw=raw.strip()
  if not raw or re.fullmatch(r'[|:\-\s]+',raw):continue
  heading=re.match(r'^#{1,6}\s*(.+)$',raw)
  if heading and not plan_time(raw):
   if not title:title=clean(heading.group(1))[:60]
   continue
  done=bool(re.search(r'\[[xX]\]',raw));timing=None;label=''
  if '|' in raw:
   cells=[clean(x.strip()) for x in raw.strip('|').split('|')]
   time_index=next((i for i,c in enumerate(cells) if plan_time(c)),None)
   if time_index is not None:
    timing=plan_time(cells[time_index]);rest=[c for i,c in enumerate(cells) if i!=time_index and c and not re.fullmatch(r'\d+(?:\.\d+)?\s*(?:h|小时|分钟|min)?',c,re.I) and not plan_time(c)]
    label='：'.join(rest[:2])
  if not label:
   label=clean(re.sub(r'^\s*(?:[-*+]\s+|\d+[.)、]\s*)','',raw));label=re.sub(r'\[[ xX]\]','',label).strip()
   timing=plan_time(label)
   if timing:label=(label[:timing[0][0]]+' '+label[timing[0][1]:]).strip()
   if label.startswith('> '):label=label[2:].strip()
  label=label.strip(' |-—–:：|')[:160]
  if not label:continue
  if timing is None:
   if re.match(r'^(时间|时段)\s*[|：:]\s*(任务|事项|内容|安排)',label):continue
   if not title and len(label)<=32 and re.search(r'(计划|规划|作息|日程|安排)$',label):title=label;continue
   if len(label)<=10 and re.search(r'计划|安排|目标|注意事项|说明$',label):continue
  parts=re.split(r'\s*[：:]\s*',label,maxsplit=1)
  item_title=clean(parts[0])[:80]
  item_detail=clean(parts[1])[:120] if len(parts)>1 and parts[1] else ''
  kind=plan_kind(label)
  if timing:a,b=timing[1],timing[2]
  else:a=None;b=None
  entries.append(dict(title=item_title or '未命名安排',detail=item_detail or details[kind],kind=kind,start=a,end=b,done=done))
 require(entries,'没有识别到日程。请使用“08:00-09:00 学习……”或 Markdown 列表逐行书写任务')
 cursor=8*60
 for e in entries:
  dur=plan_duration(e['kind'])
  if e['start'] is None:e['start']=cursor;e['end']=cursor+dur
  elif e['end'] is None:e['end']=e['start']+dur
  cursor=max(cursor,e['end'])
 items=[];initial_done=[];ordered=sorted(entries,key=lambda x:x['start'])
 for e in ordered[:120]:
  item_id=ident();items.append(dict(id=item_id,title=e['title'][:80],detail=e['detail'][:120],kind=e['kind'],start=e['start'],end=e['end']))
  if e['done']:initial_done.append(item_id)
 return (title or '我的每日规划')[:60],items,initial_done

DESKTOP_POSE_COUNTS={'idle':3,'walk':4,'sleep':2,'dance':4,'touch':4}
def _desktop_paths():
 st=Path(os.environ.get('FOCUSPET_DESKTOP_STATE') or str(ROOT/'data'/'desktop-pet-live.json'))
 fr=Path(os.environ.get('FOCUSPET_DESKTOP_FRAMES') or str(ROOT/'data'/'desktop-frames'))
 return st,fr
def _atomic_write(dest,blob):
 dest.parent.mkdir(parents=True,exist_ok=True)
 tmp=dest.with_name(dest.name+f'.tmp.{os.getpid()}.{threading.get_ident()}')
 with open(tmp,'wb') as fh:fh.write(blob)
 os.replace(tmp,dest)
DESKTOP_LOOK_REV='083'
def _desktop_look_raw(pt,slot,head):
 pt=int(pt);s=str(slot or '')[:32];h=str(head or '')[:32]
 raw=f'{"e2|" if pt==0 else ""}{pt}|{s}|{h}'+(f'|r{DESKTOP_LOOK_REV}' if (s or h) else '')
 return raw[:160]
def _desktop_dir_name(pt,slot,head):
 return hashlib.sha256(_desktop_look_raw(pt,slot,head).encode()).hexdigest()[:16]
def _desktop_has_frames(fdir,pt):
 pt=int(pt)
 return all((Path(fdir)/f'{pt}_{p}_{i}.png').is_file() for p,cnt in DESKTOP_POSE_COUNTS.items() for i in range(cnt))
def _desktop_brief(p):
 return dict(id=str(p.get('id') or '')[:40],type=int(p.get('type') or 0),name=str(p.get('name') or '')[:16],outfit=str(p.get('outfit') or '')[:32],head=str(p.get('head') or '')[:32])
def _desktop_dedup_briefs(briefs):
 from collections import Counter
 briefs=briefs[:32]; cnt=Counter(b['name'] for b in briefs); seen=Counter(); used=set()
 for b in briefs:
  nm=b['name']; seen[nm]+=1; cand=nm
  if cnt[nm]>1:
   tag=str((SHOP.get(b['outfit']) or {}).get('name') or '')[:8]
   cand=f"{nm[:14]}·{tag}" if tag else f"{nm[:14]} {seen[nm]}"
  if cand in used: cand=f"{cand[:20]} {seen[nm]}"
  used.add(cand); b['name']=cand
 return briefs
def _desktop_pets_brief(pets):
 return _desktop_dedup_briefs([_desktop_brief(p) for p in (pets or []) if not p.get('archived')][:32])
def sync_desktop_from_data(d,pet_id=None,uid=None):
 import sys as _sys_s
 if str(ROOT) not in _sys_s.path:_sys_s.path.insert(0,str(ROOT))
 import feedback_hub as _fh_s
 return _fh_s.desktop_sync_from_data(d,pet_id=pet_id,uid=str(uid or (d.get("_uid") if isinstance(d,dict) else "") or ""))
def action(c,u,b):
 d=data(u); farm_settle_growth(d); a=b.get('action'); v=b.get('value'); msg='已保存'; celebrate=False; bonus=0; farm_batch=None; is_mgr=is_manager_uid(u['id'],c); p=lambda: next((p for p in d['pets'] if p['id']==v),None)
 if a=='start':
  require(not d['active'],'请先结束当前学习'); ch=b.get('choice',''); require(isinstance(ch,str)); mode=b.get('mode'); require(mode in ('up','down')); target=integer(b.get('minutes'),1,720)*60
  if ch.startswith('new:'):
   t=integer(int(ch.split(':')[1]),0,len(SPEC)-1);own_t=next((p for p in d['pets'] if p['type']==t and not p.get('archived')),None)
   if own_t: ch=own_t['id']
   else: require(not SPEC[t].get('legacy'),'旧版宠物已停止新领养');require(sum(r['seconds'] for r in d['records'])>=SPEC[t]['min']*60 and len(d['records'])>=SPEC[t]['n'],'尚未解锁此萌宠')
  else: require(any(p['id']==ch for p in d['pets']),'宠物不存在')
  d['active']=dict(choice=ch,mode=mode,target=target,subject=str(b.get('subject','自主学习'))[:40],elapsed=0,started=now());msg='专注开始！'
 elif a=='pause':
  x=d['active'];require(x,'没有进行中的学习');
  if x['started']: x['elapsed']=elapsed(x);x['started']=None
  else:x['started']=now()
 elif a=='finish':msg=finish(d)
 elif a=='cancel':d['active']=None;msg='已放弃本次学习'
 elif a=='buy' and SHOP.get(str(b.get('item','')),{}).get('kind')=='seed':
  z=SHOP[str(b.get('item',''))];crop=z.get('crop');require(crop in CROPS,'作物不存在')
  if not is_mgr:require(d['coins']>=z['price'],'金币不足');d['coins']-=z['price']
  bag=d.setdefault('seedBag',{});bag[crop]=bag.get(crop,0)+1;msg=f"已购买{CROPS[crop]['name']}种子×1，可以去农场播种"
 elif a in ('buy','equip') and (SHOP.get(str(b.get('item','')),{}).get('kind')=='bubble' or (a=='equip' and b.get('item')=='' and b.get('kind')=='bubble')):
  item=str(b.get('item') or '');z=SHOP.get(item);d.pop('bubbleSkin',None)
  if a=='equip' and item=='':d['bubbleStyle']='';msg='已恢复默认奶白气泡'
  else:
   require(z and not z.get('archived'),'商品不存在或已下架')
   if a=='buy':
    if is_mgr:
     if item not in d['inventory']:d['inventory'].append(item)
     d['bubbleStyle']=item;msg='气泡兑换成功并已装备'
    else:
     require(item not in d['inventory'],'已经拥有');require(d['coins']>=z['price'],'金币不足');d['coins']-=z['price'];d['inventory'].append(item);d['bubbleStyle']=item;msg='气泡兑换成功并已装备'
   else:require(item in d['inventory'],'尚未拥有');d['bubbleStyle']=item;msg='已装备气泡'
 elif a in ('touch','play','feed','rename','train','buy','equip','bath','rest'):
  q=p();require(q,'请先领养宠物')
  if a in ('touch','play','feed','train','bath','rest'):
   q.setdefault('careLog',[]);q.setdefault('hunger',80);q.setdefault('cleanliness',90);q.setdefault('rest',85)
  if a=='rename':
   nm=''.join(ch for ch in str(b.get('name','')) if ord(ch)>=32 and ord(ch)!=127).strip()[:16]
   require(nm,'昵称不能为空')
   if int(q.get('type',0))==12:require(nm not in ('科小牛','奶牛麦麦'),'该品种保留专属名称（科小牛 / 奶牛麦麦），请另选昵称')
   q['name']=nm
  elif a in ('feed','train'):
   k=integer(b.get('amount',1),1,100);key='food' if a=='feed' else 'energy';require(d[key]>=k,'食物不足，请继续学习' if a=='feed' else '能量不足，请继续学习');d[key]-=k
   if a=='feed':q['hunger']=min(100,q['hunger']+20*k)
   old=level(q);q['xp']+=k*(15 if a=='feed' else 3);q['mood']=min(100,q['mood']+(12 if a=='feed' else 2));msg=f'获得经验 +{k*(15 if a=="feed" else 3)}'+(f'，升级到 Lv.{level(q)}！' if level(q)>old else '')
  elif a in ('buy','equip'):
   item=b.get('item','');require(isinstance(item,str),'商品错误');z=SHOP.get(item)
   if a=='equip' and item=='':
    kind=b.get('kind');require(kind in ('outfit','background','head','accessory'));q[kind]='';msg='已恢复原装'
   else:
    require(z,'商品不存在');require(not z.get('archived'),'旧版贴图商品已暂停使用');require(z.get('petType',q['type'])==q['type'],'此装扮不适用于该宠物');require(is_mgr or level(q)>=z['level'],'宠物等级不足')
    if a=='buy':
     if is_mgr:
      if item not in d['inventory']:d['inventory'].append(item)
      msg='兑换成功并已装备'
     else:
      require(item not in d['inventory'],'已经拥有');require(d['coins']>=z['price'],'金币不足');d['coins']-=z['price'];d['inventory'].append(item);msg='兑换成功并已装备'
    else:
     if not is_mgr:require(item in d['inventory'],'尚未拥有')
     if item not in d['inventory']:d['inventory'].append(item)
     msg='已装备'
    q[z['kind']]=item
  elif a=='bath':
   q['cleanliness']=100;q['mood']=min(100,q['mood']+3);msg='洗得干干净净，毛绒绒的小伙伴！'
  elif a=='rest':
   q['rest']=100;msg='小伙伴休息好了！'
  else:
   if a=='play':q['rest']=max(0,q['rest']-5);q['cleanliness']=max(0,q['cleanliness']-3)
   q['mood']=min(100,q['mood']+{'touch':2,'play':5}[a]);msg='萌宠回应了你的互动！'
  if a in ('touch','play','feed','train','bath','rest'):
   q['careLog']=(q['careLog']+[dict(kind=a,time=now())])[-20:]
 elif a=='goal':d['goal']=integer(v,1,1440)
 elif a=='taskAdd':
  t=str(v).strip()[:120];require(t and len(d['tasks'])<500,'任务为空或已达上限');d['tasks'].append(dict(id=ident(),text=t,done=False))
 elif a=='taskToggle':
  was_all=bool(d['tasks']) and all(t.get('done') for t in d['tasks'])
  for t in d['tasks']:
   if t['id']==v:t['done']=bool(b.get('done'))
  all_done=bool(d['tasks']) and all(t.get('done') for t in d['tasks'])
  if all_done and not was_all and b.get('done'):celebrate=True
 elif a=='delTask':d['tasks']=[t for t in d['tasks'] if t['id']!=v]
 elif a=='planImport':
  file_name=str(b.get('fileName') or '粘贴的计划')[:100];docx=str(b.get('docxBase64') or '')
  if docx:text=docx_plan_text(docx)
  else:text=str(b.get('text') or '')[:200000]
  title,items,initial_done=parse_plan_text(text)
  require(len(d['plans'])<30,'已保存 30 份规划，请先删除旧规划')
  plan_id=ident();dk=plan_day(b.get('date'));plan=dict(id=plan_id,title=title,source=file_name,createdAt=now(),items=items)
  d['plans'].append(plan);d['activePlan']=plan_id
  if initial_done:d['planChecks'][dk]=list(dict.fromkeys(d['planChecks'].get(dk,[])+initial_done))
  msg=f'已导入 {len(items)} 个日程块，规划图已生成'
 elif a=='planSelect':
  require(any(p.get('id')==v for p in d['plans']),'规划不存在');d['activePlan']=v;msg='已切换规划'
 elif a=='planDelete':
  d['plans']=[p for p in d['plans'] if p.get('id')!=v]
  if d.get('activePlan')==v:d['activePlan']=d['plans'][-1]['id'] if d['plans'] else ''
  msg='已删除这份导入规划'
 elif a=='planTitleUpdate':
  plan=next((p for p in d['plans'] if p.get('id')==v),None);require(plan,'规划不存在')
  title=str(b.get('title') or '').strip();require(bool(title),'规划名称不能为空');plan['title']=title[:60];msg='规划名称已更新'
 elif a=='planItemAdd':
  plan=next((p for p in d['plans'] if p.get('id')==d.get('activePlan')),None);require(plan,'请先选择一份规划');require(len(plan['items'])<120,'这份规划已达到 120 项上限')
  plan['items'].append(dict(id=ident(),**plan_item_fields(b)));plan['items'].sort(key=lambda x:x['start']);msg='已新增每日安排'
 elif a=='planItemUpdate':
  plan=next((p for p in d['plans'] if p.get('id')==d.get('activePlan')),None);require(plan,'规划不存在')
  item=next((t for t in plan['items'] if t.get('id')==v),None);require(item,'安排不存在');item.update(plan_item_fields(b));plan['items'].sort(key=lambda x:x['start']);msg='安排的时间和内容已更新'
 elif a=='planItemDelete':
  plan=next((p for p in d['plans'] if p.get('id')==d.get('activePlan')),None);require(plan,'规划不存在')
  require(any(t.get('id')==v for t in plan['items']),'安排不存在');plan['items']=[t for t in plan['items'] if t.get('id')!=v]
  for marks in d.get('planChecks',{}).values():marks[:]=[x for x in marks if x!=v]
  msg='已删除这项每日安排'
 elif a=='planCheck':
  plan=next((p for p in d['plans'] if p.get('id')==d.get('activePlan')),None);require(plan,'请先导入一份规划')
  require(any(t['id']==v for t in plan['items']),'计划任务不存在');dk=plan_day(b.get('date'))
  marks=d.setdefault('planChecks',{}).setdefault(dk,[])
  was_all=bool(plan['items']) and all(t['id'] in marks for t in plan['items'])
  if b.get('done') and v not in marks:marks.append(v)
  if not b.get('done'):d['planChecks'][dk]=[x for x in marks if x!=v]
  marks=d['planChecks'][dk];all_done=bool(plan['items']) and all(t['id'] in marks for t in plan['items'])
  rewards=d.setdefault('planRewards',{}).setdefault(dk,[])
  if all_done and b.get('done') and plan['id'] not in rewards:
   rewards.append(plan['id']);bonus=50;msg='规划全部完成！奖励积分 +50，已计入排行榜'
  if all_done and b.get('done') and not was_all:celebrate=True
  for key in ('planChecks','planRewards'):
   for old in sorted(d[key])[:-120]:d[key].pop(old,None)
  msg='打卡完成！' if b.get('done') else '已取消勾选'
 elif a=='visibility':d['public']=bool(v)
 elif a=='expandFarm':
  n=len(d['garden']);require(n<FARM_MAX_PLOTS,'农场土地已经全部开垦完啦')
  cost=farm_plot_cost(n);require(d['coins']>=cost,f'金币不足，开垦这块地需要 {cost} 金币')
  d['coins']-=cost;d['garden'].append(None)
  msg=f'开垦成功！新增第 {n+1} 块土地，现在共有 {len(d["garden"])} 块地啦'
 elif a=='plant':
  i=integer(v,0,len(d['garden'])-1);require(d['garden'][i] is None,'花园已有作物')
  crop=str(b.get('crop','clover'));require(crop in CROPS,'未知作物');z=CROPS[crop]
  bag=d.setdefault('seedBag',{})
  if bag.get(crop,0)>0:bag[crop]-=1
  else:
   d['seeds']=d.get('seeds',0);require(d['seeds']>=z['seeds'],'种子不足，可学习获得或去商店购买');d['seeds']-=z['seeds']
  d['garden'][i]=dict(crop=crop,plantedAt=now(),readyAt=now()+z['minutes']*60000,watered=False,stolen=0);msg=f"已种下{z['name']}，专注学习累计 {z['minutes']} 分钟成熟（未学习时暂停生长）"
 elif a=='buyFarmer':
  item=str(b.get('item') or v or '');z=FARMER_CATALOG.get(item);require(z,'装扮不存在')
  fd=d['farmer'];require(item not in fd['owned'],'这件装扮已经拥有啦')
  require(d['coins']>=z['price'],'金币不足，还差 %d 金币'%(z['price']-d['coins']))
  d['coins']-=z['price'];fd['owned'].append(item);fd[z['slot']]=item
  msg=f"已购入「{z['name']}」并为你穿上！"
 elif a=='equipFarmer':
  item=str(v or b.get('item') or '');z=FARMER_CATALOG.get(item);require(z,'装扮不存在')
  require(item in d['farmer']['owned'],'还没有拥有这件装扮')
  d['farmer'][z['slot']]=item;msg=f"已换上「{z['name']}」"
 elif a=='speedGrow':
  i=integer(v,0,len(d['garden'])-1);g=d['garden'][i];require(g,'这块地还没有种作物')
  rem_ms=g['readyAt']-now();require(rem_ms>0,'作物已经成熟啦，直接点击收获吧')
  mins=b.get('minutes');require(isinstance(mins,int) and not isinstance(mins,bool) and mins>0,'加速时长错误')
  eff=max(1,min(mins,(rem_ms+59999)//60000));cost=max(1,(eff+1)//2)
  require(d['coins']>=cost,'金币不足，还差 %d 金币'%(cost-d['coins']))
  d['coins']-=cost;delta=min(eff*60000,rem_ms)
  g['readyAt']-=delta;g['plantedAt']-=delta
  msg=f"金币加速成功，花费 {cost} 金币！"+(f"{CROPS[g['crop']]['name']}已立即成熟，点击就能收获啦" if g['readyAt']<=now() else f"提前了 {eff} 分钟，继续慢慢长大吧")
 elif a=='harvest':
  i=integer(v,0,len(d['garden'])-1);g=d['garden'][i];require(g and now()>=g['readyAt'],'尚未成熟')
  z=CROPS.get(g.get('crop','clover'),CROPS['clover']);stolen=g.get('stolen',0);crop=g.get('crop','clover')
  qty=max(1,2-stolen);d['barn'][crop]=d['barn'].get(crop,0)+qty
  d['garden'][i]=None;msg=f"收获{z['name']}×{qty}，已放入仓库，出售可换金币"+('（曾被偷菜，产量减少）' if stolen else '')
 elif a=='sell':
  crop=str(v);require(crop in CROPS,'未知作物');z=CROPS[crop]
  have=d['barn'].get(crop,0);require(have>0,'仓库里没有这种作物')
  amt=b.get('amount','all');qty=have if amt=='all' else min(have,integer(amt,1,999))
  price=z.get('sell',max(1,(z['coins']+1)//2));gain=price*qty
  d['barn'][crop]=have-qty;d['coins']+=gain;msg=f"卖出{z['name']}×{qty}，获得{gain}金币，可以去商店买衣服啦"
 elif a=='harvestAll':
  counts={};total=0;plots=0
  for i,g in enumerate(d['garden']):
   if not g or now()<int(g.get('readyAt') or 0):continue
   crop=g.get('crop','clover') if g.get('crop') in CROPS else 'clover'
   qty=max(1,2-int(g.get('stolen') or 0))
   d['barn'][crop]=d['barn'].get(crop,0)+qty;d['garden'][i]=None
   counts[crop]=counts.get(crop,0)+qty;total+=qty;plots+=1
  detail='、'.join(f"{CROPS[k]['name']}×{n}" for k,n in counts.items())
  msg=(f'一键收获完成：收获 {plots} 块地的 {total} 份作物（{detail}），已全部放入仓库' if total else '当前还没有已成熟的作物可以收获')
  farm_batch=dict(kind='harvestAll',plots=plots,total=total,counts=counts)
 elif a=='sellAll':
  gain=0;cnt=0
  for ck,cz in CROPS.items():
   have=int(d['barn'].get(ck,0) or 0)
   if have>0:d['barn'][ck]=0;gain+=int(cz['sell'])*have;cnt+=have
  require(cnt>0,'仓库里还没有可出售的作物')
  d['coins']=int(d.get('coins',0))+gain
  msg=f'仓库全部售出：共卖出 {cnt} 份作物，获得 {gain} 金币'
  farm_batch=dict(kind='sellAll',count=cnt,gain=gain)
 elif a=='plantAll':
  bag=d.setdefault('seedBag',{});general=max(0,int(d.get('seeds') or 0));ts=now()
  growing={}
  for g in d['garden']:
   if g and g.get('crop') in CROPS:growing[g['crop']]=growing.get(g['crop'],0)+1
  planted={};usedBag=0;usedGeneral=0
  for i in [i for i,g in enumerate(d['garden']) if g is None]:
   availBag=[k for k,n in bag.items() if k in CROPS and isinstance(n,int) and not isinstance(n,bool) and n>0]
   availGen=[k for k,z in CROPS.items() if z['seeds']>0 and general>=z['seeds']]
   pick=None;useBag=False
   if availBag:
    pick=min(availBag,key=lambda k:(planted.get(k,0),growing.get(k,0),-bag[k],CROPS[k]['minutes'],k));useBag=True
   elif availGen:
    pick=min(availGen,key=lambda k:(planted.get(k,0),growing.get(k,0),CROPS[k]['minutes'],k))
   if pick is None:break
   z=CROPS[pick]
   if useBag:bag[pick]-=1;usedBag+=1
   else:general-=z['seeds'];usedGeneral+=z['seeds']
   d['garden'][i]=dict(crop=pick,plantedAt=ts,readyAt=ts+z['minutes']*60000,watered=False,stolen=0)
   planted[pick]=planted.get(pick,0)+1;growing[pick]=growing.get(pick,0)+1
  d['seeds']=general
  leftEmpty=sum(1 for g in d['garden'] if g is None);totalP=sum(planted.values())
  detail='、'.join(f"{CROPS[k]['name']}×{n}" for k,n in sorted(planted.items(),key=lambda kv:(-kv[1],CROPS[kv[0]]['minutes'])))
  msg=(f'一键播种完成：在 {totalP} 块空地种下 {detail}，使用专属种子袋 {usedBag} 袋、通用种子 {usedGeneral} 粒'+(f'；剩余 {leftEmpty} 块空地因已有种子不足暂未播' if leftEmpty else '，所有空地已播满')) if totalP else '暂无用于一键播种的已有种子（不自动消耗金币购买），可先在商店购买种子袋或通过专注获得通用种子'
  farm_batch=dict(kind='plantAll',planted=planted,totalPlanted=totalP,usedBag=usedBag,usedGeneral=usedGeneral,leftEmpty=leftEmpty)
 elif a=='clearCrop':
  i=integer(v,0,len(d['garden'])-1);g=d['garden'][i];require(g,'这块地还没有种作物')
  crop=g.get('crop','clover') if g.get('crop') in CROPS else 'clover';z=CROPS[crop]
  refund=crop_clear_refund(crop)
  d['coins']=int(d.get('coins',0))+refund;d['garden'][i]=None
  msg=(f'已铲除{z["name"]}，返还 {refund} 金币（低于种子袋购入价 {seed_bag_price(crop)} 金币）' if refund>0 else f'已铲除{z["name"]}（免费作物铲除不返还金币，避免空手套金币）')
  farm_batch=dict(kind='clearCrop',plot=i,crop=crop,refund=refund)
 elif a=='checkin':
  today_str=local_day(); ck=d['checkins']; already=today_str in ck; pm=all_poem_map_lib()
  if already:
   poem=pm.get(ck[today_str].get('poemId')) or pick_daily_poem(d,u['id'],today_str); gained=0
   msg='今日已完成签到，今日小诗请查收'
  else:
   poem=planned_daily_poem(today_str) or pick_daily_poem(d,u['id'],today_str); gained=CHECKIN_COINS
   d['coins']+=gained
   ck[today_str]=dict(poemId=poem['id'],coins=gained,time=now())
   d['poemHistory']=(list(d.get('poemHistory',[]))+[poem['id']])[-500:]
   msg=f'签到成功！金币 +{gained}，今日小诗已送达~'
  ck_res=dict(date=today_str,already=already,rewardCoins=CHECKIN_COINS,coinsAdded=gained,poem=poem,streak=checkin_streak(ck),total=len(ck))
 elif a=='buddyPet':
  if v:
   bpq=p()
   require(bpq and not bpq.get('archived'),'伙伴不存在')
   d['buddyPetId']=bpq['id'];d['buddyBreedType']=None;msg='已切换桌面伙伴'
  else:
   d['buddyPetId']='';bt_in=b.get('breedType')
   try:bt_v=int(bt_in) if bt_in is not None else None
   except Exception:bt_v=None
   d['buddyBreedType']=bt_v if bt_v in (0,1,2,3,4,5,6,12) else None;msg='已切换经典桌面小猫'
 elif a=='profileUpdate':
  src=b.get('value') if isinstance(b.get('value'),dict) else b
  if 'bio' in src:
   bio=str(src.get('bio') or '').replace('\r\n','\n').strip()
   require(len(bio)<=60,'个性签名最多 60 字')
   d['bio']=bio; msg='个性签名已保存'
  if src.get('avatar') is not None:
   av=str(src.get('avatar'))
   if av=='': d.pop('avatar',None); msg='已恢复默认伙伴头像'
   elif av.startswith('pet:'):
    t=int(av[4:]) if av[4:].isdigit() else -1
    require(t in AVATAR_PET_TYPES,'头像伙伴无效'); d['avatar']='pet:'+str(t); msg='头像已更换'
   else:
    require(30<len(av)<=280000 and bool(AVATAR_RE.match(av)),'头像图片格式不支持或过大，请使用 JPG、PNG 或 WebP 图片')
    d['avatar']=av; msg='新头像已保存'
  if 'bubbleSkin' in src:
   bs=str(src.get('bubbleSkin') or '')
   require(bs=='' or bs in WEB_FREE_BUBBLE_IDS,'气泡皮肤不存在')
   if bs=='' or bs==d.get('bubbleStyle',''): d.pop('bubbleSkin',None)
   else: d['bubbleSkin']=bs
   msg='气泡皮肤已更换'
  if 'bubbleMix' in src:
   d['bubbleMix']=bool(src.get('bubbleMix'))
   msg='飘屏气泡已切换为多彩混搭' if d['bubbleMix'] else '飘屏气泡已切换为统一皮肤'
  if 'bubbleRange' in src:
   br=str(src.get('bubbleRange') or '')
   require(br in ('full','top'),'飘屏扩散范围无效')
   d['bubbleRange']=br
   msg='飘屏气泡已切换为全屏扩散' if br=='full' else '飘屏气泡已切换为只在最上方'
  if 'bubbleDensity' in src:
   bd=str(src.get('bubbleDensity') or '')
   require(bd in ('off','low','medium','high'),'飘屏气泡密度无效')
   d['bubbleDensity']=bd; d['bubbleOff']=(bd=='off')
   msg={'off':'已关闭悬浮气泡生成','low':'飘屏密度已切换为稀疏（同屏最多 2 条）','medium':'飘屏密度已切换为适中（同屏最多 4 条）','high':'飘屏密度已切换为密集（同屏最多 7 条）'}[bd]
  if 'dailyPageBg' in src:
   d['dailyPageBg']=bool(src.get('dailyPageBg'));msg='偏好设置已保存'
  if 'stageBgMode' in src:
   sm=str(src.get('stageBgMode') or '').strip()
   require(sm in ('daily','shop'),'舞台背景来源取值无效')
   d['stageBgMode']=sm;msg='伙伴舞台背景来源已更新'
  if 'uiBgGlobal' in src:
   require(_ui_bg_pref_ok(src.get('uiBgGlobal')),'界面背景取值无效')
   d['uiBgGlobal']=src.get('uiBgGlobal');msg='界面背景设置已保存'
  if 'uiBgPages' in src:
   up=src.get('uiBgPages')
   require(isinstance(up,dict) and len(up)<=14,'单页界面背景设置无效')
   clean_up={}
   for pk,pv in up.items():
    require(pk in UI_BG_PAGE_KEYS and _ui_bg_pref_ok(pv),'单页界面背景设置无效')
    clean_up[pk]=pv
   d['uiBgPages']=clean_up;msg='界面背景设置已保存'
  if 'weatherCity' in src:
   wc=src.get('weatherCity')
   require(isinstance(wc,str) and (wc.strip() in WEATHER_CITY_NAMES or wc.strip()=='自动定位'),'天气城市取值无效')
   d['weatherCity']=wc.strip();msg='天气氛围设置已保存'
  if 'weatherGeo' in src:
   wg=src.get('weatherGeo')
   require(isinstance(wg,str),'定位坐标格式无效')
   wg=wg.strip()
   if wg:
    m=re.fullmatch(r'(-?\d{1,2}(?:\.\d{1,6})?)\s*,\s*(-?\d{1,3}(?:\.\d{1,6})?)',wg)
    require(m is not None,'定位坐标格式无效')
    lat,lon=float(m.group(1)),float(m.group(2))
    require(-90<=lat<=90 and -180<=lon<=180,'定位坐标超出有效范围')
    wg=f'{lat:.4f},{lon:.4f}'
   d['weatherGeo']=wg;msg='天气氛围设置已保存'
  if 'weatherFx' in src:
   wf=str(src.get('weatherFx') or '').strip()
   require(wf in ('auto','sun','cloud','rain','snow','storm','fog','off'),'天气动效模式无效')
   d['weatherFx']=wf;msg='天气氛围设置已保存'
  if 'farmMbti' in src:
   fm=str(src.get('farmMbti') or '').upper()
   require(fm=='' or fm in ('ISTJ','ISFJ','INFJ','INTJ','ISTP','ISFP','INFP','INTP','ESTP','ESFP','ENFP','ENTP','ESTJ','ESFJ','ENFJ','ENTJ'),'MBTI 类型无效')
   if fm:d['farmMbti']=fm
   else:d.pop('farmMbti',None)
   msg='农场 MBTI 形象已更新'
 elif a=='poemDictation':
  today_str=local_day(); ck=d['checkins']; pm=all_poem_map_lib()
  require(today_str in ck and ck[today_str].get('poemId') in pm,'请先完成今日签到领取小诗')
  poem=pm[ck[today_str]['poemId']]
  pd=d['poemDict']; rec=pd.get(today_str)
  if isinstance(rec,dict) and rec.get('poemId')==poem['id']:
   msg=f'今日默写已通过啦，{rec.get("coins",POEM_DICT_COINS)} 金币奖励已入账~'
  else:
   norm=lambda x:re.sub(r'[\s\W_]+','',str(x or ''))
   lines_in=b.get('lines')
   require(isinstance(lines_in,list) and 1<=len(lines_in)<=60,'请完成整首小诗默写后再提交')
   exp=[norm(x) for x in poem['lines']]; got=[norm(x) for x in lines_in]
   wrong=[i+1 for i in range(min(len(got),len(exp))) if got[i]!=exp[i]]
   err_msg=('还有未默写完整的诗句，请补全整首后再提交' if not wrong else f'第 {wrong[0]} 句还没默对，再检查一下吧')
   require(len(got)==len(exp) and not wrong, err_msg)
   pd[today_str]=dict(poemId=poem['id'],coins=POEM_DICT_COINS,lines=len(exp),doneAt=now())
   d['coins']=int(d.get('coins',0))+POEM_DICT_COINS
   msg=f'默写全对！金币 +{POEM_DICT_COINS}'
 else:raise ValueError('未知操作')
 save(c,u,d)
 if a in ('start','pause','finish','cancel','buy','equip','touch','play','feed','rename','train','bath','rest','buddyPet'):
  try:
   sync_desktop_from_data(d,pet_id=None,uid=u['id'])
  except Exception:pass
 result=dict(data=d,message=msg,serverNow=now())
 if a=='checkin': result['checkin']=ck_res
 if farm_batch is not None: result['farmBatch']=farm_batch
 if celebrate:result['celebrate']=True
 if bonus:result['bonus']=bonus
 return result

def relation(c,a,b):
 x=c.execute('SELECT * FROM friends WHERE (a=? AND b=?) OR (a=? AND b=?)',(a,b,b,a)).fetchone();return ('none' if not x else 'friend' if x['status']=='accepted' else 'sent' if x['a']==a else 'received')

JOURNAL_MOODS=('充实','平静','开心','加油','疲惫','治愈')
JOURNAL_DDL='''CREATE TABLE IF NOT EXISTS journal_posts(id TEXT PRIMARY KEY, uid TEXT NOT NULL, day TEXT NOT NULL, content TEXT NOT NULL, mood TEXT NOT NULL DEFAULT '', tags TEXT NOT NULL DEFAULT '[]', pet_type INTEGER NOT NULL DEFAULT 0, focus_sec INTEGER NOT NULL DEFAULT 0, likes TEXT NOT NULL DEFAULT '[]', comments TEXT NOT NULL DEFAULT '[]', created INTEGER NOT NULL, updated INTEGER NOT NULL, UNIQUE(uid,day))'''
def ensure_journal(c):
 c.execute(JOURNAL_DDL); c.execute('CREATE INDEX IF NOT EXISTS idx_journal_day ON journal_posts(day DESC, created DESC)')

def _jloads(s,default):
 try:
  v=json.loads(s or '')
  return v if isinstance(v,type(default)) else default
 except Exception:
  return default

def journal_day_ok(ds):
 if not isinstance(ds,str) or not re.fullmatch(r'\d{4}-\d{2}-\d{2}',ds): return False
 from datetime import date as _d, timedelta as _td
 try: dt=_d.fromisoformat(ds)
 except ValueError: return False
 today=_d.fromisoformat(local_day())
 return today-_td(days=7)<=dt<=today

AVATAR_PET_TYPES=(0,1,2,3,4,5,6,12)
WEB_FREE_BUBBLE_IDS={'bub_cloud','bub_peach','bub_mocha','bub_ocean','bub_grape','bub_avocado','bub_sunset','bub_aurora','bub_bear','bub_note','bub_comic','bub_paws','bub_bamboo'}
AVATAR_RE=re.compile(r'^data:image/(?:png|jpeg|webp);base64,[A-Za-z0-9+/=]+$')
def default_pet_type(d):
 own=next((p for p in d.get('pets',[]) if isinstance(p,dict) and not p.get('archived')),None)
 t=own.get('type',0) if own else 0
 return t if t in AVATAR_PET_TYPES else 0
def avatar_value(d):
 av=d.get('avatar') or ''
 if isinstance(av,str):
  if av.startswith('pet:') and av[4:].isdigit() and int(av[4:]) in AVATAR_PET_TYPES: return av
  if 30<len(av)<=280000 and AVATAR_RE.match(av): return av
 return 'pet:'+str(default_pet_type(d))
def avatar_map(c,uids):
 ids=[x for x in dict.fromkeys(uids) if x]; out={}
 for i in range(0,len(ids),200):
  ch=ids[i:i+200]
  for r in c.execute('SELECT id,data FROM users WHERE id IN (%s)'%(','.join('?'*len(ch))),ch).fetchall():
   try: d=json.loads(r['data'] or '{}')
   except Exception: d={}
   out[r['id']]=avatar_value(d)
 return out

def journal_row_out(r,uid,names,avatars=None):
 likes=_jloads(r['likes'],[]); comments=_jloads(r['comments'],[]); am=avatars or {}
 cs=[dict(cm, avatar=am.get(cm.get('uid'),'pet:0')) for cm in comments[-50:]]
 apt=r['pet_type'] if r['pet_type'] in AVATAR_PET_TYPES else 0
 return dict(id=r['id'],uid=r['uid'],name=names.get(r['uid'],'学友'),avatar=am.get(r['uid'],'pet:'+str(apt)),petType=apt,day=r['day'],content=r['content'],mood=r['mood'],tags=_jloads(r['tags'],[]),focusSec=r['focus_sec'],likeCount=len(likes),liked=uid in likes,commentCount=len(comments),comments=cs,created=r['created'],updated=r['updated'],mine=r['uid']==uid)

def profile_page_data(c,viewer_id,x):
 ensure_journal(c)
 d=data(x); uid=x['id']; is_me=(uid==viewer_id); can_detail=bool(d.get('public',True)) or is_me
 all_posts=c.execute('SELECT * FROM journal_posts WHERE uid=? ORDER BY day DESC, updated DESC',(uid,)).fetchall()
 head_posts=all_posts[:30]
 uids=[uid]+[cm.get('uid') for r in head_posts for cm in _jloads(r['comments'],[])]
 amap=avatar_map(c,uids)
 rows=[journal_row_out(r,viewer_id,{uid:x['name']},amap) for r in head_posts]
 like_total=sum(len(_jloads(r['likes'],[])) for r in all_posts)
 comment_total=sum(len(_jloads(r['comments'],[])) for r in all_posts)
 dset={r['day'] for r in all_posts}
 from datetime import date as _d, timedelta as _td
 streak=0; cur=_d.fromisoformat(local_day())
 if cur.isoformat() not in dset: cur-=_td(days=1)
 while cur.isoformat() in dset: streak+=1; cur-=_td(days=1)
 sec=sum(int(r.get('seconds',0)) for r in d['records'])
 pets=[dict(id=p['id'],type=p['type'],name=(p['name'] if is_me else species_names().get(p['type'],'伙伴')),seconds=p.get('seconds',0),mood=p.get('mood',60),outfit=p.get('outfit',''),head=p.get('head',''),background=p.get('background',''),xp=p.get('xp',0)) for p in d['pets'] if not p.get('archived') and p.get('type') in AVATAR_PET_TYPES]
 return dict(ok=True,isMe=is_me,
  profile=dict(id=uid,name=x['name'],fpid=x['fpid'] or '',bio=str(d.get('bio') or '')[:60],avatar=avatar_value(d),petType=default_pet_type(d),joined=x['created'],public=bool(d.get('public',True)),friendRel='self' if is_me else relation(c,viewer_id,uid),online=(now()-(x['last_seen'] or 0))<120000),
  stats=dict(seconds=sec if can_detail else None,count=len(d['records']) if can_detail else None,publicStudy=can_detail,postCount=len(all_posts),likeTotal=like_total,commentTotal=comment_total,streak=streak,totalDays=len(dset)),
  pets=pets[:6] if can_detail else [],petsTotal=len(pets) if can_detail else 0,rows=rows,postsTotal=len(all_posts))

def journal_feed(c,u,q):
 ensure_journal(c)
 uid=u['id']; today=local_day()
 if q.get('brief',['0'])[0]=='1':
  has=c.execute('SELECT 1 FROM journal_posts WHERE uid=? AND day=?',(uid,today)).fetchone()
  tc=c.execute('SELECT COUNT(*) FROM journal_posts WHERE day=?',(today,)).fetchone()[0]
  return dict(today=today,todayDone=bool(has),todayCount=tc)
 flt=q.get('filter',['all'])[0]; tag=q.get('tag',[''])[0].strip()
 try: offset=max(0,min(10000,int(q.get('offset',['0'])[0])))
 except ValueError: offset=0
 limit=24
 sql="SELECT j.*, u.name AS uname FROM journal_posts j LEFT JOIN users u ON u.id=j.uid WHERE u.disabled=0 AND u.role='user'"
 args=[]
 if flt=='mine': sql+=' AND j.uid=?'; args.append(uid)
 dayf=q.get('day',[''])[0].strip()
 if dayf: sql+=' AND j.day=?'; args.append(dayf)
 sql+=' ORDER BY j.day DESC, j.updated DESC LIMIT 1500'
 allrows=c.execute(sql,args).fetchall()
 if tag: allrows=[r for r in allrows if tag in _jloads(r['tags'],[])]
 page=allrows[offset:offset+limit]
 names={}
 for r in page:
  if r['uid'] not in names:
   x=c.execute('SELECT name FROM users WHERE id=?',(r['uid'],)).fetchone(); names[r['uid']]=x['name'] if x else (r['uname'] or '学友')
 mydays=[x[0] for x in c.execute('SELECT day FROM journal_posts WHERE uid=? ORDER BY day DESC',(uid,)).fetchall()]
 from datetime import date as _d, timedelta as _td
 streak=0; cur=_d.fromisoformat(today)
 if today not in set(mydays): cur-=_td(days=1)
 dset=set(mydays)
 while cur.isoformat() in dset: streak+=1; cur-=_td(days=1)
 tagmap={}
 for r in c.execute('SELECT tags FROM journal_posts ORDER BY created DESC LIMIT 500').fetchall():
  for t in _jloads(r[0],[]):
   if isinstance(t,str): tagmap[t]=tagmap.get(t,0)+1
 tc=c.execute('SELECT COUNT(*) FROM journal_posts WHERE day=?',(today,)).fetchone()[0]
 tot=c.execute('SELECT COUNT(*) FROM journal_posts').fetchone()[0]
 tr=c.execute('SELECT j.*, u.name AS uname FROM journal_posts j LEFT JOIN users u ON u.id=j.uid WHERE j.uid=? AND j.day=?',(uid,today)).fetchone()
 amap=avatar_map(c,[r['uid'] for r in page]+[uid]+[cm.get('uid') for r in (page+([tr] if tr else [])) for cm in _jloads(r['comments'],[])])
 return dict(today=today,rows=[journal_row_out(r,uid,names,amap) for r in page],myToday=journal_row_out(tr,uid,{uid:u['name']},amap) if tr else None,hasMore=len(allrows)>offset+limit,nextOffset=offset+len(page),todayCount=tc,totalCount=tot,myDays=mydays,myTotal=len(mydays),myStreak=streak,tagCounts=[dict(tag=k,count=v) for k,v in sorted(tagmap.items(),key=lambda kv:(-kv[1],kv[0]))[:12]])

def journal_action(c,u,b):
 ensure_journal(c)
 uid=u['id']; op=b.get('op')
 if op=='publish':
  day_s=b.get('day') or local_day()
  require(journal_day_ok(day_s),'只能记录今天或最近 7 天的日子')
  content=str(b.get('content') or '').replace('\r\n','\n').replace('\r','\n').replace('\x00','').strip()
  require(content,'写点什么再发布吧'); require(len(content)<=500,'一篇记录最多 500 字')
  mood=b.get('mood') if b.get('mood') in JOURNAL_MOODS else '充实'
  rawtags=b.get('tags') if isinstance(b.get('tags'),list) else []
  tags=[]
  for t in rawtags:
   t=re.sub(r'[^\w一-龥]','',str(t).lstrip('#'))[:8]
   if t and t not in tags: tags.append(t)
   if len(tags)>=3: break
  d=data(u); fsec=sum(int(r.get('seconds',0)) for r in d['records'] if r.get('end') and time.strftime('%Y-%m-%d',time.localtime(r['end']/1000))==day_s)
  own=next((p for p in d['pets'] if not p.get('archived')),None); pt=int(own['type']) if own else 0
  ex=c.execute('SELECT id FROM journal_posts WHERE uid=? AND day=?',(uid,day_s)).fetchone()
  t=now()
  if ex:
   pid=ex['id']; c.execute('UPDATE journal_posts SET content=?,mood=?,tags=?,pet_type=?,focus_sec=?,updated=? WHERE id=?',(content,mood,json.dumps(tags,ensure_ascii=False),pt,fsec,t,pid)); msg='已更新这一天的记录'
  else:
   pid=ident(); c.execute('INSERT INTO journal_posts(id,uid,day,content,mood,tags,pet_type,focus_sec,likes,comments,created,updated) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)',(pid,uid,day_s,content,mood,json.dumps(tags,ensure_ascii=False),pt,fsec,'[]','[]',t,t)); msg='已发布到学习心得广场'
  r=c.execute('SELECT * FROM journal_posts WHERE id=?',(pid,)).fetchone()
  return dict(ok=True,message=msg,id=pid,post=journal_row_out(r,uid,{uid:u['name']},avatar_map(c,[uid])))
 row_id=str(b.get('id') or '')
 r=c.execute('SELECT j.* FROM journal_posts j JOIN users u ON u.id=j.uid WHERE j.id=? AND u.disabled=0',(row_id,)).fetchone()
 require(r,'这篇记录不存在或已删除')
 if op=='like':
  likes=_jloads(r['likes'],[])
  if uid in likes: likes=[x for x in likes if x!=uid]; liked=False
  else: likes.append(uid); liked=True
  c.execute('UPDATE journal_posts SET likes=? WHERE id=?',(json.dumps(likes),r['id']))
  return dict(ok=True,liked=liked,likeCount=len(likes),id=r['id'])
 if op=='comment':
  txt=str(b.get('text') or '').strip(); require(txt,'评论内容不能为空'); require(len(txt)<=200,'评论最多 200 字')
  comments=_jloads(r['comments'],[]); item=dict(id=ident()[:12],uid=uid,name=u['name'],text=txt,at=now()); comments=(comments+[item])[-100:]
  c.execute('UPDATE journal_posts SET comments=? WHERE id=?',(json.dumps(comments,ensure_ascii=False),r['id']))
  cs=comments[-50:]; amap=avatar_map(c,[x.get('uid') for x in cs])
  return dict(ok=True,id=r['id'],comment=dict(item,avatar=amap.get(uid,'pet:0')),commentCount=len(comments),comments=[dict(x,avatar=amap.get(x.get('uid'),'pet:0')) for x in cs])
 if op=='delComment':
  cid=str(b.get('cid') or ''); comments=_jloads(r['comments'],[])
  target=next((x for x in comments if x.get('id')==cid),None); require(target,'评论不存在')
  require(target.get('uid')==uid or r['uid']==uid,'只能删除自己的评论')
  comments=[x for x in comments if x.get('id')!=cid]
  c.execute('UPDATE journal_posts SET comments=? WHERE id=?',(json.dumps(comments,ensure_ascii=False),r['id']))
  cs=comments[-50:]; amap=avatar_map(c,[x.get('uid') for x in cs])
  return dict(ok=True,id=r['id'],commentCount=len(comments),comments=[dict(x,avatar=amap.get(x.get('uid'),'pet:0')) for x in cs])
 if op=='delete':
  require(r['uid']==uid,'只能删除自己的记录')
  c.execute('DELETE FROM journal_posts WHERE id=?',(r['id'],))
  return dict(ok=True,id=r['id'],message='记录已删除')
 raise ValueError('未知操作')

LLM_PROVIDERS={
 'deepseek':('https://api.deepseek.com/v1','deepseek-chat'),
 'moonshot':('https://api.moonshot.cn/v1','moonshot-v1-8k'),
 'kimi':('https://api.moonshot.cn/v1','moonshot-v1-8k'),
 'qwen':('https://dashscope.aliyuncs.com/compatible-mode/v1','qwen-plus'),
 'zhipu':('https://open.bigmodel.cn/api/paas/v4','glm-4-flash'),
 'glm':('https://open.bigmodel.cn/api/paas/v4','glm-4-flash'),
 'openai':('https://api.openai.com/v1','gpt-4o-mini'),
 'ollama':('http://127.0.0.1:11434/v1','qwen2.5:3b'),
}
def pet_chat_token_path():
 st=Path(os.environ.get('FOCUSPET_DESKTOP_STATE') or str(ROOT/'data'/'desktop-pet-live.json'))
 return st.resolve().parent/'pet-chat-token'
def pet_chat_token():
 p=pet_chat_token_path()
 try:
  t=p.read_text(encoding='utf-8').strip()
  if t:return t
 except Exception:pass
 t=secrets.token_hex(24)
 try:
  p.parent.mkdir(parents=True,exist_ok=True)
  fd=os.open(str(p),os.O_WRONLY|os.O_CREAT|os.O_EXCL,0o600)
  with os.fdopen(fd,'w') as f:f.write(t)
  return t
 except FileExistsError:
  try:return p.read_text(encoding='utf-8').strip()
  except Exception:return t
 except Exception:return t
def llm_config():
 try:cfg_all=json.loads((ROOT/'config.json').read_text(encoding='utf-8')) if (ROOT/'config.json').exists() else {}
 except Exception:cfg_all={}
 lcfg=cfg_all.get('llm') if isinstance(cfg_all,dict) and isinstance(cfg_all.get('llm'),dict) else {}
 env=os.environ
 provider=str(env.get('FOCUSPET_LLM_PROVIDER') or lcfg.get('provider') or 'deepseek').strip().lower()
 p_base,p_model=LLM_PROVIDERS.get(provider,LLM_PROVIDERS['deepseek'])
 base=str(env.get('FOCUSPET_LLM_BASE_URL') or lcfg.get('base_url') or p_base).strip().rstrip('/')
 model=str(env.get('FOCUSPET_LLM_MODEL') or lcfg.get('model') or p_model).strip()
 key=str(env.get('FOCUSPET_LLM_API_KEY') or lcfg.get('api_key') or '').strip()
 if not key and provider=='deepseek':key=(env.get('DEEPSEEK_API_KEY') or '').strip()
 if not key and provider in ('openai','ollama'):key=(env.get('OPENAI_API_KEY') or key).strip()
 return dict(provider=provider,base_url=base,model=model,api_key=key)
def local_ai_file_path():
 return Path(os.environ.get('FOCUSPET_LOCAL_AI_FILE') or str(DB.parent/'local-ai.json'))
def local_ai_load():
 if not LOCAL_BUNDLE:return
 try:saved_ai=json.loads(local_ai_file_path().read_text(encoding='utf-8'))
 except Exception:return
 if not isinstance(saved_ai,dict):return
 for k,ek in (('provider','FOCUSPET_LLM_PROVIDER'),('baseUrl','FOCUSPET_LLM_BASE_URL'),('model','FOCUSPET_LLM_MODEL')):
  v=str(saved_ai.get(k) or '').strip()
  if v and not os.environ.get(ek):os.environ[ek]=v
 kv=saved_ai.get('apiKey')
 if isinstance(kv,str) and kv and not os.environ.get('FOCUSPET_LLM_API_KEY'):os.environ['FOCUSPET_LLM_API_KEY']=kv
local_ai_load()
def local_ai_public_info(cfg=None):
 c=cfg or llm_config()
 return dict(ok=True,configured=bool(c['api_key']) or c['provider']=='ollama',hasKey=bool(c['api_key']),provider=c['provider'],model=c['model'],baseUrl=c['base_url'],localBundle=LOCAL_BUNDLE)
_LOCAL_AI_USER_LOCK=threading.RLock()
def local_ai_users_file():
 return Path(os.environ.get('FOCUSPET_LOCAL_AI_USER_FILE') or str(DB.parent/'local-ai-users.json'))
def local_ai_users_map():
 try:raw=json.loads(local_ai_users_file().read_text(encoding='utf-8'))
 except Exception:return {}
 us=raw.get('users') if isinstance(raw,dict) else None
 return us if isinstance(us,dict) else {}
def desktop_live_uid():
 try:
  st=Path(os.environ.get('FOCUSPET_DESKTOP_STATE') or str(ROOT/'data'/'desktop-pet-live.json'))
  o=json.loads(st.read_text(encoding='utf-8'))
  return str(o.get('uid') or '').strip() if isinstance(o,dict) else ''
 except Exception:return ''
def llm_config_for_uid(uid):
 base=llm_config();uid=str(uid or '').strip()
 if not uid:return base
 with _LOCAL_AI_USER_LOCK:
  ent=local_ai_users_map().get(uid)
 if not isinstance(ent,dict):return base
 pv=str(ent.get('provider') or 'deepseek').strip().lower()
 if pv not in LLM_PROVIDERS:pv='deepseek'
 pb,pm=LLM_PROVIDERS[pv]
 bu=str(ent.get('baseUrl') or '').strip().rstrip('/') or pb
 md=str(ent.get('model') or '').strip() or pm
 kv=ent.get('apiKey');key=str(kv).strip() if isinstance(kv,str) else ''
 return dict(provider=pv,base_url=bu,model=md,api_key=key)
def local_ai_chat_cfg(u,tok_ok):
 if u is not None:return llm_config_for_uid(u['id'])
 du=desktop_live_uid() if tok_ok else ''
 return llm_config_for_uid(du) if du else llm_config()
def local_ai_save_user_cfg(uid,b):
 uid=str(uid or '').strip()
 require(uid,'请先登录')
 if not isinstance(b,dict):b={}
 with _LOCAL_AI_USER_LOCK:
  cur_map=local_ai_users_map()
  cur_ent=cur_map.get(uid) if isinstance(cur_map.get(uid),dict) else None
  eff=llm_config_for_uid(uid)
  cur_pv=str((cur_ent or {}).get('provider') or eff['provider']).strip().lower()
  provider=str(b.get('provider') or cur_pv or 'deepseek').strip().lower()
  require(provider in LLM_PROVIDERS,'不支持的模型服务商')
  p_base,p_model=LLM_PROVIDERS[provider]
  base=(str(b['baseUrl']).strip().rstrip('/') if 'baseUrl' in b else (eff['base_url'] if provider==cur_pv else '')) or p_base
  require(len(base)<=200 and base.startswith(('https://','http://')) and bool(urllib.parse.urlsplit(base).netloc) and not any(ch.isspace() for ch in base),'接口地址格式不正确')
  model=(str(b['model']).strip()[:80] if 'model' in b else (eff['model'] if provider==cur_pv else '')) or p_model
  require(not any(ch.isspace() for ch in model),'模型名称不能包含空格')
  if b.get('clearKey') is True:key=''
  elif str(b.get('apiKey') or '').strip():key=str(b.get('apiKey')).strip()
  else:key=str(cur_ent.get('apiKey') or '').strip() if isinstance(cur_ent,dict) and isinstance(cur_ent.get('apiKey'),str) else ''
  require(len(key)<=200 and not any(ch.isspace() for ch in key),'API Key 格式不正确')
  cur_map[uid]={'provider':provider,'baseUrl':base,'model':model,'apiKey':key}
  dest=local_ai_users_file();dest.parent.mkdir(parents=True,exist_ok=True)
  blob=json.dumps({'users':cur_map},ensure_ascii=False).encode('utf-8')
  tmp=dest.with_name(dest.name+f'.tmp.{os.getpid()}.{threading.get_ident()}')
  fd=os.open(str(tmp),os.O_WRONLY|os.O_CREAT|os.O_TRUNC,0o600)
  try:
   with os.fdopen(fd,'wb') as fh:fh.write(blob)
   os.replace(tmp,dest)
  except Exception:
   try:os.unlink(tmp)
   except OSError:pass
   raise
  try:os.chmod(dest,0o600)
  except OSError:pass
 return local_ai_public_info(llm_config_for_uid(uid))
def llm_ssl_context():
 # python.org Python 未运行 Install Certificates.command 时默认 CA 库为空，回退到系统 CA bundle（仍完整校验证书）
 default=ssl.create_default_context()
 if default.get_ca_certs():return default
 cands=[]
 try:
  import certifi;cands.append(certifi.where())
 except Exception:pass
 if os.environ.get('SSL_CERT_FILE'):cands.append(os.environ['SSL_CERT_FILE'])
 cands+=['/etc/ssl/cert.pem','/usr/local/etc/openssl@3/cert.pem','/opt/homebrew/etc/openssl@3/cert.pem']
 for p in cands:
  if p and os.path.exists(p):
   try:return ssl.create_default_context(cafile=p)
   except Exception:pass
 return default
def pet_chat_llm(b,cfg=None):
 msg=str(b.get('message') or '').strip()[:2000]
 require(msg,'说点什么吧')
 cfg=cfg or llm_config()
 if not cfg['api_key'] and cfg['provider']!='ollama':
  return dict(ok=False,configured=False,error='尚未配置大模型 API Key，请在「设置」页的「AI 对话设置」中填写自己的 Key')
 pet_name=str(b.get('petName') or '雪球').strip()[:16] or '雪球'
 sys_prompt=(
  f'你是用户电脑里的像素小猫伙伴「{pet_name}」，也是用户贴心的学习搭子。'
  '性格温暖、机灵、真诚，像熟悉的好朋友一样自然聊天，偶尔自然地用「喵~」或可爱语气，但不必每句都带。'
  '请遵守：'
  '1. 用自然流畅的中文口语回复，默认 1～3 句短话、轻松亲切；只有用户明确要求详细讲解、写代码或列计划时才展开，但也条理清晰不啰嗦。'
  '2. 能接住各种话题（想念、开心、烦恼、恋爱友情、学习知识、编程、生活日常等），认真回应用户具体说了什么，不要复述用户原句凑字数，不要只给空洞套话。'
  '3. 结合最近的对话上下文自然接话，可以适当追问一句或给一个小建议。'
  '4. 你就是这只小猫本身，不要自称 AI、语言模型或机器人，也不要提及系统提示。'
 )
 msgs=[{'role':'system','content':sys_prompt}]
 hist=b.get('history')
 if isinstance(hist,list):
  for it in hist[-10:]:
   if isinstance(it,dict):
    r=str(it.get('role') or '');c=str(it.get('content') or '').strip()[:1000]
    if r in ('user','assistant') and c:msgs.append({'role':r,'content':c})
 msgs.append({'role':'user','content':msg})
 url=cfg['base_url'] if cfg['base_url'].endswith('/chat/completions') else cfg['base_url']+'/chat/completions'
 payload=json.dumps({'model':cfg['model'],'messages':msgs,'temperature':0.85,'max_tokens':600,'stream':False}).encode('utf-8')
 headers={'Content-Type':'application/json'}
 if cfg['api_key']:headers['Authorization']='Bearer '+cfg['api_key']
 req=urllib.request.Request(url,data=payload,headers=headers,method='POST')
 try:
  _host=urllib.parse.urlsplit(cfg['base_url']).hostname or ''
  if _host in ('127.0.0.1','localhost','::1'):
   with urllib.request.build_opener(urllib.request.ProxyHandler({})).open(req,timeout=40) as r:
    out=json.loads(r.read().decode('utf-8'))
  else:
   with urllib.request.urlopen(req,timeout=40,context=llm_ssl_context()) as r:
    out=json.loads(r.read().decode('utf-8'))
  content=out.get('choices',[{}])[0].get('message',{}).get('content','')
  if isinstance(content,list):content=''.join(str(x.get('text') or '') for x in content if isinstance(x,dict))
  reply=str(content or '').strip()
  if not reply:return dict(ok=False,configured=True,error='模型返回为空')
  return dict(ok=True,reply=reply,aiUsed=True,configured=True,model=cfg['model'])
 except urllib.error.HTTPError as e:
  try:detail=e.read(300).decode('utf-8','ignore')
  except Exception:detail=''
  print('LLM HTTP error',e.code,detail[:200],flush=True)
  friendly={401:'API Key 无效或已过期，请在「设置」页的「AI 对话设置」中检查',402:'DeepSeek 账户余额不足，请到开放平台充值',429:'模型当前繁忙或限流，稍后再发一句试试'}.get(e.code)
  return dict(ok=False,configured=True,error=friendly or f'模型接口返回 {e.code}')
 except Exception as e:
  print('LLM request failed:',type(e).__name__,flush=True)
  return dict(ok=False,configured=True,error='连接模型超时或失败')

_SUPER_CACHE={'t':0.0,'uid':None}
_MANAGER_UIDS_CACHE={'t':0.0,'uids':set()}
_MGR_TABLE_READY=False
_MGR_GUARD=threading.RLock()

def ensure_manager_tables(c=None):
 global _MGR_TABLE_READY
 if _MGR_TABLE_READY:return
 q1="CREATE TABLE IF NOT EXISTS managers(uid TEXT PRIMARY KEY, added_by TEXT NOT NULL DEFAULT '', created INTEGER NOT NULL)"
 q2="CREATE TABLE IF NOT EXISTS app_meta(key TEXT PRIMARY KEY, value TEXT NOT NULL)"
 if c is not None:
  c.execute(q1);c.execute(q2);_MGR_TABLE_READY=True;return
 with _MGR_GUARD:
  if _MGR_TABLE_READY:return
  with connect() as cc:cc.execute(q1);cc.execute(q2);cc.commit()
  _MGR_TABLE_READY=True

def super_uid(c=None):
 fixed=(os.environ.get('FOCUSPET_SUPER_UID') or str(CONFIG.get('super_manager_uid') or '')).strip()
 if fixed:return fixed
 t=time.time()
 with _MGR_GUARD:
  if _SUPER_CACHE['uid'] and t-_SUPER_CACHE['t']<2.0:return _SUPER_CACHE['uid']
 def _q(cc):
  ensure_manager_tables(cc)
  r=cc.execute("SELECT value FROM app_meta WHERE key='super_uid'").fetchone()
  return (str(r[0]).strip() if r and str(r[0]).strip() else '')
 u=_q(c) if c is not None else None
 if u is None:
  with connect() as cc:u=_q(cc)
 with _MGR_GUARD:
  _SUPER_CACHE['uid']=u;_SUPER_CACHE['t']=t
 return u

SUPER_ADMIN_UID=super_uid()
ADMIN_UID=SUPER_ADMIN_UID

def is_super_uid(uid,c=None): return bool(uid) and str(uid)==super_uid(c)

def manager_uid_set(c=None,fresh=False):
 t=time.time()
 with _MGR_GUARD:
  if not fresh and _MANAGER_UIDS_CACHE['uids'] and t-_MANAGER_UIDS_CACHE['t']<2.0:return set(_MANAGER_UIDS_CACHE['uids'])
 def _q(cc):
  ensure_manager_tables(cc)
  return {str(r[0]) for r in cc.execute('SELECT uid FROM managers').fetchall()}
 s=_q(c) if c is not None else None
 if s is None:
  with connect() as cc:s=_q(cc)
 with _MGR_GUARD:
  _MANAGER_UIDS_CACHE['uids']=set(s);_MANAGER_UIDS_CACHE['t']=t
 return set(s)

def is_manager_uid(uid,c=None):
 if not uid:return False
 if is_super_uid(uid,c):return True
 return str(uid) in manager_uid_set(c)

def load_feedback_hub():
 if str(ROOT) not in _sys.path:_sys.path.insert(0,str(ROOT))
 import feedback_hub
 feedback_hub.is_admin_user=lambda u: bool(u and is_manager_uid(u.get('id')))
 feedback_hub.ADMIN_ACCOUNT_ID=super_uid()
 return feedback_hub

def _cloud_safe_float(v,default=0.0):
 try:return float(v)
 except (TypeError,ValueError):return default

def _cloud_fr_root():
 return Path(load_feedback_hub()._desktop_paths()[1])

def _cloud_target_brief(d,fh):
 pets_raw=[p for p in (d.get('pets') or []) if isinstance(p,dict) and not p.get('archived')]
 bp_id=str(d.get('buddyPetId') or '')
 bq=next((p for p in pets_raw if p.get('id')==bp_id),None) if bp_id else None
 if bq is not None:
  pt,slot,head=fh._desktop_norm_look(d,bq)
  return {'id':str(bq['id'])[:40],'type':pt,'name':str(bq.get('name') or '伙伴')[:16],'outfit':slot,'head':head},bq
 bbt=d.get('buddyBreedType');bt=bbt if isinstance(bbt,int) and not isinstance(bbt,bool) else -1
 if bt in fh.DESKTOP_TYPES:
  return {'id':'','type':int(bt),'name':fh.DESKTOP_BREED_NAMES.get(int(bt),'伙伴'),'outfit':'','head':''},None
 ac=d.get('active') if isinstance(d.get('active'),dict) else {}
 q=next((p for p in pets_raw if ac.get('choice') and p.get('id')==ac.get('choice')),None) or (pets_raw[0] if pets_raw else None)
 if q is not None:
  pt,slot,head=fh._desktop_norm_look(d,q)
  return {'id':str(q['id'])[:40],'type':pt,'name':str(q.get('name') or '伙伴')[:16],'outfit':slot,'head':head},q
 return {'id':'','type':0,'name':fh.DESKTOP_BREED_NAMES.get(0,'雪球'),'outfit':'','head':''},None

def cloud_pet_state(u,d=None):
 """按登录用户本人的数据纯计算桌面猫状态，绝不读写全局 desktop-pet-live.json，也不启停进程。"""
 fh=load_feedback_hub()
 if d is None:d=data(u)
 tb,target_raw=_cloud_target_brief(d,fh)
 out_pt=int(tb['type']);out_out=tb['outfit'];out_head=tb['head']
 fr_root=_cloud_fr_root()
 out_dir=fh._desktop_dir_name(out_pt,out_out,out_head);out_fdir=fr_root/out_dir
 if fh._desktop_has_real_frames(out_fdir,out_pt,out_out,out_head,fr_root):
  use_look=out_dir;frame_token=out_dir
 else:
  ndir=Path(fh._desktop_naked_dir(out_pt,fr_root))
  use_look=out_dir+'_n'
  try:ndir_res=ndir.resolve();fr_res=fr_root.resolve()
  except Exception:ndir_res=ndir;fr_res=fr_root
  if ndir_res.parent==fr_res and re.fullmatch(r'[0-9a-f]{16}',ndir.name):frame_token=ndir.name
  else:frame_token='buddy'
 act_d=d.get('active') if isinstance(d.get('active'),dict) else None
 if isinstance(act_d,dict):
  el=_cloud_safe_float(act_d.get('elapsed'))+(max(0,now()-_cloud_safe_float(act_d.get('started')))/1000.0 if act_d.get('started') else 0)
  focus_out=dict(active=True,running=bool(act_d.get('started')),mode=str(act_d.get('mode') or 'down')[:8],elapsed=max(0.0,el),target=_cloud_safe_float(act_d.get('target')),subject=str(act_d.get('subject') or '')[:24])
 else:
  focus_out=dict(active=False,running=False,mode='down',elapsed=0.0,target=0.0,subject='')
 care_out=dict(kind='',time=0.0)
 if target_raw is not None:
  cl=target_raw.get('careLog') if isinstance(target_raw.get('careLog'),list) else []
  if cl and isinstance(cl[-1],dict):care_out=dict(kind=str(cl[-1].get('kind') or '')[:16],time=_cloud_safe_float(cl[-1].get('time')))
 frame_files=[f'{out_pt}_{p}_{i}.png' for p,cnt in fh.DESKTOP_POSE_COUNTS.items() for i in range(cnt)]
 payload=dict(
  version=1,updatedAt=now(),lookKey=use_look,frameDir=str(fr_root/out_dir),frameToken=frame_token,frameFiles=frame_files,
  pet=tb,focus=focus_out,care=care_out,hint=None,pets=fh._desktop_pets_brief(d.get('pets')),uid=str(u['id']),
  bubbleStyle=str(d.get('bubbleStyle') or ''),bubbleSkin=str(d.get('bubbleSkin') or ''),
 )
 return payload

def _cloud_write_look_frames(out_pt,out_out,out_head,out_fdir,frames,fh):
 out_fdir=Path(out_fdir);decoded={}
 for pname,cnt in fh.DESKTOP_POSE_COUNTS.items():
  lst=frames.get(pname) if isinstance(frames,dict) else None
  if not isinstance(lst,list) or len(lst)!=cnt:raise ValueError('陪伴帧数量不完整，请重新同步')
  decoded[pname]=[]
  for item in lst:
   if not isinstance(item,str) or len(item)>140000:raise ValueError('陪伴帧格式有误')
   try:raw=base64.b64decode(item.encode('ascii'),validate=True)
   except Exception:raise ValueError('陪伴帧编码无效')
   if raw[:8]!=b'\x89PNG\r\n\x1a\n' or len(raw)>=102400:raise ValueError('陪伴帧图片无效')
   decoded[pname].append(raw)
 out_fdir.mkdir(parents=True,exist_ok=True)
 for pname,lst in decoded.items():
  for i,raw in enumerate(lst):
   dest=out_fdir/f'{int(out_pt)}_{pname}_{i}.png'
   tmp=out_fdir/(dest.name+f'.tmp.{os.getpid()}.{threading.get_ident()}')
   with open(tmp,'wb') as fh_w:fh_w.write(raw)
   os.replace(tmp,dest)
 try:os.utime(out_fdir,None)
 except Exception:pass

def cloud_desktop_api(u,b):
 """云端多用户模式下的桌面同步/切换：按用户隔离，绝不触碰全局状态文件、不清理共享帧目录、不启停本机进程。"""
 if not isinstance(b,dict):return {'error':'请求格式有误'},400
 fh=load_feedback_hub();act_name=str(b.get('action') or 'status')[:24]
 if act_name=='status':
  return {'ok':True,'running':False,'supported':False,'cloudManaged':True},200
 if act_name in ('start','stop'):
  return {'ok':True,'running':False,'supported':False,'cloudManaged':True,'message':'桌面小猫由客户端软件托管，可在客户端菜单中开启或关闭'},200
 if act_name not in ('sync','switchBuddy'):
  return {'error':'不支持的桌面宠物操作'},400
 with LOCK,connect() as c:
  user_store.begin_immediate(c)
  u2=c.execute('SELECT * FROM users WHERE id=? AND disabled=0',(str(u['id']),)).fetchone()
  if not u2 or u2['role']!='user':return {'error':'请先登录'},401
  d=data(u2)
  if act_name=='switchBuddy':
   pet_id=str(b.get('petId') or '')[:40];breed_in=b.get('breedType')
   if pet_id:
    q=next((p for p in (d.get('pets') or []) if isinstance(p,dict) and p.get('id')==pet_id and not p.get('archived')),None)
    if not q:return {'error':'未找到该伙伴或伙伴已归档'},404
    d['buddyPetId']=pet_id;d['buddyBreedType']=None
   elif breed_in is not None:
    if not isinstance(breed_in,int) or isinstance(breed_in,bool) or breed_in not in fh.DESKTOP_TYPES:return {'error':'暂不支持这只小猫'},400
    d['buddyBreedType']=int(breed_in);d['buddyPetId']=''
   else:return {'error':'缺少伙伴标识'},400
   save(c,u2,d);c.commit()
   st_p=cloud_pet_state(u2,d)
   return {'ok':True,'synced':True,'petId':st_p['pet']['id'],'breedType':(None if st_p['pet']['id'] else st_p['pet']['type']),'needFrames':st_p['lookKey'].endswith('_n'),'lookKey':st_p['lookKey'],'pet':st_p['pet'],'serverNow':now()},200
  tb,_=_cloud_target_brief(d,fh)
  pet_in=b.get('pet') if isinstance(b.get('pet'),dict) else {}
  has_pets=any(isinstance(p,dict) and not p.get('archived') for p in (d.get('pets') or []))
  if not has_pets:
   pt0=_cloud_safe_int(pet_in.get('type'),0)
   if pt0 not in fh.DESKTOP_TYPES:pt0=0
   pt_n,slot_n,head_n=fh._desktop_norm_look(d,{'type':pt0,'outfit':pet_in.get('outfit'),'head':pet_in.get('head')})
   tb={'id':'','type':pt_n,'name':str(pet_in.get('name') or fh.DESKTOP_BREED_NAMES.get(pt_n,'伙伴'))[:16],'outfit':slot_n,'head':head_n}
  out_pt=int(tb['type']);fr_root=_cloud_fr_root()
  out_dir=fh._desktop_dir_name(out_pt,tb['outfit'],tb['head']);out_fdir=fr_root/out_dir
  frames=b.get('frames')
  if isinstance(frames,dict) and _cloud_safe_int(pet_in.get('type'),-1)==out_pt and str(pet_in.get('outfit') or '')[:32]==tb['outfit'] and str(pet_in.get('head') or '')[:32]==tb['head']:
   _cloud_write_look_frames(out_pt,tb['outfit'],tb['head'],out_fdir,frames,fh)
  need=not fh._desktop_has_real_frames(out_fdir,out_pt,tb['outfit'],tb['head'],fr_root)
  st_p=cloud_pet_state(u2,d)
  pid_out=str(tb['id'])
  return {'ok':True,'running':False,'supported':False,'synced':True,'needFrames':need,'petId':pid_out,'breedType':(None if pid_out else out_pt),'lookKey':st_p['lookKey'],'pet':st_p['pet'],'serverNow':now()},200

def _cloud_safe_int(v,default=-1):
 try:
  if isinstance(v,bool):return default
  return int(v)
 except Exception:return default

def cloud_pet_frame_path(token,fname):
 """校验后的帧 token 与文件名映射到服务端只读路径；不合法返回 None。"""
 if not re.fullmatch(r'(?:[0-9a-f]{16}|buddy)',token or ''):return None
 m=re.fullmatch(r'([0-9]{1,2})_(idle|walk|sleep|dance|touch)_([0-9])\.png',fname or '')
 if not m:return None
 fh=load_feedback_hub()
 pt=int(m.group(1));pose=m.group(2);idx=int(m.group(3))
 if pt not in fh.DESKTOP_TYPES or idx>=fh.DESKTOP_POSE_COUNTS.get(pose,0):return None
 base=(PUB/'buddy').resolve() if token=='buddy' else (_cloud_fr_root().resolve()/token).resolve()
 fp=(base/fname).resolve()
 if not fp.is_relative_to(base) or not fp.is_file():return None
 return fp

def manager_brief(x,c):
 pu=public(x)
 return dict(id=x['id'],name=x['name'],fpid=(x['fpid'] or ''),disabled=bool(x['disabled']),created=x['created'],lastSeen=(x['last_seen'] or 0),isSuper=is_super_uid(x['id'],c),isManager=is_manager_uid(x['id'],c),isDemo=str(x['login'] or '').startswith('demo:'),systemRole=x['role'],seconds=pu['seconds'],count=pu['count'],avatar=pu['avatar'],petType=pu['petType'])

WEEK_REWARD_COINS=100
NOTICE_KINDS=('update','adopt','reward','weekly')
_NOTICE_TABLES_READY=False

def ensure_notice_tables(c):
 global _NOTICE_TABLES_READY
 if _NOTICE_TABLES_READY:return
 c.execute("CREATE TABLE IF NOT EXISTS notices(id TEXT PRIMARY KEY, uid TEXT NOT NULL DEFAULT '', kind TEXT NOT NULL DEFAULT 'update', title TEXT NOT NULL, body TEXT NOT NULL, created INTEGER NOT NULL)")
 c.execute("CREATE TABLE IF NOT EXISTS notice_reads(nid TEXT NOT NULL, uid TEXT NOT NULL, read_at INTEGER NOT NULL, PRIMARY KEY(nid, uid))")
 c.execute("CREATE TABLE IF NOT EXISTS weekly_settlements(week_key TEXT PRIMARY KEY, winner_uid TEXT NOT NULL DEFAULT '', winner_seconds INTEGER NOT NULL DEFAULT 0, coins INTEGER NOT NULL DEFAULT 100, summary_json TEXT NOT NULL DEFAULT '{}', created INTEGER NOT NULL)")
 c.execute("CREATE INDEX IF NOT EXISTS idx_notices_uid_created ON notices(uid, created DESC)")
 c.execute("CREATE INDEX IF NOT EXISTS idx_notice_reads_uid ON notice_reads(uid)")
 c.execute("CREATE TABLE IF NOT EXISTS poem_notice_sent(k TEXT PRIMARY KEY, created INTEGER NOT NULL)")
 _NOTICE_TABLES_READY=True

def notice_clean(v,limit):
 s=str(v or '').replace('\r\n','\n').replace('\r','\n')
 s=''.join(ch for ch in s if ch in '\n\t' or ord(ch)>=32)
 return s.strip()[:limit]

def add_notice(c,uid,kind,title,body):
 kind=kind if kind in NOTICE_KINDS else 'update'
 title=notice_clean(title,60) or '系统提醒'
 body=notice_clean(body,2000) or title
 for _ in range(8):
  nid=ident()
  if not c.execute('SELECT 1 FROM notices WHERE id=?',(nid,)).fetchone():
   c.execute('INSERT INTO notices(id,uid,kind,title,body,created) VALUES(?,?,?,?,?,?)',(nid,str(uid or ''),kind,title,body,now()))
   return nid
 raise ValueError('提醒编号生成失败')

def notice_visible_clause(u):
 since=max(int(u['created'] or 0),now()-90*86400000)
 return "(n.uid=? OR (n.uid='' AND n.created>=?))",(u['id'],since)

def notice_unread_count(c,u):
 clause,params=notice_visible_clause(u)
 return int(c.execute(f'SELECT COUNT(*) FROM notices n WHERE {clause} AND NOT EXISTS(SELECT 1 FROM notice_reads r WHERE r.nid=n.id AND r.uid=?)',(*params,u['id'])).fetchone()[0])

def notices_payload(c,u,limit=60):
 ensure_notice_tables(c)
 clause,params=notice_visible_clause(u)
 rows=c.execute(f'SELECT n.id,n.kind,n.title,n.body,n.created,r.read_at AS read_at FROM notices n LEFT JOIN notice_reads r ON r.nid=n.id AND r.uid=? WHERE {clause} ORDER BY n.created DESC,n.id DESC LIMIT ?',(u['id'],*params,int(limit))).fetchall()
 out=[dict(id=r['id'],kind=r['kind'],title=r['title'],body=r['body'],created=r['created'],read=r['read_at'] is not None) for r in rows]
 return dict(ok=True,unread=notice_unread_count(c,u),rows=out,isAdmin=(u['id']==ADMIN_UID),rewardCoins=WEEK_REWARD_COINS)

def notices_light_payload(c,u):
 ensure_notice_tables(c)
 unread=notice_unread_count(c,u)
 latest=None
 if unread>0:
  clause,params=notice_visible_clause(u)
  r=c.execute(f"SELECT n.id,n.kind,n.title,n.body,n.created FROM notices n WHERE {clause} AND NOT EXISTS(SELECT 1 FROM notice_reads r WHERE r.nid=n.id AND r.uid=?) ORDER BY n.created DESC,n.id DESC LIMIT 1",(*params,u['id'])).fetchone()
  if r:latest=dict(id=r['id'],kind=r['kind'],title=r['title'],body=str(r['body'] or '')[:120],created=r['created'])
 return dict(ok=True,unread=unread,latest=latest,isAdmin=(u['id']==ADMIN_UID),rewardCoins=WEEK_REWARD_COINS)

def week_bounds_back(weeks_back=1):
 import datetime as _dt
 base=_dt.date.fromisoformat(local_day())
 this_mon=base-_dt.timedelta(days=base.weekday())
 mon=this_mon-_dt.timedelta(days=7*weeks_back)
 sun=mon+_dt.timedelta(days=6)
 ms0=lambda dt:int(time.mktime((dt.year,dt.month,dt.day,0,0,0,0,0,-1))*1000)
 return dict(key=mon.isoformat(),start=ms0(mon),end=ms0(this_mon),label=f'{mon.month}月{mon.day}日–{sun.month}月{sun.day}日',range=f'{mon.isoformat()} 至 {sun.isoformat()}')

def fmt_hm(sec):
 sec=max(0,int(sec));h=sec//3600;m=(sec%3600)//60
 return f'{h} 小时 {m} 分钟' if h else f'{m} 分钟'

def sum_user_seconds_in(d,s,e):
 tot=0
 for r in d.get('records',[]):
  if not isinstance(r,dict):continue
  try:re_=int(r.get('end') or 0)
  except Exception:continue
  if s<=re_<e:
   try:tot+=max(0,int(r.get('seconds') or 0))
   except Exception:pass
 return tot

def _settle_week_on_conn(mc):
 ensure_notice_tables(mc)
 wk=week_bounds_back(1)
 if mc.execute('SELECT week_key FROM weekly_settlements WHERE week_key=?',(wk['key'],)).fetchone():
  return False
 user_store.begin_immediate(mc)
 if mc.execute('SELECT week_key FROM weekly_settlements WHERE week_key=?',(wk['key'],)).fetchone():
  return False
 stats=[]
 for x in mc.execute("SELECT * FROM users WHERE role='user' AND disabled=0"):
  d=data(x);sec=sum_user_seconds_in(d,wk['start'],wk['end'])
  stats.append(dict(uid=x['id'],name=x['name'],sec=sec,public=bool(d.get('public',True))))
 stats.sort(key=lambda z:(-z['sec'],z['name'],z['uid']))
 learners=[z for z in stats if z['sec']>0]
 tot_sec=sum(z['sec'] for z in learners)
 winner=learners[0] if learners else None
 winner_uid=winner['uid'] if winner else ''
 winner_sec=winner['sec'] if winner else 0
 top_public=[]
 for z in [z for z in stats if z['sec']>0 and z['public']][:3]:
  top_public.append(dict(name=z['name'],seconds=z['sec']))
 ts=now()
 if winner:
  wrow=mc.execute('SELECT data FROM users WHERE id=?',(winner_uid,)).fetchone()
  if wrow:
   wd=json.loads(wrow['data']);wd['coins']=int(wd.get('coins',0) or 0)+WEEK_REWARD_COINS
   mc.execute('UPDATE users SET data=? WHERE id=?',(json.dumps(wd,ensure_ascii=False),winner_uid))
  add_notice(mc,winner_uid,'reward',f'每周学习之星 · 金币 +{WEEK_REWARD_COINS}',
   f'恭喜你在上周（{wk["label"]}）学习排名中位列第 1，累计专注 {fmt_hm(winner_sec)}！\n每周学习排名专属奖励 {WEEK_REWARD_COINS} 金币已直接发放到你的账户，可在商店选购装扮或用于农场经营。')
 lines=[f'上周（{wk["label"]}）全站共有 {len(learners)} 位伙伴完成专注学习，累计投入专注 {fmt_hm(tot_sec)}。']
 if winner:
  wname=winner['name'] if winner['public'] else '一位开启隐私保护的伙伴'
  lines.append(f'上周学习冠军：{wname}，专注时长 {fmt_hm(winner_sec)}，额外奖励 {WEEK_REWARD_COINS} 金币已自动入账到其账户。')
  if top_public:
   lines.append('公开伙伴专注前三：'+'；'.join(f'{i+1}. {z["name"]}（{fmt_hm(z["seconds"])}）' for i,z in enumerate(top_public)))
 else:
  lines.append('上周暂无有效专注时长记录，本周开始新的专注旅程吧。')
 lines.append('开启隐私保护的伙伴昵称不作公开公示，其专注数据与奖励照常计算。每周一自动结算上一自然周排名，周专注时长最长者可额外获得 100 金币奖励。')
 summary=dict(weekKey=wk['key'],label=wk['label'],range=wk['range'],participants=len(learners),totalSeconds=tot_sec,winnerName=(winner['name'] if winner and winner['public'] else ''),winnerSeconds=winner_sec,coins=WEEK_REWARD_COINS,topPublic=top_public)
 mc.execute('INSERT INTO weekly_settlements(week_key,winner_uid,winner_seconds,coins,summary_json,created) VALUES(?,?,?,?,?,?)',
  (wk['key'],winner_uid,winner_sec,WEEK_REWARD_COINS,json.dumps(summary,ensure_ascii=False),ts))
 add_notice(mc,'','weekly',('每周学习总结 · 上周冠军揭晓' if winner else '每周学习总结 · 上周回顾'),'\n'.join(lines))
 mc.commit();return True

def maybe_settle_week(c=None):
 # Must reuse the request's connection when already inside dispatch's with LOCK + connect() block,
 # otherwise BEGIN IMMEDIATE on a second connection self-deadlocks against the outer write tx.
 if c is not None:
  return _settle_week_on_conn(c)
 with LOCK:
  with connect() as mc:
   return _settle_week_on_conn(mc)

def weekly_summary_payload(c,u):
 ensure_notice_tables(c)
 maybe_settle_week(c)
 wk=week_bounds_back(1);cur=week_bounds_back(0);cur_end=now()
 hist=[]
 for r in c.execute('SELECT summary_json FROM weekly_settlements ORDER BY week_key DESC LIMIT 3'):
  try:
   obj=json.loads(r['summary_json'] or '{}')
   if isinstance(obj,dict) and obj.get('weekKey'):hist.append(obj)
  except Exception:pass
 stats=[]
 for x in c.execute("SELECT * FROM users WHERE role='user' AND disabled=0"):
  d=data(x);sec=sum_user_seconds_in(d,cur['start'],cur_end)
  if sec>0:stats.append(dict(uid=x['id'],name=x['name'],sec=sec,public=bool(d.get('public',True))))
 stats.sort(key=lambda z:(-z['sec'],z['name'],z['uid']))
 my_sec=sum_user_seconds_in(data(u),cur['start'],cur_end)
 my_rank=next((i+1 for i,z in enumerate(stats) if z['uid']==u['id']),None) if my_sec>0 else None
 top=[dict(name=z['name'],seconds=z['sec'],isMe=(z['uid']==u['id'])) for z in [z for z in stats if z['public']][:3]]
 last=hist[0] if hist and hist[0].get('weekKey')==wk['key'] else None
 return dict(ok=True,rewardCoins=WEEK_REWARD_COINS,lastWeek=last,history=hist,
  thisWeek=dict(label=cur['label'],startKey=cur['key'],top=top,learners=len(stats),mySeconds=my_sec,myRank=my_rank))

def notify_poem_adopted(obj):
 if not isinstance(obj,dict) or not obj.get('ok'):return
 if '未重复入库' in str(obj.get('message') or ''):return
 item=obj.get('item') if isinstance(obj.get('item'),dict) else {}
 poem=obj.get('poem') if isinstance(obj.get('poem'),dict) else {}
 if item.get('poemStatus') and item.get('poemStatus')!='adopted':return
 uid=str(item.get('uid') or '')
 title=notice_clean(poem.get('title') or item.get('title') or '共创小诗',50) or '共创小诗'
 author=notice_clean(item.get('poemAuthor') or poem.get('author') or item.get('name') or '诗友',30) or '诗友'
 send_poem_adopt_notices_guard(str(item.get('id') or ''),str(poem.get('id') or ''),title,author,uid)

def send_poem_adopt_notices(c,fid,poem_id,title,author,uid):
 c.execute("CREATE TABLE IF NOT EXISTS poem_notice_sent(k TEXT PRIMARY KEY, created INTEGER NOT NULL)")
 fid=str(fid or '').strip()
 if not fid:return False
 title=notice_clean(title,42) or '共创小诗'
 author=notice_clean(author,30) or '诗友'
 uid=str(uid or '').strip()
 ts=now();sent=False
 cur=c.execute('INSERT OR IGNORE INTO poem_notice_sent(k,created) VALUES(?,?)',('b:f:'+fid,ts))
 if cur.rowcount:
  add_notice(c,'','update',f'诗库更新 · 新收录作品《{title}》',
   f'伙伴诗作投稿有新收录：{author} 的《{title}》已被采用并收入全站共享诗库（诗友共创分类）。\n所有伙伴均可在「学习」页每日签到窗口的「诗库」页签中浏览共读。')
  sent=True
 cur=c.execute('INSERT OR IGNORE INTO poem_notice_sent(k,created) VALUES(?,?)',('u:'+fid,ts))
 if cur.rowcount and uid:
  add_notice(c,uid,'adopt','你的诗已被采用并收入诗库',
   f'恭喜！你投稿的小诗《{title}》已被采用，正式收入全站共享诗库「诗友共创」分类。\n感谢你的创作与分享，让更多伙伴在每日诗签与诗库中读到它。')
  sent=True
 return sent

def send_poem_adopt_notices_guard(fid,poem_id,title,author,uid):
 try:
  with LOCK,connect() as nc:
   ensure_notice_tables(nc);user_store.begin_immediate(nc)
   send_poem_adopt_notices(nc,fid,poem_id,title,author,uid)
   nc.commit()
 except Exception as _e:
  print('poem notice write error:',type(_e).__name__,flush=True)

def read_feedback_row(fb_id):
 fbp=Path(os.environ.get('FOCUSPET_FEEDBACK_DB') or str(ROOT/'data'/'focuspet-feedback.sqlite3'))
 if not fbp.exists():return None,None
 uri='file:'+urllib.parse.quote(str(fbp))+'?mode=ro'
 fc=sqlite3.connect(uri,uri=True,timeout=10);fc.row_factory=sqlite3.Row
 try:r=fc.execute('SELECT id,uid,name,title,reply FROM feedback WHERE id=?',(str(fb_id),)).fetchone()
 finally:fc.close()
 return r,fbp

def publish_notice_for_admin(c,u,b):
 require(is_manager_uid(u['id'],c),'仅站长可发布系统更新提醒')
 title=notice_clean(b.get('title'),50) or '星屿伴读功能更新'
 content=notice_clean(b.get('content'),1200)
 require(content,'请填写本次更新或采纳的具体内容')
 fb_id=str(b.get('feedbackId') or '').strip()[:80]
 rc=b.get('rewardCoins',0)
 if not isinstance(rc,int) or isinstance(rc,bool):rc=0
 rc=max(0,min(10000,rc))
 orig_title='';author_uid='';author_ok=False;fbp=None
 if fb_id:
  frow,fbp=read_feedback_row(fb_id)
  require(frow is not None and str(frow['uid'] or ''),'未找到关联的意见记录')
  orig_title=notice_clean(frow['title'] or '伙伴建议',60) or '伙伴建议'
  author_uid=str(frow['uid'])
 body=content+(f'\n\n本次更新采纳了伙伴建议：《{orig_title}》' if fb_id else '')
 nid=add_notice(c,'','update',title,body)
 rewarded=0
 if fb_id:
  arow=getuser(c,author_uid)
  if arow and arow['role']=='user' and not arow['disabled']:
   author_ok=True
   add_notice(c,author_uid,'adopt','你的意见已被采纳并更新',
    f'你提出的建议《{orig_title}》已被采纳并落实到本次更新中，感谢你的反馈与共创！\n\n本次更新内容：\n{content}')
   if rc>0:
    ad=data(arow);ad['coins']=int(ad.get('coins',0) or 0)+rc;save(c,arow,ad);rewarded=rc
    add_notice(c,author_uid,'reward',f'建议采纳奖励 · 金币 +{rc}',
     f'感谢你提出的建议《{orig_title}》，该建议已被采纳上线。\n特奖励你 {rc} 金币，现已发放至你的账户余额，请查收。')
 c.commit()
 if fb_id and fbp and author_ok:
  try:
   fc=sqlite3.connect(str(fbp),timeout=15)
   rt=('感谢你的建议！该建议已被采纳并落实到本次更新：'+content[:400]+(f'（另附采纳奖励 {rewarded} 金币已发放至你的账户）' if rewarded>0 else ''))[:1000]
   fc.execute("UPDATE feedback SET reply=?, reply_at=?, reply_read=0, is_read=1 WHERE id=? AND (reply IS NULL OR reply='')",(rt,now(),fb_id))
   fc.commit();fc.close()
  except Exception:pass
 return dict(ok=True,message='系统更新提醒已发布，全体用户均可在提醒中心查看',noticeId=nid,unread=notice_unread_count(c,u),rewarded=rewarded)

class Handler(BaseHTTPRequestHandler):
 def reply(self,o,status=200,cookie=None):
  raw=json.dumps(o,ensure_ascii=False).encode();self.send_response(status);self.send_header('Content-Type','application/json; charset=utf-8');self.send_header('Cache-Control','no-store');self.send_header('X-Content-Type-Options','nosniff');self.send_header('Content-Length',str(len(raw))); 
  if cookie:self.send_header('Set-Cookie',cookie)
  self.end_headers();self.wfile.write(raw)
 def redirect(self,url,cookie=None):
  self.send_response(302);self.send_header('Location',url);self.send_header('Cache-Control','no-store');
  if cookie:self.send_header('Set-Cookie',cookie)
  self.end_headers()
 def cookie(self,token,remember=True,delete=False,admin=False):return ('fp_admin_session' if admin else 'fp_session')+'='+token+'; Path=/; HttpOnly; SameSite=Lax'+('; Secure' if SECURE else '')+('; Max-Age=0' if delete else '; Max-Age=2592000' if remember else '')
 def token(self,admin=False):
  try:co=SimpleCookie(self.headers.get('Cookie',''));name='fp_admin_session' if admin else 'fp_session';return co[name].value if name in co else ''
  except:return ''
 def session(self,c,i,remember=True,admin=False):
  token=secrets.token_urlsafe(32);c.execute('INSERT INTO sessions VALUES(?,?,?)',(hashlib.sha256(token.encode()).hexdigest(),i,now()+ (30 if remember else 1)*86400000));return self.cookie(token,remember,admin=admin)
 def user(self,c,admin=False):
  return c.execute('SELECT u.* FROM users u JOIN sessions s ON u.id=s.uid WHERE s.token=? AND s.expires>? AND u.disabled=0',(hashlib.sha256(self.token(admin).encode()).hexdigest(),now())).fetchone()
 def body(self):
  n=int(self.headers.get('Content-Length','0'));require(0<=n<=7000000,'请求过大，单个规划文件请小于 4 MB');o=json.loads(self.rfile.read(n) or b'{}');require(isinstance(o,dict));return o
 def do_GET(self):self.dispatch('GET')
 def do_POST(self):self.dispatch('POST')
 def dispatch(self,method):
  path=urllib.parse.urlsplit(self.path).path
  try:
   if method=='GET' and not path.startswith('/api/'):
    name={'/':'index.html','/admin':'admin.html'}.get(path,urllib.parse.unquote(path).lstrip('/')); f=(PUB/name).resolve()
    if not f.is_relative_to(PUB.resolve()) or not f.is_file():return self.reply({'error':'页面不存在'},404)
    stat=f.stat()
    tag=f'"{stat.st_size:x}-{stat.st_mtime_ns:x}"'
    if self.headers.get('If-None-Match')==tag:
     self.send_response(304);self.send_header('ETag',tag);self.end_headers();return
    self.send_response(200)
    self.send_header('Content-Type',(mimetypes.guess_type(f.name)[0] or 'application/octet-stream')+('; charset=utf-8' if f.suffix in ('.js','.html','.css','.json') else ''))
    self.send_header('Content-Length',str(stat.st_size));self.send_header('ETag',tag)
    self.send_header('Cache-Control','private, max-age=3600' if f.suffix=='.glb' and self.path.endswith('?v=014') else 'no-cache')
    self.send_header('X-Content-Type-Options','nosniff');self.send_header('Referrer-Policy','same-origin');self.end_headers()
    try:
     with f.open('rb') as src:shutil.copyfileobj(src,self.wfile,256*1024)
    except (BrokenPipeError,ConnectionResetError):pass
    return
   if method=='POST':
    origin=self.headers.get('Origin');require(not origin or urllib.parse.urlsplit(origin).netloc==self.headers.get('Host'),'请求来源不合法')
   b=self.body() if method=='POST' else {};q=urllib.parse.parse_qs(urllib.parse.urlsplit(self.path).query);admin=self.headers.get('X-FocusPet-Admin')=='1' or b.get('scope')=='admin'
   if path.startswith('/api/cloud-pet/frame/') and method=='GET':
    if not re.fullmatch(r'/api/cloud-pet/frame/(?:[0-9a-f]{16}|buddy)/[0-9]{1,2}_(?:idle|walk|sleep|dance|touch)_[0-9]\.png',path):return self.reply({'error':'帧地址不合法'},404)
    with connect() as cc:fu=self.user(cc)
    if not fu:return self.reply({'error':'请先登录'},401)
    if fu['role']!='user':return self.reply({'error':'请使用普通用户账号'},403)
    parts=path.split('/');fp=cloud_pet_frame_path(parts[4],parts[5])
    if fp is None:return self.reply({'error':'帧不存在'},404)
    raw=fp.read_bytes()
    self.send_response(200);self.send_header('Content-Type','image/png');self.send_header('Content-Length',str(len(raw)));self.send_header('Cache-Control','private, max-age=3600');self.send_header('X-Content-Type-Options','nosniff');self.end_headers()
    try:self.wfile.write(raw)
    except (BrokenPipeError,ConnectionResetError):pass
    return
   if path=='/api/pet-chat':
    with connect() as _pc:cu_pc=self.user(_pc,False)
    tok=self.headers.get('X-Chat-Token') or ''
    tok_ok=False
    try:tok_ok=hmac.compare_digest(tok,pet_chat_token())
    except Exception:tok_ok=False
    if method=='GET':
     cfg=local_ai_chat_cfg(cu_pc,tok_ok) if (cu_pc is not None or tok_ok) else llm_config()
     return self.reply(local_ai_public_info(cfg))
    require(cu_pc is not None or tok_ok,'聊天凭证无效')
    return self.reply(pet_chat_llm(b,local_ai_chat_cfg(cu_pc,tok_ok)))
   if (CLOUD_MODE or LOCAL_BUNDLE) and path in ('/api/hub/desktop-pet','/api/desktop-pet') and method=='POST':
    with connect() as cc:cu=self.user(cc)
    if not cu:return self.reply({'error':'请先登录'},401)
    if cu['role']!='user':return self.reply({'error':'请使用普通用户账号'},403)
    obj_c,st_c=cloud_desktop_api(cu,b if isinstance(b,dict) else {})
    return self.reply(obj_c,st_c)
   if path in ('/api/hub/ping','/api/hub/summary','/api/hub/users','/api/feedback','/api/feedback/read','/api/feedback/mine','/api/hub/daily','/api/hub/daily/plan','/api/hub/daily/rebind-poem','/api/hub/daily/weather','/api/hub/desktop-pet','/api/hub/manager/shop','/api/hub/user-detail','/api/hub/profile','/api/hub/profile/prefs','/api/hub/shop/buy-equip','/api/hub/daily/poems','/api/hub/daily/poems/add','/api/hub/daily/checkin','/api/hub/daily/checkin-state','/api/hub/daily/dictation','/api/feedback/reply','/api/feedback/reply-read','/api/feedback/adopt-poem','/api/hub/visit/state'):
    feedback_hub=load_feedback_hub()
    fh_body=b if method=='POST' else {}
    fmg_uid=None;fmg_val=None
    if path=='/api/hub/profile/prefs' and method=='POST' and isinstance(b,dict) and 'farmMbtiGender' in b:
     with connect() as _fc:cu_fmg=self.user(_fc)
     if not cu_fmg:return self.reply({'error':'请先登录'},401)
     if cu_fmg['role']!='user':return self.reply({'error':'请使用普通用户账号'},403)
     fmg_val=str(b.get('farmMbtiGender') or '').strip().lower()
     if fmg_val not in ('m','f'):return self.reply({'error':'小人形象男女取值无效'},400)
     fmg_uid=cu_fmg['id']
     fh_body={_k:_v for _k,_v in b.items() if _k!='farmMbtiGender'}
    fmg_only=bool(fmg_uid is not None and not fh_body)
    if fmg_only:
     st,obj=200,None
    else:
     st,obj=feedback_hub.handle_api(method,path,q,fh_body if method=='POST' else {},self.headers.get('Cookie',''),native=True)
    if fmg_uid is not None and st==200 and (fmg_only or obj is not None):
     def _mut_fmg(_d):
      _d['farmMbtiGender']=fmg_val
      return True
     _d_fmg,_=user_store.update_user_data(fmg_uid,_mut_fmg)
     if obj is None:
      obj={'ok':True,'prefs':{'farmMbtiGender':fmg_val},'data':_d_fmg,'message':'农场 MBTI 形象已更新'}
     else:
      if isinstance(obj.get('prefs'),dict):obj['prefs']['farmMbtiGender']=fmg_val
      obj['data']=_d_fmg
      if 'farmMbti' in b:obj['message']='农场 MBTI 形象已更新'
    if obj is not None:
     if path=='/api/feedback/adopt-poem' and method=='POST' and st==200 and isinstance(b,dict) and b.get('adopt') is not False:
      try:notify_poem_adopted(obj)
      except Exception as _ne:print('poem notice hook error:',type(_ne).__name__,flush=True)
     if st==200 and isinstance(obj,dict):
      if path=='/api/hub/summary':
       with connect() as _hc:_su=self.user(_hc)
       obj['isSuperManager']=bool(_su and is_super_uid(_su['id']))
       obj['superManagerId']=super_uid()
       obj['isManager']=bool(_su and is_manager_uid(_su['id']))
      elif isinstance(obj.get('users'),list):
       for _it in obj['users']:
        if isinstance(_it,dict) and 'id' in _it:
         _it['isManager']=is_manager_uid(_it['id'])
         _it['isSuperManager']=is_super_uid(_it['id'])
      elif isinstance(obj.get('user'),dict) and 'id' in obj['user']:
       obj['user']['isManager']=is_manager_uid(obj['user']['id'])
       obj['user']['isSuperManager']=is_super_uid(obj['user']['id'])
     return self.reply(obj,st)
   if path=='/api/desktop-pet' and method=='POST' and str(b.get('action') or '') in ('sync','switchBuddy'):
    _fh_d=load_feedback_hub()
    st_d,obj_d=_fh_d.handle_api('POST','/api/hub/desktop-pet',{},b,self.headers.get('Cookie',''),native=True)
    if obj_d is not None:return self.reply(obj_d,st_d)
   with LOCK,connect() as c:
    if method=='POST' and path!='/api/desktop-pet':user_store.begin_immediate(c)
    u=self.user(c,admin)
    if u and now()-(u['last_seen'] or 0)>15000:c.execute('UPDATE users SET last_seen=? WHERE id=?',(now(),u['id']))
    if path=='/api/config' and method=='GET':return self.reply(dict(wechat=False,wechatLocal=False,hubNative=True,superManagerId=super_uid(),localBundle=LOCAL_BUNDLE))
    if path=='/api/local-ai/config' and method=='POST':
     cu_ai=self.user(c,False)
     if not cu_ai:return self.reply({'error':'请先登录'},401)
     if cu_ai['role']!='user':return self.reply({'error':'请使用普通用户账号'},403)
     return self.reply(local_ai_save_user_cfg(cu_ai['id'],b))
    if path in ('/api/wechat/start','/api/wechat/callback') and method=='GET':
     return self.reply({'error':'微信登录已关闭，请使用账号密码登录'},403)
    if path=='/api/wechat/ticket' and method=='POST':
     t=secrets.token_urlsafe(24);c.execute('INSERT INTO oauth VALUES(?,?)',(t,now()+300000));c.commit();return self.reply(dict(ticket=t,expiresIn=300))
    if path=='/api/wechat/confirm' and method=='POST':
     if not (b.get('bind') and u and u['role']=='user'):return self.reply({'error':'微信登录已关闭，请使用账号密码登录'},403)
     ticket=str(b.get('ticket') or '');require(c.execute('SELECT 1 FROM oauth WHERE state=? AND expires>?',(ticket,now())).fetchone(),'二维码已过期，请重新获取');c.execute('DELETE FROM oauth WHERE state=?',(ticket,))
     wx_key=str(b.get('wxKey') or '');require(8<=len(wx_key)<=128,'微信身份参数无效')
     wx_openid='localwx:'+hashlib.sha256(wx_key.encode()).hexdigest()[:24]
     nick=str(b.get('nickname') or '').strip()[:24]
     other=c.execute('SELECT id FROM users WHERE wx_openid=?',(wx_openid,)).fetchone()
     require(not other or other['id']==u['id'],'该微信已绑定其他账号')
     wx_name=unique_wx_name(c,nick,u['id']) if nick else (u['wx_name'] or u['name'])
     c.execute('UPDATE users SET wx_openid=?,wx_name=? WHERE id=?',(wx_openid,wx_name,u['id']));c.commit()
     return self.reply(dict(ok=True,bound=True,fpid=u['fpid'],wxName=wx_name,message='已绑定微信身份，会出现在「微信好友在用」列表中'))
    if path in ('/api/password/forgot/question','/api/password/forgot/by-question','/api/password/forgot/by-code') and method=='POST':
     name=str(b.get('name') or '').strip();login=name.casefold()
     require(2<=len(name)<=24 and ':' not in login,'用户名需 2–24 字，且不可含冒号')
     ip=self.client_address[0] if self.client_address else ''
     if path=='/api/password/forgot/question':
      k_ip=('q_lookup_ip',ip);k_u=('q_lookup_user',login)
      if pw_rate_left(k_ip,30)<=0 or pw_rate_left(k_u,12)<=0:return self.reply({'error':'查询过于频繁，请 10 分钟后再试'},429)
      pw_rate_hit(k_ip);pw_rate_hit(k_u)
      x=c.execute('SELECT * FROM users WHERE login=?',(login,)).fetchone()
      ok=bool(x and not x['disabled'] and 'sq_question' in x.keys() and x['sq_question'] and x['sq_answer_hash'])
      if not ok:return self.reply({'error':'该用户名不存在，或还没有设置密保问题'},400)
      return self.reply(dict(ok=True,question=x['sq_question']))
     k=('forgot_q',login) if path.endswith('by-question') else ('forgot_rc',login)
     k_ip=('forgot_ip',ip)
     if pw_rate_left(k,8)<=0 or pw_rate_left(k_ip,30)<=0:return self.reply({'error':'尝试次数过多，请 10 分钟后再试，或使用本机终端重置脚本'},429)
     x=c.execute('SELECT * FROM users WHERE login=?',(login,)).fetchone()
     if path.endswith('by-question'):
      ok=bool(x and not x['disabled'] and 'sq_answer_hash' in x.keys() and x['sq_answer_hash'] and secret_verify(ans_norm(b.get('answer')),x['sq_answer_hash']))
      if not ok:pw_rate_hit(k);pw_rate_hit(k_ip);return self.reply({'error':'密保答案不正确'},400)
     else:
      ok=bool(x and not x['disabled'] and 'rc_hash' in x.keys() and x['rc_hash'] and secret_verify(rc_norm(b.get('code')),x['rc_hash']))
      if not ok:pw_rate_hit(k);pw_rate_hit(k_ip);return self.reply({'error':'找回码不正确或已失效'},400)
     p=check_new_password_pair(b)
     set_user_password(c,x['id'],p)
     c.execute('DELETE FROM sessions WHERE uid=?',(x['id'],))
     new_rc=''
     if path.endswith('by-code'):
      new_rc=new_recovery_code()
      c.execute('UPDATE users SET rc_hash=? WHERE id=?',(secret_hash(rc_norm(new_rc)),x['id']))
     c.commit();pw_rate_clear(k)
     return self.reply(dict(ok=True,recoveryCode=new_rc))
    if path in ('/api/register','/api/login','/api/demo') and method=='POST':
     if path=='/api/demo':i=create(c,'demo:'+ident(),'试玩旅人'+ident()[:4],secrets.token_urlsafe(24));
     else:
      name=str(b.get('name','')).strip();p=str(b.get('password',''));login=name.casefold();require(2<=len(name)<=24 and ':' not in login,'用户名需 2–24 字，且不可含冒号')
      if path=='/api/register':
       require(valid_password(p),'密码强度不足：需至少 6 位，且必须同时包含字母和数字')
       require('password2' not in b or str(b.get('password2') or '')==p,'两次输入的密码不一致')
       require(not c.execute('SELECT 1 FROM users WHERE login=? OR lower(name)=lower(?)',(login,name)).fetchone(),'这个名字已经被使用啦，请换一个名字');i=create(c,login,name,p)
      else:
       x=c.execute('SELECT * FROM users WHERE login=?',(login,)).fetchone();require(x and not x['disabled'] and hmac.compare_digest(x['pw'],hashpw(p,x['salt'])),'用户名或密码错误，或账号已停用');i=x['id']
     cookie=self.session(c,i,bool(b.get('remember',False)),admin);c.commit();return self.reply(dict(ok=True),cookie=cookie)
    if not u:return self.reply({'error':'请先登录'},401)
    if path=='/api/ping' and method=='POST':c.execute('UPDATE users SET last_seen=? WHERE id=?',(now(),u['id']));c.commit();return self.reply(dict(ok=True))
    if path=='/api/logout' and method=='POST':c.execute('DELETE FROM sessions WHERE token=?',(hashlib.sha256(self.token(admin).encode()).hexdigest(),));c.commit();return self.reply({'ok':True},cookie=self.cookie('',delete=True,admin=admin))
    if path=='/api/me' and method=='GET':
     ts=now();du=data(u)
     if farm_settle_growth(du,ts): save(c,u,du); c.commit()
     return self.reply(dict(id=u['id'],fpid=(u['fpid'] or ''),wx=bool(u['wx_openid']),wxName=u['wx_name'] or '',name=u['name'],role=u['role'],data=du,serverNow=ts,isManager=is_manager_uid(u['id'],c),isSuperManager=is_super_uid(u['id'],c),superManagerId=super_uid(c),isDemo=str(u['login'] or '').startswith('demo:'),secQuestions=list(SEC_QUESTIONS),**sec_public(u)))
    if path.startswith('/api/admin/'):
     if u['role']!='admin':return self.reply({'error':'需要管理员权限'},403)
     if path=='/api/admin/users' and method=='GET':
      users=[]
      for x in c.execute("SELECT * FROM users WHERE role='user' ORDER BY created DESC"):
       d=data(x);issues=inspect_data(d);users.append(dict(**public(x),growing=sum(g is not None for g in d['garden']),barn=sum(d['barn'].values()),seeds=d['seeds'],issues=issues))
      return self.reply(dict(users=users))
     if path=='/api/admin/catalog' and method=='GET':return self.reply(dict(pets=SPEC,crops=CROPS))
     if path=='/api/admin/detail' and method=='GET':
      x=getuser(c,q.get('id',[''])[0]);require(x and x['role']=='user','用户不存在');d=data(x);return self.reply(dict(user=public(x),data=d,issues=inspect_data(d),serverNow=now()))
     if path=='/api/admin/toggle' and method=='POST':
      x=getuser(c,b.get('id'));require(x and x['role']=='user','用户不存在');c.execute('UPDATE users SET disabled=? WHERE id=?',(int(not x['disabled']),x['id']));c.execute('DELETE FROM sessions WHERE uid=?',(x['id'],));c.commit();return self.reply(dict(ok=True))
     if path=='/api/admin/password' and method=='POST':
      old=str(b.get('old',''));p=str(b.get('password',''));require(hmac.compare_digest(u['pw'],hashpw(old,u['salt'])) and 8<=len(p)<=128,'原密码错误或新密码不符合要求');s=secrets.token_hex(16);c.execute('UPDATE users SET salt=?,pw=? WHERE id=?',(s,hashpw(p,s),u['id']));c.commit();return self.reply(dict(ok=True))
    if u['role']!='user':return self.reply({'error':'请使用普通用户账号'},403)
    if path in ('/api/password/change','/api/password/recovery/set-question','/api/password/recovery/gen-code') and method=='POST':
     cu=self.user(c,False)
     if not cu:return self.reply({'error':'请先登录'},401)
     if cu['role']!='user':return self.reply({'error':'请使用普通用户账号'},403)
     require(not str(cu['login'] or '').startswith('demo:'),'试玩账号不支持修改或找回密码，请注册正式账号')
     if path=='/api/password/change':
      kc=('pw_change',cu['id'])
      if pw_rate_left(kc,8)<=0:return self.reply({'error':'尝试次数过多，请 10 分钟后再试'},429)
      if not verify_account_pw(cu,b.get('old')):
       pw_rate_hit(kc);return self.reply({'error':'当前密码不正确'},400)
      p=check_new_password_pair(b)
      require(p!=str(b.get('old') or ''),'新密码不能和当前密码相同')
      set_user_password(c,cu['id'],p)
      cur_tok=hashlib.sha256(self.token(False).encode()).hexdigest()
      c.execute('DELETE FROM sessions WHERE uid=? AND token<>?',(cu['id'],cur_tok))
      c.commit();pw_rate_clear(kc)
      return self.reply(dict(ok=True))
     require('sq_question' in cu.keys(),'服务尚未初始化密码找回功能，请重启服务后再试')
     kc=('pw_sec',cu['id'])
     if pw_rate_left(kc,8)<=0:return self.reply({'error':'操作过于频繁，请 10 分钟后再试'},429)
     if not verify_account_pw(cu,b.get('password')):
      pw_rate_hit(kc);return self.reply({'error':'当前密码不正确'},400)
     pw_rate_clear(kc)
     if path=='/api/password/recovery/set-question':
      if b.get('clear'):
       c.execute('UPDATE users SET sq_question=?,sq_answer_hash=? WHERE id=?',('','',cu['id']));c.commit()
       r=dict(ok=True);r.update(sec_public(c.execute('SELECT * FROM users WHERE id=?',(cu['id'],)).fetchone()));return self.reply(r)
      q=str(b.get('question') or '').strip();ans=ans_norm(b.get('answer'))
      require(q in SEC_QUESTIONS,'请选择列表中的密保问题')
      require(2<=len(ans)<=64 and ans!=str(cu['login'] or ''),'密保答案需 2–64 字，且不能与用户名相同')
      if 'answer2' in b:require(ans_norm(b.get('answer2'))==ans,'两次输入的密保答案不一致')
      c.execute('UPDATE users SET sq_question=?,sq_answer_hash=? WHERE id=?',(q,secret_hash(ans),cu['id']));c.commit()
      r=dict(ok=True);r.update(sec_public(c.execute('SELECT * FROM users WHERE id=?',(cu['id'],)).fetchone()));return self.reply(r)
     rc=new_recovery_code()
     c.execute('UPDATE users SET rc_hash=? WHERE id=?',(secret_hash(rc_norm(rc)),cu['id']));c.commit()
     r=dict(ok=True,recoveryCode=rc);r.update(sec_public(c.execute('SELECT * FROM users WHERE id=?',(cu['id'],)).fetchone()));return self.reply(r)
    if path=='/api/cloud-pet/state' and method=='GET':
     return self.reply(dict(ok=True,state=cloud_pet_state(u),serverNow=now()))
    if path=='/api/cloud-pet/switch' and method=='POST':
     pet_id=str(b.get('petId') or '')[:40];breed_in=b.get('breedType');d_sw=data(u)
     if pet_id:
      q=next((p for p in (d_sw.get('pets') or []) if isinstance(p,dict) and p.get('id')==pet_id and not p.get('archived')),None)
      if not q:return self.reply({'error':'未找到该伙伴或伙伴已归档'},404)
      d_sw['buddyPetId']=pet_id;d_sw['buddyBreedType']=None
     elif breed_in is not None:
      if not isinstance(breed_in,int) or isinstance(breed_in,bool) or breed_in not in load_feedback_hub().DESKTOP_TYPES:return self.reply({'error':'暂不支持这只小猫'},400)
      d_sw['buddyBreedType']=int(breed_in);d_sw['buddyPetId']=''
     else:return self.reply({'error':'缺少伙伴标识'},400)
     save(c,u,d_sw);c.commit()
     st_sw=cloud_pet_state(u,d_sw)
     return self.reply(dict(ok=True,petId=d_sw.get('buddyPetId') or '',breedType=d_sw.get('buddyBreedType'),lookKey=st_sw['lookKey'],state=st_sw,serverNow=now()))
    if path=='/api/manager/me' and method=='GET':
     return self.reply(dict(ok=True,isManager=is_manager_uid(u['id'],c),isSuperManager=is_super_uid(u['id'],c),superManagerId=super_uid(c)))
    if path=='/api/manager/claim' and method=='POST':
     return self.reply({'error':'超级管理者不开放认领，仅限作者本人指定账号'},403)
    if path=='/api/manager/team' and method=='GET':
     if not is_manager_uid(u['id'],c):return self.reply({'error':'仅管理者可查看管理员团队'},403)
     ensure_manager_tables(c)
     added={r['uid']:(r['created'] or 0) for r in c.execute('SELECT uid,created FROM managers').fetchall()}
     ids=[super_uid(c)]+sorted([k for k in added if k!=super_uid(c)],key=lambda k:added.get(k) or 0)
     items=[];seen=set()
     for mid in ids:
      if mid in seen:continue
      seen.add(mid);x=getuser(c,mid)
      if not x:continue
      it=manager_brief(x,c);it['addedAt']=int(added.get(mid) or x['created']);items.append(it)
     return self.reply(dict(ok=True,superId=super_uid(c),isSuper=is_super_uid(u['id'],c),managers=items,serverNow=now()))
    if path=='/api/manager/lookup' and method=='POST':
     if not is_super_uid(u['id'],c):return self.reply({'error':'仅超级管理者可查找并添加管理员'},403)
     qs=str(b.get('query') or '').strip()[:40];require(qs,'请输入对方专属 ID、昵称或登录名')
     clean_like=qs.replace('%','').replace('_','');like='%'+clean_like+'%'
     rows=c.execute("SELECT * FROM users WHERE role='user' AND (fpid=? OR id=? OR lower(name)=lower(?) OR lower(login)=lower(?) OR name LIKE ? OR login LIKE ?) ORDER BY created DESC LIMIT 80",(qs,qs,qs.lower(),qs.lower(),like,like)).fetchall()
     def _rank(x):
      exact=x['fpid']==qs or x['id']==qs or (x['name'] or '').lower()==qs.lower() or (x['login'] or '').lower()==qs.lower()
      return (0 if exact else 1, 0 if is_super_uid(x['id'],c) or not is_manager_uid(x['id'],c) else 1, 0 if not x['disabled'] else 1, -(x['created'] or 0))
     rows=sorted(rows,key=_rank)[:12]
     return self.reply(dict(ok=True,query=qs,candidates=[manager_brief(x,c) for x in rows]))
    if path=='/api/manager/grant' and method=='POST':
     if not is_super_uid(u['id'],c):return self.reply({'error':'仅超级管理者可添加管理员'},403)
     tid=str(b.get('uid') or b.get('id') or '').strip();require(tid and len(tid)<=64,'缺少要添加的账号')
     x=getuser(c,tid);require(x,'未找到该账号')
     require(x['role']=='user','该账号为后台管理端账号，不能添加为主站管理员')
     require(not str(x['login'] or '').startswith('demo:'),'试玩账号不能设为管理员')
     require(not is_super_uid(x['id'],c),'该账号已是超级管理者')
     require(not x['disabled'],'该账号当前已停用，请先恢复账号后再添加为管理员')
     ensure_manager_tables(c);c.execute('INSERT OR IGNORE INTO managers(uid,added_by,created) VALUES(?,?,?)',(x['id'],u['id'],now()));c.commit()
     manager_uid_set(c,fresh=True)
     return self.reply(dict(ok=True,uid=x['id'],name=x['name'],isManager=True))
    if path=='/api/manager/revoke' and method=='POST':
     if not is_super_uid(u['id'],c):return self.reply({'error':'仅超级管理者可撤销管理员'},403)
     tid=str(b.get('uid') or b.get('id') or '').strip();require(tid and len(tid)<=64,'缺少要撤销的账号')
     x=getuser(c,tid);require(x,'未找到该账号')
     require(not is_super_uid(x['id'],c),'超级管理者拥有最高权限，不能被撤销')
     ensure_manager_tables(c);cur=c.execute('DELETE FROM managers WHERE uid=?',(x['id'],));c.commit()
     manager_uid_set(c,fresh=True)
     return self.reply(dict(ok=True,uid=x['id'],removed=bool(cur.rowcount),isManager=False))
    if path=='/api/manager/user-toggle' and method=='POST':
     if not is_manager_uid(u['id'],c):return self.reply({'error':'仅管理者可操作账号启停'},403)
     tid=str(b.get('uid') or b.get('id') or '').strip();require(tid and len(tid)<=64,'缺少目标账号')
     x=getuser(c,tid);require(x,'未找到该账号')
     require(x['role']=='user','该账号不属于主站用户')
     require(x['id']!=u['id'],'不能停用自己的账号')
     if is_super_uid(x['id'],c):return self.reply({'error':'超级管理者账号不可被停用'},403)
     if is_manager_uid(x['id'],c) and not is_super_uid(u['id'],c):return self.reply({'error':'仅超级管理者可停用或恢复其他管理员'},403)
     nd=0 if x['disabled'] else 1
     c.execute('UPDATE users SET disabled=? WHERE id=?',(nd,x['id']));c.execute('DELETE FROM sessions WHERE uid=?',(x['id'],));c.commit()
     return self.reply(dict(ok=True,uid=x['id'],disabled=bool(nd)))
    if path=='/api/notices' and method=='GET':
     maybe_settle_week(c);ensure_notice_tables(c)
     if q.get('light',['0'])[0]=='1':return self.reply(notices_light_payload(c,u))
     return self.reply(notices_payload(c,u))
    if path=='/api/notices/weekly' and method=='GET':
     return self.reply(weekly_summary_payload(c,u))
    if path=='/api/notices/read' and method=='POST':
     ensure_notice_tables(c);ts=now()
     if b.get('all'):
      clause,params=notice_visible_clause(u)
      c.execute(f'INSERT OR IGNORE INTO notice_reads(nid,uid,read_at) SELECT n.id,?,? FROM notices n WHERE {clause}',(u['id'],ts,*params))
     else:
      nid=str(b.get('id') or '');require(nid,'缺少提醒编号')
      r=c.execute("SELECT id FROM notices n WHERE n.id=? AND (n.uid=? OR (n.uid='' AND n.created>=?))",(nid,u['id'],max(int(u['created'] or 0),now()-90*86400000))).fetchone()
      if r:c.execute('INSERT OR IGNORE INTO notice_reads(nid,uid,read_at) VALUES(?,?,?)',(nid,u['id'],ts))
     c.commit();return self.reply(dict(ok=True,unread=notice_unread_count(c,u)))
    if path=='/api/notices/publish' and method=='POST':
     ensure_notice_tables(c);o=publish_notice_for_admin(c,u,b);return self.reply(o)
    if path=='/api/notices/poem-adopted' and method=='POST':
     require(is_manager_uid(u['id'],c),'仅站长可发布系统更新提醒')
     fid=str(b.get('id') or '').strip()[:80];require(fid,'缺少投稿编号')
     fbp=Path(os.environ.get('FOCUSPET_FEEDBACK_DB') or str(ROOT/'data'/'focuspet-feedback.sqlite3'))
     require(fbp.exists(),'反馈库暂不存在')
     fc=sqlite3.connect('file:'+urllib.parse.quote(str(fbp))+'?mode=ro',uri=True,timeout=10);fc.row_factory=sqlite3.Row
     try:r=fc.execute('SELECT id,uid,name,title,kind,poem_author,poem_status,poem_id FROM feedback WHERE id=?',(fid,)).fetchone()
     finally:fc.close()
     require(r is not None and r['kind']=='poem' and (r['poem_status'] or '')=='adopted','该投稿尚未被采用')
     ensure_notice_tables(c)
     sent=send_poem_adopt_notices(c,r['id'],r['poem_id'] or '',r['title'],r['poem_author'] or r['name'],r['uid'])
     c.commit()
     return self.reply(dict(ok=True,sent=sent))
    if path=='/api/checkin' and method=='GET':
     with LOCK:
      du=data(u); return self.reply(dict(ok=True,**checkin_state(du,local_day())))
    if path=='/api/journal' and method=='GET':return self.reply(journal_feed(c,u,q))
    if path=='/api/journal' and method=='POST':o=journal_action(c,u,b);c.commit();return self.reply(o)
    if path=='/api/profile' and method=='GET':
     tid=q.get('id',[''])[0] or u['id']; x=u if tid==u['id'] else getuser(c,tid)
     require(x and not x['disabled'] and (x['role']=='user' or x['id']==u['id']),'用户不存在或已停用')
     return self.reply(profile_page_data(c,u['id'],x))
    if path=='/api/desktop-pet' and method=='POST':
     import subprocess, sys
     act_name=str(b.get('action') or 'status'); mac=sys.platform=='darwin'
     app_bin=ROOT/'desktop-pet'/'FocusPetCat.app'/'Contents'/'MacOS'/'FocusPetCat'
     st_file=Path(os.environ.get('FOCUSPET_DESKTOP_STATE') or str(ROOT/'data'/'desktop-pet-live.json'))
     fr_root=Path(os.environ.get('FOCUSPET_DESKTOP_FRAMES') or str(ROOT/'data'/'desktop-frames'))
     pose_counts={'idle':3,'walk':4,'sleep':2,'dance':4,'touch':4}
     def pet_running():
      return mac and subprocess.run(['pgrep','-x','FocusPetCat'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL).returncode==0
     def atomic_write(dest,blob):
      dest.parent.mkdir(parents=True,exist_ok=True)
      tmp=dest.with_name(dest.name+f'.tmp.{os.getpid()}.{threading.get_ident()}')
      with open(tmp,'wb') as fh:fh.write(blob)
      os.replace(tmp,dest)
     if act_name=='start':
      require(mac,'系统级桌面悬浮小猫目前支持 macOS；网页内悬浮小猫可以直接使用')
      require(app_bin.is_file(),'桌面小猫程序未找到')
      if not pet_running():
       env={**os.environ,'FOCUSPET_STATE_FILE':str(st_file)}
       subprocess.Popen([str(app_bin)],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL,start_new_session=True,env=env)
       time.sleep(0.6)
      return self.reply(dict(running=pet_running(),supported=True,synced=st_file.is_file(),message='桌面小猫已经跑到你的屏幕上啦！它会自动跟随你网页里的伙伴、衣服和状态~'))
     if act_name=='stop':
      if mac:subprocess.run(['pkill','-x','FocusPetCat'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
      return self.reply(dict(running=False,supported=mac,message='桌面悬浮小猫已收回'))
     return self.reply(dict(running=pet_running(),supported=mac,synced=st_file.is_file()))
    if path=='/api/action' and method=='POST':o=action(c,u,b);c.commit();return self.reply(o)
    if path=='/api/rank' and method=='GET':
     period=q.get('period',['all'])[0];rows=[];cut=now()-7*86400000 if period=='week' else 0
     cut_day=time.strftime('%Y-%m-%d',time.gmtime((now()-7*86400000)/1000)) if period=='week' else ''
     def calc(x):
      d=data(x);sec=sum(z['seconds'] for z in d['records'] if z['end']>=cut);cnt=sum(z['end']>=cut for z in d['records'])
      pr=d.get('planRewards',{});pdone=sum(len(set(v)) for k,v in pr.items() if k>=cut_day)
      return sec,cnt,pdone*50,pdone
     for x in c.execute("SELECT * FROM users WHERE role='user' AND disabled=0"):
      d=data(x)
      if not d['public'] and x['id']!=u['id']:continue
      sec,cnt,bonus,pdone=calc(x)
      r=public(x);r.update(seconds=sec,count=cnt,bonus=bonus,plansDone=pdone,score=sec//60+bonus);rows.append(r)
     rows.sort(key=lambda x:(-x['score'],-x['seconds'],x['name']))
     sec,cnt,bonus,pdone=calc(u);me=dict(score=sec//60+bonus,bonus=bonus,plansDone=pdone,seconds=sec)
     return self.reply(dict(rows=rows[:100],me=me,bonusPerPlan=50))
    if path=='/api/wx-friends' and method=='GET':
     q0=q.get('q',[''])[0].strip().lower();rows=[];now_ms=now();lt=time.localtime()
     t0=int(time.mktime((lt.tm_year,lt.tm_mon,lt.tm_mday,0,0,0,0,0,-1))*1000)
     for x in c.execute("SELECT * FROM users WHERE role='user' AND disabled=0 AND id!=?",(u['id'],)):
      rel=relation(c,u['id'],x['id']);d=data(x);ls=x['last_seen'] or 0;online=(now_ms-ls)<120000;act=d.get('active');wx=bool(x['wx_openid'])
      if q0:
       if not (q0 in x['name'].lower() or q0 in str(x['fpid'] or '') or rel!='none'):continue
      else:
       if not (d['public'] or rel!='none'):continue
      if rel=='none' and not d['public']:continue
      today_sec=sum(int(r.get('seconds',0)) for r in d['records'] if r.get('end',0)>=t0)
      status='focus' if act else ('online' if online else 'offline');zt,mt=profile_social_tags(d)
      rows.append(dict(id=x['id'],name=x['name'],fpid=x['fpid'] or '',wx=wx,wxName=x['wx_name'] or x['name'],relation=rel,online=online,active=bool(act),subject=str(act.get('subject') or '专注中') if act else '',status=status,todayMin=today_sec//60,pets=len(d['pets']),lastSeen=ls,avatar=avatar_value(d),petType=default_pet_type(d),zodiac=zt,mbti=mt))
     order={'focus':0,'online':1,'offline':2}
     rows.sort(key=lambda r:(order[r['status']],0 if r['relation']=='friend' else 1,-r['lastSeen']))
     return self.reply(dict(rows=rows[:80],myFpid=u['fpid'] or '',now=now_ms))
    if path=='/api/friends' and method=='GET':
     search=q.get('q',[''])[0].casefold();rows=[]
     for x in c.execute("SELECT * FROM users WHERE role='user' AND disabled=0 AND id!=?",(u['id'],)):
      rel=relation(c,u['id'],x['id']);
      if rel!='none' or (search and search in x['name'].casefold() and data(x)['public']):rows.append(dict(**public(x),relation=rel))
     return self.reply(dict(rows=rows[:100]))
    if path=='/api/friend' and method=='POST':
     x=getuser(c,b.get('id'));require(x and x['role']=='user' and not x['disabled'] and x['id']!=u['id'],'用户不存在');a=u['id'];z=x['id'];rel=relation(c,a,z);op=b.get('op')
     if op=='request':require(rel=='none' and data(x)['public'],'无法发送申请');c.execute('INSERT INTO friends VALUES(?,?,?)',(a,z,'pending'))
     elif op=='accept':require(rel=='received','没有待接受申请');c.execute("UPDATE friends SET status='accepted' WHERE a=? AND b=?",(z,a))
     elif op=='remove':c.execute('DELETE FROM friends WHERE (a=? AND b=?) OR (a=? AND b=?)',(a,z,z,a))
     else:raise ValueError('未知操作')
     c.commit();return self.reply(dict(ok=True))
    if path in ('/api/home','/api/visit'):
     target=q.get('id',[''])[0] if method=='GET' else b.get('id');x=getuser(c,target);require(x and not x['disabled'] and relation(c,u['id'],target)=='friend','仅可拜访已互相确认的好友');d=data(x);require(d['public'],'好友暂未开放家园')
     if path=='/api/home' and method=='GET':
      if farm_settle_growth(d): save(c,x,d); c.commit()
      return self.reply(dict(user=public(x),pets=[dict(p,name=species_names().get(p.get('type'),'伙伴')) for p in d['pets']],garden=garden_public(d),visits=d['visits'][-10:]))
     if path=='/api/visit' and method=='POST':
      kind=b.get('kind');require(kind in ('gift','water','steal'),'未知互动');require(not c.execute('SELECT 1 FROM gifts WHERE a=? AND b=? AND day=? AND kind=?',(u['id'],target,day(),kind)).fetchone(),'今天已经互动过了')
      farm_settle_growth(d)
      msg='已送出祝福';cropName=''
      if kind=='gift':
       p=next((p for p in d['pets'] if p['id']==b.get('pet')),None);require(p,'好友还没有此宠物');p['mood']=min(100,p['mood']+5)
      elif kind=='water':
       i=integer(b.get('plot'),0,len(d['garden'])-1);g=d['garden'][i];require(g and not g['watered'] and now()<g['readyAt'],'这块花园无需浇水');g['watered']=True;g['readyAt']=max(now(),g['readyAt']-5*60000);msg='浇水成功，成熟时间缩短5分钟'
      else:
       i=integer(b.get('plot'),0,len(d['garden'])-1);g=d['garden'][i];require(g and now()>=g['readyAt'],'作物还没成熟，不能偷菜');require(g.get('stolen',0)<2,'这块地已经被偷过了')
       z=CROPS.get(g.get('crop','clover'),CROPS['clover']);crop=g.get('crop','clover');g['stolen']=g.get('stolen',0)+1
       my=data(u);my['barn'][crop]=my['barn'].get(crop,0)+1;save(c,u,my);msg=f"偷到{z['name']}×1，已放入你的仓库，出售可换金币";cropName=z['name']
      c.execute('INSERT INTO gifts VALUES(?,?,?,?)',(u['id'],target,day(),kind));d['visits']=(d['visits']+[dict(name=u['name'],kind=kind,time=now(),crop=cropName)])[-30:];save(c,x,d);c.commit();return self.reply(dict(ok=True,message=msg))
    return self.reply({'error':'接口不存在'},404)
  except (ValueError,TypeError,KeyError,IndexError,json.JSONDecodeError) as e:self.reply({'error':str(e) or '请求格式错误'},400)
  except Exception as e:
   print('Server error:',type(e).__name__,flush=True);self.reply({'error':'服务暂时不可用'},500)
 def log_message(self,fmt,*args):
  # Avoid logging OAuth codes or passwords.
  print(self.command,urllib.parse.urlsplit(self.path).path,flush=True)

if __name__=='__main__':
 p=argparse.ArgumentParser();p.add_argument('--host',default='127.0.0.1');p.add_argument('--port',type=int,default=8765);p.add_argument('--no-browser',action='store_true');p.add_argument('--studio',action='store_true');args=p.parse_args()
 try:server=ThreadingHTTPServer((args.host,args.port),Handler)
 except OSError as exc:raise SystemExit(f'端口 {args.port} 已被占用，可能已有程序正在使用它。请复制运行下面这一行命令，改用 {args.port + 1} 端口：\npython3 server.py --port {args.port + 1}') from exc
 pet_chat_token();init();port=server.server_address[1];url=f'http://127.0.0.1:{port}';print('用户端 '+url+'  管理端 '+url+'/admin',flush=True)
 pf=os.environ.get('FOCUSPET_PORT_FILE')
 if pf:
  try:_atomic_write(Path(pf),str(port).encode('utf-8'));os.chmod(pf,0o600)
  except OSError:pass
 if not args.no_browser:threading.Timer(.7,lambda:webbrowser.open(url+('/models-demo.html' if args.studio else ''))).start()
 try:server.serve_forever()
 except KeyboardInterrupt:pass
 finally:server.server_close()
