(()=>{
const ids=[0,1,2,3,4,5,6,12],$=id=>document.getElementById(id);
let stage=$('set'),meData=null,currentPetId=null,currentType=ids[0],saveChain=Promise.resolve(),lastFetchAt=0,urlPreview=false;
const params=new URLSearchParams(location.search);
const escText=s=>String(s??'');
const boundPet=()=>(currentPetId&&meData&&Array.isArray(meData.pets))?meData.pets.find(x=>x.id===currentPetId&&!x.archived)||null:null;
const petByType=t=>(meData&&Array.isArray(meData.pets))?meData.pets.find(x=>x.type===t&&!x.archived)||null:null;
const ownsItem=id=>!!id&&Array.isArray(meData?.inventory)&&meData.inventory.includes(id);
const hasOption=(el,v)=>[...el.options].some(o=>o.value===v);
function ensureOption(el,v,label){
 if(v&&!hasOption(el,v)){const o=document.createElement('option');o.value=v;o.textContent=label||v;el.appendChild(o)}
}
function bgThemeId(v){return v&&v!=='off'?v:'default'}
function wear(){
 const bg=bgThemeId($('bg').value);
 stage.className='model3d theme-'+bg;
 FocusPet3D.dress(stage,$('outfit').value||'',$('hat').value||'');
}
function freeze(on){
 $('freeze').setAttribute('aria-pressed',String(on));$('freeze').textContent=on?'继续动作':'定格动作';FocusPet3D.freeze(stage,on);
}
function fillInstanceSelect(){
 const sel=$('petInstance'),cur=currentPetId||'';
 const list=(meData&&Array.isArray(meData.pets))?meData.pets.filter(p=>!p.archived):[];
 sel.innerHTML=list.map(p=>{const spn=species[p.type]?.name||'',nm=escText(p.name||spn||p.type);return `<option value="${escText(p.id)}">${spn&&spn!==p.name?nm+' · '+escText(spn):nm}</option>`}).join('')+'<option value="">自由试穿样模</option>';
 if(cur&&list.some(p=>p.id===cur)){sel.value=cur}else{sel.value='';if(currentPetId)currentPetId=null}
}
function tagFor(kind,v,ownVal){
 if(v&&v===ownVal)return '（当前穿戴）';
 if(meData&&ownsItem(v))return '（已拥有）';
 return '（试穿）';
}
function fillKindSelect(sel,kind,emptyLabel,ownVal){
 const items=shopItems.filter(t=>t.kind===kind&&!t.archived&&(t.petType===undefined||t.petType===currentType));
 const ownItem=ownVal?shopItems.find(t=>t.id===ownVal&&t.kind===kind):null;
 const list=ownItem&&!items.some(t=>t.id===ownItem.id)?[...items,ownItem]:items;
 sel.innerHTML=`<option value="">${emptyLabel}</option>`+list.map(t=>`<option value="${t.id}">${escText(t.name)}${tagFor(kind,t.id,ownVal)}</option>`).join('');
 sel.value=ownVal&&hasOption(sel,ownVal)?ownVal:'';
}
function refreshTags(){
 const own=boundPet();
 const vals=[['outfit',own?own.outfit||'':''],['hat',own?own.head||'':''],['bg',own?own.background||'default':'default']];
 vals.forEach(([k,ownVal])=>{
  const el=$(k);
  [...el.options].forEach(o=>{if(!o.value||(k==='bg'&&o.value==='default'))return;const base=o.textContent.replace(/（当前穿戴）|（已拥有）|（试穿）/g,'');o.textContent=base+tagFor(k,o.value,ownVal)});
 });
}
function fillBgSelect(ownBg){
 const items=shopItems.filter(t=>t.kind==='background'&&!t.archived&&t.id!=='default');
 const ownItem=ownBg&&ownBg!=='default'?shopItems.find(t=>t.id===ownBg&&t.kind==='background'):null;
 const list=ownItem&&!items.some(t=>t.id===ownItem.id)?[...items,ownItem]:items;
 $('bg').innerHTML='<option value="default">冰蓝影棚</option>'+list.map(t=>`<option value="${t.id}">${escText(t.name)}${tagFor('background',t.id,ownBg)}</option>`).join('');
 $('bg').value=hasOption($('bg'),ownBg)?ownBg:'default';
}
function fillSelects(){
 const own=boundPet();
 const ownOutfit=own?(own.outfit||''):'',ownHead=own?(own.head||''):'',ownBg=own?(own.background||'default'):'default';
 fillKindSelect($('outfit'),'outfit','不穿衣服',ownOutfit);
 fillKindSelect($('hat'),'head','不戴饰品',ownHead);
 fillBgSelect(ownBg);
}
function updateHeaderLabels(){
 const sp=species[currentType]||species[ids[0]];
 $('number').textContent='N° '+String(Math.max(0,ids.indexOf(currentType))+1).padStart(2,'0')+' / 08';
 $('name').textContent=sp.name;$('title').textContent=sp.title||'';
 $('cast').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.id===currentType)));
}
function replaceStageForType(t){
 const prevView=window.FocusPet3D&&FocusPet3D.getView?FocusPet3D.getView(stage):null;
 const next=stage.cloneNode(true);
 next.dataset.pet3d=String(t);next.dataset.outfit='';next.dataset.head='';
 delete next.dataset.ready;delete next.dataset.rendered;delete next.dataset.motion;delete next.dataset.renderer;
 next.className='model3d theme-'+bgThemeId($('bg').value);
 const status=next.querySelector('.model-status');if(status){status.hidden=false;status.textContent='正在加载伙伴…';status.className='model-status'}
 const autoBtn=next.querySelector('[data-3d="auto"]');if(autoBtn)autoBtn.setAttribute('aria-pressed','false');
 stage.replaceWith(next);stage=next;
 if(prevView&&FocusPet3D.restore)FocusPet3D.restore(stage,prevView);
 $('freeze').setAttribute('aria-pressed','false');$('freeze').textContent='定格动作';
}
function syncNote(extra){
 const p=boundPet(),hint=$('hint');
 let base;
 if(!meData)base='当前未登录账号，这里只作自由试穿预览；登录后可回显并同步伙伴穿搭。';
 else if(!p)base='当前为自由试穿样模，搭配只在本页预览，不会改动任何伙伴；在上方「当前伙伴」选择伙伴即可同步。';
 else {const spn=species[p.type]?.name||'';base=`当前绑定「${p.name}」${spn&&spn!==p.name?'（'+spn+'）':''}：选择已拥有的服装或饰品会自动保存并同步到家园、学习、桌面小猫等界面；未拥有的款式仅在本页试穿预览，不扣金币。`;}
 if(urlPreview)base+=' 当前包含链接参数带来的预览搭配，尚未写入账号。';
 hint.textContent=extra?base+' '+extra:base;
}
function applyBoundLook(){
 const own=boundPet();
 fillSelects();
 if(own){$('outfit').value=own.outfit||'';$('hat').value=own.head||'';$('bg').value=hasOption($('bg'),own.background||'default')?(own.background||'default'):'default'}
 wear();updateHeaderLabels();syncNote();
}
function chooseSpecies(t){
 const prevType=currentType;
 currentType=t;
 const own=petByType(t);
 currentPetId=own?own.id:null;
 if(t!==prevType)replaceStageForType(t);
 fillInstanceSelect();
 applyBoundLook();
}
$('cast').innerHTML=ids.map(i=>`<button type="button" data-id="${i}" aria-pressed="false"><img src="${FocusPet3D.portrait(i)}" alt="">${species[i].name}</button>`).join('');
$('moves').innerHTML=[['idle','呼吸'],['walk','散步'],['play','跳跃'],['feed','喂食'],['bath','洗澡'],['rest','小憩'],['touch','摸摸'],['train','训练'],['dance','跳舞']].map(([a,n])=>`<button type="button" data-motion="${a}">${n}</button>`).join('');

