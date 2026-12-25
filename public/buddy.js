(() => {
'use strict';
const CATS=[{id:0,name:'雪球'},{id:1,name:'橘猫大橘'},{id:2,name:'浪人小猫'},{id:3,name:'魔法小猫'},{id:4,name:'灰猫波波'},{id:5,name:'金黄团子'},{id:6,name:'粉猫嘟嘟'},{id:12,name:'小猫麦麦'}];
const LINES=['喵呜~ 好舒服呀','贴贴 ♥ 继续加油','今天也超棒的！','摸摸头，元气满满','陪你一起专注喵','你最棒啦，喵~','喝完水再加油喵'];
const TIPS=['记得喝口水喵~','眼睛休息一下~','今天也很棒哦','我在旁边陪你呢'];
const COUNTS={idle:3,walk:4,sleep:2,dance:4,touch:4},FPS={idle:2,walk:6,sleep:1.6,dance:6,touch:6};
const $b=id=>document.getElementById(id);
let catIdx=0;
let hidden=false;
let pose='idle',poseUntil=0,frame=0,lastT=performance.now(),startT=lastT,elapsed=0;
let bubbleUntil=0,dragging=false,moved=false,downX=0,downY=0,origX=0,origY=0,pos=null;
try{pos=JSON.parse(localStorage.getItem('fpWebBuddyPos')||'null')}catch{}
let overrideId='';
let buddyOpt='switch',dressBusy=false;
const LOOK_REV='082';
const lookKeyFor=pet=>{const s=pet.outfit||'',h=pet.head||'';return (Number(pet.type)===0?'e2|':'')+pet.type+'|'+s+'|'+h+((s||h)?'|r'+LOOK_REV:'');};
const frameCache=new Map();
let hint={pose:'',until:0},lastSig='',lastFramesKey='',lastPush=0,pushing=false,lastSyncOk=false;
let walkLeft=false;
let buddyUid='';
const curUid=()=>{try{return typeof user==='string'&&user?user:''}catch{return ''}};
const bkey=base=>base+'_'+(buddyUid||'guest');
function loadBuddyScope(){
 buddyUid=curUid();
 catIdx=+(localStorage.getItem(bkey('fpWebCat'))||0);if(!Number.isInteger(catIdx)||catIdx<0||catIdx>=CATS.length)catIdx=0;
 hidden=localStorage.getItem(bkey('fpWebBuddyHidden'))==='1';
 overrideId=localStorage.getItem(bkey('fpBuddyPetId'))||'';
 lastSig='';lastFramesKey='';
}
loadBuddyScope();
setInterval(()=>{if(curUid()!==buddyUid)loadBuddyScope()},600);

const root=document.createElement('div');
root.id='webBuddy';root.hidden=true;
root.innerHTML='<div class="wb-bubble" id="wbBubble"></div><img class="wb-cat" id="wbCatImg" alt="悬浮陪伴小猫"><div class="wb-tools"><button type="button" data-buddy="pet">摸摸</button><button type="button" data-buddy="dress">换装</button><button type="button" data-buddy="switchPanel">换猫</button><button type="button" data-buddy="hide">×</button></div>';
document.body.appendChild(root);
const img=$b('wbCatImg'),bubble=$b('wbBubble');

function src(id,p,f){return `buddy/${id}_${p}_${f}.png`}
for(const c of CATS)for(const p in COUNTS)for(let f=0;f<COUNTS[p];f++){const im=new Image();im.src=src(c.id,p,f)}

function setPose(p,sec){pose=p;poseUntil=performance.now()+sec*1000}
function say(t,sec=3){bubble.textContent=t;bubbleUntil=performance.now()+sec*1000}

function currentBuddyPet(){
 if(typeof d==='undefined'||!d)return null;
 const pets=(Array.isArray(d.pets)?d.pets:[]).filter(x=>!x.archived);
 if(overrideId){const p=pets.find(x=>x.id===overrideId);if(p)return p}
 if(d.buddyPetId){const p=pets.find(x=>x.id===d.buddyPetId);if(p)return p}
 if(typeof selected==='function'){try{const s=selected();if(s&&pets.some(x=>x.id===s.id))return s}catch{}}
 return pets[0]||null;
}
function persistBuddyPet(id,breedType){
 overrideId=id||'';
 if(buddyUid){if(overrideId)localStorage.setItem(bkey('fpBuddyPetId'),overrideId);else localStorage.removeItem(bkey('fpBuddyPetId'));}
 if(typeof d!=='undefined'&&d)d.buddyPetId=overrideId;
 if(typeof api==='function'&&typeof user!=='undefined'&&user&&user.role!=='admin'){
  return api('action',{action:'buddyPet',value:overrideId,breedType:breedType===undefined?undefined:breedType}).then(x=>{if(x&&x.data&&typeof d!=='undefined'&&d)d.buddyPetId=x.data.buddyPetId||overrideId;return true}).catch(e=>{if(typeof toast==='function')toast(e.message||'切换伙伴失败，请稍后再试');return false});
 }
 return Promise.resolve(true);
}
function effectivePet(){
 const p=currentBuddyPet();
 return p||{id:'',type:CATS[catIdx].id,name:CATS[catIdx].name,outfit:'',head:''};
}
function itemName(id,fallback){
 if(!id)return fallback;
 try{const z=shopItems.find(x=>x.id===id);if(z&&z.name)return z.name}catch{}
 return fallback;
}
function getFrames(type,slot,head){
 const key=`${type}|${slot||''}|${head||''}`;
 if(frameCache.has(key))return frameCache.get(key);
 let res=null;
 try{if(window.FocusPet3D&&FocusPet3D.buddyFrames)res=FocusPet3D.buddyFrames({id:type,slot:slot||'',head:head||''})}catch(e){console.warn('buddyFrames',e)}
 if(frameCache.size>24){const first=frameCache.keys().next().value;frameCache.delete(first)}
 frameCache.set(key,res||null);
 return res||null;
}

function focusInfo(){
 const a=(typeof d!=='undefined'&&d&&d.active)?d.active:null;
 if(!a)return {active:false,running:false,mode:'down',elapsed:0,target:0,subject:''};
 const off=(typeof serverOffset!=='undefined'&&typeof serverOffset==='number')?serverOffset:0;
 const sec=(a.elapsed||0)+(a.started?Math.max(0,(Date.now()+off-a.started)/1000):0);
 return {active:true,running:!!a.started,mode:a.mode||'down',elapsed:Math.max(0,Math.floor(sec)),target:a.target||0,subject:String(a.subject||'')};
}
function buildSyncPayload(pet,withFrames){
 const slot=pet.outfit||'',head=pet.head||'';
 const f=focusInfo();
 const careLog=Array.isArray(pet.careLog)?pet.careLog:[];
 const lastCare=careLog.length?careLog[careLog.length-1]:{};
 const payload={
  lookKey:lookKeyFor(pet),
  uid:typeof user==='string'?user:'',
  pet:{id:pet.id||'',type:pet.type||0,name:String(pet.name||''),outfit:slot,head},
  focus:f,
  care:{kind:String(lastCare.kind||''),time:Number(lastCare.time)||0},
  hint:hint.until>Date.now()?hint:null,
  pets:(typeof d!=='undefined'&&Array.isArray(d.pets)?d.pets:[]).filter(x=>!x.archived).slice(0,32).map(x=>({id:x.id,type:x.type,name:x.name,outfit:x.outfit||'',head:x.head||''}))
 };
 if(withFrames){const fr=getFrames(payload.pet.type,slot,head);if(fr)payload.frames=fr.frames}
 return payload;
}
function sigOf(p){
 const f=p.focus;
 return JSON.stringify([p.pet.id,p.lookKey,p.pet.name,f.active,f.running,f.mode,f.running?Math.floor(f.elapsed/5):f.elapsed,f.target,p.care.time,p.hint?p.hint.until:0]);
}
async function pushSync(forceFrames=false){
 if(typeof d==='undefined'||!d||typeof user==='undefined'||!user||user.role==='admin')return false;
 if(pushing)return false;
 const pet=effectivePet();
 pushing=true;
 try{
  const lk=lookKeyFor(pet);
  const payload=buildSyncPayload(pet,forceFrames||lk!==lastFramesKey);
  const r=await fetch('/api/desktop-pet',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.assign({action:'sync'},payload))});
  const x=await r.json();
  if(!r.ok)throw Error(x.error||'同步失败');
  lastFramesKey=x.needFrames?'':lk;
  lastSig=sigOf(payload);
  lastPush=Date.now();
  lastSyncOk=true;
  if(x.petId&&x.petId!==pet.id){
   overrideId=x.petId;if(buddyUid)localStorage.setItem(bkey('fpBuddyPetId'),overrideId);
   if(typeof d!=='undefined'&&d)d.buddyPetId=x.petId;
   lastSig='';lastFramesKey='';
   setTimeout(()=>pushSync(true),80);
  }
  return true;
 }catch{lastSyncOk=false;return false}
 finally{pushing=false}
}
setInterval(()=>{
 if(typeof d==='undefined'||!d||typeof user==='undefined'||!user)return;
 const p=buildSyncPayload(effectivePet(),false),sig=sigOf(p);
 if(sig!==lastSig||Date.now()-lastPush>15000)pushSync(false);
},1000);

