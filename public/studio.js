(()=>{
const ids=[0,1,2,3,4,5,6,12],$=id=>document.getElementById(id);
let stage=$('set'),id=5,meData=null,saveChain=Promise.resolve();
$('cast').innerHTML=ids.map(i=>`<button data-id="${i}"><img src="${FocusPet3D.portrait(i)}" alt="">${species[i].name}</button>`).join('');
$('bg').innerHTML='<option value="default">奶油影棚</option>'+shopItems.filter(t=>t.kind==='background'&&!t.archived).map(t=>`<option value="${t.id}">${t.name}</option>`).join('');
const ownedPet=t=>(meData?.pets||[]).find(p=>p.type===t&&!p.archived)||null;
const ownsItem=id=>!!id&&Array.isArray(meData?.inventory)&&meData.inventory.includes(id);
const hasOption=(el,v)=>[...el.options].some(o=>o.value===v);
function wear(){
 stage.className='model3d theme-'+$('bg').value;
 FocusPet3D.dress(stage,$('outfit').value,$('hat').value);
}
function syncNote(){
 const p=ownedPet(id);
 if(!meData){$('hint').textContent='当前未登录账号，这里只作自由试穿预览；登录后换已拥有的服饰会自动同步到你的伙伴。';return}
 if(!p){$('hint').textContent=`${species[id].name} 还未领养，可在此自由试穿预览；领养并换上已拥有的衣服后会同步到全站。`;return}
 $('hint').textContent=`当前与「${p.name}」联动：换已拥有的衣服/饰品会自动保存并同步到家园、学习、养护、农场、好友拜访和桌面小猫（图鉴保持原装）。未拥有的款式可免费试穿预览。`;
}
function choose(i){
 id=i;
 const own=ownedPet(i);
 const initOutfit=own&&own.outfit?own.outfit:'';
 const next=stage.cloneNode(true);
 next.dataset.pet3d=i;next.dataset.outfit='';next.dataset.head='';
 delete next.dataset.ready;delete next.dataset.rendered;delete next.dataset.motion;
 const status=next.querySelector('.model-status');status.hidden=false;status.textContent='正在加载伙伴…';status.className='model-status';
 next.querySelector('[data-3d="auto"]').setAttribute('aria-pressed','false');
 stage.replaceWith(next);stage=next;
 $('number').textContent='N° '+String(ids.indexOf(i)+1).padStart(2,'0')+' / 08';
 $('name').textContent=species[i].name;$('title').textContent=species[i].title;
 $('cast').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.id===i)));
 for(const [key,kind,label] of [['outfit','outfit','不穿衣服'],['hat','head','不戴饰品']]){
  $(key).innerHTML=`<option value="">${label}</option>`+shopItems.filter(t=>t.petType===i&&t.kind===kind&&!t.archived).map(t=>`<option value="${t.id}">${t.name}${meData?(ownsItem(t.id)?'':' · 试穿'):''}</option>`).join('');
 }
 $('outfit').value=initOutfit&&hasOption($('outfit'),initOutfit)?initOutfit:'';
 $('hat').value=own&&hasOption($('hat'),own.head)?own.head:'';
 wear();freeze(false);syncNote();
}
function queueSync(kind,val){
 const p=ownedPet(id);
 if(!meData||!p){syncNote();return}
 if(val!==''&&!ownsItem(val)){syncNote();return}
 const petId=p.id,petName=p.name,petType=id;
 $('hint').textContent='正在保存并同步装扮…';
 saveChain=saveChain.then(async()=>{
  try{
   const body={action:'equip',value:petId,item:val};if(val==='')body.kind=kind;
   const r=await fetch('/api/action',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
   const x=await r.json();
   if(!r.ok)throw Error(x.error||'保存失败');
   meData=x.data;
   try{localStorage.setItem('fpPetLookUpdated',String(Date.now()))}catch{}
   if(id===petType){const p2=ownedPet(petType)||{name:petName};$('hint').textContent=`已给「${p2.name}」换好并同步：家园、学习、养护、农场、好友拜访和桌面小猫都会穿这套（图鉴保持原装）。`;}
  }catch(e){
   if(id===petType)$('hint').textContent=`本地试穿效果已保留；同步到账号失败：${e.message}`;
  }
 });
}
function freeze(on){
 $('freeze').setAttribute('aria-pressed',String(on));$('freeze').textContent=on?'继续动作':'定格动作';FocusPet3D.freeze(stage,on);
}
$('freeze').onclick=()=>freeze($('freeze').getAttribute('aria-pressed')!=='true');
$('cast').onclick=e=>{const b=e.target.closest('button');if(b)choose(+b.dataset.id)};
$('clear').onclick=()=>{$('outfit').value=$('hat').value='';$('bg').value='default';wear();queueSync('outfit','');queueSync('head','')};
for(const k of ['outfit','hat','bg'])$(k).onchange=()=>{wear();if(k==='outfit')queueSync('outfit',$('outfit').value);else if(k==='hat')queueSync('head',$('hat').value);else{const p=ownedPet(id);$('hint').textContent=p?`背景仅作本次试穿预览；服装与饰品会自动同步给「${p.name}」。`:'背景仅作本次试穿预览。'}};
$('moves').innerHTML=[['idle','呼吸'],['walk','散步'],['play','跳跃'],['feed','喂食'],['bath','洗澡'],['rest','小憩'],['touch','摸摸'],['train','训练'],['dance','跳舞']].map(([a,n])=>`<button data-motion="${a}">${n}</button>`).join('');
$('moves').onclick=e=>{if(e.target.dataset.motion){freeze(false);FocusPet3D.play(stage,e.target.dataset.motion)}};
$('photo').onclick=()=>{
 if(!stage.dataset.rendered){$('hint').textContent='请等模型显示后再保存。';return}
 const link=document.createElement('a');link.download=species[id].name+'.png';link.href=stage.querySelector('canvas').toDataURL('image/png');link.click();
 $('hint').textContent='照片已生成，可在浏览器下载列表中查看。';
};
async function loadAccount(){
 try{
  const r=await fetch('/api/me',{cache:'no-store'}),x=await r.json();
  if(r.ok&&x.role!=='admin'&&x.data){meData=x.data;return}
 }catch{}
 meData=null;
}
const params=new URLSearchParams(location.search),initialId=Number(params.get('pet'));
loadAccount().then(()=>{
 choose(ids.includes(initialId)?initialId:id);
 for(const key of ['outfit','hat']){const value=params.get(key);if(value&&hasOption($(key),value)){$(key).value=value;wear();queueSync(key==='hat'?'head':'outfit',value)}}
});
})();