function queueSync(kind,val){
 const p=boundPet();
 if(!meData||!p||p.id!==currentPetId){syncNote();return}
 if(kind==='background'){
  val=val||'default';
  const cur=p.background||'default';
  if(cur===val){syncNote();return}
 }else{
  val=val||'';
  if(val!==''&&!ownsItem(val)){syncNote(`「${shopItems.find(t=>t.id===val)?.name||val}」尚未拥有，仅作本地试穿预览，不会写入账号。`);return}
  if((p[kind]||'')===val){syncNote();return}
 }
 const petId=p.id,petName=p.name,petType=p.type,targetType=currentType,curPetId=currentPetId;
 $('hint').textContent='正在保存并同步装扮…';
 saveChain=saveChain.then(async()=>{
  try{
   const clearIt=val===''||(kind==='background'&&val==='default');
   const body=clearIt?{action:'equip',value:petId,item:'',kind}:{action:'equip',value:petId,item:val,kind};
   const r=await fetch('/api/action',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
   const x=await r.json();
   if(!r.ok)throw Error(x.error||'保存失败');
   meData=x.data;lastFetchAt=Date.now();urlPreview=false;
   try{localStorage.setItem('fpPetLookUpdated',String(Date.now()))}catch{}
   if(currentPetId===curPetId&&currentType===targetType&&boundPet()){
    fillInstanceSelect();
    refreshTags();
    const cur=boundPet();
    $('outfit').value=cur.outfit||'';$('hat').value=cur.head||'';$('bg').value=hasOption($('bg'),cur.background||'default')?(cur.background||'default'):'default';
    wear();
    syncNote(`已同步到「${cur.name}」，家园、学习、桌面小猫等界面都会更新为最新穿搭。`);
   }else{
    syncNote(`已为「${petName}」保存所选${kind==='background'?'背景':'穿搭'}。`);
   }
  }catch(e){
   if(currentPetId===curPetId)syncNote(`本地试穿效果已保留；同步失败：${e.message||'操作未完成'}`);
  }
 });
}

$('petInstance').addEventListener('change',()=>{
 const v=$('petInstance').value;
 currentPetId=v||null;
 const own=boundPet();
 if(own){
  const prevType=currentType;currentType=own.type;
  if(prevType!==currentType)replaceStageForType(currentType);
 }
 urlPreview=false;
 fillInstanceSelect();
 applyBoundLook();
});
$('cast').addEventListener('click',e=>{const b=e.target.closest('button[data-id]');if(b){urlPreview=false;chooseSpecies(+b.dataset.id)}});
$('clear').addEventListener('click',()=>{
 urlPreview=false;
 $('outfit').value='';$('hat').value='';
 const hadBg=$('bg').value!=='default';
 $('bg').value='default';wear();
 const p=boundPet();
 if(p){
  queueSync('outfit','');queueSync('head','');if(hadBg)queueSync('background','default');
 }else syncNote('已清空自由样模的搭配，不影响任何已领养伙伴。');
});
for(const k of ['outfit','hat','bg'])$(k).addEventListener('change',()=>{
 urlPreview=false;
 wear();
 if(k==='outfit')queueSync('outfit',$('outfit').value);
 else if(k==='hat')queueSync('head',$('hat').value);
 else queueSync('background',$('bg').value);
});
$('freeze').addEventListener('click',()=>freeze($('freeze').getAttribute('aria-pressed')!=='true'));
$('moves').addEventListener('click',e=>{if(e.target.dataset.motion){freeze(false);FocusPet3D.play(stage,e.target.dataset.motion)}});
$('photo').addEventListener('click',()=>{
 if(!stage.dataset.rendered){$('hint').textContent='请等模型显示后再保存。';return}
 const c=stage.querySelector('canvas');if(!c)return;
 const link=document.createElement('a');link.download=species[currentType].name+'.png';link.href=c.toDataURL('image/png');link.click();
 $('hint').textContent='照片已生成，可在浏览器下载列表中查看。';
});

async function fetchAccount(){
 try{
  const r=await fetch('/api/me',{cache:'no-store'}),x=await r.json();
  lastFetchAt=Date.now();
  if(r.ok&&x&&x.data){meData=x.data;return true}
 }catch{}
 lastFetchAt=Date.now();return false;
}
function reloadAccountKeepView(){
 if(!meData)return;
 fetchAccount().then(ok=>{
  if(!ok)return;
  fillInstanceSelect();
  const own=boundPet();
  if(own){
   currentType=own.type;
   if(+stage.dataset.pet3d!==currentType)replaceStageForType(currentType);
   $('outfit').value=own.outfit||'';$('hat').value=own.head||'';
   $('bg').value=hasOption($('bg'),own.background||'default')?(own.background||'default'):'default';
   if(!urlPreview)wear();
  }
  fillSelects();
  if(own){$('outfit').value=own.outfit||'';$('hat').value=own.head||'';$('bg').value=hasOption($('bg'),own.background||'default')?(own.background||'default'):'default'}
  wear();updateHeaderLabels();syncNote();
 });
}
window.addEventListener('storage',e=>{if(e.key==='fpPetLookUpdated')reloadAccountKeepView()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()-lastFetchAt>5000)reloadAccountKeepView()});