function renderLoop(now){
 const dt=Math.min(.3,(now-lastT)/1000);lastT=now;elapsed+=dt;
 const app=$('app');
 const active=!hidden&&app&&!app.hidden&&typeof user!=='undefined'&&user&&typeof d!=='undefined'&&d;
 root.hidden=!active;
 if(active){
  if(pos){
   if(!root.style.left){root.style.left=pos.x+'px';root.style.top=pos.y+'px';root.style.right='auto';root.style.bottom='auto'}
  }
  if(pose!=='idle'&&now>=poseUntil){pose='idle';frame=0}
  if(now>=bubbleUntil&&bubble.textContent){bubble.textContent=''}
  frame=(frame+dt*FPS[pose])|0;
  const f=frame%COUNTS[pose],pet=effectivePet(),fr=getFrames(pet.type,pet.outfit||'',pet.head||'');
  if(fr&&fr.urls&&fr.urls[pose]){
   const u=fr.urls[pose][f%fr.urls[pose].length];
   const k=pet.type+'|'+(pet.outfit||'')+'|'+(pet.head||'')+'|'+pose+'|'+f;
   if(img.dataset.bk!==k){img.src=u;img.dataset.bk=k}
  }else{
   const u=src(CATS[catIdx].id,pose,f);
   if(!img.src.endsWith(u)){img.src=u;img.dataset.bk=''}
  }
  img.style.transform=pose==='walk'&&walkLeft?'scaleX(-1)':'';
  root.style.opacity=dragging?'0.85':'1';
 }
 requestAnimationFrame(renderLoop);
}
function tickBehavior(){
 if(root.hidden||dragging)return;
 const focusing=!!(typeof d!=='undefined'&&d&&d.active);
 if(pose==='walk'&&performance.now()<poseUntil){
  const r=root.getBoundingClientRect();
  let nx=r.left+(walkLeft?-4:4);
  nx=Math.max(8,Math.min(innerWidth-r.width-8,nx));
  root.style.right='auto';root.style.bottom='auto';root.style.left=nx+'px';root.style.top=r.top+'px';
  pos={x:nx,y:r.top};
 }else if(pose==='idle'&&Math.random()<(focusing?0.025:0.05)){
  const r=Math.random();
  if(r<0.45){walkLeft=Math.random()<0.5;setPose('walk',2.5)}
  else if(r<0.65&&!focusing){setPose('sleep',7);say('小睡一下… Zzz',2.5)}
  else if(r<0.8){setPose('dance',3)}
  else say(TIPS[Math.floor(Math.random()*TIPS.length)],3.2);
 }
}
setInterval(tickBehavior,500);

