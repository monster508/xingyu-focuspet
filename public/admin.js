'use strict';
const $=id=>document.getElementById(id);
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dur=s=>`${Math.floor(s/3600)} 小时 ${Math.floor(s/60)%60} 分`;
const time=x=>x?new Date(x).toLocaleString('zh-CN'):'—';
const cropNames={clover:'幸运草',carrot:'胡萝卜',sunflower:'向日葵',blueberry:'蓝莓',tomato:'番茄',corn:'甜玉米',strawberry:'草莓',peach:'水蜜桃',grape:'紫葡萄',watermelon:'大西瓜',pumpkin:'金南瓜',dragonfruit:'火龙果'};
let rows=[];
async function api(p,b){
 const r=await fetch('/api/'+p,{method:b===undefined?'GET':'POST',headers:{'X-FocusPet-Admin':'1',...(b===undefined?{}:{'Content-Type':'application/json'})},body:b===undefined?undefined:JSON.stringify(b),cache:'no-store'});
 const x=await r.json();if(!r.ok)throw Error(x.error);return x;
}
async function openAdmin(){
 const x=await api('me');if(x.role!=='admin')throw Error('当前账号不是管理员，请先退出普通用户账号');
 $('login').hidden=true;$('dashboard').hidden=false;await load();renderCatalog(await api('admin/catalog'));
}
async function load(){
 try{
  rows=(await api('admin/users')).users;
  const m=(v,k)=>`<div class="metric"><div><b>${v}</b><small>${k}</small></div></div>`;
  $('metrics').innerHTML=m(rows.length,'注册用户')+m(dur(rows.reduce((s,r)=>s+r.seconds,0)),'累计学习')+m(rows.reduce((s,r)=>s+r.pets,0),'萌宠总数')+m(rows.reduce((s,r)=>s+r.growing,0),'田中作物')+m(rows.filter(r=>r.issues.length).length,'待检查用户');
  render();
 }catch(e){$('message').textContent=e.message}
}
function render(){
 const q=$('search').value.trim().toLowerCase();
 $('rows').innerHTML=rows.filter(r=>r.name.toLowerCase().includes(q)).map(r=>`<tr><td>${esc(r.name)}<br><small>${new Date(r.joined).toLocaleDateString('zh-CN')}</small></td><td>${dur(r.seconds)}</td><td>${r.count}</td><td>${r.pets}</td><td>${r.growing} 块种植中<br><small>仓库 ${r.barn} · 种子 ${r.seeds}</small></td><td>${r.goal} 分钟</td><td>${r.disabled?'停用':'正常'}</td><td>${r.issues.length?`<span class="admin-issue">${r.issues.length} 项异常</span>`:'<span class="admin-ok">正常</span>'}</td><td><button class="soft" data-detail="${r.id}">完整详情</button> <button class="outline" data-toggle="${r.id}">${r.disabled?'启用':'停用'}</button></td></tr>`).join('')||'<tr><td colspan="9">暂无用户</td></tr>';
}
function renderCatalog(x){
 const current=x.pets.map((p,id)=>({...p,id})).filter(p=>!p.legacy),legacy=x.pets.map((p,id)=>({...p,id})).filter(p=>p.legacy);
 $('petCatalog').innerHTML=current.map(p=>`<article class="panel admin-pet-card"><div class="scene"><div class="model3d" data-pet3d="${p.id}"><canvas class="model-canvas" aria-label="${esc(p.name)} 像素外观"></canvas><span class="model-status">加载宠物…</span></div></div><h3>${esc(p.name)} <small class="rarity">${esc(p.rarity)}</small></h3><p>${esc(p.title)}</p><small>宠物 ID ${p.id} · 解锁 ${p.min} 分钟 / ${p.n} 次学习</small></article>`).join('');
 $('legacyCatalog').innerHTML=`<div class="section-title admin-legacy-title"><div><h2>旧版宠物档案（${legacy.length}）</h2><p>仅用于兼容历史账号，当前不能新领养。</p></div></div><div class="admin-legacy-grid">${legacy.map(p=>`<div class="panel"><h3>${esc(p.name)}</h3><p>${esc(p.title)} · ${esc(p.rarity)}</p><small>宠物 ID ${p.id} · 旧版档案</small></div>`).join('')}</div>`;
 $('cropCatalog').innerHTML=Object.entries(x.crops).map(([id,c])=>`<article class="panel admin-crop-card"><div class="panel-head"><div><h3>${esc(c.name)}</h3><small>作物 ID ${esc(id)} · ${c.minutes} 分钟成熟</small></div><span class="tag">${c.seeds} 粒种子</span></div><div class="admin-crop-stages">${['种子','幼苗','生长','成熟'].map((name,stage)=>`<div><svg viewBox="0 0 32 32" shape-rendering="crispEdges" aria-label="${esc(c.name)}${name}阶段">${cropArt(id,stage)}</svg><b>${name}</b></div>`).join('')}</div><p>成熟收获 2 个 · 每个售价 ${c.sell} 金币 · 被偷后最低收获 1 个</p></article>`).join('');
}
function detailHtml(x){
 const d=x.data,now=x.serverNow;
 const pets=d.pets.map(p=>`<div class="admin-object"><div><b>${esc(p.name)}</b><small>ID ${esc(p.id)} · 类型 ${p.type} · Lv.${1+Math.floor(Math.sqrt((p.xp||0)/30))}</small></div><span>${dur(p.seconds||0)} · 亲密 ${p.mood}</span><small>饱食 ${p.hunger} · 清洁 ${p.cleanliness} · 活力 ${p.rest} · 经验 ${p.xp||0}</small><small>服装 ${esc(p.outfit||'无')} · 饰品 ${esc(p.head||'无')} · 背景 ${esc(p.background||'默认')}</small></div>`).join('')||'<p>暂无宠物</p>';
 const gardens=Array.from({length:Math.max(3,d.garden.length)},(_,i)=>d.garden[i]).map((g,i)=>g?`<div class="admin-object"><b>${i+1} 号地 · ${esc(cropNames[g.crop]||g.crop||'未知作物')}</b><span>${now>=g.readyAt?'已成熟':`生长中 · ${time(g.readyAt)} 成熟`}</span><small>播种 ${time(g.plantedAt)} · ${g.watered?'已浇水':'未浇水'} · 被偷 ${g.stolen||0} 次</small></div>`:`<div class="admin-object"><b>${i+1} 号地</b><span>空地</span></div>`).join('');
 const barn=Object.entries(d.barn).map(([k,v])=>`<span class="admin-chip">${esc(cropNames[k]||k)} × ${v}</span>`).join('')||'<span class="muted">仓库为空</span>';
 const inventory=d.inventory.map(v=>`<span class="admin-chip">${esc(v)}</span>`).join('')||'<span class="muted">暂无收藏</span>';
 const issues=x.issues.length?`<div class="admin-issue-box"><b>发现 ${x.issues.length} 项异常</b>${x.issues.map(v=>`<div>· ${esc(v)}</div>`).join('')}</div>`:'<div class="admin-ok-box">自动巡检未发现异常</div>';
 const records=[...d.records].reverse().map(r=>`<div class="record"><div>${esc(r.subject)}<small>${time(r.end)} · ${esc(r.pet)}</small></div><span>${r.seconds} 秒</span></div>`).join('')||'<p>暂无记录</p>';
 return `<h2>${esc(x.user.name)}</h2><p>${dur(x.user.seconds)} · ${x.user.count} 次学习 · 用户 ID ${esc(x.user.id)}</p><div class="admin-resource"><span>金币 <b>${d.coins}</b></span><span>能量 <b>${d.energy}</b></span><span>食物 <b>${d.food}</b></span><span>种子 <b>${d.seeds}</b></span></div>${issues}<h3>萌宠养成（${d.pets.length}）</h3>${pets}<h3>农田状态（${d.garden.filter(Boolean).length}/3）</h3>${gardens}<h3>农产品仓库</h3><div class="admin-chips">${barn}</div><h3>已拥有商品（${d.inventory.length}）</h3><div class="admin-chips">${inventory}</div><h3>当前学习</h3><p>${d.active?`${esc(d.active.subject)} · ${d.active.started?'计时中':'已暂停'} · 开始于 ${time(d.active.started)}`:'没有进行中的学习'}</p><h3>学习记录（${d.records.length}）</h3>${records}<details class="admin-raw"><summary>原始数据 JSON（排查 Bug）</summary><pre>${esc(JSON.stringify(d,null,2))}</pre></details>`;
}
$('adminTabs').onclick=e=>{
 const b=e.target.closest('[data-admin-tab]');if(!b)return;
 for(const x of $('adminTabs').querySelectorAll('button'))x.classList.toggle('selected',x===b);
 for(const name of ['users','pets','crops'])$(name+'View').hidden=name!==b.dataset.adminTab;
 window.scrollTo({top:0,behavior:'smooth'});
};
$('loginForm').onsubmit=async e=>{e.preventDefault();try{await api('login',{name:$('username').value,password:$('password').value,remember:false,scope:'admin'});await openAdmin()}catch(e){$('loginError').textContent=e.message}};
$('search').oninput=render;$('refresh').onclick=load;
$('logout').onclick=async()=>{await api('logout',{});location.reload()};
$('close').onclick=()=>$('detail').close();
$('rows').onclick=async e=>{
 const b=e.target.closest('button');if(!b)return;
 try{
  if(b.dataset.detail){const x=await api('admin/detail?id='+encodeURIComponent(b.dataset.detail));$('detailBody').innerHTML=detailHtml(x);$('detail').showModal();$('detail').scrollTop=0}
  if(b.dataset.toggle&&confirm('确认更改账号状态？')){await api('admin/toggle',{id:b.dataset.toggle});await load()}
 }catch(e){$('message').textContent=e.message}
};
$('changePassword').onclick=async()=>{
 const old=prompt('原密码'),password=old&&prompt('新密码（至少8位）');if(!password)return;
 try{await api('admin/password',{old,password});$('message').textContent='密码已修改'}catch(e){$('message').textContent=e.message}
};
$('export').onclick=()=>{
 const q=x=>'"'+String(x).replace(/^[=+\-@]/,"'$&").replace(/"/g,'""')+'"';
 const text='\ufeff昵称,累计秒数,次数,宠物数,种植地块,仓库数量,种子,目标分钟,异常数,状态\n'+rows.map(r=>[r.name,r.seconds,r.count,r.pets,r.growing,r.barn,r.seeds,r.goal,r.issues.length,r.disabled?'停用':'正常'].map(q).join(',')).join('\n');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'text/csv'}));a.download='学习用户.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
};
openAdmin().catch(()=>{});