fetchAccount().then(()=>{
 let initType=ids[0],initPetId=null;
 const urlPid=params.get('petId'),urlPet=params.get('pet'),pets=(meData&&Array.isArray(meData.pets))?meData.pets.filter(x=>!x.archived):[];
 if(urlPid&&pets.some(x=>x.id===urlPid)){
  const p=pets.find(x=>x.id===urlPid);initPetId=p.id;initType=p.type;
 }else if(urlPet!==null&&urlPet!==''&&ids.includes(Number(urlPet))){
  initType=Number(urlPet);
  const same=pets.filter(x=>x.type===initType);
  if(same.length){initPetId=(same.find(x=>x.id===meData?.active?.choice)||same[0]).id}
 }else if(pets.length){
  const defP=pets.find(x=>x.id===meData?.active?.choice)||pets.find(x=>x.outfit||x.head)||pets[0];
  initPetId=defP.id;initType=defP.type;
 }
 currentPetId=initPetId;currentType=initType;
 if(+stage.dataset.pet3d!==initType)replaceStageForType(initType);
 fillInstanceSelect();
 fillSelects();
 let hasUrlLook=false;
 if(params.has('outfit')){
  const v=params.get('outfit')||'';
  if(v){const z=shopItems.find(t=>t.id===v);ensureOption($('outfit'),v,z?z.name:v)}
  $('outfit').value=v;hasUrlLook=true;
 }
 if(params.has('hat')){
  const v=params.get('hat')||'';
  if(v){const z=shopItems.find(t=>t.id===v);ensureOption($('hat'),v,z?z.name:v)}
  $('hat').value=v;hasUrlLook=true;
 }
 urlPreview=hasUrlLook;
 wear();freeze(false);updateHeaderLabels();syncNote();
 if(window.FocusPet3D&&FocusPet3D.scan)FocusPet3D.scan();
});
})();