root.addEventListener('pointerdown',e=>{
 if(e.target.closest('[data-buddy]'))return;
 dragging=true;moved=false;downX=e.clientX;downY=e.clientY;
 const r=root.getBoundingClientRect();origX=r.left;origY=r.top;
 root.setPointerCapture(e.pointerId);
});
root.addEventListener('pointermove',e=>{
 if(!dragging)return;
 const dx=e.clientX-downX,dy=e.clientY-downY;
 if(Math.abs(dx)+Math.abs(dy)>5)moved=true;
 if(moved){root.style.right='auto';root.style.bottom='auto';root.style.left=(origX+dx)+'px';root.style.top=(origY+dy)+'px'}
});
root.addEventListener('pointerup',e=>{
 if(!dragging)return;dragging=false;
 const r=root.getBoundingClientRect();pos={x:r.left,y:r.top};
 localStorage.setItem('fpWebBuddyPos',JSON.stringify(pos));
 if(!moved){setPose('touch',2.4);say(LINES[Math.floor(Math.random()*LINES.length)],3);hint={pose:'touch',until:Date.now()+2400};pushSync(true)}
});
root.addEventListener('dblclick',e=>{if(!e.target.closest('[data-buddy]')){setPose('dance',3.6);say('开心转圈圈！喵~',3);hint={pose:'dance',until:Date.now()+3600};pushSync(true)}});

async function nativeCtl(action){
 const r=await fetch('/api/desktop-pet',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action})});
 const x=await r.json();if(!r.ok)throw Error(x.error||'操作失败');return x;
}
function updateNativeStatus(running,supported){
 const st=$b('wbNativeStatus');if(!st)return;
 st.textContent=supported?(running?'运行状态：桌面伙伴正在陪伴中（已自动同步网页形象与状态）':'运行状态：尚未开启（可点击下方按钮开启）'):'当前设备使用网页端陪伴组件';
}
const escH=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function previewUrl(p){const f=getFrames(p.type,p.outfit||'',p.head||'');return f&&f.urls&&f.urls.idle?f.urls.idle[0]:''}
async function applyDress(kind,item){
 if(dressBusy)return;
 const p=currentBuddyPet();
 if(!p){if(typeof toast==='function')toast('请先领养一只伙伴再换装');renderBuddyPanel();return}
 dressBusy=true;
 try{
  if(typeof act!=='function')throw Error('换装功能未就绪');
  await act('equip',p.id,item?{item}:{item:'',kind});
  lastSig='';lastFramesKey='';
  await pushSync(true);
  if(typeof render==='function')render();
  if($b('modal')?.open)renderBuddyPanel();
 }catch(e){if(typeof toast==='function')toast(e.message||'换装失败');renderBuddyPanel()}
 finally{dressBusy=false}
}
function renderBuddyPanel(){
 const pet=effectivePet(),ownPet=currentBuddyPet(),f=focusInfo();
 const pets=(typeof d!=='undefined'&&d&&Array.isArray(d.pets))?d.pets.filter(p=>!p.archived):[];
 const inv=(typeof d!=='undefined'&&d&&Array.isArray(d.inventory))?d.inventory:[];
 const stateText=f.active?(f.running?'专注中，桌面同步倒计时':'专注暂停中，桌面同步休息'):'日常陪伴中';
 const curSummary=`当前桌面伙伴：<b>${escH(pet.name)}</b>（${escH(speciesName(pet.type))}） · 衣服：${escH(itemName(pet.outfit,'无（原装）'))} · 饰品：${escH(itemName(pet.head,'无'))}`;
 let optHtml='';
 if(buddyOpt==='switch'){
  if(pets.length){
   optHtml=`<p class="muted">点选一只已领养的伙伴，即可切换桌面展示的伙伴（名称与当前装扮将同步更新）。</p>
    <div class="wb-cat-grid">${pets.map(p=>`<button type="button" class="wb-cat-card ${p.id===pet.id?'chosen':''}" data-buddy="pickPet" data-value="${escH(p.id)}"><img src="${previewUrl(p)}" alt=""><b>${escH(p.name)}</b><small>${escH(speciesName(p.type))}${p.id===pet.id?' · 当前':''}</small></button>`).join('')}</div>
    <div class="buddy-btns"><button type="button" class="soft" data-buddy="switch">下一只</button></div>`;
  }else{
   optHtml=`<p class="muted">当前尚未领养伙伴，可先挑选经典桌面伙伴造型：</p>
    <div class="wb-cat-grid">${CATS.map(c=>`<button type="button" class="wb-cat-card ${!ownPet&&c.id===pet.type?'chosen':''}" data-buddy="pickBreed" data-value="${c.id}"><img src="${previewUrl({type:c.id,outfit:'',head:''})}" alt=""><b>${escH(c.name)}</b><small>${escH(speciesName(c.id))}</small></button>`).join('')}</div>`;
  }
 }else{
  if(ownPet){
   const lv=typeof level==='function'?level(ownPet):1;
   const fit=x=>!x.archived&&(x.petType===undefined||x.petType===ownPet.type);
   const outfits=typeof shopItems!=='undefined'?shopItems.filter(x=>x.kind==='outfit'&&fit(x)&&inv.includes(x.id)):[];
   const heads=typeof shopItems!=='undefined'?shopItems.filter(x=>x.kind==='head'&&fit(x)&&inv.includes(x.id)):[];
   const oopts=[`<option value="" ${!ownPet.outfit?'selected':''}>原装（不穿独立服装）</option>`].concat(outfits.map(x=>`<option value="${escH(x.id)}" ${ownPet.outfit===x.id?'selected':''} ${lv<x.level?'disabled':''}>${escH(x.name)}${lv<x.level?`（需 Lv.${x.level}）`:''}</option>`)).join('');
   const hops=[`<option value="" ${!ownPet.head?'selected':''}>不戴饰品</option>`].concat(heads.map(x=>`<option value="${escH(x.id)}" ${ownPet.head===x.id?'selected':''} ${lv<x.level?'disabled':''}>${escH(x.name)}${lv<x.level?`（需 Lv.${x.level}）`:''}</option>`)).join('');
   optHtml=`<p class="muted">给「<b>${escH(ownPet.name)}</b>」挑选服装与饰品，确认选择后将立即穿戴并同步至桌面伙伴。</p>
    <div class="wb-dress-layout">
     <img class="wb-dress-prev" src="${previewUrl(ownPet)}" alt="当前装扮预览">
     <div class="wb-dress-fields">
      <label class="wb-field">服装<select id="wbOutfitSelect" ${dressBusy?'disabled':''}>${oopts}</select></label>
      <label class="wb-field">饰品（发夹/耳夹）<select id="wbHeadSelect" ${dressBusy?'disabled':''}>${hops}</select></label>
     </div>
    </div>
    <div class="buddy-btns"><button type="button" class="outline" data-buddy="unequipAll" ${!ownPet.outfit&&!ownPet.head||dressBusy?'disabled':''}>恢复默认</button><button type="button" class="primary" data-buddy="goShop">去商店购买新装</button></div>
    <p class="muted tiny">只列出已拥有的服装和饰品；如需新款式可前往商店试穿购买，此处亦支持直接更换当前伙伴已拥有的服装。</p>`;
  }else{
   optHtml=`<p class="muted">当前还没有可换装的已领养伙伴，先去学习领养一只小猫吧。</p><div class="buddy-btns"><button type="button" class="primary" data-buddy="goShop">去商店逛逛</button></div>`;
  }
 }
 $('modalContent').innerHTML=`<div class="dialog-hero resource-hero"><div><div class="eyebrow">DESKTOP BUDDY / 桌面陪伴</div><h2>桌面伙伴</h2><p>伙伴切换与服装搭配分开设置：在下方选择「更换伙伴」指定桌面展示的伙伴，或选择「服装搭配」为其调整衣服与饰品。</p></div><button class="dialog-close" data-action="close" aria-label="关闭">×</button></div>
 <div class="buddy-panel">
  <section class="buddy-box">
   <h3>桌面悬浮伙伴</h3>
   <p class="buddy-status" id="wbNativeStatus">正在读取状态…</p>
   <div class="buddy-btns"><button type="button" class="primary" data-buddy="nativeStart">开启桌面伙伴</button><button type="button" class="outline" data-buddy="nativeStop">收回桌面伙伴</button><button type="button" class="soft" data-buddy="syncNow">立即同步形象</button></div>
   <p class="muted">交互说明：支持单击抚摸互动与按住拖动调整位置；右键菜单提供伙伴切换、聊天互动、专注陪伴等功能。专注计时与喂食、清洁等养护行为也会同步至桌面伙伴的气泡与动作。</p>
  </section>
  <div class="buddy-opt-btns" role="tablist" aria-label="桌面小猫设置选项">
   <button type="button" class="buddy-opt-btn ${buddyOpt==='switch'?'active':''}" data-buddy="optSwitch" role="tab" aria-selected="${buddyOpt==='switch'}"><b>更换伙伴</b><small>指定桌面展示的伙伴</small></button>
   <button type="button" class="buddy-opt-btn ${buddyOpt==='dress'?'active':''}" data-buddy="optDress" role="tab" aria-selected="${buddyOpt==='dress'}"><b>服装搭配</b><small>调整衣服与头饰装扮</small></button>
  </div>
  <section class="buddy-box buddy-opt-box" id="wbOptBox">
   <div class="wb-now"><img src="${previewUrl(pet)}" alt="当前桌面伙伴"><div><p>${curSummary}</p><p class="muted tiny">${stateText}</p></div></div>
   ${optHtml}
  </section>
  <section class="buddy-box">
   <h3>陪伴互动</h3>
   <div class="buddy-btns"><button type="button" class="soft" data-buddy="dance">跳个舞</button><button type="button" class="soft" data-buddy="sleep">睡一觉</button><button type="button" class="outline" data-buddy="toggleHide">${hidden?'显示网页小猫':'隐藏网页小猫'}</button></div>
  </section>
 </div>`;
 const os=$b('wbOutfitSelect');if(os)os.addEventListener('change',()=>applyDress('outfit',os.value));
 const hs=$b('wbHeadSelect');if(hs)hs.addEventListener('change',()=>applyDress('head',hs.value));
 nativeCtl('status').then(x=>updateNativeStatus(x.running,x.supported)).catch(()=>updateNativeStatus(false,true));
}
function speciesName(t){try{return species[t].name}catch{return '小猫'}}
function openBuddyPanel(opt){
 if(opt==='switch'||opt==='dress')buddyOpt=opt;
 const dlg=$('modal');dlg.classList.remove('care-dialog','resource-dialog');delete dlg.dataset.resource;delete dlg.dataset.petId;
 renderBuddyPanel();
 if(!dlg.open)dlg.showModal();
}

document.addEventListener('click',e=>{
 const wbBtn=e.target.closest('#deskBuddyEntry');
 if(wbBtn){openBuddyPanel();return}
 const b=e.target.closest('[data-buddy]');
 if(!b)return;
 const a=b.dataset.buddy;
 if(a==='pet'){setPose('touch',2.4);say(LINES[Math.floor(Math.random()*LINES.length)],3);hint={pose:'touch',until:Date.now()+2400};pushSync(true)}
 else if(a==='dress'){openBuddyPanel('dress')}
 else if(a==='optSwitch'){buddyOpt='switch';renderBuddyPanel()}
 else if(a==='optDress'){buddyOpt='dress';renderBuddyPanel()}
 else if(a==='switchPanel'){openBuddyPanel('switch')}
 else if(a==='pickPet'){
  const pid=b.dataset.value||'';
  (async()=>{
   const ok=await persistBuddyPet(pid);if(!ok)return;
   const np=currentBuddyPet();if(np)catIdx=Math.max(0,CATS.findIndex(c=>c.id===np.type));
   if(buddyUid)localStorage.setItem(bkey('fpWebCat'),catIdx);
   setPose('touch',2.2);say('我是'+effectivePet().name+'喵~',3);
   hint={pose:'touch',until:Date.now()+2200};lastSig='';lastFramesKey='';
   await pushSync(true);renderBuddyPanel();
  })();
 }
 else if(a==='pickBreed'){
  (async()=>{
   catIdx=Math.max(0,CATS.findIndex(c=>c.id===Number(b.dataset.value)));await persistBuddyPet('',catIdx>=0?CATS[catIdx].id:0);if(buddyUid)localStorage.setItem(bkey('fpWebCat'),catIdx);
   setPose('touch',2.2);say('我是'+effectivePet().name+'喵~',3);
   hint={pose:'touch',until:Date.now()+2200};lastSig='';lastFramesKey='';
   await pushSync(true);renderBuddyPanel();
  })();
 }
 else if(a==='unequipAll'){
  if(dressBusy)return;dressBusy=true;
  (async()=>{try{let p=currentBuddyPet();if(p&&p.outfit){await act('equip',p.id,{item:'',kind:'outfit'});p=currentBuddyPet()}if(p&&p.head)await act('equip',p.id,{item:'',kind:'head'});lastSig='';lastFramesKey='';await pushSync(true);if(typeof render==='function')render();if($('modal')?.open)renderBuddyPanel()}catch(e){if(typeof toast==='function')toast(e.message)}finally{dressBusy=false}})();
 }
 else if(a==='goShop'){
  const p=currentBuddyPet();
  try{if(p)shopPet=p.id;shopCategory='服装';trial={};shopPreview='';shopOwned=false}catch{}
  if($('modal')?.open)$('modal').close();
  try{page='shop';render()}catch{}
 }
 else if(a==='switch'){
  const pets=(typeof d!=='undefined'&&Array.isArray(d.pets))?d.pets.filter(p=>!p.archived):[];
  const cur=currentBuddyPet(),i=pets.findIndex(p=>p.id===(cur&&cur.id));
  (async()=>{
   if(pets.length){const np=pets[(i+1)%pets.length];catIdx=Math.max(0,CATS.findIndex(c=>c.id===np.type));await persistBuddyPet(np.id)}
   else{catIdx=(catIdx+1)%CATS.length;await persistBuddyPet('',CATS[catIdx].id)}
   if(buddyUid)localStorage.setItem(bkey('fpWebCat'),catIdx);
   setPose('touch',2.2);say('我是'+effectivePet().name+'喵~',3);
   hint={pose:'touch',until:Date.now()+2200};lastSig='';lastFramesKey='';await pushSync(true);
   if($('modal')?.open)renderBuddyPanel();
  })();
 }
 else if(a==='dance'){setPose('dance',3.5);say('喵呜~ 跳舞啦！',3);hint={pose:'dance',until:Date.now()+3500};pushSync(true)}
 else if(a==='sleep'){setPose('sleep',9);say('晚安… Zzz',2.8);hint={pose:'sleep',until:Date.now()+9000};pushSync(true)}
 else if(a==='hide'){hidden=true;if(buddyUid)localStorage.setItem(bkey('fpWebBuddyHidden'),'1')}
 else if(a==='toggleHide'){hidden=!hidden;if(buddyUid)localStorage.setItem(bkey('fpWebBuddyHidden'),hidden?'1':'0');if($('modal')?.open)renderBuddyPanel()}
 else if(a==='syncNow'){
  b.disabled=true;pushSync(true).then(ok=>{if(typeof toast==='function')toast(ok?'已把当前伙伴形象与状态同步给桌面小猫':'同步未成功，请确认已登录后重试')}).finally(()=>{b.disabled=false});
 }
 else if(a==='nativeStart'||a==='nativeStop'){
  b.disabled=true;
  (a==='nativeStart'?pushSync(true):Promise.resolve(true)).then(()=>nativeCtl(a==='nativeStart'?'start':'stop')).then(x=>{
   updateNativeStatus(x.running,x.supported);
   if(typeof toast==='function')toast(x.message||'已操作');
   if(a==='nativeStart'&&$('modal')?.open)$('modal').close();
  }).catch(err=>{if(typeof toast==='function')toast(err.message);else alert(err.message)}).finally(()=>{b.disabled=false});
 }
});

function mountEntry(){
 const sb=document.querySelector('.side-bottom');
 if(sb&&!$('deskBuddyEntry')){
  const btn=document.createElement('button');btn.id='deskBuddyEntry';btn.className='nav-extra';btn.type='button';btn.textContent='桌面伙伴';
  sb.insertBefore(btn,sb.firstChild);
 }
}
mountEntry();
setTimeout(mountEntry,1500);
window.__buddySyncTest={pushSync,getFrames,effectivePet,buildSyncPayload,lastSync:()=>lastSyncOk};
requestAnimationFrame(renderLoop);
})();
