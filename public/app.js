'use strict';
if(typeof window!=='undefined'&&(location.protocol==='http:'||location.protocol==='https:'))window.FOCUSPET_HUB_BASE=location.origin;
const $=id=>document.getElementById(id), esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const UI_PIX_GRID={"arrow":["0000000000000000","0000000000000000","0000000000000000","0000011100000000","0000012221000000","0000001222100000","0000000133100000","0000000014100000","0000000122100000","0000001222100000","0000012221000000","0000011100000000","0000000000000000","0000000000000000","0000000000000000","0000000000000000"],"bag":["0000000000000000","0000000000000000","0000000000000000","0000011111100000","0000111111110000","0000116666110000","0011111111111100","0124442222222210","0123322222222210","0122222222222210","0122222662222210","0122222222222210","0122222222222210","0133333333333310","0011111111111100","0000000000000000"],"bolt":["0000000000000000","0000000011111000","0000000114410000","0000001144100000","0000011441000000","0000113330000000","0001133330000000","0011222222221000","0001122222210000","0000011222210000","0000001122100000","0000000133100000","0000000221000000","0000004110000000","0000111000000000","0000000000000000"],"book":["0000000000000000","0000000000000000","0000000000000000","0111111001111110","0166666446666610","0166666556666610","0163336556333610","0166666556666610","0164446556444610","0166666556666610","0164466556644610","0166666446666610","0166666116666610","0111111111111110","0011111111111100","0000000000000000"],"bubble":["0000000000000000","0000000000000000","0000111111110000","0011666666661100","0116666666666110","0166666666666610","0166226226226610","0166666666666610","0166666666666610","0166666666666610","0015555555555100","0001111001110000","0011100000110000","0011000000000000","0000000000000000","0000000000000000"],"chart":["0000000000000000","0110000000000000","0110000000000000","0110000000000000","0110000000014100","0110000000014100","0110131000012100","0110131011012100","0110131011012100","0110121012012100","0110121012012100","0110121012012100","0110121012012100","0111111111111110","0000000000000000","0000000000000000"],"clock":["0000000000000000","0000000000000000","0000011111100000","0001144444411000","0001666666661000","0016666666666100","0016666116666100","0166666116666610","0166666111166610","0166666661116610","0016666666666100","0016666666666100","0001555555551000","0001155555511000","0000011111100000","0000000000000000"],"coin":["0000000000000000","0000000000000000","0000001111000000","0000133333310000","0001242222421000","0012426666242100","0012266226622100","0012262222622100","0012262222622100","0012266226622100","0012226666222100","0001222222221000","0000122222210000","0000001111000000","0000000000000000","0000000000000000"],"compass":["0000000000000000","0000001111000000","0000114444110000","0001666666661000","0016666666226100","0016666662266100","0166666622666610","0166666226666610","0166662266666610","0166622666666610","0015335555555100","0014455555555100","0001555555551000","0000115555110000","0000001111000000","0000000000000000"],"crown":["0000000000000000","0000000000000000","0000000000000000","0010000110000100","0121001221001210","0122112222112210","0122222222222210","0122222222222210","0122622662262210","0122622662262210","0133333333333310","0111111111111110","0000000000000000","0000000000000000","0000000000000000","0000000000000000"],"dex":["0000000000000000","0000000000000000","0011111001111100","0014421001333100","0013331001222100","0013331001222100","0011111001111100","0000000000000000","0000000000000000","0011111001111100","0013331001442100","0012221001333100","0012221001333100","0011111001111100","0000000000000000","0000000000000000"],"flag":["0000000000000000","0000000000000000","0001111111110000","0001124444210000","0001122222221000","0001133333331000","0001122222210000","0001122222100000","0001122221000000","0001100000000000","0001100000000000","0001100000000000","0001100000000000","0001100000000000","0011110000000000","0000000000000000"],"gear":["0000000000000000","0000001111000000","0000001111000000","0001111111111000","0001442222221000","0014411111122100","0122116666112210","0122166666612210","0122166666612210","0122116666112210","0012211111122100","0001333333331000","0001111111111000","0000001111000000","0000001111000000","0000000000000000"],"heart":["0000000000000000","0000000000000000","0000000000000000","0011110000111100","0122221001222210","0126662222222210","0124422222222210","0122222222222210","0012222222222100","0001222222221000","0000122222210000","0000013333100000","0000001111000000","0000000110000000","0000000000000000","0000000000000000"],"home":["0000000000000000","0000000000000000","0000000110000000","0000013333100000","0000144422210000","0001222222221000","0012222222222100","0113333333333110","0016666666666100","0016666662226100","0016666663336100","0016666663336100","0016666662226100","0015555552225100","0111111111111110","0000000000000000"],"leaf":["0000000000000000","0000000000000000","0000000011111000","0000011444444100","0000126666222210","0001255522222100","0012222222221000","0013444443310000","0001333333100000","0000133331000000","0000011110000000","0001110000000000","0111000000000000","0000000000000000","0000000000000000","0000000000000000"],"mail":["0000000000000000","0000000000000000","0000000000000000","0011111111111100","0126666666666210","0164266666624610","0166226666226610","0166622662266610","0166666226666610","0165566666655610","0166556666556610","0166666666666610","0166666666666610","0011111111111100","0000000000000000","0000000000000000"],"medal":["0000000000000000","0000121001210000","0000013113100000","0000001111000000","0000013333100000","0000122222210000","0001222222221000","0001222662221000","0012266666622100","0012226666222100","0012225522222100","0001333333331000","0000133333310000","0000011111100000","0000000000000000","0000000000000000"],"moon":["0000000000000000","0000000000000000","0000001111100000","0000133331110000","0001442211100000","0016622110000000","0014221100000000","0122221100000000","0122221100000000","0012222110000000","0012222211000000","0001222244411000","0000113333331100","0000001111111100","0000000000000000","0000000000000000"],"note":["0000000000000000","0001111111111000","0001666666661000","0001666666661000","0001622226661000","0001666666661000","0001644444461000","0001666666661000","0001644444461000","0001666666661100","0001666666631100","0001666666633110","0001555555545510","0001555555544410","0001111111111100","0000000000000000"],"paw":["0000000000000000","0000110000110000","0001221001221000","0001441001441000","0001111001111000","0131110000111310","0121012222101210","0111166222211110","0012222222222100","0012222222222100","0001333333331000","0000111111110000","0000011111100000","0000000000000000","0000000000000000","0000000000000000"],"pin":["0000000000000000","0000000000000000","0000011111100000","0001122222211000","0012266666622100","0012266666622100","0012244444422100","0012222222222100","0012222222222100","0001333333331000","0000111111110000","0000011111100000","0000001111000000","0000000110000000","0000000000000000","0000000000000000"],"pumpkin":["0000000000000000","0000000110000000","0000000110000000","0000111221110000","0011422222241100","0123442222443210","0123442222443210","0123422222243210","0123422222243210","0123422222243210","0123422222243210","0011422222241100","0000111111110000","0000000000000000","0000000000000000","0000000000000000"],"shop":["0000000000000000","0000000000000000","0001111111111000","0012211221122100","0122663366226610","0122663366226610","0111111111111110","0116666666666110","0016666666666100","0016555566226100","0016444466336100","0016444466336100","0016666666226100","0011111111111100","0111111111111110","0000000000000000"],"spark":["0000000000000000","0000000110000000","0000000110000000","0000000110000000","0000001441000000","0000001221000000","0001226662221000","0133333333333310","0001222222221000","0000001221000000","0000001331000000","0000000110000000","0000000110000000","0000000110000000","0000000000000000","0000000000000000"],"sprout":["0000000000000000","0000000000000000","0000000000000000","0011111001111100","0122222212222210","0144443333333310","0013333112221000","0001111111100000","0000000310000000","0000000210000000","0000000210000000","0000000210000000","0000111111110000","0001444444441000","0011111111111100","0000000000000000"],"star":["0000000000000000","0000000110000000","0000001441000000","0000001221000000","0000012222100000","0126622222222210","0012662222222100","0001222222221000","0000122222210000","0000012222100000","0000133322210000","0012210000122100","0111000000001110","0110000000000110","0000000000000000","0000000000000000"],"sun":["0000000000000000","0000000220000000","0000000220000000","0002200220022000","0002011111102000","0000122222210000","0001366633331000","0221466444441220","0221444444441220","0001133333311000","0000122222210000","0002011111102000","0002200220022000","0000000220000000","0000000220000000","0000000000000000"],"task":["0000000000000000","0000011111100000","0000133333310000","0011111111111100","0016664444666100","0016666666666100","0016666666622100","0016666666222100","0016622662226100","0016662222266100","0016666222666100","0016666666666100","0016655555566100","0011111111111100","0001111111111000","0000000000000000"],"trophy":["0000000000000000","0000000000000000","0000111111110000","0111122222211110","0336144422216330","0226144222216220","0016222222226100","0001112222111000","0000001111000000","0000000110000000","0000000110000000","0000012222100000","0000133333310000","0001111111111000","0000000000000000","0000000000000000"],"users":["0000000000000000","0000000000000000","0000000000111000","0000000001444100","0001111101444100","0014444410111000","0012222211111100","0012222212222210","0001333112222210","0000111012222210","0011111111333100","0122222221000000","0122222221000000","0012222210000000","0001111100000000","0000000000000000"]};
const UI_PIX_PAL=['','#232848','#3f7fd9','#6ba6f5','#9cc8f0','#dbe9fb','#ffffff'],UI_PIX_CACHE={};
function uiPix(name){
 if(UI_PIX_CACHE[name])return UI_PIX_CACHE[name];
 const g=UI_PIX_GRID[name]||UI_PIX_GRID.star,by={};
 for(let y=0;y<16;y++){const r=g[y];let x=0;while(x<16){const c=r[x];if(c==='0'){x++;continue}let w=1;while(x+w<16&&r[x+w]===c)w++;(by[c]||(by[c]=[])).push('M'+x+' '+y+'h'+w+'v1h-'+w+'z');x+=w}}
 let p='';for(const c of Object.keys(by))p+='<path fill="'+UI_PIX_PAL[+c]+'" d="'+by[c].join('')+'"/>';
 return UI_PIX_CACHE[name]='<svg viewBox="0 0 16 16" width="16" height="16" shape-rendering="crispEdges" aria-hidden="true">'+p+'</svg>';
}
const INTRO_TAB_PIX={"quick":"flag","focus":"clock","pet":"home","farm":"leaf","social":"users","journal":"note","plan":"task","bubble":"bubble","bag":"bag","feedback":"mail"},INTRO_IC_PIX={"bolt":"bolt","clock":"clock","star":"star","paw":"heart","chart":"chart","home":"home","heart":"heart","dex":"dex","moon":"moon","sprout":"leaf","pumpkin":"pumpkin","friends":"users","bubble":"bubble","task":"task","shop":"shop","gear":"gear","trophy":"trophy"},INTRO_MAP_PIX={"focus":"book","room":"home","farm":"leaf","friends":"users","rank":"trophy","dex":"dex","shop":"shop","journal":"note","stats":"chart","tasks":"task","settings":"gear"};

const thresholds=[0,60,600,1800,3600,7200], stages=['萌宠蛋','破壳','幼崽','成长期','活力期','成熟期'];
let user=null,userFpid='',userWx=false,userName='',wxQuery='',wxMode='login',d=null,page='focus',register=false,mode='down',minutes=25,subject='自主学习',choice='new:0',toastId, busy=false, serverOffset=0, rankPeriod='all',friendQuery='',visitId=null;
let journalFilter='all',journalTag='',journalDayFilter='',journalMood='充实',journalTags=[],journalDraft='',journalDirty=false,journalHydrated=false,journalEditDay='',journalTodayDone=false,journalMeta=null,journalPosts=[],journalOffset=0,journalReqSeq=0,profileUid='',profileData=null,profileBack='journal',profileReqSeq=0;
async function api(path,body){const r=await fetch('/api/'+path,{method:body===undefined?'GET':'POST',headers:body===undefined?{}:{'Content-Type':'application/json'},body:body===undefined?undefined:JSON.stringify(body),cache:'no-store'});const x=await r.json();if(!r.ok)throw Error(x.error||'请求失败');return x}

/* 管理者身份与意见反馈模块：身份由服务端统一判定并返回 isManager，服务端再次独立鉴权。 */
let ADMIN_ACCOUNT_ID='65e3a747ff26a96eca9b',managerSuperId='65e3a747ff26a96eca9b',isManagerFlag=false,isSuperManagerFlag=false,hubNativePreferred=false;
const ADMIN_EMAIL_FALLBACK='bukao660bugaiming@qq.com';
let managerUnread=0,managerEmail=ADMIN_EMAIL_FALLBACK;
let managerTeamCache=null,managerTeamLoading=false,managerTeamErr='',managerTeamSeq=0,mgTeamCandidates=null,mgTeamLookupErr='',mgTeamLookupLoading=false,mgTeamBusy=false,mgConfirmKey='',mgConfirmTimer=null;
let mgTab='trial',mgTrial={outfit:'',head:'',background:'',bubble:''},mgTrialType=0,mgTrialInited=false,mgKind='all',mgArchived=true,mgQ='',mgCropOpen='',mgTrialNote='',mgBubbleTextIdx=0,mgEquipPetId='',mgShopBusy=false;
let mgUserCache=null,mgUserStats=null,mgUserLoading=false,mgUserErr='',mgUserFilter='registered',mgUserSort='created',mgUserQ='',mgUserSeq=0;
let mgFbCache=null,mgFbTotal=0,mgFbUnread=0,mgFbLoading=false,mgFbErr='',mgFbFilter='all',mgFbKind='all',mgFbSeq=0,mgReadBusy=false;
let fbKind='idea',fbDraft={title:'',content:'',ref:'',poemAuthor:'',poemKind:'modern'},fbSubmitting=false,fbMineCache=null,fbMineLoading=false;
const MG_QUICK_REPLIES=['感谢您的宝贵建议，我们已认真记录，会结合版本计划评估优化。','您反馈的问题已收到，我们正在核查处理，感谢耐心支持。','您的小诗已收到并进入审阅，感谢您的创作与分享。'];
const isAdmin=()=>!!user&&(isManagerFlag||user===ADMIN_ACCOUNT_ID);
const isSuperManager=()=>isAdmin()&&(isSuperManagerFlag||user===managerSuperId);
const MBTI_CODES_16=['INTJ','INTP','ENTJ','ENTP','INFJ','INFP','ENFJ','ENFP','ISTJ','ISFJ','ESTJ','ESFJ','ISTP','ISFP','ESTP','ESFP'];
const MBTI_FARMER_NAMES={INTJ:'建筑师',INTP:'逻辑学家',ENTJ:'指挥官',ENTP:'辩论家',INFJ:'提倡者',INFP:'调停者',ENFJ:'主人公',ENFP:'竞选者',ISTJ:'物流师',ISFJ:'守卫者',ESTJ:'总经理',ESFJ:'执政官',ISTP:'鉴赏家',ISFP:'探险家',ESTP:'企业家',ESFP:'表演者'};

function normFarmMbti(v){
 const m=String(v||'').trim().toUpperCase();
 return MBTI_CODES_16.includes(m)?m:'';
}
function myFarmMbti(){
 const direct=normFarmMbti(d&&d.farmMbti);if(direct)return direct;
 const prof=normFarmMbti(d&&d.profileInfo&&d.profileInfo.mbti);if(prof)return prof;
 try{const cached=normFarmMbti(profileInfoCache[user]&&profileInfoCache[user].profileInfo&&profileInfoCache[user].profileInfo.mbti);if(cached)return cached}catch{}
 return 'INFP';
}
function normFarmMbtiGender(v){return String(v||'').toLowerCase()==='f'?'f':'m'}
function myFarmMbtiGender(){return normFarmMbtiGender(d&&d.farmMbtiGender)}
function visitOwnerMbti(){
 try{
  const info=visitProfileCache[visitId]&&(visitProfileCache[visitId].profileInfo||visitProfileCache[visitId]);
  const m=normFarmMbti(info&&info.mbti);if(m)return m;
  const c=profileInfoCache[visitId]&&profileInfoCache[visitId].profileInfo;
  return normFarmMbti(c&&c.mbti)||'INFP';
 }catch{return 'INFP'}
}
function visitOwnerMbtiGender(){
 try{
  const info=visitProfileCache[visitId]&&(visitProfileCache[visitId].profileInfo||visitProfileCache[visitId]);
  const g=info&&info.farmMbtiGender;if(g==='m'||g==='f')return g;
 }catch{}
 return 'm';
}

const MBTI_FARMER_LOOKS={
 INTJ:{skin:'#f6d3b3',hair:'#323c66',hi:'#5b6ea6',top:'#3d4d82',pants:'#2e3a63',shoe:'#232c4b',collar:'#eef4ff',acc:'#6fb1ff',eye:'#4f86d8',style:'suit',blush:'#f2a9b4',glasses:1,hairMode:'side'},
 INTP:{skin:'#ffe2c8',hair:'#5c5364',hi:'#8b7f96',top:'#5f88b8',pants:'#3f5678',shoe:'#2b3c56',collar:'#e4f0ff',acc:'#9fd8ff',eye:'#4a90b8',style:'hoodie',blush:'#f4b4bc',hairMode:'messy'},
 ENTJ:{skin:'#f2c8a4',hair:'#232a45',hi:'#4e5c8a',top:'#2f4378',pants:'#24335a',shoe:'#1b2440',collar:'#ffffff',acc:'#58b8ff',eye:'#3d78c8',style:'suit',blush:'#eda6b2',hairMode:'slick'},
 ENTP:{skin:'#f7d0ae',hair:'#8a4b32',hi:'#c07852',top:'#6c56a8',pants:'#473d78',shoe:'#2f284f',collar:'#f5eeff',acc:'#d8a8ff',eye:'#8b5cd6',style:'jacket',blush:'#f5a9b8',hairMode:'spiky'},
 INFJ:{skin:'#ffe4cd',hair:'#2f4858',hi:'#5c7f92',top:'#3f968c',pants:'#2c6b66',shoe:'#214d4a',collar:'#eafaf6',acc:'#7ef0dc',eye:'#2e9c92',style:'coat',blush:'#f4b0b4',hairMode:'long',pin:'moon'},
 INFP:{skin:'#ffdfc2',hair:'#7d5846',hi:'#ad8065',top:'#f3ead8',pants:'#5a9e92',shoe:'#3d7369',collar:'#fff8ee',acc:'#f2b866',eye:'#4a9e88',style:'overall',blush:'#f9a8b8',hairMode:'soft',pin:'leaf'},
 ENFJ:{skin:'#f6cda9',hair:'#7c5238',hi:'#ad7d59',top:'#439e8c',pants:'#2f6e64',shoe:'#24524b',collar:'#effcf8',acc:'#f5c86e',eye:'#3a9c86',style:'coat',blush:'#f4a8a8',hairMode:'swept'},
 ENFP:{skin:'#ffdab8',hair:'#c2683c',hi:'#ec9a62',top:'#3f8d88',pants:'#2d6662',shoe:'#224a47',collar:'#fff6e2',acc:'#f5b942',eye:'#d88432',style:'hoodie',blush:'#ffa3ad',hairMode:'fluffy',pin:'star'},
 ISTJ:{skin:'#f5d0ac',hair:'#3a3f52',hi:'#6a728c',top:'#3f74ad',pants:'#2d527e',shoe:'#203b5e',collar:'#eaf3ff',acc:'#9fd0ff',eye:'#4678b4',style:'jacket',blush:'#f0aba8',glasses:1,hairMode:'neat'},
 ISFJ:{skin:'#ffe3c6',hair:'#8f6650',hi:'#bc906f',top:'#5b8fc0',pants:'#3c6488',shoe:'#2a4866',collar:'#f2f9ff',acc:'#6ec6ff',eye:'#558fc8',style:'vest',blush:'#f7aeb8',hairMode:'bob',pin:'clip'},
 ESTJ:{skin:'#efc6a2',hair:'#32303e',hi:'#615d72',top:'#3d608c',pants:'#2d4668',shoe:'#1f3049',collar:'#ffffff',acc:'#7ec4ff',eye:'#4672aa',style:'suit',blush:'#eca9a8',hairMode:'slick'},
 ESFJ:{skin:'#ffdcc0',hair:'#a66840',hi:'#d29264',top:'#6b8ec4',pants:'#476d99',shoe:'#314d70',collar:'#fff6ea',acc:'#f5c76e',eye:'#6a8fd0',style:'overall',blush:'#ffa8b4',hairMode:'twin'},
 ISTP:{skin:'#f4cca6',hair:'#454b58',hi:'#767f90',top:'#c87445',pants:'#53667c',shoe:'#364352',collar:'#f5f9ff',acc:'#ffd39e',eye:'#5f7f9c',style:'jacket',blush:'#eea8a0',hairMode:'wolf'},
 ISFP:{skin:'#ffe4ca',hair:'#7d5f78',hi:'#ab8ba3',top:'#e08972',pants:'#53749e',shoe:'#3b5478',collar:'#fff3ec',acc:'#ffd6a8',eye:'#b87b9a',style:'hoodie',blush:'#ffaab8',hairMode:'ponytail',pin:'clip'},
 ESTP:{skin:'#f2c59c',hair:'#52392e',hi:'#7e5c4b',top:'#d99238',pants:'#46586e',shoe:'#2f3c4c',collar:'#fff7ea',acc:'#fff0b3',eye:'#c88432',style:'vest',blush:'#f0a898',hairMode:'spiky'},
 ESFP:{skin:'#ffd6b6',hair:'#8a455f',hi:'#bc6e8b',top:'#d4537b',pants:'#5b4a78',shoe:'#3a3358',collar:'#fff2f7',acc:'#ffc9dd',eye:'#d45c88',style:'coat',blush:'#ff9eb8',hairMode:'wavy',pin:'star'}
};
function mbtiShade(hex,f){
 const n=parseInt(hex.slice(1),16),r=n>>16,g=(n>>8)&255,b=n&255;
 const c=v=>Math.max(0,Math.min(255,Math.round(v*f))).toString(16).padStart(2,'0');
 return '#'+c(r)+c(g)+c(b);
}
function mbtiLayerGrid(w=24,h=34){return Array.from({length:h},()=>Array(w).fill(null))}
function mbtiStampRows(grid,rows,x0,y0,map,outline){
 const pts=[];
 rows.forEach((row,ry)=>{for(let rx=0;rx<row.length;rx++){const ch=row[rx];if(ch==='.'||ch===' ')continue;const c=map[ch];if(c)pts.push([x0+rx,y0+ry,c])}});
 if(outline){
  const filled=new Set(pts.map(p=>p[0]+','+p[1]));
  const outs=new Set();
  for(const [x,y] of pts)for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy,k=nx+','+ny;if(!filled.has(k))outs.add(k)}
  for(const k of outs){const [nx,ny]=k.split(',').map(Number);if(nx>=0&&ny>=0&&nx<grid[0].length&&ny<grid.length)grid[ny][nx]=outline}
 }
 for(const [x,y,c] of pts)if(x>=0&&y>=0&&x<grid[0].length&&y<grid.length)grid[y][x]=c;
}
function mbtiGridToSvgPaths(grid){
 const byColor=new Map();
 for(let y=0;y<grid.length;y++){
  let x=0;const row=grid[y];
  while(x<row.length){
   const c=row[x];if(!c){x++;continue}
   let x2=x+1;while(x2<row.length&&row[x2]===c)x2++;
   let d=byColor.get(c);if(!d){d='';byColor.set(c,d)}
   byColor.set(c,d+`M${x} ${y}h${x2-x}v1h-${x2-x}z`);
   x=x2;
  }
 }
 let out='';for(const [c,d] of byColor)out+=`<path fill="${c}" d="${d}"/>`;
 return out;
}
const MBTI_HAIR_FRONT={
 side:[
  '.....HHHHHHHHHH.....',
  '...HHHHHHHHHHHHHH...',
  '..HHHHhhhhHHHHHHHH..',
  '..HHHhhhHHHHHHHHHH..',
  '..HHHHHHdHHHHHHHHH..',
  '..HHHHHd..HHHHHHHH..',
  '..HHHHd....dHHHHHH..',
  '..HHHd......HHHHHH..',
  '..HHd..........HHH..',
  '..HH...........HHH..'
 ],
 messy:[
  '....H..HHHHHH..H....',
  '..HHHHHHHHHHHHHHHH..',
  '.HHHHHhhhHHHHHHHHHH.',
  '.HHHHhhhHHHHHHHHHHH.',
  'HHHHHHHHHHHHHHHHHHHH',
  '.HHHHdHHHHHHdHHHHHH.',
  '.HHHd.HHHHHd.HHHHH..',
  '.HHH..HHHHd...HHHH..',
  '.HH............HHH..',
  '.HH............HHH..'
 ],
 slick:[
  '....HHHHHHHHHHHH....',
  '..HHHHHHHHHHHHHHHH..',
  '.HHHHHHhhhHHHHHHHHH.',
  '.HHHHHHHHHHHHHHHHHH.',
  '..HHHHHHHHHHHHHHHH..',
  '..HHHHHHHHdHHHHHHH..',
  '..HHHHHHHd.HHHHHHH..',
  '..HHHHHHd..HHHHHHH..',
  '..HHH..........HHH..',
  '..HHH..........HHH..'
 ],
 spiky:[
  '...H...HH..HH...H...',
  '..HHH.HHHHHHHH.HHH..',
  '.HHHHHHHHHHHHHHHHHH.',
  '.HHHHHHhhhHHHHHHHHH.',
  'HHHHHHHhhHHHHHHHHHHH',
  '.HHHHHHHHHHHHHHHHHH.',
  '.HHHHdHHHHHHdHHHHHH.',
  '.HHHd.HHHHHd.HHHHHH.',
  '.HHH...........HHHH.',
  '..H............HHH..'
 ],
 long:[
  '.....HHHHHHHHHH.....',
  '...HHHHHHHHHHHHHH...',
  '..HHHHHHHHHHHHHHHH..',
  '..HHHHhhhHHHHHHHHH..',
  '.HHHHHhhHHHHHHHHHHH.',
  '.HHHHHHHHHHHHHHHHHH.',
  '.HHHHHHdHHHHdHHHHHH.',
  '.HHHHHd..HH..dHHHHH.',
  '.HHHH..........HHHH.',
  '.HHHH..........HHHH.',
  '.HHHd..........HHHH.',
  '.HHH...........HHHH.'
 ],
 soft:[
  '.....HHHHHHHHHH.....',
  '...HHHHHHHHHHHHHH...',
  '..HHHHHHHHHHHHHHHH..',
  '..HHHhhhHHHHHHHHHH..',
  '.HHHHHHhhHHHHHHHHHH.',
  '.HHHHHHHHHHHHHHHHHH.',
  '.HHHHHddHHHHddHHHHH.',
  '.HHHHHH..HH..HHHHHH.',
  '.HHHH..........HHHH.',
  '.HHHH..........HHHH.',
  '.HHHH..........HHHH.',
  '.HHHH..........HHHH.'
 ],
 swept:[
  '....HHHHHHHHHHHH....',
  '..HHHHHHHHHHHHHHHH..',
  '.HHHHHHhhhHHHHHHHHH.',
  '.HHHHHHHHHHHHHHHHHH.',
  '..HHHHHHHHHHHHHHHH..',
  '..HHHHHHHHHHHHHHHHH.',
  '..HHHHHHdHHHHHHHHH..',
  '..HHHHHd..HHHHHHHH..',
  '..HHH..........HHH..',
  '..HHH..........HHH..'
 ],
 fluffy:[
  '...HH..HHHHHH..HH...',
  '.HHHHHHHHHHHHHHHHHH.',
  'HHHHHHHhhhHHHHHHHHHH',
  'HHHHHHhhhHHHHHHHHHHH',
  '.HHHHHHHHHHHHHHHHHH.',
  '.HHHHHHHHHHHHHHHHHH.',
  '.HHHHdHHHHHHHHdHHHH.',
  '.HHHd.HHHHHHHd.HHHH.',
  '.HHH............HHH.',
  '.HH..............HH.'
 ],
 neat:[
  '.....HHHHHHHHHH.....',
  '...HHHHHHHHHHHHHH...',
  '..HHHHHHHHHHHHHHHH..',
  '..HHHHhhhHHHHHHHHH..',
  '..HHHHHHHHHHHHHHHH..',
  '..HHHHHHHHHHHHHHHH..',
  '..HHHHHHHHHHHHHHHH..',
  '..HHHHHHHHHHHHHHHH..',
  '..HHH..........HHH..',
  '..HHH..........HHH..'
 ],
 bob:[
  '.....HHHHHHHHHH.....',
  '...HHHHHHHHHHHHHH...',
  '..HHHHHHHHHHHHHHHH..',
  '..HHHHhhhHHHHHHHHH..',
  '.HHHHHhhHHHHHHHHHHH.',
  '.HHHHHHHHHHHHHHHHHH.',
  '.HHHHHddHHHHddHHHHH.',
  '.HHHHH..HHHH..HHHHH.',
  '.HHHH..........HHHH.',
  '.HHHH..........HHHH.',
  '.HHHH..........HHHH.',
  '.HHHH..........HHHH.'
 ],
 twin:[
  '.....HHHHHHHHHH.....',
  '...HHHHHHHHHHHHHH...',
  '..HHHHHHHHHHHHHHHH..',
  '..HHHHhhhHHHHHHHHH..',
  '.HHHHHHHHHHHHHHHHHH.',
  'HHHHHHHHHHHHHHHHHHHH',
  'HHHHHHdHHHHHHdHHHHHH',
  'HHHHHH..HHHH..HHHHHH',
  'HHHHH..........HHHHH',
  'HHHH............HHHH',
  'HHH..............HHH',
  'HH................HH'
 ],
 wolf:[
  '....HHHHHHHHHHHH....',
  '..HHHHHHHHHHHHHHHH..',
  '.HHHHHHhhhHHHHHHHHH.',
  '.HHHHHHHHHHHHHHHHHH.',
  'HHHHHHHHHHHHHHHHHHHH',
  '.HHHHHHHHHHHHHHHHHH.',
  '.HHHHdHHHHHHdHHHHHH.',
  '.HHHd..HHHHd..HHHHH.',
  '.HHH...........HHHH.',
  '.HHH...........HHHH.',
  '.HH.............HHH.',
  '.HH.............HHH.'
 ],
 ponytail:[
  '.....HHHHHHHHHH..HH.',
  '...HHHHHHHHHHHHHHHHH',
  '..HHHHHHHHHHHHHHHHHH',
  '..HHHHhhhHHHHHHHHHH.',
  '.HHHHHhhHHHHHHHHHHH.',
  '.HHHHHHHHHHHHHHHHHH.',
  '.HHHHHHdHHHHdHHHHHH.',
  '.HHHHHd..HH..dHHHHH.',
  '.HHHH..........HHHH.',
  '.HHHH..........HHHH.',
  '.HHH...........HHHH.',
  '.HHH...........HHHH.'
 ],
 wavy:[
  '....HHHHHHHHHHHH....',
  '..HHHHHHHHHHHHHHHH..',
  '.HHHHHHhhhHHHHHHHHH.',
  'HHHHHHHhhHHHHHHHHHHH',
  'HHHHHHHHHHHHHHHHHHHH',
  '.HHHHHHHHHHHHHHHHHH.',
  '.HHHHHddHHHHddHHHHH.',
  'HHHHHH..HHHH..HHHHHH',
  'HHHHHH..HHHH..HHHHHH',
  '.HHHHH...HH...HHHHH.',
  'HHHHH..........HHHHH',
  'HHHH...........HHHHH'
 ]
};
const MBTI_HAIR_BACK={
 long:['..HHHHHHHHHHHHHHHH..','..HHHHHHHHHHHHHHHH..','..HHHHHHHHHHHHHHHH..','..HHHHHHHHHHHHHHHH..','..HHHHHHHHHHHHHHHH..','..HHHHHHHHHHHHHHHH..','..HHHHHHHHHHHHHHHH..','..HHHHHHHHHHHHHHHH..','..HHHHHHHHHHHHHHHH..','..HHHHHHHHHHHHHHHH..','...HHHHHHHHHHHHHH...','...HHHHHHHHHHHHHH...'],
 soft:['..HHHHHHHHHHHHHHHH..','..HHHHHHHHHHHHHHHH..','..HHHHHHHHHHHHHHHH..','..HHHHHHHHHHHHHHHH..','..HHHHHHHHHHHHHHHH..','..HHHHHHHHHHHHHHHH..','..HHHHHHHHHHHHHHHH..','..HHHHHHHHHHHHHHHH..','...HHHHHHHHHHHHHH...'],
 bob:['..HHHHHHHHHHHHHHHH..','..HHHHHHHHHHHHHHHH..','..HHHHHHHHHHHHHHHH..','..HHHHHHHHHHHHHHHH..','..HHHHHHHHHHHHHHHH..','..HHHHHHHHHHHHHHHH..','...HHHHHHHHHHHHHH...'],
 twin:['..HHHHHHHHHHHHHHHH..','.HHHHHHHHHHHHHHHHHH.','HHHHHHHHHHHHHHHHHHHH','aaaHHHHHHHHHHHHHHaaa','HHH..............HHH','HHH..............HHH','HHH..............HHH','HH................HH','HH................HH'],
 ponytail:['..HHHHHHHHHHHHHHHHHH','..HHHHHHHHHHHHHHHHaa','..HHHHHHHHHHHHHHHHHH','..HHHHHHHHHHHHHHHHHH','...HHHHHHHHHHHHHHHHH','....HHHHHHHHHHHHHHHH','..................HH','..................HH','..................HH'],
 wavy:['.HHHHHHHHHHHHHHHHHH.','.HHHHHHHHHHHHHHHHHH.','HHHHHHHHHHHHHHHHHHHH','.HHHHHHHHHHHHHHHHHH.','HHHHHHHHHHHHHHHHHHHH','.HHHHHHHHHHHHHHHHHH.','HHHHHHHHHHHHHHHHHHHH','.HHHHHHHHHHHHHHHHHH.'],
 fluffy:['..HHHHHHHHHHHHHHHH..','.HHHHHHHHHHHHHHHHHH.','.HHHHHHHHHHHHHHHHHH.','..HHHHHHHHHHHHHHHH..'],
 messy:['..HHHHHHHHHHHHHHHH..','.HHHHHHHHHHHHHHHHHH.','..HHHHHHHHHHHHHHHH..'],
 spiky:['..HHHHHHHHHHHHHHHH..','..HHHHHHHHHHHHHHHH..','..HHHHHHHHHHHHHHHH..'],
 wolf:['..HHHHHHHHHHHHHHHH..','..HHHHHHHHHHHHHHHH..','..HHHHHHHHHHHHHHHH..','..HHHHHHHHHHHHHHHH..'],
 side:['..HHHHHHHHHHHHHHHH..','..HHHHHHHHHHHHHHHH..'],
 slick:['..HHHHHHHHHHHHHHHH..'],
 swept:['..HHHHHHHHHHHHHHHH..','..HHHHHHHHHHHHHHHH..'],
 neat:['..HHHHHHHHHHHHHHHH..']
};
function mbtiFillR(grid,x0,y0,w,h,c){for(let y=y0;y<y0+h;y++)for(let x=x0;x<x0+w;x++)if(x>=0&&y>=0&&y<grid.length&&x<grid[0].length)grid[y][x]=c}
function mbtiBox(grid,x,y,w,h,c){mbtiFillR(grid,x-1,y-1,w+2,h+2,'#232848');mbtiFillR(grid,x,y,w,h,c)}
function mbtiFarmerSvgHtml(code,w=48,h=68,gender){
 const mc=MBTI_CODES_16.includes(code)?code:'INFP',mg=normFarmMbtiGender(gender||myFarmMbtiGender());
 return `<svg viewBox="0 0 184 160" width="${w}" height="${h}" preserveAspectRatio="xMidYMax meet" aria-hidden="true" data-mbti-svg="${mc}" data-mbti-gender="${mg}" data-mbti-art="ref16"><g class="mbti-bob"><image href="/mbti16/${mc}_${mg}.png" x="0" y="0" width="184" height="160"/></g></svg>`;
}
let mbtiCardGenderMap={};
function mbtiCardPreviewGender(code){
 const g=mbtiCardGenderMap[code];return g==='m'||g==='f'?g:myFarmMbtiGender();
}
function mbtiFarmerDialogHtml(){
 const cur=myFarmMbti(),mg=myFarmMbtiGender(),gTxt=mg==='f'?'女':'男',prof=normFarmMbti(d&&d.profileInfo&&d.profileInfo.mbti);
 MBTI_CODES_16.forEach(c=>{if(mbtiCardGenderMap[c]!=='m'&&mbtiCardGenderMap[c]!=='f')mbtiCardGenderMap[c]=mg});mbtiCardGenderMap[cur]=mg;
 const modeTxt=d&&d.farmMbti?'专属指定形象':(prof&&prof===cur?'跟随资料 MBTI':'默认推荐形象');
 return `<div class="mbti-dlg">
  <div class="mbti-dlg-head">
   <div><span class="eyebrow">MBTI PERSONA · 16 型男女专属形象</span><h3>MBTI 专属农场小人</h3><p>16 型人格各有男、女两款像素造型。点击卡片选择该人格，或点卡片下方的「男 / 女」按钮单独切换该卡片男女形象并立即应用。</p></div>
   <button type="button" class="outline mbti-dlg-close" data-action="close">关闭</button>
  </div>
  <div class="mbti-current-bar">
   <div class="mbti-cur-ava">${mbtiFarmerSvgHtml(cur,64,90,mg)}</div>
   <div class="mbti-cur-info">
    <span class="mbti-mode-pill">${modeTxt}</span>
    <h4>${cur} · ${MBTI_FARMER_NAMES[cur]}（${gTxt}形象）</h4>
    <p>当前农场分身、萌宠小屋预览与顶栏形象同步使用此造型。</p>
    <div class="mbti-cur-gseg" role="group" aria-label="当前小人男女形象切换">
     <button type="button" class="mbti-g-btn ${mg==='m'?'on':''}" data-action="farmMbtiGenderPick" data-value="m" aria-pressed="${mg==='m'}">男</button>
     <button type="button" class="mbti-g-btn ${mg==='f'?'on':''}" data-action="farmMbtiGenderPick" data-value="f" aria-pressed="${mg==='f'}">女</button>
    </div>
    <div class="mbti-cur-btns">
     <button type="button" class="primary" data-action="farmMbtiPick" data-value="">${prof?'跟随资料 MBTI（'+prof+'）':'跟随资料 MBTI（资料未填写时默认 INFP）'}</button>
     <button type="button" class="outline" data-action="farmMbtiEditProfile">去编辑资料 MBTI</button>
    </div>
   </div>
  </div>
  <div class="mbti-grid-label"><b>选择固定 MBTI 形象</b><small>共 16 型 · 每型含男女两版 · 下方男女按钮单独切换该卡</small></div>
  <div class="mbti-farmer-grid">
   ${MBTI_CODES_16.map(code=>{const cg=mbtiCardPreviewGender(code),cgt=cg==='f'?'女':'男';return `<div class="mbti-card ${code===cur?'on':''}" data-mbti-card="${code}"><button type="button" class="mbti-card-pick" data-action="farmMbtiPick" data-value="${code}" aria-pressed="${code===cur}" title="选择 ${code} · ${MBTI_FARMER_NAMES[code]}（${cgt}形象）"><span class="mbti-card-ava">${mbtiFarmerSvgHtml(code,52,74,cg)}</span><span class="mbti-card-txt"><b>${code}</b><small>${MBTI_FARMER_NAMES[code]}</small></span></button><div class="mbti-gender-seg" role="group" aria-label="${code} 男女形象转换"><button type="button" class="mbti-g-btn ${cg==='m'?'on':''}" data-action="farmMbtiGenderPick" data-value="m" data-mbti="${code}" aria-pressed="${cg==='m'}">男</button><button type="button" class="mbti-g-btn ${cg==='f'?'on':''}" data-action="farmMbtiGenderPick" data-value="f" data-mbti="${code}" aria-pressed="${cg==='f'}">女</button></div>${code===cur?'<em class="mbti-cur-tag">使用中</em>':''}</div>`}).join('')}
  </div>
 </div>`;
}

let fbReplyUnread=0,fbReplyReadTimer=null;
let ciLibPoems=null,ciLibQ='',ciLibFilter='all',ciLibLoading=false,ciLibFetchedAt=0;
let visitProfileCache={},visitKindsCache={},visitLoadSeq=0;
let planTplPreview='';
let mgAddPoemDraft={title:'',author:'',kind:'modern',dynasty:'',lines:''},mgAddPoemMsg=null,mgAddPoemBusy=false;
let mgFbStats=null,mgReplyDrafts={},mgReplyBusy={};
const UI_BG_PAGES={focus:'学习专注',room:'家园小屋',farm:'农场',friends:'好友',rank:'排行',dex:'图鉴',shop:'商店',journal:'每日心得',stats:'学习统计',tasks:'计划',settings:'设置',profile:'个人主页',manage:'管理中心',visit:'好友拜访'};
const UI_BG_SIDEBAR_KEYS=['focus','room','farm','friends','rank','dex','shop','journal','stats','tasks','settings','manage'];
async function savePrefs(patch,opts={}){
 if(!user||!d)throw Error('请先登录后再修改设置');
 const r=await hubApi('hub/profile/prefs',patch);
 const next=Object.assign({},d);
 if(r&&r.data){
  ['dailyPageBg','farmMbti','farmMbtiGender','bubbleDensity','bubbleOff','bubbleLastDensity','bubbleRange','bubbleMix','stageBgMode','uiBgGlobal','uiBgPages','weatherCity','weatherGeo','weatherFx'].forEach(k=>{if(Object.prototype.hasOwnProperty.call(r.data,k))next[k]=r.data[k];else delete next[k];});
 }else if(r&&r.prefs)Object.assign(next,r.prefs);
 d=next;
 applyDailyPageBg();applyBubbleDensity();
 if(typeof applyBubbleRange==='function')applyBubbleRange();
 applyBubbleSkin();
 header();
 if(patch&&Object.prototype.hasOwnProperty.call(patch,"stageBgMode")){try{localStorage.setItem("fpStageBgMode_"+(user||""),d.stageBgMode==="daily"?"daily":"shop")}catch{};broadcastLookChangeApp()}
 if(!opts.silent&&r&&r.message)toast(r.message);
 return r;
}
function uiBgRawValue(pg){
 if(!d)return 'off';
 const up=d.uiBgPages;
 if(up&&typeof up==='object'&&Object.prototype.hasOwnProperty.call(up,pg)&&typeof up[pg]==='string'&&up[pg])return up[pg];
 if(typeof d.uiBgGlobal==='string'&&d.uiBgGlobal)return d.uiBgGlobal;
 return d.dailyPageBg!==false?'daily':'off';
}
function resolveUiBgScene(val){
 if(typeof val!=='string'||!val||val==='off')return '';
 if(val==='daily')return dailyBgTodayId()||'sky';
 if(val==='default')return 'default';
 return String(val);
}
function uiBgSceneLabel(val){
 if(!val||val==='off')return '经典浅色';
 if(val==='daily')return '今日天幕';
 if(val==='default')return '冰蓝影棚';
 const id=String(val);
 try{const c=dailyBgCatalogList().find(x=>x.id===id);if(c)return c.name}catch{}
 const z=shopItems.find(x=>x.id===id&&x.kind==='background');
 if(z)return z.name;
 return id;
}
function dailyPageBgOn(pg){return !!(user&&d)&&!!resolveUiBgScene(uiBgRawValue(pg||page||'focus'))}
function dailyPageBgSceneId(){return resolveUiBgScene(uiBgRawValue(page||'focus'))||dailyBgTodayId()||'sky'}
function ensureDailyPageBgCanvas(){
 let c=document.getElementById('dailyPageBgCanvas');
 if(!c){c=document.createElement('canvas');c.id='dailyPageBgCanvas';c.setAttribute('aria-hidden','true');document.body.insertBefore(c,document.body.firstChild)}
 else if(c.parentElement!==document.body)document.body.insertBefore(c,document.body.firstChild);
 return c;
}
function applyDailyPageBg(){
 const pg=page||'focus',skyOn=!!(document.body&&document.body.classList.contains('wx-sky-on')),raw=uiBgRawValue(pg),on=!!(user&&d)&&dailyPageBgOn(pg);
 const overSky=!!(on&&skyOn&&raw!=='daily'&&raw!=='off');
 if(document.body){
  if(document.body.classList.contains('daily-page-bg-on')!==on)document.body.classList.toggle('daily-page-bg-on',on);
  if(document.body.classList.contains('dpb-over-sky')!==overSky)document.body.classList.toggle('dpb-over-sky',overSky);
 }
 const c=ensureDailyPageBgCanvas();
 if(on&&(!skyOn||overSky)){
  const id=dailyPageBgSceneId();
  if(c.dataset.pageBg!=='')c.dataset.pageBg='';
  if(c.dataset.theme!=='')c.dataset.theme='';
  if(c.dataset.drawnBg!==id){
   c.dataset.drawnBg=id;
   if(window.FocusPet3D&&typeof FocusPet3D.pageBg==='function'){try{FocusPet3D.pageBg(c,id,performance.now()/1000)}catch{}}
  }
  if(!dailyHub&&!dailyHubPromise&&user&&d){safeRun('dayBg:hub',()=>loadDailyHub())}
 }else{
  if(c.dataset.pageBg!=='')c.dataset.pageBg='';
  if(c.dataset.theme!=='')c.dataset.theme='';
  if(c.dataset.drawnBg!==undefined)delete c.dataset.drawnBg;
 }
 try{syncShowcaseScenes()}catch(e){console.error('syncShowcaseScenes',e)}
}
function dailyPageBgSyncPillHtml(){
 const on=!!(user&&d)&&dailyPageBgOn(page||'focus'),cur=uiBgRawValue(page||'focus');
 return `<button type="button" class="dpb-sync-pill ${on?'on':'off'}" data-action="dailyPageBgToggle" aria-pressed="${on}" title="开关当前页面的底面像素背景，不影响图鉴明星舞台"><i></i><span>底面背景</span><b>${on?esc(uiBgSceneLabel(cur)):'已关闭'}</b></button>`;
}
let uiBgScope='global',uiBgPickedScene=null,uiBgDest='ui',uiBgTab='all',uiBgStagePetId='';
let uiBgGridMore=false;
function uiBgScopeRaw(scope){
 if(!d)return 'off';
 if(scope&&scope.startsWith('page:')){
  const pk=scope.slice(5);
  if(Object.prototype.hasOwnProperty.call(UI_BG_PAGES,pk)&&d.uiBgPages&&Object.prototype.hasOwnProperty.call(d.uiBgPages,pk))return d.uiBgPages[pk];
 }
 if(typeof d.uiBgGlobal==='string'&&d.uiBgGlobal)return d.uiBgGlobal;
 return d.dailyPageBg!==false?'daily':'off';
}
function uiBgWizardPet(){
 if(!d||!Array.isArray(d.pets))return null;
 const list=d.pets.filter(p=>p&&!p.archived);
 return list.find(p=>p.id===uiBgStagePetId)||list.find(p=>p.id===shopPet)||list.find(p=>p.id===choice)||list[0]||null;
}
function uiBgWizardSelection(p){
 if(uiBgPickedScene)return uiBgPickedScene;
 if(uiBgDest==='pet')return stageBgMode()==='daily'?'daily':((p&&p.background)||'default');
 return uiBgScopeRaw(uiBgScope);
}
function uiBgSceneSub(val){
 if(val==='daily')return '每日自动更新';
 if(val==='default')return '简约纯色';
 if(val==='off')return '经典浅色界面';
 if(dailyBgCatalogList().some(x=>x.id===val))return '天幕场景';
 const z=shopItems.find(x=>x.id===val&&x.kind==='background');
 if(z)return z.zodiac?('星座背景 · '+z.zodiac):'经典像素场景';
 return '像素场景';
}
function uiBgSceneThumb(val){
 if(val==='daily')return dailyBgTodayId()||'sky';
 if(val==='default'||val==='off')return 'default';
 return String(val);
}
function uiBgThumbHtml(val,extra=''){
 const scene=uiBgSceneThumb(val);
 if(val==='off')return `<span class="uib2-thumb-off ${extra}" aria-hidden="true"><i></i></span>`;
 return `<canvas class="uib2-thumb ${extra}" data-scene-thumb="${esc(scene)}" aria-hidden="true"></canvas>`;
}
function uiBgStageApplyPlan(val,p){
 if(!p)return {label:'请先领养伙伴',hint:'当前账号还没有已领养的伙伴',disabled:true,kind:'none'};
 if(val==='daily')return {label:'开启全部舞台跟随今日天幕',hint:'所有伙伴舞台每天自动换上今日天幕，无需拥有背景',kind:'modeDaily',disabled:false};
 if(val==='default')return {label:'恢复「'+p.name+'」舞台为冰蓝影棚',hint:'卸下「'+p.name+'」的舞台背景，舞台来源切回我的背景',kind:'unequip',disabled:false};
 const dl=dailyBgCatalogList().find(x=>x.id===val);
 if(dl)return {label:'装备天幕「'+dl.name+'」到「'+p.name+'」舞台',hint:'天幕场景免费直装到所选伙伴舞台，无需购买',kind:'dailyItem',item:val,disabled:false};
 const z=shopItems.find(x=>x.id===val&&x.kind==='background');
 if(!z)return {label:'请选择一张背景',hint:'先从上方缩略图中挑选背景',disabled:true,kind:'none'};
 const owned=Array.isArray(d.inventory)&&d.inventory.includes(z.id),lv=level(p);
 if(owned||isAdmin())return {label:(owned?'装备':'免费兑换并装备')+'「'+z.name+'」到「'+p.name+'」舞台',hint:owned?'已拥有该背景，直接装备到所选伙伴舞台':'管理者免费兑换并自动装备到所选伙伴舞台',kind:owned?'equip':'buy',item:z.id,disabled:false};
 const lackLv=lv<(z.level||1),lackCoin=(d.coins||0)<(z.price||0);
 return {label:'购买并装备「'+z.name+'」到「'+p.name+'」舞台',hint:lackLv?('需要伙伴达到 Lv.'+(z.level||1)+'（当前 Lv.'+lv+'）'):(lackCoin?('需要 '+(z.price||0)+' 金币（当前 '+(d.coins||0)+' 金币）'):('消耗 '+(z.price||0)+' 金币购买并装备到「'+p.name+'」')),disabled:lackLv||lackCoin,kind:'buy',item:z.id};
}
async function equipBgViaSidecar(petId,itemId,petName){
 const r=await hubApi('hub/shop/buy-equip',{action:'equip',item:itemId||'',kind:'background',value:petId||''});
 if(r&&r.data){d=r.data;if(r.serverNow)serverOffset=r.serverNow-Date.now()}
 if(d)d.stageBgMode='shop';
 try{localStorage.setItem('fpStageBgMode_'+(user||''),'shop')}catch{}
 applyBubbleSkin();header();broadcastLookChangeApp();
 delete trial.background;syncShopPreviewId();
 toast((r&&r.message)||('已更新「'+(petName||'伙伴')+'」舞台背景'));
 return r;
}
function drawUiBgPanelThumbs(){
 document.querySelectorAll('#shopBgApplyPanel canvas[data-scene-thumb]').forEach(c=>{
  try{window.FocusPet3D.sceneThumb(c,c.dataset.sceneThumb||'default',4.2,false);c.dataset.sceneDrawn=c.dataset.sceneThumb||'default'}catch{}
 });
}
function refreshUiBgPanelDom(){
 const cur=$('shopBgApplyPanel');if(!cur)return;
 const html=shopBgApplyPanelHtml();
 cur.outerHTML=html;
 drawUiBgPanelThumbs();
}
function shopBgApplyPanelHtml(){
 const isUi=uiBgDest!=='pet',scope=uiBgScopeNorm(uiBgScope),p=uiBgCurrentPet();
 const curVal=scope==='global'?uiBgScopeRaw('global'):uiBgScopeRaw(scope),curPk=scope==='global'?'':scope.slice(5);
 const curBgTxt=curVal==='daily'?'今日天幕（天气氛围）':(curVal==='off'?'已关闭':esc(uiBgSceneLabel(curVal)));
 return `<section class="panel shop-bg-apply-panel bgopt-panel" id="shopBgApplyPanel">
 <div class="bgopt-choices" role="group" aria-label="背景设置类型">
 <button type="button" class="bgopt-card ${isUi?'active':''}" data-action="uiBgDest" data-value="ui" aria-pressed="${isUi}">
 <span class="bgopt-ico" aria-hidden="true"><svg viewBox="0 0 24 24" shape-rendering="crispEdges" aria-hidden="true"><path fill="#3f7fd9" d="M3 4h18v14H3z"/><path fill="#ffffff" d="M5 6h6v4H5zM13 6h6v4h-6zM5 12h6v4H5zM13 12h6v4h-6z"/><path fill="#232848" d="M8 20h8v2H8z"/></svg></span>
 <span class="bgopt-txt"><b>各个主页的底面背景</b><small>设置侧边栏各主页面的底层背景</small></span>
 </button>
 <button type="button" class="bgopt-card ${!isUi?'active':''}" data-action="uiBgDest" data-value="pet" aria-pressed="${!isUi}">
 <span class="bgopt-ico" aria-hidden="true"><svg viewBox="0 0 24 24" shape-rendering="crispEdges" aria-hidden="true"><path fill="#3f7fd9" d="M6 3h3v4H6zM11 2h3v4h-3zM16 3h3v4h-3zM4 8h3v4H4zM17 8h3v4h-3zM7 11h10v6H7z"/><path fill="#1f4f9e" d="M8 16h8v4H8z"/></svg></span>
 <span class="bgopt-txt"><b>当前宠物背景</b><small>设置当前伙伴的舞台背景</small></span>
 </button>
 </div>
 ${isUi?`<div class="bgopt-bar">
 <label class="bgopt-lab" for="uiBgPageScope">应用范围</label>
 <select id="uiBgPageScope" class="bgopt-sel" aria-label="选择底面背景应用范围">
 <option value="global" ${scope==='global'?'selected':''}>全部侧边栏界面（全网网页背景）</option>
 ${UI_BG_SIDEBAR_KEYS.map(k=>`<option value="page:${k}" ${scope==='page:'+k?'selected':''}>仅${UI_BG_PAGES[k]}底面背景</option>`).join('')}
 </select>
 <span class="bgopt-cur">当前底面：<b>${curBgTxt}</b></span>
 </div>
 <p class="bgopt-tip">${scope==='global'?'点下方背景卡片上的「设为全部网页背景」，即可统一设置侧边栏全部 12 个主页面的底面背景；天气氛围保持不变。':'点下方背景卡片上的按钮，只设置「'+esc(UI_BG_PAGES[curPk]||'')+'」这一页的底面背景；天气氛围保持不变。'}</p>`
 :`<div class="bgopt-bar">
 <span class="bgopt-lab">当前伙伴</span>
 <span class="bgopt-pet-name">${p?esc(p.name)+' · Lv.'+level(p):'暂无已领养伙伴'}</span>
 <span class="bgopt-cur">舞台背景：<b>${!p?'-':(stageBgMode()==='daily'?'跟随今日天幕':esc(uiBgSceneLabel(p.background||'default')))}</b></span>
 </div>
 <p class="bgopt-tip">${p?'点下方背景卡片上的「设为当前宠物背景」，即可换到「'+esc(p.name)+'」的舞台；想换伙伴时，在左侧试衣间下拉框切换即可。':'先在试衣间选择一只已领养伙伴后，即可为它更换舞台背景。'}</p>`}
 </section>`;
}

function uiBgScopeNorm(s){
 if(s==='global')return 'global';
 if(typeof s==='string'&&s.startsWith('page:')&&UI_BG_SIDEBAR_KEYS.includes(s.slice(5)))return s;
 return 'global';
}
function uiBgCurrentPet(){
 if(!d||!Array.isArray(d.pets))return null;
 const list=d.pets.filter(p=>p&&!p.archived);
 return list.find(p=>p.id===shopPet)||list.find(p=>p.id===choice)||list[0]||null;
}
function shopBgCardApplyMeta(){
 if(uiBgDest==='pet'){
  const p=uiBgCurrentPet();
  return {label:p?'设为当前宠物背景':'请先领养伙伴',title:p?('应用到「'+p.name+'」的舞台背景'):'请先在试衣间选择已领养伙伴'};
 }
 const scope=uiBgScopeNorm(uiBgScope);
 if(scope==='global')return {label:'设为全部网页背景',title:'统一应用到侧边栏全部 12 个主页面的底面背景'};
 const pk=scope.slice(5);
 return {label:'设为'+UI_BG_PAGES[pk]+'底面背景',title:'只应用到「'+UI_BG_PAGES[pk]+'」主页的底面背景'};
}
async function runStageBgPlan(plan,p){
 if(!plan||plan.disabled||!p)return false;
 if(plan.kind==='modeDaily'){
  await setStageBgMode('daily');broadcastLookChangeApp();
  toast('全部伙伴舞台已切换为跟随今日天幕');
 }else if(plan.kind==='unequip'){
  await equipBgViaSidecar(p.id,'',p.name);
 }else if(plan.kind==='dailyItem'){
  await equipBgViaSidecar(p.id,plan.item,p.name);
 }else if(plan.kind==='equip'){
  await act('equip',p.id,{item:plan.item,kind:'background'});
  await setStageBgMode('shop');
 }else if(plan.kind==='buy'){
  await act('buy',p.id,{item:plan.item,kind:'background'});
  await setStageBgMode('shop');
 }
 if(plan.kind!=='modeDaily'){if(d)d.stageBgMode='shop';try{localStorage.setItem('fpStageBgMode_'+(user||''),'shop')}catch{}delete trial.background;syncShopPreviewId()}
 uiBgPickedScene=null;
 return true;
}
async function applyUiBgValue(scope,val){
 if(!user||!d)return;
 scope=uiBgScopeNorm(scope);
 val=String(val||'daily');
 const lbl=val==='off'?'关闭像素底面':uiBgSceneLabel(val);
 if(scope==='global'){
  const patch=val==='off'?{uiBgGlobal:'off',uiBgPages:{},dailyPageBg:false}:{uiBgGlobal:val,uiBgPages:{},dailyPageBg:true};
  await savePrefs(patch,{silent:true});
  applyDailyPageBg();
  toast('已将全部网页底面背景设为：'+lbl);
 }else{
  const pk=scope.slice(5);
  const nextPages=Object.assign({},d.uiBgPages||{});nextPages[pk]=val;
  await savePrefs({uiBgPages:nextPages},{silent:true});
  applyDailyPageBg();
  toast('已设置「'+UI_BG_PAGES[pk]+'」的底面背景：'+lbl);
 }
}

const adminBadgeHtml=uid=>uid===(managerSuperId||ADMIN_ACCOUNT_ID)||(uid===user&&isManagerFlag)?'<em class="mgr-title-badge" title="星屿伴读管理者">管理者</em>':'';
const mgrBadgeFor=u=>(u&&u.isManager)?'<em class="mgr-title-badge" title="星屿伴读管理者">管理者</em>':adminBadgeHtml(u&&u.id);
const MG_KIND_LABEL={outfit:'服装',head:'头饰',background:'背景',seed:'种子',bubble:'气泡',accessory:'旧版配饰'};
const FB_KIND_META={idea:{label:'功能构想',desc:'对功能玩法、界面布局与使用体验的建议'},model:{label:'新伙伴建模',desc:'期待加入的新伙伴形象、性格与设定构想'},ref:{label:'建模参考',desc:'提供可供建模参考的素材、风格与图稿链接'},poem:{label:'小诗投稿',desc:'呈递原创小诗，采用后收入全站共享诗库'}};
const MG_BUBBLE_SAMPLES=['今天也一起专注学习吧！','把每一分钟，都变成看得见的成长。','这套气泡皮肤清爽耐看，陪伴每一次沉浸学习。'];

function hubSidecarBase(){
 if(window.FOCUSPET_HUB_BASE)return String(window.FOCUSPET_HUB_BASE).replace(/\/$/,'');
 const port=window.FOCUSPET_HUB_PORT||18765;
 return `${location.protocol}//${location.hostname}:${port}`;
}
async function hubApi(path,body){
 const method=body===undefined?'GET':'POST',payload=body===undefined?undefined:JSON.stringify(body);
 const headers=body===undefined?{}:{'Content-Type':'application/json'};
 const parseRes=async r=>{let x=null;try{x=await r.json()}catch{}if(!r.ok){const err=Error(x&&x.error||'请求未能完成，请稍后再试');err.status=r.status;throw err}return x};
 if(window.FOCUSPET_FORCE_SAMEORIGIN!==true&&!hubNativePreferred){
  let sr=null,netFail=false;
  try{sr=await fetch(hubSidecarBase()+'/api/'+path,{method,headers,body:payload,cache:'no-store',credentials:'include'})}catch{netFail=true}
  if(sr)return await parseRes(sr);
  if(!netFail||window.FOCUSPET_FORCE_SIDECAR===true)throw Error('建议服务暂未连接，请稍后再试，或通过管理者邮箱投递');
 }
 const r=await fetch('/api/'+path,{method,headers,body:payload,cache:'no-store',credentials:'same-origin'});
 return await parseRes(r);
}
async function copyPlainText(t,msg){
 t=String(t||'');
 let ok=false;
 try{await navigator.clipboard.writeText(t);ok=true}catch{}
 if(!ok){
  const ta=document.createElement('textarea');ta.value=t;ta.style.cssText='position:fixed;opacity:0;left:-9999px;top:0';document.body.appendChild(ta);ta.focus();ta.select();
  try{ok=document.execCommand('copy')}catch{}ta.remove();
 }
 toast(ok?(msg||'已复制'):'复制未能自动完成，请手动选中复制');
}
function mgFmtTs(ts){
 if(!ts)return '—';const dt=new Date(Number(ts));if(isNaN(dt.getTime()))return '—';
 const p=n=>String(n).padStart(2,'0');return `${dt.getFullYear()}-${p(dt.getMonth()+1)}-${p(dt.getDate())} ${p(dt.getHours())}:${p(dt.getMinutes())}`;
}
function mgFmtAgo(ts){
 if(!ts)return '暂无记录';const diff=Date.now()-Number(ts);
 if(diff<60000)return '刚刚活跃';if(diff<3600000)return Math.max(1,Math.floor(diff/60000))+' 分钟前';
 if(diff<86400000)return Math.floor(diff/3600000)+' 小时前';if(diff<7*86400000)return Math.floor(diff/86400000)+' 天前';
 return mgFmtTs(ts).slice(0,10);
}
function mgFmtFocus(sec){
 const s=Math.max(0,Math.floor(Number(sec)||0)),h=Math.floor(s/3600),m=Math.floor(s%3600/60);
 return h?`${h} 小时 ${m} 分`:`${m} 分钟`;
}
function mgResetState(){
 managerUnread=0;mgUserCache=null;mgUserStats=null;mgUserErr='';mgUserSeq++;mgFbCache=null;mgFbErr='';mgFbSeq++;
 managerTeamCache=null;managerTeamErr='';managerTeamSeq++;mgTeamCandidates=null;mgTeamLookupErr='';mgConfirmKey='';clearTimeout(mgConfirmTimer);
 mgTrial={outfit:'',head:'',background:'',bubble:''};mgTrialInited=false;mgCropOpen='';mgTrialNote='';mgEquipPetId='';mgShopBusy=false;fbDraft={title:'',content:'',ref:'',poemAuthor:'',poemKind:'modern'};
 mgDailyReset();
 syncManagerUi();
}
function syncManagerUi(){
 const adm=isAdmin();
 if(!adm&&page==='manage')page='focus';
 const g=$('adminNavGroup');if(g){g.hidden=!adm;if(adm)g.style.removeProperty('display');else g.style.setProperty('display','none','important')}
 const hb=$('headerMgrBadge');if(hb)hb.hidden=!adm;
 const dot=$('manageUnreadDot');if(dot){dot.hidden=!adm||!managerUnread;dot.textContent=managerUnread>99?'99+':String(managerUnread)}
}
async function refreshManagerSummary(){
 if(!user||!d){fbReplyUnread=0;syncFbReplyDot();syncManagerUi();return}
 const prevPage=page;
 try{
  const mr=await api('manager/me');
  if(mr&&mr.superManagerId){managerSuperId=mr.superManagerId;ADMIN_ACCOUNT_ID=mr.superManagerId}
  isManagerFlag=!!(mr&&mr.isManager);isSuperManagerFlag=!!(mr&&mr.isSuperManager);
 }catch{}
 try{
  const r=await hubApiFresh('hub/summary');
  managerEmail=r.email||managerEmail||ADMIN_EMAIL_FALLBACK;
  managerUnread=isAdmin()&&r.isAdmin?(r.unread||0):0;
  fbReplyUnread=typeof r.replyUnread==='number'?r.replyUnread:0;
 }catch{}
 syncFbReplyDot();syncManagerUi();syncMgFbTabDot();
 if(prevPage!==page)render();
 if(isAdmin()&&page==='manage'&&mgTab==='feedback')syncMgFbFilterBtns();
}

/* ---------- 管理者中心：商店全品试用 ---------- */
function mgGarmentArt(z){
 const pt=Number.isInteger(z.petType)?z.petType:(approved.includes(mgTrialType)?mgTrialType:0);
 return `<div class="product-model" data-pet3d="${pt}" data-product="${esc(z.id)}"><canvas aria-label="${esc(z.name)} 商品预览"></canvas><span class="model-status">模型加载中…</span></div>`;
}
function mgTrialStageInnerHtml(){
 return `<div class="mg-stage-model-wrap">${art(mgTrialType,1800,true,{outfit:mgTrial.outfit,head:mgTrial.head,background:mgTrial.background})}</div>${mgTrial.bubble?`<div class="mg-bubble-float" id="mgBubbleFloat">${bubbleSvgArt(mgTrial.bubble,MG_BUBBLE_SAMPLES[mgBubbleTextIdx%MG_BUBBLE_SAMPLES.length])}</div>`:''}`;
}
function mgTrialChipsHtml(){
 const slots=[['outfit','服装'],['head','头饰'],['background','背景'],['bubble','气泡']];
 const chips=slots.map(([k,lab])=>{
  const id=mgTrial[k],z=id&&shopItems.find(x=>x.id===id);
  return `<span class="mg-chip ${z?'on':''}"><em>${lab}</em>${z?`<b>${esc(z.name)}</b><button type="button" data-mg="clearSlot" data-slot="${k}" aria-label="卸下${lab}">×</button>`:'<i>未试穿</i>'}</span>`;
 }).join('');
 return `<div class="mg-chips">${chips}</div>${mgTrial.bubble?`<div class="mg-bubble-tools"><button type="button" class="mg-soft-btn sm" data-mg="bubbleText">切换示例文案</button></div>`:''}`;
}
function mgCropDetailHtml(){
 if(!mgCropOpen)return '';
 const z=shopItems.find(x=>x.id===mgCropOpen&&x.kind==='seed');if(!z)return '';
 const c=CROPS[z.crop]||{name:z.name.replace(/种子$/,''),minutes:30,sell:0},key=z.crop;
 const stNames=['播种入土','幼芽初绽','枝叶生长','成熟待收'];
 return `<div class="mg-crop-detail" id="mgCropDetail">
  <div class="mg-crop-head"><div><b>${esc(z.name)} · 生长阶段预览</b><small>预览作物在农场中的四个成长形态，不占用土地与种子。</small></div><button type="button" class="mg-icon-btn" data-mg="closeCrop" aria-label="收起生长预览">×</button></div>
  <div class="mg-crop-stages">${stNames.map((nm,i)=>`<div class="mg-crop-st"><div class="mg-crop-svg"><svg viewBox="0 0 32 32" shape-rendering="crispEdges">${cropArt(key,i)}</svg></div><small>${nm}</small></div>`).join('')}</div>
  <div class="mg-crop-meta"><span>成熟周期 <b>${Number(c.minutes)||'—'} 分钟</b></span><span>种子售价 <b>${z.price} 金币</b></span><span>果实单价 <b>${c.sell||'—'} 金币</b></span></div>
  ${z.desc?`<p class="mg-crop-desc">${esc(z.desc)}</p>`:''}
 </div>`;
}
function mgFilteredItems(){
 return shopItems.filter(z=>{
  if(!mgArchived&&z.archived)return false;
  if(mgKind!=='all'&&z.kind!==mgKind)return false;
  if(mgQ){const q=mgQ.trim().toLowerCase();if(q&&!((z.name||'').toLowerCase().includes(q)||(z.desc||'').toLowerCase().includes(q)||(z.id||'').toLowerCase().includes(q)))return false}
  return true;
 }).sort((a,b)=>Number(!!a.archived)-Number(!!b.archived));
}
function mgPreviewBtnLabel(z,trying){
 return z.archived?'旧版归档 · 仅作陈列':z.kind==='seed'?(trying?'收起生长预览':'查看生长预览'):(z.kind==='bubble'?(trying?'结束气泡预览':'预览气泡样式'):(trying?'结束搭配预览':'预览搭配'));
}
function mgRealPets(){return (d?.pets||[]).filter(p=>p&&!p.archived)}
function mgTargetPet(){
 const list=mgRealPets();
 if(!list.length)return null;
 if(!list.some(p=>p.id===mgEquipPetId))mgEquipPetId=list[0].id;
 return list.find(p=>p.id===mgEquipPetId)||list[0];
}
function mgCardRealState(z){
 if(z.archived)return {archived:true};
 if(z.kind==='seed')return {archived:false,btnLabel:'免费领取种子',disabled:false,ownText:`种子袋现有 ${Number(d?.seedBag?.[z.crop])||0} 份`};
 const owned=!!d&&d.inventory.includes(z.id);
 if(z.kind==='bubble'){
  const on=(d?.bubbleStyle||'')===z.id&&!(d?.bubbleSkin||'');
  return {archived:false,btnLabel:on?'使用中':(owned?'装备气泡':'购买并装备'),disabled:on,ownText:on?'当前正在使用此气泡':(owned?'已收入账号库存 · 随时可换':'尚未拥有 · 可直接获取')};
 }
 const tp=mgTargetPet();
 const fitOk=!tp||z.petType===undefined||z.petType===tp.type;
 const on=!!(tp&&fitOk&&tp[z.kind]===z.id);
 const fitHint=tp&&!fitOk?` · 需搭配「${species[z.petType]?.name||'对应'}」伙伴`:'';
 return {archived:false,btnLabel:on?'使用中':(owned?'装备到目标伙伴':'购买并装备'),disabled:on,ownText:(on?'目标伙伴当前已穿戴':(owned?'已收入账号库存':'尚未拥有 · 可直接获取'))+fitHint};
}
function mgItemCardHtml(z){
 const trying=!z.archived&&(z.kind==='seed'?mgCropOpen===z.id:mgTrial[z.kind]===z.id);
 let artHtml='';
 if(z.kind==='seed')artHtml=`<div class="mg-seed-art"><svg viewBox="0 0 32 32" shape-rendering="crispEdges">${cropArt(z.crop||'clover',3)}</svg></div>`;
 else if(z.kind==='bubble')artHtml=`<div class="mg-bubble-art">${bubbleSvgArt(z.id)}</div>`;
 else if(z.archived||z.kind==='accessory')artHtml=`<div class="mg-arch-art">${FocusPet3D.iconImg('shop','px')}<span>旧版贴图商品</span></div>`;
 else artHtml=mgGarmentArt(z);
 const targetSp=z.petType!==undefined?(species[z.petType]?.name||'特定伙伴'):'全体伙伴';
 const rs=mgCardRealState(z);
 return `<article class="mg-item-card ${trying?'trying':''} ${z.archived?'archived':''}" data-mgcard="${esc(z.id)}">
  <div class="mg-item-top"><span class="mg-kind-mini">${MG_KIND_LABEL[z.kind]||'商品'}</span><span class="mg-price-mini">标价 ${z.price} 金币 · 参考 Lv.${z.level||1}</span></div>
  <div class="mg-item-art">${artHtml}</div>
  <div class="mg-item-info"><b title="${esc(z.name)}">${esc(z.name)}</b><small class="mg-item-desc">${esc(z.desc||'')}</small><small class="mg-item-fit">${z.kind==='seed'?'农场种植作物':z.kind==='bubble'?'全局气泡皮肤样式':'适用伙伴：'+targetSp}</small><small class="mg-item-own" data-mgown>${esc(rs.ownText||'旧版归档 · 仅供陈列回顾')}</small></div>
  <button type="button" class="mg-try-btn ${trying?'trying':''}" ${z.archived?'disabled':''} data-mg="try" data-id="${esc(z.id)}">${mgPreviewBtnLabel(z,trying)}</button>
  ${rs.archived?'<button type="button" class="mg-use-btn" disabled>归档商品不可实装</button>':`<button type="button" class="mg-use-btn ${rs.disabled?'is-on':''}" ${rs.disabled?'disabled':''} data-mg="useItem" data-id="${esc(z.id)}">${esc(rs.btnLabel)}</button>`}
 </article>`;
}
function mgTrialGridInnerHtml(){
 const list=mgFilteredItems();
 if(!list.length)return '<div class="mg-empty">未找到符合当前筛选条件的商品，请调整分类或搜索关键词。</div>';
 return `<div class="mg-grid-meta">当前显示 <b>${list.length}</b> 件商品${mgQ?`（关键词「${esc(mgQ)}」）`:''}</div><div class="mg-item-grid">${list.map(mgItemCardHtml).join('')}</div>`;
}
function mgEquipPetInfoHtml(){
 const tp=mgTargetPet();
 if(!tp)return '<p class="mg-equip-empty">您当前尚未领养伙伴，仍可浏览并预览全部商品。</p>';
 const nm=k=>{const id=tp[k];if(!id)return '原装';return esc(shopItems.find(z=>z.id===id)?.name||id)};
 const bubId=d.bubbleStyle||'',bubNm=bubId?(shopItems.find(z=>z.id===bubId)?.name||bubId):'经典默认';
 return `<div class="mg-equip-cur"><span>当前实装</span><b>服装：${nm('outfit')}</b><b>头饰：${nm('head')}</b><b>背景：${nm('background')}</b><b>气泡：${esc(bubNm)}</b></div>`;
}
function renderMgEquipPetInfo(){const el=$('mgEquipPetInfo');if(el)el.innerHTML=mgEquipPetInfoHtml()}
function mgTrialTabHtml(){
 const activeCount=shopItems.filter(z=>!z.archived).length,archCount=shopItems.length-activeCount;
 const kinds=[['all','全部'],['outfit','服装'],['head','头饰'],['background','背景'],['bubble','气泡'],['seed','种子']];
 const realPets=mgRealPets(),tp=mgTargetPet();
 return `<div class="mg-trial-note-bar"><b>自由衣橱说明：</b>商店共 ${shopItems.length} 件商品（在售 ${activeCount} 件、旧版归档 ${archCount} 件）。<b>预览搭配</b>仅在左侧预览台本地展示效果，不改动账号数据；点击蓝色<b>购买并装备 / 装备</b>按钮（或「实装当前预览搭配」），单品将<b>正式写入您的账号库存并立即穿戴</b>——不消耗任何金币、不受伙伴等级限制。您同样可以直接前往「萌宠百货」商店自由购买与使用。</div>
 <div class="mg-trial-layout">
  <section class="panel mg-stage-card">
   <div class="mg-stage-head"><h3>实时效果预览台</h3><span class="mg-badge-soft">本地预览 · 可拖动旋转</span></div>
   <label class="mg-field-label" for="mgTrialPetSel">预览模特（伙伴种类）</label>
   <select id="mgTrialPetSel" class="mg-select">${approved.map(t=>`<option value="${t}" ${t===mgTrialType?'selected':''}>${esc(species[t].name)}</option>`).join('')}</select>
   <div id="mgTrialStageBox" class="mg-stage-box">${mgTrialStageInnerHtml()}</div>
   <p id="mgTrialNote" class="mg-trial-note" ${mgTrialNote?'':'hidden'}>${esc(mgTrialNote)}</p>
   <div id="mgTrialChips">${mgTrialChipsHtml()}</div>
   <div class="mg-stage-actions"><button type="button" class="mg-soft-btn sm" data-mg="randomTrial">随机预览一套</button><button type="button" class="mg-soft-btn sm" data-mg="resetTrial">清空预览搭配</button></div>
   <div class="mg-real-box">
    <div class="mg-real-box-title"><b>实装到我的账号伙伴</b><span>正式保存 · 免金币免等级</span></div>
    <label class="mg-field-label" for="mgEquipPetSel">实装目标伙伴（仅您本人账号可见昵称）</label>
    <select id="mgEquipPetSel" class="mg-select">${realPets.length?realPets.map(p=>`<option value="${esc(p.id)}" ${tp&&p.id===tp.id?'selected':''}>${esc(species[p.type]?.name||'伙伴')} · Lv.${level(p)}${p.name?`（${esc(p.name)}）`:''}</option>`).join(''):'<option value="">暂无已领养伙伴</option>'}</select>
    <div id="mgEquipPetInfo">${mgEquipPetInfoHtml()}</div>
    <button type="button" class="mg-blue-btn full mg-apply-btn" data-mg="applyTrialToPet" ${!realPets.length?'disabled':''}>将当前预览搭配实装到目标伙伴</button>
    <small class="mg-real-hint">应用搭配时，预览台中选中的服装、头饰、背景与气泡会保存至目标伙伴及账号；气泡同时同步桌面伙伴。</small>
   </div>
   <div id="mgCropDetailWrap">${mgCropDetailHtml()}</div>
  </section>
  <section class="mg-catalog">
   <div class="panel mg-filter-panel">
    <div class="mg-kind-pills">${kinds.map(([k,lab])=>`<button type="button" class="mg-pill ${mgKind===k?'on':''}" data-mg="kind" data-k="${k}">${lab}</button>`).join('')}</div>
    <div class="mg-filter-row2">
     <input id="mgQ" class="mg-input" type="search" placeholder="搜索商品名称、描述或编号…" value="${esc(mgQ)}" aria-label="搜索商店商品">
     <label class="mg-check"><input type="checkbox" id="mgArchToggle" ${mgArchived?'checked':''}> 显示旧版归档商品</label>
    </div>
   </div>
   <div id="mgTrialGridWrap">${mgTrialGridInnerHtml()}</div>
  </section>
 </div>`;
}
function mgSetTrialSpecies(t){
 if(!approved.includes(t))return;
 mgTrialType=t;
 for(const k of ['outfit','head']){
  const id=mgTrial[k],z=id&&shopItems.find(x=>x.id===id);
  if(z&&Number.isInteger(z.petType)&&z.petType!==t)mgTrial[k]='';
 }
 mgTrialNote='';refreshMgTrialStage();syncMgCardStates();renderMgTrialChips();renderMgTrialGrid();
}
function refreshMgTrialStage(){
 const box=$('mgTrialStageBox');if(!box)return;
 const cur=box.querySelector('.model3d'),same=cur&&Number(cur.dataset.pet3d)===mgTrialType;
 if(same){
  const valid=k=>k&&shopItems.some(z=>z.id===k&&!z.archived&&(z.petType===undefined||z.petType===mgTrialType));
  cur.dataset.outfit=valid(mgTrial.outfit)?mgTrial.outfit:'';
  cur.dataset.head=valid(mgTrial.head)?mgTrial.head:'';
  const cls=cur.className.replace(/\s*theme-[a-z]+/g,'');
  cur.className=(cls+' theme-'+(mgTrial.background||'default')).trim();
  const bf=$('mgBubbleFloat');
  if(mgTrial.bubble){
   if(bf)bf.innerHTML=bubbleSvgArt(mgTrial.bubble,MG_BUBBLE_SAMPLES[mgBubbleTextIdx%MG_BUBBLE_SAMPLES.length]);
   else{const w=document.createElement('div');w.className='mg-bubble-float';w.id='mgBubbleFloat';w.innerHTML=bubbleSvgArt(mgTrial.bubble,MG_BUBBLE_SAMPLES[mgBubbleTextIdx%MG_BUBBLE_SAMPLES.length]);box.appendChild(w)}
  }else if(bf)bf.remove();
 }else{
  const ang=cur?FocusPet3D.getView(cur):null,oldId=cur?cur.dataset.pet3d:null;
  box.innerHTML=mgTrialStageInnerHtml();FocusPet3D.scan();
  const nv=box.querySelector('.model3d');
  if(nv&&ang&&nv.dataset.pet3d===oldId)FocusPet3D.restore(nv,ang);
 }
 const sel=$('mgTrialPetSel');if(sel)sel.value=String(mgTrialType);
 const nt=$('mgTrialNote');if(nt){nt.hidden=!mgTrialNote;nt.textContent=mgTrialNote||''}
}
function renderMgTrialChips(){const el=$('mgTrialChips');if(el)el.innerHTML=mgTrialChipsHtml()}
function renderMgCropDetail(){const el=$('mgCropDetailWrap');if(el)el.innerHTML=mgCropDetailHtml()}
function renderMgTrialGrid(){const el=$('mgTrialGridWrap');if(el)el.innerHTML=mgTrialGridInnerHtml();syncMgCardStates()}
function syncMgCardStates(){
 const sel=$('mgEquipPetSel');
 if(sel&&realPetsHasChanged(sel))sel.innerHTML=mgRealPets().map(p=>`<option value="${esc(p.id)}">${esc(species[p.type]?.name||'伙伴')} · Lv.${level(p)}${p.name?`（${esc(p.name)}）`:''}</option>`).join('');
 if(sel&&mgTargetPet())sel.value=mgTargetPet().id;
 renderMgEquipPetInfo();
 document.querySelectorAll('#mgTrialGridWrap [data-mgcard]').forEach(card=>{
  const id=card.dataset.mgcard,z=shopItems.find(x=>x.id===id);if(!z)return;
  const trying=!z.archived&&(z.kind==='seed'?mgCropOpen===id:mgTrial[z.kind]===id);
  card.classList.toggle('trying',trying);
  const b=card.querySelector('.mg-try-btn');
  if(b&&!z.archived){
   b.classList.toggle('trying',trying);
   b.textContent=mgPreviewBtnLabel(z,trying);
  }
  const rs=mgCardRealState(z),ub=card.querySelector('.mg-use-btn'),own=card.querySelector('[data-mgown]');
  if(own)own.textContent=rs.ownText||'旧版归档 · 仅供陈列回顾';
  if(ub&&!rs.archived){ub.textContent=rs.btnLabel;ub.disabled=!!rs.disabled;ub.classList.toggle('is-on',!!rs.disabled)}
 });
 document.querySelectorAll('.mg-kind-pills [data-k]').forEach(b=>b.classList.toggle('on',b.dataset.k===mgKind));
}
function realPetsHasChanged(sel){
 const want=mgRealPets().map(p=>p.id).join('|'),have=[...sel.options].map(o=>o.value).join('|');
 return want!==have;
}
function mgTryItem(id){
 const z=shopItems.find(x=>x.id===id);if(!z||z.archived)return;
 if(z.kind==='seed'){
  mgCropOpen=mgCropOpen===id?'':id;renderMgCropDetail();syncMgCardStates();
  if(mgCropOpen&&window.innerWidth<=960)$('mgCropDetail')?.scrollIntoView({behavior:'smooth',block:'nearest'});
  return;
 }
 mgTrialNote='';
 if(z.kind==='bubble'){
  mgTrial.bubble=mgTrial.bubble===id?'':id;mgBubbleTextIdx=0;
 }else if(z.kind==='outfit'||z.kind==='head'||z.kind==='background'){
  const next=mgTrial[z.kind]===id?'':id;
  if(next&&Number.isInteger(z.petType)&&z.petType!==mgTrialType){
   mgTrialType=z.petType;
   for(const k of ['outfit','head']){
    const curId=mgTrial[k],cur=curId&&shopItems.find(x=>x.id===curId);
    if(cur&&Number.isInteger(cur.petType)&&cur.petType!==mgTrialType)mgTrial[k]='';
   }
   mgTrialNote=`该单品为「${species[z.petType]?.name||'对应伙伴'}」专属款式，已自动切换试穿模特以便预览效果。`;
  }
  mgTrial[z.kind]=next;
 }
 refreshMgTrialStage();renderMgTrialChips();syncMgCardStates();
}

/* ---------- 管理者中心：注册用户名录 ---------- */
function mgFilteredUsers(){
 if(!mgUserCache)return [];
 const nowTs=Date.now();
 let list=mgUserCache.filter(u=>{
  if(mgUserFilter==='registered'&&!(u.systemRole==='user'&&!u.isDemo))return false;
  if(mgUserFilter==='demo'&&!u.isDemo)return false;
  if(mgUserFilter==='system'&&(u.systemRole==='user'||u.isDemo))return false;
  if(mgUserQ){const q=mgUserQ.trim().toLowerCase();if(q&&!((u.name||'').toLowerCase().includes(q)||(u.fpid||'').toLowerCase().includes(q)||(u.id||'').toLowerCase().includes(q)))return false}
  return true;
 });
 const sorters={created:(a,b)=>b.created-a.created,lastSeen:(a,b)=>b.lastSeen-a.lastSeen,seconds:(a,b)=>b.seconds-a.seconds};
 return list.sort(sorters[mgUserSort]||sorters.created);
}
function mgUsersDynamicHtml(){
 if(mgUserLoading&&!mgUserCache)return '<div class="panel mg-state-box">正在读取注册用户名录，请稍候…</div>';
 if(mgUserErr&&!mgUserCache)return `<div class="panel mg-state-box"><p>${esc(mgUserErr)}</p><button type="button" class="mg-blue-btn sm" data-mg="reloadUsers">重新读取</button></div>`;
 const all=mgUserCache||[],st=mgUserStats||{};
 const regCnt=all.filter(u=>u.systemRole==='user'&&!u.isDemo).length,demoCnt=all.filter(u=>u.isDemo).length,sysCnt=all.length-regCnt-demoCnt;
 const online=all.filter(u=>!u.disabled&&Date.now()-u.lastSeen<300000).length;
 const list=mgFilteredUsers();
 const statsHtml=`<div class="mg-stat-row">
  <div class="mg-stat-card"><small>注册用户</small><b>${st.registered??regCnt}</b><span>正式注册账号</span></div>
  <div class="mg-stat-card"><small>名录总数</small><b>${st.total??all.length}</b><span>含试玩与系统账号</span></div>
  <div class="mg-stat-card"><small>近 5 分钟活跃</small><b>${online}</b><span>当前正在使用或刚活跃</span></div>
  <div class="mg-stat-card"><small>试玩 / 系统账号</small><b>${(st.demo??demoCnt)+(st.system??sysCnt)}</b><span>试玩 ${st.demo??demoCnt} · 系统 ${st.system??sysCnt}</span></div>
 </div>`;
 if(!list.length)return statsHtml+'<div class="panel mg-state-box">当前筛选条件下暂无账号记录。</div>';
 const rows=list.map(u=>{
  const stTag=u.disabled?'<span class="mg-status off">已停用</span>':u.isDemo?'<span class="mg-status demo">试玩账号</span>':u.systemRole!=='user'?'<span class="mg-status sys">系统账号</span>':'<span class="mg-status ok">正常</span>';
  return `<div class="mg-u-row" data-mg="openUser" data-uid="${esc(u.id)}" title="点击查看该账号的详细资料">
   <div class="mg-u-person">${socialAvatarHtml({avatar:u.avatar,petType:u.petType},'mg-u-ava')}<div class="mg-u-pinfo"><div class="mg-u-name"><b>${esc(u.name)}</b>${mgrBadgeFor(u)}${u.id===user?'<span class="mg-me-tag">本人</span>':''}</div><div class="mg-u-fpid"><span>ID ${esc(u.fpid||'—')}</span>${u.fpid?`<button type="button" data-mg="copyFpid" data-id="${esc(u.fpid)}" title="复制专属 ID">复制</button>`:''}</div></div></div>
   <div class="mg-u-cell"><small class="mg-u-lab">注册时间</small><span>${mgFmtTs(u.created)}</span><em>${u.wx?'已绑定微信':'未绑定微信'}</em></div>
   <div class="mg-u-cell"><small class="mg-u-lab">最近活跃</small><span>${mgFmtAgo(u.lastSeen)}</span><em>${u.lastSeen?mgFmtTs(u.lastSeen):''}</em></div>
   <div class="mg-u-cell"><small class="mg-u-lab">累计专注</small><span>${mgFmtFocus(u.seconds)}</span><em>学习 ${u.count||0} 次 · ${u.pets||0} 位伙伴</em></div>
   <div class="mg-u-cell"><small class="mg-u-lab">账号状态</small>${stTag}<em class="mg-u-detail-hint">查看详情 →</em></div>
  </div>`;
 }).join('');
 return statsHtml+`<div class="mg-list-meta">当前显示 <b>${list.length}</b> 个账号 · 点击任意账号所在行可查看详细资料与账号操作${mgUserLoading?'（正在同步最新数据…）':''}${mgUserErr?`（刷新提示：${esc(mgUserErr)}）`:''}</div><div class="panel mg-u-panel"><div class="mg-u-head"><span>用户与专属 ID</span><span>注册时间</span><span>最近活跃</span><span>累计专注</span><span>状态</span></div>${rows}</div>`;
}
function mgUsersTabHtml(){
 const scopes=[['registered','注册用户'],['all','全部账号'],['demo','试玩账号'],['system','系统账号']];
 return `<section class="panel mg-toolbar-panel">
  <div class="mg-toolbar-row">
   <div class="mg-pill-group" id="mgUserScopeBtns">${scopes.map(([k,lab])=>`<button type="button" class="mg-pill ${mgUserFilter===k?'on':''}" data-mg="userScope" data-scope="${k}">${lab}</button>`).join('')}</div>
   <button type="button" class="mg-soft-btn sm" data-mg="reloadUsers">刷新名录</button>
  </div>
  <div class="mg-toolbar-row2">
   <input id="mgUserQ" class="mg-input" type="search" placeholder="按昵称、专属 ID 或账号编号搜索…" value="${esc(mgUserQ)}" aria-label="搜索注册用户">
   <select id="mgUserSortSel" class="mg-select sm-sel" aria-label="名录排序方式">
    <option value="created" ${mgUserSort==='created'?'selected':''}>按注册时间（新注册优先）</option>
    <option value="lastSeen" ${mgUserSort==='lastSeen'?'selected':''}>按最近活跃排序</option>
    <option value="seconds" ${mgUserSort==='seconds'?'selected':''}>按累计专注时长排序</option>
   </select>
  </div>
 </section><div id="mgUsersDynamic">${mgUsersDynamicHtml()}</div>`;
}
async function loadManagerUsers(force=false){
 if(!isAdmin()||(mgUserLoading))return;
 const seq=++mgUserSeq;mgUserLoading=true;
 if(!mgUserCache||force){mgUserErr='';renderMgUsersDynamic()}
 try{
  const r=await hubApi('hub/users');
  if(seq!==mgUserSeq||!isAdmin())return;
  mgUserCache=Array.isArray(r.users)?r.users:[];mgUserStats=r.stats||null;mgUserErr='';
 }catch(e){
  if(seq!==mgUserSeq)return;
  mgUserErr=e.message||'名录读取失败，请稍后再试';
 }finally{
  if(seq===mgUserSeq){mgUserLoading=false;renderMgUsersDynamic()}
 }
}
function renderMgUsersDynamic(){const el=$('mgUsersDynamic');if(el)el.innerHTML=mgUsersDynamicHtml()}

/* ---------- 管理员团队：多管理员与超级管理者任免 ---------- */
function renderMgTeamDynamic(){
 const el=$('mgTeamDynamic');if(el)el.innerHTML=mgTeamDynamicHtml();
 const lb=$('mgTeamLookupBox');if(lb)lb.innerHTML=mgTeamLookupHtml();
}
async function loadManagerTeam(force=false){
 if(!isAdmin()||managerTeamLoading)return;
 if(managerTeamCache&&!force){renderMgTeamDynamic();return}
 managerTeamLoading=true;managerTeamErr='';const seq=++managerTeamSeq;
 if(!managerTeamCache)renderMgTeamDynamic();
 try{
  const r=await api('manager/team');
  if(seq!==managerTeamSeq||!isAdmin())return;
  managerTeamCache=r;managerTeamErr='';
  if(r.isSuper!==undefined)isSuperManagerFlag=!!r.isSuper;
 }catch(e){
  if(seq!==managerTeamSeq)return;
  managerTeamErr=e.message||'管理员团队读取失败';
 }finally{
  if(seq===managerTeamSeq){managerTeamLoading=false;if(page==='manage'&&mgTab==='team')renderMgTeamDynamic()}
 }
}
function mgTeamActionBtns(m){
 if(!isSuperManager()||m.isSuper)return '';
 return `<div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end"><button type="button" class="mg-soft-btn sm" data-mg="teamToggle" data-uid="${esc(m.id)}" data-toggle-next="${m.disabled?0:1}">${m.disabled?'恢复账号':'停用账号'}</button><button type="button" class="mg-soft-btn sm" data-mg="teamRevoke" data-uid="${esc(m.id)}">撤销管理员</button></div>`;
}
function mgTeamMemberRowHtml(m){
 const stTag=m.disabled?'<span class="mg-status off">已停用</span>':'<span class="mg-status ok">正常</span>';
 const badge=m.isSuper?'<em class="mgr-title-badge" title="最高权限管理者">超级管理者</em>':'<em class="mgr-title-badge" title="星屿伴读管理者">管理员</em>';
 return `<div style="display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;padding:13px 16px;border-bottom:1px solid #e6eefb;background:#fff">
  <div style="display:flex;align-items:center;gap:12px;min-width:220px">${socialAvatarHtml({avatar:m.avatar,petType:m.petType},'mg-u-ava')}<div>
   <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><b style="color:#1f2b5c">${esc(m.name)}</b>${badge}${m.id===user?'<span class="mg-me-tag">本人</span>':''}</div>
   <div style="font-size:12px;color:#5b6b8c;margin-top:4px">专属 ID ${esc(m.fpid||'—')} · ${m.isSuper?'拥有最高权限，可任免所有管理员':'最近活跃 '+mgFmtAgo(m.lastSeen)}</div>
  </div></div>
  <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">${stTag}<button type="button" class="mg-soft-btn sm" data-mg="openUser" data-uid="${esc(m.id)}">查看详档</button>${mgTeamActionBtns(m)}</div>
 </div>`;
}
function mgTeamLookupHtml(){
 if(!isSuperManager())return '';
 if(mgTeamLookupLoading)return '<p style="margin:10px 0 0;font-size:12.5px;color:#5b6b8c">正在查找匹配账号…</p>';
 if(mgTeamLookupErr)return `<p style="margin:10px 0 0;font-size:12.5px;color:#1f2b5c">${esc(mgTeamLookupErr)}</p>`;
 if(!mgTeamCandidates)return '';
 if(!mgTeamCandidates.length)return '<p style="margin:10px 0 0;font-size:12.5px;color:#5b6b8c">没有找到匹配的账号，请核对专属 ID 或完整昵称后重试。</p>';
 return `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:10px;margin-top:12px">${mgTeamCandidates.map(u=>{
  const statusHtml=u.isSuper?'<span class="mg-status ok">超级管理者</span>':u.isManager?'<span class="mg-status ok">已是管理员</span>':u.disabled?'<span class="mg-status off">已停用</span>':'<span class="mg-status ok">普通用户</span>';
  const btn=u.isSuper?'<span style="font-size:12px;color:#5b6b8c">拥有最高权限</span>':u.isManager?'<span style="font-size:12px;color:#2458a6">已拥有管理权限</span>':u.isDemo?'<span style="font-size:12px;color:#5b6b8c">试玩账号不可添加</span>':u.disabled?'<span style="font-size:12px;color:#5b6b8c">请先恢复账号</span>':`<button type="button" class="mg-blue-btn sm" data-mg="teamGrant" data-uid="${esc(u.id)}">添加为管理员</button>`;
  return `<div style="border:1.5px solid #dbe9fb;border-radius:12px;padding:12px;background:#fff"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><b style="color:#1f2b5c">${esc(u.name)}</b>${statusHtml}</div><div style="font-size:12px;color:#5b6b8c;margin:6px 0 10px">专属 ID ${esc(u.fpid||'—')} · 注册于 ${mgFmtTs(u.created).slice(0,10)}</div><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">${btn}<button type="button" class="mg-soft-btn sm" data-mg="openUser" data-uid="${esc(u.id)}">详档</button></div></div>`;
 }).join('')}</div>`;
}
function mgTeamDynamicHtml(){
 if(managerTeamLoading&&!managerTeamCache)return '<div class="panel mg-state-box">正在读取管理员团队…</div>';
 if(managerTeamErr&&!managerTeamCache)return `<div class="panel mg-state-box"><p>${esc(managerTeamErr)}</p><button type="button" class="mg-blue-btn sm" data-mg="reloadTeam">重新读取</button></div>`;
 const items=(managerTeamCache&&Array.isArray(managerTeamCache.managers))?managerTeamCache.managers:[];
 const normalCnt=items.filter(x=>!x.isSuper).length;
 return `<section class="panel" style="padding:0;overflow:hidden">
  <div style="display:flex;justify-content:space-between;align-items:center;padding:13px 16px;border-bottom:1px solid #dbe9fb;background:#f0f7ff;flex-wrap:wrap;gap:8px">
   <b style="color:#1f2b5c;font-size:13.5px">当前管理员名单（共 ${items.length} 位）</b>
   <span style="font-size:12px;color:#5b6b8c">超级管理者 ${items.filter(x=>x.isSuper).length} 位 · 普通管理员 ${normalCnt} 位${managerTeamLoading?' · 正在同步…':''}</span>
  </div>
  ${items.length?items.map(mgTeamMemberRowHtml).join(''):'<div style="padding:20px;color:#5b6b8c">暂未读取到管理员名单。</div>'}
 </section>`;
}
function mgTeamTabHtml(){
 const sup=isSuperManager();
 return `<section class="panel mg-toolbar-panel">
  <div class="mg-toolbar-row" style="justify-content:space-between;align-items:flex-start">
   <div>
    <span class="eyebrow">${sup?'SUPER ADMIN · 最高权限':'MANAGER TEAM · 权限说明'}</span>
    <h3 style="margin:6px 0 8px;color:#1f2b5c">管理员团队</h3>
    <p style="margin:0;max-width:760px;font-size:13px;line-height:1.7;color:#5b6b8c">${sup?'你是本站的超级管理者，拥有最高权限。可在下方查找账号并添加为管理员，也可撤销其他管理员或停用、恢复其账号；普通管理员拥有管理中心权限，但不能添加、撤销或停用其他管理员。':'普通管理员可使用管理中心各项功能，包括商店试用、用户启停、天幕小诗预定、发布公告与意见反馈处理。添加、撤销管理员及停用管理员账号仅超级管理者可操作。'}</p>
   </div>
   <button type="button" class="mg-soft-btn sm" data-mg="reloadTeam">刷新团队</button>
  </div>
  ${sup?`<div class="mg-toolbar-row2" style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap;align-items:center">
   <input id="mgTeamQ" class="mg-input" type="search" style="flex:1;min-width:220px" placeholder="输入对方专属 ID（8 位数字）、昵称或登录名查找" aria-label="查找要添加为管理员的账号">
   <button type="button" class="mg-blue-btn" data-mg="teamLookup">查找账号</button>
  </div><div id="mgTeamLookupBox">${mgTeamLookupHtml()}</div>`:''}
 </section>
 <div id="mgTeamDynamic">${mgTeamDynamicHtml()}</div>`;
}
function mgArmConfirm(btn,key,nextText){
 if(!btn)return false;
 if(mgConfirmKey===key){
  mgConfirmKey='';clearTimeout(mgConfirmTimer);
  if(btn.dataset.armOldText!==undefined){btn.textContent=btn.dataset.armOldText;btn.style.background=btn.dataset.armOldBg||'';btn.style.color=btn.dataset.armOldColor||'';delete btn.dataset.armOldText;delete btn.dataset.armOldBg;delete btn.dataset.armOldColor}
  return true;
 }
 mgConfirmKey=key;
 btn.dataset.armOldText=btn.textContent;btn.dataset.armOldBg=btn.style.background;btn.dataset.armOldColor=btn.style.color;
 btn.textContent=nextText;btn.style.background='#232848';btn.style.color='#fff';
 clearTimeout(mgConfirmTimer);
 mgConfirmTimer=setTimeout(()=>{if(mgConfirmKey===key)mgConfirmKey='';try{if(btn.isConnected&&btn.dataset.armOldText!==undefined){btn.textContent=btn.dataset.armOldText;btn.style.background=btn.dataset.armOldBg||'';btn.style.color=btn.dataset.armOldColor||'';delete btn.dataset.armOldText;delete btn.dataset.armOldBg;delete btn.dataset.armOldColor}}catch{}},4500);
 return false;
}
function mgAfterPermissionChange(uid){
 loadManagerTeam(true);
 if(mgUserCache)loadManagerUsers(true);
 if(mgUdDlg?.open&&mgUdUid===uid)openManagerUserDetail(uid);
}
async function mgGrantUid(uid,btn){
 if(!isSuperManager()||mgTeamBusy||!uid)return;
 if(!mgArmConfirm(btn,'grant:'+uid,'确认授予管理权限？'))return;
 mgTeamBusy=true;const qEl=$('mgTeamQ'),q=qEl?qEl.value.trim():'';
 try{
  await api('manager/grant',{uid});toast('已添加为管理员，对方即刻拥有管理权限');
  if(q)await mgTeamLookup(q);
 }catch(e){toast(e.message||'添加管理员未完成')}
 finally{mgTeamBusy=false}
 mgAfterPermissionChange(uid);
}
async function mgRevokeUid(uid,btn){
 if(!isSuperManager()||mgTeamBusy||!uid)return;
 if(!mgArmConfirm(btn,'revoke:'+uid,'确认撤销管理员？'))return;
 mgTeamBusy=true;
 try{await api('manager/revoke',{uid});toast('已撤销该账号的管理员身份')}
 catch(e){toast(e.message||'撤销管理员未完成')}
 finally{mgTeamBusy=false}
 if($('mgTeamQ')&&$('mgTeamQ').value.trim())mgTeamLookup($('mgTeamQ').value.trim());
 mgAfterPermissionChange(uid);
}
async function mgToggleUid(uid,btn){
 if(!isAdmin()||mgTeamBusy||!uid)return;
 const cur=(managerTeamCache?.managers||[]).find(x=>x.id===uid)||(mgUserCache||[]).find(x=>x.id===uid)||null;
 const willDisable=btn&&btn.dataset&&btn.dataset.toggleNext!==undefined&&btn.dataset.toggleNext!==''?btn.dataset.toggleNext==='1':(cur?!cur.disabled:!/恢复/.test((btn&&btn.textContent)||''));
 if(!mgArmConfirm(btn,'toggle:'+uid,willDisable?'确认停用该账号？':'确认恢复该账号？'))return;
 mgTeamBusy=true;
 try{
  const r=await api('manager/user-toggle',{uid});
  toast(r.disabled?'账号已停用，原登录状态已失效':'账号已恢复正常使用');
 }catch(e){toast(e.message||'账号状态修改未完成')}
 finally{mgTeamBusy=false}
 mgAfterPermissionChange(uid);
}
async function mgTeamLookup(presetQ){
 if(!isSuperManager()||mgTeamLookupLoading)return;
 const qEl=$('mgTeamQ'),q=String(presetQ!==undefined?presetQ:(qEl?qEl.value:'')).trim();
 if(!q){mgTeamLookupErr='请输入对方专属 ID、昵称或登录名';mgTeamCandidates=null;renderMgTeamDynamic();return}
 mgTeamLookupLoading=true;mgTeamLookupErr='';renderMgTeamDynamic();
 try{
  const r=await api('manager/lookup',{query:q});
  mgTeamCandidates=Array.isArray(r.candidates)?r.candidates:[];mgTeamLookupErr='';
 }catch(e){
  mgTeamCandidates=null;mgTeamLookupErr=e.message||'查找未完成，请稍后重试';
 }finally{
  mgTeamLookupLoading=false;renderMgTeamDynamic();
 }
}
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target&&e.target.id==='mgTeamQ'){e.preventDefault();mgTeamLookup()}});
function syncMgUserFilterBtns(){document.querySelectorAll('#mgUserScopeBtns [data-scope]').forEach(b=>b.classList.toggle('on',b.dataset.scope===mgUserFilter))}

/* ---------- 管理者中心：意见反馈信箱 ---------- */
function mgFbFiltered(){
 if(!mgFbCache)return [];
 return mgFbCache.filter(f=>{
  if(mgFbFilter==='unread'&&f.read)return false;
  if(mgFbFilter==='pending'&&(f.reply||'').trim())return false;
  if(mgFbFilter==='replied'&&!(f.reply||'').trim())return false;
  if(mgFbKind!=='all'&&f.kind!==mgFbKind)return false;
  return true;
 });
}
function mgFbDynamicHtml(){
 if(mgFbLoading&&!mgFbCache)return '<div class="panel mg-state-box">正在读取意见信箱，请稍候…</div>';
 if(mgFbErr&&!mgFbCache)return `<div class="panel mg-state-box"><p>${esc(mgFbErr)}</p><button type="button" class="mg-blue-btn sm" data-mg="reloadFeedback">重新读取</button></div>`;
 const list=mgFbFiltered();
 if(!list.length)return `<div class="panel mg-state-box">${mgFbCache&&mgFbCache.length?'当前筛选条件下没有对应的建言记录。':'信箱中暂未收到用户建言，可邀请使用者在侧栏「意见反馈」中呈递想法或小诗。'}</div>`;
 return `<div class="mg-fb-list">${list.map(f=>{
  const km=FB_KIND_META[f.kind]||{label:f.kindLabel||'建议'};
  const safeRef=f.ref&&/^https?:\/\/[^\s]+$/i.test(f.ref)?f.ref:'';
  const isPoem=f.kind==='poem',st=f.poemStatus||'pending',busy=!!mgReplyBusy[f.id];
  const poemHead=isPoem?`<div class="mg-poem-review-bar"><span class="mg-poem-status ${st==='adopted'?'adopted':st==='rejected'?'rejected':'pending'}">${st==='adopted'?'已采用':st==='rejected'?'暂不采用':'待审核'}</span><span class="mg-poem-byline">署名：${esc(f.poemAuthor||f.name||'诗友')} · ${f.poemKind==='classic'?'古典诗词':'现代诗'}</span>${f.poemId?'<small class="mg-poem-pid">诗库编号 '+esc(f.poemId)+'</small>':''}</div>`:'';
  const contentHtml=isPoem
   ?`<div class="mg-fb-text mg-fb-poem-lines">${String(f.content||'').split(/\r?\n/).filter(l=>l.trim()).map(l=>`<p>${esc(l)}</p>`).join('')}</div>`
   :`<div class="mg-fb-text">${esc(f.content||'')}</div>`;
  const adoptBtns=isPoem?`<div class="mg-poem-adopt-bar"><button type="button" class="mg-blue-btn sm" data-mg="adoptPoem" data-id="${esc(f.id)}" ${busy?'disabled':''}>采用并收入诗库</button><button type="button" class="mg-soft-btn sm" data-mg="rejectPoem" data-id="${esc(f.id)}" ${busy||st==='rejected'?'disabled':''}>${st==='rejected'?'已暂不采用':'暂不采用'}</button></div>`:'';
  const draft=mgReplyDrafts[f.id]!==undefined?mgReplyDrafts[f.id]:(f.reply||'');
  const replyMeta=(f.reply||'').trim()?`<small class="mg-reply-meta">${f.replyAt?'上次回复：'+mgFmtTs(f.replyAt):'已回复'} · 用户${f.replyRead?'已读':'未读'}</small>`:'';
  return `<article class="mg-fb-card ${f.read?'':'unread'}">
   <div class="mg-fb-top"><span class="mg-kind-tag k-${esc(f.kind)}">${esc(km.label)}</span>${!f.read?'<span class="mg-unread-pill">未读</span>':''}<time>${mgFmtTs(f.created)}</time></div>
   <h4>${esc(f.title)}</h4>
   <div class="mg-fb-from">呈递人：<b>${esc(f.name)}</b> · 专属 ID ${esc(f.fpid||'—')} · 账号编号 <code>${esc(f.uid)}</code></div>
   ${poemHead}${contentHtml}${adoptBtns}
   ${safeRef?`<a class="mg-fb-link" href="${esc(safeRef)}" target="_blank" rel="noopener noreferrer">查看建模参考链接 ↗<small>${esc(safeRef)}</small></a>`:''}
   <div class="mg-reply-panel">
    <div class="mg-reply-head"><b>回复该用户</b>${replyMeta}</div>
    <textarea class="mg-reply-input" id="mgReply_${esc(f.id)}" data-mg-reply="${esc(f.id)}" rows="3" maxlength="1000" placeholder="输入对该用户的回复，发送后对方可在「我的近期呈递记录」中查看（仅该用户可见）…">${esc(draft)}</textarea>
    <div class="mg-quick-replies">${MG_QUICK_REPLIES.map((q,qi)=>`<button type="button" class="mg-soft-btn sm mg-quick-reply" data-mg="fbQuickReply" data-id="${esc(f.id)}" data-idx="${qi}" title="${esc(q)}" ${busy?'disabled':''}>快捷短语 ${qi+1}</button>`).join('')}</div>
    <div class="mg-reply-btns">
     <button type="button" class="mg-blue-btn sm" data-mg="sendReply" data-id="${esc(f.id)}" ${busy?'disabled':''}>${busy?'处理中…':(f.reply?'更新回复':'发送回复')}</button>
     ${f.kind!=='poem'?`<button type="button" class="mg-blue-btn sm" data-mg="adoptNotice" data-id="${esc(f.id)}">采纳并发布更新</button>`:''}
     ${(f.reply||'').trim()?`<button type="button" class="mg-soft-btn sm mg-clear-reply-btn" data-mg="clearReply" data-id="${esc(f.id)}" ${busy?'disabled':''}>清除回复</button>`:''}
     <button type="button" class="mg-soft-btn sm" data-mg="toggleRead" data-id="${esc(f.id)}" data-read="${f.read?1:0}" ${mgReadBusy?'disabled':''}>${f.read?'标为未读':'标为已读'}</button>
    </div>
   </div>
  </article>`;
 }).join('')}</div>`;
}
function mgFeedbackTabHtml(){
 return `<section class="panel mg-email-banner">
  <div class="mg-email-ic">${FocusPet3D.iconImg('bubble','px')}</div>
  <div class="mg-email-info"><b>邮件投递渠道（全体用户可见于反馈窗口与软件介绍）</b><span class="mg-email-addr">${esc(managerEmail||ADMIN_EMAIL_FALLBACK)}</span><p>篇幅较长、包含建模参考图稿附件，或不便于在平台内发布的建议，均可通过电子邮件直接投递给您。</p></div>
  <div class="mg-email-btns"><button type="button" class="mg-soft-btn sm" data-fb="copyEmail">复制邮箱</button><a class="mg-blue-btn sm link-btn" href="mailto:${esc(managerEmail||ADMIN_EMAIL_FALLBACK)}?subject=${encodeURIComponent('星屿伴读 · 意见与建议')}" target="_blank" rel="noopener">打开邮件客户端 ↗</a></div>
 </section>
 <section class="panel mg-toolbar-panel">
  <div class="mg-fb-toolbar">
   <div class="mg-pill-group" id="mgFbFilterBtns">
    ${['all','unread','pending','replied'].map(f=>`<button type="button" class="mg-pill ${mgFbFilter===f?'on':''}" data-mg="fbFilter" data-f="${f}">${mgFbFilterLabel(f)}</button>`).join('')}
   </div>
   <div class="mg-pill-group" id="mgFbKindBtns">
    <button type="button" class="mg-pill ${mgFbKind==='all'?'on':''}" data-mg="fbKind" data-k="all">全部类别</button>
    ${Object.entries(FB_KIND_META).map(([k,v])=>`<button type="button" class="mg-pill ${mgFbKind===k?'on':''}" data-mg="fbKind" data-k="${k}">${v.label}</button>`).join('')}
   </div>
   <div class="mg-fb-actions">
    <button type="button" class="mg-soft-btn sm" data-mg="readAll" ${mgReadBusy?'disabled':''}>全部标为已读</button>
    <button type="button" class="mg-blue-btn sm" data-mg="publishNotice">发布更新提醒</button>
    <button type="button" class="mg-soft-btn sm" data-mg="reloadFeedback">刷新信箱</button>
   </div>
  </div>
  <div class="mg-fb-count-row"><span id="mgFbCountText">共 ${mgFbFilterCounts().all} 条记录 · 未读 ${mgFbFilterCounts().unread} 条 · 待回复 ${mgFbFilterCounts().pending} 条 · 已回复 ${mgFbFilterCounts().replied} 条</span>${mgFbLoading&&mgFbCache?'<span>正在同步…</span>':''}</div>
 </section>
 <div id="mgFbDynamic">${mgFbDynamicHtml()}</div>`;
}
async function loadManagerFeedback(force=false){
 if(!isAdmin()||mgFbLoading)return;
 const seq=++mgFbSeq;mgFbLoading=true;if(!mgFbCache||force)mgFbErr='';
 renderMgFbDynamic();
 try{
  const r=await hubApiFresh('feedback');
  if(seq!==mgFbSeq||!isAdmin())return;
  mgFbCache=Array.isArray(r.items)?r.items:[];mgFbTotal=r.total||0;mgFbUnread=r.unread||0;mgFbStats=r.stats||null;mgFbErr='';
  managerUnread=mgFbUnread;managerEmail=r.email||managerEmail;syncManagerUi();syncMgFbTabDot();
 }catch(e){
  if(seq!==mgFbSeq)return;mgFbErr=e.message||'信箱读取失败，请稍后再试';
 }finally{
  if(seq===mgFbSeq){mgFbLoading=false;renderMgFbDynamic();syncMgFbFilterBtns()}
 }
}
function renderMgFbDynamic(){const el=$('mgFbDynamic');if(el)el.innerHTML=mgFbDynamicHtml()}
function syncMgFbFilterBtns(){
 document.querySelectorAll('#mgFbFilterBtns [data-f]').forEach(b=>{b.classList.toggle('on',b.dataset.f===mgFbFilter);b.textContent=mgFbFilterLabel(b.dataset.f)});
 document.querySelectorAll('#mgFbKindBtns [data-k]').forEach(b=>b.classList.toggle('on',b.dataset.k===mgFbKind));
 const ct=$('mgFbCountText');if(ct&&mgFbCache){const st=mgFbFilterCounts();ct.textContent='共 '+st.all+' 条记录 · 未读 '+st.unread+' 条 · 待回复 '+st.pending+' 条 · 已回复 '+st.replied+' 条'+(st.poemPending?' · 小诗待审 '+st.poemPending+' 首':'')}
}
async function mgMarkRead(body){
 if(!isAdmin()||mgReadBusy)return;mgReadBusy=true;
 try{
  const r=await hubApiFresh('feedback/read',body);
  if(body.all){(mgFbCache||[]).forEach(f=>f.read=true);mgFbUnread=0;toast('已将全部建言标记为已读')}
  else{
   const it=(mgFbCache||[]).find(x=>x.id===body.id);
   if(it){it.read=body.read!==false}
   mgFbUnread=(mgFbCache||[]).filter(x=>!x.read).length;
  }
  if(typeof r.unread==='number'){mgFbUnread=r.unread;managerUnread=r.unread}else managerUnread=mgFbUnread;
  syncManagerUi();syncMgFbTabDot();syncMgFbFilterBtns();renderMgFbDynamic();
 }catch(e){toast(e.message||'操作未能完成，请稍后再试')}finally{mgReadBusy=false}
}

/* ---------- 管理中心整体渲染与挂载 ---------- */
function managerPage(){
 if(!isAdmin())return '';
 if(!mgTrialInited){mgTrialInited=true;const t0=d?.pets?.[0]?.type;mgTrialType=approved.includes(t0)?t0:0}
 const tabs=[['trial','商店自由衣橱','shop'],['users','注册用户名录','friends'],['team','管理员团队','gear'],['daily','天幕与小诗','star'],['feedback','意见反馈信箱','bubble']];
 return `<div class="mg-wrap">
  <section class="panel mg-hero">
   <div class="mg-hero-l">
    <div class="mg-hero-badge">${FocusPet3D.iconImg('gear')}<span>MANAGER CONSOLE · 管理者专属空间</span></div>
    <h2>管理中心${adminBadgeHtml(user)}</h2>
    <p>自由购买与穿戴商店全部单品以检验实际效果，预定每日天幕与每日小诗，点阅注册用户名录详档，并集中阅览用户呈递的功能构想与建模参考。</p>
   </div>
   <div class="mg-hero-r"><button type="button" class="mg-soft-btn" data-fb="open">打开意见反馈窗口</button></div>
  </section>
  <div class="mg-tabs" role="tablist">${tabs.map(([k,lab,ic])=>`<button type="button" role="tab" aria-selected="${mgTab===k}" class="mg-tab ${mgTab===k?'on':''}" data-mg="tab" data-tab="${k}">${FocusPet3D.iconImg(ic,'px')}<span>${lab}</span>${k==='feedback'&&managerUnread?`<b class="mg-tab-dot">${managerUnread>99?'99+':managerUnread}</b>`:''}</button>`).join('')}</div>
  ${mgTab==='trial'?mgTrialTabHtml():mgTab==='users'?mgUsersTabHtml():mgTab==='team'?mgTeamTabHtml():mgTab==='daily'?mgDailyTabHtml():mgFeedbackTabHtml()}
 </div>`;
}
function mountManagerPage(){
 if(!isAdmin())return;
 if(mgTab==='users'&&!mgUserCache&&!mgUserLoading)loadManagerUsers();
 if(mgTab==='team'&&!managerTeamCache&&!managerTeamLoading)loadManagerTeam();
 if(mgTab==='feedback'&&!mgFbCache&&!mgFbLoading)loadManagerFeedback();
 if(mgTab==='daily'){if(!mgDailyData&&!mgDailyLoading)loadMgDaily();if(!mgPoemsCache)loadMgPoems()}
}

/* ---------- 全体用户：意见反馈弹窗 ---------- */

async function hubApiFresh(path,body){
 if(hubNativePreferred)return hubApi(path,body);
 const method=body===undefined?'GET':'POST',payload=body===undefined?undefined:JSON.stringify(body);
 let timedOut=false;
 try{
  const ctrl=new AbortController(),timer=setTimeout(()=>{timedOut=true;ctrl.abort()},4000);
  let r;
  try{
   r=await fetch(hubSidecarBase()+'/api/'+path,{method,headers:body===undefined?{}:{'Content-Type':'application/json'},body:payload,credentials:'include',cache:'no-store',signal:ctrl.signal});
  }finally{clearTimeout(timer)}
  let x=null;try{x=await r.json()}catch{}
  if(!r.ok){const err=Error(x&&x.error||'请求未能完成，请稍后再试');err.hubBiz=true;err.status=r.status;throw err}
  return x;
 }catch(err){
  if(err&&err.hubBiz)throw err;
  if(method==='POST'&&timedOut){const te=Error('网络响应超时，请稍后在近期呈递记录中确认是否已提交');te.hubBiz=true;throw te}
  return hubApi(path,body);
 }
}
function syncFbReplyDot(){
 const n=Math.max(0,Number(fbReplyUnread)||0),txt=n>99?'99+':String(n);
 document.querySelectorAll('.fb-reply-dot').forEach(el=>{el.hidden=n<=0;if(el.textContent!==txt)el.textContent=txt});
}
function markRepliesReadLater(){
 clearTimeout(fbReplyReadTimer);
 const hasUnread=()=>!!(fbMineCache||[]).some(f=>(f.reply||'').trim()&&!f.replyRead);
 if(!hasUnread())return;
 fbReplyReadTimer=setTimeout(async()=>{
  try{
   if(!$('feedbackDialog')?.open||!$('fbMineDetails')?.open)return;
   if(!hasUnread())return;
   const r=await hubApiFresh('feedback/reply-read',{all:true});
   (fbMineCache||[]).forEach(f=>{if((f.reply||'').trim())f.replyRead=true});
   fbReplyUnread=r&&typeof r.replyUnread==='number'?r.replyUnread:0;
   syncFbReplyDot();renderFbMine();
  }catch{}
 },900);
}
function mgLocalFbStats(){
 const arr=mgFbCache||[];
 return {total:arr.length,unread:arr.filter(f=>!f.read).length,unreplied:arr.filter(f=>!(f.reply||'').trim()).length,replied:arr.filter(f=>!!(f.reply||'').trim()).length,poemPending:arr.filter(f=>f.kind==='poem'&&(!f.poemStatus||f.poemStatus==='pending')).length};
}
function mgFbFilterCounts(){
 const st=mgFbStats||mgLocalFbStats();
 return {all:st.total||0,unread:st.unread||0,pending:st.unreplied||0,replied:st.replied||0,poemPending:st.poemPending||0};
}
function mgFbFilterLabel(f){
 const c=mgFbFilterCounts();
 return ({all:'全部',unread:'未读',pending:'待回复',replied:'已回复'}[f]||'全部')+' '+(c[f]||0);
}
function syncMgFbTabDot(){
 document.querySelectorAll('.mg-tab[data-tab="feedback"] .mg-tab-dot').forEach(d=>d.remove());
 const ftab=document.querySelector('.mg-tab[data-tab="feedback"]');
 if(ftab&&isAdmin()&&managerUnread>0)ftab.insertAdjacentHTML('beforeend','<b class="mg-tab-dot">'+(managerUnread>99?'99+':managerUnread)+'</b>');
}
async function mgSendFbReply(id,mode){
 if(!isAdmin()||!id)return;
 const cardBtn=document.querySelector('[data-mg="sendReply"][data-id="'+id+'"]');
 if(mgReplyBusy[id])return;
 let text='';
 if(mode!=='clear'){
  const ta=$('mgReply_'+id);
  text=(ta?ta.value:(mgReplyDrafts[id]!==undefined?mgReplyDrafts[id]:'')).trim();
  if(!text){toast('请先输入回复内容，或点击快捷短语填入');if(ta)ta.focus();return}
 }
 mgReplyBusy[id]=true;
 document.querySelectorAll('[data-mg="sendReply"][data-id="'+id+'"],[data-mg="clearReply"][data-id="'+id+'"],[data-mg="fbQuickReply"][data-id="'+id+'"]').forEach(b=>{b.disabled=true});
 try{
  const r=await hubApiFresh('feedback/reply',{id,reply:mode==='clear'?'':text});
  if(r&&r.item){const idx=(mgFbCache||[]).findIndex(x=>x.id===id);if(idx>=0)mgFbCache[idx]=r.item}
  if(r&&r.stats)mgFbStats=r.stats;
  if(r&&typeof r.unread==='number'){mgFbUnread=r.unread;managerUnread=r.unread}
  delete mgReplyDrafts[id];
  mgReplyBusy[id]=false;
  syncManagerUi();syncMgFbTabDot();syncMgFbFilterBtns();renderMgFbDynamic();
  toast(r.message||(mode==='clear'?'已清除回复':'回复已发送'));
 }catch(e){
  mgReplyBusy[id]=false;
  if(mode!=='clear')mgReplyDrafts[id]=text;
  renderMgFbDynamic();
  toast(e.message||'回复发送失败，请稍后再试');
 }
}
async function mgAdoptPoem(id,adopt){
 if(!isAdmin()||!id||mgReplyBusy[id])return;
 mgReplyBusy[id]=true;
 document.querySelectorAll('[data-mg="adoptPoem"][data-id="'+id+'"],[data-mg="rejectPoem"][data-id="'+id+'"]').forEach(b=>{b.disabled=true});
 try{
  const r=await hubApiFresh('feedback/adopt-poem',{id,adopt:adopt!==false});
  if(adopt!==false){try{await api('notices/poem-adopted',{id})}catch(_){}}
  if(r&&r.item){const idx=(mgFbCache||[]).findIndex(x=>x.id===id);if(idx>=0)mgFbCache[idx]=r.item}
  if(r&&r.stats)mgFbStats=r.stats;
  if(r&&typeof r.unread==='number'){mgFbUnread=r.unread;managerUnread=r.unread}
  delete mgReplyDrafts[id];
  mgReplyBusy[id]=false;
  ciLibPoems=null;ciLibFetchedAt=0;mgPoemsCache=null;
  syncManagerUi();syncMgFbTabDot();syncMgFbFilterBtns();renderMgFbDynamic();
  toast(r.message||(adopt!==false?'小诗已采用并收入诗库':'已标记为暂不采用'));
 }catch(e){
  mgReplyBusy[id]=false;
  renderMgFbDynamic();
  toast(e.message||'操作未能完成，请稍后再试');
 }
}

function ensureFeedbackDialog(){
 let dlg=$('feedbackDialog');if(dlg)return dlg;
 dlg=document.createElement('dialog');dlg.id='feedbackDialog';dlg.className='fb-dialog';
 dlg.innerHTML=`<div class="fb-head"><div><div class="fb-eyebrow">FEEDBACK · 共筑星屿小镇</div><h3>意见反馈</h3><p>诚邀您提出功能构想、新伙伴建模设想或建模参考素材，也欢迎投稿小诗供全站共读。</p></div><button type="button" class="fb-close" data-fb="close" aria-label="关闭意见反馈">×</button></div>
 <div class="fb-body-pad">
  <form id="fbForm" novalidate>
   <div class="fb-label">建言类别</div>
   <div class="fb-kind-grid">${Object.entries(FB_KIND_META).map(([k,v])=>`<button type="button" class="fb-kind-card ${fbKind===k?'on':''}" data-fb="kind" data-kind="${k}" aria-pressed="${fbKind===k}"><b>${v.label}</b><span>${v.desc}</span></button>`).join('')}</div>
   <label class="fb-label" for="fbTitle" id="fbTitleLabel">建言标题</label>
   <input id="fbTitle" class="fb-input" type="text" maxlength="60" placeholder="请简要概括您的想法（60 字以内）" autocomplete="off">
   <div class="fb-label-row"><label class="fb-label" for="fbContent" id="fbContentLabel">具体内容</label><span id="fbCharCount">0 / 2000</span></div>
   <textarea id="fbContent" class="fb-textarea" rows="5" maxlength="2000" placeholder="请详细阐述您的建议、期望的伙伴造型或建模细节…"></textarea>
   <div id="fbPoemFields" class="fb-poem-fields"${fbKind==='poem'?'':' hidden'}>
    <div class="fb-poem-meta-row">
     <div><label class="fb-label" for="fbPoemAuthor">作者署名 <small>（选填，默认使用昵称）</small></label><input id="fbPoemAuthor" class="fb-input" type="text" maxlength="30" placeholder="选填，30 字以内，留空显示您的昵称" autocomplete="off"></div>
     <div><label class="fb-label" for="fbPoemKind">诗歌体裁</label><select id="fbPoemKind" class="fb-input"><option value="modern">现代诗</option><option value="classic">古典诗词</option></select></div>
    </div>
    <p class="fb-poem-tip">诗题 40 字以内，正文每行一句共 2–40 句；系统会自动与现有诗库及历史投稿查重。</p>
   </div>
   <label class="fb-label" for="fbRef" id="fbRefLabel"${fbKind==='poem'?' hidden':''}>参考链接 <small>（选填）</small></label>
   <input id="fbRef" class="fb-input" type="url" maxlength="300" placeholder="https://…（如有可供参考的网页或图稿链接，可在此附上）" autocomplete="off"${fbKind==='poem'?' hidden':''}>
   <div class="fb-privacy" id="fbPrivacyNote"><b>私密阅览承诺：</b>您在平台内呈递的建议仅管理者本人可以查阅，不会出现在每日心得、社区广场或好友动态中。</div>
   <div id="fbMsg" class="fb-msg" role="status" aria-live="polite"></div>
   <div class="fb-submit-row"><button type="submit" id="fbSubmitBtn" class="mg-blue-btn fb-submit">${fbKind==='poem'?'呈递小诗':'呈递建议'}</button><span id="fbAdminJump"></span></div>
  </form>
  <details class="fb-mine" id="fbMineDetails" open><summary>我的近期呈递记录</summary><div class="fb-mine-bar"><small>展开记录后将展示管理者回复；新回复会在阅读后自动标为已读。</small><button type="button" class="mg-soft-btn sm" data-fb="refreshMine">刷新回复</button></div><div id="fbMineList" class="fb-mine-list"></div></details>
  <div class="fb-email-box">
   <div class="fb-email-txt"><b>较长篇幅或附带图稿素材的建议</b><span>不便于在平台内提交的详细构想或附件资料，欢迎直接发送至管理者邮箱：</span><strong>${ADMIN_EMAIL_FALLBACK}</strong></div>
   <div class="fb-email-btns"><button type="button" class="mg-soft-btn sm" data-fb="copyEmail">复制邮箱</button><a class="mg-blue-btn sm link-btn" href="mailto:${ADMIN_EMAIL_FALLBACK}?subject=${encodeURIComponent('星屿伴读 · 意见与建议')}" target="_blank" rel="noopener">邮件投递 ↗</a></div>
  </div>
 </div>`;
 document.body.append(dlg);
 dlg.addEventListener('click',e=>{
  if(e.target!==dlg)return;const r=dlg.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close();
 });
 dlg.addEventListener('close',()=>{clearTimeout(fbReplyReadTimer)});
 $('fbMineDetails').addEventListener('toggle',()=>{
  if($('fbMineDetails').open){loadFbMine(true);markRepliesReadLater()}else clearTimeout(fbReplyReadTimer);
 });
 syncFbKindCards();
 return dlg;
}
function syncFbKindCards(){
 document.querySelectorAll('#feedbackDialog [data-fb="kind"]').forEach(b=>{const on=b.dataset.kind===fbKind;b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on))});
 const isPoem=fbKind==='poem';
 if($('fbTitleLabel'))$('fbTitleLabel').textContent=isPoem?'小诗诗题':'建言标题';
 if($('fbTitle'))$('fbTitle').placeholder=isPoem?'请为您的小诗拟定诗题（40 字以内）':'请简要概括您的想法（60 字以内）';
 if($('fbContentLabel'))$('fbContentLabel').textContent=isPoem?'诗句正文（逐行填写）':'具体内容';
 if($('fbContent'))$('fbContent').placeholder=isPoem?'请逐行填写诗句正文，每行一句（2–40 句）':'请详细阐述您的建议、期望的伙伴造型或建模细节…';
 if($('fbPoemFields'))$('fbPoemFields').hidden=!isPoem;
 if($('fbRefLabel'))$('fbRefLabel').hidden=isPoem;
 if($('fbRef'))$('fbRef').hidden=isPoem;
 if($('fbPoemAuthor'))$('fbPoemAuthor').value=fbDraft.poemAuthor||'';
 if($('fbPoemKind'))$('fbPoemKind').value=fbDraft.poemKind||'modern';
 if($('fbPrivacyNote'))$('fbPrivacyNote').innerHTML=isPoem?'<b>小诗投稿说明：</b>您的投稿仅管理者本人可见；被管理者采用后，小诗正文与署名会收入全站共享诗库，所有用户均可查看共读。':'<b>私密阅览承诺：</b>您在平台内呈递的建议仅管理者本人可以查阅，不会出现在每日心得、社区广场或好友动态中。';
 const btn=$('fbSubmitBtn');if(btn&&!fbSubmitting)btn.textContent=isPoem?'呈递小诗':'呈递建议';
}
function openFeedbackDialog(){
 if(!user){toast('请先登录后再呈递建议');return}
 const dlg=ensureFeedbackDialog();
 $('fbTitle').value=fbDraft.title||'';$('fbContent').value=fbDraft.content||'';$('fbRef').value=fbDraft.ref||'';
 if($('fbPoemAuthor'))$('fbPoemAuthor').value=fbDraft.poemAuthor||'';
 if($('fbPoemKind'))$('fbPoemKind').value=fbDraft.poemKind||'modern';
 $('fbCharCount').textContent=(fbDraft.content||'').length+' / 2000';
 $('fbMsg').className='fb-msg';$('fbMsg').textContent='';
 $('fbAdminJump').innerHTML=isAdmin()?'<button type="button" class="mg-soft-btn" data-fb="goManage">查看全部用户建言</button>':'';
 syncFbKindCards();
 if(!dlg.open){dlg.showModal();dlg.scrollTop=0}
 if($('fbMineDetails').open){loadFbMine(true);markRepliesReadLater()}
}
function renderFbMine(){
 const el=$('fbMineList');if(!el)return;
 if(fbMineLoading&&!fbMineCache){el.innerHTML='<p class="fb-mine-empty">正在读取您的呈递记录…</p>';return}
 if(!fbMineCache||!fbMineCache.length){el.innerHTML='<p class="fb-mine-empty">您近期尚未呈递过建议或小诗。</p>';return}
 el.innerHTML=fbMineCache.slice(0,12).map(f=>{
  const km=FB_KIND_META[f.kind]||{label:f.kindLabel||'建议'};
  const isPoem=f.kind==='poem';
  const st=f.poemStatus||'pending';
  const stBadge=isPoem?`<span class="fb-poem-status st-${st==='adopted'?'adopted':st==='rejected'?'rejected':'pending'}">${st==='adopted'?'已采用 · 收入诗库':st==='rejected'?'暂不采用':'小诗审核中'}</span>`:'';
  const bodyHtml=isPoem
   ?`<div class="fb-poem-body">${String(f.content||'').split(/\r?\n/).filter(l=>l.trim()).map(l=>`<p class="fb-poem-row">${esc(l)}</p>`).join('')}</div><small class="fb-poem-meta">署名：${esc(f.poemAuthor||f.name||'诗友')} · ${f.poemKind==='classic'?'古典诗词':'现代诗'}</small>`
   :`<p>${esc((f.content||'').length>140?f.content.slice(0,140)+'…':(f.content||''))}</p>`;
  const replyHtml=(f.reply||'').trim()?`<div class="fb-reply-box ${!f.replyRead?'is-unread':''}"><div class="fb-reply-head"><b>管理者回复</b>${!f.replyRead?'<span class="fb-new-badge">新回复</span>':''}${f.replyAt?`<time>${mgFmtTs(f.replyAt)}</time>`:''}</div><div class="fb-reply-text">${esc(f.reply).replace(/\n/g,'<br>')}</div></div>`:'';
  return `<div class="fb-mine-item"><div class="fb-mine-title-row"><span class="mg-kind-tag k-${esc(f.kind)}">${esc(km.label)}</span><b>${esc(f.title)}</b>${stBadge}</div><small>${mgFmtTs(f.created)} · ${f.read?'管理者已阅':'待管理者查阅'}</small>${bodyHtml}${replyHtml}</div>`;
 }).join('');
}
async function loadFbMine(force=false){
 if(fbMineLoading||!user)return;
 if(fbMineCache&&!force){renderFbMine();markRepliesReadLater();return}
 fbMineLoading=true;renderFbMine();
 try{const r=await hubApiFresh('feedback/mine');fbMineCache=Array.isArray(r.items)?r.items:[]}catch{fbMineCache=fbMineCache||[]}
 fbMineLoading=false;renderFbMine();markRepliesReadLater();
}
async function submitFeedbackForm(){
 if(fbSubmitting)return;
 const kind=fbKind,isPoem=kind==='poem',title=(fbDraft.title||'').trim(),rawContent=String(fbDraft.content||''),ref=(fbDraft.ref||'').trim(),msg=$('fbMsg');
 const fail=t=>{msg.className='fb-msg err';msg.textContent=t};
 if(!title)return fail(isPoem?'请先填写小诗诗题再呈递。':'请填写建言标题后再呈递。');
 if(isPoem&&title.length>40)return fail('小诗诗题请控制在 40 字以内。');
 const poemLines=rawContent.replace(/\r\n/g,'\n').split('\n').map(l=>l.trim()).filter(Boolean);
 if(isPoem){
  if(poemLines.length<2||poemLines.length>40)return fail('小诗正文需逐行填写 2–40 句，请检查后再呈递。');
  if(poemLines.some(l=>l.length>80))return fail('诗句单行请控制在 80 字以内。');
  if(rawContent.length>2000)return fail('小诗总字数请控制在 2000 字以内。');
 }else if(!rawContent.trim())return fail('请填写具体的建议内容。');
 if(!isPoem&&ref&&!/^https?:\/\/[^\s]+$/i.test(ref))return fail('参考链接需以 http:// 或 https:// 开头，且不含空格。');
 const poemAuthor=String(fbDraft.poemAuthor||'').trim(),poemKind=fbDraft.poemKind==='classic'?'classic':'modern';
 const body=isPoem?{kind:'poem',title,content:poemLines.join('\n'),ref:'',poemAuthor,poemKind}:{kind,title,content:rawContent.trim(),ref};
 fbSubmitting=true;const btn=$('fbSubmitBtn');btn.disabled=true;btn.textContent='正在呈递…';
 msg.className='fb-msg';msg.textContent='';
 try{
  const r=await hubApiFresh('feedback',body);
  fbDraft={title:'',content:'',ref:'',poemAuthor:'',poemKind:poemKind};
  $('fbTitle').value='';$('fbContent').value='';$('fbRef').value='';if($('fbPoemAuthor'))$('fbPoemAuthor').value='';
  $('fbCharCount').textContent='0 / 2000';
  msg.className='fb-msg ok';msg.textContent=(r.message||(isPoem?'小诗已呈递，请留意审阅回复。':'建议已呈递，感谢您的宝贵意见。'))+' 您可在下方近期呈递记录中查看进度与回复。';
  $('fbMineDetails').open=true;loadFbMine(true);
  setTimeout(()=>{$('fbMineDetails')?.scrollIntoView({block:'nearest',behavior:'smooth'})},60);
  refreshManagerSummary();
 }catch(e){fail(e.message||'呈递未能完成，请稍后再试，或通过邮箱投递。')}finally{fbSubmitting=false;if(btn)btn.disabled=false;syncFbKindCards()}
}


if(!window.__fpFbSummaryPollBound){
 window.__fpFbSummaryPollBound=true;
 setInterval(()=>{if(user&&d)refreshManagerSummary()},30000);
 setTimeout(()=>{if(user&&d)refreshManagerSummary()},1200);
}

/* ---------- 事件委托：与既有按钮行为完全隔离 ---------- */
document.addEventListener('click',e=>{
 const fb=e.target.closest('[data-fb]');
 if(fb){
  const act=fb.dataset.fb;
  if(act==='open'){$('introDialog')?.open&&$('introDialog').close();openFeedbackDialog()}
  else if(act==='close'){$('feedbackDialog')?.close()}
  else if(act==='copyEmail'){const em=managerEmail||ADMIN_EMAIL_FALLBACK;copyPlainText(em,'邮箱已复制：'+em)}
  else if(act==='kind'){fbKind=fb.dataset.kind;syncFbKindCards()}
  else if(act==='refreshMine'){loadFbMine(true)}
  else if(act==='goManage'){if(!isAdmin())return;document.querySelectorAll('dialog[open]').forEach(d=>d.close());mgTab='feedback';page='manage';render();window.scrollTo(0,0);loadManagerFeedback(true)}
  return;
 }
 const mg=e.target.closest('[data-mg]');
 if(!mg)return;
 if(!isAdmin())return;
 const a=mg.dataset.mg;
 if(a==='tab'){mgTab=mg.dataset.tab;render();return}
 if(a==='try'){mgTryItem(mg.dataset.id);return}
 if(a==='clearSlot'){const k=mg.dataset.slot;if(k==='bubble')mgTrial.bubble='';else if(Object.prototype.hasOwnProperty.call(mgTrial,k))mgTrial[k]='';refreshMgTrialStage();renderMgTrialChips();syncMgCardStates();return}
 if(a==='resetTrial'){mgTrial={outfit:'',head:'',background:'',bubble:''};mgCropOpen='';mgTrialNote='';refreshMgTrialStage();renderMgTrialChips();renderMgCropDetail();syncMgCardStates();toast('已清空本地预览搭配，账号已保存的装扮未受影响');return}
 if(a==='randomTrial'){
  const pick=arr=>arr.length?arr[Math.floor(Math.random()*arr.length)]:null;
  const outs=shopItems.filter(z=>z.kind==='outfit'&&!z.archived&&(z.petType===mgTrialType||z.petType===undefined));
  const heads=shopItems.filter(z=>z.kind==='head'&&!z.archived&&(z.petType===mgTrialType||z.petType===undefined));
  const bgs=shopItems.filter(z=>z.kind==='background'&&!z.archived);
  const bubs=shopItems.filter(z=>z.kind==='bubble'&&!z.archived);
  mgTrial.outfit=pick(outs)?.id||'';mgTrial.head=Math.random()<0.75?(pick(heads)?.id||''):'';mgTrial.background=pick(bgs)?.id||'';mgTrial.bubble=pick(bubs)?.id||'';mgTrialNote='';mgCropOpen='';
  refreshMgTrialStage();renderMgTrialChips();renderMgCropDetail();syncMgCardStates();return;
 }
 if(a==='bubbleText'){mgBubbleTextIdx=(mgBubbleTextIdx+1)%MG_BUBBLE_SAMPLES.length;refreshMgTrialStage();return}
 if(a==='closeCrop'){mgCropOpen='';renderMgCropDetail();syncMgCardStates();return}
 if(a==='kind'){mgKind=mg.dataset.k;renderMgTrialGrid();syncMgCardStates();return}
 if(a==='userScope'){mgUserFilter=mg.dataset.scope;syncMgUserFilterBtns();renderMgUsersDynamic();return}
 if(a==='reloadUsers'){loadManagerUsers(true);return}
 if(a==='copyFpid'){copyPlainText(mg.dataset.id,'专属 ID 已复制：'+mg.dataset.id);return}
 if(a==='openUser'){openManagerUserDetail(mg.dataset.uid);return}
 if(a==='reloadTeam'){loadManagerTeam(true);return}
 if(a==='teamLookup'){mgTeamLookup();return}
 if(a==='teamGrant'){mgGrantUid(mg.dataset.uid,mg);return}
 if(a==='teamRevoke'){mgRevokeUid(mg.dataset.uid,mg);return}
 if(a==='teamToggle'){mgToggleUid(mg.dataset.uid,mg);return}
 if(a==='useItem'){managerUseCardItem(mg.dataset.id);return}
 if(a==='applyTrialToPet'){managerApplyTrialToPet();return}
 if(a==='fbFilter'){mgFbFilter=mg.dataset.f;syncMgFbFilterBtns();renderMgFbDynamic();return}
 if(a==='fbKind'){mgFbKind=mg.dataset.k;syncMgFbFilterBtns();renderMgFbDynamic();return}
 if(a==='reloadFeedback'){loadManagerFeedback(true);return}
 if(a==='readAll'){mgMarkRead({all:true});return}
 if(a==='toggleRead'){mgMarkRead({id:mg.dataset.id,read:mg.dataset.read==='0'});return}
 if(a==='sendReply'){mgSendFbReply(mg.dataset.id,'send');return}
 if(a==='clearReply'){mgSendFbReply(mg.dataset.id,'clear');return}
 if(a==='fbQuickReply'){const idx=Number(mg.dataset.idx)||0,q=MG_QUICK_REPLIES[idx]||MG_QUICK_REPLIES[0],ta=$('mgReply_'+mg.dataset.id);if(ta){ta.value=q;mgReplyDrafts[mg.dataset.id]=q;ta.focus()}return}
 if(a==='adoptPoem'){mgAdoptPoem(mg.dataset.id,true);return}
 if(a==='rejectPoem'){mgAdoptPoem(mg.dataset.id,false);return}
 if(a==='publishNotice'){openNoticePublishDialog({});return}
 if(a==='adoptNotice'){const f=(mgFbCache||[]).find(x=>x.id===mg.dataset.id);openNoticePublishDialog({feedbackId:mg.dataset.id,title:f&&f.title?'采纳更新 · '+String(f.title).slice(0,40):'',content:f?('根据伙伴的'+((FB_KIND_META[f.kind]||{}).label||'建议')+'《'+String(f.title||'').slice(0,40)+'》，我们完成了以下改进：\n1. '):''});return}
});
document.addEventListener('input',e=>{
 const id=e.target.id;
 if(id==='fbTitle'||id==='fbContent'||id==='fbRef'||id==='fbPoemAuthor'){const m=$('fbMsg');if(m&&m.classList.contains('err')){m.className='fb-msg';m.textContent=''}}
 if(id==='fbTitle')fbDraft.title=e.target.value;
 else if(id==='fbContent'){fbDraft.content=e.target.value;if($('fbCharCount'))$('fbCharCount').textContent=e.target.value.length+' / 2000'}
 else if(id==='fbRef')fbDraft.ref=e.target.value;
 else if(id==='fbPoemAuthor')fbDraft.poemAuthor=e.target.value;
 else if(e.target.dataset&&e.target.dataset.mgReply){mgReplyDrafts[e.target.dataset.mgReply]=e.target.value;return}
 else if(id==='mgQ'){mgQ=e.target.value;renderMgTrialGrid()}
 else if(id==='mgUserQ'){mgUserQ=e.target.value;renderMgUsersDynamic()}
});
document.addEventListener('change',e=>{
 const id=e.target.id;
 if(id==='mgTrialPetSel')mgSetTrialSpecies(Number(e.target.value));
 else if(id==='mgEquipPetSel'){mgEquipPetId=e.target.value;syncMgCardStates()}
 else if(id==='mgArchToggle'){mgArchived=!!e.target.checked;renderMgTrialGrid();syncMgCardStates()}
 else if(id==='mgUserSortSel'){mgUserSort=e.target.value;renderMgUsersDynamic()}
 else if(id==='fbPoemKind'){fbDraft.poemKind=e.target.value==='classic'?'classic':'modern'}
});
document.addEventListener('submit',e=>{
 if(e.target.id==='fbForm'){e.preventDefault();submitFeedbackForm()}
});

let dWriteSeq=0,dAppliedSeq=0,accountEpoch=0;
function resetAccountScope(){
 accountEpoch++;dWriteSeq++;dAppliedSeq=dWriteSeq;journalReqSeq++;profileReqSeq++;visitLoadSeq++;
 mgResetState();
 localAiStatus=null;localAiTried=false;localAiStatusLoading=false;if(localAiDlg&&localAiDlg.open)localAiDlg.close();
 secInfo=null;secInfoTried=false;isDemoAccount=false;closeAllPwDialogs(true);
 journalDraft='';journalDirty=false;journalHydrated=false;journalTags=[];journalMood='充实';journalEditDay='';journalTodayDone=false;journalMeta=null;journalPosts=[];journalOffset=0;journalFilter='all';journalTag='';journalDayFilter='';
 profileUid='';profileData=null;profileBack='journal';
 visitId=null;lastVisitGarden=[];visitProfileCache={};visitKindsCache={};
 Object.keys(profileInfoCache).forEach(k=>{delete profileInfoCache[k]});
 fbKind='idea';fbDraft={title:'',content:'',ref:'',poemAuthor:'',poemKind:'modern'};fbSubmitting=false;fbMineCache=null;fbMineLoading=false;fbReplyUnread=0;clearTimeout(fbReplyReadTimer);fbReplyReadTimer=null;
 ciCache=null;ciPromise=null;ciFetchedAt=0;ciMonth='';ciPreviewDate='';ciLibQ='';ciLibFilter='all';
 planTplPreview='';popCache.rows=null;popCache.at=0;popCache.lastTry=0;popCache.loading=false;popDlgState={view:'rank',type:0};
 mgReplyDrafts={};mgReplyBusy={};mgFbStats=null;mgAddPoemDraft={title:'',author:'',kind:'modern',dynasty:'',lines:''};mgAddPoemMsg=null;mgAddPoemBusy=false;
 dailyHub=null;dailyHubFetchedAt=0;dailyHubPromise=null;rebindTried=new Set();rebindInflight=null;wxQuery='';peTags=[];peBusy=false;
 if(typeof syncFbReplyDot==='function')syncFbReplyDot();
 resetWeatherForAccount();
 document.querySelectorAll('dialog[open]').forEach(el=>{try{el.close()}catch{}});
}
let lookSyncStamp=0,lookSyncPulling=false,lookSyncLastAt=0;
function broadcastLookChangeApp(){
 try{
  const t=String(Date.now());
  localStorage.setItem('fpPetLookUpdated',t);
  lookSyncStamp=Number(t)||lookSyncStamp;
  if(d&&typeof d.stageBgMode==='string')localStorage.setItem('fpStageBgMode_'+(user||''),d.stageBgMode==='daily'?'daily':'shop');
 }catch{}
 try{if(typeof window.__fpBuddyPushSync==='function')window.__fpBuddyPushSync()}catch{}
}
async function act(action,value,extra={}){
 const seq=++dWriteSeq;
 if(isAdmin()&&(action==='buy'||action==='equip'))return managerActBuyEquip(action,value,extra);
 const itemArg=extra&&typeof extra.item==='string'?extra.item:'';
 const eqKind=extra&&typeof extra.kind==='string'?extra.kind:(itemArg?(shopItems.find(t=>t.id===itemArg)?.kind||''):'');
 const it=itemArg?shopItems.find(t=>t.id===itemArg):null;
 const wearKind=['outfit','background','head','accessory'].includes(eqKind);
 if((action==='buy'||action==='equip')&&(it?['outfit','background','head','accessory'].includes(it.kind):(action==='equip'&&wearKind))){
  const kindVal=it?it.kind:eqKind;
  const r=await hubApi('hub/shop/buy-equip',{action,item:it?it.id:itemArg,kind:kindVal,value:value||''});
  if(r&&r.data){
   if(seq>=dAppliedSeq){d=r.data;sanitizeClientData();dAppliedSeq=seq;}
   else if(d&&r.data.stageBgMode)d.stageBgMode=r.data.stageBgMode;
   if(r.serverNow)serverOffset=r.serverNow-Date.now();
   applyBubbleSkin();header();broadcastLookChangeApp();toast(r.message||'操作成功');return r;
  }
  throw Error('操作未完成，请稍后重试');
 }
 const x=await api('action',{action,value,...extra});
 if(seq>=dAppliedSeq){d=x.data;sanitizeClientData();dAppliedSeq=seq;}
 if(x.serverNow)serverOffset=x.serverNow-Date.now();
 applyBubbleSkin();header();
 if(action==='buy'||action==='equip')broadcastLookChangeApp();
 toast(x.message);return x;
}
async function run(fn){if(busy)return;busy=true;try{await fn()}catch(e){toast(e.message)}finally{busy=false}}
function safeRun(name,fn){try{return fn()}catch(e){window.__safeRunErrors=(window.__safeRunErrors||0)+1;console.error('step:'+name,e);return undefined}}
function validRecords(){return (d&&Array.isArray(d.records)?d.records:[]).filter(r=>r&&typeof r==='object')}
function safePets(){return (d&&Array.isArray(d.pets)?d.pets:[]).filter(p=>p&&typeof p==='object')}
function safeGoal(){const g=Number(d&&d.goal);return Number.isFinite(g)&&g>0?g:60}
function planItemsOf(p){return p&&Array.isArray(p.items)?p.items.filter(it=>it&&typeof it==='object'):[]}
function planMarksOf(k){const m=d&&d.planChecks&&typeof d.planChecks==='object'?d.planChecks[k]:null;return Array.isArray(m)?m:[]}
function sanitizeClientData(){
 if(!d||typeof d!=='object')return;
 d.records=(Array.isArray(d.records)?d.records:[]).filter(r=>r&&typeof r==='object');
 d.pets=(Array.isArray(d.pets)?d.pets:[]).filter(p=>p&&typeof p==='object');
 if(!Array.isArray(d.plans))d.plans=[];
 d.plans=d.plans.filter(p=>p&&typeof p==='object').map(p=>{if(!Array.isArray(p.items))p.items=[];else p.items=planItemsOf(p);return p});
 for(const k of ['planChecks','checkins','seedBag','barn']){if(!d[k]||typeof d[k]!=='object'||Array.isArray(d[k]))d[k]={}}
 if(!Array.isArray(d.garden))d.garden=[];
 if(!d.uiBgPages||typeof d.uiBgPages!=='object'||Array.isArray(d.uiBgPages))d.uiBgPages={};
 for(const k of Object.keys(d.uiBgPages))if(typeof d.uiBgPages[k]!=='string')delete d.uiBgPages[k];
 if(typeof d.uiBgGlobal!=='string')delete d.uiBgGlobal;
}
function updateDateLabel(){
 try{
  const el=$('dateLabel');if(!el)return;
  const t=new Date().toLocaleDateString('zh-CN',{year:'numeric',month:'long',day:'numeric',weekday:'long'});
  if(el.textContent!==t)el.textContent=t;
 }catch(e){console.error('updateDateLabel',e)}
}
function renderErrorCardHtml(){
 return `<section class="panel render-recover-card"><div class="rr-ico">!</div><h3>这一页刚才加载出了点小状况</h3><p>你的学习数据已保存在服务器上，其它功能不受影响。点击下方按钮重新加载页面内容。</p><div class="rr-btns"><button type="button" class="primary" data-action="renderRetry">重新加载本页</button><button type="button" class="outline" data-page="focus">回到学习主页</button></div></section>`;
}
function renderErrorState(){try{const c=$('content');if(c)c.innerHTML=renderErrorCardHtml()}catch(e){console.error('renderErrorState',e)}}
function focusFallbackHtml(){return `<div class="dashboard6">${renderErrorCardHtml()}</div>`}

async function loadMe(){const x=await api('me');if(x.role==='admin'){isManagerFlag=false;isSuperManagerFlag=false;await api('logout',{});$('app').hidden=true;$('auth').hidden=false;$('authError').textContent='管理端与用户端已分开，请在这里登录普通用户账号。';return}if(user!==x.id)resetAccountScope();setRegister(false);user=x.id;isManagerFlag=!!x.isManager;isSuperManagerFlag=!!x.isSuperManager;if(x.superManagerId){managerSuperId=x.superManagerId;ADMIN_ACCOUNT_ID=x.superManagerId}userFpid=x.fpid||'';userWx=!!x.wx;userName=x.name;isDemoAccount=!!x.isDemo;secInfo={hasSq:!!x.hasSecQuestion,question:x.secQuestion||'',hasRc:!!x.hasRecoveryCode};secInfoTried=true;if(Array.isArray(x.secQuestions)&&x.secQuestions.length)SEC_QUESTION_LIST=x.secQuestions;shopPreview='';shopOwned=false;trial={};shopPet='';shopCategory='服装';mgResetState();d=x.data;sanitizeClientData();serverOffset=x.serverNow-Date.now();safeRun('hydrateHub',()=>hydrateDailyHub());safeRun('dayBg',()=>applyDailyPageBg());
 refreshManagerSummary();rebindTried=new Set();$('auth').hidden=true;$('app').hidden=false;$('password').value='';$('confirmPass').value='';syncPwEyeState($('password'),false);syncPwEyeState($('confirmPass'),false);$('greeting').textContent=`你好，${x.name}！`;$('avatar').textContent=(x.name&&x.name[0])||'萌';updateDateLabel();{const sp=new URLSearchParams(location.search),qp=sp.get('page');if(qp==='profile'&&sp.get('uid')){profileUid=sp.get('uid');page='profile'}else page=['tasks','journal','farm','shop','room','dex','stats'].includes(qp)?qp:'focus'}choice=d.active?.choice||safePets()[0]?.id||'new:0';safeRun('loadMe:mgrSummary',()=>refreshManagerSummary());safeRun('loadMe:initWeather',()=>initWeatherForUser());try{render()}catch(e){window.__renderCatchErrors=(window.__renderCatchErrors||0)+1;console.error('loadMe render',e);renderErrorState()}safeRun('loadMe:tick',()=>tick());safeRun('loadMe:dailyHub',()=>loadDailyHub());safeRun('loadMe:intro',()=>scheduleIntroAutoShow())}
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,9), dateKey=(t=Date.now())=>{const a=new Date(t);return `${a.getFullYear()}-${a.getMonth()+1}-${a.getDate()}`}, duration=s=>`${Math.floor(s/60)} 分 ${Math.floor(s%60)} 秒`, total=()=>validRecords().reduce((a,r)=>a+(Number(r.seconds)||0),0), today=()=>validRecords().filter(r=>dateKey(r.end)===dateKey()).reduce((a,r)=>a+(Number(r.seconds)||0),0), unlocked=i=>!species[i].legacy&&total()>=species[i].min*60&&validRecords().length>=species[i].n;
const stage=s=>thresholds.reduce((a,v,i)=>s>=v?i:a,0),  clock=s=>{s=Math.max(0,Math.floor(s));return [Math.floor(s/3600),Math.floor(s/60)%60,s%60].map(x=>String(x).padStart(2,'0')).slice(s>=3600?0:1).join(':')};
function toast(t){$('toast').textContent=t;$('toast').classList.add('show');clearTimeout(toastId);toastId=setTimeout(()=>$('toast').classList.remove('show'),2400)}
const approved=[0,1,2,3,4,5,6,12], angles=['正面','左侧','背面','右侧'];
const RARITY_ORDER={'常见':0,'稀有':1,'珍贵':2,'超稀有':3,'典藏':4};
function dexSortedIndices(){return approved.slice().sort((a,b)=>(RARITY_ORDER[species[a].rarity]??9)-(RARITY_ORDER[species[b].rarity]??9))}
const level=p=>1+Math.floor(Math.sqrt(Math.max(0,p?.xp||0)/60));
const plainTypes=approved;
const outfitNames={0:'星月针织衫',1:'焦糖绅士马甲',2:'青海浪人袍',3:'森林魔法斗篷',4:'蓝色连帽衫',5:'金秋针织背心',6:'花语针织套装',12:'牧场背带裤'};
function art(i=0,sec=0,room=false,pet=null){if(!approved.includes(i))return `<div class="legacy-art"><b>${esc(species[i]?.name||'旧版宠物')}</b><small>旧版宠物 · 成长记录保留</small></div>`;const bg=resolveStageBg(pet,i),valid=k=>shopItems.some(z=>z.id===k&&!z.archived&&(z.petType===undefined||z.petType===i));return `<div class="turn-view model3d theme-${esc(bg)}" data-pet3d="${i}" data-outfit="${esc(valid(pet?.outfit)?pet.outfit:'')}" data-head="${esc(valid(pet?.head)?pet.head:'')}" tabindex="0" aria-label="${esc(species[i].name)} 像素观赏"><div class="model-stage"><canvas class="model-canvas" aria-label="可拖动旋转的像素伙伴"></canvas><span class="model-status">伙伴正在赶来…</span></div><span class="turn-note">拖动旋转 · 轻点互动</span></div>`}
function garmentArt(z){return `<div class="product-model" data-pet3d="${z.petType}" data-product="${esc(z.id)}"><canvas aria-label="${esc(z.name)} 商品像素模型"></canvas><span class="model-status">加载商品…</span></div>`}
$('authArt').innerHTML=art(5,7200,true);document.querySelectorAll('[data-icon]').forEach(el=>{const img=el.tagName==='IMG'?el:Object.assign(document.createElement('img'),{className:'px nav-px',alt:''});img.src=FocusPet3D.icon(el.dataset.icon);if(el!==img)el.prepend(img)});
const passHintEl=document.createElement('p');passHintEl.className='tiny muted pass-hint';($('password').closest('.pw-wrap')||$('password')).insertAdjacentElement('afterend',passHintEl);
function updatePassHint(){const p=$('password').value,ok=p.length>=6&&/[A-Za-z]/.test(p)&&/[0-9]/.test(p);if(register){$('password').placeholder='至少 6 位，需含字母和数字';$('password').autocomplete='new-password';passHintEl.textContent=ok?'✓ 密码强度达标（含字母与数字）':'密码规则：6–128 位，必须同时包含字母和数字';passHintEl.classList.toggle('ok',ok)}else{$('password').placeholder='输入你的登录密码';$('password').autocomplete='current-password';passHintEl.textContent='';passHintEl.classList.remove('ok')}}
$('password').addEventListener('input',updatePassHint);
function authMode(){register=!register;$('authTitle').textContent=register?'创建你的账号':'欢迎回来';$('authSub').textContent=register?'名字全站唯一，每位伙伴还有专属随机 ID。':'你的小伙伴正在等你。';$('authSubmit').textContent=register?'注册并进入':'登录';$('confirmWrap').hidden=!register;$('confirmPass').required=register;$('forgotPwRow').hidden=register;syncPwEyeState($('password'),false);syncPwEyeState($('confirmPass'),false);$('switchText').textContent=register?'已有账号？':'还没有账号？';$('switchAuth').textContent=register?'返回登录':'立即注册';$('authError').textContent='';updatePassHint()}
updatePassHint();
function setRegister(v){if(register!==v)authMode()}
$('switchAuth').onclick=authMode;
$('loginForm').onsubmit=async e=>{e.preventDefault();$('authError').textContent='';try{const p=$('password').value;if(register&&(!p||p.length<6||!/[A-Za-z]/.test(p)||!/[0-9]/.test(p)))throw Error('密码需至少 6 位，且必须同时包含字母和数字');if(register&&p!==$('confirmPass').value)throw Error('两次密码不一致');const body={name:$('username').value.trim(),password:p,remember:$('remember').checked};if(register)body.password2=$('confirmPass').value;await api(register?'register':'login',body);await loadMe()}catch(e){$('authError').textContent=e.message}};
$('demo').onclick=()=>run(async()=>{await api('demo',{});await loadMe()});
let localBundleOn=false,localAiStatus=null,localAiTried=false,localAiStatusLoading=false;
api('config').then(c=>{localBundleOn=!!c.localBundle;hubNativePreferred=!!c.hubNative;if(c.superManagerId)managerSuperId=c.superManagerId;if(localBundleOn&&page==='settings')render()}).catch(()=>{});
$('logout').onclick=()=>run(async()=>{try{await api('logout',{})}catch{}resetAccountScope();setRegister(false);user=null;isManagerFlag=false;isSuperManagerFlag=false;managerTeamCache=null;mgTeamCandidates=null;d=null;dailyHub=null;fbReplyUnread=0;applyDailyPageBg();applyBubbleDensity();if(typeof syncFbReplyDot==='function')syncFbReplyDot();$('app').hidden=true;$('auth').hidden=false;$('password').value='';$('confirmPass').value='';syncPwEyeState($('password'),false);syncPwEyeState($('confirmPass'),false)});
function elapsed(a=d.active){return a?Math.max(0,Math.floor(a.elapsed+(a.started?(Date.now()+serverOffset-a.started)/1000:0))):0}
function selected(){const c=String(d.active?.choice||choice||'new:0'),pets=safePets();const pet=pets.find(p=>p.id===c);if(pet)return pet;const idx=Number(c.split(':')[1])||0;const sp=species[idx]||species[0]||{name:'学习伙伴'};return{type:idx,seconds:0,name:sp.name}}
function header(){
 if(!d)return;
 safeRun('header:base',()=>{
  document.body.dataset.page=page;
  const co=$('coins');if(co)co.textContent=d.coins??0;
  const en=$('energy');if(en)en.textContent=d.energy??0;
  const fo=$('food');if(fo)fo.textContent=d.food??0;
  const pc=$('petCount');if(pc)pc.textContent=safePets().length;
  document.querySelectorAll('#nav [data-page]').forEach(b=>b.classList.toggle('active',b.dataset.page===page));
 });
 safeRun('header:avatar',()=>{
  const avEl=$('avatar'),avKey=String(d.avatar||'')+'|'+(userName||'');
  if(avEl&&avEl.dataset.avKey!==avKey){
   avEl.dataset.avKey=avKey;
   const hasImg=isCustomAv(d.avatar),isPet=typeof d.avatar==='string'&&d.avatar.startsWith('pet:');
   avEl.classList.toggle('has-img',hasImg||isPet);
   avEl.innerHTML=(hasImg||isPet)?`<img class="${hasImg?'custom':''}" src="${hasImg?esc(d.avatar):avatarImgSrc(d.avatar)}" alt="">`:esc((userName||'萌')[0]);
  }
  if(avEl)avEl.title='查看资料 · 更换头像 / 进入我的主页';
  const tw=$('topWardrobeAva');
  if(tw){const mc=myFarmMbti(),mg=myFarmMbtiGender(),lk='mbti:'+mc+':'+mg;if(tw.dataset.lk!==lk){tw.dataset.lk=lk;tw.innerHTML=mbtiFarmerSvgHtml(mc,26,37,mg)}}
 });
 safeRun('header:bubble',()=>applyBubbleSkin());
 safeRun('header:dayBg',()=>applyDailyPageBg());
 safeRun('header:fbDot',()=>{if(typeof syncFbReplyDot==='function')syncFbReplyDot()});
 safeRun('header:managerUi',()=>syncManagerUi());
 safeRun('header:wxPill',()=>renderWxPill());
 safeRun('header:wxFloat',()=>renderWxFloat());
 safeRun('header:studioLinks',()=>syncStudioLinks());
}
const resourceInfo={
 energy:{name:'能量',icon:'bolt',unit:'点',target:'focus',targetName:'去学习赚能量',get:'每累计完成 2 分钟有效学习，获得 1 点能量（每小时约 30 点）。',use:'在宠物养护中选择「注入能量」，每 1 点能量增加 3 XP，帮助宠物升级。'},
 food:{name:'食物',icon:'heart',unit:'份',target:'focus',targetName:'去学习赚食物',get:'每累计完成 10 分钟有效学习，获得 1 份食物（每小时约 6 份）。',use:'在宠物养护中选择「喂食」，每份食物增加 15 XP、恢复饱食度并提升亲密度。'},
 coins:{name:'金币',icon:'coin',unit:'枚',target:'shop',targetName:'去商店逛逛',get:'每完成 1 分钟有效学习获得 1 枚金币；在农场出售已收获的农产品也能获得金币。',use:'在萌宠百货商店购买服装、饰品、背景和农作物种子。金币只能通过学习和经营农场获得，无充值。'}
};
let checkQueue=Promise.resolve();
function queueCheck(fn){checkQueue=checkQueue.then(fn).catch(e=>toast(e.message));return checkQueue}
$('modal').addEventListener('click',e=>{if(e.target===$('modal')){const r=$('modal').getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)$('modal').close()}});
function resourceMeta(kind){
 const map={
  coins:{
   theme:'gold',eyebrow:'COINS · 小镇金币',badge:'通用货币',rateTop:'每 1 分钟 +1 枚',
   sub:'专注学习的每一分每一秒，都会变成口袋里的闪亮金币。',
   getHtml:'每完成 <b>1 分钟</b>有效学习得 <b>1 枚金币</b>；每日签到立领 <b>20 枚</b>、当晚 24:00 前默写全对再得 <b>30 枚</b>；农场收获后在仓库出售农产品也能稳定赚币。',
   useHtml:'用于<b>开垦农场土地、花金币加速作物</b>，以及在萌宠商店购买<b>服装、饰品、背景、种子和气泡</b>。',
   chips:[['clock','#fff2d6','专注产出','1分钟 = 1金币'],['star','#ffeef4','签到奖励','20 + 30 金币'],['pumpkin','#e8f7ec','农场经营','收菜卖钱'],['heart','#efeaff','纯肝无氪','无充值获取']],
   tip:'小秘诀：挂上 25 分钟倒计时，再顺手完成每日签到和默写，一天轻松攒下不少金币！',
   extraGo:'farm',extraLabel:'去农场卖菜'
  },
  energy:{
   theme:'sky',eyebrow:'ENERGY · 活力能量',badge:'成长能量',rateTop:'每 2 分钟 +1 点',
   sub:'给小伙伴注入满满元气，帮助它快快升级长大。',
   getHtml:'每累计完成 <b>2 分钟</b>有效学习获得 <b>1 点能量</b>（每小时约 <b>30 点</b>），专注结算后自动装进行囊。',
   useHtml:'在伙伴养护中选择「<b>注入能量</b>」，每 <b>1 点能量</b>增加 <b>3 XP</b> 经验值；也支持「<b>注入 10 能量</b>」一键批量补充。',
   chips:[['clock','#e8f2ff','专注产出','2分钟 = 1点'],['bolt','#fff2d6','每小时产出','约 30 点'],['star','#ffeef4','注入经验','1点 = 3 XP'],['heart','#efeaff','批量注入','一键 10 点']],
   tip:'小秘诀：能量直接加经验，想冲高等级的伙伴，专注后记得给它多注入能量！',
   extraGo:'room',extraLabel:'去家园注入能量'
  },
  food:{
   theme:'peach',eyebrow:'FOOD · 美味食物',badge:'美味口粮',rateTop:'每 10 分钟 +1 份',
   sub:'认真学习的你，也别忘了给陪伴你的小伙伴准备美味口粮。',
   getHtml:'每累计完成 <b>10 分钟</b>有效学习获得 <b>1 份食物</b>（每小时约 <b>6 份</b>），专注结束结算后自动装入行囊。',
   useHtml:'在伙伴养护中选择「<b>喂食</b>」，每 <b>1 份食物</b>增加 <b>15 XP</b>、恢复<b>饱食度</b>并提升<b>亲密度</b>；也可「喂食 10 份」。',
   chips:[['clock','#fff2d6','专注产出','10分钟 = 1份'],['star','#e8f2ff','每小时产出','约 6 份'],['heart','#ffeef4','喂食收益','1份 = 15 XP'],['paw','#efeaff','状态恢复','饱食+亲密']],
   tip:'小秘诀：食物既能加经验，又能恢复饱食度、提升亲密度，搭配摸摸一起互动更亲近！',
   extraGo:'room',extraLabel:'去家园喂饱它'
  }
 };
 return map[kind]||map.coins;
}
function showResource(kind){
 const r=resourceInfo[kind];if(!r)return;
 const m=resourceMeta(kind),dlg=$('modal');
 dlg.classList.remove('care-dialog','checkin-dialog','farmer-wardrobe-dialog','bubble-studio-dialog');
 dlg.classList.add('resource-dialog');
 delete dlg.dataset.resource;delete dlg.dataset.petId;
 const bal=d[kind]??0;
 $('modalContent').innerHTML=`<div class="rh-wrap rh-${m.theme}">
  <div class="rh-hero">
   <div class="rh-hero-l"><div class="rh-eyebrow">${m.eyebrow}</div><h2>${r.name}手册<span class="rh-badge">${m.badge}</span></h2><p>${m.sub}</p></div>
   <button type="button" class="rh-close" data-action="close" aria-label="关闭资源手册">×</button>
   <div class="rh-hero-art">${FocusPet3D.iconImg(r.icon,'px')}</div>
  </div>
  <div class="rh-body">
   <div class="rh-balance">
    <span class="rh-emblem">${FocusPet3D.iconImg(r.icon,'px')}</span>
    <div class="rh-bal-info"><small>当前行囊拥有 · ${r.name}</small><div class="rh-num"><strong>${bal}</strong><b>${r.unit}</b></div></div>
    <div class="rh-rate-pill"><small>专注获取速度</small><b>${m.rateTop}</b></div>
   </div>
   <div class="rh-rules">
    <section class="rh-rule rh-earn"><div class="rh-rule-h"><span class="rh-step">01</span><div><small>HOW TO EARN · 获得方式</small><h3>怎样收集${r.name}？</h3></div></div><p>${m.getHtml}</p></section>
    <section class="rh-rule rh-use"><div class="rh-rule-h"><span class="rh-step">02</span><div><small>HOW TO USE · 成长用途</small><h3>${r.name}能做什么？</h3></div></div><p>${m.useHtml}</p></section>
   </div>
   <div class="rh-chips">${m.chips.map(([ic,bg,t,v])=>`<div class="rh-chip"><span style="background:${bg}">${FocusPet3D.iconImg(ic,'px')}</span><div><small>${t}</small><b>${v}</b></div></div>`).join('')}</div>
   <div class="rh-tip"><span class="rh-tip-ico">${FocusPet3D.iconImg('star','px')}</span><p>${m.tip}</p></div>
  </div>
  <div class="rh-foot">
   <span class="rh-foot-note">每一份收获，都记录在小伙伴的成长旅程里。</span>
   <div class="rh-foot-btns"><button type="button" class="rh-btn-ghost" data-action="resourceGo" data-value="${m.extraGo}">${m.extraLabel} →</button><button type="button" class="rh-btn-main" data-action="resourceGo" data-value="${r.target}">${r.targetName} →</button></div>
  </div>
 </div>`;
 if(!dlg.open)dlg.showModal();
}
$('modal').addEventListener('close',()=>{const m=$('modal');if(!m.open)m.classList.remove('resource-dialog')});
async function copyText(t){
 try{await navigator.clipboard.writeText(t)}catch{const ta=document.createElement('textarea');ta.value=t;document.body.appendChild(ta);ta.select();try{document.execCommand('copy')}catch{}ta.remove()}
 toast('已复制专属 ID：'+t);
}
function wxStatusHtml(r){
 if(r.active)return `<span class="wx-badge focus">● 专注中 · ${esc(r.subject)}</span>`;
 if(r.online)return `<span class="wx-badge online">● 在线中</span>`;
 const mins=Math.max(1,Math.floor((Date.now()-(r.lastSeen||0))/60000));
 return `<span class="wx-badge offline">${mins>=60?Math.floor(mins/60)+' 小时前':mins+' 分钟前'}活跃</span>`;
}
function socialAvatarHtml(r,cls=''){
 const pt=r&&Number.isInteger(r.petType)?r.petType:0,av=r&&r.avatar?r.avatar:'pet:'+pt,custom=isCustomAv(av);
 return `<span class="social-avatar has-img${custom?' custom':''} ${cls}"><img src="${avatarImgSrc(av,pt)}" alt=""></span>`;
}
const FR_SEARCH_SVG='<svg viewBox="0 0 16 16" width="15" height="15" shape-rendering="crispEdges" aria-hidden="true"><path fill="#6b6f8f" d="M5 1h5v1H5zm0 1H4v1H3v4h1v1h1v1h5V8h1V7h1V3h-1V2h-1V1zm0 2h4v3H5zM10 10h1v1h1v1h1v1h1v1h-2v-1h-1v-1h-1z"/></svg>';
function wxActionHtml(r){
 const rel=r.relation;
 return `<div class="actions fr-card-actions">${rel==='friend'?`<button type="button" class="fr-btn fr-btn-visit" data-action="visit" data-value="${r.id}">拜访家园 →</button>`:rel==='received'?`<button type="button" class="fr-btn fr-btn-accept" data-action="friendAccept" data-value="${r.id}">接受申请</button>`:rel==='none'?`<button type="button" class="fr-btn fr-btn-add" data-action="friendAdd" data-value="${r.id}">+ 加好友</button>`:''}${rel!=='none'?`<button type="button" class="fr-btn-ghost" data-action="friendRemove" data-value="${r.id}" title="${rel==='friend'?'解除好友关系':'取消好友申请'}">${rel==='friend'?'解除':'取消'}</button>`:''}</div>`;
}
async function loadWxSocial(){
 const el=$('wxSocialBody');if(!el||page!=='friends')return;
 try{
  const x=await api('wx-friends?q='+encodeURIComponent(wxQuery));if(page!=='friends'||!el.isConnected)return;
  if(x.myFpid){userFpid=x.myFpid;const b=$('myFpidText');if(b)b.textContent=x.myFpid}
  const meta=x.rows.length?`<div class="fr-list-meta"><span>共找到 <b>${x.rows.length}</b> 位伙伴</span><span class="fr-legend"><i class="lg focus"></i>专注中 <i class="lg online"></i>在线 <i class="lg off"></i>离线</span></div><div class="fr-wx-grid">`:'';
  el.innerHTML=x.rows.length?meta+x.rows.map(r=>{
   const stLabel=r.status==='focus'?'专注中':r.status==='online'?'在线中':'休息中';
   const relTag=r.relation==='friend'?'<span class="fr-rel-tag">已是好友</span>':r.relation==='sent'?'<span class="fr-rel-tag sent">申请已发</span>':r.relation==='received'?'<span class="fr-rel-tag req">待你通过</span>':'';
   return `<div class="fr-wx-card st-${esc(r.status)}">
    <div class="fr-wx-card-top"><span class="fr-st-badge ${esc(r.status)}"><i></i>${stLabel}</span></div>
    <div class="fr-card-main">
     <div class="fr-ava-wrap">${socialAvatarHtml(r)}</div>
     <div class="fr-info"><b class="fr-name">${esc(r.name)}${adminBadgeHtml(r.id)}</b><div class="fr-id-row"><span class="id-chip">ID ${esc(r.fpid)}</span>${relTag}</div>${socialTagsHtml(r,'t46-left')}</div>
    </div>
    <div class="fr-wx-statusline">${wxStatusHtml(r)}</div>
    <div class="fr-mini-stats"><span><b>${r.todayMin}</b> 分钟<small>今日专注</small></span><i></i><span><b>${r.pets}</b> 只<small>萌宠伙伴</small></span></div>
    ${wxActionHtml(r)}
   </div>`}).join('')+`</div>`:`<div class="fr-empty"><img src="${FocusPet3D.portrait(0)}" alt=""><b>${wxQuery?'没有找到匹配的伙伴':'这里还很安静，去发现伙伴吧'}</b><p>${wxQuery?'没有找到匹配「'+esc(wxQuery)+'」的伙伴或好友，试试昵称或 8 位专属 ID':'上方搜索昵称或专属 ID 即可添加伙伴，互相串门加油。'}</p></div>`;
 }catch(e){if(el.isConnected)el.textContent=e.message}
}
function showProfile(){
 const dlg=$('modal');dlg.classList.remove('care-dialog','resource-dialog');delete dlg.dataset.resource;delete dlg.dataset.petId;
 const av=d.avatar||(d.pets[0]?'pet:'+d.pets[0].type:'pet:0');
 const mins=Math.floor(total()/60),tMin=Math.floor(today()/60),goalPct=Math.min(100,Math.round(tMin/(d.goal||60)*100));
 const bioTxt=d.bio?String(d.bio):'认真学习，也别忘了照料自己的小小家园。';
 const petBtns=[0,1,2,3,4,5,6,12].map(t=>`<button type="button" class="pass-pet-pick ${!isCustomAv(av)&&av==='pet:'+t?'on':''}" data-action="avatarPreset" data-value="${t}" title="${esc(species[t].name)}" aria-label="换为${esc(species[t].name)}头像"><img src="${FocusPet3D.portrait(t)}" alt=""></button>`).join('');
 $('modalContent').innerHTML=`<div class="pass-wrap">
 <div class="dialog-hero pass-hero"><div><div class="eyebrow">MY TOWN PASS · 小镇居民证</div><h2>${esc(userName)}${adminBadgeHtml(user)}</h2><p>星屿伴读 · 专属学习居民身份卡</p></div><button class="dialog-close" data-action="close" aria-label="关闭">×</button></div>
 <div class="pass-body">
  <section class="pass-idcard">
   <span class="pass-stamp" aria-hidden="true">FOCUS<br>PET</span>
   <div class="pass-ava-col"><span class="avatar profile-avatar has-img"><img class="${isCustomAv(av)?'custom':''}" src="${avatarImgSrc(av)}" alt="我的头像"></span><button type="button" class="pass-ava-mini" data-action="avatarUploadBtn" title="上传本地图片更换头像">点击换头像</button></div>
   <div class="pass-idinfo"><small class="pass-kicker">XINGYU RESIDENT · 星屿认证居民</small><h3>${esc(userName)}${adminBadgeHtml(user)}</h3><p class="pass-bio" title="${esc(bioTxt)}">${esc(bioTxt)}</p><div class="pass-idline"><span class="pass-idnum">ID ${esc(userFpid)}</span><button type="button" class="pass-chip-btn" data-action="copyFpid">复制</button><button type="button" class="pass-chip-btn" data-action="profileEditOpen">编辑资料</button></div></div>
  </section>
  <div class="pass-stats"><div><b>${mins}<em>分钟</em></b><small>累计专注时长</small></div><div><b>${d.records.length}<em>次</em></b><small>完成专注次数</small></div><div><b>${d.pets.length}<em>只</em></b><small>我的学习伙伴</small></div></div>
  <section class="pass-avatar-box">
   <div class="pass-box-head"><div><b>头像设置</b><small>${isCustomAv(av)?'当前使用自定义图片头像':'当前使用像素伙伴头像'} · 社区帖子与评论自动同步</small></div><div class="pass-btn-row"><button type="button" class="primary" data-action="avatarUploadBtn">上传图片 ↥</button>${isCustomAv(av)?'<button type="button" class="pass-text-btn" data-action="avatarDefault" title="清除上传的图片，恢复伙伴头像">恢复默认</button>':''}</div></div>
   <div class="pass-pet-row">${petBtns}<span class="pass-row-tip">点选伙伴<br>直接换头像</span></div>
  </section>
  <div class="pass-links"><button type="button" class="pass-link-card" data-action="resourceGo" data-value="stats"><span class="pass-link-ico">${FocusPet3D.iconImg('chart','px')}</span><span class="pass-link-txt"><b>学习记录与趋势</b><small>学习足迹 · 近一周统计</small></span><i>→</i></button><button type="button" class="pass-link-card" data-action="resourceGo" data-value="settings"><span class="pass-link-ico">${FocusPet3D.iconImg('gear','px')}</span><span class="pass-link-txt"><b>家园设置与隐私</b><small>每日目标 · 隐私与备份</small></span><i>→</i></button></div>
  <div class="dialog-footer pass-footer"><div class="pass-today"><span>今日专注 <b>${tMin}</b> / ${d.goal} 分钟</span><div class="pass-bar"><i style="width:${goalPct}%"></i></div></div><button type="button" class="primary" data-action="goMyProfile">进入我的个人主页 →</button></div>
 </div></div>`;
 if(!dlg.open)dlg.showModal();
}
function options(){const owned=safePets().filter(p=>!p.archived),ownedTypes=new Set(owned.map(p=>p.type)),cs=String(choice);let cur=choice;if(cs.startsWith('new:')&&ownedTypes.has(Number(cs.split(':')[1])))cur=owned.find(p=>p.type===Number(cs.split(':')[1])).id;else if(!owned.some(p=>p.id===choice)&&!String(choice).startsWith('new:'))cur=owned[0]?.id||choice;if(cur!==choice)choice=cur;return owned.map(p=>`<option value="${esc(p.id)}" ${choice===p.id?'selected':''}>继续 · ${esc(p.name)}</option>`).join('')+species.map((p,i)=>unlocked(i)&&!ownedTypes.has(i)?`<option value="new:${i}" ${choice===`new:${i}`?'selected':''}>领养新伙伴 · ${p.name}</option>`:'').join('')}
function metric(icon,n,label){const map={"◷":"clock","✦":"star","♡":"heart"};return `<div class="metric"><span class="symbol">${FocusPet3D.iconImg(map[icon]||"star","px big")}</span><div><b>${n}</b><small>${label}</small></div></div>`}
function bars(){let a=[];for(let j=6;j>=0;j--){let t=new Date();t.setDate(t.getDate()-j);let n=validRecords().filter(r=>dateKey(r.end)===dateKey(t)).reduce((a,r)=>a+(Number(r.seconds)||0),0);a.push({n,label:j===0?'今天':`${t.getMonth()+1}/${t.getDate()}`})}const m=Math.max(60,...a.map(v=>v.n));return `<div class="bars">${a.map((v,i)=>`<div class="bar-day"><small>${Math.round(v.n/60)}m</small><div class="bar ${i===6?'today':''}" style="height:${Math.max(4,v.n/m*90)}px"></div><small>${v.label}</small></div>`).join('')}</div>`}
function legacyFocus(){const a=d.active,p=selected();return `<div class="metrics">${metric('◷',Math.floor(today()/60)+'m','今日学习')}${metric('✦',validRecords().length,'累计专注次数')}${metric('♡',safePets().length,'学习伙伴')}</div><div class="focus-layout"><div class="panel timer"><div class="panel-head"><h3>专注时光</h3><span class="tag" id="timerStatus">${a?'学习记录中':'准备开始'}</span></div><div class="tabs"><button data-action="mode" data-value="down" class="${(a?.mode||mode)==='down'?'selected':''}" ${a?'disabled':''}>倒计时</button><button data-action="mode" data-value="up" class="${(a?.mode||mode)==='up'?'selected':''}" ${a?'disabled':''}>自由计时</button></div><div class="clock-wrap"><svg viewBox="0 0 240 240"><circle cx="120" cy="120" r="110" fill="none" stroke="#edf0e7" stroke-width="9"/><circle id="ring" cx="120" cy="120" r="110" fill="none" stroke="#87ac8a" stroke-width="9" stroke-linecap="round" stroke-dasharray="691.15" stroke-dashoffset="691.15"/></svg><div class="clock-inner"><div class="clock" id="clock">${clock(a?elapsed():mode==='down'?minutes*60:0)}</div><small id="clockHint">每一秒，都在成长</small></div></div><div class="timer-form"><input id="minutes" type="number" min="1" max="720" value="${a?a.target/60:minutes}" aria-label="学习分钟" ${a||mode==='up'?'disabled':''}><input id="subject" style="width:130px" maxlength="40" value="${esc(a?.subject||subject)}" aria-label="学习科目" placeholder="学习科目" ${a?'disabled':''}></div><div class="actions">${a?`<button class="primary" data-action="pause">${a.started?'暂停':'继续学习'}</button><button class="outline" data-action="finish">结束并保存</button><button class="danger" data-action="cancel">放弃</button>`:'<button class="primary" data-action="start">开始专注</button>'}</div><p class="timer-tip">每分钟 1 金币，每 2 分钟 1 点能量、每 10 分钟 1 份食物。喂食或注入能量提升等级。</p></div><div class="panel companion"><div class="panel-head"><h3>学习伙伴</h3><span class="tag" id="petStage">${`Lv.${level(p)}`}</span></div><div class="scene" id="focusArt">${art(p.type,p.seconds,false,p)}<div class="pet-bubble">今天也一起加油！ ♡</div></div><h3>${esc(p.name)}</h3><p class="muted" id="growthText">今天也一起加油吧！</p><div class="progress-row"><span>成长进度</span><span id="growthLabel"></span></div><div class="progress"><i id="growthBar" style="width:0%"></i></div><select class="outline" id="petChoice" ${a?'disabled':''} aria-label="选择学习伙伴">${options()}</select></div></div><div class="bottom-grid"><div class="panel"><div class="panel-head"><h3>最近 7 天</h3><span class="tag">学习分钟</span></div>${bars()}</div><div class="panel"><h3>今日学习目标</h3><div class="goal-line"><span>已完成 ${Math.floor(today()/60)} / ${safeGoal()} 分钟</span><b>${Math.min(100,Math.floor(today()/60/safeGoal()*100))}%</b></div><div class="progress"><i style="width:${Math.min(100,today()/60/safeGoal()*100)}%"></i></div><p class="timer-tip">按自己的节奏学习，记得适时休息。</p><button class="link" data-page="settings">调整目标</button></div></div>`}
let ciCache=null,ciPromise=null,ciFetchedAt=0,ciMonth='',ciPreviewDate='';
function ciKey(y,m,d){return `${y}-${String(m).padStart(2,'0')}-${String(d).padStart(2,'0')}`}
function ciStreak(ck){const today=isoDayKey();let cur=new Date(today+'T12:00:00');if(!ck[isoDayKey(cur)])cur.setDate(cur.getDate()-1);let s=0;while(ck[isoDayKey(cur)]){s++;cur.setDate(cur.getDate()-1)}return s}
function fetchCheckin(force=false){
 if(!force&&ciCache&&ciCache.date===isoDayKey()&&Date.now()-ciFetchedAt<30000)return Promise.resolve(ciCache);
 if(ciPromise)return ciPromise;
 ciPromise=hubApiFresh('hub/daily/checkin-state').then(x=>{ciCache=x;ciFetchedAt=Date.now();return x}).catch(()=>api('checkin').then(x=>{ciCache=x;ciFetchedAt=Date.now();return x}).catch(()=>null)).finally(()=>{ciPromise=null});
 return ciPromise;
}
function ciPrefetch(){applyManagedTodayPoem(false);fetchCheckin(false).then(x=>{if(!x||!x.todayPoem)return;const t=$('ciTodayPoemTitle');if(t)t.textContent=`《${x.todayPoem.title}》`;const a=$('ciAuthorLine');if(a)a.textContent=[x.todayPoem.dynasty,x.todayPoem.author].filter(Boolean).join(' · ');const l=$('ciPoemLine');if(l&&x.todayPoem.lines&&x.todayPoem.lines[0])l.textContent=x.todayPoem.lines[0]})}
let ciMode='read',ciReciteFull=false,ciReciteOpen=new Set(),ciDictPeek=false,ciDictHint=false,ciDictErr='',ciDictDraft=null,ciPracticing=false;
const POEM_DICT_REWARD=30;
function poemDictRec(dateStr=isoDayKey()){
 const pd=d&&d.poemDict;
 return pd&&typeof pd==='object'&&pd[dateStr]&&typeof pd[dateStr]==='object'?pd[dateStr]:null;
}
function poemDictCoinsTotal(){
 const pd=d&&d.poemDict;if(!pd||typeof pd!=='object')return 0;
 return Object.values(pd).reduce((sum,x)=>sum+(x&&typeof x==='object'?(Number(x.coins)||0):0),0);
}
function normPoemLine(str){return String(str||'').replace(/[\s\p{P}\p{S}]/gu,'').toLowerCase()}
function firstHanOf(str){const m=String(str||'').replace(/\s/g,'').match(/[\p{L}\p{N}]/u);return m?m[0]:'？'}
function dictDraftKey(){return 'fpDictDraft_'+(user||'')+'_'+isoDayKey()}
function getDictDraft(poem){
 const today=isoDayKey();
 if(!ciDictDraft||ciDictDraft.date!==today||ciDictDraft.poemId!==poem.id){
  let saved=null;try{saved=JSON.parse(localStorage.getItem(dictDraftKey())||'null')}catch{}
  if(saved&&saved.poemId===poem.id&&Array.isArray(saved.answers)){
   const len=poem.lines.length;
   ciDictDraft={date:today,poemId:poem.id,idx:Math.max(0,Math.min(len-1,Number(saved.idx)||0)),answers:saved.answers.slice(0,len)};
  }else ciDictDraft={date:today,poemId:poem.id,idx:0,answers:[]};
 }
 return ciDictDraft;
}
function resetDictSession(mode){
 ciMode=mode;ciDictErr='';ciDictHint=false;ciDictPeek=false;
}
function refreshCiDialog(focusInput=false,shake=false){
 const dlg=$('modal');if(!dlg||!dlg.open||!dlg.classList.contains('checkin-dialog'))return;
 renderCheckinDialog();
 const doneList=$('modalContent')?.querySelector('.dq-done-list');
 if(doneList)doneList.scrollTop=doneList.scrollHeight;
 if(focusInput){
  const inp=$('poemDictInput');
  if(inp){inp.focus();if(shake){const c=inp.closest('.dq-card');if(c){c.classList.remove('shake');void c.offsetWidth;c.classList.add('shake')}}}
 }
}
async function submitDictLine(){
 if(busy||!ciCache||!ciCache.todayPoem)return;
 const poem=ciCache.todayPoem,dr=getDictDraft(poem),inp=$('poemDictInput');
 if(!inp)return;
 const val=inp.value.trim();
 if(!val){ciDictErr='请先写下您记住的诗句再提交';refreshCiDialog(true,true);return}
 const target=poem.lines[dr.idx]||'';
 if(normPoemLine(val)!==normPoemLine(target)){
  dr.answers[dr.idx]=val;
  const want=normPoemLine(target).length,got=normPoemLine(val).length;
  ciDictErr=got<want?`这句应有 ${want} 个字，您写了 ${got} 个字，请再回想一下`:`这句应有 ${want} 个字，您写了 ${got} 个字，请检查后再试`;
  refreshCiDialog(true,true);return;
 }
 ciDictErr='';ciDictHint=false;ciDictPeek=false;
 dr.answers[dr.idx]=val;
 if(dr.idx<poem.lines.length-1){
  dr.idx++;
  try{localStorage.setItem(dictDraftKey(),JSON.stringify({poemId:dr.poemId,idx:dr.idx,answers:dr.answers}))}catch{}
  refreshCiDialog(true);
  return;
 }
 const allLines=poem.lines.map((_,i)=>i===dr.idx?val:String(dr.answers[i]??''));
 await run(async()=>{
  const dr0=await hubApiFresh('hub/daily/dictation',{lines:allLines});
  if(dr0&&dr0.data){d=dr0.data;if(dr0.serverNow)serverOffset=dr0.serverNow-Date.now();toast(dr0.message||'默写全对')}
  else{await act('poemDictation',null,{lines:allLines})}
  ciDictDraft=null;ciPracticing=false;ciDictHint=false;ciDictPeek=false;ciDictErr='';
  try{localStorage.removeItem(dictDraftKey())}catch{}
  ciCache=null;ciPreviewDate='';header();
  if(page==='focus')render();
  if($('modal')?.open&&$('modal').classList.contains('checkin-dialog')){await fetchCheckin(true);renderCheckinDialog()}
 });
}
function checkinCard(){
 const ck=(d.checkins&&typeof d.checkins==='object')?d.checkins:{},today=isoDayKey(),done=!!ck[today],streak=ciStreak(ck),total=Object.keys(ck).length;
 const poem=ciCache&&ciCache.date===today&&ciCache.todayPoem?ciCache.todayPoem:null;
 const poemTxt=poem?`《${esc(poem.title)}》`:(done?'今日小诗已入诗囊':'今日诗签 · 待开启');
 const authorTxt=poem?esc([poem.dynasty,poem.author].filter(Boolean).join(' · ')):(done?'点开诗签温习今日小诗':'每天一首小诗 · 打卡领金币');
 const previewLine=poem&&poem.lines&&poem.lines[0]?esc(poem.lines[0]):(done?'点开诗签，查看今日诗句与作者':'签到后解锁今日专属小诗');
 const dictRec=poemDictRec(today),dictCoins=poemDictCoinsTotal();
 const steps=`<div class="ci-steps"><div class="ci-step ${done?'done':'now'}"><i>${done?'✓':'1'}</i><span>领诗</span></div><em class="${done?'on':''}"></em><div class="ci-step ${dictRec?'done':done?'now':''}"><i>${dictRec?'✓':'2'}</i><span>背诵</span></div><em class="${dictRec?'on':''}"></em><div class="ci-step ${dictRec?'done':done?'now':''}"><i>${dictRec?'✓':'3'}</i><span>默写</span></div></div>`;
 const dictLine=`${steps}<div class="ci-dict-strip ${dictRec?'ok':done?'wait':'tip'}">${dictRec?'✓ 今日默写已通过，30 金币已入账':done?'今晚 24:00 前默写全对，再赚 +'+POEM_DICT_REWARD+' 金币':'今晚 24:00 前完成默写，再得 +'+POEM_DICT_REWARD+' 金币'}</div>`;
 const btns=done?(dictRec?`<button type="button" class="ci-main-btn ci-btn-soft" data-action="checkinDialog"><span>诗签与日历</span><b>→</b></button>`:`<button type="button" class="ci-main-btn ci-cta-primary" data-action="poemQuizOpen"><span>背诵小诗 · 默写赚币</span><b>→</b></button><button type="button" class="ci-sub-btn ci-btn-ghost" data-action="checkinDialog">查看诗签与日历</button>`):`<button type="button" class="ci-main-btn ci-cta-primary" data-action="checkinDialog"><span>每日签到 · 领 20 币</span><b>→</b></button>`;
 return `<section class="panel ci-card ${done?'done':'ready'}"><span class="ci-corner-star" aria-hidden="true">✦</span><div class="ci-banner"><span>DAILY POEM · 每日一诗</span><em class="ci-pill ${done?'ok':'hot'}">${done?'今日已签':'签到 +20 金币'}</em></div><div class="ci-title-row"><span class="ci-seal">诗</span><div><h3>每日签到</h3><p>领诗后背诵，今晚默写再赚币</p></div></div><div class="ci-stats"><div class="c1"><b>${streak}</b><small>连续天数</small></div><div class="c2"><b>${total}</b><small>累计签到</small></div><div class="c3"><b>${dictCoins}</b><small>默写金币</small></div></div><div class="ci-poem-slip"><span class="ci-slip-tag">诗签</span><div class="ci-slip-body"><b id="ciTodayPoemTitle">${poemTxt}</b><small id="ciAuthorLine">${authorTxt}</small><i id="ciPoemLine">${previewLine}</i></div></div>${dictLine}<div class="ci-btn-group">${btns}</div></section>`;
}
function ciCalendarHtml(){
 const x=ciCache,today=isoDayKey(),curM=ciMonth||today.slice(0,7),[y,m]=curM.split('-').map(Number),doneSet=new Set((x.history||[]).map(h=>h.date));
 Object.keys((d.checkins&&typeof d.checkins==='object')?d.checkins:{}).forEach(k=>doneSet.add(k));
 const first=(new Date(y,m-1,1).getDay()+6)%7,count=new Date(y,m,0).getDate(),prevM=new Date(y,m-1,1).getDate(),curMonth=today.slice(0,7);
 let cells=['一','二','三','四','五','六','日'].map(t=>`<span class="ci-wd">${t}</span>`).join('');
 for(let i=0;i<first;i++)cells+=`<span class="ci-day blank"></span>`;
 for(let dnum=1;dnum<=count;dnum++){
  const ds=ciKey(y,m,dnum),isDone=doneSet.has(ds),isToday=ds===today;
  cells+=`<button type="button" class="ci-day${isDone?' done':''}${isToday?' today':''}${ciPreviewDate===ds?' sel':''}" ${isDone?`data-action="checkinDay" data-value="${ds}"`:'disabled'} title="${isDone?'点击查看当日小诗':isToday?'今日待签到':ds}">${dnum}${isDone?'<i>✓</i>':''}</button>`;
 }
 const prevLabel=(()=>{const dt=new Date(y,m-2,1);return dt.getMonth()+1+'月'})(),nextLabel=(()=>{const dt=new Date(y,m,1);return dt.getMonth()+1+'月'})();
 return `<div class="ci-cal"><div class="ci-cal-head"><button type="button" class="ci-nav" data-action="checkinMonth" data-value="-1" aria-label="上个月">‹ ${prevLabel}</button><b>${y} 年 ${m} 月</b><button type="button" class="ci-nav" data-action="checkinMonth" data-value="1" ${curM>=curMonth?'disabled':''} aria-label="下个月">${nextLabel} ›</button></div><div class="ci-cal-grid">${cells}</div></div>`;
}
function ciReciteCardHtml(poem){
 const kindLabel=poem.kind==='classic'?'经典古诗':'现代诗',authorLine=(poem.dynasty?`${poem.dynasty} · `:'')+poem.author;
 const rows=poem.lines.map((line,idx)=>{
  const open=ciReciteFull||ciReciteOpen.has(idx),plain=normPoemLine(line);
  return `<button type="button" class="rc-line ${open?'open':''}" data-action="recitePeekLine" data-value="${idx}" title="${open?'点击重新遮住':'点击偷看这一句'}"><i>${idx+1}</i>${open?`<span class="rc-full">${esc(line)}</span>`:`<span class="rc-hint"><b>${esc(firstHanOf(line))}</b>${'<em>·</em>'.repeat(Math.max(2,Math.min(18,plain.length-1)))}</span>`}</button>`;
 }).join('');
 return `<div class="ci-ticket ci-recite-card"><div class="ci-ticket-inner"><div class="ci-ticket-top"><span class="ci-kind ${poem.kind==='classic'?'classic':'modern'}">背诵模式</span><span class="ci-date-tag">点击诗句可偷看</span></div><div class="ci-poem-head"><h3>《${esc(poem.title)}》</h3><p class="ci-author">—— ${esc(authorLine)} · ${kindLabel}</p></div><div class="ci-recite-bar"><button type="button" class="outline" data-action="reciteToggleAll">${ciReciteFull?'全部遮住':'显示全文对照'}</button><small>看着首字把整句背出来</small></div><div class="ci-lines ci-recite-lines ${poem.lines.length>12?'long':''}">${rows}</div><div class="ci-ticket-foot"><span class="ci-done-note">背熟后就进入默写挑战，赢取今晚金币</span><button type="button" class="primary" data-action="ciMode" data-value="dict">我背熟了 · 开始默写 →</button></div></div></div>`;
}
function ciDictCardHtml(poem){
 const rec=poemDictRec();
 if(rec&&!ciPracticing){
  return `<div class="ci-ticket ci-dict-pass"><div class="ci-ticket-inner"><div class="dq-pass-badge">✓</div><h3>今日默写已通过！</h3><p class="dq-pass-sub">《${esc(poem.title)}》全部写对，<b>+${rec.coins||POEM_DICT_REWARD} 金币</b>已入账</p><p class="dq-pass-meta">${poem.lines.length} 句全部默对 · 完成于 ${new Date(rec.doneAt||Date.now()).toTimeString().slice(0,5)}</p><div class="dq-pass-actions"><button type="button" class="outline" data-action="dictPractice">再默写练习一遍</button><button type="button" class="outline" data-action="ciMode" data-value="read">回看今日诗签</button></div><small class="ci-hint">每天可领 1 次默写金币，明天签到后会有新的小诗</small></div></div>`;
 }
 const dr=getDictDraft(poem),totalN=poem.lines.length,curIdx=Math.min(dr.idx,totalN-1),line=poem.lines[curIdx],want=normPoemLine(line).length;
 const doneRows=poem.lines.slice(0,curIdx).map((l,i)=>`<div class="dq-done-item"><b>✓</b><span>${esc(l)}</span></div>`).join('');
 return `<div class="ci-ticket ci-dict-card"><div class="ci-ticket-inner"><div class="ci-ticket-top"><span class="ci-kind modern">默写挑战 · 《${esc(poem.title)}》</span><span class="ci-date-tag dq-reward-tag">全对 +${rec?0:POEM_DICT_REWARD} 金币</span></div><div class="dq-progress-head"><b>第 ${curIdx+1} / ${totalN} 句</b><span>今晚 24:00 前完成有效 · 忽略标点空格</span></div><div class="dq-bar"><i style="width:${Math.round(curIdx/totalN*100)}%"></i></div>${doneRows?`<div class="dq-done-list">${doneRows}</div>`:''}<form id="poemDictForm" class="dq-card" autocomplete="off"><label for="poemDictInput">默写第 ${curIdx+1} 句（共 ${want} 字）</label>${ciDictPeek?`<p class="dq-peek-line">原句参考：${esc(line)}</p>`:''}<input id="poemDictInput" type="text" maxlength="80" autocomplete="off" placeholder="凭记忆写出这一句诗句…" value="${esc(dr.answers[curIdx]||'')}" aria-label="默写第 ${curIdx+1} 句">${ciDictErr?`<p class="dq-err">${esc(ciDictErr)}</p>`:''}<div class="dq-main-btns"><button type="submit" class="primary">${curIdx===totalN-1?'提交整首 · 领金币':'确认这句 · Enter'}</button></div></form><div class="dq-helper-btns">${curIdx>0?'<button type="button" class="outline" data-action="dictPrevLine">← 上一句</button>':''}<button type="button" class="outline" data-action="dictHintLine">${ciDictHint?`首字：${esc(firstHanOf(line))}`:'给我首字提示'}</button><button type="button" class="outline" data-action="dictPeekLine">${ciDictPeek?'收起原句':'看一眼原句'}</button></div><small class="ci-hint">${ciPracticing?'练习模式：今日奖励已领过，这次默写不会再发金币':'每句写对自动跳下一句，中途关掉今晚接着写也可以'}</small></div></div>`;
}
function ciPoemCardHtml(){
 if(ciMode==='lib')return ciLibraryHtml();
 const x=ciCache,today=isoDayKey(),checked=!!(x&&x.checked),previewDate=ciPreviewDate||today,isToday=previewDate===today;
 let poem=null,stampDate=today;
 if(isToday){if(checked)poem=x.todayPoem}
 else{const h=(x.history||[]).find(z=>z.date===previewDate);if(h&&h.poem){poem=h.poem;stampDate=previewDate}}
 const backBtn=!isToday?`<button type="button" class="outline ci-back-btn" data-action="checkinTodayPoem">返回今日小诗</button>`:'';
 if(!poem){
  if(isToday&&!checked){
   return `<div class="ci-ticket ci-sealed"><div class="ci-ticket-inner"><span class="ci-kind">DAILY POEM · 今日诗签</span><div class="ci-seal-icon">✦</div><h3>今日小诗待开启</h3><p class="ci-sealed-desc">签到领 <b>20 金币</b> 和今日小诗，随后背诵、今晚前默写成功还能再赚 <b>+${POEM_DICT_REWARD} 金币</b>。</p><div class="ci-tags"><span>汪国真</span><span>舒婷</span><span>海子</span><span>食指</span><span>经典古诗</span></div><button type="button" class="primary ci-sign-btn" data-action="checkin">立即签到 · 领金币与小诗</button><small class="ci-hint">每日签到 1 次 · 精选 100 首不重复</small></div></div>`;
  }
  return `<div class="ci-ticket"><div class="ci-ticket-inner"><p class="muted">未找到该日诗签，可点击「返回今日小诗」查看。</p>${backBtn}</div></div>`;
 }
 if(isToday&&checked&&ciMode==='recite')return ciReciteCardHtml(poem);
 if(isToday&&checked&&ciMode==='dict')return ciDictCardHtml(poem);
 const kindLabel=poem.kind==='classic'?'经典古诗':'现代诗',authorLine=(poem.dynasty?`${poem.dynasty} · `:'')+poem.author;
 const footExtra=isToday&&checked?`<div class="ci-foot-actions"><button type="button" class="primary" data-action="ciMode" data-value="recite">${poemDictRec()?'去背诵复习':'背诵 → 默写赚金币'}</button></div>`:'';
 return `<div class="ci-ticket ${isToday?'':'history'}"><div class="ci-ticket-inner"><div class="ci-ticket-top"><span class="ci-kind ${poem.kind==='classic'?'classic':'modern'}">${kindLabel}</span>${poem.source==='adopted'?'<em class="ci-poem-src-adopted">诗友共创</em>':poem.source==='manager'?'<em class="ci-poem-src-manager">管理者增补</em>':''}<span class="ci-date-tag">${isToday?'今日诗签':esc(stampDate)}</span></div><div class="ci-poem-head"><h3>《${esc(poem.title)}》</h3><p class="ci-author">—— ${esc(authorLine)}</p></div><div class="ci-lines ${poem.lines.length>12?'long':''}">${poem.lines.map(l=>`<p>${esc(l)}</p>`).join('')}</div><div class="ci-stamp" aria-label="已签到"><b>已签到</b><small>${esc(stampDate.slice(5).replace('-','.'))}</small></div><div class="ci-ticket-foot">${backBtn||`<span class="ci-done-note">✓ 今日已领 20 金币${poemDictRec()?' · 默写奖励也已到账':''}</span>`}${footExtra}</div></div></div>`;
}
function renderCheckinDialog(){
 if(!ciCache)return;
 const x=ciCache,streak=x.streak||0,total=x.total||0,checked=!!x.checked;
 const tabs=`<div class="ci-mode-tabs">${[['read','诗签原文'],['recite','背诵'],['dict','默写挑战'],['lib','诗库']].map(([m,l])=>`<button type="button" class="${ciMode===m?'active':''}" data-action="ciMode" data-value="${m}">${l}</button>`).join('')}</div>`;
 const tip=ciMode==='lib'
  ?'<p class="ci-right-tip ok">全站共享诗库：收录经典古诗、现代诗、管理者增补与诗友共创作品，点击任意篇目可展开诗句</p>'
  :(!checked?'<p class="ci-right-tip">今天还未签到 · 点击「立即签到」领取 20 金币与今日小诗</p>':poemDictRec()?'<p class="ci-right-tip ok">今日签到与默写挑战均已完成 ✓ 明日签到可领取新的小诗</p>':`<p class="ci-right-tip ok">今日已领小诗 · 今晚 24:00 前默写成功再得 +${POEM_DICT_REWARD} 金币</p>`);
 $('modalContent').innerHTML=`<div class="dialog-hero resource-hero"><div><div class="eyebrow">DAILY POEM &amp; CHECK-IN / 每日一诗</div><h2>每日签到 · 诗签与诗库</h2><p>签到领 20 金币与一首小诗，背诵后今晚 24:00 前默写全对再赚 ${POEM_DICT_REWARD} 金币；诗库可浏览全站共享小诗。</p></div><button type="button" class="dialog-close" data-action="close" aria-label="关闭">×</button></div><div class="ci-dialog-body"><section class="ci-left"><div class="ci-summary"><div class="ci-sum-box gold"><b>${streak}</b><small>连续签到（天）</small></div><div class="ci-sum-box mint"><b>${total}</b><small>累计签到（天）</small></div><div class="ci-sum-box blue"><b>${poemDictCoinsTotal()}</b><small>默写赚币</small></div></div>${ciCalendarHtml()}<div class="ci-bag"><div class="ci-bag-head"><h4>✦ 诗囊回顾（${(x.history||[]).length} 首）</h4><small>点击已打卡日期或下方记录重温小诗</small></div><div class="ci-bag-list">${(x.history||[]).filter(h=>h&&h.poem).map(h=>`<button type="button" class="ci-bag-item ${ciPreviewDate===h.date?'sel':''}" data-action="checkinHistory" data-value="${h.date}"><span class="ci-bag-date">${h.date.slice(5)}</span><b>《${esc(h.poem.title)}》</b><small>${esc(h.poem.author)}</small></button>`).join('')||'<p class="ci-empty">尚未领取小诗，今日签到即可开启第一首</p>'}</div></div></section><section class="ci-right">${tabs}${ciPoemCardHtml()}${tip}</section></div>`;
 const form=$('poemDictForm');
 if(form)form.onsubmit=e=>{e.preventDefault();submitDictLine()};
 if(ciMode==='dict'&&!$('poemDictInput')?.value){const inp=$('poemDictInput');if(inp&&ciDictErr)inp.focus()}
 if(ciMode==='lib')loadCiLibPoems(false);
}
async function showCheckinDialog(initialMode=''){
 if(initialMode){ciMode=initialMode;ciDictErr=''}
 const dlg=$('modal');dlg.classList.remove('care-dialog','resource-dialog');dlg.classList.add('checkin-dialog');delete dlg.dataset.resource;delete dlg.dataset.petId;
 if(!dlg.open)dlg.showModal();
 await applyManagedTodayPoem(false);
 const x=await fetchCheckin(true);
 if(!x){toast('签到信息加载失败，请稍后重试');if(!dlg.open)return;dlg.close();return}
 if(!ciMonth)ciMonth=(x.date||isoDayKey()).slice(0,7);
 if($('modal')!==dlg||!dlg.open)return;
 renderCheckinDialog();
 if(!dlg.dataset.ciCloseBound){dlg.dataset.ciCloseBound='1';dlg.addEventListener('close',()=>{dlg.classList.remove('checkin-dialog');ciMonth='';ciPreviewDate='';ciMode='read';ciDictDraft=null;ciPracticing=false;ciDictErr='';ciDictHint=false;ciDictPeek=false;ciReciteOpen=new Set();ciReciteFull=false})}
}
function shiftCiMonth(delta){
 const base=ciMonth||isoDayKey().slice(0,7),[y,m]=base.split('-').map(Number),dt=new Date(y,m-1+delta,1);
 ciMonth=`${dt.getFullYear()}-${String(dt.getMonth()+1).padStart(2,'0')}`;ciPreviewDate='';
}
function focus(){try{const h=focusInner();return typeof h==='string'&&h.includes('dashboard6')?h:focusFallbackHtml()}catch(e){window.__renderCatchErrors=(window.__renderCatchErrors||0)+1;console.error('focus render error',e);return focusFallbackHtml()}}
function focusInner(){
 const a=d.active,p=selected(),tmp=document.createElement('template');tmp.innerHTML=legacyFocus();
 const timer=tmp.content.querySelector('.timer').outerHTML;
 const collection=`<section class="panel collection6"><div class="panel-head"><h3>我的宠物图鉴 <small>${species.filter((_,i)=>unlocked(i)).length}/${approved.length}</small></h3><button class="link" data-page="dex">查看全部 →</button></div><div class="mini-dex">${[0,1,2,3,4,5,6,12].map(i=>`<button data-preview="${i}" class="mini-pet ${p.type===i?'chosen':''}"><img loading="lazy" src="${FocusPet3D.portrait(i)}" alt=""><b>${esc(species[i].name)}</b><small>${unlocked(i)?'已解锁':'未解锁'}</small></button>`).join('')}</div></section>`;
 let own=safePets().find(x=>x.id===p.id);
 let gp=Math.min(100,Math.floor(today()/60/safeGoal()*100));
 let inter=own?`<button class="outline" data-action="feed" data-value="${esc(own.id)}">喂食 (1份)</button><button class="outline" data-action="train" data-value="${esc(own.id)}">注入能量</button><button class="outline" data-action="play" data-value="${esc(own.id)}">玩耍</button><button class="outline" data-action="touch" data-value="${esc(own.id)}">摸摸</button><button class="outline" data-action="pet" data-value="${esc(own.id)}">更多</button>`:`<button class="outline" data-page="room">我的宠物小屋 ↗</button><small class="muted">首次学习后解锁互动</small>`;
 return `${dailySkyBannerHtml()}<div class="dashboard6"><div class="dash-left"><section class="panel profile6"><span class="avatar profile-icon${(isCustomAv(d.avatar)||String(d.avatar||'').startsWith('pet:'))?' has-img':''}">${(isCustomAv(d.avatar)||String(d.avatar||'').startsWith('pet:'))?`<img class="${isCustomAv(d.avatar)?'custom':''}" src="${avatarImgSrc(d.avatar)}" alt="">`:esc((userName||'萌')[0])}</span><div><b class="p6-name">${esc($('greeting').textContent.replace('你好，','').replace('！',''))}${adminBadgeHtml(user)}</b><small>每一分钟都是成长</small></div></section>${focusGoalCardHtml(gp)}${checkinCard()}${collection}</div><div class="dash-center"><section class="panel companion hero6"><div class="hero-top"><div><small class="eyebrow">YOUR STUDY COMPANION</small><h3>我的学习伙伴</h3></div><span class="tag" id="petStage">${`Lv.${level(p)}`}</span></div><div class="hero-scene"><div class="scene" id="focusArt">${art(p.type,p.seconds,false,p)}</div><div class="hero-message"><button type="button" class="bubble-wardrobe-btn" data-action="bubbleStudio" title="打开气泡衣橱换皮肤">${FocusPet3D.iconImg('bubble','px')} 换气泡</button>${a?`<button class="primary hero-start" data-action="pause">${a.started?'暂停学习':'继续学习'}</button>`:`<button class="primary hero-start" data-action="start">▶ 开始学习</button>`}</div></div><div class="growth6"><div class="growth-title"><div><h3>${esc(p.name)}</h3><small class="muted" id="growthText">一起成长</small></div><div class="gt-right"><span id="growthLabel"></span>${own?`<button type="button" class="rename-inline-btn" data-action="rename" data-value="${esc(own.id)}" title="修改昵称（仅自己可见）">改名</button>`:''}</div></div><div class="progress"><i id="growthBar" style="width:0%"></i></div><select id="petChoice" ${a?'disabled':''} aria-label="选择学习伙伴">${options()}</select><div class="interaction6">${inter}</div></div></section>${timer}</div><div class="dash-right"><section class="panel mini-rank-panel"><div class="panel-head"><h3>学习排行</h3><button class="link" data-page="rank">更多 →</button></div><div id="dashboardRank" aria-live="polite">正在读取…</div></section><section class="panel visit6 journal-entry6 visit-journal"><div class="home-icon">${FocusPet3D.iconImg('task')}</div><div><h3>每日心得</h3><p class="muted" id="focusJournalBrief">写下今天的学习心得</p></div><button class="soft" data-page="journal" aria-label="进入每日心得社区">→</button></section><section class="panel visit6 visit-friends"><div class="home-icon">${FocusPet3D.iconImg('friends')}</div><div><h3>拜访好友家园</h3><p class="muted">去看看朋友的小伙伴吧</p></div><button class="soft" data-page="friends">→</button></section><section class="panel week-bars-panel"><div class="panel-head"><h3>近期学习进度</h3><button class="link" data-page="stats">详情 →</button></div><span class="wb-tag">最近 7 天 · 专注分钟</span>${bars()}</section>${todayDataCardHtml()}</div></div>`;
}
function todayDataCardHtml(){
 const a=d.active,todayMin=Math.floor(today()/60),goalMin=Math.max(1,Math.round(Number(d.goal)||60)),gp=Math.min(100,Math.floor(todayMin/goalMin*100)),done=todayMin>=goalMin,remain=Math.max(0,goalMin-todayMin);
 const plan=activePlan(),marks=planMarksOf(isoDayKey()),pTotal=plan?plan.items.length:0,pDone=plan?plan.items.filter(t=>t&&marks.includes(t.id)).length:0;
 const cntToday=validRecords().filter(r=>dateKey(r.end)===dateKey()).length,totalMin=Math.floor(total()/60),totH=Math.floor(totalMin/60),totM=totalMin%60;
 let weekSec=0;for(let j=0;j<7;j++){const t=new Date();t.setDate(t.getDate()-j);const k=dateKey(t);for(const r of validRecords())if(dateKey(r.end)===k)weekSec+=(Number(r.seconds)||0)}
 const wH=Math.floor(weekSec/3600),wM=Math.floor(weekSec%3600/60),now=new Date(),dateStr=`${now.getMonth()+1}月${now.getDate()}日 · 周${'日一二三四五六'[now.getDay()]}`;
 const stateHtml=done?'<span class="data6-state ok">已达标 ✓</span>':a?'<span class="data6-state live">专注中</span>':'<span class="data6-state">进行中</span>';
 const tip=done?`太棒啦！已完成今日 ${goalMin} 分钟专注目标`:remain<=30?`再专注 ${remain} 分钟，就达成今日目标啦！`:`距离今日 ${goalMin} 分钟目标还差 ${remain} 分钟`;
 return `<section class="panel data6"><div class="data6-head"><span class="d6-ico">${FocusPet3D.iconImg('chart')}</span><div><h3>今日学习数据</h3><small>${dateStr} · 实时记录</small></div>${stateHtml}</div><div class="data6-hero${done?' done':''}"><div class="d6-hero-top"><span>今日专注目标进度</span><b>${gp}%</b></div><div class="d6-big-num">${todayMin}<small>分钟</small></div><div class="d6-hero-bar"><i style="width:${gp}%"></i></div><p>${tip}</p></div><div class="data6-grid"><div class="d6-tile t-gold"><div class="d6-t-lab">${FocusPet3D.iconImg('clock')}今日专注</div><b>${todayMin}<em> 分钟</em></b></div><div class="d6-tile t-blue"><div class="d6-t-lab">${FocusPet3D.iconImg('task')}今日计划</div><b>${pDone}<em> / ${pTotal||0} 项</em></b></div><div class="d6-tile t-pink"><div class="d6-t-lab">${FocusPet3D.iconImg('heart')}专注次数</div><b>${cntToday}<em> 次</em></b></div><div class="d6-tile t-green"><div class="d6-t-lab">${FocusPet3D.iconImg('sprout')}累计专注</div><b>${totH}<em> 小时 </em>${totM}<em> 分</em></b></div></div><div class="data6-week"><div class="d6-w-row"><span>${FocusPet3D.iconImg('sunflower')}近 7 天累计专注</span><b>${wH>0?`${wH} 小时 `:''}${wM} 分钟</b></div><button type="button" class="data6-more" data-page="stats">查看详细统计报表 →</button></div></section>`;
}
async function dashJournalBrief(){const el=$('focusJournalBrief');if(!el)return;try{const x=await api('journal?brief=1');if(el.isConnected)el.textContent=x.todayDone?`今日已写 · 广场 ${x.todayCount} 篇`:`写今日心得 · 已有 ${x.todayCount} 篇`}catch{if(el.isConnected)el.textContent='写下今天的学习心得'}}
async function dashRank(){const el=$('dashboardRank');if(!el)return;try{const x=await api('rank?period=week');if(!el.isConnected)return;el.innerHTML=x.rows.slice(0,5).map((r,i)=>`<div class="mini-rank"><span class="mr-no mr-${i+1}">${i+1}</span>${socialAvatarHtml(r,'mr-av')}<b>${esc(r.name)}${adminBadgeHtml(r.id)}${r.id===user?'<em class="mr-me">我</em>':''}</b><small>${Math.floor(r.seconds/60)} 分钟</small></div>`).join('')||'<p class="muted">暂无学习记录</p>'}catch{if(el.isConnected)el.textContent='暂时无法读取排行榜'}}
function petCard(p){return `<article class="panel pet-card owned-card"><div class="scene">${art(p.type,p.seconds,true,p)}</div><div class="pet-card-head"><h3>${esc(p.name)}</h3><button class="pet-open link" data-action="pet" data-value="${esc(p.id)}" aria-label="打开${esc(p.name)}养护">打开养护 ↗</button></div><p>${`Lv.${level(p)}`} · ${duration(p.seconds)}</p><div class="progress-row"><span>亲密度</span><span>${p.mood}/100</span></div><div class="progress"><i style="width:${p.mood}%"></i></div><div class="care-mini">饱食 ${p.hunger??80} · 清洁 ${p.cleanliness??90} · 活力 ${p.rest??85}</div><div class="actions"><button class="soft" data-action="continue" data-value="${esc(p.id)}">继续学习</button><button class="outline" data-action="pet" data-value="${esc(p.id)}">进入养护 →</button></div></article>`}
let roomHeroPetId='';
function roomHeroBgSvg(){
 return `<svg class="rhh-bg" viewBox="0 0 700 280" preserveAspectRatio="xMidYMid slice" shape-rendering="crispEdges" aria-hidden="true"><defs><linearGradient id="rhhSkyG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe6ff"/><stop offset="1" stop-color="#eefaff"/></linearGradient></defs><rect width="700" height="280" fill="url(#rhhSkyG)"/>
 <g fill="#ffd86b"><rect x="594" y="26" width="32" height="32"/><rect x="598" y="22" width="24" height="40"/><rect x="590" y="30" width="40" height="24"/></g><rect x="600" y="32" width="20" height="20" fill="#fff0a8"/><g fill="#ffe89a"><rect x="606" y="12" width="8" height="6"/><rect x="606" y="66" width="8" height="6"/><rect x="580" y="38" width="6" height="8"/><rect x="634" y="38" width="6" height="8"/></g>
 <g fill="#ffffff"><path d="M56 44h72v10H56zM68 34h48v12H68zM82 28h24v8H82zM350 30h64v10h-64zM360 22h42v10h-42zM470 68h56v8h-56zM480 60h34v10h-34zM250 66h48v8h-48zM260 58h28v10h-28z"/></g><g fill="#d9eefb"><rect x="56" y="52" width="72" height="4"/><rect x="350" y="38" width="64" height="4"/><rect x="470" y="74" width="56" height="3"/><rect x="250" y="72" width="48" height="3"/></g>
 <path d="M0 198H48V188H104V180H164V190H224V200H284V186H348V178H412V188H478V198H540V186H610V180H670V190H720V280H0z" fill="#bce59f"/>
 <path d="M0 232H72V222H152V230H236V220H320V228H410V218H492V228H576V220H660V228H720V280H0z" fill="#92d179"/>
 <path d="M0 242H90V236H180V244H280V236H390V244H490V236H600V244H700V280H0z" fill="#7ec165"/>
 <g transform="translate(538 138)"><rect x="20" y="40" width="64" height="52" fill="#fff6df"/><rect x="20" y="86" width="64" height="6" fill="#e8d7b4"/><path d="M10 42h84v-8h-8v-8h-8v-8h-8v-8h-44v8h-8v8h-8z" fill="#d95f49"/><path d="M18 34h68v-8h-52v8z" fill="#ef7d63"/><rect x="62" y="12" width="12" height="14" fill="#8c5a3b"/><rect x="44" y="62" width="18" height="30" fill="#8c5a3b"/><rect x="58" y="76" width="3" height="3" fill="#ffd86b"/><rect x="26" y="56" width="14" height="14" fill="#8ec9f5"/><rect x="26" y="56" width="14" height="2" fill="#ffffff"/><rect x="32" y="56" width="2" height="14" fill="#ffffff"/><rect x="66" y="56" width="12" height="12" fill="#8ec9f5"/><rect x="71" y="56" width="2" height="12" fill="#ffffff"/><rect x="40" y="2" width="2" height="16" fill="#6b4a32"/><path d="M42 2h14v8H42z" fill="#ff7fa8"/></g>
 <g transform="translate(654 154)"><rect x="14" y="46" width="10" height="32" fill="#8a5a36"/><rect x="4" y="16" width="30" height="32" fill="#56924f"/><rect x="0" y="26" width="38" height="20" fill="#56924f"/><rect x="8" y="6" width="22" height="16" fill="#6db562"/><rect x="6" y="22" width="12" height="8" fill="#85c66e"/></g>
 <g fill="#fffaf0" stroke="#d8c69a" stroke-width="0"><path d="M500 218h8v20h-8zM514 218h8v20h-8zM528 218h8v20h-8zM542 218h8v20h-8zM556 218h8v20h-8zM570 218h8v20h-8zM498 222h82v4h-82zM498 230h82v3h-82z" fill="#fffaf0"/></g>
 <g><rect x="62" y="248" width="6" height="10" fill="#4f9445"/><rect x="60" y="244" width="10" height="6" fill="#ff8fb3"/><rect x="164" y="256" width="6" height="10" fill="#4f9445"/><rect x="162" y="252" width="10" height="6" fill="#ffd45c"/><rect x="470" y="252" width="6" height="10" fill="#4f9445"/><rect x="468" y="248" width="10" height="6" fill="#ffffff"/><rect x="626" y="246" width="6" height="10" fill="#4f9445"/><rect x="624" y="242" width="10" height="6" fill="#ff8fb3"/></g></svg>`;
}
function roomHeroStageHtml(){
 const list=d.pets.filter(x=>!x.archived);
 if(!list.length)return `<div class="rhh-empty"><i>${FocusPet3D.iconImg('paw')}</i><b>小屋还很安静</b><p>完成一段专注学习，就能领养第一只像素伙伴。</p><button type="button" class="primary" data-page="dex">去伙伴图鉴看看</button></div>`;
 const cur=list.find(x=>x.id===roomHeroPetId)||list.find(x=>x.id===choice)||list[0];
 return `<div class="rhh-stage-head"><span class="rhh-live-dot"></span><span>正在陪伴</span><b>${esc(cur.name)}</b><span class="rhh-lv">Lv.${level(cur)}</span>${list.length>1?`<button type="button" class="outline rhh-next" data-action="roomHeroNext" title="换一只伙伴展示">换一只 ↻</button>`:''}</div>
 <div class="scene rhh-pet-scene">${art(cur.type,cur.seconds,true,cur)}</div>
 <div class="rhh-stage-foot"><button type="button" class="soft" data-action="continue" data-value="${esc(cur.id)}">带它去学习</button><button type="button" class="outline" data-action="pet" data-value="${esc(cur.id)}">打开养护 →</button></div>`;
}
function roomHeroHtml(){
 const owned=d.pets.filter(x=>!x.archived),totalSec=owned.reduce((s2,p)=>s2+(p.seconds||0),0),types=new Set(owned.map(p=>p.type)).size;
 const durTxt=totalSec>=3600?(totalSec/3600).toFixed(1).replace(/\.0$/,'')+' 小时':Math.round(totalSec/60)+' 分钟';
 return `<div class="panel room-banner room-home-hero"><div class="rhh-left">${roomHeroBgSvg()}<div class="rhh-copy"><span class="rhh-eyebrow">MY LITTLE HOME · 萌宠小屋</span><h2>我的萌宠小屋</h2><p class="rhh-sub">专注时光留下的每一份陪伴，都在这里慢慢发芽。</p><div class="rhh-stats"><div class="rhh-stat"><i>${FocusPet3D.iconImg('paw')}</i><b>${owned.length} 只</b><small>我的伙伴</small></div><div class="rhh-stat"><i>${FocusPet3D.iconImg('clock')}</i><b>${durTxt}</b><small>累计专注陪伴</small></div><div class="rhh-stat"><i>${FocusPet3D.iconImg('heart')}</i><b>${types}/8</b><small>图鉴品种解锁</small></div></div><div class="rhh-actions"><button type="button" class="primary" data-page="farm">去农场散步 →</button><button type="button" class="soft" data-page="shop">去商店换新装</button></div></div></div><div class="rhh-stage" id="roomHeroStage">${roomHeroStageHtml()}</div></div>`;
}
function room(){const rest=`<div class="section-title"><h3>我的宠物 · ${d.pets.length}</h3><p>点击任意已领养宠物，进入独立养护空间，或带它继续学习。</p></div><div class="cards">${d.pets.length?d.pets.map(petCard).join(''):'<div class="panel empty">小屋还空着，完成首次学习领养第一只宠物吧。</div>'}</div>${farmTeaser()}${visitLogPanelHtml(d.visits)}`;return roomHeroHtml()+rest}
function dexHeroBgSvg(){
 return `<svg class="dhx-bg" viewBox="0 0 1200 260" preserveAspectRatio="xMidYMid slice" shape-rendering="crispEdges" aria-hidden="true">
 <g fill="#ffffff" opacity=".85"><path d="M60 34h64v10H60zM72 24h40v12H72zM86 18h20v8H86z"/><path d="M380 30h76v10H380zM394 20h48v12H394zM408 14h24v8H408z"/><path d="M1010 30h84v10h-84zM1026 18h52v14h-52zM1042 12h20v8h-20z"/><path d="M880 206h70v9h-70zM894 197h44v10h-44z"/></g>
 <g fill="#ffd86b" opacity=".9"><path d="M300 22h6v6h-6zM303 19h0zM294 24h4v4h-4zM306 24h4v4h-4zM300 14h6v6h-6z"/><rect x="244" y="190" width="8" height="8"/><rect x="522" y="34" width="8" height="8"/><rect x="1146" y="176" width="8" height="8"/></g>
 <g fill="#ff9bb3" opacity=".85"><rect x="206" y="52" width="8" height="8"/><rect x="454" y="214" width="8" height="8"/><rect x="1094" y="66" width="8" height="8"/></g></svg>`;
}
function dexHeroBgSvg(){
 return `<svg class="dhx-bg" viewBox="0 0 1200 260" preserveAspectRatio="xMidYMid slice" shape-rendering="crispEdges" aria-hidden="true">
 <g fill="#ffffff" opacity=".85"><path d="M60 34h64v10H60zM72 24h40v12H72zM86 18h20v8H86z"/><path d="M380 30h76v10H380zM394 20h48v12H394zM408 14h24v8H408z"/><path d="M1010 30h84v10h-84zM1026 18h52v14h-52zM1042 12h20v8h-20z"/><path d="M880 206h70v9h-70zM894 197h44v10h-44z"/></g>
 <g fill="#ffd86b" opacity=".9"><path d="M300 22h6v6h-6zM303 19h0zM294 24h4v4h-4zM306 24h4v4h-4zM300 14h6v6h-6z"/><rect x="244" y="190" width="8" height="8"/><rect x="522" y="34" width="8" height="8"/><rect x="1146" y="176" width="8" height="8"/></g>
 <g fill="#ff9bb3" opacity=".85"><rect x="206" y="52" width="8" height="8"/><rect x="454" y="214" width="8" height="8"/><rect x="1094" y="66" width="8" height="8"/></g></svg>`;
}
function dexHeroBgSvg(){
 return `<svg class="dhx-bg" viewBox="0 0 1200 260" preserveAspectRatio="xMidYMid slice" shape-rendering="crispEdges" aria-hidden="true">
 <g fill="#ffffff" opacity=".85"><path d="M60 34h64v10H60zM72 24h40v12H72zM86 18h20v8H86z"/><path d="M380 30h76v10H380zM394 20h48v12H394zM408 14h24v8H408z"/><path d="M1010 30h84v10h-84zM1026 18h52v14h-52zM1042 12h20v8h-20z"/><path d="M880 206h70v9h-70zM894 197h44v10h-44z"/></g>
 <g fill="#ffd86b" opacity=".9"><path d="M300 22h6v6h-6zM303 19h0zM294 24h4v4h-4zM306 24h4v4h-4zM300 14h6v6h-6z"/><rect x="244" y="190" width="8" height="8"/><rect x="522" y="34" width="8" height="8"/><rect x="1146" y="176" width="8" height="8"/></g>
 <g fill="#ff9bb3" opacity=".85"><rect x="206" y="52" width="8" height="8"/><rect x="454" y="214" width="8" height="8"/><rect x="1094" y="66" width="8" height="8"/></g></svg>`;
}
const POP_THEMES={
 0:{name:'晴雪松林 · 云朵雪原',tag:'SNOWY PINE VALLEY',pc:'#ffffff',story:'雪球最喜欢松针上厚厚的初雪。安静的白雪能隔绝所有嘈杂，它会把爪子收在软软的雪堆里，陪你把最难的一页书慢慢啃完。'},
 1:{name:'柑橘果园 · 午后小院',tag:'CITRUS ORCHARD',pc:'#f59b5b',story:'大橘的傲娇只留给别人，果园里的每一颗甜橘子都想分你一半。树荫下微风刚好，它趴在木箱边打盹，提醒你劳逸结合效率更高。'},
 2:{name:'海风栈道 · 竹林渡口',tag:'SEASIDE BAMBOO PIER',pc:'#7cc0f2',story:'浪人小猫走过很多地方，最喜欢这片有竹影的海边木栈道。潮起潮落像专注的节奏，戴上斗笠坐下，心就能跟着海浪静下来。'},
 3:{name:'星夜魔法森林 · 秘法祭坛',tag:'ARCANE STARLIGHT GROVE',pc:'#8ee6ff',story:'当夜幕亮起蓝色的星芒，魔法小猫就会站在秘法祭坛中央。每一道微光都是专注凝聚的魔力，它相信再厚的魔法书也能一页页读懂。'},
 4:{name:'云端天台 · 晚风街区',tag:'SKYLINE ROOFTOP',pc:'#b8e3ff',story:'灰猫波波喜欢穿着舒服的卫衣待在天台，看远处城市亮起淡蓝色的窗灯。晚风很温柔，在这里定一个小目标，踏踏实实完成它。'},
 5:{name:'热血操场 · 冲刺跑道',tag:'VITALITY RUNNING TRACK',pc:'#f28b82',story:'不服输的小团子把操场当成第二个书房！红色跑道代表冲劲，跑完一圈再背十个知识点，坚持就是它会送给你的超能力。'},
 6:{name:'樱花溪谷 · 微风花园',tag:'SAKURA STREAM GARDEN',pc:'#f7a8c4',story:'粉猫嘟嘟把家安在樱花溪谷旁，溪水叮咚、花瓣轻落。每当学习有点疲惫，就来花园里坐一会儿，让好心情重新满格。'},
 12:{name:'微风牧场 · 云朵农庄',tag:'MEADOW CLOUD FARM',pc:'#ffffff',story:'小猫麦麦在宽阔的牧场里长大，最喜欢看白云慢慢飘过红色谷仓。一分耕耘一分收获，就像牧场里的青草，每天都在悄悄生长。'}
};
function pxCloudsSvg(list,fill='#ffffff',shade='#dceefb'){
 return list.map(([x,y,s])=>`<g transform="translate(${x} ${y}) scale(${s})" fill="${fill}" shape-rendering="crispEdges"><rect x="16" y="0" width="32" height="8"/><rect x="8" y="8" width="48" height="8"/><rect x="0" y="16" width="64" height="12"/><rect x="0" y="28" width="64" height="4" fill="${shade}"/></g>`).join('');
}
function pxPineSvg(x,y,s,leaf='#3d7a8a',snow=false){
 let g=`<g transform="translate(${x} ${y}) scale(${s})" shape-rendering="crispEdges"><rect x="20" y="64" width="12" height="14" fill="#7c5c48"/><rect x="8" y="44" width="36" height="22" fill="${leaf}"/><rect x="12" y="26" width="28" height="20" fill="${leaf}"/><rect x="16" y="10" width="20" height="18" fill="${leaf}"/><rect x="22" y="0" width="8" height="12" fill="${leaf}"/>`;
 if(snow)g+=`<rect x="16" y="10" width="20" height="5" fill="#ffffff"/><rect x="12" y="26" width="28" height="5" fill="#ffffff"/><rect x="8" y="44" width="36" height="6" fill="#ffffff"/><rect x="20" y="0" width="12" height="5" fill="#ffffff"/>`;
 return g+'</g>';
}
function pxRoundTreeSvg(x,y,s,leaf='#58ad82',shade='#3f8c68',fruit='#f59b5b'){
 let g=`<g transform="translate(${x} ${y}) scale(${s})" shape-rendering="crispEdges"><rect x="24" y="52" width="14" height="28" fill="#8a644e"/><rect x="8" y="16" width="48" height="40" fill="${leaf}"/><rect x="16" y="4" width="32" height="14" fill="${leaf}"/><rect x="4" y="26" width="8" height="22" fill="${shade}"/><rect x="14" y="40" width="40" height="16" fill="${shade}"/><rect x="14" y="14" width="32" height="24" fill="${leaf}"/>`;
 if(fruit)g+=`<rect x="16" y="24" width="6" height="6" fill="${fruit}"/><rect x="36" y="20" width="6" height="6" fill="${fruit}"/><rect x="28" y="38" width="6" height="6" fill="${fruit}"/><rect x="44" y="32" width="6" height="6" fill="${fruit}"/>`;
 return g+'</g>';
}
function petSceneBgSvg(type){
 let inner='';
 const shadow=(cy=335)=>`<ellipse cx="400" cy="${cy}" rx="78" ry="10" fill="rgba(35,40,72,.11)"/>`;
 if(type===0){
  inner=`<defs><linearGradient id="ppSky0" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe3ff"/><stop offset="1" stop-color="#f0f9ff"/></linearGradient></defs><rect width="800" height="420" fill="url(#ppSky0)"/>`
   +pxCloudsSvg([[50,32,1.5],[250,58,1.1],[560,28,1.7],[692,86,1.1]])
   +`<polygon points="0,256 120,132 240,248 360,112 520,256 660,142 800,256" fill="#a9d3f2"/><polygon points="90,157 120,132 152,159 136,154 122,162" fill="#ffffff"/><polygon points="325,144 360,112 398,148 375,140 358,152" fill="#ffffff"/><polygon points="632,167 660,142 692,170 670,162" fill="#ffffff"/>`
   +`<rect x="0" y="256" width="800" height="72" fill="#dff1fd"/><rect x="0" y="328" width="800" height="92" fill="#ffffff"/><rect x="0" y="328" width="800" height="6" fill="#e2f2fd"/>`+shadow(334)
   +pxPineSvg(26,214,1.55,'#3d7a8a',true)+pxPineSvg(138,244,1.2,'#4c92a2',true)+pxPineSvg(616,228,1.4,'#3d7a8a',true)+pxPineSvg(712,204,1.7,'#357180',true)
   +`<rect x="84" y="342" width="34" height="32" fill="#ffffff" stroke="#cde6fa" stroke-width="3"/><rect x="90" y="314" width="22" height="28" fill="#ffffff" stroke="#cde6fa" stroke-width="3"/><rect x="95" y="324" width="4" height="4" fill="#232848"/><rect x="103" y="324" width="4" height="4" fill="#232848"/><rect x="99" y="331" width="6" height="3" fill="#f59b5b"/><rect x="86" y="340" width="30" height="7" fill="#3f7fd9"/><rect x="634" y="348" width="70" height="16" fill="#e2f2fd"/><rect x="644" y="342" width="50" height="8" fill="#eef8ff"/><rect x="180" y="366" width="14" height="6" fill="#f2809b"/><rect x="560" y="374" width="12" height="6" fill="#f2809b"/>`;
 }else if(type===1){
  inner=`<defs><linearGradient id="ppSky1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cdeaff"/><stop offset="1" stop-color="#f4fbff"/></linearGradient></defs><rect width="800" height="420" fill="url(#ppSky1)"/>`
   +pxCloudsSvg([[90,32,1.4],[480,48,1.5]])
   +`<path d="M0 262 Q180 186 380 250 T800 242 V328 H0Z" fill="#9ad9b6"/><path d="M0 292 Q260 238 540 284 T800 278 V328 H0Z" fill="#82c99f"/>`
   +pxRoundTreeSvg(20,182,1.72,'#58ad82','#418f69','#f59b5b')+pxRoundTreeSvg(654,178,1.78,'#5eb88a','#418f69','#f59b5b')+pxRoundTreeSvg(152,222,1.15,'#64bd8f','#4a9e74','#f59b5b')
   +`<rect x="0" y="328" width="800" height="92" fill="#8fd0a7"/><rect x="216" y="340" width="368" height="80" fill="#a4dbb5"/>`+shadow(335)
   +Array.from({length:11},(_,i)=>`<rect x="${i*78}" y="308" width="10" height="26" fill="#ffffff" stroke="#c9dbea" stroke-width="2"/>`).join('')
   +`<rect x="0" y="314" width="800" height="6" fill="#ffffff" stroke="#c9dbea" stroke-width="1.5"/><rect x="0" y="326" width="800" height="5" fill="#ffffff"/>`
   +`<rect x="104" y="336" width="54" height="32" fill="#c48f66" stroke="#8a644e" stroke-width="3"/><rect x="112" y="324" width="12" height="12" fill="#f59b5b"/><rect x="128" y="322" width="12" height="12" fill="#f59b5b"/><rect x="142" y="326" width="10" height="10" fill="#f59b5b"/>`
   +`<rect x="616" y="340" width="42" height="28" fill="#d98b6f"/><rect x="620" y="326" width="34" height="16" fill="#58ad82"/><rect x="246" y="374" width="10" height="8" fill="#ffffff"/><rect x="534" y="384" width="10" height="8" fill="#f4a6bd"/><rect x="482" y="366" width="8" height="8" fill="#ffffff"/>`;
 }else if(type===2){
  let waves='';for(let i=0;i<22;i++)waves+=`<rect x="${(i*37)%790}" y="${194+(i%5)*24}" width="${18+(i%3)*8}" height="4" fill="${i%2?'#dff3ff':'#ffffff'}" opacity=".85"/>`;
  inner=`<defs><linearGradient id="ppSky2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a8dcfb"/><stop offset="1" stop-color="#e9f7ff"/></linearGradient></defs><rect width="800" height="420" fill="url(#ppSky2)"/>`
   +pxCloudsSvg([[70,34,1.5],[320,58,1.2],[620,28,1.7]])
   +`<path d="M110 188 Q180 126 250 188Z" fill="#8cc4b0"/><rect x="588" y="118" width="6" height="62" fill="#5b4a3d"/><polygon points="596,124 632,174 596,174" fill="#ffffff"/><polygon points="586,136 562,176 586,176" fill="#e3f1fd"/><rect x="552" y="178" width="86" height="10" fill="#8a644e"/>`
   +`<rect x="0" y="186" width="800" height="140" fill="#6db7ee"/><rect x="0" y="222" width="800" height="106" fill="#58a7e8"/><rect x="0" y="272" width="800" height="56" fill="#4897da"/>`+waves
   +`<rect x="0" y="328" width="800" height="92" fill="#b48a66"/><rect x="0" y="328" width="800" height="7" fill="#8d664a"/>`+shadow(335)
   +Array.from({length:17},(_,i)=>`<rect x="${i*48}" y="335" width="3" height="85" fill="#8d664a"/>`).join('')
   +`<rect x="0" y="372" width="800" height="4" fill="#8d664a"/><rect x="0" y="400" width="800" height="4" fill="#8d664a"/>`
   +`<g fill="#58ad82" shape-rendering="crispEdges"><rect x="36" y="36" width="12" height="292"/><rect x="64" y="74" width="10" height="254"/><rect x="730" y="46" width="12" height="282"/><rect x="758" y="86" width="10" height="242"/></g>`
   +`<g fill="#78c69c" shape-rendering="crispEdges"><rect x="20" y="80" width="24" height="10"/><rect x="52" y="124" width="28" height="10"/><rect x="712" y="94" width="26" height="10"/><rect x="744" y="140" width="28" height="10"/><rect x="10" y="54" width="26" height="10"/></g>`
   +`<rect x="116" y="272" width="8" height="56" fill="#5b4a3d"/><rect x="102" y="252" width="36" height="26" fill="#3f7fd9" stroke="#232848" stroke-width="3"/><rect x="110" y="258" width="20" height="14" fill="#9fd3f2"/>`;
 }else if(type===3){
  let stars='';for(let i=0;i<46;i++){const x=(i*173+41)%790,y=(i*97+23)%206,s=i%5===0?6:3;stars+=`<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${i%4===0?'#8ee6ff':'#ffffff'}" opacity="${i%3===0?'.6':'1'}"/>`}
  inner=`<defs><linearGradient id="ppSky3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1e2b59"/><stop offset=".65" stop-color="#354f8f"/><stop offset="1" stop-color="#5674b5"/></linearGradient></defs><rect width="800" height="420" fill="url(#ppSky3)"/>`+stars
   +`<rect x="634" y="34" width="44" height="48" fill="#e8f4ff"/><rect x="652" y="26" width="34" height="48" fill="#223163"/><rect x="628" y="50" width="12" height="20" fill="#e8f4ff"/>`
   +`<polygon points="0,300 90,200 170,286 260,180 360,290 480,196 600,292 710,186 800,280 800,420 0,420" fill="#263d6b"/>`
   +pxPineSvg(12,214,1.55,'#2d4f7c')+pxPineSvg(108,244,1.2,'#355c8c')+pxPineSvg(644,226,1.45,'#2d4f7c')+pxPineSvg(730,206,1.65,'#284773')
   +`<rect x="0" y="328" width="800" height="92" fill="#2c4672"/><ellipse cx="400" cy="350" rx="210" ry="38" fill="#385c8f" stroke="#7cc0f2" stroke-width="4"/><ellipse cx="400" cy="350" rx="152" ry="26" fill="none" stroke="#8ee6ff" stroke-width="3" stroke-dasharray="14 10"/>`+shadow(336)
   +`<g fill="#7cc0f2" shape-rendering="crispEdges"><polygon points="90,336 108,286 126,336"/><polygon points="114,340 132,302 148,340" fill="#b8e3ff"/><polygon points="668,338 688,280 708,338"/><polygon points="646,342 664,304 680,342" fill="#b8e3ff"/></g>`;
 }else if(type===4){
  let bld='';const bs=[[0,144,70],[64,100,56],[114,174,64],[568,124,66],[628,86,58],[680,154,68],[740,112,60]];
  for(const [x,y,w] of bs){bld+=`<rect x="${x}" y="${y}" width="${w}" height="190" fill="#8fb3e2"/><rect x="${x}" y="${y}" width="${w}" height="10" fill="#7b9fd2"/>`;for(let wy=y+20;wy<286;wy+=24)for(let wx=x+10;wx<x+w-12;wx+=20)bld+=`<rect x="${wx}" y="${wy}" width="9" height="11" fill="#e8f4ff" opacity=".85"/>`}
  inner=`<defs><linearGradient id="ppSky4" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9cff6"/><stop offset="1" stop-color="#edf5ff"/></linearGradient></defs><rect width="800" height="420" fill="url(#ppSky4)"/>`
   +pxCloudsSvg([[140,30,1.3],[430,46,1.6]])+bld
   +`<rect x="0" y="296" width="800" height="32" fill="#9fb4d4"/><rect x="0" y="296" width="800" height="8" fill="#f5f9ff"/>`
   +`<rect x="0" y="328" width="800" height="92" fill="#dce7f6"/><rect x="0" y="328" width="800" height="8" fill="#c9d8ec"/>`+shadow(335)
   +Array.from({length:9},(_,i)=>`<rect x="${i*96}" y="336" width="2" height="84" fill="#c9d8ec"/>`).join('')+`<rect x="0" y="378" width="800" height="3" fill="#c9d8ec"/>`
   +`<path d="M20 112 Q200 172 400 120 T780 120" fill="none" stroke="#4b5b7c" stroke-width="3"/>`
   +Array.from({length:13},(_,i)=>{const x=36+i*58,y=Math.round(118+Math.sin(i/12*Math.PI*2)*16);return `<rect x="${x}" y="${y}" width="10" height="12" fill="${i%2?'#7cc0f2':'#f4a6bd'}" stroke="#232848" stroke-width="2"/>`}).join('')
   +`<rect x="64" y="274" width="38" height="24" fill="#d98b6f"/><rect x="70" y="248" width="26" height="26" fill="#58ad82"/><rect x="690" y="270" width="40" height="26" fill="#3f7fd9"/><rect x="696" y="246" width="28" height="24" fill="#6fbf95"/>`;
 }else if(type===5){
  inner=`<defs><linearGradient id="ppSky5" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b8e3ff"/><stop offset="1" stop-color="#f1fbff"/></linearGradient></defs><rect width="800" height="420" fill="url(#ppSky5)"/>`
   +pxCloudsSvg([[60,36,1.4],[360,26,1.2],[640,50,1.5]])
   +`<rect x="0" y="204" width="800" height="120" fill="#7cc99b"/><rect x="0" y="224" width="800" height="12" fill="#8fd6aa"/><rect x="0" y="262" width="800" height="12" fill="#8fd6aa"/>`
   +`<rect x="540" y="150" width="96" height="62" fill="none" stroke="#ffffff" stroke-width="6"/><rect x="552" y="160" width="72" height="52" fill="none" stroke="#dceef9" stroke-width="3"/>`
   +`<rect x="0" y="324" width="800" height="96" fill="#f08a80"/>`+shadow(334)
   +`<rect x="0" y="324" width="800" height="8" fill="#ffffff"/><rect x="0" y="356" width="800" height="5" fill="#ffffff"/><rect x="0" y="388" width="800" height="5" fill="#ffffff"/><rect x="0" y="414" width="800" height="5" fill="#ffffff"/>`
   +`<rect x="110" y="332" width="6" height="88" fill="#ffffff" opacity=".55"/><rect x="680" y="332" width="6" height="88" fill="#ffffff" opacity=".55"/>`
   +Array.from({length:16},(_,i)=>`<rect x="${24+i*50}" y="214" width="14" height="10" fill="${['#3f7fd9','#f4a6bd','#ffffff'][i%3]}"/>`).join('')
   +`<rect x="0" y="210" width="800" height="3" fill="#5b6f8f"/>`;
 }else if(type===6){
  inner=`<defs><linearGradient id="ppSky6" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe0ec"/><stop offset="1" stop-color="#fff6fa"/></linearGradient></defs><rect width="800" height="420" fill="url(#ppSky6)"/>`
   +pxCloudsSvg([[90,34,1.3],[540,28,1.5]],'#ffffff','#ffeaf2')
   +`<path d="M0 252 Q200 198 420 248 T800 240 V328 H0Z" fill="#a8dfc0"/>`
   +pxRoundTreeSvg(16,166,1.88,'#f6b8cd','#e798b5','#f29bb7')+pxRoundTreeSvg(658,162,1.94,'#f6b8cd','#e798b5','#f29bb7')+pxRoundTreeSvg(150,222,1.1,'#fac8d9','#eaa2ba','#f29bb7')
   +`<rect x="0" y="328" width="800" height="92" fill="#94d6ae"/>`+shadow(335)
   +`<path d="M0 366 Q180 344 360 376 T800 370 V420 H0Z" fill="#8fd0f7"/><path d="M0 384 Q200 366 380 394 T800 388 V420 H0Z" fill="#7ec3f0"/>`
   +`<rect x="120" y="368" width="34" height="12" fill="#ffffff"/><rect x="180" y="376" width="30" height="12" fill="#ffffff"/><rect x="570" y="372" width="34" height="12" fill="#ffffff"/>`
   +`<g fill="#ffffff" stroke="#d4e3f0" stroke-width="2"><rect x="40" y="338" width="10" height="10"/><rect x="220" y="342" width="10" height="10"/><rect x="590" y="338" width="10" height="10"/><rect x="730" y="336" width="10" height="10"/></g>`;
 }else{
  inner=`<defs><linearGradient id="ppSky12" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#aee0ff"/><stop offset="1" stop-color="#eefaff"/></linearGradient></defs><rect width="800" height="420" fill="url(#ppSky12)"/>`
   +pxCloudsSvg([[50,32,1.4],[290,62,1.1],[580,28,1.6]])
   +`<path d="M0 256 Q190 184 400 246 T800 234 V328 H0Z" fill="#a2dcb4"/><path d="M0 292 Q260 248 560 286 T800 280 V328 H0Z" fill="#8acfa0"/>`
   +`<rect x="112" y="178" width="86" height="74" fill="#e57373" stroke="#9e4444" stroke-width="3"/><polygon points="100,180 155,134 210,180" fill="#b84a4a" stroke="#9e4444" stroke-width="3"/><rect x="138" y="208" width="34" height="44" fill="#ffffff"/><rect x="146" y="216" width="18" height="36" fill="#c85252"/><rect x="146" y="150" width="18" height="18" fill="#ffffff"/>`
   +pxRoundTreeSvg(22,194,1.32,'#6fbf95','#52a179',null)+pxRoundTreeSvg(684,190,1.36,'#6fbf95','#52a179',null)
   +`<rect x="0" y="328" width="800" height="92" fill="#82c996"/>`+shadow(335)
   +Array.from({length:10},(_,i)=>`<rect x="${i*84}" y="304" width="8" height="26" fill="#ffffff" stroke="#c9dbea" stroke-width="1.5"/>`).join('')
   +`<rect x="0" y="310" width="800" height="6" fill="#ffffff" stroke="#c9dbea" stroke-width="1.5"/><rect x="0" y="324" width="800" height="5" fill="#ffffff"/>`
   +`<rect x="630" y="332" width="22" height="32" fill="#b8d5f2" stroke="#5b7fa8" stroke-width="3"/><rect x="634" y="324" width="14" height="8" fill="#b8d5f2" stroke="#5b7fa8" stroke-width="2"/>`
   +`<rect x="250" y="362" width="10" height="10" fill="#58b583"/><rect x="510" y="374" width="10" height="10" fill="#58b583"/><rect x="310" y="352" width="8" height="8" fill="#f4a6bd"/>`;
 }
 return `<svg class="pps-bg" viewBox="0 0 800 420" preserveAspectRatio="xMidYMid slice" shape-rendering="crispEdges" aria-hidden="true">${inner}</svg>`;
}
function petGroupStageSvg(){
 let stars='';for(let i=0;i<26;i++)stars+=`<rect x="${(i*97+33)%880}" y="${(i*53+48)%150}" width="${i%4===0?6:3}" height="${i%4===0?6:3}" fill="#ffffff" opacity="${i%3===0?'.55':'1'}"/>`;
 let bunt=`<polyline points="0,18 225,48 450,20 675,48 900,18" fill="none" stroke="#5b7fa8" stroke-width="3" shape-rendering="crispEdges"/>`;
 const cols=['#3f7fd9','#f4a6bd','#83ccb0','#7cc0f2','#6c9df0'];
 for(let i=0;i<28;i++){const t=(i+.5)/28,x=Math.round(t*884)+4;let y=t<.25?18+t/.25*30:t<.5?48-(t-.25)/.25*28:t<.75?20+(t-.5)/.25*28:48-(t-.75)/.25*30;bunt+=`<rect x="${x}" y="${Math.round(y)}" width="15" height="10" fill="${cols[i%5]}"/><rect x="${x+3}" y="${Math.round(y)+10}" width="9" height="5" fill="${cols[i%5]}"/>`}
 return `<svg class="pp-stage-bg" viewBox="0 0 900 336" preserveAspectRatio="xMidYMid slice" shape-rendering="crispEdges" aria-hidden="true"><defs><linearGradient id="ppStageSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ecbf7"/><stop offset=".7" stop-color="#d6eeff"/><stop offset="1" stop-color="#f2faff"/></linearGradient></defs><rect width="900" height="336" fill="url(#ppStageSky)"/>${stars}`
  +pxCloudsSvg([[26,62,1.3],[210,96,1.0],[650,90,1.1],[782,58,1.4]])
  +`<polygon points="0,268 110,186 220,262 340,176 470,264 610,190 740,264 850,198 900,244 900,336 0,336" fill="#b3dcf8" opacity=".85"/>`
  +`<rect x="0" y="264" width="900" height="72" fill="#eaf5ff"/><rect x="0" y="264" width="900" height="6" fill="#ffffff"/>`
  +Array.from({length:15},(_,i)=>`<rect x="${i*64}" y="270" width="2" height="66" fill="#cde4f8"/>`).join('')
  +`<rect x="0" y="294" width="900" height="2" fill="#cde4f8"/><rect x="0" y="318" width="900" height="2" fill="#cde4f8"/>`
  +`<g fill="#3f7fd9" stroke="#232848" stroke-width="2"><polygon points="52,268 64,230 76,268"/><polygon points="824,268 836,230 848,268"/></g>`
  +bunt+`</svg>`;
}
function popDurText(sec){const m=Math.floor(Math.max(0,sec)/60);if(m>=60)return Math.floor(m/60)+'小时'+(m%60?m%60+'分':'');return m+'分钟'}
function ownSpeciesSeconds(t){
 if(!d)return 0;let s=0;for(const r of (d.records||[]))if(recPetType(r)===t)s+=(r.seconds||0);
 if(d.active&&selected().type===t)s+=elapsed(d.active);
 return s;
}
function petPopularityList(){
 const map={};for(const t of approved)map[t]={type:t,mains:0,otherSec:0,ownSec:0,score:0,min:0};
 const rows=popCache.rows||[],seenMe=rows.some(r=>String(r.id)===String(user));
 for(const r of rows){const t=Number(r.petType);if(!map[t])continue;map[t].mains++;if(String(r.id)!==String(user))map[t].otherSec+=(Number(r.seconds)||0)}
 if(!seenMe&&d){const ownT=d.pets.find(p=>!p.archived)?.type??0;if(map[ownT])map[ownT].mains++}
 for(const t of approved){const m=map[t];m.ownSec=ownSpeciesSeconds(t);m.min=Math.round((m.otherSec+m.ownSec)/60);m.score=m.mains*120+m.min}
 const out=approved.map(t=>map[t]);
 out.sort((a,b)=>b.score-a.score||b.mains-a.mains||b.ownSec-a.ownSec||a.type-b.type);
 out.forEach((r,i)=>{r.rank=i+1});
 return out;
}
function dexShowcaseInnerHtml(){
 const top4=petPopularityList().slice(0,4),bg=showcaseBgId();
 return `<div class="dhx-show-head"><span class="dhx-sh-title">人气伙伴展示</span><span class="dhx-live-pill"><i></i>实时 TOP 4</span></div><div class="dhx-mini-stage"><canvas class="dhx-mini-stage-canvas" data-live-scene="${esc(bg)}" aria-hidden="true"></canvas><span class="dhx-stage-tag" data-dhx-bg-label>每日天幕 · ${esc(uiBgSceneLabel(bg))}</span></div><div class="dhx-pet-grid">${top4.map((r,k)=>`<div class="dhx-pet${k===0?' top1':''}"><div class="dhx-ava"><em class="dhx-rk">${k+1}</em><img src="${FocusPet3D.sticker(r.type)}" alt="${esc(species[r.type].name)}"></div><span>${esc(species[r.type].name)}</span></div>`).join('')}</div><div class="dhx-show-foot"><span>明星舞台 · 跟随每日天幕</span><b>查看排行 →</b></div>`;
}
function petModelArt(type,pet){return art(type,7200,false,pet||null).replace('data-pet3d=','data-nobg="1" data-pet3d=')}
function popStagePedsHtml(){
 const top=petPopularityList().slice(0,3);
 if(!top.length)return '';
 const order=[{r:top[1],cls:'ped-second'},{r:top[0],cls:'ped-first'},{r:top[2],cls:'ped-third'}];
 return order.map(({r,cls})=>{const own=d.pets.find(x=>x.type===r.type&&!x.archived);return `<div class="pp-ped ${cls}"><span class="pp-crown">${cls==='ped-first'?'人气冠军 · TOP 1':'TOP '+r.rank}</span><div class="pp-ped-model">${petModelArt(r.type,own)}</div><button type="button" class="pp-podium-btn" data-pop-pet="${r.type}" title="进入${esc(species[r.type].name)}的专属主题场景"><b>${r.rank}</b><span>${esc(species[r.type].name)}</span><small>进入专属场景 ›</small></button></div>`}).join('');
}
function popRankListHtml(){
 const list=petPopularityList(),maxS=Math.max(1,list[0]?.score||1);
 return list.map(r=>`<button type="button" class="pp-rank-row${r.rank<=3?' rk-'+r.rank:''}" data-ptype="${r.type}" data-pop-pet="${r.type}" title="查看${esc(species[r.type].name)}的专属场景"><span class="pp-rk ${r.rank<=3?'r'+r.rank:''}">${r.rank}</span><span class="pp-rava"><img src="${FocusPet3D.sticker(r.type)}" alt=""></span><span class="pp-rmain"><b>${esc(species[r.type].name)}<em>${esc(species[r.type].rarity)}</em></b><span class="pp-rbar"><i style="width:${Math.max(3,Math.round(r.score/maxS*100))}%"></i></span></span><span class="pp-rstats"><b data-pp-score="${r.type}">${r.score.toLocaleString()}</b><small>人气值</small></span><span class="pp-rmeta"><b data-pp-mains="${r.type}">主推 ${r.mains} 人</b><small data-pp-own="${r.type}">我的陪伴 ${popDurText(r.ownSec)}</small></span><span class="pp-rgo">›</span></button>`).join('');
}
function popRankViewHtml(){
 const sbg=popStageBgId();
 return `<div class="pp-dialog-in"><div class="pp-head"><div><div class="eyebrow">REAL-TIME POPULARITY / 实时人气排行</div><h2>人气伙伴殿堂</h2><p class="pp-sub">全服人气前三正在星光舞台亮相 · 点击任意伙伴进入它的专属主题场景（统一展示品种名，个人昵称仅主人本人可见）</p></div><button type="button" class="pp-btn pp-btn-close" data-pop-close>关闭</button></div><div class="pp-rank-scroll"><div class="pp-live-bar"><span class="pp-live-dot"></span><span>实时同步全服榜单 · 每 15 秒自动刷新</span><span class="pp-live-time" data-pop-live-time>${popCache.at?'更新于 '+new Date(popCache.at).toLocaleTimeString('zh-CN',{hour12:false}):'正在同步全服数据…'}</span><button type="button" class="pp-mini-btn" data-pop-refresh>立即刷新</button></div><div class="pp-stage"><canvas class="pp-stage-canvas" data-live-scene="${esc(sbg)}" aria-hidden="true"></canvas><div class="pp-stage-badge" data-pp-bg-label>每日天幕 · ${esc(uiBgSceneLabel(sbg))}</div><div class="pp-pedestals">${popStagePedsHtml()}</div></div><div class="pp-sec-head"><h3>人气排行榜 TOP ${approved.length}</h3><span>前几名实时揭晓 · 点击行查看专属场景</span></div><div class="pp-list">${popRankListHtml()}</div><p class="pp-note">排名按全服公开用户「主推伙伴人数 × 120 + 关联学习分钟数」综合计算，并叠加你与该物种伙伴的实时学习时长（含正在进行的专注）。你的参与和全服数据每 15 秒自动刷新一次。殿堂与图鉴均展示伙伴原本的品种名，主人设定的个人昵称不在此处公开。</p></div></div>`;
}
function popSceneViewHtml(type){
 if(!approved.includes(type))type=0;
 const p=species[type],t=POP_THEMES[type]||POP_THEMES[0],list=petPopularityList(),r=list.find(x=>x.type===type)||{rank:1,score:0,mains:0,ownSec:0};
 const un=unlocked(type),ownPet=d.pets.find(x=>x.type===type&&!x.archived),maxS=Math.max(1,list[0]?.score||1);
 const idx=approved.indexOf(type),prevT=approved[(idx+approved.length-1)%approved.length],nextT=approved[(idx+1)%approved.length];
 const pct=type===0?100:Math.min(100,Math.floor(Math.min(total()/60/p.min,d.records.length/Math.max(1,p.n))*100));
 const unHtml=un?`<div class="pps-unlock">✓ 已解锁图鉴伙伴 · 可随时带它开启专注${ownPet?`（已拥有 ${d.pets.filter(x=>x.type===type&&!x.archived).length} 只）`:''}</div>`:`<div class="pps-unlock">解锁条件：累计专注 ${p.min} 分钟 + 完成 ${p.n} 次学习<div class="pp-pbar"><i style="width:${pct}%"></i></div><div style="margin-top:5px;text-align:right">当前进度 ${pct}%</div></div>`;
 return `<div class="pp-dialog-in"><div class="pp-head"><div><div class="eyebrow">SPECIES SANCTUARY / 专属主题场景</div><h2>${esc(p.name)} · ${esc(t.name)}</h2><p class="pp-sub">人气 NO.${r.rank} · 为它定制的像素栖息地</p></div><div class="pp-head-btns"><button type="button" class="pp-btn pp-btn-ghost" data-pop-back>← 返回人气榜</button><button type="button" class="pp-btn pp-btn-close" data-pop-close>关闭</button></div></div><div class="pp-scene-scroll"><div class="pp-scene-layout"><div class="pps-stage-wrap"><div class="pps-scene">${petSceneBgSvg(type)}<div class="pps-particles p-${type}" aria-hidden="true">${'<i></i>'.repeat(14)}</div><div class="pps-badge">${esc(t.tag)} · 专属栖息地</div><div class="pps-model">${petModelArt(type,ownPet)}</div><div class="pps-hint">拖动旋转 · 轻点互动 · Ctrl+滚轮缩放</div></div><div class="pps-pager"><button type="button" class="pp-btn pp-btn-ghost" data-pop-pet="${prevT}">‹ ${esc(species[prevT].name)}</button><span>切换伙伴栖息地</span><button type="button" class="pp-btn pp-btn-ghost" data-pop-pet="${nextT}">${esc(species[nextT].name)} ›</button></div></div><aside class="pps-info"><div class="pps-info-top"><span class="dex-rar rb-${esc(p.rarity)}">${esc(p.rarity)}</span><span class="pps-title">${esc(p.title)}</span></div><h3>${esc(p.name)}</h3><p class="pps-story">${esc(t.story)}</p><div class="pps-stats"><div class="pps-stat"><small>全服人气排名</small><b>NO.${r.rank}</b></div><div class="pps-stat"><small>当前人气值</small><b data-pop-scene-score>${r.score.toLocaleString()}</b></div><div class="pps-stat"><small>全服主推人数</small><b>${r.mains} 人</b></div><div class="pps-stat"><small>我的陪伴时长</small><b data-pop-scene-own>${popDurText(r.ownSec)}</b></div></div><div class="pp-rbar" style="max-width:none;height:8px;background:#e6f0fb;border-radius:99px;overflow:hidden"><i style="display:block;height:100%;background:#3f7fd9;width:${Math.max(4,Math.round(r.score/maxS*100))}%"></i></div>${unHtml}<div class="pps-actions">${un?`<button type="button" class="pp-btn pp-btn-blue" data-pop-study="${type}" ${d.active?'disabled':''}>${d.active?'正在专注中（结束后再带 TA 学习）':ownPet?'带 TA 去学习 →':'领养 TA 并去学习 →'}</button>`:`<div style="font-size:11px;color:#7b8aa8;text-align:center;font-weight:700">解锁后即可一键领养学习 · 也可先全屏欣赏 TA</div>`}<div class="pps-act-row"><button type="button" class="pp-btn pp-btn-ghost" data-pop-zoom="${type}">全屏模型观览</button><button type="button" class="pp-btn" data-pop-back>回到排行榜</button></div></div></aside></div></div></div>`;
}
let popCache={rows:null,at:0,loading:false,lastTry:0,lastUi:0},popDlgState={view:'rank',type:0};
async function refreshPetPopularity(force=false){
 const now=Date.now();if(popCache.loading||!d)return;
 if(!force&&now-popCache.lastTry<15000)return;
 popCache.loading=true;popCache.lastTry=now;
 try{const r=await api('rank?period=all');popCache.rows=r.rows||[];popCache.at=Date.now();refreshDexShowcaseDom();const dlg=$('petPopDialog');if(dlg&&dlg.open&&popDlgState.view==='rank')refreshPopRankDomInPlace()}catch(e){}
 finally{popCache.loading=false}
}
function refreshPopRankDomInPlace(){
 const dlg=$('petPopDialog');if(!dlg||!dlg.open||popDlgState.view!=='rank')return;
 const curOrder=[...dlg.querySelectorAll('.pp-rank-row')].map(el=>el.dataset.ptype).join(',');
 const wantOrder=petPopularityList().map(r=>r.type).join(',');
 if(curOrder!==wantOrder){const listEl=dlg.querySelector('.pp-list'),sc=dlg.querySelector('.pp-rank-scroll'),st=sc?sc.scrollTop:0;if(listEl)listEl.innerHTML=popRankListHtml();if(sc)sc.scrollTop=st;const pe=dlg.querySelector('.pp-pedestals');if(pe&&pe.dataset.sig!==petPopularityList().slice(0,3).map(r=>r.type).join(',')){pe.innerHTML=popStagePedsHtml()}}
}
function updatePopLiveNumbers(){
 const dlg=$('petPopDialog');if(!dlg||!dlg.open)return;
 syncShowcaseScenes();
 const tEl=dlg.querySelector('[data-pop-live-time]');if(tEl)tEl.textContent=popCache.at?('更新于 '+new Date(popCache.at).toLocaleTimeString('zh-CN',{hour12:false})):'本地实时计算中';
 const list=petPopularityList(),maxScore=Math.max(1,list[0]?.score||1);
 if(popDlgState.view==='rank'){
  const listEl=dlg.querySelector('.pp-list');if(!listEl)return;
  const curOrder=[...listEl.children].map(el=>el.dataset.ptype).join(','),wantOrder=list.map(r=>r.type).join(',');
  if(curOrder!==wantOrder){for(const r of list){const row=listEl.querySelector(`[data-ptype="${r.type}"]`);if(row)listEl.appendChild(row)}const pe=dlg.querySelector('.pp-pedestals');if(pe)pe.innerHTML=popStagePedsHtml()}
  list.forEach(r=>{
   const row=listEl.querySelector(`[data-ptype="${r.type}"]`);if(!row)return;
   row.className='pp-rank-row'+(r.rank<=3?' rk-'+r.rank:'');
   const rk=row.querySelector('.pp-rk');if(rk){rk.textContent=r.rank;rk.className='pp-rk'+(r.rank<=3?' r'+r.rank:'')}
   const sc=row.querySelector('[data-pp-score]');if(sc)sc.textContent=r.score.toLocaleString();
   const mn=row.querySelector('[data-pp-mains]');if(mn)mn.textContent='主推 '+r.mains+' 人';
   const ow=row.querySelector('[data-pp-own]');if(ow)ow.textContent='我的陪伴 '+popDurText(r.ownSec);
   const bar=row.querySelector('.pp-rbar i');if(bar)bar.style.width=Math.max(3,Math.round(r.score/maxScore*100))+'%';
  });
 }else{
  const t=popDlgState.type,r=list.find(x=>x.type===t);if(!r)return;
  const sc=dlg.querySelector('[data-pop-scene-score]');if(sc)sc.textContent=r.score.toLocaleString();
  const ow=dlg.querySelector('[data-pop-scene-own]');if(ow)ow.textContent=popDurText(r.ownSec);
 }
}
function ensurePetPopDialog(){
 let dlg=$('petPopDialog');if(dlg)return dlg;
 dlg=document.createElement('dialog');dlg.id='petPopDialog';dlg.className='pet-pop-dialog';
 dlg.innerHTML='<div id="petPopDialogBody"></div>';document.body.append(dlg);
 dlg.addEventListener('click',e=>{
  if(e.target===dlg){const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom){dlg.close();return}}
  const q=s=>e.target.closest(s);
  if(q('[data-pop-close]')){dlg.close();return}
  if(q('[data-pop-back]')){popDlgState.view='rank';dlg.innerHTML=popRankViewHtml();return}
  if(q('[data-pop-refresh]')){popCache.lastTry=0;refreshPetPopularity(true);return}
  const st=q('[data-pop-study]');
  if(st){if(st.disabled)return;const t=+st.dataset.popStudy;dlg.close();const bg=document.querySelector(`#dexCards [data-action="new"][data-value="${t}"]`);if(bg)bg.click();else if(!d.active){choice='new:'+t;page='focus';render()}return}
  const zm=q('[data-pop-zoom]');
  if(zm){const t=+zm.dataset.popZoom;dlg.close();document.querySelector(`#dexCards [data-preview="${t}"]`)?.click();return}
  const pb=q('[data-pop-pet]');
  if(pb){popDlgState={view:'scene',type:+pb.dataset.popPet};dlg.innerHTML=popSceneViewHtml(popDlgState.type);return}
 });
 return dlg;
}
function openPetPopularityDialog(){
 if(d?.active)return;
 const dlg=ensurePetPopDialog();
 popDlgState={view:'rank',type:0};
 dlg.innerHTML=popRankViewHtml();
 if(!dlg.open)dlg.showModal();
 popCache.lastTry=0;refreshPetPopularity(true);
}
document.addEventListener('click',e=>{const sc=e.target.closest('#dhxShowcase');if(!sc)return;e.preventDefault();openPetPopularityDialog()});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target&&e.target.id==='dhxShowcase'){e.preventDefault();openPetPopularityDialog()}});
setInterval(()=>{if(!user||!d)return;const dlg=$('petPopDialog'),open=!!(dlg&&dlg.open);if(page==='dex'||open){refreshPetPopularity(false);if(open)updatePopLiveNumbers();else if(Date.now()-popCache.lastUi>12000){popCache.lastUi=Date.now();refreshDexShowcaseDom()}}},1000);
function dex(){
 const list=approved,unCnt=list.filter(i=>unlocked(i)).length,unPct=Math.round(unCnt/Math.max(1,list.length)*100),ownedCnt=d.pets.filter(x=>!x.archived).length,totMin=Math.floor(total()/60);
 refreshPetPopularity(false);
 const hero=`<div class="panel dex-hero dex-hero-v2">${dexHeroBgSvg()}<div class="dhx-left"><div class="dhx-badge">${FocusPet3D.iconImg('paw')}PET CLUB · 像素伙伴图鉴</div><h2>萌宠图鉴</h2><p class="dhx-desc">八位伙伴均为手绘像素造型，带呼吸、眨眼与耳朵抖动的小动作。轻点即可互动，拖动可以转动视角；专注时长与学习次数同时达标，即可解锁新伙伴。</p><div class="dhx-chips"><span><i style="background:#7dd598"></i>呼吸眨眼小动作</span><span><i style="background:#7db8ff"></i>360° 拖动旋转</span><span><i style="background:#f4a6bd"></i>轻点互动回应</span></div><div class="dhx-stats"><div class="dhx-stat"><b>${unCnt}<em> / ${list.length}</em></b><small>已解锁图鉴</small><div class="dhx-pbar"><i style="width:${unPct}%"></i></div></div><div class="dhx-stat"><b>${ownedCnt}<em> 只</em></b><small>我的萌宠伙伴</small></div><div class="dhx-stat"><b>${Math.floor(totMin/60)}<em> 小时</em>${totMin%60?`<em> ${totMin%60}分</em>`:''}</b><small>累计学习时长</small></div></div></div><div class="dhx-showcase" id="dhxShowcase" data-sig="${petPopularityList().slice(0,4).map(r=>r.type).join(',')}" role="button" tabindex="0" title="点击查看实时人气榜与明星舞台">${dexShowcaseInnerHtml()}</div></div>`;
 const tools=`<div class="dex-tools dex-tools-v2"><div class="dex-search-box">${FR_SEARCH_SVG}<input id="dexSearch" placeholder="搜索萌宠名称或称号" aria-label="搜索萌宠"></div><div class="dex-select-wrap"><label for="dexRarity">稀有度</label><select id="dexRarity" aria-label="萌宠稀有度"><option value="">全部稀有度</option>${Object.keys(RARITY_ORDER).filter(r=>approved.some(i=>species[i].rarity===r)).map(r=>`<option>${r}</option>`).join('')}</select></div><span class="dex-count-pill">已收集 ${unCnt} / ${list.length} 位伙伴</span>${dailyPageBgSyncPillHtml()}</div>`;
 const cards=dexSortedIndices().map(i=>{
  const p=species[i],un=unlocked(i),pctTxt=i===0?100:Math.min(100,Math.floor(Math.min(total()/60/p.min,d.records.length/p.n)*100)),pctW=i===0?100:Math.min(100,Math.min(total()/60/p.min,d.records.length/p.n)*100),ownPet=d.pets.find(x=>x.type===i&&!x.archived)||d.pets.find(x=>x.type===i);
  const flag=un?`<span class="dex-ok-flag">✓ 已解锁</span>`:`<span class="dex-lock-flag">${FocusPet3D.iconImg('lock')}未解锁</span>`;
  const cond=i===0?`<span>${FocusPet3D.iconImg('star')}初始伙伴 · 登录即拥有</span>`:`<span>${FocusPet3D.iconImg('clock')}累计 ${p.min} 分钟</span><span>${FocusPet3D.iconImg('star')}学习 ${p.n} 次</span>`;
  return `<article data-dex-index="${i}" class="panel pet-card dex-card ${un?'is-unlocked':'locked'}"><div class="dex-stage"><div class="scene">${art(i,7200)}</div>${flag}</div><div class="dex-card-body"><div class="dex-name-row"><h3>${esc(p.name)}</h3><span class="dex-rar rb-${esc(p.rarity)}">${esc(p.rarity)}</span></div><div><span class="dex-title-chip">${esc(p.title)}</span></div><div class="dex-cond">${cond}</div><div class="dex-progress-box"><div class="dex-p-row"><span>解锁进度</span><b>${pctTxt}%</b></div><div class="dex-pbar"><i style="width:${pctW}%"></i></div></div><div class="actions dex-btn-row ${ownPet?'n3':'n2'}"><button class="soft" data-action="new" data-value="${i}" ${un?'':'disabled'}>${ownPet?'带它学习':'领养学习'}</button><button class="outline" data-preview="${i}">全屏观览</button>${ownPet?`<button class="outline" data-action="pet" data-value="${esc(ownPet.id)}">养护</button>`:''}</div></div></article>`;
 }).join('');
 return hero+tools+`<div class="cards dex-grid" id="dexCards">${cards}</div>`;
}
let statsFilter='all',statsExpanded=false;
function fmtRecDur(sec){const s=Math.max(0,Math.floor(Number(sec)||0)),h=Math.floor(s/3600),m=Math.floor(s%3600/60),ss=s%60;if(h>0)return m?`${h} 小时 ${m} 分`:`${h} 小时整`;return `${m} 分 ${String(ss).padStart(2,'0')} 秒`}
function recPetType(r){const own=(d.pets||[]).find(p=>p.name===r.pet);if(own&&approved.includes(own.type))return own.type;const bySpecies=(d.pets||[]).find(p=>species[p.type]?.name===r.pet);if(bySpecies&&approved.includes(bySpecies.type))return bySpecies.type;let h=0;const s=String(r.pet||r.subject||'p');for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return approved[h%approved.length]}
function statsTrendChart(){
 const days=[];for(let j=6;j>=0;j--){const t=new Date();t.setDate(t.getDate()-j);const sec=d.records.filter(r=>dateKey(r.end)===dateKey(t)).reduce((s,r)=>s+r.seconds,0);days.push({sec,min:Math.round(sec/60),label:`${t.getMonth()+1}/${t.getDate()}`,wd:'日一二三四五六'[t.getDay()],today:j===0})}
 const max=Math.max(60,...days.map(v=>v.sec)),totalMin=days.reduce((s,v)=>s+v.min,0),avgMin=Math.round(totalMin/7),best=days.reduce((b,v)=>v.sec>b.sec?v:b,days[0]);
 return `<div class="st-chart-layout"><div class="st-bars-box"><div class="st-cols">${days.map(v=>`<div class="st-col ${v.today?'today':''}"><small class="st-val">${v.min?v.min+'m':''}</small><div class="st-col-track"><i style="height:${v.sec?Math.max(6,Math.round(v.sec/max*118)):3}px"></i></div><div class="st-col-label"><b>${v.today?'今天':'周'+v.wd}</b><small>${v.label}</small></div></div>`).join('')}</div></div><div class="st-week-side"><div class="st-ws-total"><small>近 7 天累计专注</small><b>${Math.floor(totalMin/60)>0?Math.floor(totalMin/60)+'<em>小时</em>':''}${totalMin%60}<em>分钟</em></b></div><div class="st-ws-row"><span>日均专注</span><b>${avgMin} 分钟</b></div><div class="st-ws-row"><span>最投入的一天</span><b>${best.min?best.min+' 分钟':'还未开始'}</b></div><div class="st-ws-tip">每一格高度，都是认真留下的痕迹 ✦</div></div></div>`;
}
function stats(){
 const all=[...d.records].sort((x,y)=>y.end-x.end),t0=new Date();t0.setHours(0,0,0,0);const dayStart=t0.getTime(),wkCut=dayStart-6*86400000;
 const filtered=all.filter(r=>statsFilter==='today'?r.end>=dayStart:statsFilter==='week'?r.end>=wkCut:true),shown=statsExpanded?filtered:filtered.slice(0,12);
 const groups=[],gmap=new Map();
 for(const r of shown){const k=dateKey(r.end);if(!gmap.has(k)){const dt0=new Date(r.end),lbl=`${dt0.getMonth()+1}月${dt0.getDate()}日 · 周${'日一二三四五六'[dt0.getDay()]}`;const g={key:k,label:lbl,items:[]};gmap.set(k,g);groups.push(g)}gmap.get(k).items.push(r)}
 const totalSec=d.records.reduce((s,r)=>s+r.seconds,0),activeDays=new Set(d.records.map(r=>dateKey(r.end))).size;
 const metrics=`<div class="st-metrics"><div class="st-metric m-clock"><span class="st-m-ico">${FocusPet3D.iconImg('clock','px big')}</span><div><b>${Math.floor(totalSec/3600)}<em>h</em> ${Math.floor(totalSec%3600/60)}<em>m</em></b><small>总学习时长</small></div></div><div class="st-metric m-star"><span class="st-m-ico">${FocusPet3D.iconImg('star','px big')}</span><div><b>${d.records.length}<em>次</em></b><small>完成专注次数 · 坚持 ${activeDays} 天</small></div></div><div class="st-metric m-heart"><span class="st-m-ico">${FocusPet3D.iconImg('heart','px big')}</span><div><b>${d.pets.length}<em>只</em></b><small>陪伴我的萌宠伙伴</small></div></div></div>`;
 const body=groups.length?groups.map(g=>{const gsec=g.items.reduce((s,r)=>s+r.seconds,0),dt=new Date(g.items[0].end),rel=dateKey(dt.getTime())===dateKey()?'<em class="st-day-tag today">今天</em>':dateKey(dt.getTime())===dateKey(Date.now()-86400000)?'<em class="st-day-tag yest">昨天</em>':'';
  return `<div class="st-day-group"><div class="st-day-head"><span><b>${g.label.split(' · ')[0]}</b><small>${g.label.split(' · ')[1]||''}</small>${rel}</span><i>本页显示 ${g.items.length} 段 · 合计 ${fmtRecDur(gsec)}</i></div>${g.items.map(r=>{const dt2=new Date(r.end),hm=`${String(dt2.getHours()).padStart(2,'0')}:${String(dt2.getMinutes()).padStart(2,'0')}`;return `<div class="record st-rec-row"><div class="st-rec-pet"><img src="${FocusPet3D.portrait(recPetType(r))}" alt=""></div><div class="st-rec-info"><b>${esc(r.subject)}</b><div class="st-rec-meta"><span class="st-time-chip">${hm}</span><span class="st-pet-chip">伙伴 · ${esc(r.pet)}</span><small>${dt2.getMonth()+1}月${dt2.getDate()}日</small></div></div><div class="st-rec-dur"><strong>${fmtRecDur(r.seconds)}</strong><small>已存入学习足迹</small></div></div>`}).join('')}</div>`}).join(''):`<div class="fr-empty"><img src="${FocusPet3D.portrait(4)}" alt=""><b>${d.records.length?'这个筛选条件下还没有记录':'还没有学习记录'}</b><p>${d.records.length?'切换到「全部记录」看看更早的专注时光吧。':'开始第一段专注时光，记录会出现在这里。'}</p></div>`;
 const more=filtered.length>12?`<button type="button" class="st-more-btn" data-action="statsToggleMore">${statsExpanded?`收起列表（只显示最近 12 条）`:`展开全部记录（共 ${filtered.length} 条，还有 ${filtered.length-12} 条）`}</button>`:'';
 return `<div class="stats-page"><div class="section-title section-title-group"><div><div class="eyebrow">STUDY FOOTPRINTS</div><h2>学习统计</h2></div><p>每一段专注时光，都值得被认真收藏。</p></div>${metrics}<div class="panel st-trend-panel"><div class="panel-head st-panel-head"><div class="st-head-l"><span class="st-head-ico">✦</span><div><h3>近 7 天学习趋势</h3><small>按天统计已完成专注时长</small></div></div><span class="tag">单位：分钟</span></div>${statsTrendChart()}</div><div class="panel st-rec-panel"><div class="panel-head st-panel-head"><div class="st-head-l"><span class="st-head-ico gold">✎</span><div><h3>历史记录 <span class="st-count-pill">${d.records.length}</span></h3><small>按日期分组，点击右上角导出备份</small></div></div><button class="outline" data-action="csv">导出 CSV</button></div><div class="st-filter-tabs"><button type="button" class="${statsFilter==='all'?'on':''}" data-action="statsFilter" data-value="all">全部记录</button><button type="button" class="${statsFilter==='today'?'on':''}" data-action="statsFilter" data-value="today">今天</button><button type="button" class="${statsFilter==='week'?'on':''}" data-action="statsFilter" data-value="week">近 7 天</button></div>${body}${more}</div></div>`;
}
const isoDayKey=(value=new Date())=>{const a=value instanceof Date?value:new Date(value),y=a.getFullYear(),m=String(a.getMonth()+1).padStart(2,'0'),day=String(a.getDate()).padStart(2,'0');return `${y}-${m}-${day}`};
let planDate=isoDayKey();
const planKinds={
 sleep:{name:'夜间睡眠',short:'眠',icon:'☾'},nap:{name:'午睡',short:'午',icon:'☁'},meal:{name:'吃饭、洗漱',short:'餐',icon:'♨'},study:{name:'学习',short:'学',icon:'▤'},play:{name:'娱乐',short:'玩',icon:'♪'},break:{name:'休息与缓冲',short:'歇',icon:'☕'},life:{name:'生活与运动',short:'活',icon:'✦'},task:{name:'日常任务',short:'事',icon:'✓'}
};
const PX_ART_SVG={"study":"<path fill=\"#3d4f70\" d=\"M2 1h12v1h-12zM1 2h1v1h-1zM14 2h1v1h-1zM0 3h1v1h-1zM15 3h1v1h-1zM0 4h1v1h-1zM15 4h1v1h-1zM0 5h1v1h-1zM15 5h1v1h-1zM0 6h1v1h-1zM15 6h1v1h-1zM0 7h1v1h-1zM15 7h1v1h-1zM0 8h1v1h-1zM15 8h1v1h-1zM0 9h1v1h-1zM15 9h1v1h-1zM0 10h1v1h-1zM15 10h1v1h-1zM0 11h1v1h-1zM15 11h1v1h-1zM1 12h1v1h-1zM14 12h1v1h-1zM2 13h12v1h-12z\"/><path fill=\"#5aa2e0\" d=\"M2 2h12v1h-12zM1 3h1v1h-1zM14 3h1v1h-1zM1 4h1v1h-1zM14 4h1v1h-1zM1 5h1v1h-1zM14 5h1v1h-1zM1 6h1v1h-1zM14 6h1v1h-1zM1 7h1v1h-1zM14 7h1v1h-1zM1 8h1v1h-1zM14 8h1v1h-1zM1 9h1v1h-1zM14 9h1v1h-1zM1 10h1v1h-1zM14 10h1v1h-1zM1 11h1v1h-1zM14 11h1v1h-1z\"/><path fill=\"#fffdf7\" d=\"M2 3h12v1h-12zM2 4h2v1h-2zM8 4h6v1h-6zM2 5h12v1h-12zM2 6h2v1h-2zM7 6h2v1h-2zM11 6h3v1h-3zM2 7h6v1h-6zM9 7h1v1h-1zM11 7h3v1h-3zM2 8h2v1h-2zM7 8h2v1h-2zM12 8h2v1h-2zM2 9h12v1h-12zM2 10h2v1h-2zM8 10h2v1h-2zM13 10h1v1h-1zM2 11h12v1h-12z\"/><path fill=\"#bcd6f2\" d=\"M4 4h4v1h-4zM4 6h3v1h-3zM4 8h3v1h-3zM4 10h4v1h-4zM10 10h3v1h-3z\"/><path fill=\"#f28ca2\" d=\"M9 6h2v1h-2zM8 7h1v1h-1zM10 7h1v1h-1zM9 8h3v1h-3z\"/><path fill=\"#3f86c9\" d=\"M2 12h12v1h-12z\"/>","sleep":"<path fill=\"#7d5a24\" d=\"M5 1h2v1h-2zM4 2h1v1h-1zM7 2h1v1h-1zM3 3h1v1h-1zM7 3h1v1h-1zM2 4h1v1h-1zM6 4h1v1h-1zM1 5h1v1h-1zM6 5h1v1h-1zM1 6h1v1h-1zM6 6h1v1h-1zM1 7h1v1h-1zM6 7h1v1h-1zM1 8h1v1h-1zM7 8h1v1h-1zM1 9h1v1h-1zM7 9h1v1h-1zM1 10h1v1h-1zM8 10h3v1h-3zM13 10h1v1h-1zM2 11h1v1h-1zM11 11h2v1h-2zM14 11h1v1h-1zM2 12h1v1h-1zM13 12h1v1h-1zM3 13h2v1h-2zM12 13h1v1h-1zM5 14h2v1h-2zM9 14h3v1h-3zM7 15h2v1h-2z\"/><path fill=\"#f7cb58\" d=\"M5 2h2v1h-2zM4 3h3v1h-3zM3 4h3v1h-3zM2 5h4v1h-4zM2 6h4v1h-4zM2 7h4v1h-4zM2 8h5v1h-5zM2 9h5v1h-5zM2 10h6v1h-6zM3 11h8v1h-8zM13 11h1v1h-1zM7 12h6v1h-6zM7 13h5v1h-5zM7 14h2v1h-2z\"/><path fill=\"#fff1b8\" d=\"M12 2h1v1h-1zM11 3h3v1h-3zM12 4h1v1h-1zM12 10h1v1h-1z\"/><path fill=\"#e2a93b\" d=\"M3 12h4v1h-4zM5 13h2v1h-2z\"/>","nap":"<path fill=\"#7e6fae\" d=\"M7 3h4v1h-4zM6 4h1v1h-1zM11 4h1v1h-1zM5 5h1v1h-1zM12 5h1v1h-1zM3 6h2v1h-2zM13 6h1v1h-1zM2 7h1v1h-1zM13 7h1v1h-1zM2 8h1v1h-1zM14 8h1v1h-1zM2 9h1v1h-1zM14 9h1v1h-1zM2 10h1v1h-1zM14 10h1v1h-1zM2 11h1v1h-1zM14 11h1v1h-1zM3 12h11v1h-11z\"/><path fill=\"#ffffff\" d=\"M7 4h4v1h-4zM6 5h6v1h-6zM5 6h8v1h-8zM3 7h10v1h-10zM3 8h11v1h-11zM3 9h11v1h-11zM3 10h11v1h-11z\"/><path fill=\"#dcd5f7\" d=\"M3 11h11v1h-11z\"/>","meal":"<path fill=\"#f4d7b0\" d=\"M4 0h1v1h-1zM8 0h1v1h-1zM4 1h1v1h-1zM8 1h1v1h-1zM11 1h1v1h-1zM5 2h1v1h-1zM9 2h1v1h-1z\"/><path fill=\"#7c4624\" d=\"M5 4h6v1h-6zM3 5h2v1h-2zM11 5h2v1h-2zM2 6h1v1h-1zM13 6h1v1h-1zM1 7h14v1h-14zM1 8h1v1h-1zM15 8h1v1h-1zM2 9h1v1h-1zM13 9h1v1h-1zM2 10h1v1h-1zM13 10h1v1h-1zM3 11h1v1h-1zM12 11h1v1h-1zM4 12h9v1h-9zM5 13h1v1h-1zM11 13h1v1h-1zM6 14h5v1h-5z\"/><path fill=\"#fffaf0\" d=\"M5 5h6v1h-6zM3 6h10v1h-10z\"/><path fill=\"#ee9552\" d=\"M2 8h13v1h-13zM3 9h10v1h-10z\"/><path fill=\"#d67638\" d=\"M3 10h10v1h-10zM4 11h8v1h-8zM6 13h5v1h-5z\"/>","play":"<path fill=\"#8a5c18\" d=\"M7 1h2v1h-2zM6 2h1v1h-1zM9 2h1v1h-1zM6 3h1v1h-1zM9 3h1v1h-1zM5 4h1v1h-1zM10 4h1v1h-1zM2 5h4v1h-4zM10 5h4v1h-4zM1 6h1v1h-1zM14 6h1v1h-1zM2 7h1v1h-1zM13 7h1v1h-1zM3 8h1v1h-1zM12 8h1v1h-1zM4 9h1v1h-1zM11 9h1v1h-1zM4 10h1v1h-1zM11 10h1v1h-1zM3 11h1v1h-1zM12 11h1v1h-1zM3 12h1v1h-1zM6 12h4v1h-4zM12 12h1v1h-1zM3 13h1v1h-1zM5 13h1v1h-1zM10 13h1v1h-1zM12 13h1v1h-1zM4 14h1v1h-1zM11 14h1v1h-1z\"/><path fill=\"#f8cf54\" d=\"M7 2h2v1h-2zM7 3h2v1h-2zM6 4h4v1h-4zM6 5h4v1h-4zM2 6h9v1h-9zM3 7h8v1h-8zM4 8h7v1h-7zM5 9h6v1h-6zM5 10h6v1h-6z\"/><path fill=\"#e4a830\" d=\"M11 6h3v1h-3zM11 7h2v1h-2zM11 8h1v1h-1zM4 11h8v1h-8zM4 12h2v1h-2zM10 12h2v1h-2zM4 13h1v1h-1zM11 13h1v1h-1z\"/>","break":"<path fill=\"#8e3a52\" d=\"M2 1h4v1h-4zM10 1h4v1h-4zM1 2h1v1h-1zM6 2h1v1h-1zM9 2h1v1h-1zM14 2h1v1h-1zM0 3h1v1h-1zM7 3h2v1h-2zM14 3h1v1h-1zM0 4h1v1h-1zM14 4h1v1h-1zM0 5h1v1h-1zM14 5h1v1h-1zM0 6h1v1h-1zM14 6h1v1h-1zM1 7h1v1h-1zM13 7h1v1h-1zM2 8h1v1h-1zM12 8h1v1h-1zM3 9h1v1h-1zM11 9h1v1h-1zM4 10h1v1h-1zM10 10h1v1h-1zM5 11h1v1h-1zM9 11h1v1h-1zM6 12h1v1h-1zM8 12h1v1h-1zM7 13h1v1h-1z\"/><path fill=\"#f58ba4\" d=\"M2 2h4v1h-4zM10 2h4v1h-4zM1 3h1v1h-1zM3 3h4v1h-4zM9 3h4v1h-4zM1 4h1v1h-1zM3 4h10v1h-10zM1 5h12v1h-12zM1 6h12v1h-12zM2 7h10v1h-10zM3 8h8v1h-8zM4 9h6v1h-6zM5 10h4v1h-4zM6 11h2v1h-2z\"/><path fill=\"#ffd6e2\" d=\"M2 3h1v1h-1zM2 4h1v1h-1z\"/><path fill=\"#de6485\" d=\"M13 3h1v1h-1zM13 4h1v1h-1zM13 5h1v1h-1zM13 6h1v1h-1zM12 7h1v1h-1zM11 8h1v1h-1zM10 9h1v1h-1zM9 10h1v1h-1zM8 11h1v1h-1zM7 12h1v1h-1z\"/>","life":"<path fill=\"#3d6f37\" d=\"M10 2h2v1h-2zM7 3h3v1h-3zM12 3h1v1h-1zM6 4h1v1h-1zM13 4h1v1h-1zM5 5h1v1h-1zM13 5h1v1h-1zM4 6h1v1h-1zM12 6h1v1h-1zM4 7h1v1h-1zM12 7h1v1h-1zM4 8h1v1h-1zM12 8h1v1h-1zM3 9h1v1h-1zM11 9h1v1h-1zM3 10h1v1h-1zM10 10h1v1h-1zM4 11h1v1h-1zM7 11h3v1h-3zM3 12h1v1h-1zM5 12h2v1h-2zM2 13h1v1h-1zM1 14h2v1h-2z\"/><path fill=\"#7bc768\" d=\"M10 3h2v1h-2zM7 4h4v1h-4zM12 4h1v1h-1zM6 5h4v1h-4zM11 5h2v1h-2zM5 6h4v1h-4zM10 6h2v1h-2zM5 7h3v1h-3zM9 7h3v1h-3zM5 8h2v1h-2zM8 8h4v1h-4zM4 9h2v1h-2zM7 9h4v1h-4zM4 10h1v1h-1zM6 10h4v1h-4zM5 11h2v1h-2z\"/><path fill=\"#c8f0b6\" d=\"M11 4h1v1h-1zM10 5h1v1h-1zM9 6h1v1h-1zM8 7h1v1h-1zM7 8h1v1h-1zM6 9h1v1h-1zM5 10h1v1h-1z\"/>","task":"<path fill=\"#3d5570\" d=\"M4 0h8v1h-8zM4 1h1v1h-1zM11 1h1v1h-1zM4 2h1v1h-1zM11 2h1v1h-1zM1 3h4v1h-4zM11 3h4v1h-4zM1 4h1v1h-1zM4 4h8v1h-8zM14 4h1v1h-1zM1 5h1v1h-1zM14 5h1v1h-1zM1 6h1v1h-1zM14 6h1v1h-1zM1 7h1v1h-1zM14 7h1v1h-1zM1 8h1v1h-1zM14 8h1v1h-1zM1 9h1v1h-1zM14 9h1v1h-1zM1 10h1v1h-1zM14 10h1v1h-1zM1 11h1v1h-1zM14 11h1v1h-1zM1 12h1v1h-1zM14 12h1v1h-1zM1 13h1v1h-1zM14 13h1v1h-1zM1 14h1v1h-1zM14 14h1v1h-1zM1 15h14v1h-14z\"/><path fill=\"#fffdf7\" d=\"M5 1h6v1h-6zM4 5h8v1h-8zM4 6h1v1h-1zM11 6h1v1h-1zM4 7h8v1h-8zM4 8h8v1h-8zM4 9h1v1h-1zM11 9h1v1h-1zM4 10h4v1h-4zM11 10h1v1h-1zM4 11h1v1h-1zM6 11h1v1h-1zM8 11h4v1h-4zM4 12h2v1h-2zM7 12h5v1h-5zM4 13h8v1h-8z\"/><path fill=\"#d99a52\" d=\"M5 2h6v1h-6zM5 3h6v1h-6zM2 4h2v1h-2zM12 4h2v1h-2zM2 5h2v1h-2zM12 5h2v1h-2zM2 6h2v1h-2zM12 6h2v1h-2zM2 7h2v1h-2zM12 7h2v1h-2zM2 8h2v1h-2zM12 8h2v1h-2zM2 9h2v1h-2zM12 9h2v1h-2zM2 10h2v1h-2zM12 10h2v1h-2zM2 11h2v1h-2zM12 11h2v1h-2zM2 12h2v1h-2zM12 12h2v1h-2zM2 13h2v1h-2zM12 13h2v1h-2zM2 14h12v1h-12z\"/><path fill=\"#c4d9ec\" d=\"M5 6h6v1h-6zM5 9h6v1h-6z\"/><path fill=\"#45ad7e\" d=\"M8 10h3v1h-3zM5 11h1v1h-1zM7 11h1v1h-1zM6 12h1v1h-1z\"/>","clock":"<path fill=\"#6e4d24\" d=\"M5 1h6v1h-6zM3 2h2v1h-2zM11 2h2v1h-2zM2 3h1v1h-1zM13 3h1v1h-1zM2 4h1v1h-1zM13 4h1v1h-1zM1 5h1v1h-1zM14 5h1v1h-1zM1 6h1v1h-1zM14 6h1v1h-1zM1 7h1v1h-1zM14 7h1v1h-1zM1 8h1v1h-1zM14 8h1v1h-1zM1 9h1v1h-1zM14 9h1v1h-1zM1 10h1v1h-1zM14 10h1v1h-1zM2 11h1v1h-1zM13 11h1v1h-1zM2 12h1v1h-1zM13 12h1v1h-1zM3 13h2v1h-2zM11 13h2v1h-2zM5 14h6v1h-6z\"/><path fill=\"#f7cb58\" d=\"M5 2h6v1h-6zM4 3h2v1h-2zM10 3h2v1h-2zM3 4h2v1h-2zM11 4h2v1h-2zM2 5h2v1h-2zM12 5h2v1h-2zM2 6h1v1h-1zM13 6h1v1h-1zM2 7h1v1h-1zM13 7h1v1h-1zM2 8h1v1h-1zM13 8h1v1h-1zM2 9h1v1h-1zM13 9h1v1h-1zM2 10h2v1h-2zM12 10h2v1h-2zM3 11h2v1h-2zM11 11h2v1h-2zM4 12h2v1h-2zM10 12h2v1h-2zM5 13h6v1h-6z\"/><path fill=\"#fffdf7\" d=\"M3 3h1v1h-1zM6 3h4v1h-4zM12 3h1v1h-1zM5 4h3v1h-3zM9 4h2v1h-2zM4 5h4v1h-4zM9 5h3v1h-3zM3 6h5v1h-5zM9 6h4v1h-4zM3 7h5v1h-5zM9 7h4v1h-4zM3 8h5v1h-5zM11 8h2v1h-2zM3 9h10v1h-10zM4 10h8v1h-8zM5 11h6v1h-6zM3 12h1v1h-1zM6 12h4v1h-4zM12 12h1v1h-1z\"/><path fill=\"#4d3720\" d=\"M8 4h1v1h-1zM8 5h1v1h-1zM8 6h1v1h-1zM8 7h1v1h-1zM8 8h3v1h-3z\"/>","trophy":"<path fill=\"#75511d\" d=\"M2 1h12v1h-12zM0 2h3v1h-3zM14 2h2v1h-2zM0 3h1v1h-1zM2 3h1v1h-1zM13 3h1v1h-1zM15 3h1v1h-1zM0 4h3v1h-3zM13 4h3v1h-3zM2 5h1v1h-1zM13 5h1v1h-1zM2 6h1v1h-1zM13 6h1v1h-1zM3 7h1v1h-1zM12 7h1v1h-1zM4 8h1v1h-1zM11 8h1v1h-1zM5 9h1v1h-1zM9 9h1v1h-1zM5 10h1v1h-1zM9 10h1v1h-1zM4 11h2v1h-2zM8 11h2v1h-2zM3 12h1v1h-1zM10 12h1v1h-1zM2 13h1v1h-1zM11 13h1v1h-1zM2 14h10v1h-10z\"/><path fill=\"#f7c94e\" d=\"M3 2h1v1h-1zM6 2h8v1h-8zM4 3h1v1h-1zM6 3h5v1h-5zM3 4h1v1h-1zM5 4h6v1h-6zM3 5h1v1h-1zM5 5h6v1h-6zM3 6h8v1h-8zM4 7h6v1h-6zM5 8h4v1h-4zM6 9h2v1h-2z\"/><path fill=\"#fff3bd\" d=\"M4 2h2v1h-2zM3 3h1v1h-1zM5 3h1v1h-1zM4 4h1v1h-1zM4 5h1v1h-1z\"/><path fill=\"#df9f2c\" d=\"M11 3h2v1h-2zM11 4h2v1h-2zM11 5h2v1h-2zM11 6h2v1h-2zM10 7h2v1h-2zM9 8h2v1h-2zM8 9h1v1h-1zM6 10h3v1h-3zM6 11h2v1h-2zM4 12h6v1h-6zM3 13h8v1h-8z\"/>","chart":"<path fill=\"#6b4e32\" d=\"M6 2h4v1h-4zM6 3h1v1h-1zM9 3h1v1h-1zM2 4h4v1h-4zM7 4h1v1h-1zM9 4h1v1h-1zM11 4h3v1h-3zM2 5h1v1h-1zM5 5h1v1h-1zM7 5h1v1h-1zM9 5h1v1h-1zM11 5h1v1h-1zM13 5h1v1h-1zM2 6h1v1h-1zM5 6h1v1h-1zM7 6h1v1h-1zM9 6h1v1h-1zM11 6h1v1h-1zM13 6h1v1h-1zM1 7h2v1h-2zM5 7h3v1h-3zM9 7h3v1h-3zM13 7h3v1h-3zM1 8h1v1h-1zM6 8h1v1h-1zM8 8h1v1h-1zM15 8h1v1h-1zM1 9h1v1h-1zM6 9h1v1h-1zM8 9h1v1h-1zM15 9h1v1h-1zM1 10h1v1h-1zM15 10h1v1h-1zM1 11h1v1h-1zM15 11h1v1h-1zM1 12h1v1h-1zM15 12h1v1h-1zM1 13h15v1h-15z\"/><path fill=\"#f7c94e\" d=\"M7 3h2v1h-2zM8 4h1v1h-1zM8 5h1v1h-1zM8 6h1v1h-1zM8 7h1v1h-1zM7 8h1v1h-1zM7 9h1v1h-1z\"/><path fill=\"#f38fa4\" d=\"M3 5h2v1h-2zM3 6h2v1h-2zM3 7h2v1h-2zM2 8h4v1h-4zM2 9h4v1h-4zM2 10h7v1h-7zM2 11h7v1h-7zM2 12h7v1h-7z\"/><path fill=\"#76c7a6\" d=\"M12 5h1v1h-1zM12 6h1v1h-1zM12 7h1v1h-1zM9 8h6v1h-6zM9 9h6v1h-6zM9 10h6v1h-6zM9 11h6v1h-6zM9 12h6v1h-6z\"/>","bag":"<path fill=\"#7d3d50\" d=\"M5 0h6v1h-6zM4 1h1v1h-1zM11 1h1v1h-1zM4 2h1v1h-1zM6 2h1v1h-1zM9 2h1v1h-1zM11 2h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM9 3h1v1h-1zM11 3h3v1h-3zM1 4h1v1h-1zM14 4h1v1h-1zM1 5h1v1h-1zM14 5h1v1h-1zM1 6h1v1h-1zM14 6h1v1h-1zM1 7h1v1h-1zM14 7h1v1h-1zM1 8h1v1h-1zM4 8h8v1h-8zM14 8h1v1h-1zM1 9h1v1h-1zM4 9h1v1h-1zM11 9h1v1h-1zM14 9h1v1h-1zM1 10h1v1h-1zM4 10h1v1h-1zM6 10h1v1h-1zM9 10h1v1h-1zM12 10h1v1h-1zM14 10h1v1h-1zM1 11h1v1h-1zM4 11h1v1h-1zM6 11h1v1h-1zM9 11h1v1h-1zM12 11h1v1h-1zM14 11h1v1h-1zM1 12h1v1h-1zM4 12h1v1h-1zM11 12h1v1h-1zM14 12h1v1h-1zM1 13h14v1h-14z\"/><path fill=\"#f4a4b8\" d=\"M5 1h6v1h-6zM5 2h1v1h-1zM10 2h1v1h-1zM5 3h1v1h-1zM10 3h1v1h-1zM2 4h12v1h-12zM2 5h1v1h-1zM5 5h6v1h-6zM12 5h2v1h-2zM2 6h12v1h-12zM3 7h10v1h-10zM2 8h2v1h-2zM12 8h2v1h-2zM2 9h2v1h-2zM5 9h6v1h-6zM12 9h2v1h-2zM2 10h2v1h-2zM5 10h1v1h-1zM10 10h2v1h-2zM13 10h1v1h-1zM2 11h2v1h-2zM5 11h1v1h-1zM10 11h2v1h-2zM13 11h1v1h-1zM3 12h1v1h-1zM5 12h6v1h-6z\"/><path fill=\"#ffdbe5\" d=\"M3 5h2v1h-2zM11 5h1v1h-1zM7 10h2v1h-2zM7 11h2v1h-2z\"/><path fill=\"#df7f99\" d=\"M2 7h1v1h-1zM13 7h1v1h-1zM2 12h1v1h-1zM12 12h2v1h-2z\"/>","bolt":"<path fill=\"#7a5319\" d=\"M8 0h4v1h-4zM7 1h1v1h-1zM11 1h1v1h-1zM6 2h1v1h-1zM12 2h1v1h-1zM5 3h1v1h-1zM11 3h1v1h-1zM4 4h1v1h-1zM11 4h1v1h-1zM3 5h3v1h-3zM11 5h4v1h-4zM2 6h1v1h-1zM14 6h1v1h-1zM1 7h1v1h-1zM14 7h1v1h-1zM1 8h5v1h-5zM13 8h1v1h-1zM5 9h1v1h-1zM12 9h1v1h-1zM4 10h1v1h-1zM11 10h1v1h-1zM3 11h1v1h-1zM10 11h1v1h-1zM2 12h1v1h-1zM9 12h1v1h-1zM2 13h1v1h-1zM7 13h1v1h-1zM2 14h1v1h-1zM5 14h1v1h-1zM3 15h2v1h-2z\"/><path fill=\"#f8cd4b\" d=\"M8 1h3v1h-3zM7 2h2v1h-2zM10 2h2v1h-2zM6 3h3v1h-3zM10 3h1v1h-1zM5 4h4v1h-4zM10 4h1v1h-1zM6 5h5v1h-5zM3 6h11v1h-11zM2 7h1v1h-1zM7 7h7v1h-7zM6 8h7v1h-7zM6 9h6v1h-6zM5 10h6v1h-6zM4 11h5v1h-5zM3 12h4v1h-4zM3 13h2v1h-2z\"/><path fill=\"#fff4bd\" d=\"M9 2h1v1h-1zM9 3h1v1h-1zM9 4h1v1h-1z\"/><path fill=\"#e2a32c\" d=\"M3 7h4v1h-4zM9 11h1v1h-1zM7 12h2v1h-2zM5 13h2v1h-2zM3 14h2v1h-2z\"/>","food":"<path fill=\"#8a2c42\" d=\"M7 0h2v1h-2zM6 1h1v1h-1zM9 1h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM9 2h1v1h-1zM11 2h3v1h-3zM1 3h1v1h-1zM5 3h2v1h-2zM8 3h2v1h-2zM11 3h1v1h-1zM14 3h1v1h-1zM2 4h1v1h-1zM13 4h1v1h-1zM3 5h2v1h-2zM11 5h2v1h-2zM3 6h1v1h-1zM12 6h1v1h-1zM2 7h1v1h-1zM13 7h1v1h-1zM2 8h1v1h-1zM13 8h1v1h-1zM2 9h1v1h-1zM13 9h1v1h-1zM3 10h1v1h-1zM13 10h1v1h-1zM3 11h1v1h-1zM13 11h1v1h-1zM4 12h1v1h-1zM12 12h1v1h-1zM5 13h3v1h-3zM9 13h3v1h-3z\"/><path fill=\"#6cc060\" d=\"M7 1h2v1h-2zM7 2h2v1h-2zM2 3h3v1h-3zM7 3h1v1h-1zM10 3h1v1h-1zM12 3h2v1h-2zM3 4h10v1h-10zM5 5h6v1h-6z\"/><path fill=\"#f2647c\" d=\"M4 6h3v1h-3zM8 6h4v1h-4zM3 7h1v1h-1zM5 7h7v1h-7zM3 8h4v1h-4zM8 8h5v1h-5zM3 9h1v1h-1zM5 9h5v1h-5zM11 9h2v1h-2zM4 10h6v1h-6zM11 10h2v1h-2zM4 11h1v1h-1zM6 11h3v1h-3zM11 11h2v1h-2zM7 12h2v1h-2zM11 12h1v1h-1z\"/><path fill=\"#ffe5ec\" d=\"M7 6h1v1h-1zM4 7h1v1h-1zM12 7h1v1h-1zM7 8h1v1h-1zM4 9h1v1h-1zM10 9h1v1h-1zM10 10h1v1h-1z\"/><path fill=\"#d94764\" d=\"M5 11h1v1h-1zM9 11h2v1h-2zM5 12h2v1h-2zM9 12h2v1h-2zM8 13h1v1h-1z\"/>","sprout":"<path fill=\"#3d6f37\" d=\"M1 1h4v1h-4zM11 1h4v1h-4zM0 2h1v1h-1zM5 2h1v1h-1zM10 2h1v1h-1zM15 2h1v1h-1zM0 3h1v1h-1zM6 3h1v1h-1zM9 3h1v1h-1zM15 3h1v1h-1zM0 4h1v1h-1zM6 4h2v1h-2zM9 4h1v1h-1zM15 4h1v1h-1zM1 5h1v1h-1zM7 5h2v1h-2zM15 5h1v1h-1zM2 6h1v1h-1zM14 6h1v1h-1zM3 7h2v1h-2zM12 7h2v1h-2zM6 8h1v1h-1zM10 8h1v1h-1zM6 9h1v1h-1zM9 9h1v1h-1zM7 10h1v1h-1zM9 10h1v1h-1zM4 14h8v1h-8z\"/><path fill=\"#78c468\" d=\"M1 2h4v1h-4zM11 2h4v1h-4zM1 3h1v1h-1zM3 3h3v1h-3zM10 3h2v1h-2zM13 3h2v1h-2zM1 4h2v1h-2zM4 4h2v1h-2zM10 4h2v1h-2zM13 4h1v1h-1zM2 5h5v1h-5zM9 5h1v1h-1zM11 5h2v1h-2zM3 6h10v1h-10zM5 7h5v1h-5zM7 8h3v1h-3zM8 9h1v1h-1zM8 10h1v1h-1z\"/><path fill=\"#d0f4be\" d=\"M2 3h1v1h-1zM12 3h1v1h-1zM3 4h1v1h-1zM12 4h1v1h-1zM10 5h1v1h-1z\"/><path fill=\"#58a34b\" d=\"M14 4h1v1h-1zM13 5h2v1h-2zM13 6h1v1h-1zM10 7h2v1h-2zM7 9h1v1h-1z\"/><path fill=\"#9b6a42\" d=\"M4 11h8v1h-8zM2 12h12v1h-12zM2 13h12v1h-12z\"/>","friends":"<path fill=\"#6f3f63\" d=\"M1 3h3v1h-3zM6 3h4v1h-4zM12 3h4v1h-4zM0 4h1v1h-1zM4 4h3v1h-3zM10 4h2v1h-2zM5 5h1v1h-1zM11 5h1v1h-1zM12 6h1v1h-1zM12 7h1v1h-1zM12 8h1v1h-1zM11 9h1v1h-1zM0 10h1v1h-1zM10 10h1v1h-1zM15 10h1v1h-1zM1 11h1v1h-1zM9 11h1v1h-1zM14 11h1v1h-1zM2 12h1v1h-1zM8 12h1v1h-1zM12 12h2v1h-2zM3 13h1v1h-1zM7 13h1v1h-1zM9 13h1v1h-1zM11 13h1v1h-1zM4 14h1v1h-1zM6 14h1v1h-1zM10 14h1v1h-1zM5 15h1v1h-1z\"/><path fill=\"#f794b0\" d=\"M1 4h3v1h-3zM7 4h3v1h-3zM0 5h5v1h-5zM6 5h3v1h-3zM10 5h1v1h-1zM0 6h4v1h-4zM5 6h3v1h-3zM9 6h1v1h-1zM11 6h1v1h-1zM0 7h3v1h-3zM4 7h8v1h-8zM0 8h3v1h-3zM4 8h8v1h-8zM0 9h11v1h-11zM1 10h9v1h-9zM2 11h7v1h-7zM3 12h5v1h-5zM4 13h3v1h-3zM5 14h1v1h-1z\"/><path fill=\"#b48ee8\" d=\"M12 4h4v1h-4zM12 5h4v1h-4zM13 6h3v1h-3zM13 7h3v1h-3zM13 8h3v1h-3zM12 9h4v1h-4zM11 10h4v1h-4zM10 11h4v1h-4zM9 12h3v1h-3zM10 13h1v1h-1z\"/><path fill=\"#ffe3ec\" d=\"M9 5h1v1h-1zM4 6h1v1h-1zM8 6h1v1h-1zM10 6h1v1h-1zM3 7h1v1h-1zM3 8h1v1h-1z\"/>","coin":"<path fill=\"#7a551b\" d=\"M5 1h6v1h-6zM3 2h2v1h-2zM11 2h2v1h-2zM2 3h1v1h-1zM13 3h1v1h-1zM2 4h1v1h-1zM7 4h2v1h-2zM13 4h1v1h-1zM1 5h1v1h-1zM6 5h1v1h-1zM9 5h1v1h-1zM14 5h1v1h-1zM1 6h1v1h-1zM5 6h1v1h-1zM10 6h1v1h-1zM14 6h1v1h-1zM1 7h1v1h-1zM4 7h1v1h-1zM11 7h1v1h-1zM14 7h1v1h-1zM1 8h1v1h-1zM5 8h1v1h-1zM10 8h1v1h-1zM14 8h1v1h-1zM1 9h1v1h-1zM5 9h1v1h-1zM10 9h1v1h-1zM14 9h1v1h-1zM1 10h1v1h-1zM5 10h1v1h-1zM7 10h2v1h-2zM10 10h1v1h-1zM14 10h1v1h-1zM2 11h1v1h-1zM6 11h1v1h-1zM9 11h1v1h-1zM13 11h1v1h-1zM2 12h1v1h-1zM13 12h1v1h-1zM3 13h2v1h-2zM11 13h2v1h-2zM5 14h6v1h-6z\"/><path fill=\"#f8cf58\" d=\"M5 2h6v1h-6zM3 3h10v1h-10zM3 4h4v1h-4zM9 4h4v1h-4zM2 5h4v1h-4zM10 5h4v1h-4zM2 6h3v1h-3zM11 6h3v1h-3zM2 7h2v1h-2zM12 7h2v1h-2zM2 8h3v1h-3zM11 8h3v1h-3zM2 9h3v1h-3zM11 9h3v1h-3zM2 10h3v1h-3zM3 11h3v1h-3zM3 12h2v1h-2z\"/><path fill=\"#fff3bd\" d=\"M7 5h2v1h-2zM6 6h4v1h-4zM5 7h6v1h-6zM6 8h4v1h-4zM6 9h4v1h-4zM6 10h1v1h-1zM9 10h1v1h-1z\"/><path fill=\"#e0a32f\" d=\"M11 10h3v1h-3zM7 11h2v1h-2zM10 11h3v1h-3zM5 12h8v1h-8zM5 13h6v1h-6z\"/>","paw":"<path fill=\"#9b5a48\" d=\"M5 1h2v1h-2zM9 1h2v1h-2zM4 2h1v1h-1zM7 2h2v1h-2zM11 2h1v1h-1zM2 3h3v1h-3zM7 3h1v1h-1zM11 3h3v1h-3zM1 4h1v1h-1zM4 4h1v1h-1zM7 4h2v1h-2zM11 4h1v1h-1zM14 4h1v1h-1zM0 5h1v1h-1zM4 5h3v1h-3zM9 5h3v1h-3zM14 5h1v1h-1zM1 6h1v1h-1zM4 6h1v1h-1zM6 6h4v1h-4zM11 6h1v1h-1zM14 6h1v1h-1zM2 7h4v1h-4zM10 7h1v1h-1zM12 7h2v1h-2zM3 8h1v1h-1zM11 8h1v1h-1zM3 9h1v1h-1zM12 9h1v1h-1zM2 10h1v1h-1zM12 10h1v1h-1zM3 11h1v1h-1zM12 11h1v1h-1zM3 12h1v1h-1zM12 12h1v1h-1zM4 13h2v1h-2zM10 13h2v1h-2zM6 14h4v1h-4z\"/><path fill=\"#f4a7b8\" d=\"M5 2h2v1h-2zM9 2h2v1h-2zM5 3h2v1h-2zM8 3h3v1h-3zM2 4h2v1h-2zM5 4h2v1h-2zM9 4h2v1h-2zM12 4h2v1h-2zM1 5h3v1h-3zM12 5h2v1h-2zM2 6h2v1h-2zM12 6h2v1h-2zM6 7h4v1h-4zM4 8h7v1h-7zM4 9h8v1h-8zM3 10h9v1h-9zM4 11h8v1h-8zM4 12h8v1h-8zM6 13h4v1h-4z\"/>"};
function pxArtSvg(name,cls=""){const inner=PX_ART_SVG[name]||PX_ART_SVG.task||"";return `<svg class="pk-svg ${cls}" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">${inner}</svg>`}
function planKindIcon(kind){return pxArtSvg(kind,"pk-svg")}
function planPixelBuntingSvg(){
 const cols=['#f5a4b8','#f7cb5d','#83ccb0','#94c3ee','#c6aef0','#f6b383'];let line='',flags='';
 for(let i=0;i<20;i++){const x=i*30,y=3+Math.round(Math.sin(i/19*Math.PI)*5);line+=`<rect x="${x}" y="${y}" width="4" height="2" fill="#c9ab7d"/>`}
 for(let i=0;i<15;i++){const x=14+i*40,y=5+Math.round(Math.sin((i+.5)/14.6*Math.PI)*5),c=cols[i%cols.length];
  flags+=`<rect x="${x}" y="${y}" width="18" height="4" fill="${c}"/><rect x="${x+2}" y="${y+4}" width="14" height="3" fill="${c}"/><rect x="${x+4}" y="${y+7}" width="10" height="3" fill="${c}"/><rect x="${x+6}" y="${y+10}" width="6" height="3" fill="${c}"/><rect x="${x+8}" y="${y+13}" width="2" height="2" fill="${c}"/>`}
 return `<svg class="plan-bunting-svg" viewBox="0 0 600 22" shape-rendering="crispEdges" aria-hidden="true">${line}${flags}</svg>`;
}
const planSampleText=`# 高效学习一日规划\n\n| 时间 | 任务 |\n| --- | --- |\n| 07:30-08:00 | 起床、洗漱、早餐 |\n| 08:00-09:00 | 英语晨读：核心词汇与课文朗读 |\n| 09:00-10:30 | 学习时段 A：数学重点难点与错题复盘 |\n| 10:30-10:45 | 休息、远眺 |\n| 10:45-12:15 | 学习时段 B：专业课理解与例题练习 |\n| 12:15-13:15 | 午饭、散步、自由活动 |\n| 13:15-14:15 | 午睡 |\n| 14:30-16:00 | 学习时段 C：第二科目专项练习 |\n| 16:00-16:30 | 休息、零食 |\n| 16:30-17:30 | 学习时段 D：英语阅读与长难句 |\n| 17:30-19:00 | 晚饭、运动、洗漱 |\n| 19:00-20:30 | 学习时段 E：巩固与错题整理 |\n| 20:30-21:30 | 自由娱乐：听音乐或轻松游戏 |\n| 23:00-07:30 | 夜间睡眠 |`;
function planInputTime(m){m=((m%1440)+1440)%1440;return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')}
function planTimeText(m){const v=Number(m);if(!Number.isFinite(v))return'待定';const next=v>=1440,h=(v%1440),hh=String(Math.floor(h/60)).padStart(2,'0'),mm=String(Math.floor(h%60)).padStart(2,'0');return `${next?'次日':''}${hh}:${mm}`}
function planHourText(minutes){return `${(minutes/60).toFixed(1).replace('.0','')}h`}
function activePlan(){const ps=Array.isArray(d?.plans)?d.plans:[],p=ps.find(x=>x&&x.id===d.activePlan)||null;if(p)p.items=planItemsOf(p);return p}
function planItemWindow(it){let st=Number(it.start)||0,e=Number(it.end)||0;while(e<=st)e+=1440;return[st,e]}
function planItemStatus(it,nowMin=new Date().getHours()*60+new Date().getMinutes()){
 const[st,e]=planItemWindow(it);
 if((nowMin>=st&&nowMin<e)||(nowMin+1440>=st&&nowMin+1440<e))return'now';
 return st>=nowMin?'next':'past';
}
function planNowSplit(items,nowMin=new Date().getHours()*60+new Date().getMinutes()){items=Array.isArray(items)?items.filter(t=>t&&typeof t==='object'):[];
 const cur=items.filter(t=>planItemStatus(t,nowMin)==='now');
 const next=items.filter(t=>!cur.includes(t)).map(t=>({it:t,dly:(t.start-nowMin+1440)%1440})).sort((a,b)=>a.dly-b.dly||a.it.start-b.it.start).map(x=>x.it);
 return{cur,next};
}
function planSlotProgress(it,nowMin){
 const[st,e]=planItemWindow(it);let rel=nowMin;if(rel<st&&rel+1440<e)rel+=1440;
 return Math.max(0,Math.min(100,Math.round((rel-st)/Math.max(1,e-st)*100)));
}
function planCheckMiniHtml(it,dateStr,isNow=false){
 const done=planMarksOf(dateStr).includes(it.id),meta=planKinds[it.kind]||planKinds.task;
 return `<label class="fg-task-item kind-${esc(it.kind)} ${done?'done':''} ${isNow?'is-now':''}"><input type="checkbox" data-plan-check="${esc(it.id)}" data-plan-date="${dateStr}" ${done?'checked':''} aria-label="完成${esc(it.title)}"><span class="fg-kind">${meta.icon}</span><span class="fg-task-txt"><b title="${esc(it.title)}">${esc(it.title)}</b><small>${planTimeText(it.start)} – ${planTimeText(it.end)}${done?' · 已打卡':''}</small></span></label>`;
}
function fgNowBoxHtml(){
 const plan=activePlan(),todayKey=isoDayKey(),now=new Date(),hm=String(now.getHours()).padStart(2,'0')+':'+String(now.getMinutes()).padStart(2,'0');
 if(!plan)return `<div class="fg-now-empty"><p class="muted">还没有学习计划，去导入一份或新增安排吧。</p><button type="button" class="soft fg-go-plan" data-page="tasks">去制定今日计划 →</button></div>`;
 const{cur,next}=planNowSplit(plan.items),marks=planMarksOf(todayKey),nextRows=next.filter(t=>!marks.includes(t.id)).slice(0,2);
 const nextOne=next[0],upTxt=nextOne?`下一项 ${planTimeText(nextOne.start)} · ${esc(nextOne.title)}`:'今天稍后暂无其他安排';
 return `<div class="fg-now-top"><span class="fg-clock-lab"><i class="pnp-dot"></i>${hm} 当前时刻</span><small title="${upTxt}">${upTxt}</small></div>
 ${cur.length?`<div class="fg-sec-label">正在进行的计划</div>${cur.slice(0,2).map(it=>planCheckMiniHtml(it,todayKey,true)).join('')}`:`<div class="fg-now-idle">当前时段没有排程任务${nextOne?'，下一项在 '+planTimeText(nextOne.start):''}</div>`}
 ${nextRows.length?`<div class="fg-sec-label muted-label">接下来</div>${nextRows.map(it=>planCheckMiniHtml(it,todayKey,false)).join('')}`:''}`;
}
function focusPlanDone(){const plan=activePlan(),marks=planMarksOf(isoDayKey());return plan?`${plan.items.filter(t=>marks.includes(t.id)).length} / ${plan.items.length}`:'0 / 0'}
function focusGoalCardHtml(gp){
 const plan=activePlan(),marks=planMarksOf(isoDayKey()),total=plan?plan.items.length:0,done=plan?plan.items.filter(t=>marks.includes(t.id)).length:0,pp=total?Math.round(done/total*100):0,todayMin=Math.floor(today()/60);
 return `<section class="panel goal-plan-card"><div class="panel-head"><h3>◎ 今日目标</h3><button class="link" data-action="editGoal">编辑</button></div><div class="goal-line"><span>专注学习 ${safeGoal()} 分钟</span><b>${gp}%</b></div><div class="progress"><i style="width:${gp}%"></i></div><small class="goal-sub">今日已专注 ${todayMin} / ${safeGoal()} 分钟</small><div class="fg-plan-line"><span>今日计划完成</span><b>${total?`${done} / ${total}`:'未制定'}</b></div><div class="progress fg-plan-bar"><i style="width:${pp}%"></i></div><div id="fgNowBox" class="fg-now-box">${fgNowBoxHtml()}</div><button class="link fg-more-link" data-page="tasks">查看学习计划 →</button></section>`;
}
let lastPlanClockMin=Math.floor(Date.now()/60000);
function refreshPlanTimeViews(){
 const m=Math.floor(Date.now()/60000);if(m===lastPlanClockMin)return;lastPlanClockMin=m;
 if(!d||typeof busy!=='undefined'&&busy||$('modal')?.open)return;
 if(page==='focus'){const box=$('fgNowBox');if(box)box.innerHTML=fgNowBoxHtml()}
 else if(page==='tasks'){const board=document.querySelector('.plan-board'),plan=activePlan();if(board&&plan){const html=planBoardHtml(plan);if(typeof html==='string'&&html.trim().startsWith('<section'))board.outerHTML=html}}
}
function showGoalEditor(){
 const dlg=$('modal');dlg.classList.remove('care-dialog','resource-dialog');delete dlg.dataset.resource;delete dlg.dataset.petId;
 $('modalContent').innerHTML=`<form id="goalEditForm" class="plan-editor goal-editor"><div class="dialog-hero"><div><div class="eyebrow">DAILY FOCUS GOAL</div><h2>编辑今日专注目标</h2><p>专注目标按当天学习时长自动统计，计划打卡进度来自你的「学习计划」。</p></div><button type="button" class="dialog-close" data-action="close" aria-label="关闭">×</button></div><div class="plan-editor-body"><label>每日专注目标（分钟）<input id="goalEditInput" name="goal" type="number" min="1" max="1440" required value="${d.goal}"></label><div class="goal-presets"><span>快捷选择：</span><button type="button" data-goal-preset="30">30 分</button><button type="button" data-goal-preset="60">60 分</button><button type="button" data-goal-preset="90">90 分</button><button type="button" data-goal-preset="120">120 分</button></div></div><div class="dialog-footer"><button type="button" class="outline" data-action="close">取消</button><button type="submit" class="primary">保存目标</button></div></form>`;
 $('goalEditForm').querySelectorAll('[data-goal-preset]').forEach(b=>b.onclick=()=>{$('goalEditInput').value=b.dataset.goalPreset});
 $('goalEditForm').onsubmit=ev=>{ev.preventDefault();const val=Math.max(1,Math.min(1440,Math.round(Number(new FormData(ev.currentTarget).get('goal'))||60)));run(async()=>{await act('goal',val);dlg.close();render()})};
 if(!dlg.open)dlg.showModal();
}
function shiftPlanDate(delta){const dt=new Date(planDate+'T12:00:00');dt.setDate(dt.getDate()+delta);planDate=isoDayKey(dt)}
function showPlanCelebration(){
 document.getElementById('planCelebration')?.remove();const layer=document.createElement('div');layer.id='planCelebration';layer.className='plan-celebration';layer.setAttribute('role','dialog');layer.setAttribute('aria-modal','true');layer.setAttribute('aria-label','今日计划全部完成');
 const colors=['#e85c78','#f6c84b','#6dbb9c','#6b9ee8','#b58add','#f29ab2'],confetti=Array.from({length:46},(_,i)=>`<i class="plan-confetti" style="--x:${(i*37)%101}%;--delay:${(i%13)*.13}s;--c:${colors[i%colors.length]};--r:${i*29%180}deg"></i>`).join('');
 const paw='<svg viewBox="0 0 32 32" aria-hidden="true"><ellipse cx="16" cy="20" rx="8" ry="6"/><circle cx="7" cy="13" r="3"/><circle cx="13" cy="8" r="3"/><circle cx="20" cy="8" r="3"/><circle cx="25" cy="13" r="3"/></svg>',falls=Array.from({length:14},(_,i)=>`<b class="plan-cat-drop" style="--x:${(i*61+5)%97}%;--delay:${(i%7)*.27}s;--c:${colors[i%colors.length]}">${paw}</b>`).join('');
 const ownedPets=(d.pets||[]).filter(p=>p&&!p.archived),cur0=selected(),cur=ownedPets.find(p=>p.id===cur0?.id)||cur0||ownedPets[0];
 const candidates=[cur,...ownedPets.filter(p=>p&&p.id!==cur?.id)].filter(Boolean);
 for(const t of [0,1,6,5,2,3,4,12])if(species[t])candidates.push({type:t,name:species[t].name,outfit:'',head:''});
 const trio=[];
 for(const c of candidates){if(trio.length>=3)break;if(!trio.some(x=>Number(x.type)===Number(c.type)))trio.push(c)}
 while(trio.length<3)trio.push({type:[0,1,6][trio.length],name:species[[0,1,6][trio.length]].name});
 const ordered=[trio[1],trio[0],trio[2]],positions=['side pc-left','main pc-center','side pc-right'];
 const heart=(c)=>'<svg viewBox="0 0 11 9" shape-rendering="crispEdges" aria-hidden="true">'+[[1,0,3,1],[7,0,3,1],[0,1,5,1],[6,1,5,1],[0,2,11,2],[1,4,9,1],[2,5,7,1],[3,6,5,1],[4,7,3,1],[5,8,1,1]].map(r=>'<rect x="'+r[0]+'" y="'+r[1]+'" width="'+r[2]+'" height="'+r[3]+'" fill="'+c+'"/>').join('')+'<rect x="1" y="2" width="2" height="1" fill="#ffe1ea"/></svg>';
 const flagColors=['#f7a4bc','#f8d062','#7ec7a6','#8bb9f2','#c6a3ec','#ffbe85'];
 let flags='<path d="M0 3 Q120 19 240 11 T480 3" fill="none" stroke="#4a3f63" stroke-width="2"/>';
 for(let i=0;i<16;i++){const x=i*30+8,y=4+Math.round(Math.sin(i/15*Math.PI)*8);flags+=`<polygon points="${x},${y} ${x+16},${y} ${x+8},${y+13}" fill="${flagColors[i%flagColors.length]}"/>`}
 const bunting=`<svg class="pc-bunting" viewBox="0 0 480 30" shape-rendering="crispEdges" aria-hidden="true">${flags}</svg>`;
 const framesList=[],slotHtml=(p,cls,idx)=>{
  const fr=farmGetFrames({type:p.type,outfit:p.outfit||'',head:p.head||''}),dance=fr?.urls?.dance||[],idle=fr?.urls?.idle||[];
  const seq=dance.length?dance:idle;framesList.push(seq);
  const src=seq.length?seq[idx%seq.length]:'';
  const badge=idx===1
   ? '<svg viewBox="0 0 24 24" shape-rendering="crispEdges" aria-hidden="true"><path fill="#f2b32b" stroke="#b97a16" stroke-width="1.2" d="M12 1.5l3.1 6.4 7 .9-5.1 4.8 1.3 6.9L12 17.2l-6.3 3.3 1.3-6.9L1.9 8.8l7-.9z"/></svg>'
   : '<svg viewBox="0 0 32 32" shape-rendering="crispEdges" aria-hidden="true"><g fill="'+(idx===0?'#e56b92':'#5b87d6')+'"><ellipse cx="16" cy="21" rx="8" ry="6"/><circle cx="7" cy="13" r="3"/><circle cx="13" cy="8" r="3"/><circle cx="20" cy="8" r="3"/><circle cx="25" cy="13" r="3"/></g></svg>';
  return `<div class="pc-slot ${cls}"><div class="pc-avatar-box">${idx===1?'<i class="pc-spotlight" aria-hidden="true"></i>':''}<img src="${src}" alt="${esc(p.name)}" draggable="false">${heart(idx===1?'#ef6b8b':'#f29bb5').replace('<svg ','<svg class="pc-float-heart pc-fh-'+idx+' ')}</div><div class="pc-podium"><div class="pc-podium-cap"></div><div class="pc-podium-body"><span class="pc-podium-badge">${badge}</span></div><span class="pc-name">${idx===1?'<i class="pc-crown">★</i>':''}${esc(p.name)}</span></div></div>`;
 };
 const names=ordered.map(p=>esc(p.name)).join('、');
 layer.innerHTML=`<div class="plan-celebration-bg">${confetti}${falls}</div><div class="plan-celebration-card pc-card"><button type="button" class="pc-close" data-action="closePlanCelebration" aria-label="关闭庆祝">×</button><div class="pc-ribbon">DAILY PLAN COMPLETE · 计划全勤达成</div><h2>今天的计划全部完成啦！</h2><p class="pc-lead">一件件小事都被你认真完成了，小猫们专程来为你庆功！</p><div class="pc-stage" aria-label="${names}为你庆祝">${bunting}<div class="pc-ground"></div><div class="pc-trio">${ordered.map((p,i)=>slotHtml(p,positions[i],i)).join('')}</div></div><p class="pc-cheer-line"><b>${names}</b> 把这份好运送给你！</p><div class="pc-stamp">全勤打卡 · 小猫为你鼓掌</div><button type="button" class="primary pc-btn" data-action="closePlanCelebration">收下伙伴鼓励 ♥</button></div>`;
 document.body.appendChild(layer);layer.querySelector('.pc-btn').focus();
 let tick=1;const timer=setInterval(()=>{if(!layer.isConnected){clearInterval(timer);return}layer.querySelectorAll('.pc-avatar-box img').forEach((im,i)=>{const seq=framesList[i];if(seq&&seq.length)im.src=seq[tick%seq.length]});tick++},380);
}
async function importPlanFile(file){
 if(!file)return;const ext=(file.name.split('.').pop()||'').toLowerCase();if(!['md','markdown','txt','docx'].includes(ext))return toast('请选择 .md、.markdown、.txt 或 .docx 文件');if(file.size>4194304)return toast('文件不能超过 4 MB');
 await run(async()=>{
  let text='',docxBase64='';
  if(ext==='docx'){const dataUrl=await new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=()=>reject(Error('读取文件失败'));r.readAsDataURL(file)});docxBase64=String(dataUrl).split(',')[1]||''}
  else text=await file.text();
  await act('planImport',null,{fileName:file.name,text,docxBase64,date:planDate});render();
 });
}
function showPlanItemEditor(itemId=''){
 const plan=activePlan();if(!plan)return;const item=plan.items.find(t=>t.id===itemId),dlg=$('modal');dlg.classList.remove('care-dialog','resource-dialog');delete dlg.dataset.resource;delete dlg.dataset.petId;
 const start=item?planInputTime(item.start):'20:00',end=item?planInputTime(item.end):'21:00';
 $('modalContent').innerHTML=`<form id="planItemEditor" class="plan-editor"><div class="dialog-hero"><div><div class="eyebrow">${item?'EDIT DAILY ITEM':'NEW DAILY ITEM'}</div><h2>${item?'修改这项安排':'新增每日安排'}</h2><p>设置每天的时间、任务名称和具体要完成的内容。</p></div><button type="button" class="dialog-close" data-action="close" aria-label="关闭">×</button></div><div class="plan-editor-body"><div class="plan-editor-times"><label>开始时间<input name="start" type="time" value="${start}" required></label><label>结束时间<input name="end" type="time" value="${end}" required></label></div><label>任务名称<input name="title" maxlength="80" required value="${esc(item?.title||'')}" placeholder="例如：数学错题复盘"></label><label>具体做什么<input name="detail" maxlength="120" value="${esc(item?.detail||'')}" placeholder="例如：完成第三章错题并整理原因"></label><label>日程类型<select name="kind">${Object.entries(planKinds).map(([k,v])=>`<option value="${k}" ${(item?.kind||'study')===k?'selected':''}>${v.name}</option>`).join('')}</select></label><p class="plan-editor-note">结束时间早于开始时间时会按次日计算（例如 23:00–07:30）。修改的是每日规划模板，对所有打卡日期生效。</p></div><div class="dialog-footer"><button type="button" class="outline" data-action="close">取消</button><button type="submit" class="primary">${item?'保存修改':'添加安排'}</button></div></form>`;
 $('planItemEditor').onsubmit=ev=>{ev.preventDefault();const f=new FormData(ev.currentTarget),extra={title:f.get('title'),detail:f.get('detail'),start:f.get('start'),end:f.get('end'),kind:f.get('kind')};run(async()=>{await act(item?'planItemUpdate':'planItemAdd',item?.id||null,extra);dlg.close();render()})};if(!dlg.open)dlg.showModal();
}
function showPlanTitleEditor(){
 const plan=activePlan();if(!plan)return;const dlg=$('modal');dlg.classList.remove('care-dialog','resource-dialog');delete dlg.dataset.resource;delete dlg.dataset.petId;
 $('modalContent').innerHTML=`<form id="planTitleEditor" class="plan-editor"><div class="dialog-hero"><div><div class="eyebrow">PLAN NAME</div><h2>修改规划名称</h2></div><button type="button" class="dialog-close" data-action="close" aria-label="关闭">×</button></div><div class="plan-editor-body"><label>规划名称<input name="title" maxlength="60" required value="${esc(plan.title)}"></label><p class="plan-editor-note">系统示例和自己导入的规划都可以自由改名。</p></div><div class="dialog-footer"><button type="button" class="outline" data-action="close">取消</button><button type="submit" class="primary">保存名称</button></div></form>`;
 $('planTitleEditor').onsubmit=ev=>{ev.preventDefault();const title=new FormData(ev.currentTarget).get('title');run(async()=>{await act('planTitleUpdate',plan.id,{title});dlg.close();render()})};if(!dlg.open)dlg.showModal();
}
let planViewFilter='now';
function planTimelineRowHtml(t,marks,isToday,nowMin){
 const done=marks.includes(t.id),meta=planKinds[t.kind]||planKinds.task,duration=t.end-t.start,isNow=isToday&&planItemStatus(t,nowMin)==='now';
 return `<div class="plan-timeline-row kind-${esc(t.kind)} ${done?'done':''} ${isNow?'is-now':''}"><time>${planTimeText(t.start)}<small>至 ${planTimeText(t.end)}</small>${isNow?'<em class="plan-now-tag">现在</em>':''}</time><div class="plan-task-card"><span class="plan-kind-icon">${planKindIcon(t.kind)}</span><label class="plan-task-copy" for="planCheck-${esc(t.id)}"><b>${esc(t.title)}</b><small>${esc(t.detail)||'点击右侧勾选打卡'}</small></label><span class="plan-duration">${duration} 分钟</span><div class="plan-item-actions"><button type="button" data-action="planEditItem" data-value="${esc(t.id)}" aria-label="修改${esc(t.title)}">修改</button><button type="button" class="plan-item-delete" data-action="planDeleteItem" data-value="${esc(t.id)}" aria-label="删除${esc(t.title)}">删除</button></div><label class="plan-check-label" for="planCheck-${esc(t.id)}"><span class="plan-check-text">${done?'已打卡':'待打卡'}</span><input id="planCheck-${esc(t.id)}" type="checkbox" data-plan-check="${esc(t.id)}" data-plan-date="${planDate}" ${done?'checked':''} aria-label="完成${esc(t.title)}"></label></div></div>`;
}
function planNowPanelHtml(plan,isToday,nowMin){
 const hm=String(Math.floor(nowMin/60)).padStart(2,'0')+':'+String(nowMin%60).padStart(2,'0'),{cur,next}=planNowSplit(plan.items,nowMin),nextOne=next[0];
 const card=(t,isCur)=>{
  const done=planMarksOf(planDate).includes(t.id),meta=planKinds[t.kind]||planKinds.task,prog=isCur?planSlotProgress(t,nowMin):0;
  return `<div class="pnp-card kind-${esc(t.kind)} ${done?'done':''}"><label class="pnp-card-check"><input type="checkbox" data-plan-check="${esc(t.id)}" data-plan-date="${planDate}" ${done?'checked':''} aria-label="完成${esc(t.title)}"></label><div class="pnp-card-body"><div class="pnp-card-title"><span class="pnp-kind-tag">${planKindIcon(t.kind)}${meta.short}</span><b>${esc(t.title)}</b></div><small>${planTimeText(t.start)} – ${planTimeText(t.end)}${t.detail?' · '+esc(t.detail):''}</small>${isCur?`<div class="pnp-slot-bar" title="当前时段已进行 ${prog}%"><i style="width:${prog}%"></i></div>`:''}</div></div>`;
 };
 return `<div class="plan-now-panel" id="planNowPanel"><div class="pnp-clock"><span class="pnp-clock-ic">${pxArtSvg('clock')}</span><small>现在时刻</small><b>${hm}</b><span>${isToday?'今日实时':'按当前时间参考'}</span></div><div class="pnp-main">${cur.length?`<div class="pnp-head-line"><i class="pnp-dot"></i><b>正在进行的安排 · ${cur.length} 项</b><span>${nextOne?`下一项 ${planTimeText(nextOne.start)} · ${esc(nextOne.title)}`:'当前时段结束后今天暂无后续排程'}</span></div><div class="pnp-cards">${cur.slice(0,2).map(t=>card(t,true)).join('')}</div>`:`<div class="pnp-head-line idle"><i class="pnp-dot idle"></i><b>当前时刻没有排程任务</b><span>${nextOne?`接下来是 ${planTimeText(nextOne.start)} 的「${esc(nextOne.title)}」`:'这份规划今天的后续时段都已排完'}</span></div>${nextOne?`<div class="pnp-cards">${card(nextOne,false)}</div>`:''}`}</div></div>`;
}
function planBoardHtml(plan){
 plan=plan?Object.assign({},plan,{items:planItemsOf(plan)}):{items:[]};const marks=planMarksOf(planDate),doneCount=plan.items.filter(t=>marks.includes(t.id)).length,total=plan.items.length,percent=total?Math.round(doneCount/total*100):0,allDone=total>0&&doneCount===total;
 const sum=k=>plan.items.filter(t=>t.kind===k).reduce((n,t)=>n+Math.max(1,t.end-t.start),0),kinds=Object.keys(planKinds).filter(k=>sum(k)>0);
 const todayKey=isoDayKey(),isToday=planDate===todayKey,nowMin=new Date().getHours()*60+new Date().getMinutes();
 const{cur,next}=planNowSplit(plan.items,nowMin);
 let rows=plan.items,emptyTitle='这份规划暂时没有日程',emptySub='点击上方“新增安排”，添加第一项任务。';
 if(planViewFilter==='todo'){rows=plan.items.filter(t=>!marks.includes(t.id));emptyTitle='今日安排全部打卡完成 ♥';emptySub='所有任务都已勾选，可切换「全部时间轴」查看或修改。'}
 else if(planViewFilter==='now'){
  const seen=new Set(),picked=[];
  for(const t of [...cur,...next.filter(t=>!marks.includes(t.id)).slice(0,5)])if(!seen.has(t.id)){seen.add(t.id);picked.push(t)}
  rows=picked;emptyTitle='当前时段后暂无更多未打卡安排';emptySub='点击上方「全部时间轴」可查看完整的一天规划。';
 }
 return `<section class="plan-board panel"><div class="plan-board-head"><div class="plan-board-head-main"><span class="plan-head-ico">${pxArtSvg('task')}</span><div><div class="eyebrow">DAILY RHYTHM / 每日规划图</div><div class="plan-board-title"><h2>${esc(plan.title)}</h2><button class="plan-title-edit" data-action="planTitleEdit">修改名称</button></div><p>来源：${esc(plan.source||'导入计划')} · 修改会应用到每天，打卡进度按日期独立记录</p></div></div><div class="plan-completion"><span class="plan-comp-ic">${pxArtSvg('trophy')}</span><div><b>${doneCount} / ${total}</b><small>${allDone?'今日全部完成 ♥':`今日完成 ${percent}%`}</small></div></div></div><div class="plan-pixel-bunting" aria-hidden="true">${planPixelBuntingSvg()}</div>
 <div class="plan-stats"><div class="plan-stat study"><span class="plan-stat-ic">${pxArtSvg('study')}</span><small>有效学习</small><b>${planHourText(sum('study'))}</b><span class="plan-stat-note">专注时段合计</span></div><div class="plan-stat sleep"><span class="plan-stat-ic">${pxArtSvg('sleep')}</span><small>夜间睡眠</small><b>${planHourText(sum('sleep'))}</b><span class="plan-stat-note">夜间睡眠安排</span></div><div class="plan-stat play"><span class="plan-stat-ic">${pxArtSvg('play')}</span><small>自由娱乐</small><b>${planHourText(sum('play'))}</b><span class="plan-stat-note">放松娱乐时间</span></div><div class="plan-stat completion"><span class="plan-stat-ic">${pxArtSvg('trophy')}</span><small>今日打卡进度</small><b>${percent}%</b><span class="plan-stat-note">${allDone?'小猫彩蛋已解锁':'完成全部触发彩蛋'}</span></div></div>
 <div class="plan-mix-box"><div class="plan-mix-head"><b>${pxArtSvg('chart')}时间配比</b><span>一日 24 小时节奏分布</span></div><div class="plan-distribution" aria-label="日程时间分布">${kinds.map(k=>`<span class="kind-${k}" style="flex:${sum(k)}" title="${planKinds[k].name} ${planHourText(sum(k))}"></span>`).join('')}</div><div class="plan-legend">${kinds.map(k=>`<span><i class="kind-${k}"></i>${planKinds[k].name}<b>${planHourText(sum(k))}</b></span>`).join('')}</div></div>
 <div class="plan-progress-line"><div class="progress"><i style="width:${percent}%"></i></div><small>${allDone?'今日安排已全部完成':total?`再完成 ${total-doneCount} 项，即可获得小猫卖萌彩蛋`:'先新增一项安排，再开始每日打卡'}</small></div>
 ${planNowPanelHtml(plan,isToday,nowMin)}
 <div class="plan-view-bar"><div class="plan-view-tabs" role="tablist" aria-label="计划显示范围"><button type="button" role="tab" aria-selected="${planViewFilter==='now'}" class="${planViewFilter==='now'?'active':''}" data-action="planViewFilter" data-value="now">当前与接下来</button><button type="button" role="tab" aria-selected="${planViewFilter==='all'}" class="${planViewFilter==='all'?'active':''}" data-action="planViewFilter" data-value="all">全部时间轴 <span>${total}</span></button><button type="button" role="tab" aria-selected="${planViewFilter==='todo'}" class="${planViewFilter==='todo'?'active':''}" data-action="planViewFilter" data-value="todo">未打卡 <span>${total-doneCount}</span></button></div><small class="plan-view-hint">${planViewFilter==='now'?'已按当前时间收起其他时段，避免计划太多找不到重点':planViewFilter==='todo'?'只显示今天还没打卡的项':'点击任意勾选框即可打卡'}</small></div>
 <div class="plan-timeline">${rows.length?rows.map(t=>planTimelineRowHtml(t,marks,isToday,nowMin)).join(''):`<div class="plan-board-empty"><b>${emptyTitle}</b><span>${emptySub}</span></div>`}</div></section>`;
}


const PLAN_TEMPLATES=[
 {id:'exam-sprint',title:'期末冲刺规划',tag:'备考冲刺',desc:'上午攻坚数学与专业课，下午专项与限时自测，晚间查漏补缺，节奏紧凑。',source:'规划模版_期末冲刺规划.md',md:`# 期末冲刺规划

| 时间 | 安排内容 |
| --- | --- |
| 07:00-07:30 | 晨间起床：起床与收拾整理 |
| 07:30-08:00 | 营养早餐：早餐与热牛奶 |
| 08:00-10:00 | 核心科目攻坚：数学重点题型复习与错题整理 |
| 10:00-10:20 | 课间休息：远眺放松与喝水 |
| 10:20-11:50 | 专业课强化：专业课重点章节复习 |
| 12:00-12:40 | 午餐时间：午餐与短暂休息 |
| 12:50-13:40 | 午后午休：午睡恢复精力 |
| 14:00-15:30 | 英语专项突破：英语阅读与单词背诵 |
| 15:30-15:50 | 午后茶歇：活动与休息 |
| 15:50-17:30 | 真题模拟自测：历年试卷限时做题与订正 |
| 17:40-18:40 | 晚餐时间：晚餐与餐后慢走 |
| 19:00-20:30 | 晚间查漏补缺：白天错题复盘与知识点背诵 |
| 20:30-21:00 | 自由娱乐：听音乐休闲放松 |
| 23:00-07:00 | 夜间睡眠：保证 8 小时充足睡眠`},
 {id:'kaoyan-day',title:'考研备考一日',tag:'长线备考',desc:'晨读背诵、数学强化、专业课精读与晚间真题套题，适合长线稳定推进。',source:'规划模版_考研备考一日.md',md:`# 考研备考一日

| 时间 | 安排内容 |
| --- | --- |
| 06:40-07:10 | 早起晨间：起床与整理内务 |
| 07:10-07:40 | 晨间早餐：早餐与温水 |
| 07:40-09:40 | 英语晨读背诵：考研英语单词与长难句背诵 |
| 09:50-11:50 | 数学强化训练：高数重点章节做题练习 |
| 12:00-12:40 | 午餐补给：午餐 |
| 12:50-13:30 | 午间小憩：午睡 |
| 13:40-15:40 | 专业课深度学习：专业课教材精读与笔记整理 |
| 15:40-16:00 | 午后缓冲：休息与远眺 |
| 16:00-18:00 | 政治与专业课复习：核心考点背诵与框架梳理 |
| 18:00-19:00 | 晚餐与活动：晚餐与饭后活动 |
| 19:00-21:00 | 晚间套题训练：限时真题做题与错题复盘 |
| 21:00-21:30 | 夜间复盘：今日错题快速回顾 |
| 21:30-22:00 | 自由放松：轻松娱乐与音乐 |
| 22:40-06:40 | 夜间睡眠：规律作息睡眠`},
 {id:'thesis-day',title:'论文写作专注日',tag:'科研写作',desc:'文献阅读、实验数据整理与整段写作冲刺交替进行，给深度写作留出整块时间。',source:'规划模版_论文写作专注日.md',md:`# 论文写作专注日

| 时间 | 安排内容 |
| --- | --- |
| 08:00-08:40 | 晨间准备：早餐与简单整理 |
| 08:40-10:40 | 文献阅读与综述：阅读核心文献并摘录观点 |
| 10:40-11:00 | 休息缓冲：离开座位休息 |
| 11:00-12:00 | 实验报告整理：实验报告数据核对与图表制作 |
| 12:00-13:00 | 午餐时间：午餐与放松 |
| 13:00-13:40 | 午间午睡：午睡 |
| 13:40-16:00 | 正文写作推进：专注撰写核心章节段落 |
| 16:00-16:30 | 茶歇休息：休息与伸展 |
| 16:30-18:00 | 论文精修：专注打磨章节逻辑与措辞 |
| 18:00-19:00 | 晚餐时光：晚餐与饭后散步 |
| 19:00-20:30 | 明日写作安排：专注拟定明日写作提纲 |
| 20:30-21:30 | 晚间自由时光：影视娱乐与休闲 |
| 22:30-07:30 | 夜间睡眠：按时入睡与睡眠`},
 {id:'office-night',title:'职场人晚间充电',tag:'职场提升',desc:'兼顾白天工作事务与晚间技能提升，工作、学习、娱乐与睡眠互不挤占。',source:'规划模版_职场人晚间充电.md',md:`# 职场人晚间充电

| 时间 | 安排内容 |
| --- | --- |
| 07:00-07:30 | 晨间唤醒：起床与整理 |
| 07:30-08:00 | 早餐时光：早餐 |
| 08:00-09:00 | 通勤路上：通勤听行业播客 |
| 09:00-12:00 | 上午工作事务：完成上午核心工作项目与会议 |
| 12:00-13:00 | 午餐时间：午餐 |
| 13:00-13:40 | 午间午睡：午睡 |
| 13:40-18:00 | 下午工作事务：推进项目协作与文档整理 |
| 18:00-19:30 | 晚餐与归途：晚餐、通勤回家 |
| 19:30-21:00 | 技能提升学习：专业技能课程学习与练习 |
| 21:00-21:20 | 短暂休息：休息与喝水 |
| 21:20-22:10 | 阅读复盘时光：行业书籍阅读与心得记录 |
| 22:10-22:40 | 晚间娱乐：游戏或影视休闲 |
| 23:00-07:00 | 夜间睡眠：高质量睡眠`},
 {id:'holiday-rhythm',title:'假期作息自律',tag:'假期作息',desc:'假期不熬夜、不荒废：上午技能学习、下午阅读与户外运动，晚上轻松娱乐。',source:'规划模版_假期作息自律.md',md:`# 假期作息自律

| 时间 | 安排内容 |
| --- | --- |
| 08:00-08:30 | 假期起床：起床与整理房间 |
| 08:30-09:10 | 早餐时间：早餐与水果 |
| 09:20-10:50 | 上午兴趣学习：兴趣技能学习与练习 |
| 11:00-11:40 | 家务小帮手：收拾房间与家务整理 |
| 11:40-12:40 | 午餐时光：午餐 |
| 12:50-14:00 | 午后午睡：午睡 |
| 14:10-15:40 | 下午阅读时光：课外书籍阅读与摘抄 |
| 15:40-16:00 | 茶歇时刻：休息片刻 |
| 16:00-17:30 | 户外运动：运动锻炼与球类活动 |
| 17:30-19:00 | 晚餐与帮厨：晚餐与准备食材 |
| 19:00-20:30 | 轻松娱乐：影视娱乐与休闲 |
| 20:30-21:30 | 晚间阅读：晚间书籍阅读与摘抄 |
| 22:30-08:00 | 夜间睡眠：规律睡眠`},
 {id:'early-bird',title:'早睡早起晨型规划',tag:'晨型作息',desc:'5:50 早起晨练，把最清醒的黄金上午留给最重要的学习与深度事务。',source:'规划模版_早睡早起晨型规划.md',md:`# 早睡早起晨型规划

| 时间 | 安排内容 |
| --- | --- |
| 05:50-06:20 | 清晨起床：起床与一杯温水 |
| 06:20-07:10 | 清晨锻炼：晨练运动与拉伸 |
| 07:10-07:40 | 营养早餐：早餐 |
| 07:40-09:40 | 黄金晨间学习：高效时段的专注学习 |
| 09:40-10:00 | 课间缓冲：休息与远眺 |
| 10:00-11:30 | 深度工作推进：处理重要项目任务 |
| 11:30-12:20 | 午餐时间：午餐 |
| 12:30-13:10 | 午间小憩：午睡 |
| 13:20-15:20 | 下午技能练习：专项技能练习与总结 |
| 15:20-15:40 | 下午缓冲：休息片刻 |
| 15:40-17:00 | 资料阅读与整理：资料阅读与笔记归档 |
| 17:00-18:30 | 锻炼与晚餐：运动锻炼后享用晚餐 |
| 18:30-19:30 | 自由时光：轻松娱乐与休闲 |
| 20:00-21:00 | 明日重点梳理：明日重点事项梳理 |
| 21:30-05:50 | 夜间睡眠：早睡保证充足睡眠`},
 {id:'exam-balance',title:'考试周劳逸结合',tag:'张弛有度',desc:'学习块之间安排规律休息与运动，晚间保留减压娱乐，稳住心态迎接考试。',source:'规划模版_考试周劳逸结合.md',md:`# 考试周劳逸结合

| 时间 | 安排内容 |
| --- | --- |
| 07:20-07:50 | 晨间起床：起床与整理被子 |
| 07:50-08:20 | 早餐时间：早餐 |
| 08:20-10:00 | 科目一复习：重点知识复习与框架背诵 |
| 10:00-10:20 | 课间休息：休息与听音乐放松 |
| 10:20-12:00 | 科目二练习：章节习题练习与错题订正 |
| 12:00-12:50 | 午餐时间：午餐 |
| 13:00-13:40 | 午睡恢复：午睡 |
| 14:00-15:40 | 试卷模拟练习：限时模拟题练习 |
| 15:40-16:00 | 下午茶歇：休息与远眺 |
| 16:00-17:00 | 查漏补缺：薄弱点复习与错题回顾 |
| 17:00-18:00 | 傍晚锻炼：运动锻炼与体能活动 |
| 18:00-19:00 | 晚餐时光：晚餐与同学交流 |
| 19:00-20:30 | 晚间记忆强化：重点内容背诵与复述 |
| 20:30-21:30 | 减压娱乐：轻松娱乐与休闲 |
| 22:30-07:20 | 夜间睡眠：充足睡眠`},
 {id:'weekend-read',title:'周末阅读与复盘',tag:'周末成长',desc:'慢节奏周末：深度阅读、周度复盘、生活小体验与电影之夜，张弛有度。',source:'规划模版_周末阅读与复盘.md',md:`# 周末阅读与复盘

| 时间 | 安排内容 |
| --- | --- |
| 08:00-08:40 | 周末慢起：起床与整理床铺 |
| 08:40-09:20 | 早餐时光：早餐与咖啡 |
| 09:30-11:30 | 深度阅读时光：好书阅读与读书笔记 |
| 11:30-12:00 | 自由放松：晒太阳与休息 |
| 12:00-13:00 | 午餐时光：午餐 |
| 13:00-14:00 | 午后午休：午睡 |
| 14:00-16:00 | 周度复盘整理：本周收获复盘与下周事项梳理 |
| 16:00-17:30 | 生活小体验：烹饪尝试与整理手作 |
| 17:30-19:00 | 晚餐与外出：晚餐、超市采购 |
| 19:00-21:00 | 电影放松夜：影视娱乐与休闲 |
| 21:00-22:00 | 睡前轻阅读：散文阅读与随笔 |
| 23:00-08:00 | 夜间睡眠：充足睡眠`},
];
const planCustomBlankMd='# 我的自定义规划\n\n| 时间 | 安排内容 |\n| --- | --- |\n| 09:00-10:00 | 新安排：填写要完成的具体内容 |\n';
function planTplRowsHtml(tpl){
 return tpl.md.split('\n').filter(l=>l.trim().startsWith('|')&&!/^\|[\s:\-|]+\|$/.test(l.trim())&&!l.includes('安排内容')).map(l=>{
  const cells=l.split('|').slice(1,-1).map(x=>x.trim());
  return `<tr><td>${esc(cells[0]||'')}</td><td>${esc(cells[1]||'')}</td></tr>`;
 }).join('');
}
function planTemplatePanelHtml(plans,plan){
 const curSource=plan&&plan.source||'';
 return `<section class="panel plan-tpl-panel" id="planTplPanel">
  <div class="ptp-head"><div><span class="eyebrow">PLAN TEMPLATES · 规划模版库</span><h3>精选规划模版（8 套）</h3><p>面向所有用户开放：可一键使用模版生成自己的规划，或展开预览表格后再决定。同一模版重复点击只会切换，不会重复导入。</p></div><span class="ptp-count">8 套可选</span></div>
  <div class="plan-tpl-grid">
   ${PLAN_TEMPLATES.map(t=>{
    const imported=plans.some(p=>p.source===t.source),isCur=curSource===t.source,open=planTplPreview===t.id;
    return `<article class="plan-tpl-card ${isCur?'is-current':''}">
     <div class="ptc-top"><span class="ptt-tag">${esc(t.tag)}</span>${isCur?'<em class="ptt-cur">当前使用</em>':imported?'<em class="ptt-imp">已导入</em>':''}</div>
     <h4>${esc(t.title)}</h4>
     <p class="ptc-desc">${esc(t.desc)}</p>
     <div class="ptc-meta">${t.md.split('\n').filter(l=>l.trim().startsWith('|')&&!/^\|[\s:\-|]+\|$/.test(l.trim())&&!l.includes('安排内容')).length} 个日程块 · 可自由修改</div>
     <div class="ptc-btns">
      <button type="button" class="primary" data-action="planUseTemplate" data-value="${t.id}">${isCur?'当前正在使用':imported?'切换到此规划':'一键使用此模版'}</button>
      <button type="button" class="outline" data-action="planToggleTplPreview" data-value="${t.id}" aria-expanded="${open}">${open?'收起预览':'预览表格'}</button>
     </div>
    </article>`;
   }).join('')}
  </div>
  ${planTplPreview?(function(){const t=PLAN_TEMPLATES.find(x=>x.id===planTplPreview);if(!t)return '';return `<div class="plan-tpl-preview" id="planTplPreviewBox"><div class="ptp-bar"><b>模版预览 · ${esc(t.title)}</b><button type="button" class="outline" data-action="planToggleTplPreview" data-value="${t.id}">收起</button></div><div class="plan-tpl-table-wrap"><table class="plan-tpl-table"><thead><tr><th>时间段</th><th>日程安排</th></tr></thead><tbody>${planTplRowsHtml(t)}</tbody></table></div></div>`})():''}
 </section>`;
}

function tasks(){
 const plan=activePlan(),plans=d.plans||[],dateLabel=new Date(planDate+'T12:00:00').toLocaleDateString('zh-CN',{month:'long',day:'numeric',weekday:'long'});
 return `<div class="section-title plan-page-title"><div><div class="eyebrow">PLAN TEMPLATES & DAILY MAP</div><h2>学习计划</h2><p>选用规划模版、导入自己的文档或从零新增安排，按时间轴逐项打卡。</p></div><div class="plan-date-nav"><button class="outline" data-action="planDateShift" data-value="-1" aria-label="前一天">‹</button><input type="date" id="planDateInput" value="${planDate}" aria-label="打卡日期"><button class="outline" data-action="planDateShift" data-value="1" aria-label="后一天">›</button><button class="soft" data-action="planDateToday">今天</button></div></div>
 ${planTemplatePanelHtml(plans,plan)}
 <section class="panel plan-import-panel plan-import-v2" id="planDropZone"><div class="plan-import-copy"><div class="eyebrow">IMPORT YOUR PLAN</div><h3 class="plan-import-title"><span class="plan-h3-ic">${pxArtSvg('bag')}</span>导入自己的规划文档</h3><p>支持 Markdown（.md / .markdown）、文本（.txt）和 Word（.docx），自动识别表格、时间段与列表项。</p><div class="actions"><button class="primary" data-action="choosePlanFile">选择文档导入</button><input type="file" id="planFile" accept=".md,.markdown,.txt,.docx" hidden><button class="outline" data-action="planTemplate">下载导入模板</button><button class="soft" data-action="planSample">载入示例规划</button></div><p class="plan-file-note">也可以把文件直接拖到这里 · 单文件不超过 4 MB · 导入新规划不会删除旧规划</p></div><form id="planPasteForm" class="plan-paste-form"><label for="planPasteText">或直接粘贴计划文字</label><textarea id="planPasteText" rows="5" placeholder="例如：\n# 我的学习计划\n09:00-10:30 数学：复习函数与导数\n10:30-10:45 休息\n- [ ] 14:00-15:00 英语单词 30 个"></textarea><button type="submit" class="primary full">整理成规划图</button></form></section>
 <div class="plan-toolbar"><div class="plan-date-caption"><span class="pdc-ic">${pxArtSvg('clock')}</span><div><small>当前打卡日期</small><b>${esc(dateLabel)}</b></div></div><div class="plan-toolbar-actions"><button type="button" class="primary" data-action="planAddItem">＋ 新增安排</button>${plans.length?`<label>切换规划<select id="planSelect">${plans.map(p=>`<option value="${esc(p.id)}" ${p.id===plan?.id?'selected':''}>${esc(p.title)}（${p.items.length}项）</option>`).join('')}</select></label>${plan?`<button type="button" class="link" data-action="planDelete" data-value="${esc(plan.id)}">删除这份规划</button>`:''}`:''}</div></div>
 ${plan?planBoardHtml(plan):`<div class="panel plan-empty plan-empty-v2"><div class="plan-empty-icon">${pxArtSvg('task')}</div><h3>当前还没有启用的规划</h3><p>可从上方 8 套模版中挑选一套「一键使用」，也可以导入自己的文件，或直接新建第一份安排。</p><div class="actions plan-empty-btns"><button type="button" class="primary" data-action="planAddItem">＋ 从零新增第一项安排</button><button type="button" class="outline" data-action="planUseTemplate" data-value="exam-sprint">试试「期末冲刺规划」</button></div></div>`}`;
}
/* T43_UI_THEME_START */
const UI_THEME_STORE_KEY='fpUiThemeColor';
const UI_THEME_DEFAULT='#3f7fd9';
const UI_THEME_RAINBOW='conic-gradient(from 0deg,#e05252,#e69a2e,#d9c53a,#46ad64,#3d95dd,#8458d6,#c84fa8,#e05252)';
const UI_THEME_PRESETS=[
  {hex:'#3f7fd9',name:'经典蓝白'},
  {hex:'#2b5fb3',name:'深海蓝'},
  {hex:'#1d8fc4',name:'晴空蓝'},
  {hex:'#1c9a8c',name:'松石青'},
  {hex:'#2e9e66',name:'翡翠绿'},
  {hex:'#528b38',name:'森野绿'},
  {hex:'#c79618',name:'琥珀黄'},
  {hex:'#d9742b',name:'暖橙'},
  {hex:'#d4564b',name:'珊瑚红'},
  {hex:'#c93b62',name:'莓果红'},
  {hex:'#d1659c',name:'樱花粉'},
  {hex:'#a64ab5',name:'紫藤'},
  {hex:'#8452d6',name:'葡萄紫'},
  {hex:'#6a63d8',name:'靛青紫'},
  {hex:'#5d718f',name:'岩石灰蓝'}
];
const UI_THEME_VAR_NAMES=['--ut-accent','--ut-deep','--ut-on-accent','--ut-ink','--ut-ice','--ut-ice2','--ut-ice3','--ut-soft','--ut-line','--ut-line-strong','--ut-shadow','--ut-frame','--ut-navy','--ut-navy2','--ut-chip'];
let uiThemeOrigMetaColor=null;
function normUiThemeHex(v){
  let s=String(v==null?'':v).trim().toLowerCase();
  if(!s)return null;
  if(s.charAt(0)!=='#')s='#'+s;
  if(/^#[0-9a-f]{3}$/.test(s))s='#'+s[1]+s[1]+s[2]+s[2]+s[3]+s[3];
  return /^#[0-9a-f]{6}$/.test(s)?s:null;
}
function uiThemeRgb(hex){return [parseInt(hex.slice(1,3),16),parseInt(hex.slice(3,5),16),parseInt(hex.slice(5,7),16)];}
function uiThemeHexStr(rgb){return '#'+rgb.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');}
function uiThemeMixW(hex,t){const c=uiThemeRgb(hex);return uiThemeHexStr([c[0]+(255-c[0])*t,c[1]+(255-c[1])*t,c[2]+(255-c[2])*t]);}
function uiThemeMixK(hex,t){const c=uiThemeRgb(hex);return uiThemeHexStr([c[0]*(1-t),c[1]*(1-t),c[2]*(1-t)]);}
function uiThemeLum(hex){
  const f=v=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4);};
  const c=uiThemeRgb(hex);
  return 0.2126*f(c[0])+0.7152*f(c[1])+0.0722*f(c[2]);
}
function uiThemeContrast(a,b){
  const la=uiThemeLum(a),lb=uiThemeLum(b);
  return (Math.max(la,lb)+0.05)/(Math.min(la,lb)+0.05);
}
function uiThemeDarkVar(hex,maxLum){
  let cur=hex;
  for(let i=0;i<60&&uiThemeLum(cur)>maxLum;i++)cur=uiThemeMixK(cur,0.05);
  return cur;
}
function uiThemeFrameVar(hex){
  return uiThemeDarkVar(hex,0.095);
}
function uiThemeChipVar(hex){
  let cur=hex;
  for(let i=0;i<60&&uiThemeContrast(cur,'#ffffff')<4.8;i++)cur=uiThemeMixK(cur,0.05);
  return cur;
}
function uiThemePalette(hex){
  const onAccent=uiThemeContrast(hex,'#ffffff')>=uiThemeContrast(hex,'#1f2b5c')?'#ffffff':'#1f2b5c';
  const deep=onAccent==='#ffffff'?uiThemeMixK(hex,0.16):uiThemeMixW(hex,0.14);
  let ink=hex;
  for(let i=0;i<50&&uiThemeLum(ink)>0.14;i++)ink=uiThemeMixK(ink,0.08);
  const c=uiThemeRgb(hex);
  return {
    '--ut-accent':hex,'--ut-deep':deep,'--ut-on-accent':onAccent,'--ut-ink':ink,
    '--ut-ice':uiThemeMixW(hex,0.96),'--ut-ice2':uiThemeMixW(hex,0.88),'--ut-ice3':uiThemeMixW(hex,0.82),
    '--ut-soft':uiThemeMixW(hex,0.74),'--ut-line':uiThemeMixW(hex,0.62),'--ut-line-strong':uiThemeMixW(hex,0.35),
    '--ut-shadow':`rgba(${c[0]},${c[1]},${c[2]},0.2)`,
    '--ut-frame':uiThemeFrameVar(hex),'--ut-navy':uiThemeDarkVar(hex,0.11),'--ut-navy2':uiThemeDarkVar(hex,0.125),'--ut-chip':uiThemeChipVar(hex)
  };
}
function uiThemeCurrentHex(){
  let raw='';
  try{raw=localStorage.getItem(UI_THEME_STORE_KEY)||'';}catch(e){}
  return normUiThemeHex(raw)||UI_THEME_DEFAULT;
}
function uiThemeLabelFor(hex){
  if(hex===UI_THEME_DEFAULT)return '经典蓝白（默认）';
  const p=UI_THEME_PRESETS.find(x=>x.hex===hex);
  return p?p.name:'自定义颜色';
}
function applyUiThemeColor(hex){
  const norm=normUiThemeHex(hex)||UI_THEME_DEFAULT;
  const root=document.documentElement;
  for(const k of UI_THEME_VAR_NAMES)root.style.removeProperty(k);
  const meta=document.querySelector('meta[name="theme-color"]');
  if(meta){
    if(uiThemeOrigMetaColor===null)uiThemeOrigMetaColor=meta.getAttribute('content')||'#eef6ff';
    if(norm===UI_THEME_DEFAULT)meta.setAttribute('content',uiThemeOrigMetaColor);
  }
  if(norm===UI_THEME_DEFAULT){
    root.removeAttribute('data-ui-theme');
  }else{
    const p=uiThemePalette(norm);
    for(const k of Object.keys(p))root.style.setProperty(k,p[k]);
    root.setAttribute('data-ui-theme',norm);
    if(meta)meta.setAttribute('content',p['--ut-ice']);
  }
  return norm;
}
function syncUiThemePickerDom(){
  const card=document.querySelector('.set-theme-card');
  const cur=uiThemeCurrentHex();
  const isCustom=!UI_THEME_PRESETS.some(p=>p.hex===cur);
  if(card){
    card.querySelectorAll('[data-ui-theme-pick]').forEach(btn=>{
      const on=(btn.getAttribute('data-ui-theme-pick')||'').toLowerCase()===cur;
      btn.classList.toggle('on',on);
      btn.setAttribute('aria-pressed',on?'true':'false');
    });
    const wrap=document.getElementById('uiThemeCustomWrap');
    if(wrap){wrap.classList.toggle('on',isCustom);wrap.setAttribute('data-custom-active',isCustom?'1':'0');}
    const fill=document.getElementById('uiThemeCustomFill');
    if(fill)fill.style.background=isCustom?cur:UI_THEME_RAINBOW;
    const sw=document.getElementById('uiThemeCurSwatch');
    if(sw)sw.style.background=cur;
    const lbl=document.getElementById('uiThemeCurLabel');
    if(lbl)lbl.textContent='当前：'+uiThemeLabelFor(cur);
  }
  const ci=document.getElementById('uiThemeCustomColor');
  if(ci&&ci.value.toLowerCase()!==cur)ci.value=cur;
  const hi=document.getElementById('uiThemeHexInput');
  if(hi){
    if(document.activeElement!==hi)hi.value=cur;
    hi.removeAttribute('aria-invalid');
  }
}
function setUiThemeColor(hex,hintText){
  const norm=normUiThemeHex(hex);
  if(!norm)return false;
  try{localStorage.setItem(UI_THEME_STORE_KEY,norm);}catch(e){}
  applyUiThemeColor(norm);
  syncUiThemePickerDom();
  const hint=document.getElementById('uiThemeHint');
  if(hint&&hintText)hint.textContent=hintText;
  return true;
}
function applyUiThemeHexInput(){
  const hi=document.getElementById('uiThemeHexInput');
  if(!hi)return;
  const norm=normUiThemeHex(hi.value);
  if(!norm){
    hi.setAttribute('aria-invalid','true');
    const hint=document.getElementById('uiThemeHint');
    if(hint)hint.textContent='色值格式不正确，请输入 6 位十六进制颜色（如 #3f7fd9），支持 3 位简写';
    return;
  }
  setUiThemeColor(norm,'已应用自定义色值并保存在本机浏览器');
}
function uiThemeCardHtml(){
  const cur=uiThemeCurrentHex();
  const isCustom=!UI_THEME_PRESETS.some(p=>p.hex===cur);
  const presetsHtml=UI_THEME_PRESETS.map(p=>{
    const on=p.hex===cur;
    const bot=uiThemeMixW(p.hex,0.70);
    return `<button type="button" class="ut-swatch${on?' on':''}" data-ui-theme-pick="${p.hex}" aria-pressed="${on?'true':'false'}" aria-label="主题色 ${p.name}" title="${p.name} ${p.hex}" style="--sw-top:${p.hex};--sw-bot:${bot}"><span class="ut-swatch-tick" aria-hidden="true">✓</span></button>`;
  }).join('');
  return `<div class="panel set-card set-theme-card">
    <div class="set-head ut-head"><span class="set-badge ut-head-badge" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.2c3.8 4.8 6 7.9 6 10.8a6 6 0 0 1-12 0c0-2.9 2.2-6 6-10.8z"/><path d="M9 14.5a3 3 0 0 0 3 3"/></svg></span><div><h3>主题颜色</h3><small>为全站界面外框选一款喜欢的主题色</small></div><button type="button" class="outline ut-reset-btn" data-ui-theme-reset="1">还原默认值</button></div>
    <p class="set-desc ut-desc">点击圆色板或打开自定义取色，卡片外框与内框、横幅底色、侧栏、按钮、徽章、头像外环与进度条会立即同步换色。颜色保存在本机浏览器，刷新后依然生效。</p>
    <div class="ut-swatch-row" role="group" aria-label="预设主题色与自定义颜色">${presetsHtml}<div class="ut-custom-wrap"><div class="ut-swatch ut-swatch-custom${isCustom?' on':''}" id="uiThemeCustomWrap" role="group" aria-label="自定义主题颜色" title="自定义颜色"><span class="ut-custom-fill" id="uiThemeCustomFill" style="background:${isCustom?cur:UI_THEME_RAINBOW}"></span><span class="ut-custom-pipette" aria-hidden="true"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#1f2b5c" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M13 7l4 4M11.5 8.5l-6 6L4.5 19l4.5-1 6-6M15 5l2-2 4 4-2 2"/></svg></span><input type="color" id="uiThemeCustomColor" value="${cur}" aria-label="打开系统取色器选择自定义颜色"></div><span class="ut-custom-cap">自定义</span></div></div>
    <div class="ut-custom-bar"><span class="ut-cur-swatch" id="uiThemeCurSwatch" style="background:${cur}"></span><input type="text" id="uiThemeHexInput" class="ut-hex-input" value="${cur}" maxlength="7" spellcheck="false" autocomplete="off" aria-label="十六进制颜色值"><button type="button" class="primary ut-apply-hex" data-ui-theme-hex-apply="1">应用色值</button><span class="ut-cur-label" id="uiThemeCurLabel">当前：${uiThemeLabelFor(cur)}</span></div>
    <div class="ut-hint" id="uiThemeHint">保存在本机浏览器，刷新后依然生效</div>
    <div class="ut-preview" aria-label="主题效果预览">
      <div class="ut-pv-caption">外观预览 · 与全站实时同步</div>
      <div class="ut-pv-win">
        <div class="ut-pv-tabs"><span class="ut-pv-tab on"><i></i>星屿伴读</span><span class="ut-pv-tab">学习农场</span><b class="ut-pv-plus">+</b></div>
        <div class="ut-pv-bar"><span class="ut-pv-arrows">‹ ›</span><span class="ut-pv-url">星屿伴读 · 主题配色预览</span><span class="ut-pv-dots">•••</span></div>
        <div class="ut-pv-body"><div class="ut-pv-side"><div class="ut-pv-navit on"></div><div class="ut-pv-navit"></div><div class="ut-pv-navit"></div><div class="ut-pv-navit"></div></div><div class="ut-pv-main"><div class="ut-pv-title-row"><b>今日学习概览</b><span class="ut-pv-badge">主题色</span></div><div class="ut-pv-track"><i></i></div><div class="ut-pv-btns"><span class="ut-pv-p">主要按钮</span><span class="ut-pv-s">次要按钮</span><span class="ut-pv-tag">选中标签</span></div></div></div>
      </div>
    </div>
  </div>`;
}
if(!window.__uiThemeBound){
  window.__uiThemeBound=true;
  document.addEventListener('click',e=>{
    const el=e.target&&e.target.closest?e.target:null;
    if(!el)return;
    const pick=el.closest('[data-ui-theme-pick]');
    if(pick){setUiThemeColor(pick.getAttribute('data-ui-theme-pick'),'已应用主题色并保存在本机浏览器');return;}
    if(el.closest('[data-ui-theme-reset]')){setUiThemeColor(UI_THEME_DEFAULT,'已还原默认蓝白主题');return;}
    if(el.closest('[data-ui-theme-hex-apply]')){applyUiThemeHexInput();return;}
  });
  document.addEventListener('input',e=>{
    const t=e.target;
    if(t&&t.id==='uiThemeCustomColor'&&t.value)setUiThemeColor(t.value,'已应用自定义颜色并保存在本机浏览器');
  });
  document.addEventListener('keydown',e=>{
    if(e.key==='Enter'&&e.target&&e.target.id==='uiThemeHexInput'){e.preventDefault();applyUiThemeHexInput();}
  });
  window.addEventListener('storage',e=>{
    if(e.key===UI_THEME_STORE_KEY||e.key===null){applyUiThemeColor(uiThemeCurrentHex());syncUiThemePickerDom();}
  });
}
applyUiThemeColor(uiThemeCurrentHex());
/* T43_UI_THEME_END */

const LOCAL_AI_PROVIDERS={
 deepseek:{label:'DeepSeek',baseUrl:'https://api.deepseek.com/v1',model:'deepseek-chat'},
 qwen:{label:'通义千问',baseUrl:'https://dashscope.aliyuncs.com/compatible-mode/v1',model:'qwen-plus'},
 zhipu:{label:'智谱 GLM',baseUrl:'https://open.bigmodel.cn/api/paas/v4',model:'glm-4-flash'},
 moonshot:{label:'Kimi（月之暗面）',baseUrl:'https://api.moonshot.cn/v1',model:'moonshot-v1-8k'},
 openai:{label:'OpenAI 兼容接口',baseUrl:'https://api.openai.com/v1',model:'gpt-4o-mini'},
 ollama:{label:'本机 Ollama（免 Key）',baseUrl:'http://127.0.0.1:11434/v1',model:'qwen2.5:3b'}
};
function localAiProviderLabel(k){return (LOCAL_AI_PROVIDERS[k]||{}).label||String(k||'DeepSeek')}
async function localAiEnsureStatus(){
 if(localAiStatusLoading)return;localAiStatusLoading=true;localAiTried=true;
 try{localAiStatus=await api('pet-chat')}catch{localAiStatus=null}
 localAiStatusLoading=false;
 if(page==='settings')render();
}
function localAiCardHtml(){
 const st=localAiStatus||{};const on=!!st.configured;
 const desc=localAiStatus?(on?`当前使用你自己的模型：${esc(st.model||'')}（${esc(localAiProviderLabel(st.provider))}），AI 对话已可用。`:'尚未填写你自己的 API Key。去模型开放平台申请 Key 后填到这里，即可开启 AI 对话；不填也能正常使用专注、养宠、家园、农场、商城和桌面悬浮猫。'):'正在读取本机 AI 配置状态…';
 return `<div class="panel set-card local-ai-card"><div class="set-head"><span class="set-badge sb-sky local-ai-badge">${FocusPet3D.iconImg('lock')}</span><div><h3>AI 对话设置</h3><small>使用你自己的 Key · 伙伴与桌面猫聊天</small></div><em class="set-state ${on?'on':'off'}">${on?'已配置':'未配置'}</em></div><p class="set-desc">${desc}Key 只保存在这台电脑的本地数据目录里（不会进 Git 仓库），不同账号分开保存、互不影响，也只会发送给你选择的模型接口。</p><div class="set-dpb-actions"><button type="button" class="${on?'outline':'primary'}" data-action="openLocalAiSettings">${on?'修改我的 AI 设置':'填写我的 API Key'}</button></div></div>`;
}
let localAiDlg=null;
function ensureLocalAiDialog(){
 if(localAiDlg&&localAiDlg.isConnected)return localAiDlg;
 localAiDlg=document.createElement('dialog');
 localAiDlg.id='localAiDialog';localAiDlg.className='lg-dialog local-ai-dialog';
 localAiDlg.style.setProperty('background-color','#ffffff','important');
 localAiDlg.style.setProperty('outline','none','important');
 localAiDlg.addEventListener('click',e=>{
  const b=e.target.closest('[data-lai]');
  if(b){e.stopPropagation();if(b.disabled)return;const k=b.dataset.lai;if(k==='close')localAiDlg.close();else if(k==='save')saveLocalAiFromDialog();else if(k==='clearKey')clearLocalAiKey();return}
  if(e.target===localAiDlg){const r=localAiDlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)localAiDlg.close()}
 });
 document.body.appendChild(localAiDlg);
 return localAiDlg;
}
function openLocalAiDialog(){
 const dlg=ensureLocalAiDialog();
 const st=localAiStatus||{};
 const curPv=LOCAL_AI_PROVIDERS[st.provider]?st.provider:'deepseek';
 const cfg=LOCAL_AI_PROVIDERS[curPv];
 const opts=Object.keys(LOCAL_AI_PROVIDERS).map(k=>`<option value="${k}"${k===curPv?' selected':''}>${esc(LOCAL_AI_PROVIDERS[k].label)}</option>`).join('');
 dlg.innerHTML=`<div style="padding:20px 22px;max-width:560px;margin:0 auto">
  <div class="set-head" style="margin-bottom:8px"><div><h3 style="margin:0;font-size:1.08rem">AI 对话设置</h3><small>使用你自己的 Key · 按账号独立保存在本机</small></div><button type="button" class="outline" data-lai="close" style="margin-left:auto">关闭</button></div>
  <p class="set-desc">在这里填入你自己申请的 API Key：可到 DeepSeek、通义千问（阿里云百炼）、智谱 GLM、Kimi（月之暗面）或 OpenAI 开放平台创建 Key，也可选本机 Ollama 免 Key。Key 只保存在本机 data 目录的私有文件里（已被 Git 忽略，不会提交到仓库），不同账号各存各的、互不影响，也只会发送给你填写的模型接口。不填 Key 时，专注、养宠、农场等其余功能照常使用。</p>
  <div style="display:grid;gap:12px;margin-top:12px">
   <label style="display:grid;gap:5px;font-size:.85rem;font-weight:700;color:#25325e">模型服务商<select id="localAiProvider">${opts}</select></label>
   <label style="display:grid;gap:5px;font-size:.85rem;font-weight:700;color:#25325e">接口地址（Base URL）<input id="localAiBaseUrl" type="text" autocomplete="off" spellcheck="false" value="${esc(st.baseUrl||cfg.baseUrl)}"></label>
   <label style="display:grid;gap:5px;font-size:.85rem;font-weight:700;color:#25325e">模型名称<input id="localAiModel" type="text" autocomplete="off" spellcheck="false" value="${esc(st.model||cfg.model)}"></label>
   <label style="display:grid;gap:5px;font-size:.85rem;font-weight:700;color:#25325e">API Key<input id="localAiKey" type="password" autocomplete="new-password" spellcheck="false" placeholder="${st.hasKey?'已保存你的 Key；输入新 Key 可替换，留空保持不变':'粘贴你自己申请的 API Key'}"></label>
  </div>
  <p id="localAiMsg" role="status" style="min-height:1.3em;font-size:.8rem;margin:10px 0 0;color:#2458a6"></p>
  <div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:flex-end;margin-top:12px">
   ${st.hasKey?'<button type="button" class="soft" data-lai="clearKey">清除已保存的 Key</button>':''}
   <button type="button" class="primary" id="localAiSaveBtn" data-lai="save">保存设置</button>
  </div>
 </div>`;
 const sel=$('localAiProvider');
 if(sel)sel.onchange=()=>{
  const p=LOCAL_AI_PROVIDERS[sel.value]||cfg;
  $('localAiBaseUrl').value=p.baseUrl;$('localAiModel').value=p.model;
  $('localAiMsg').textContent=sel.value==='ollama'?'本机 Ollama 无需 API Key，需先在这台电脑上启动 Ollama 服务。':'';
 };
 if(!dlg.open)dlg.showModal();
}
async function saveLocalAiFromDialog(){
 const btn=$('localAiSaveBtn'),msgEl=$('localAiMsg');
 const body={provider:$('localAiProvider').value,baseUrl:$('localAiBaseUrl').value.trim(),model:$('localAiModel').value.trim()};
 const key=$('localAiKey').value.trim();
 if(key)body.apiKey=key;
 if(msgEl)msgEl.textContent='';
 if(btn)btn.disabled=true;
 try{
  const r=await api('local-ai/config',body);
  localAiStatus=r;localAiTried=true;
  if(localAiDlg&&localAiDlg.open)localAiDlg.close();
  toast('AI 设置已保存到本机');
  if(page==='settings')render();
 }catch(e){if(msgEl)msgEl.textContent=(e&&e.message)||'保存失败，请检查填写内容'}
 finally{if(btn)btn.disabled=false}
}
async function clearLocalAiKey(){
 const msgEl=$('localAiMsg');if(msgEl)msgEl.textContent='';
 try{
  const r=await api('local-ai/config',{clearKey:true});
  localAiStatus=r;localAiTried=true;
  openLocalAiDialog();
  toast('已清除本机保存的 API Key');
  if(page==='settings')render();
 }catch(e){if(msgEl)msgEl.textContent=(e&&e.message)||'清除失败'}
}
let secInfo=null,secInfoTried=false,isDemoAccount=false;
let SEC_QUESTION_LIST=['我小学班主任的姓氏是什么','我养的第一只宠物叫什么名字','我最喜欢的一道菜是什么','我出生的城市是哪里','我最好的朋友叫什么名字','我上学时印象最深的一位老师是谁'];
let pwDlg=null,pwForgotDlg=null;
let pwForgotState={mode:'q',step:'input',name:'',question:'',newCode:''};
const PW_RULE_MSG='密码需 6–128 位，且同时包含字母和数字';
const PW_EYE_SVG='<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z"/><circle cx="12" cy="12" r="3"/></svg>';
const PW_EYE_OFF_SVG='<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 19c-7 0-11-7-11-7a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 7 11 7a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>';
function pwEyeBtnHtml(id){return `<button type="button" class="pw-eye" data-pw-eye="${esc(id)}" aria-label="显示密码" aria-pressed="false" title="显示密码">${PW_EYE_SVG}</button>`}
function pwInputHtml(id,placeholder,ac){return `<div class="pw-wrap"><input id="${esc(id)}" type="password" autocomplete="${esc(ac||'new-password')}" maxlength="128" spellcheck="false" placeholder="${esc(placeholder||'')}">${pwEyeBtnHtml(id)}</div>`}
function syncPwEyeState(input,show){
 if(!input)return;
 input.type=show?'text':'password';
 const wrap=input.closest?input.closest('.pw-wrap'):null,btn=wrap?wrap.querySelector('.pw-eye'):null;
 if(btn){btn.innerHTML=show?PW_EYE_OFF_SVG:PW_EYE_SVG;btn.setAttribute('aria-label',show?'隐藏密码':'显示密码');btn.setAttribute('title',show?'隐藏密码':'显示密码');btn.setAttribute('aria-pressed',show?'true':'false')}
}
document.addEventListener('mousedown',e=>{const b=e.target.closest&&e.target.closest('.pw-eye');if(b)e.preventDefault()});
document.addEventListener('click',e=>{
 const b=e.target.closest&&e.target.closest('.pw-eye');if(!b)return;
 e.preventDefault();e.stopPropagation();
 const inp=b.dataset.pwEye?$(b.dataset.pwEye):b.parentElement?.querySelector('input');
 if(!inp)return;
 syncPwEyeState(inp,inp.type==='password');
 inp.focus({preventScroll:true});
});
function pwValidClient(p){return typeof p==='string'&&p.length>=6&&p.length<=128&&/[A-Za-z]/.test(p)&&/[0-9]/.test(p)}
function pwField(label,id,ph,ac){return `<div class="pw-field"><span>${esc(label)}</span>${pwInputHtml(id,ph,ac)}</div>`}
function pwMatchP(){return `<p class="pass-hint" id="pwMatchHint" style="margin:6px 0 0;font-size:.78rem"></p>`}
function bindPwMatch(p1Id,p2Id,hintId){
 const a=$(p1Id),b=$(p2Id),h=$(hintId);if(!a||!b||!h)return;
 const up=()=>{
  const va=a.value,vb=b.value;
  if(!va&&!vb){h.textContent='';h.classList.remove('ok');return}
  if(vb&&va===vb){h.textContent='✓ 两次输入一致';h.classList.add('ok')}
  else{h.textContent=vb?'两次输入的密码还不一致，请核对':'请再输入一次，确认新密码无误';h.classList.remove('ok')}
 };
 a.addEventListener('input',up);b.addEventListener('input',up);
}
function bindPwEnter(root,btnId){
 root.querySelectorAll('input').forEach(i=>{i.onkeydown=ev=>{if(ev.key==='Enter'){ev.preventDefault();const b=$(btnId);if(b&&!b.disabled)b.click()}};i.addEventListener('input',()=>{const m=root.querySelector('.pw-msg');if(m)m.textContent=''})});
}
function pwMsgHtml(id){return `<p class="pw-msg" id="${id}" role="alert"></p>`}
function setPwMsg(id,msg){const el=$(id);if(el)el.textContent=msg||''}
function pwDlgHead(title,sub){return `<div class="set-head" style="margin-bottom:4px"><div><h3 style="margin:0;font-size:1.08rem">${esc(title)}</h3><small>${esc(sub||'')}</small></div><button type="button" class="outline" data-pwd="close" style="margin-left:auto">关闭</button></div>`}
function pwCodeBoxHtml(code){return `<div class="pw-code-box" id="pwCodeBox" tabindex="0">${esc(code)}</div><p class="pw-code-note">请抄在纸上或存进密码管理器。关闭窗口后系统不再完整显示这串找回码；找回码不区分大小写，输入时横杠可以省略。</p>`}
async function copyTextSafe(t,btn){
 try{
  if(navigator.clipboard&&window.isSecureContext)await navigator.clipboard.writeText(t);
  else{const ta=document.createElement('textarea');ta.value=t;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove()}
 }catch(e){toast('自动复制未成功，请手动选中找回码复制');return}
 if(btn){const old=btn.textContent;btn.textContent='已复制';setTimeout(()=>{if(btn.isConnected)btn.textContent=old},1500)}
}
function updateSecInfoFrom(r){secInfo={hasSq:!!r.hasSecQuestion,question:r.secQuestion||'',hasRc:!!r.hasRecoveryCode}}
function closeAllPwDialogs(silent){
 if(pwDlg){if(pwDlg.open)pwDlg.close();pwDlg.innerHTML='';pwDlg.dataset.code=''}
 if(pwForgotDlg){if(pwForgotDlg.open)pwForgotDlg.close();pwForgotDlg.innerHTML=''}
 pwForgotState={mode:'q',step:'input',name:'',question:'',newCode:''};
}
function ensurePwDlg(){
 if(pwDlg&&pwDlg.isConnected)return pwDlg;
 pwDlg=document.createElement('dialog');
 pwDlg.id='pwDialog';pwDlg.className='lg-dialog pw-dialog';
 pwDlg.addEventListener('click',e=>{
  const b=e.target.closest('[data-pwd]');
  if(b){e.stopPropagation();if(b.disabled)return;const k=b.dataset.pwd;
   if(k==='close')pwDlg.close();
   else if(k==='submitChange')submitPwChange(b);
   else if(k==='submitQuestion')submitPwQuestion(b,false);
   else if(k==='clearQuestion')submitPwQuestion(b,true);
   else if(k==='submitCodeGen')submitPwCodeGen(b);
   else if(k==='copyCode')copyTextSafe(pwDlg.dataset.code||'',b);
   return}
  if(e.target===pwDlg){const r=pwDlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)pwDlg.close()}
 });
 pwDlg.addEventListener('close',()=>{pwDlg.innerHTML='';pwDlg.dataset.code=''});
 document.body.appendChild(pwDlg);
 return pwDlg;
}
function openPwChange(){
 if(!d||isDemoAccount)return;
 const dlg=ensurePwDlg();
 dlg.innerHTML=`<div class="pw-dlg-body">${pwDlgHead('修改登录密码','新密码需输入两次确认 · 修改后其它设备会退出登录')}
  ${pwField('当前密码','pwChangeOld','输入你现在的登录密码','current-password')}
  ${pwField('新密码','pwChangeNew','6–128 位，需同时包含字母和数字','new-password')}
  ${pwField('确认新密码','pwChangeNew2','再输入一遍新密码','new-password')}
  ${pwMatchP()}${pwMsgHtml('pwDlgMsg')}
  <div class="pw-actions"><button type="button" class="outline" data-pwd="close">取消</button><button type="button" class="primary" id="pwDlgSubmit" data-pwd="submitChange">确认修改</button></div>
 </div>`;
 bindPwMatch('pwChangeNew','pwChangeNew2','pwMatchHint');
 bindPwEnter(dlg,'pwDlgSubmit');
 if(!dlg.open)dlg.showModal();
 $('pwChangeOld').focus({preventScroll:true});
}
async function submitPwChange(btn){
 const old=$('pwChangeOld').value,p=$('pwChangeNew').value,p2=$('pwChangeNew2').value;
 if(!old)return setPwMsg('pwDlgMsg','请输入当前密码');
 if(!pwValidClient(p))return setPwMsg('pwDlgMsg',PW_RULE_MSG);
 if(p!==p2)return setPwMsg('pwDlgMsg','两次输入的新密码不一致');
 setPwMsg('pwDlgMsg','');btn.disabled=true;
 try{
  await api('password/change',{old,password:p,password2:p2});
  if(pwDlg&&pwDlg.open)pwDlg.close();
  toast('密码已修改，其它登录状态已退出');
 }catch(e){setPwMsg('pwDlgMsg',(e&&e.message)||'修改失败')}finally{if(btn.isConnected)btn.disabled=false}
}
function openPwQuestion(){
 if(!d||isDemoAccount)return;
 const dlg=ensurePwDlg();
 const curQ=secInfo&&secInfo.question?secInfo.question:SEC_QUESTION_LIST[0];
 const opts=SEC_QUESTION_LIST.map(q=>`<option value="${esc(q)}"${q===curQ?' selected':''}>${esc(q)}</option>`).join('');
 dlg.innerHTML=`<div class="pw-dlg-body">${pwDlgHead(secInfo&&secInfo.hasSq?'修改密保问题':'设置密保问题','忘记密码时可用密保答案在登录页自助重置密码')}
  <p class="pw-tip">答案不区分大小写，首尾空格不计。请选一个只有你自己知道答案的问题，不要填容易猜到的内容。答案只存加密哈希，不存明文。</p>
  <div class="pw-field"><span>密保问题</span><select id="pwSqQuestion">${opts}</select></div>
  ${pwField('密保答案','pwSqAns','2–64 字，不能与用户名相同','off')}
  ${pwField('确认密保答案','pwSqAns2','再输入一遍密保答案','off')}
  ${pwField('当前密码（验证本人操作）','pwSqOld','输入当前登录密码','current-password')}
  <p class="pass-hint" id="pwSqMatchHint" style="margin:6px 0 0;font-size:.78rem"></p>${pwMsgHtml('pwDlgMsg')}
  <div class="pw-actions">
   ${secInfo&&secInfo.hasSq?'<button type="button" class="soft" id="pwClearSqBtn" data-pwd="clearQuestion">清除密保问题</button>':''}
   <span class="spacer"></span>
   <button type="button" class="outline" data-pwd="close">取消</button>
   <button type="button" class="primary" id="pwDlgSubmit" data-pwd="submitQuestion">保存密保</button>
  </div>
 </div>`;
 const a=$('pwSqAns'),b=$('pwSqAns2'),h=$('pwSqMatchHint');
 const up=()=>{const va=a.value.trim(),vb=b.value.trim();if(!va&&!vb){h.textContent='';h.classList.remove('ok');return}if(vb&&va.toLowerCase()===vb.toLowerCase()){h.textContent='✓ 两次答案一致';h.classList.add('ok')}else{h.textContent=vb?'两次答案还不一致，请核对':'请再输入一次，确认答案无误';h.classList.remove('ok')}};
 a.addEventListener('input',up);b.addEventListener('input',up);
 bindPwEnter(dlg,'pwDlgSubmit');
 if(!dlg.open)dlg.showModal();
 $('pwSqAns').focus({preventScroll:true});
}
async function submitPwQuestion(btn,clearFlag){
 const password=$('pwSqOld').value;
 if(!password)return setPwMsg('pwDlgMsg','请输入当前密码以验证本人操作');
 const body={password};
 if(clearFlag){if(!confirm('确定清除当前密保问题吗？清除后将不能用密保找回密码。'))return;body.clear=true}
 else{
  const q=$('pwSqQuestion').value,ans=$('pwSqAns').value.trim(),ans2=$('pwSqAns2').value.trim();
  if(ans.length<2||ans.length>64)return setPwMsg('pwDlgMsg','密保答案需 2–64 字');
  if(ans.toLowerCase()===String(userName||'').toLowerCase())return setPwMsg('pwDlgMsg','密保答案不能与用户名相同');
  if(ans.toLowerCase()!==ans2.toLowerCase())return setPwMsg('pwDlgMsg','两次输入的密保答案不一致');
  Object.assign(body,{question:q,answer:ans,answer2:ans2});
 }
 setPwMsg('pwDlgMsg','');btn.disabled=true;
 try{
  const r=await api('password/recovery/set-question',body);
  updateSecInfoFrom(r);
  if(pwDlg&&pwDlg.open)pwDlg.close();
  toast(clearFlag?'已清除密保问题':'密保问题已保存');
  if(page==='settings')render();
 }catch(e){setPwMsg('pwDlgMsg',(e&&e.message)||'保存失败')}finally{if(btn.isConnected)btn.disabled=false}
}
function openPwCodeGen(){
 if(!d||isDemoAccount)return;
 const dlg=ensurePwDlg();
 dlg.innerHTML=`<div class="pw-dlg-body">${pwDlgHead(secInfo&&secInfo.hasRc?'重新生成找回码':'生成找回码','不依赖网络也能找回密码的备用凭证')}
  <p class="pw-tip">${secInfo&&secInfo.hasRc?'你已经有找回码。重新生成后，旧找回码会立即失效，请务必保存这次新显示的找回码。':'找回码是一串 16 位字符。忘记密码且不想回答密保问题时，可以在登录页用找回码直接重置密码。完整找回码只在生成成功时显示一次。'}</p>
  ${pwField('当前密码（验证本人操作）','pwRcOld','输入当前登录密码','current-password')}
  ${pwMsgHtml('pwDlgMsg')}
  <div class="pw-actions"><button type="button" class="outline" data-pwd="close">取消</button><button type="button" class="primary" id="pwDlgSubmit" data-pwd="submitCodeGen">生成找回码</button></div>
 </div>`;
 bindPwEnter(dlg,'pwDlgSubmit');
 if(!dlg.open)dlg.showModal();
 $('pwRcOld').focus({preventScroll:true});
}
async function submitPwCodeGen(btn){
 const password=$('pwRcOld').value;
 if(!password)return setPwMsg('pwDlgMsg','请输入当前密码以验证本人操作');
 setPwMsg('pwDlgMsg','');btn.disabled=true;
 try{
  const r=await api('password/recovery/gen-code',{password});
  updateSecInfoFrom(r);
  if(page==='settings')render();
  openPwCodeView(r.recoveryCode);
 }catch(e){setPwMsg('pwDlgMsg',(e&&e.message)||'生成失败')}finally{if(btn.isConnected)btn.disabled=false}
}
function openPwCodeView(code){
 const dlg=ensurePwDlg();
 dlg.dataset.code=code||'';
 dlg.innerHTML=`<div class="pw-dlg-body">${pwDlgHead('保存你的找回码','完整找回码只显示这一次')}
  ${pwCodeBoxHtml(code)}
  <div class="pw-actions"><button type="button" class="outline" data-pwd="copyCode">复制找回码</button><button type="button" class="primary" data-pwd="close">我已妥善保存</button></div>
 </div>`;
 if(!dlg.open)dlg.showModal();
}
function passwordCardHtml(){
 if(isDemoAccount){
  return `<div class="panel set-card pw-card"><div class="set-head"><span class="set-badge sb-sky pw-badge">${FocusPet3D.iconImg('lock')}</span><div><h3>密码与找回</h3><small>修改密码 · 密保与找回码</small></div><em class="set-state off">试玩模式</em></div><p class="set-desc">当前是试玩账号，密码由系统随机生成，退出或登录状态过期后无法再次登回。想长期保存记录并设置密码找回，请先退出，在登录页点「立即注册」注册正式账号。</p></div>`;
 }
 const st=secInfo||{hasSq:false,question:'',hasRc:false},ready=st.hasSq||st.hasRc;
 return `<div class="panel set-card pw-card"><div class="set-head"><span class="set-badge sb-sky pw-badge">${FocusPet3D.iconImg('lock')}</span><div><h3>密码与找回</h3><small>修改密码 · 密保问题与找回码</small></div><em class="set-state ${ready?'on':'off'}">${ready?'已设找回':'未设找回'}</em></div><p class="set-desc">新密码都需输入两次确认。提前设好密保问题或找回码后，忘记密码时可在登录页点「忘记密码？」自助重置，不用手机号、不花费用。</p><div class="pw-sec-rows"><div><span>密保问题</span><b>${st.hasSq?'已设置':'未设置'}</b>${st.hasSq?`<small>${esc(st.question)}</small>`:''}</div><div><span>找回码</span><b>${st.hasRc?'已生成':'未生成'}</b>${st.hasRc?'<small>完整内容只在生成时显示</small>':''}</div></div><div class="set-dpb-actions"><button type="button" class="primary" data-pw-open="change">修改密码</button><button type="button" class="outline" data-pw-open="question">${st.hasSq?'修改密保':'设置密保'}</button><button type="button" class="outline" data-pw-open="codeGen">${st.hasRc?'重新生成找回码':'生成找回码'}</button></div></div>`;
}
document.addEventListener('click',e=>{
 const b=e.target.closest&&e.target.closest('[data-pw-open]');
 if(!b)return;
 if(!d||isDemoAccount)return;
 const k=b.dataset.pwOpen;
 if(k==='change')openPwChange();else if(k==='question')openPwQuestion();else if(k==='codeGen')openPwCodeGen();
});

function ensurePwForgotDlg(){
 if(pwForgotDlg&&pwForgotDlg.isConnected)return pwForgotDlg;
 pwForgotDlg=document.createElement('dialog');
 pwForgotDlg.id='pwForgotDialog';pwForgotDlg.className='lg-dialog pw-dialog';
 pwForgotDlg.addEventListener('click',e=>{
  const b=e.target.closest('[data-pwf]');
  if(b){e.stopPropagation();if(b.disabled)return;const k=b.dataset.pwf;
   if(k==='close')pwForgotDlg.close();
   else if(k==='modeQ'||k==='modeRc'){const n=$('pwfName');if(n)pwForgotState.name=n.value.trim();pwForgotState.mode=k==='modeRc'?'rc':'q';pwForgotState.step='input';pwForgotState.question='';pwForgotState.newCode='';renderPwForgot();setTimeout(()=>{const f=k==='modeRc'?$('pwfName'):$('pwfName');if(f)f.focus({preventScroll:true})},30)}
   else if(k==='lookupQ')lookupForgotQuestion(b);
   else if(k==='submitByQ')submitForgotByQuestion(b);
   else if(k==='submitByRc')submitForgotByCode(b);
   else if(k==='backInput'){const n=$('pwfName');if(n)pwForgotState.name=n.value.trim();pwForgotState.step='input';pwForgotState.question='';pwForgotState.newCode='';renderPwForgot();setTimeout(()=>$('pwfName')&&$('pwfName').focus({preventScroll:true}),30)}
   else if(k==='copyCode')copyTextSafe(pwForgotState.newCode||'',b);
   else if(k==='backLogin')backToLoginFromForgot();
   return}
  if(e.target===pwForgotDlg){const r=pwForgotDlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)pwForgotDlg.close()}
 });
 pwForgotDlg.addEventListener('close',()=>{pwForgotDlg.innerHTML='';pwForgotState={mode:'q',step:'input',name:'',question:'',newCode:''}});
 document.body.appendChild(pwForgotDlg);
 return pwForgotDlg;
}
function openPwForgot(){
 const dlg=ensurePwForgotDlg();
 pwForgotState={mode:'q',step:'input',name:$('username').value.trim(),question:'',newCode:''};
 renderPwForgot();
 if(!dlg.open)dlg.showModal();
 setTimeout(()=>$('pwfName')&&$('pwfName').focus({preventScroll:true}),30);
}
function renderPwForgot(){
 const dlg=ensurePwForgotDlg(),st=pwForgotState;
 let inner=`<div class="pw-dlg-body"><div class="set-head" style="margin-bottom:6px"><div><h3 style="margin:0;font-size:1.1rem">找回密码</h3><small>用提前设置的密保问题或找回码自助重置</small></div><button type="button" class="outline" data-pwf="close" style="margin-left:auto">关闭</button></div>`;
 if(st.step!=='done')inner+=`<div class="pw-tabs" role="tablist"><button type="button" data-pwf="modeQ" class="${st.mode==='q'?'selected':''}" aria-selected="${st.mode==='q'}">密保问题找回</button><button type="button" data-pwf="modeRc" class="${st.mode==='rc'?'selected':''}" aria-selected="${st.mode==='rc'}">找回码找回</button></div>`;
 if(st.mode==='q'&&st.step==='input'){
  inner+=`<p class="pw-tip">输入注册时的用户名，下一步会显示你提前设置的密保问题。</p>
   <div class="pw-field"><span>用户名</span><input id="pwfName" type="text" autocomplete="username" maxlength="24" placeholder="输入注册时的用户名" value="${esc(st.name)}"></div>
   ${pwMsgHtml('pwfMsg')}
   <div class="pw-actions"><button type="button" class="outline" data-pwf="close">返回登录</button><button type="button" class="primary" id="pwfSubmit" data-pwf="lookupQ">下一步</button></div>`;
 }else if(st.mode==='q'&&st.step==='question'){
  inner+=`<div style="margin-top:10px" class="pw-user-chip"><span>账号：${esc(st.name)}</span><button type="button" class="outline" data-pwf="backInput" style="padding:3px 10px;font-size:.76rem">更换账号</button></div>
   <div class="pw-question-box">密保问题：${esc(st.question)}</div>
   ${pwField('密保答案','pwfAnswer','输入你之前设置的密保答案','off')}
   ${pwField('新密码','pwfNew','6–128 位，需同时包含字母和数字','new-password')}
   ${pwField('确认新密码','pwfNew2','再输入一遍新密码','new-password')}
   ${pwMatchP()}${pwMsgHtml('pwfMsg')}
   <div class="pw-actions"><button type="button" class="outline" data-pwf="backInput">上一步</button><button type="button" class="primary" id="pwfSubmit" data-pwf="submitByQ">重置密码</button></div>`;
 }else if(st.mode==='rc'&&st.step==='input'){
  inner+=`<p class="pw-tip">输入用户名和找回码即可重设密码。重设成功后旧找回码失效，系统会自动给你一个新的找回码。</p>
   <div class="pw-field"><span>用户名</span><input id="pwfName" type="text" autocomplete="username" maxlength="24" placeholder="输入注册时的用户名" value="${esc(st.name)}"></div>
   <div class="pw-field"><span>找回码</span><input id="pwfCode" type="text" autocomplete="off" spellcheck="false" placeholder="例如 K7M2-9PQR-3XT8-VBND"></div>
   ${pwField('新密码','pwfNew','6–128 位，需同时包含字母和数字','new-password')}
   ${pwField('确认新密码','pwfNew2','再输入一遍新密码','new-password')}
   ${pwMatchP()}${pwMsgHtml('pwfMsg')}
   <div class="pw-actions"><button type="button" class="outline" data-pwf="close">返回登录</button><button type="button" class="primary" id="pwfSubmit" data-pwf="submitByRc">重置密码</button></div>`;
 }else{
  inner+=`<div class="pw-question-box" style="border-color:#3f7fd9;background:#eef6ff">密码已重置成功</div>
   <p class="pw-tip">现在请回到登录页，用用户名和新密码登录。</p>`;
  if(st.newCode){
   inner+=`<p class="pw-code-note" style="font-weight:700;color:#1f2b5c">你刚才使用的找回码已失效。这是系统为你生成的<strong>新找回码</strong>，请重新抄好保存：</p>${pwCodeBoxHtml(st.newCode)}
    <div class="pw-actions"><button type="button" class="outline" data-pwf="copyCode">复制找回码</button><button type="button" class="primary" data-pwf="backLogin">我已保存，返回登录</button></div>`;
  }else{
   inner+=`<div class="pw-actions"><button type="button" class="primary" data-pwf="backLogin">返回登录</button></div>`;
  }
 }
 inner+=`<p class="pw-cli-tip">没设置过密保和找回码，或者都忘了？在你电脑上打开软件所在文件夹的终端，运行 <code>python3 reset_password.py</code>（Windows 用 <code>py -3 reset_password.py</code>）可以直接在本机重置密码，不需要原密码。</p></div>`;
 dlg.innerHTML=inner;
 bindPwMatch('pwfNew','pwfNew2','pwMatchHint');
 bindPwEnter(dlg,'pwfSubmit');
 if(st.step==='question')setTimeout(()=>$('pwfAnswer')&&$('pwfAnswer').focus({preventScroll:true}),30);
}
async function lookupForgotQuestion(btn){
 const name=$('pwfName').value.trim();
 if(name.length<2)return setPwMsg('pwfMsg','请输入 2–24 字的用户名');
 setPwMsg('pwfMsg','');btn.disabled=true;
 try{
  const r=await api('password/forgot/question',{name});
  pwForgotState.name=name;pwForgotState.question=r.question||'';pwForgotState.step='question';
  renderPwForgot();
 }catch(e){setPwMsg('pwfMsg',(e&&e.message)||'查询失败')}finally{if(btn.isConnected)btn.disabled=false}
}
async function submitForgotByQuestion(btn){
 const answer=$('pwfAnswer').value,p=$('pwfNew').value,p2=$('pwfNew2').value,name=pwForgotState.name;
 if(!answer.trim())return setPwMsg('pwfMsg','请输入密保答案');
 if(!pwValidClient(p))return setPwMsg('pwfMsg',PW_RULE_MSG);
 if(p!==p2)return setPwMsg('pwfMsg','两次输入的新密码不一致');
 setPwMsg('pwfMsg','');btn.disabled=true;
 try{
  await api('password/forgot/by-question',{name,answer,password:p,password2:p2});
  pwForgotState.step='done';pwForgotState.newCode='';pwForgotState.question='';
  renderPwForgot();
 }catch(e){setPwMsg('pwfMsg',(e&&e.message)||'重置失败')}finally{if(btn.isConnected)btn.disabled=false}
}
async function submitForgotByCode(btn){
 const name=$('pwfName').value.trim(),code=$('pwfCode').value,p=$('pwfNew').value,p2=$('pwfNew2').value;
 if(!name)return setPwMsg('pwfMsg','请输入用户名');
 if(!code.trim())return setPwMsg('pwfMsg','请输入找回码');
 if(!pwValidClient(p))return setPwMsg('pwfMsg',PW_RULE_MSG);
 if(p!==p2)return setPwMsg('pwfMsg','两次输入的新密码不一致');
 setPwMsg('pwfMsg','');btn.disabled=true;
 try{
  const r=await api('password/forgot/by-code',{name,code,password:p,password2:p2});
  pwForgotState.name=name;pwForgotState.step='done';pwForgotState.newCode=r.recoveryCode||'';
  renderPwForgot();
 }catch(e){setPwMsg('pwfMsg',(e&&e.message)||'重置失败')}finally{if(btn.isConnected)btn.disabled=false}
}
function backToLoginFromForgot(){
 const name=pwForgotState.name;
 if(pwForgotDlg&&pwForgotDlg.open)pwForgotDlg.close();
 setRegister(false);
 $('username').value=name;$('password').value='';syncPwEyeState($('password'),false);
 $('authError').textContent='';
 $('password').focus({preventScroll:true});
 toast('密码已重置，请输入新密码登录');
}
if($('forgotPwBtn'))$('forgotPwBtn').onclick=()=>openPwForgot();

function settings(){
 if(!localAiTried&&!localAiStatusLoading)localAiEnsureStatus();
 const todayMin=Math.floor(today()/60),goalPct=Math.max(0,Math.min(100,Math.round(todayMin/Math.max(1,d.goal)*100))),bgOn=dailyPageBgOn(),bgId=dailyPageBgSceneId(),bOff=bubbleDensityMode()==='off';
 return `<div class="settings-page"><section class="settings-hero"><div class="sh-main"><span class="eyebrow">MY COZY HOME · 家园管理</span><h2>设置与数据</h2><p>你的家园，由你掌管。调整学习节奏、隐私与背景偏好，萌宠陪你按舒服的节奏进步。</p><div class="sh-tags"><span>0 广告</span><span>无充值</span><span>${localBundleOn?'数据保存在本机':'自动云端保存'}</span></div></div><div class="sh-goal"><div class="sh-goal-head"><span>今日目标进度</span><b>${todayMin} / ${d.goal} 分钟</b></div><div class="sh-bar"><i style="width:${goalPct}%"></i></div><small>${goalPct>=100?'今日目标已达成，继续保持节奏':('已完成 '+goalPct+'%，再专注 '+Math.max(0,d.goal-todayMin)+' 分钟即可达成')}</small></div></section><div class="settings-grid">${localAiCardHtml()}${passwordCardHtml()}${uiThemeCardHtml()}
<div class="panel set-card set-goal"><div class="set-head"><span class="set-badge sb-mint">${FocusPet3D.iconImg('clock')}</span><div><h3>每日目标</h3><small>设定舒服的学习节奏</small></div></div><p class="set-desc">每天累计专注达到目标，学习每 15 分钟还会掉落农场种子。</p><div class="goal-row"><label class="goal-input" for="goal"><input id="goal" type="number" min="1" max="1440" value="${d.goal}"><span>分钟</span></label><button class="primary goal-btn" data-action="goal">保存目标</button></div><div class="goal-presets"><span>快捷填入：</span><button type="button" onclick="document.getElementById('goal').value=30">30 分</button><button type="button" onclick="document.getElementById('goal').value=60">60 分</button><button type="button" onclick="document.getElementById('goal').value=90">90 分</button><button type="button" onclick="document.getElementById('goal').value=120">120 分</button></div></div>
<div class="panel set-card set-privacy"><div class="set-head"><span class="set-badge sb-lav">${FocusPet3D.iconImg('lock')}</span><div><h3>隐私与社交</h3><small>决定谁可以看到你</small></div><em class="set-state ${d.public?'on':'off'}">${d.public?'公开中':'私密中'}</em></div><p class="set-desc">关闭后，其他伙伴的排行、搜索与伙伴广场不再展示你，他人也不能进入你的家园拜访。</p><label class="privacy-switch" for="visibility"><span><b>公开排行及好友拜访</b><small>${d.public?'好友现在可以来你的农场浇水互动':'他人无法查看你的排行与家园数据'}</small></span><span class="sw-track"><input id="visibility" type="checkbox" ${d.public?'checked':''}><i></i></span></label></div>
<div class="panel set-card set-daily-bg"><div class="set-head"><span class="set-badge sb-sky">${FocusPet3D.iconImg('chart')}</span><div><h3>界面与舞台背景</h3><small>界面像素背景与伙伴舞台来源</small></div><em class="set-state ${bgOn?'on':'off'}">${bgOn?'已开启':'已关闭'}</em></div><div class="set-dpb-preview"><canvas class="set-bg-live-canvas" data-live-scene="${esc(bgId)}" aria-hidden="true"></canvas><span>本页背景 · ${esc(bgOn?uiBgSceneLabel(uiBgRawValue('settings')):'经典浅色')}</span></div><p class="set-desc">界面背景可在商店「背景」页按全部界面或单个页面应用；伙伴舞台可选择展示已装备背景或今日天幕。</p><div class="set-dpb-actions"><button type="button" class="${bgOn?'outline':'primary'}" data-action="dailyPageBgToggle">${bgOn?'关闭本页像素背景':'开启本页像素背景'}</button></div><div class="set-dpb-actions set-bg-quick-row"><button type="button" class="outline" data-action="uiBgQuick" data-value="daily">全部跟随今日天幕</button><button type="button" class="outline" data-action="uiBgQuick" data-value="off">全部关闭界面背景</button><button type="button" class="outline" data-page="shop">去商店按页挑选</button></div><div class="ds-mode-seg set-stage-mode-seg" role="group" aria-label="伙伴舞台背景来源"><button type="button" class="${stageBgMode()==='daily'?'on':''}" data-daily="mode" data-mode="daily">舞台：每日天幕</button><button type="button" class="${stageBgMode()==='shop'?'on':''}" data-daily="mode" data-mode="shop">舞台：我的背景</button></div></div>
<div class="panel set-card set-bubble"><div class="set-head"><span class="set-badge sb-mint">${FocusPet3D.iconImg('bubble')}</span><div><h3>飘屏气泡设置</h3><small>控制悬浮气泡开关、密度与飘过范围</small></div><em class="set-state ${bOff?'off':'on'}">${bOff?'已关闭':'开启中'}</em></div><p class="set-desc">可一键关闭悬浮气泡生成，或调整飘屏密度与范围；设置会自动保存到账号，刷新后依然生效。</p>${bubbleDensityPickerHtml('settings')}<div class="bub-range-wrap ${bOff?'is-off':''}">${bubbleRangePickerHtml('settings')}</div><div class="set-bubble-actions"><button type="button" class="outline" data-action="bubbleStudio">${FocusPet3D.iconImg('bubble','px')} 打开气泡衣橱换皮肤</button></div></div>
<div class="panel set-card set-backup"><div class="set-head"><span class="set-badge sb-peach">${FocusPet3D.iconImg('chart')}</span><div><h3>数据导出</h3><small>把学习成果带在身边</small></div></div><p class="set-desc">${localBundleOn?'数据保存在这台电脑的本地数据库，会自动记录。':'数据保存在服务器的 SQLite 数据库，会自动记录。'}个人备份仅用于留存，不可直接导入排行榜。</p><div class="export-list"><button type="button" class="export-btn" data-action="backup"><span class="ex-ic">JSON</span><span class="ex-txt"><b>导出个人数据</b><small>完整个人备份文件 · 留存纪念</small></span><span class="ex-arrow">↓</span></button><button type="button" class="export-btn" data-action="csv"><span class="ex-ic">CSV</span><span class="ex-txt"><b>学习记录 CSV</b><small>可用 Excel / 表格软件打开</small></span><span class="ex-arrow">↓</span></button></div></div>
<div class="panel set-card set-about"><div class="set-head"><img src="logo.png?v=074" alt="" class="about-logo"><div><h3>星屿伴读</h3><small>V0.15 像素版 · 专注学习 · 萌宠养成</small></div></div><p class="set-desc">学习、养成、农场与好友拜访，把每一次专注变成陪伴萌宠的快乐时光。</p><div class="about-id"><span>我的专属 ID</span><b>${esc(userFpid||'—')}</b><em>专属居民</em></div><div class="about-actions"><button type="button" class="soft" data-action="copyFpid">复制 ID</button><a class="outline studio-link" href="/models-demo.html" target="_blank" rel="noopener">试衣间 ↗</a></div><div class="about-actions set-fb-row"><button type="button" class="soft fb-open-btn" data-fb="open"><span>意见反馈</span><b class="fb-reply-dot" ${fbReplyUnread?'':'hidden'}>${fbReplyUnread>99?'99+':fbReplyUnread}</b></button>${isAdmin()?'<button type="button" class="soft" data-page="manage">管理者中心</button>':''}</div></div>
</div></div>`;
}
const CROPS={clover:{name:'幸运草',seeds:0,minutes:15,coins:3,sell:1},carrot:{name:'胡萝卜',seeds:1,minutes:20,coins:5,sell:11},sunflower:{name:'向日葵',seeds:1,minutes:30,coins:8,sell:15},blueberry:{name:'蓝莓',seeds:2,minutes:40,coins:9,sell:20},tomato:{name:'番茄',seeds:2,minutes:45,coins:12,sell:25},corn:{name:'甜玉米',seeds:2,minutes:50,coins:13,sell:28},strawberry:{name:'草莓',seeds:2,minutes:60,coins:16,sell:36},peach:{name:'水蜜桃',seeds:3,minutes:75,coins:20,sell:45},grape:{name:'紫葡萄',seeds:3,minutes:90,coins:23,sell:56},watermelon:{name:'大西瓜',seeds:4,minutes:105,coins:28,sell:66},pumpkin:{name:'金南瓜',seeds:3,minutes:120,coins:34,sell:76},dragonfruit:{name:'火龙果',seeds:4,minutes:150,coins:40,sell:90}};
const cropPrice=k=>CROPS[k].sell;
const cropNotes={clover:'嫩绿的小小幸运，适合第一次照料田地。',carrot:'甜脆的橙色根茎，藏在松软的土壤里。',sunflower:'迎着阳光长大的花盘，是田野里的好心情。',blueberry:'一丛蓝紫色的小宝石，颗颗饱满带着清甜果香。',tomato:'从青绿到鲜红，一藤收获饱满果实。',corn:'金黄玉米粒排得整整齐齐，煮着吃最香甜。',strawberry:'白花之后会结出红果，需要多一点耐心。',peach:'粉扑扑的水蜜桃挂满枝头，软糯又多汁。',grape:'藤蔓下垂着沉甸甸的紫葡萄，晶莹又透亮。',watermelon:'圆滚滚的绿皮大西瓜，一刀切下满是清爽。',pumpkin:'沉甸甸的金色南瓜，是秋天最温暖的收成。',dragonfruit:'火红的外衣藏着清甜果肉，是农场里的稀罕宝贝。'};
function showCrop(key){
 const c=CROPS[key];if(!c)return;const item=shopItems.find(z=>z.kind==='seed'&&z.crop===key),owned=d.seedBag?.[key]||0,dlg=$('modal');dlg.classList.remove('care-dialog','resource-dialog');delete dlg.dataset.resource;delete dlg.dataset.petId;
 $('modalContent').innerHTML=`<div class="dialog-hero crop-hero"><div><div class="eyebrow">CROP FIELD GUIDE / 作物图鉴</div><h2>${c.name}</h2><p>${cropNotes[key]}</p></div><button class="dialog-close" data-action="close" aria-label="关闭">×</button></div><div class="crop-detail-body"><div class="crop-detail-main"><div class="crop-detail-art"><svg viewBox="0 0 32 32" shape-rendering="crispEdges" aria-label="成熟的${c.name}">${cropArt(key,3)}</svg><span>成熟形态</span></div><div class="crop-facts"><div><small>所需学习时长</small><b>${c.minutes} 分钟</b></div><div><small>普通播种</small><b>${c.seeds?c.seeds+' 粒通用种子':'免费播种'}</b></div><div><small>预计收获</small><b>2 份 · 卖 ${cropPrice(key)*2} 金币</b></div><div><small>仓库售价</small><b>${cropPrice(key)} 金币 / 份</b></div></div></div><div class="crop-stage-title"><b>从一粒种子到成熟</b><small>播种 · 发芽 · 生长 · 收获</small></div><div class="crop-detail-stages">${['种子入土','幼苗破土','努力生长','成熟收获'].map((name,i)=>`<div><svg viewBox="0 0 32 32" shape-rendering="crispEdges" aria-hidden="true">${cropArt(key,i)}</svg><b>${name}</b><small>${i===0?'刚刚开始':i===3?'累计学习'+c.minutes+'分':i===1?'约 20%':'约 50%'}</small></div>`).join('')}</div><div class="crop-owned">${FocusPet3D.iconImg('seed','px')} 专属种子袋 <b>${owned} 份</b><span>通用种子 ${d.seeds||0} 粒</span></div></div><div class="dialog-footer"><span>${c.seeds===0?`无需种子袋即可免费播种 · 专注累计 ${c.minutes} 分钟成熟 · 2份全卖 ${cropPrice(key)*2} 金币`:(item?`种子袋 ${item.price} 金币 · 普通播种耗 ${c.seeds} 粒通用种子 · 2份全卖 ${cropPrice(key)*2} 金币（袋装净赚 ${cropPrice(key)*2-item.price}）`:'专属种子可播种 1 次')}</span><div class="actions"><button class="outline" data-action="resourceGo" data-value="farm">去农场</button>${item?`<button class="primary" data-action="buy" data-value="${item.id}" ${d.coins<item.price?'disabled':''}>${item.price} 金币 · 买1份</button>`:''}</div></div>`;
 if(!dlg.open)dlg.showModal();
}
let farmPlot=null;
function farmMapArt(){
 const nowMs=Date.now()+serverOffset,plots=Array.isArray(d?.garden)?d.garden:[],n=Math.max(1,plots.length||6);
 const R=(x,y,w,h,c,op)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"${op!=null?` opacity="${op}"`:''}/>`;
 const flower=(x,y,c)=>`${R(x+3,y,4,4,c)}${R(x,y+3,10,4,c)}${R(x+3,y+6,4,4,c)}${R(x+3,y+3,4,4,'#ffe36b')}`;
 const flowersPos=[[34,206,'#ff8fb3'],[62,236,'#ffffff'],[96,202,'#ffd54a'],[40,278,'#ffd54a'],[86,326,'#ff8fb3'],[44,362,'#ffffff'],[96,392,'#ff8fb3'],[36,472,'#ffffff'],[820,186,'#ff8fb3'],[882,196,'#ffd54a'],[846,238,'#ffffff'],[896,252,'#ff8fb3'],[852,316,'#ffd54a'],[900,338,'#ffffff'],[878,364,'#ff8fb3'],[208,468,'#ffd54a'],[234,488,'#ff8fb3'],[420,452,'#ffffff'],[452,478,'#ffd54a'],[676,462,'#ff8fb3'],[706,484,'#ffffff']];
 const treeDef=`<g id="fmTree2"><rect x="26" y="58" width="12" height="26" fill="#7a5135"/><rect x="30" y="58" width="4" height="26" fill="#9a6a46"/><rect x="14" y="26" width="40" height="38" fill="#3e6d41"/><rect x="4" y="36" width="60" height="26" fill="#3e6d41"/><rect x="18" y="14" width="32" height="50" fill="#56924f"/><rect x="10" y="30" width="48" height="24" fill="#56924f"/><rect x="12" y="28" width="20" height="14" fill="#78b964"/><rect x="34" y="20" width="18" height="16" fill="#85c66e"/><rect x="22" y="16" width="14" height="8" fill="#a2da7d"/></g>`;
 let out=`<svg class="farm-map-art" viewBox="0 0 960 540" shape-rendering="crispEdges" aria-hidden="true"><defs><pattern id="fmGrass2" width="48" height="48" patternUnits="userSpaceOnUse">${R(0,0,48,48,'#a4cf76')}${R(7,10,4,8,'#91bf61')}${R(11,6,4,8,'#bce18a')}${R(34,32,4,8,'#8ab95c')}${R(38,28,4,8,'#bce18a')}${R(22,24,3,3,'#cbeba0')}</pattern>${treeDef}</defs>`;
 out+=`<rect width="960" height="540" fill="url(#fmGrass2)"/>`;
 out+=`<rect x="180" y="174" width="664" height="220" rx="14" fill="#6f9649" opacity=".32"/>`;
 // roads & stepping stones
 out+=`<path d="M0 132H960V162H0zM124 154h34v386h-34z" fill="#d7b77c"/><path d="M0 138H960V156H0zM129 160h24v380h-24z" fill="#ecd39c"/>`;
 for(let x=32;x<940;x+=58)out+=R(x,147,12,5,'#f8e8bc')+R(x+22,143,7,4,'#caa46e');
 for(let y=182;y<520;y+=42)out+=R(138,y,8,4,'#caa46e');
 // perimeter fence
 out+=R(16,10,928,5,'#9a6b43')+R(16,22,928,4,'#c48f56')+R(16,508,928,5,'#9a6b43')+R(16,520,928,4,'#c48f56')+R(8,24,6,486,'#9a6b43')+R(946,24,6,86,'#9a6b43')+R(946,186,6,322,'#9a6b43');
 for(let x=16;x<944;x+=56){out+=R(x,6,14,28,'#9b6a40')+R(x+3,6,8,24,'#d7a468')+R(x-2,4,18,5,'#e7bb82');if(x<116||x>170)out+=R(x,504,14,28,'#9b6a40')+R(x+3,504,8,24,'#d7a468')}
 for(const y of [44,100,196,252,308,364,420,464])out+=R(4,y,20,8,'#d7a468');
 for(const y of [192,248,304,360,416,472])out+=R(940,y,20,8,'#d7a468');
 // barn top-left
 out+=`<g transform="translate(26 32)">${R(4,34,92,66,'#d9584b')}${R(10,40,80,56,'#e86a58')}<polygon points="-4,38 50,2 104,38" fill="#8f3b33"/><polygon points="6,36 50,10 94,36" fill="#b14c40"/>${R(42,0,14,12,'#6d2d28')}${R(30,58,40,42,'#7a3a2d')}${R(35,62,30,38,'#f7efe0')}${R(38,65,24,35,'#5a2e24')}${R(48,74,4,22,'#5a2e24')}${R(48,42,20,14,'#fff3d4')}${R(52,46,12,6,'#8ab8d8')}${R(18,50,8,12,'#f7efe0')}${R(74,50,8,12,'#f7efe0')}</g>`;
 // hay bales & crates near barn
 out+=`${R(96,110,18,18,'#b07a47')}${R(100,114,10,4,'#d39c60')}${R(74,484,28,19,'#e4bd55')}${R(79,484,4,19,'#c2953b')}${R(92,484,4,19,'#c2953b')}${R(78,468,24,16,'#f0cc68')}`;
 // windmill top-right
 out+=`<g><polygon points="852,124 902,124 890,54 864,54" fill="#efe4cc"/><polygon points="858,124 896,124 886,54 868,54" fill="#fbf3df"/><polygon points="856,54 878,32 898,54" fill="#c95949"/><rect x="872" y="96" width="12" height="28" fill="#7b5034"/><rect x="872" y="68" width="12" height="12" fill="#6aa4c9"/><g class="fm-windmill"><rect x="874" y="22" width="8" height="88" fill="#9b6b43"/><rect x="834" y="62" width="88" height="8" fill="#9b6b43"/><rect x="868" y="20" width="20" height="12" fill="#e8c98e"/><rect x="868" y="98" width="20" height="12" fill="#e8c98e"/><rect x="834" y="56" width="12" height="20" fill="#e8c98e"/><rect x="910" y="56" width="12" height="20" fill="#e8c98e"/></g><rect x="875" y="63" width="6" height="6" fill="#5b3d2b"/></g>`;
 // trees
 for(const [tx,ty] of [[44,192],[884,404],[212,52]])out+=`<use href="#fmTree2" transform="translate(${tx} ${ty})"/>`;
 // farmland frame & real beds
 out+=R(196,182,632,202,'#7fa65b')+R(196,182,632,5,'#94bf6b');
 const cols=n<=8?3:n<=12?4:6,rows=Math.ceil(n/cols),cellW=616/cols,cellH=188/rows,fx0=204,fy0=189;
 for(let i=0;i<n;i++){
  const c=i%cols,r=Math.floor(i/cols),bx=fx0+c*cellW+4,by=fy0+r*cellH+3,bw=cellW-8,bh=cellH-6,g=plots[i];
  out+=R(bx+2,by+3,bw,bh,'#5b7a40',.35)+R(bx,by,bw,bh,'#b47c4c')+`<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" fill="none" stroke="#6e472c" stroke-width="3" rx="6"/>`;
  out+=R(bx+4,by+Math.round(bh*0.28),bw-8,2,'#8e5a34')+R(bx+4,by+Math.round(bh*0.56),bw-8,2,'#8e5a34')+R(bx+4,by+Math.round(bh*0.82),bw-8,2,'#8e5a34');
  if(g){
   const ready=g.readyAt<=nowMs,prog=Math.max(0,Math.min(1,(nowMs-g.plantedAt)/Math.max(1,(g.readyAt||g.plantedAt+1)-g.plantedAt)));
   const st=ready?3:prog<.16?0:prog<.42?1:prog<.78?2:3;
   if(ready)out+=`<rect x="${bx+2}" y="${by+2}" width="${bw-4}" height="${bh-4}" fill="#ffe27a" opacity=".28" rx="4"/>`;
   const clusters=bw>128?3:2,size=Math.max(18,Math.min(42,Math.floor(bh*0.86)));
   for(let k=0;k<clusters;k++){
    const cx=Math.round(bx+bw*(k+1)/(clusters+1)-size/2),cy=Math.round(by+bh-size-2);
    out+=`<svg x="${cx}" y="${cy}" width="${size}" height="${size}" viewBox="0 0 32 32">${cropArt(g.crop||'clover',st)}</svg>`;
   }
   if(ready)out+=R(bx+bw-10,by+4,5,5,'#fff6b8');
  }else{
   for(let k=0;k<3;k++)out+=R(Math.round(bx+bw*(k+1)/4),Math.round(by+bh/2),5,3,'#7b4d2d');
  }
 }
 // next expansion dashed slot when fits in grid
 if(plots.length<FARM_MAX_PLOTS&&plots.length%cols!==0){
  const i=plots.length,c=i%cols,r=Math.floor(i/cols),bx=fx0+c*cellW+6,by=fy0+r*cellH+5,bw=cellW-12,bh=cellH-10;
  out+=`<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" fill="#8ab85f" opacity=".5" stroke="#e8f2c8" stroke-width="2" stroke-dasharray="6 4" rx="6"/><text x="${bx+bw/2}" y="${by+bh/2+5}" text-anchor="middle" font-size="18" font-weight="800" fill="#f6ffd9">＋</text>`;
 }
 // scarecrow in strip beside field
 out+=`<g transform="translate(168 190)">${R(12,8,4,48,'#8a5a36')}${R(0,18,28,5,'#8a5a36')}${R(5,20,18,20,'#5b8bd0')}${R(0,15,5,8,'#f3d27a')}${R(23,15,5,8,'#f3d27a')}<rect x="7" y="5" width="14" height="13" fill="#f3d59b"/><rect x="10" y="10" width="2" height="2" fill="#3b2b1d"/><rect x="16" y="10" width="2" height="2" fill="#3b2b1d"/><rect x="2" y="3" width="24" height="4" fill="#d9a548"/><rect x="6" y="-3" width="16" height="6" fill="#ecc05e"/></g>`;
 // pumpkins bottom-left
 for(const [px,py] of [[36,440],[64,456],[34,476]])out+=`${R(px+10,py-4,4,6,'#5d8a3c')}${R(px,py,24,16,'#e8892e')}${R(px+3,py+2,6,12,'#f7ab4f')}${R(px+15,py+2,5,12,'#c86d20')}`;
 // wooden sign bottom meadow
 out+=`<g transform="translate(286 448)">${R(8,34,6,26,'#8a5a36')}${R(82,34,6,26,'#8a5a36')}${R(0,0,96,38,'#a97143')}<rect x="4" y="4" width="88" height="30" fill="#f4dfb4"/><text x="48" y="25" text-anchor="middle" font-size="17" font-weight="800" fill="#6b4328">学习农场</text></g>`;
 // pond bottom-right with lilies, duck & reeds
 out+=`<g><rect x="748" y="392" width="168" height="96" rx="22" fill="#d7c394"/><rect x="754" y="398" width="156" height="84" rx="18" fill="#6cb6de"/><rect x="762" y="404" width="140" height="70" rx="14" fill="#82c8ec"/><rect class="fm-ripple" x="774" y="418" width="26" height="3" fill="#e5f7ff"/><rect class="fm-ripple r2" x="850" y="456" width="34" height="3" fill="#e5f7ff"/>${R(790,444,20,12,'#5ba856')}${R(796,440,10,6,'#6cc267')}${R(796,438,6,6,'#ff8fb3')}${R(864,420,22,12,'#5ba856')}${R(870,416,10,6,'#6cc267')}${R(792,426,16,11,'#ffd84d')}${R(802,422,9,8,'#ffd84d')}${R(810,425,6,3,'#f28c28')}${R(804,424,2,2,'#2c2a2a')}${R(746,406,4,20,'#4e8c46')}${R(740,410,4,18,'#4e8c46')}${R(914,430,4,20,'#4e8c46')}</g>`;
 // flowers
 for(const [fx,fy,c] of flowersPos)out+=flower(fx,fy,c);
 // mushrooms near trees
 for(const [mx,my] of [[96,256],[830,120]])out+=`${R(mx+4,my+8,6,8,'#f8eed6')}${R(mx,my,14,8,'#e05347')}${R(mx+3,my+2,3,3,'#ffffff')}${R(mx+9,my+3,2,2,'#ffffff')}`;
 // farmer + pets sprites on paths/meadow
 out+=R(128,360,28,7,'#4f703a',.3);
 out+=`<svg x="125" y="306" width="34" height="52" viewBox="0 0 24 34">${farmerSvgHtml(myFarmerLook(),24,34).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</svg>`;
 const spots=[[314,136],[436,446],[644,438]];
 const livePets=(d?.pets||[]).filter(p=>!p.archived).slice(0,3);
 livePets.forEach((p,idx)=>{
  const fr=farmGetFrames({type:p.type,outfit:p.outfit||'',head:p.head||''}),url=fr?.urls?.idle?.[0];
  if(!url)return;
  const [px,py]=spots[idx%spots.length];
  out+=`<ellipse cx="${px}" cy="${py}" rx="22" ry="6" fill="#4f703a" opacity=".28"/><image class="fm-pet-bob" href="${url}" x="${px-26}" y="${py-50}" width="52" height="52" preserveAspectRatio="xMidYMid meet"/>`;
 });
 out+='</svg>';
 return out;
}

let lastVisitGarden=[];
function cropStageOf(prog,ready){if(ready)return 3;const p=Math.max(0,Math.min(1,Number(prog)||0));return p<.16?0:p<.42?1:p<.78?2:3}
function plotLiveModel(g,i,nowMs,guest){
 const ready=!!(g&&g.readyAt<=nowMs),crop=g?(CROPS[g.crop]||CROPS.clover):null,key=g?(g.crop||'clover'):'clover';
 const prog=g?(g.readyAt>g.plantedAt?Math.max(0,Math.min(1,(nowMs-g.plantedAt)/(g.readyAt-g.plantedAt))):1):0;
 const stage=g?cropStageOf(prog,ready):-1;
 const picking=!guest&&farmPlot===i;
 const plants=g?Array.from({length:6},(_,n)=>{const p=ready?1:Math.max(0,prog-(n%3)*.035-Math.floor(n/3)*.025),st=cropStageOf(p,ready);return `<span class="crop-sprout stage${st}" style="--i:${n}"><svg viewBox="0 0 32 32" class="crop-svg stage${st}" shape-rendering="crispEdges" aria-hidden="true">${cropArt(key,st)}</svg></span>`}).join(''):'';
 const inner=g?`<span class="crop-bed">${plants}</span>`:'<span class="soil-plus">＋</span>';
 const pct=Math.round(prog*100);
 let label='',action='',tagHtml='';
 if(!g){
  label=guest?'空地':(picking?'已选中空地 · 请在下方选种':'空地 · 点击选种');
  action=guest?'':'farmPlot';
  tagHtml=picking?'<span class="plot-tag">已选中 · 请在下方种子筐选种</span>':'<span class="plot-tag">空闲田地</span>';
 }else{
  const stageWord=stage===0?'刚播种':stage===1?'已发芽':stage===2?'生长中':'即将成熟';
  const minsLeft=Math.max(1,Math.ceil((g.readyAt-nowMs)/60000));
  if(!guest){
   if(ready){label=`${crop.name} · 已成熟，点击收获`;action='harvest';tagHtml=`<span class="plot-tag ripe-tag">收获 ×${Math.max(1,2-(g.stolen||0))} 入仓库</span>`}
   else{label=`${crop.name} · ${stageWord} · 还需${minsLeft}分钟学习${g.watered?' · 已浇水':''}${!(d.active&&d.active.started)?' · 生长已暂停':''}`;action='cropInfo';tagHtml=`<span class="plot-tag">${pct}% · 加速或铲除</span>`}
  }else{
   const kinds=Array.isArray(visitKindsCache[visitId])?visitKindsCache[visitId]:[];
   const hasWater=kinds.includes('water'),hasSteal=kinds.includes('steal');
   label=`${crop.name} · ${ready?'已成熟':stageWord}${!ready?' · 还需'+minsLeft+'分钟':''}${g.watered?' · 已浇水':''}`;
   if(ready&&(g.stolen||0)<2&&!hasSteal){action='steal';tagHtml='<span class="plot-tag guest-op-tag">偷取 1 份放入仓库</span>'}
   else if(!ready&&!g.watered&&!hasWater){action='water';tagHtml='<span class="plot-tag guest-op-tag">帮忙浇水 · 提前 5 分钟</span>'}
   else{
    action='';
    const t=ready?(hasSteal?'今日已偷取':(g.stolen||0)>=2?'该地块已收完':'今日不可偷取'):(hasWater?'今日已浇水':'该地块已浇水');
    tagHtml=`<span class="plot-tag is-done">${t}</span>`;
   }
   if(g.stolen)label+=` · 被取走${g.stolen}份`;
  }
 }
 const htmlSig=g?`${key}|${stage}|${g.watered?1:0}|${action}`:(picking?'emptyPick':'empty');
 return {g,ready,prog,pct,stage,key,label,action,inner,tagHtml,htmlSig,picking,drop:!!(g&&g.watered)};
}
function plotInnerWithBar(m){
 return m.inner+(m.g&&!m.ready?`<span class="plot-bar"><i style="width:${m.pct}%"></i></span>`:'')+(m.drop?'<span class="drop">💧</span>':'');
}
function refreshVisitGiftBtns(){
 if(page!=='visit')return;
 const kinds=Array.isArray(visitKindsCache[visitId])?visitKindsCache[visitId]:[];
 const done=kinds.includes('gift');
 document.querySelectorAll('[data-gift-btn]').forEach(btn=>{
  if(btn.disabled&&btn.dataset.gDone==='1'&&done)return;
  btn.disabled=done;
  btn.textContent=done?'今日已送祝福':'赠送祝福 +5';
  btn.classList.toggle('is-done',done);
  btn.dataset.gDone=done?'1':'0';
 });
}
function refreshFarmLiveDom(){
 if(!d)return;
 if(page==='visit')refreshVisitGiftBtns();
 if(page!=='farm'&&page!=='visit')return;
 const plots=page==='visit'?(Array.isArray(lastVisitGarden)?lastVisitGarden:[]):d.garden;
 if(!Array.isArray(plots))return;
 const guest=page==='visit',nowMs=Date.now()+serverOffset;
 document.querySelectorAll('#content .farm-plot[data-plot]').forEach(box=>{
  const i=Number(box.dataset.plot),m=plotLiveModel(plots[i]||null,i,nowMs,guest);
  box.classList.toggle('planted',!!m.g);box.classList.toggle('empty',!m.g);box.classList.toggle('ripe',m.ready);box.classList.toggle('picking',m.picking);
  const soil=box.querySelector('.soil');if(!soil)return;
  const prevSig=box._hsig||box.dataset.hsig;
  if(prevSig!==m.htmlSig){
   box._hsig=m.htmlSig;
   soil.innerHTML=plotInnerWithBar(m);
   if(m.action){soil.dataset.action=m.action;soil.dataset.value=String(i);soil.disabled=false}
   else{soil.removeAttribute('data-action');soil.disabled=true}
  }
  if(soil.getAttribute('aria-label')!==m.label)soil.setAttribute('aria-label',m.label);
  const bar=soil.querySelector('.plot-bar i');if(bar){const bw=m.pct+'%';if(bar.style.width!==bw)bar.style.width=bw}
  const info=box.querySelector('.plot-info');if(info&&info.textContent!==m.label)info.textContent=m.label;
    if(box._tagHtml!==m.tagHtml){
     box._tagHtml=m.tagHtml;
     const tag=box.querySelector('.plot-tag'),tmp=document.createElement('div');tmp.innerHTML=m.tagHtml;
     if(tag&&tmp.firstElementChild)tag.replaceWith(tmp.firstElementChild);
     else if(tag&&!m.tagHtml)tag.remove();
     else if(!tag&&tmp.firstElementChild)box.appendChild(tmp.firstElementChild);
    }
 });
}
function visitTagsInnerHtml(){
 const c=visitProfileCache[visitId],info=c?c.profileInfo:null;
 const h=info?profileTagBadgesHtml(info):'';
 return h||'<span class="vh-tag-empty">房主暂未设置公开标签</span>';
}
function visitInterStateHtml(){
 const kinds=Array.isArray(visitKindsCache[visitId])?visitKindsCache[visitId]:null,known=kinds!==null,ks=kinds||[];
 const row=(label,done,sub)=>`<div class="vh-st-row"><span>${label}</span><em class="${done?'done':'ok'}">${done?sub.done:sub.ok}</em></div>`;
 return row('赠送祝福',ks.includes('gift'),{ok:'今日可赠送',done:'今日已赠送'})
  +row('帮忙浇水',ks.includes('water'),{ok:known?'今日可浇水':'查询中',done:'今日已浇水'})
  +row('收取作物',ks.includes('steal'),{ok:known?'今日可偷取':'查询中',done:'今日已偷取'});
}
async function renderVisitHome(el,x){
 lastVisitGarden=Array.isArray(x.garden)?x.garden:[];
 const u=x.user||{},kinds=Array.isArray(visitKindsCache[visitId])?visitKindsCache[visitId]:[];
 const giftDone=kinds.includes('gift');
 const pets=[...(x.pets||[])].filter(Boolean).sort((a,b)=>Number(approved.includes(b.type))-Number(approved.includes(a.type)));
 const firstPet=pets[0];
 const pc=visitProfileCache[visitId],bio=pc&&pc.bio?pc.bio:'';
 el.innerHTML=`
 <section class="panel visit-hero">
  <div class="vh-main">
   <div class="vh-ava-wrap">${socialAvatarHtml(u)}<span class="vh-host-chip">房主</span></div>
   <div class="vh-info">
    <div class="eyebrow">FRIENDS' GARDEN · 好友家园</div>
    <h2 class="vh-title">${esc(u.name||'好友')} 的家园 ${adminBadgeHtml(u.id)}</h2>
    <div class="vh-stats">
     <span><b>${duration(u.seconds||0)}</b><small>累计专注</small></span>
     <span><b>${u.pets||pets.length}</b><small>萌宠数量</small></span>
     <span><b>${lastVisitGarden.length}</b><small>田地数量</small></span>
    </div>
    <div class="visit-tags hp-tags">${visitTagsInnerHtml()}</div>
    <p class="vh-bio" ${bio?'':'style="display:none"'}>${esc(bio)}</p>
   </div>
  </div>
  <aside class="vh-side">
   <div class="vh-side-title"><b>今日拜访互动</b><small>每种互动每日限 1 次</small></div>
   <div class="vh-inter-body">${visitInterStateHtml()}</div>
   <button type="button" class="primary vh-quick-gift" data-gift-btn="1" data-action="gift" data-value="${firstPet?esc(firstPet.id):''}" ${!firstPet||giftDone?'disabled':''}>${!firstPet?'房主暂无萌宠':giftDone?'今日已送祝福':'赠送祝福 +5'}</button>
  </aside>
 </section>
 <div class="section-title visit-sec-title"><div><h3>家中萌宠 · ${pets.length} 只</h3><p>此处仅展示伙伴品种与成长状态，萌宠昵称仅主人可见。</p></div></div>
 <div class="cards visit-pet-grid">${pets.length?pets.map(p=>`<article class="panel pet-card visit-pet-card"><div class="scene">${art(p.type,p.seconds,false,p)}</div><h3>${esc(species[p.type]?.name||'伙伴')}</h3><p class="vp-meta">Lv.${level(p)} · 亲密度 ${p.mood||0}</p><button type="button" class="soft visit-gift-btn ${giftDone?'is-done':''}" data-gift-btn="1" data-action="gift" data-value="${esc(p.id)}" ${giftDone?'disabled':''}>${giftDone?'今日已送祝福':'赠送祝福 +5'}</button></article>`).join(''):'<div class="panel empty">好友尚未领养萌宠。</div>'}</div>
 ${garden(lastVisitGarden,true,pets)}
 ${visitLogPanelHtml(x.visits,true)}`;
 mountFarmScene();
 refreshFarmLiveDom();
 const seq=++visitLoadSeq,vid=visitId,ep=accountEpoch;
 Promise.all([
  hubApi('hub/profile?uid='+encodeURIComponent(vid)).catch(()=>null),
  hubApi('hub/visit/state?id='+encodeURIComponent(vid)).catch(()=>null)
 ]).then(([pr,sr])=>{
  if(ep!==accountEpoch||seq!==visitLoadSeq||page!=='visit'||visitId!==vid||!el.isConnected)return;
  if(pr&&pr.profileInfo){
   visitProfileCache[vid]={profileInfo:pr.profileInfo,bio:pr.bio||''};
   try{profileInfoCache[vid]={profileInfo:sanitizeProfileInfoClient(pr.profileInfo),ts:Date.now()}}catch{}
  }
  if(sr&&Array.isArray(sr.kinds))visitKindsCache[vid]=sr.kinds;
  const tags=el.querySelector('.visit-tags');if(tags)tags.innerHTML=visitTagsInnerHtml();
  const bioEl=el.querySelector('.vh-bio');
  if(bioEl){bioEl.textContent=pr&&pr.bio?pr.bio:'';bioEl.style.display=pr&&pr.bio?'':'none'}
  refreshVisitGiftBtns();
  const ib=el.querySelector('.vh-inter-body');if(ib)ib.innerHTML=visitInterStateHtml();
  const hf=el.querySelector('.farm-farmer-host');
  if(hf){
   const mc=visitOwnerMbti(),mg=visitOwnerMbtiGender();
   if(hf.dataset.mbti!==mc||hf.dataset.mbtiG!==mg){
    hf.dataset.mbti=mc;hf.dataset.mbtiG=mg;
    const wrap=hf.querySelector('.ff-svg-wrap');if(wrap)wrap.innerHTML=mbtiFarmerSvgHtml(mc,48,68,mg);
    const nm=hf.querySelector('.ff-name');if(nm)nm.innerHTML='<em class="ff-me-badge">房主</em>'+esc(mc);
   }
  }
  refreshFarmLiveDom();
 });
}
const FO_MEADOW_SVG=`<svg viewBox="0 0 32 32" shape-rendering="crispEdges" aria-hidden="true"><path fill="#7db85c" d="M7 25h2v-5H7zM9 25h2v-7H9zM12 25h2v-4h-2zM19 25h2v-6h-2zM21 25h2v-4h-2z"/><path fill="#6aa64b" d="M5 26h22v2H5z"/><rect x="14" y="18" width="3" height="3" fill="#ffffff"/><rect x="23" y="16" width="2" height="2" fill="#dff0ff"/></svg>`;
function farmOverviewStats(nowMs){
 const plots=Array.isArray(d.garden)?d.garden:[],reclaimed=Math.min(24,plots.length),unreclaimed=Math.max(0,24-reclaimed);
 let ready=0,growing=0,idle=0,progSum=0,moistSum=0;
 const nextTimes=[];
 for(let i=0;i<reclaimed;i++){
  const g=plots[i];
  if(!g){idle++;moistSum+=0.62;continue}
  const m=plotLiveModel(g,i,nowMs,false);
  if(m.ready){ready++;moistSum+=0.86}
  else{growing++;progSum+=m.prog;moistSum+=g.watered?0.93:0.72;nextTimes.push(g.readyAt)}
 }
 const planted=ready+growing,avgGrow=planted>0?Math.round((progSum+ready)/planted*100):0;
 const moist=reclaimed>0?Math.round(moistSum/reclaimed*100):52;
 const moistTxt=moist>=85?'土壤湿润':moist>=70?'墒情适中':moist>=58?'微干宜浇水':'偏干需浇水';
 let nextTxt='';
 if(ready>0)nextTxt=ready+' 块土地已成熟，可前往收获';
 else if(nextTimes.length){nextTimes.sort((a,b)=>a-b);const mins=Math.max(1,Math.ceil((nextTimes[0]-nowMs)/60000));nextTxt='最快约 '+mins+' 分钟后首批成熟'}
 else if(reclaimed>0)nextTxt='土地空闲，可播种新作物';
 else nextTxt='进入农场开垦第一块土地';
 const hr=new Date(nowMs).getHours(),isNight=hr<6||hr>=19;
 const lightTxt=isNight?'夜间 · 星光微光':hr<10?'清晨 · 晨光柔和':hr<16?'白昼 · 日照充足':'傍晚 · 夕照温暖';
 const summary='已开垦 '+reclaimed+' 块 · 在种 '+growing+' 块 · 可收获 '+ready+' 块';
 return {plots,reclaimed,unreclaimed,ready,growing,idle,avgGrow,moist,moistTxt,nextTxt,lightTxt,isNight,seeds:Number(d.seeds)||0,summary};
}
function foPlotMeta(i,plots,nowMs){
 if(i>=plots.length){
  const tip='未开垦草地 · 点击进入农场开垦第 '+(i+1)+' 块土地';
  return {sig:'meadow',cls:'fo-plot is-meadow',inner:FO_MEADOW_SVG,tip};
 }
 const m=plotLiveModel(plots[i]||null,i,nowMs,false);
 const water=m.g&&m.g.watered,st=m.g?(m.stage<0?0:m.stage):-1;
 const cls='fo-plot is-soil'+(m.g?'':' is-idle')+(water?' is-watered':'')+(m.ready?' is-ripe':'');
 const sig='soil|'+(m.g?m.key:'')+'|'+st+'|'+(water?1:0)+'|'+(m.ready?1:0);
 const cname=m.g?(CROPS[m.key]?.name||'作物'):'';
 const mins=m.g&&!m.ready?Math.max(1,Math.ceil((m.g.readyAt-nowMs)/60000)):0;
 const tip=!m.g?('空闲土壤 '+(i+1)+' 号 · 点击进入农场播种'):m.ready?(cname+' · 已成熟可收获 · 点击进入农场'):(cname+' · '+(m.pct<16?'刚播种':m.pct<42?'已发芽':m.pct<78?'生长中':'即将成熟')+' · 约 '+mins+' 分钟后成熟');
 return {sig,cls,inner:foPlotInner(m),tip};
}
function foPlotInner(m){
 if(!m||!m.g)return '';
 const key=m.key,ready=m.ready,base=m.prog;
 return Array.from({length:6},(_,n)=>{
  const p=ready?1:Math.max(0,base-(n%3)*0.04-Math.floor(n/3)*0.03),st=cropStageOf(p,ready);
  return `<span class="fo-sp"><svg viewBox="0 0 32 32" shape-rendering="crispEdges" aria-hidden="true">${cropArt(key,st)}</svg></span>`;
 }).join('');
}
function foPetsLayerHtml(roamPets){
 const spots=[[22,52,'23.2%',20,-3],[48,80,'23.2%',24,-11],[18,46,'73.6%',22,-7],[56,84,'73.6%',26,-15]];
 return roamPets.map((p,i)=>{
  const s=spots[i%spots.length],nm=p.name||species[p.type]?.name||'伙伴';
  return `<span class="fo-pet" data-pet-sig="${esc(p.id+'|'+(p.outfit||'')+'|'+(p.head||''))}" style="--x0:${s[0]}%;--x1:${s[1]}%;top:${s[2]};--dur:${s[3]}s;animation-delay:${s[4]}s" title="${esc(nm)}"><img data-tp data-pi="${i}" alt="${esc(nm)}" draggable="false"></span>`;
 }).join('');
}
function farmTeaser(){
 const nowMs=Date.now()+serverOffset,st=farmOverviewStats(nowMs),mc=myFarmMbti();
 const roamPets=(d.pets||[]).filter(p=>p&&approved.includes(p.type)).slice(0,4);
 const cells=Array.from({length:24},(_,i)=>{
  const pm=foPlotMeta(i,st.plots,nowMs);
  return `<button type="button" class="${pm.cls}" data-ti="${i}" data-page="farm" title="${esc(pm.tip)}" aria-label="${esc(pm.tip)}"><span class="fo-crops" data-tcrop>${pm.inner}</span></button>`;
 }).join('');
 const reclaimPct=Math.round(st.reclaimed/24*100);
 return `<section class="farm-teaser farm-overview ft38">
  <div class="fo-main">
   <div class="fo-head">
    <div class="fo-title"><span class="fo-live-dot"></span><b>农场全景</b><span class="fo-sub">土地、作物与田园生态实时同步</span></div>
    <div class="fo-clock-wrap"><span class="fo-dn" id="foDayNight">${st.isNight?'夜间':'白昼'}</span><span class="fo-clock" id="teaserClock">${new Date(nowMs).toTimeString().slice(0,5)}</span></div>
   </div>
   <div class="fo-stage${st.isNight?' is-night':''}" id="teaserStage">
    <div class="fo-world">${farmWorldSvg(1360,860,200,246,1036,586)}</div>
    <div class="fo-grid">${cells}</div>
    <div class="fo-pets-layer" id="teaserPetsLayer">${foPetsLayerHtml(roamPets)}</div>
    <div class="fo-farmer" id="teaserMbtiWrap" data-mc="${mc}:${myFarmMbtiGender()}" title="MBTI 田园农夫 ${mc}"><span class="fo-farmer-tag" id="teaserMbtiTag">${mc}</span><span class="fo-farmer-art" id="teaserMbti">${mbtiFarmerSvgHtml(mc,52,72,myFarmMbtiGender())}</span></div>
    <div class="fo-tint" aria-hidden="true"></div>
   </div>
   <div class="fo-legend">
    <span><i class="lg lg-crop"></i>在种作物</span>
    <span><i class="lg lg-ripe"></i>成熟光圈</span>
    <span><i class="lg lg-idle"></i>空闲土壤</span>
    <span><i class="lg lg-meadow"></i>未开垦草地</span>
    <span class="fo-legend-hint">点击任意地块直接进入农场</span>
   </div>
  </div>
  <aside class="fo-side">
   <div class="fo-side-head"><span class="fo-eyebrow">SUNNY ACRES · 整体状态</span><h3>我的学习农场</h3><p id="foSummaryLine">${esc(st.summary)}</p></div>
   <div class="fo-stat-hero">
    <div class="fo-stat-top"><span>土地开垦</span><b><em id="teaserPlotsCnt">${st.reclaimed}</em><small>/24</small></b></div>
    <div class="fo-bar"><i id="foReclaimBar" style="width:${reclaimPct}%"></i></div>
    <div class="fo-sub-line"><span>未开垦草地</span><b id="foUnreclaimTxt">${st.unreclaimed} 块</b></div>
   </div>
   <div class="fo-kpis">
    <div class="fo-mini"><small>生长中</small><b id="foGrowingCnt">${st.growing}</b><span>块在种</span></div>
    <div class="fo-mini fo-ripe${st.ready?' has-ripe':''}" id="teaserRipeTile"><small>待收获</small><b id="teaserReadyCnt">${st.ready}</b><span>块成熟</span></div>
    <div class="fo-mini"><small>空闲土壤</small><b id="foIdleCnt">${st.idle}</b><span>块可种</span></div>
    <div class="fo-mini"><small>种子储备</small><b id="teaserSeedsCnt">${st.seeds}</b><span>粒可用</span></div>
   </div>
   <div class="fo-metrics">
    <div class="fo-m-row"><span>土壤墒情</span><b id="foMoistVal">${st.moist}%</b><em id="foMoistTxt">${st.moistTxt}</em></div>
    <div class="fo-m-row"><span>平均长势</span><b id="foAvgGrow">${st.avgGrow}%</b><div class="fo-bar sm"><i id="foGrowBar" style="width:${st.avgGrow}%"></i></div></div>
    <div class="fo-m-row light"><span>昼夜光照</span><em id="foLightTxt">${st.lightTxt}</em></div>
    <div class="fo-next" id="foNextRipeTxt">${esc(st.nextTxt)}</div>
   </div>
   <button class="primary farm-enter fo-enter" data-page="farm"><span>进入农场打理</span><b>→</b></button>
  </aside>
 </section>`;
}
const FARM_MAX_PLOTS=24,farmPlotCost=n=>50+Math.max(0,n-3)*25;

function refreshTeaserLiveDom(){
 if(page!=='room'||!d)return;
 const root=document.querySelector('.farm-overview.ft38');if(!root)return;
 const now=Date.now(),nowMs=now+serverOffset;
 if(!root._lastTxt||now-root._lastTxt>1000){
  root._lastTxt=now;
  const st=farmOverviewStats(nowMs),plots=st.plots;
  root.querySelectorAll('.fo-plot[data-ti]').forEach(cell=>{
   const i=Number(cell.dataset.ti),pm=foPlotMeta(i,plots,nowMs);
   if(cell._foSig!==pm.sig){
    cell._foSig=pm.sig;
    if(cell.className!==pm.cls)cell.className=pm.cls;
    const c=cell.querySelector('[data-tcrop]');
    if(c)c.innerHTML=pm.inner;
   }
   if(cell._foTip!==pm.tip){cell._foTip=pm.tip;cell.title=pm.tip;cell.setAttribute('aria-label',pm.tip)}
  });
  const setT=(id,v)=>{const el=$(id),s=String(v);if(el&&el.textContent!==s)el.textContent=s};
  setT('teaserReadyCnt',st.ready);setT('teaserSeedsCnt',st.seeds);setT('teaserPlotsCnt',st.reclaimed);
  setT('foGrowingCnt',st.growing);setT('foIdleCnt',st.idle);setT('foUnreclaimTxt',st.unreclaimed+' 块');
  setT('foMoistVal',st.moist+'%');setT('foMoistTxt',st.moistTxt);setT('foAvgGrow',st.avgGrow+'%');
  setT('foNextRipeTxt',st.nextTxt);setT('foSummaryLine',st.summary);setT('foLightTxt',st.lightTxt);
  setT('foDayNight',st.isNight?'夜间':'白昼');setT('teaserClock',new Date(nowMs).toTimeString().slice(0,5));
  const rb=$('foReclaimBar');if(rb)rb.style.width=Math.round(st.reclaimed/24*100)+'%';
  const gb=$('foGrowBar');if(gb)gb.style.width=st.avgGrow+'%';
  const rt=$('teaserRipeTile');if(rt)rt.classList.toggle('has-ripe',st.ready>0);
  const stage=$('teaserStage');if(stage)stage.classList.toggle('is-night',st.isNight);
  const roamPets=(d.pets||[]).filter(p=>p&&approved.includes(p.type)).slice(0,4);
  const pl=$('teaserPetsLayer'),psig=roamPets.map(p=>p.id+'|'+(p.outfit||'')+'|'+(p.head||'')).join(',');
  if(pl&&pl._psig!==psig){pl._psig=psig;pl.innerHTML=foPetsLayerHtml(roamPets);root._lastFrm=0}
 }
 const mw=$('teaserMbtiWrap'),mc=myFarmMbti(),mg=myFarmMbtiGender(),mk=mc+':'+mg;
 if(mw&&mw.dataset.mc!==mk){mw.dataset.mc=mk;const inner=$('teaserMbti');if(inner)inner.innerHTML=mbtiFarmerSvgHtml(mc,52,72,mg);const tag=$('teaserMbtiTag');if(tag)tag.textContent=mc}
 if(!root._lastFrm||now-root._lastFrm>480){
  root._lastFrm=now;root._flip=(root._flip||0)+1;
  const roamPets=(d.pets||[]).filter(p=>p&&approved.includes(p.type)).slice(0,4);
  root.querySelectorAll('img[data-tp]').forEach(img=>{
   const p=roamPets[Number(img.dataset.pi)];if(!p)return;
   try{
    const fr=farmGetFrames(p),urls=fr&&fr.urls||{};
    const arr=(Array.isArray(urls.walk)&&urls.walk.length)?urls.walk:(Array.isArray(urls.idle)?urls.idle:[]);
    if(arr.length){const u=arr[root._flip%arr.length];if(u&&img.getAttribute('src')!==u)img.setAttribute('src',u)}
   }catch{}
  });
 }
}
function farmPage(){farmClientClockTick(Date.now()+serverOffset);const nowMs=Date.now()+serverOffset,owned=d.garden.length,cost=farmPlotCost(owned),max=owned>=FARM_MAX_PLOTS,readyN=d.garden.filter(g=>g&&g.readyAt<=nowMs).length,emptyN=d.garden.filter(g=>!g).length,bagN=Object.values(d.seedBag||{}).reduce((a,n)=>a+(Number(n)||0),0),growingAct=!!(d.active&&d.active.started);return `<section class="farm-page-banner"><div class="farm-page-banner-main"><div class="farm-banner-top"><button class="farm-back" data-page="room">← 返回萌宠小屋</button><div class="farm-eyebrow"><span class="fb-eb-ico">${uiPix('leaf')}</span>SUNNY ACRES · 学习农场</div></div><div class="fb-title-row"><span class="fb-title-ico">${uiPix('pumpkin')}</span><h2>风吹过小径，作物正在长大</h2></div><p>按住小人或小猫可以直接拖到农田土壤或草地上摆放；点草地/小路让分身走过去，按住空白处拖动漫游农场。轻点分身切换 MBTI 专属形象，轻点小猫查看养护。</p><div class="farm-banner-tips"><span>${uiPix('dex')}拖拽摆放</span><span>${uiPix('flag')}点击寻路</span><span>${uiPix('arrow')}拖动漫游</span></div></div><div class="farm-banner-side"><div class="farm-weather"><span class="fw-icon">☀</span><div><b>晴朗微风</b><small>现有 ${owned} 块地 · 萌宠自由放养中</small></div><span class="fw-wind" aria-hidden="true"><i></i><i></i><i></i></span></div><div class="farm-banner-btns">${max?`<div class="farm-expand-full">土地已全部开垦（${FARM_MAX_PLOTS} 块）</div>`:`<button type="button" class="primary farm-expand-btn" data-action="expandFarm">＋ 开垦新地 · ${cost} 金币</button>`}<button type="button" class="outline farm-my-avatar-btn" data-action="openFarmerWardrobe">${mbtiFarmerSvgHtml(myFarmMbti(),22,31,myFarmMbtiGender())} 我的分身 · ${myFarmMbti()}</button></div></div></section><div class="panel t46-farm-toolbar"><div class="t46-farm-toolbar-top"><div class="t46-farm-grow-pill ${growingAct?'on':''}" id="farmGrowPill">${growingAct?'专注进行中 · 作物正在生长':'未在专注学习 · 作物生长已暂停（进度保留）'}</div><div class="t46-farm-batch-btns"><button type="button" class="primary t46-batch-btn" id="farmHarvestAllBtn" data-action="farmHarvestAll" title="一次收下所有已成熟地块的作物放入仓库，不自动出售">一键收获（成熟 ${readyN}）</button><button type="button" class="soft t46-batch-btn" id="farmPlantAllBtn" data-action="farmPlantAll" title="只填空地块，优先用种子袋再用通用种子搭配不同品种，不花金币买种">一键播种（空地 ${emptyN}）</button></div></div><small class="t46-seed-stock">库存：种子袋 ${bagN} 袋 · 通用种子 ${d.seeds||0} 粒 · 一键播种优先消耗种子袋并搭配品种，不自动花金币买种</small></div>${garden(d.garden,false,d.pets)}`}
function barn(){const items=Object.keys(CROPS).filter(k=>(d.barn||{})[k]>0);return `<div class="panel barn"><div class="panel-head"><h3>农产品仓库</h3><div class="t46-barn-head-btns">${items.length?`<button type="button" class="primary t46-sell-all-btn" data-action="farmSellAll">全部出售 +${items.reduce((a,k)=>a+cropPrice(k)*d.barn[k],0)} 金币</button>`:''}<button class="outline" data-page="shop">去商店买衣服 →</button></div></div>${items.length?`<div class="barn-list">${items.map(k=>`<div class="barn-item"><svg viewBox="0 0 32 32" class="barn-art" shape-rendering="crispEdges" aria-hidden="true">${cropArt(k,3)}</svg><div class="barn-name"><b>${CROPS[k].name} ×${d.barn[k]}</b><small>单价 ${cropPrice(k)} 金币</small></div><button class="soft" data-action="sell" data-value="${k}" data-amount="1">卖1个</button><button class="primary" data-action="sell" data-value="${k}" data-amount="all">全卖 +${cropPrice(k)*d.barn[k]}</button></div>`).join('')}</div>`:'<p class="muted">仓库还空着。作物成熟后点击果实收获，再在这里出售换金币。</p>'}<p class="barn-tip">${FocusPet3D.iconImg('coin','px')} 现有金币 <b>${d.coins}</b> · 金币可开垦新地或给萌宠换新衣<small>作物仅在专注学习时生长，暂停或结束时进度保留</small></p></div>`}
let farmSvgSeq=0;
const FARM_BARN_INNER=`<g transform="translate(-16 0)"><rect x="104" y="22" width="18" height="34" fill="#8d5a44"/><rect x="100" y="18" width="26" height="7" fill="#6f4635"/><rect x="110" y="6" width="12" height="8" fill="#f5f1e8" opacity=".85"/><rect x="120" y="0" width="9" height="7" fill="#ffffff" opacity=".65"/><path d="M22 70 L78 26 L134 70 Z" fill="#b95040"/><rect x="30" y="60" width="96" height="6" fill="#cf6752"/><rect x="38" y="51" width="80" height="6" fill="#cf6752"/><rect x="48" y="42" width="60" height="6" fill="#cf6752"/><rect x="16" y="66" width="124" height="8" fill="#e07a62"/><rect x="16" y="72" width="124" height="4" fill="#8f3c31"/><rect x="70" y="44" width="16" height="14" fill="#f8e6bd"/><rect x="74" y="47" width="8" height="8" fill="#79bdd4"/><rect x="30" y="76" width="96" height="62" fill="#faedc9"/><rect x="30" y="76" width="96" height="4" fill="#d9c396"/><rect x="30" y="102" width="96" height="4" fill="#9b6a44"/><rect x="30" y="76" width="5" height="62" fill="#9b6a44"/><rect x="121" y="76" width="5" height="62" fill="#9b6a44"/><rect x="64" y="96" width="28" height="42" fill="#7c4f33"/><rect x="68" y="100" width="20" height="38" fill="#a56f47"/><rect x="74" y="104" width="8" height="8" fill="#ffeaa8"/><rect x="84" y="118" width="3" height="4" fill="#f4c84f"/><rect x="58" y="136" width="40" height="6" fill="#b8ab94"/><rect x="62" y="138" width="32" height="3" fill="#d8ccb6"/><rect x="38" y="86" width="20" height="20" fill="#fff6dc"/><rect x="41" y="89" width="14" height="14" fill="#82c6e0"/><rect x="48" y="89" width="2" height="14" fill="#fff6dc"/><rect x="41" y="95" width="14" height="2" fill="#fff6dc"/><rect x="96" y="86" width="20" height="20" fill="#fff6dc"/><rect x="99" y="89" width="14" height="14" fill="#82c6e0"/><rect x="106" y="89" width="2" height="14" fill="#fff6dc"/><rect x="99" y="95" width="14" height="2" fill="#fff6dc"/><rect x="36" y="106" width="24" height="7" fill="#9b623b"/><rect x="39" y="103" width="5" height="4" fill="#f28ca8"/><rect x="46" y="102" width="5" height="5" fill="#ffd45c"/><rect x="53" y="103" width="5" height="4" fill="#f28ca8"/><rect x="94" y="106" width="24" height="7" fill="#9b623b"/><rect x="97" y="103" width="5" height="4" fill="#ffd45c"/><rect x="104" y="102" width="5" height="5" fill="#f28ca8"/><rect x="111" y="103" width="5" height="4" fill="#ffd45c"/><rect x="28" y="134" width="102" height="6" fill="#b5a78f"/></g>`;
const FARM_POND_INNER=`<g transform="translate(-734 -354)"><path d="M770 382h118v12h26v20h12v58h-12v18h-22v14H766v-10h-22v-22h-10v-56h10v-22h26z" fill="#e6d39c"/><path d="M776 390h110v10h22v18h10v52h-10v16h-20v12H770v-8h-20v-20h-8v-48h8v-20h26z" fill="#cbb37b"/><path d="M780 394h104v10h22v16h8v48h-8v14h-20v10H772v-8h-16v-18h-8v-44h8v-18h24z" fill="#4f97bd"/><path d="M786 402h94v8h20v14h8v36h-8v14h-18v8H776v-6h-14v-16h-6v-32h6v-14h24z" fill="#6fb7d6"/><rect x="800" y="412" width="38" height="5" fill="#bfeaf0"/><rect x="854" y="452" width="30" height="5" fill="#bfeaf0"/><rect x="792" y="462" width="26" height="4" fill="#dff8f8"/><rect x="842" y="428" width="22" height="4" fill="#dff8f8"/><g transform="translate(818 438)"><rect x="0" y="4" width="26" height="12" fill="#58a85c"/><rect x="4" y="0" width="18" height="20" fill="#58a85c"/><rect x="16" y="6" width="10" height="5" fill="#6fb7d6"/><rect x="8" y="-5" width="9" height="8" fill="#f49ab8"/><rect x="11" y="-3" width="3" height="4" fill="#ffe6ef"/></g><g transform="translate(866 468) scale(.85)"><rect x="0" y="4" width="26" height="12" fill="#58a85c"/><rect x="4" y="0" width="18" height="20" fill="#58a85c"/><rect x="16" y="6" width="10" height="5" fill="#6fb7d6"/></g><g fill="#5d9446"><rect x="900" y="366" width="4" height="24"/><rect x="908" y="360" width="4" height="30"/><rect x="916" y="370" width="4" height="20"/></g><g fill="#7a4e2c"><rect x="908" y="354" width="5" height="12"/><rect x="900" y="360" width="5" height="10"/></g></g>`;
const FARM_HAY_INNER=`<g transform="translate(-74 -428)"><rect x="74" y="450" width="46" height="30" fill="#e7b94f"/><rect x="78" y="454" width="38" height="8" fill="#f8da7c"/><rect x="84" y="450" width="4" height="30" fill="#c99737"/><rect x="106" y="450" width="4" height="30" fill="#c99737"/><rect x="82" y="428" width="34" height="24" fill="#f2c862"/><rect x="86" y="432" width="26" height="6" fill="#ffe496"/><rect x="96" y="428" width="4" height="24" fill="#c99737"/><rect x="120" y="462" width="26" height="34" fill="#9e683e"/><rect x="116" y="466" width="34" height="4" fill="#5f5448"/><rect x="116" y="486" width="34" height="4" fill="#5f5448"/><rect x="120" y="496" width="26" height="4" fill="#7c4e2c"/></g>`;
const FARM_SIGN_INNER=`<rect x="22" y="66" width="14" height="22" fill="#7c5235"/><rect x="212" y="66" width="14" height="22" fill="#7c5235"/><rect x="6" y="18" width="236" height="52" fill="#8a5a38"/><rect x="12" y="24" width="224" height="40" fill="#f6e2ae"/><rect x="16" y="28" width="216" height="32" fill="#fbeec8"/><path d="M-2 18 H254 L244 4 H8 Z" fill="#c98f52"/><path d="M8 4 H244 V10 H8 Z" fill="#e3b072"/><rect x="-2" y="18" width="256" height="4" fill="#8a5a38"/><text x="124" y="54" text-anchor="middle" font-size="23" font-family="'PingFang SC','Hiragino Sans GB',sans-serif" font-weight="bold" fill="#5d4128">学习农场</text>`;
const farmFlower=(x,y,c)=>`<g transform="translate(${x} ${y})"><rect x="2" y="10" width="3" height="10" fill="#4f8a41"/><rect x="10" y="6" width="3" height="12" fill="#4f8a41"/><rect x="18" y="11" width="3" height="10" fill="#4f8a41"/><rect x="-1" y="4" width="8" height="7" fill="${c}"/><rect x="1" y="6" width="4" height="3" fill="#fff3a8"/><rect x="7" y="0" width="9" height="8" fill="#fff3a8"/><rect x="10" y="3" width="3" height="3" fill="#f5a63b"/><rect x="15" y="5" width="8" height="7" fill="${c}"/><rect x="17" y="7" width="4" height="3" fill="#fff3a8"/></g>`;
function farmSunflower(x,y){return `<g transform="translate(${x} ${y})"><rect x="10" y="18" width="5" height="26" fill="#4c8b3f"/><rect x="3" y="28" width="9" height="5" fill="#63a84f"/><rect x="14" y="34" width="9" height="5" fill="#63a84f"/><rect x="3" y="0" width="19" height="19" fill="#f7c53e"/><rect x="6" y="3" width="13" height="13" fill="#7a4d2b"/><rect x="8" y="5" width="5" height="5" fill="#9c6a3c"/></g>`}
function farmDecor(landLeft,landTop,landRight,landBottom,w,h){
 return{topPathY:landTop-64,bottomPathY:landBottom+28,rightPathX:landRight+24,
  signX:landLeft+Math.round((landRight-landLeft)/2)-124,signY:landBottom+78,
  pondX:landRight+104,pondY:landTop+Math.max(30,Math.round((landBottom-landTop)/2)-150),
  hayX:46,hayY:h-112};
}
function farmWorldSvg(w,h,landLeft,landTop,landRight,landBottom){
 const gid='fpg'+(++farmSvgSeq),tid='fpt'+farmSvgSeq;
 const {topPathY,bottomPathY,rightPathX,signX,signY,pondX,pondY,hayX,hayY}=farmDecor(landLeft,landTop,landRight,landBottom,w,h);
 const fence=[];
 for(let x=18;x<w-20;x+=58)for(const y of [8,h-36])fence.push(`<g><rect x="${x}" y="${y}" width="14" height="30" fill="#9b6a40"/><rect x="${x+2}" y="${y}" width="9" height="26" fill="#d7a468"/><rect x="${x-2}" y="${y-2}" width="18" height="5" fill="#e7bb82"/></g>`);
 for(const y of [14,24])fence.push(`<rect x="24" y="${y}" width="${w-48}" height="5" fill="#9a6b43"/><rect x="24" y="${h-36+(y-14)}" width="${w-48}" height="5" fill="#9a6b43"/>`);
 for(const x of [10,20,w-26,w-16])fence.push(`<rect x="${x}" y="28" width="4" height="${h-56}" fill="${x%20===0?'#c48f56':'#b57d4d'}"/>`);
 for(let y=40;y<h-40;y+=58)for(const x of [8,w-24])fence.push(`<rect x="${x}" y="${y}" width="18" height="14" fill="#d7a468"/><rect x="${x}" y="${y}" width="18" height="4" fill="#e7bb82"/>`);
 let stones='';for(let x=210;x<w-40;x+=64){stones+=`<rect x="${x}" y="${topPathY+8}" width="10" height="4" fill="#f4e2b2"/><rect x="${x+26}" y="${topPathY+20}" width="8" height="4" fill="#c39c67"/>`}
 for(let y=206;y<bottomPathY;y+=58){stones+=`<rect x="158" y="${y}" width="5" height="8" fill="#f4e2b2"/><rect x="172" y="${y+24}" width="5" height="7" fill="#c39c67"/>`}
 const treePts=[[192,24],[w-188,24],[Math.round(w*0.4),24],[Math.round(w*0.62),24],[w-104,h-200]];
 let treeSvg=treePts.map(([x,y])=>`<use href="#${tid}" x="${x}" y="${y}"/>`).join('');
 const cols=['#f6a6bd','#c9a7f5','#ffb27d','#fff3a8'];
 let flowers='',topFlowers='';
 for(let x=landLeft+16,i=0;x<landRight-24;x+=92,i++){
  if(x+26>signX-12&&x<signX+268)continue;
  flowers+=farmFlower(x,landBottom+96+(i%2)*34,cols[i%4])+farmFlower(x+34,landBottom+158+(i%3)*12,cols[(i+2)%4]);
 }
 for(let x=204,i=0;x<w-110;x+=88,i++)topFlowers+=farmFlower(x,92+(i%3)*18,cols[(i+1)%4]);
 return `<svg class="farm-world-svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges" aria-hidden="true"><defs><pattern id="${gid}" width="48" height="48" patternUnits="userSpaceOnUse"><rect width="48" height="48" fill="#a4cf76"/><rect x="7" y="10" width="4" height="8" fill="#91bf61"/><rect x="11" y="6" width="4" height="8" fill="#bce18a"/><rect x="34" y="32" width="4" height="8" fill="#8ab95c"/><rect x="38" y="28" width="4" height="8" fill="#bce18a"/><rect x="22" y="24" width="3" height="3" fill="#cbeba0"/></pattern><g id="${tid}"><rect x="26" y="58" width="12" height="26" fill="#7a5135"/><rect x="30" y="58" width="4" height="26" fill="#9a6a46"/><rect x="14" y="26" width="40" height="38" fill="#3e6d41"/><rect x="4" y="36" width="60" height="26" fill="#3e6d41"/><rect x="18" y="14" width="32" height="50" fill="#56924f"/><rect x="10" y="30" width="48" height="24" fill="#56924f"/><rect x="12" y="28" width="20" height="14" fill="#78b964"/><rect x="34" y="20" width="18" height="16" fill="#85c66e"/><rect x="22" y="16" width="14" height="8" fill="#a2da7d"/></g></defs><rect width="${w}" height="${h}" fill="url(#${gid})"/><rect x="26" y="44" width="${w-52}" height="6" fill="#8fbd60" opacity=".55"/><rect x="26" y="${h-40}" width="${w-52}" height="6" fill="#8fbd60" opacity=".55"/><rect x="${landLeft-24}" y="${landTop-18}" width="${landRight-landLeft+48}" height="${landBottom-landTop+36}" rx="10" fill="#6f9649" opacity=".3"/><path d="M0 ${topPathY}H${w}V${topPathY+26}H0zM152 168h28v${bottomPathY+28-168}h-28zM${rightPathX} ${topPathY}h28v${bottomPathY+28-topPathY}h-28zM0 ${bottomPathY}H${w}V${bottomPathY+26}H0z" fill="#d7b77c"/><path d="M0 ${topPathY+5}H${w}V${topPathY+21}H0zM157 170h18v${bottomPathY+26-170}h-18zM${rightPathX+5} ${topPathY}h18v${bottomPathY+26-topPathY}h-18zM0 ${bottomPathY+5}H${w}V${bottomPathY+21}H0z" fill="#ecd39c"/>${stones}<g transform="translate(18 22)">${FARM_BARN_INNER}</g><g transform="translate(${pondX} ${pondY})">${FARM_POND_INNER}</g><g transform="translate(${signX} ${signY})">${FARM_SIGN_INNER}</g><g transform="translate(${hayX} ${hayY})">${FARM_HAY_INNER}</g>${treeSvg}${flowers}${topFlowers}${fence.join('')}</svg>`}
const FARMER_ITEMS=[
 {id:'char_classic',slot:'char',name:'阳光农场主',price:0,tag:'经典田园形象'},
 {id:'char_girl',slot:'char',name:'元气双马尾',price:180,tag:'长发双马尾少女'},
 {id:'char_boy',slot:'char',name:'清爽短发少年',price:180,tag:'短发浓眉少年感'},
 {id:'char_bear',slot:'char',name:'软萌小熊连体装',price:260,tag:'玩偶全身·熊爪尾巴'},
 {id:'char_bunny',slot:'char',name:'棉花糖兔兔装',price:280,tag:'玩偶全身·兔耳粉裙'},
 {id:'char_cat',slot:'char',name:'酷酷奶牛猫装',price:320,tag:'玩偶全身·猫尾铃铛'},
 {id:'out_denim',slot:'outfit',name:'田园牛仔工装',price:0,tag:'经典工装'},
 {id:'out_berry',slot:'outfit',name:'草莓牛奶裙',price:120,tag:'甜美粉色'},
 {id:'out_sailor',slot:'outfit',name:'海盐水手服',price:140,tag:'清爽蓝白'},
 {id:'out_forest',slot:'outfit',name:'森林探险装',price:150,tag:'户外机能'},
 {id:'out_hanfu',slot:'outfit',name:'桃夭汉服',price:260,tag:'国风交领'},
 {id:'out_suit',slot:'outfit',name:'绅士小礼服',price:280,tag:'优雅正式'},
 {id:'out_wizard',slot:'outfit',name:'星空魔法袍',price:320,tag:'神秘星月'},
 {id:'out_astro',slot:'outfit',name:'星际宇航服',price:420,tag:'未来科技'},
 {id:'hat_straw',slot:'hat',name:'经典草帽',price:0,tag:'田园标配'},
 {id:'hat_none',slot:'hat',name:'不戴帽子',price:0,tag:'露出头发'},
 {id:'hat_bow',slot:'hat',name:'樱桃蝴蝶结',price:90,tag:'可爱发饰'},
 {id:'hat_beret',slot:'hat',name:'画家贝雷帽',price:110,tag:'文艺复古'},
 {id:'hat_cap',slot:'hat',name:'学院棒球帽',price:120,tag:'活力运动'},
 {id:'hat_flower',slot:'hat',name:'春日小雏菊花环',price:160,tag:'森系清新'},
 {id:'hat_wizard',slot:'hat',name:'星月魔法帽',price:200,tag:'魔法尖帽'},
 {id:'hat_crown',slot:'hat',name:'闪耀小王冠',price:260,tag:'尊贵皇冠'},
];
const FARMER_ITEM_MAP=Object.fromEntries(FARMER_ITEMS.map(x=>[x.id,x]));
const FARMER_SLOT_LABEL={char:'形象',outfit:'服装',hat:'头饰'};
function myFarmerData(){
 const f=d?.farmer||{};
 return {char:f.char||'char_classic',outfit:f.outfit||'out_denim',hat:f.hat||'hat_straw',owned:Array.isArray(f.owned)?f.owned:['char_classic','out_denim','hat_straw','hat_none']};
}
function myFarmerLook(){const f=myFarmerData();return{char:f.char,outfit:f.outfit,hat:f.hat}}
function farmerSvgHtml(look,w=48,h=68){
 const char=look?.char||'char_classic',outfit=look?.outfit||'out_denim',hat=look?.hat||'hat_straw';
 const R=(x,y,rw,rh,c)=>`<rect x="${x}" y="${y}" width="${rw}" height="${rh}" fill="${c}"/>`;
 let skin='#f6cfa0',hairPre='',hairTop='',tailSvg='',neckSvg='',faceExtra='',onesie=null;
 if(char==='char_classic'){hairPre=R(5,9,14,8,'#6b3f26');hairTop=R(6,8,12,3,'#6b3f26')+R(5,9,1,5,'#6b3f26')+R(18,9,1,5,'#6b3f26')+R(8,8,3,1,'#8b5738');faceExtra=R(11,15,2,1,'#b56a5b')}
 else if(char==='char_girl'){skin='#ffd9b3';hairPre=R(5,8,14,9,'#8e4d2e')+R(3,9,3,13,'#8e4d2e')+R(2,20,4,5,'#8e4d2e')+R(18,9,3,13,'#8e4d2e')+R(18,20,4,5,'#8e4d2e');hairTop=R(6,8,12,2,'#8e4d2e')+R(6,10,3,2,'#8e4d2e')+R(11,9,2,2,'#8e4d2e')+R(15,10,3,2,'#8e4d2e')+R(2,11,2,2,'#ff6f9e')+R(20,11,2,2,'#ff6f9e')+R(8,8,4,1,'#b96c43');faceExtra=R(7,14,2,2,'#f79fb3')+R(15,14,2,2,'#f79fb3')+R(10,15,4,1,'#d95f78')+R(11,16,2,1,'#d95f78')}
 else if(char==='char_boy'){skin='#f4c896';hairPre=R(5,6,14,10,'#2e344b')+R(6,4,3,3,'#2e344b')+R(10,3,4,4,'#2e344b')+R(15,4,3,3,'#2e344b');hairTop=R(6,8,12,2,'#2e344b')+R(6,10,4,1,'#2e344b')+R(12,9,4,2,'#2e344b')+R(7,11,3,1,'#232840')+R(14,11,3,1,'#232840')+R(8,6,3,1,'#4b5578');faceExtra=R(7,14,2,1,'#eda08c')+R(15,14,2,1,'#eda08c')+R(11,15,3,1,'#a65d4c')}
 else if(char==='char_bear'){onesie={sl:'#b57c4a',cuff:'#f4d5a7',paw:'#8f5c33',leg:'#b57c4a',shoe:'#f4d5a7',sole:'#8f5c33'};skin='#ffe3bf';hairPre=R(2,4,4,4,'#8f5c33')+R(18,4,4,4,'#8f5c33')+R(3,5,2,2,'#f0c894')+R(19,5,2,2,'#f0c894')+R(4,7,16,11,'#b57c4a')+R(5,8,14,1,'#8f5c33')+R(5,9,1,8,'#8f5c33')+R(18,9,1,8,'#8f5c33');hairTop=R(6,17,12,1,'#8f5c33');tailSvg=R(19,25,3,3,'#a56b3f')+R(20,26,2,2,'#d9ab74');faceExtra=R(11,14,2,1,'#6b4028')+R(11,15,2,1,'#9c5c48')}
 else if(char==='char_bunny'){onesie={sl:'#f7f2ea',cuff:'#f6a6be',paw:'#fffdf9',leg:'#f7f2ea',shoe:'#f48fb1',sole:'#d95f86'};skin='#ffe9d6';hairPre=R(5,0,4,10,'#f7f2ea')+R(6,1,2,7,'#f6a6be')+R(15,0,4,10,'#f7f2ea')+R(16,1,2,7,'#f6a6be')+R(4,7,16,11,'#f7f2ea')+R(5,8,14,1,'#f6d4e0')+R(5,9,1,8,'#e6d8c8')+R(18,9,1,8,'#e6d8c8');hairTop=R(6,17,12,1,'#e6d8c8');tailSvg=R(19,25,3,3,'#ffffff')+R(19,25,2,1,'#ffffff');neckSvg=R(9,18,6,2,'#f48fb1')+R(11,18,2,2,'#d95f86');faceExtra=R(11,14,2,1,'#ef86a8')+R(11,15,2,1,'#d98aa0')}
 else if(char==='char_cat'){onesie={sl:'#3b3d50',cuff:'#f8f5ef',paw:'#ffffff',leg:'#3b3d50',shoe:'#f8f5ef',sole:'#d8d4cc'};skin='#f7d3a8';hairPre=R(3,4,4,4,'#3b3d50')+R(4,2,2,3,'#3b3d50')+R(17,4,4,4,'#3b3d50')+R(18,2,2,3,'#3b3d50')+R(4,5,2,2,'#f29ab4')+R(18,5,2,2,'#f29ab4')+R(4,7,16,11,'#3b3d50')+R(5,8,14,1,'#565970')+R(5,9,1,8,'#6d7190')+R(18,9,1,8,'#6d7190');hairTop=R(4,13,1,1,'#9a9cb5')+R(4,15,1,1,'#9a9cb5')+R(19,13,1,1,'#9a9cb5')+R(19,15,1,1,'#9a9cb5')+R(6,17,12,1,'#252736');tailSvg=R(19,26,3,3,'#3b3d50')+R(20,21,3,6,'#3b3d50')+R(20,20,3,1,'#f8f5ef')+R(20,24,3,1,'#f8f5ef');neckSvg=R(7,18,10,1,'#e84855')+R(11,19,2,2,'#f6c84b')+R(11,20,2,1,'#c99325');faceExtra=R(11,14,2,1,'#ef6f96')+R(10,15,1,1,'#7d4a45')+R(12,15,1,1,'#7d4a45')}

 let body='',legL='',legR='',armLs='',armRs='';
 const stdArms=(sleeve,cuff='')=>{armLs=R(3,19,3,6,sleeve)+(cuff?R(3,24,3,1,cuff):'')+R(3,25,3,2,skin);armRs=R(18,19,3,6,sleeve)+(cuff?R(18,24,3,1,cuff):'')+R(18,25,3,2,skin)};
 const pantsLegs=(col,shoe)=>{legL=R(8,27,3,5,col)+R(7,32,4,2,shoe);legR=R(13,27,3,5,col)+R(13,32,4,2,shoe)};
 if(outfit==='out_denim'){body=R(5,18,14,9,'#d95f49')+R(8,21,8,7,'#3f6ea5')+R(8,18,2,4,'#3f6ea5')+R(14,18,2,4,'#3f6ea5')+R(8,22,2,2,'#f5c95b')+R(14,22,2,2,'#f5c95b')+R(10,23,4,3,'#35618f');pantsLegs('#3f6ea5','#5c3b25');stdArms('#d95f49')}
 else if(outfit==='out_berry'){body=R(5,18,14,5,'#fff0f5')+R(7,18,10,2,'#ef6f9a')+R(10,18,4,2,'#e64560')+R(6,21,12,8,'#ef6f9a')+R(5,26,14,3,'#ef6f9a')+R(9,24,1,5,'#d95382')+R(14,24,1,5,'#d95382')+R(10,22,4,4,'#ffd9e6')+R(11,23,2,2,'#e64560');legL=R(8,28,3,4,'#fff2e8')+R(7,32,4,2,'#d94f7c');legR=R(13,28,3,4,'#fff2e8')+R(13,32,4,2,'#d94f7c');stdArms('#fff0f5')}
 else if(outfit==='out_sailor'){body=R(5,18,14,8,'#f7fbff')+R(6,18,12,3,'#2d4a7a')+R(7,20,10,1,'#f7fbff')+R(10,20,4,3,'#e84855')+R(11,23,2,2,'#e84855')+R(6,25,12,3,'#2d4a7a');legL=R(8,28,3,4,'#ffffff')+R(8,28,3,1,'#2d4a7a')+R(7,32,4,2,'#233b61');legR=R(13,28,3,4,'#ffffff')+R(13,28,3,1,'#2d4a7a')+R(13,32,4,2,'#233b61');stdArms('#f7fbff','#2d4a7a')}
 else if(outfit==='out_forest'){body=R(5,18,14,9,'#5d7a3a')+R(10,18,4,7,'#e8d5a3')+R(11,19,2,6,'#a3814c')+R(5,25,14,2,'#6e4728')+R(11,25,2,2,'#e6c15c')+R(6,21,3,2,'#4b6430')+R(15,21,3,2,'#4b6430');legL=R(7,26,4,6,'#b69c63')+R(7,31,4,3,'#5a3b22');legR=R(13,26,4,6,'#b69c63')+R(13,31,4,3,'#5a3b22');stdArms('#5d7a3a')}
 else if(outfit==='out_hanfu'){body=R(5,18,14,12,'#e8686c')+R(4,26,16,4,'#e8686c')+R(8,18,3,4,'#fff1dc')+R(13,18,3,4,'#fff1dc')+R(10,20,4,2,'#fff1dc')+R(4,23,16,2,'#f2c14e')+R(11,25,2,5,'#f2c14e')+R(11,29,2,1,'#fff1dc');legL=R(8,30,3,2,'#f6ede0')+R(7,32,4,2,'#5b3232');legR=R(13,30,3,2,'#f6ede0')+R(13,32,4,2,'#5b3232');armLs=R(1,19,4,7,'#e8686c')+R(1,25,4,2,'#fff1dc')+R(2,27,2,1,skin);armRs=R(19,19,4,7,'#e8686c')+R(19,25,4,2,'#fff1dc')+R(20,27,2,1,skin)}
 else if(outfit==='out_suit'){body=R(5,18,14,9,'#2b2d3d')+R(10,18,4,6,'#ffffff')+R(8,18,2,5,'#1e2030')+R(14,18,2,5,'#1e2030')+R(10,19,4,2,'#e64553')+R(6,21,2,2,'#f4c14a')+R(11,24,2,1,'#f4c14a');pantsLegs('#232432','#12131c');stdArms('#2b2d3d')}
 else if(outfit==='out_wizard'){body=R(5,18,14,10,'#5b3f9e')+R(3,25,18,5,'#5b3f9e')+R(11,20,2,10,'#f6c84b')+R(3,29,18,1,'#f6c84b')+R(7,23,2,2,'#ffd86b')+R(15,21,2,2,'#ffd86b')+R(15,27,2,1,'#ffd86b')+R(5,22,14,1,'#432b7d');legL=R(8,30,3,2,'#3b2873')+R(7,32,4,2,'#2c1d57');legR=R(13,30,3,2,'#3b2873')+R(13,32,4,2,'#2c1d57');stdArms('#5b3f9e','#f6c84b')}
 else{body=R(2,19,3,6,'#b9cadb')+R(19,19,3,6,'#b9cadb')+R(5,18,14,10,'#eef4fb')+R(5,19,14,1,'#f08b3e')+R(5,23,14,1,'#b8c9dc')+R(9,20,6,5,'#4cc3d9')+R(10,21,4,2,'#24557a')+R(10,23,1,1,'#ef5350')+R(12,23,1,1,'#ffd54f');legL=R(7,27,4,5,'#eef4fb')+R(7,29,4,1,'#b8c9dc')+R(7,32,4,2,'#7d93ab');legR=R(13,27,4,5,'#eef4fb')+R(13,29,4,1,'#b8c9dc')+R(13,32,4,2,'#7d93ab');armLs=R(3,19,3,6,'#eef4fb')+R(3,20,3,1,'#f08b3e')+R(3,25,3,1,'#b8c9dc')+R(3,26,3,1,skin);armRs=R(18,19,3,6,'#eef4fb')+R(18,20,3,1,'#f08b3e')+R(18,25,3,1,'#b8c9dc')+R(18,26,3,1,skin)}

 if(onesie){
  armLs=R(3,19,3,5,onesie.sl)+R(3,24,3,1,onesie.cuff)+R(3,25,3,2,onesie.paw);
  armRs=R(18,19,3,5,onesie.sl)+R(18,24,3,1,onesie.cuff)+R(18,25,3,2,onesie.paw);
  legL=R(8,27,3,5,onesie.leg)+R(7,32,4,1,onesie.shoe)+R(7,33,4,1,onesie.sole);
  legR=R(13,27,3,5,onesie.leg)+R(13,32,4,1,onesie.shoe)+R(13,33,4,1,onesie.sole);
 }

 let hatSvg='';
 if(hat==='hat_straw')hatSvg=R(7,1,10,4,'#f2c862')+R(7,4,10,1,'#c98c3e')+R(3,5,18,2,'#f5d675')+R(3,7,18,1,'#e7b94f');
 else if(hat==='hat_bow')hatSvg=R(14,4,4,4,'#f05572')+R(19,4,4,4,'#f05572')+R(17,5,2,3,'#c93352')+R(15,8,2,2,'#c93352')+R(20,8,2,2,'#c93352');
 else if(hat==='hat_beret')hatSvg=R(5,4,14,4,'#e05c7b')+R(7,3,10,2,'#e05c7b')+R(11,1,2,2,'#b93f5e')+R(6,8,12,1,'#b93f5e');
 else if(hat==='hat_cap')hatSvg=R(6,2,12,6,'#2d4f8a')+R(9,3,6,4,'#f4f7ff')+R(11,4,2,2,'#e05252')+R(10,8,12,2,'#e05252');
 else if(hat==='hat_flower')hatSvg=R(4,7,16,2,'#69ad54')+[[4,5,'#ff8fb3'],[8,4,'#ffd45c'],[12,5,'#ffffff'],[16,4,'#ff8fb3']].map(([x,y,c])=>R(x,y,4,4,c)+R(x+1,y+1,2,2,c==='#ffd45c'?'#ff8fb3':'#ffd45c')).join('');
 else if(hat==='hat_wizard')hatSvg=R(1,8,22,2,'#4d3388')+R(5,5,14,3,'#5b3fa8')+R(7,2,10,3,'#5b3fa8')+R(9,0,6,2,'#5b3fa8')+R(14,1,3,2,'#5b3fa8')+R(5,7,14,1,'#f6c84b')+R(11,3,2,3,'#ffd86b')+R(10,4,4,1,'#ffd86b');
 else if(hat==='hat_crown')hatSvg=R(6,6,12,4,'#f4c13d')+R(6,3,3,3,'#f4c13d')+R(10,2,4,4,'#f4c13d')+R(15,3,3,3,'#f4c13d')+R(6,9,12,1,'#cf9724')+R(7,7,2,2,'#e64864')+R(11,7,2,2,'#4ec5e8')+R(15,7,2,2,'#e64864');

 const face=R(6,9,12,8,skin)+R(8,12,2,2,'#2d2638')+R(14,12,2,2,'#2d2638')+(onesie?R(8,12,1,1,'#ffffff')+R(14,12,1,1,'#ffffff'):'')+(char==='char_classic'?R(7,14,2,1,'#f39aa7')+R(15,14,2,1,'#f39aa7'):'')+(char==='char_bear'?R(7,14,2,1,'#f4a09c')+R(15,14,2,1,'#f4a09c'):'')+(char==='char_bunny'?R(7,14,2,1,'#f79fb8')+R(15,14,2,1,'#f79fb8'):'')+(char==='char_cat'?R(7,14,2,1,'#f39aa7')+R(15,14,2,1,'#f39aa7'):'')+faceExtra;
 return `<svg viewBox="0 0 24 34" width="${w}" height="${h}" shape-rendering="crispEdges" aria-hidden="true">${hairPre}${tailSvg}<g class="fl1">${legL}</g><g class="fl2">${legR}</g>${body}${neckSvg}<g class="armL">${armLs}</g><g class="armR">${armRs}</g>${face}${hairTop}${hatSvg}</svg>`;
}
function farmerHtml(idx){
 const isMe=idx===0,mc=isMe?(page==='visit'?visitOwnerMbti():myFarmMbti()):'ISFJ',mg=isMe?(page==='visit'?visitOwnerMbtiGender():myFarmMbtiGender()):'f';
 let label,title,actName,cls,aria;
 if(isMe&&page==='visit'){
  label=`<em class="ff-me-badge">房主</em>${esc(mc)}`;
  title='房主 MBTI 专属形象 · 点击打招呼';actName='hostFarmerGreet';cls='farm-farmer-me farm-farmer-host';aria='房主的 MBTI 专属农场形象';
 }else if(isMe){
  label=`<em class="ff-me-badge">${esc(mc)}</em>${esc(userName||'我')}`;
  title='按住拖动移动位置 · 点击互动或切换 MBTI 形象';actName='myFarmer';cls='farm-farmer-me';aria='我的 MBTI 专属农场分身：按住拖动移动位置，点击互动或切换形象';
 }else{
  label='阿禾 · ISFJ';
  title='按住拖动移动位置 · 点击打招呼';actName='npcFarmer';cls='farm-farmer-npc';aria='农场帮手阿禾（ISFJ）：按住拖动移动位置，点击打招呼';
 }
 const inner=`<span class="ff-bubble" style="display:none"></span><span class="ff-name">${label}</span><span class="ff-svg-wrap">${mbtiFarmerSvgHtml(mc,48,68,mg)}</span>`;
 return `<button type="button" class="farm-farmer ${cls}" data-farmer="${isMe?'0':'1'}" data-mbti="${mc}" data-mbti-g="${mg}" data-action="${actName}" title="${title}" aria-label="${aria}">${inner}</button>`;
}
const FARMER_EMOTES={wave:{label:'挥手',pose:'wave',dur:2200,lines:['嗨！今天也要加油喵~','你来啦！看看我穿的新衣服~','欢迎光临我的小农场！']},dance:{label:'跳舞',pose:'dance',dur:3200,lines:['嘿嘿，转个圈给你看！','新衣服真好看，跳一支舞吧~']},love:{label:'比心',pose:'love',dur:2400,lines:['谢谢你一直陪着我 ♥','把小心心送给你 ♥']},confetti:{label:'撒花',pose:'love',dur:2400,lines:['农场大丰收！耶~','今天心情超棒，撒花庆祝！']}};

function spawnFarmerBurst(kind,x,y){
 const scene=farmSceneRef;if(!scene)return;
 const layer=scene.fxLayer||scene.pan;
 if(kind==='love'){
  for(let i=0;i<6;i++){const s=document.createElement('span');s.className='ff-fx-heart';s.textContent='♥';s.style.left=(x-8+(i-2.5)*14)+'px';s.style.top=(y-78-(i%2)*10)+'px';s.style.animationDelay=(i*0.09)+'s';layer.appendChild(s);setTimeout(()=>s.remove(),1350)}
 }else if(kind==='wave'){
  for(let i=0;i<5;i++){const s=document.createElement('span');s.className='ff-fx-star';s.textContent='✦';s.style.left=(x-30+i*13)+'px';s.style.top=(y-86-(i%2)*8)+'px';s.style.animationDelay=(i*0.08)+'s';layer.appendChild(s);setTimeout(()=>s.remove(),1300)}
 }else if(kind==='dance'){
  for(let i=0;i<6;i++){const s=document.createElement('span');s.className='ff-fx-note';s.textContent=i%2?'♪':'♫';s.style.left=(x-34+i*12)+'px';s.style.top=(y-80-(i%3)*9)+'px';s.style.animationDelay=(i*0.07)+'s';layer.appendChild(s);setTimeout(()=>s.remove(),1300)}
 }else if(kind==='confetti'){
  const cols=['#ff7fa8','#ffd45c','#6cc96b','#6bb8ff','#b18cff'];
  for(let i=0;i<22;i++){const s=document.createElement('i');s.className='ff-fx-conf';s.style.background=cols[i%5];s.style.left=(x-6+(i%6-2.5)*10)+'px';s.style.top=(y-86)+'px';s.style.setProperty('--dx',((i%7-3)*24)+'px');s.style.setProperty('--rot',((i%2?1:-1)*(180+i*17))+'deg');s.style.animationDelay=(i*0.03)+'s';layer.appendChild(s);setTimeout(()=>s.remove(),1450)}
 }
}
function farmerDoEmote(kind){
 if(page!=='farm'||!farmSceneRef)return;
 const st=myFarmerSt;if(!st||!FARMER_EMOTES[kind])return;
 const info=FARMER_EMOTES[kind],now=performance.now();
 st.emote=kind;st.emoteUntil=now+info.dur;st.path=[];
 st.bubble=info.lines[Math.floor(Math.random()*info.lines.length)];st.bubbleUntil=now+info.dur+400;
 spawnFarmerBurst(kind,st.x,st.y);
}
function npcDoEmote(){
 if(!npcFarmerSt)return;
 const now=performance.now();npcFarmerSt.emoteUntil=now+2000;npcFarmerSt.bubble='需要帮忙照看农田随时叫我！';npcFarmerSt.bubbleUntil=now+2600;
}

let farmFarmerPopOpenAt=0;
function closeFarmFarmerPop(){$('farmFarmerPop')?.remove();document.querySelectorAll('.farm-farmer-pop-open').forEach(el=>el.classList.remove('farm-farmer-pop-open'))}
function openFarmFarmerPop(x,y){
 closeFarmFarmerPop();closeFarmCropPop();closeFarmSeedPop();hideSeedTip();
 const mc=myFarmMbti(),mg=myFarmMbtiGender();
 const pop=document.createElement('div');pop.id='farmFarmerPop';pop.className='farm-crop-pop farm-farmer-pop';pop.dataset.opened=String(Date.now());pop.setAttribute('role','dialog');pop.setAttribute('aria-label','我的农场分身互动');
 pop.innerHTML=`<div class="farmer-pop-head"><div class="farmer-pop-ava">${mbtiFarmerSvgHtml(mc,40,56,mg)}</div><div class="farmer-pop-title"><b>${esc(userName||'我')}的农场分身</b><small>MBTI 专属形象 · ${mc} ${MBTI_FARMER_NAMES[mc]||''}（${mg==='f'?'女':'男'}）</small></div><button type="button" class="crop-pop-close" data-action="closeFarmerPop" aria-label="关闭">×</button></div>
 <div class="farmer-pop-emotes">${Object.entries(FARMER_EMOTES).map(([k,v])=>`<button type="button" class="farmer-emote-btn fe-${k}" data-action="farmerEmote" data-value="${k}">${v.label}</button>`).join('')}</div>
 <button type="button" class="primary farmer-pop-wardrobe" data-action="openFarmerWardrobe">切换 MBTI 专属形象</button>
 <p class="farmer-pop-tip">小提示：按住分身可以直接拖到田地或草地上摆放；点草地让分身走过去，点击此处可切换 16 型 MBTI 专属形象</p>`;
 document.body.appendChild(pop);farmFarmerPopOpenAt=Date.now();
 const meEl=document.querySelector('.farm-farmer-me');if(meEl)meEl.classList.add('farm-farmer-pop-open');
 const w=pop.offsetWidth,h=pop.offsetHeight,m=10;let left=x+28,top=y-20;
 if(left+w>window.innerWidth-m)left=Math.max(m,x-w-28);
 if(top+h>window.innerHeight-m)top=Math.max(m,window.innerHeight-h-m);
 pop.style.left=left+'px';pop.style.top=top+'px';
}
window.addEventListener('scroll',()=>{const p=$('farmFarmerPop');if(p&&Date.now()-Number(p.dataset.opened||0)>300)closeFarmFarmerPop()},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeFarmFarmerPop()});

let fwPreview=null,fwEmoteKind='',fwEmoteUntil=0,fwEmoteTimer=0,fwStageLookKey='';
function fwLook(){const base=myFarmerLook();return fwPreview?{...base,...fwPreview}:base}
function fwPreviewDiffSlots(){const w=myFarmerLook(),l=fwLook();return ['char','outfit','hat'].filter(s=>w[s]!==l[s])}
function fwMetaHtml(){const f=myFarmerData();return `<b><i class="fw-coin"></i> ${d.coins}</b> 金币 · 已收集 ${f.owned.length}/${FARMER_ITEMS.length}`}
function fwPreviewBarHtml(){
 const diffs=fwPreviewDiffSlots();
 return diffs.length?`<span class="fw-prev-status on">预览搭配中：改了 ${diffs.map(s=>FARMER_SLOT_LABEL[s]).join('、')}（还没穿到身上）</span><button type="button" data-action="fwResetPreview">恢复当前穿戴</button>`:`<span class="fw-prev-status">当前展示你实际穿戴的造型</span><small>点右侧任意卡片图片可先试穿预览</small>`;
}
function farmerWardrobeCardsHtml(){
 const f=myFarmerData(),worn=myFarmerLook(),stageLook=fwLook(),slot=farmerWardrobeTab;
 const items=FARMER_ITEMS.filter(x=>x.slot===slot);
 return items.map(it=>{
  const owned=f.owned.includes(it.id),equipped=worn[it.slot]===it.id,previewed=stageLook[it.slot]===it.id;
  const itemLook={...stageLook,[it.slot]:it.id};
  return `<article class="fw-card ${equipped?'equipped':''} ${previewed&&!equipped?'previewing':''}">
   <button type="button" class="fw-card-preview-btn" data-action="fwPreviewItem" data-value="${it.id}" title="点击在舞台预览这件搭配" aria-label="预览 ${esc(it.name)}">
    <span class="fw-card-preview">${farmerSvgHtml(itemLook,48,68)}${equipped?'<em class="fw-on-tag">穿戴中</em>':previewed?'<em class="fw-prev-tag">预览中</em>':'<em class="fw-tip-tag">点我预览</em>'}</span>
    <b class="fw-card-name">${esc(it.name)}</b><small class="fw-card-tag">${esc(FARMER_SLOT_LABEL[it.slot])} · ${esc(it.tag)}</small>
   </button>
   <button type="button" class="${equipped?'outline':owned?'primary':canAffordCls(it,d.coins)?'primary':'outline'}" data-action="${owned?'equipFarmerItem':'buyFarmerItem'}" data-value="${it.id}" ${equipped?'disabled':''}>${equipped?'正在穿戴':owned?'穿上这件':`<i class="fw-coin"></i>${it.price} 购买并穿上`}</button>
  </article>`;
 }).join('');
}
const canAffordCls=(it,coins)=>coins>=it.price;
function farmerWardrobeHtml(){
 const slot=farmerWardrobeTab;
 return `<div class="dialog-hero fw-hero"><div><div class="eyebrow">MY PIXEL PERSONA / 我的专属分身</div><h2>云朵小农夫 · 我的分身</h2><p>换「形象」会连同兜帽、毛茸茸袖腿和小尾巴一起变身；点卡片先预览搭配，满意再用金币解锁。</p></div><button class="dialog-close" data-action="close" aria-label="关闭">×</button></div>
 <div class="fw-body">
  <div class="fw-left">
   <div class="fw-stage">
    <div class="fw-sky-deco"></div>
    <div class="fw-fence"></div>
    <div class="farm-farmer fw-stage-man"><span class="ff-bubble fw-stage-bubble" style="display:none"></span><span class="ff-name"><em class="ff-me-badge">我</em>${esc(userName||'我')}</span><span class="ff-svg-wrap">${farmerSvgHtml(fwLook(),96,136)}</span></div>
    <div class="fw-stage-grass"></div>
   </div>
   <div class="fw-preview-bar" id="fwPreviewBar">${fwPreviewBarHtml()}</div>
   <div class="fw-pose-bar"><span>基础状态</span>${[['idle','站立'],['walk','走路']].map(([k,l])=>`<button type="button" class="${fwStagePose===k?'active':''}" data-action="fwStagePose" data-value="${k}">${l}</button>`).join('')}<small class="fw-pose-tip">互动动作可叠加在走路时播放</small></div>
   <div class="fw-emote-row"><span>和分身互动</span><div>${Object.entries(FARMER_EMOTES).map(([k,v])=>`<button type="button" class="farmer-emote-btn fe-${k}" data-action="farmerEmote" data-value="${k}">${v.label}</button>`).join('')}</div></div>
   <p class="fw-hint">在任何页面点右上角「衣橱」都能打开这里。买完衣服自动穿上，买过的单品随时免费换。农场里点草地或小径，你的分身也会自动走过去。</p>
  </div>
  <div class="fw-right">
   <div class="fw-status-bar"><div class="fw-tabs">${[['char','形象'],['outfit','服装'],['hat','头饰']].map(([k,l])=>`<button type="button" class="${slot===k?'active':''}" data-action="farmerWardrobeTab" data-value="${k}">${l}</button>`).join('')}</div><div class="fw-meta" id="fwMeta">${fwMetaHtml()}</div></div>
   <div class="fw-grid">${farmerWardrobeCardsHtml()}</div>
   <p class="fw-foot-note">点卡片图可在左侧舞台试穿搭配（支持跨分类叠加预览）；点「购买并穿上」或「穿上这件」才会真正换装。</p>
  </div>
 </div>`;
}
function applyFwStageVisual(){
 const man=document.querySelector('#modal .fw-stage-man');if(!man)return;
 const active=performance.now()<fwEmoteUntil?fwEmoteKind:'';
 man.classList.toggle('walking',!active&&fwStagePose==='walk');
 man.classList.toggle('pose-wave',active==='wave');
 man.classList.toggle('pose-dance',active==='dance');
 man.classList.toggle('pose-love',active==='love'||active==='confetti');
 const look=fwLook(),lk=look.char+'|'+look.outfit+'|'+look.hat;
 if(lk!==fwStageLookKey){const wrap=man.querySelector('.ff-svg-wrap');if(wrap)wrap.innerHTML=farmerSvgHtml(look,96,136);fwStageLookKey=lk}
 document.querySelectorAll('#modal [data-action="fwStagePose"]').forEach(b=>b.classList.toggle('active',b.dataset.value===fwStagePose));
}
function refreshFwSurfaces(){
 const dlg=$('modal');if(!dlg)return;
 const oldGrid=dlg.querySelector('.fw-grid'),st=oldGrid?oldGrid.scrollTop:0;
 const ng=dlg.querySelector('.fw-grid');if(ng){ng.innerHTML=farmerWardrobeCardsHtml();ng.scrollTop=st}
 const meta=dlg.querySelector('#fwMeta');if(meta)meta.innerHTML=fwMetaHtml();
 const bar=dlg.querySelector('#fwPreviewBar');if(bar)bar.innerHTML=fwPreviewBarHtml();
 applyFwStageVisual();
}
function refreshFarmerWardrobe(){refreshFwSurfaces()}
function showFarmerWardrobe(){
 closeFarmFarmerPop();closeFarmCropPop();closeFarmSeedPop();hideSeedTip();
 mbtiCardGenderMap={};
 const dlg=$('modal');
 dlg.classList.remove('care-dialog','resource-dialog','checkin-dialog','farmer-wardrobe-dialog','bubble-studio-dialog');
 dlg.classList.add('mbti-farmer-dialog');delete dlg.dataset.resource;delete dlg.dataset.petId;
 if(!dlg.dataset.mbtiCloseBound){dlg.dataset.mbtiCloseBound='1';dlg.addEventListener('close',()=>dlg.classList.remove('mbti-farmer-dialog'))}
 $('modalContent').innerHTML=mbtiFarmerDialogHtml();
 if(!dlg.open)dlg.showModal();
}
function fwStageParticles(kind){
 const stageEl=document.querySelector('#modal .fw-stage');if(!stageEl)return;
 const cols=['#ff7fa8','#ffd45c','#6cc96b','#6bb8ff','#b18cff'];
 const addFloating=(cls,txt,left,top,delay)=>{
  const h=document.createElement('span');h.className=cls;h.textContent=txt;h.style.left=left+'%';h.style.top=top+'%';h.style.animationDelay=delay+'s';stageEl.appendChild(h);setTimeout(()=>h.remove(),1300);
 };
 if(kind==='love')for(let i=0;i<8;i++)addFloating('fw-stage-heart','♥',44+(i-3.5)*9,30+(i%3)*5,i*0.06);
 if(kind==='wave')for(let i=0;i<6;i++)addFloating('fw-stage-star','✦',40+(i-2.5)*10,26+(i%2)*6,i*0.06);
 if(kind==='dance')for(let i=0;i<7;i++)addFloating('fw-stage-note',i%2?'♪':'♫',36+(i-3)*8,26+(i%3)*6,i*0.07);
 if(kind==='confetti'){
  for(let i=0;i<24;i++){const c=document.createElement('i');c.className='fw-stage-conf';c.style.background=cols[i%5];c.style.left=(16+Math.random()*68)+'%';c.style.top=(8+Math.random()*10)+'%';stageEl.appendChild(c);setTimeout(()=>c.remove(),1300)}
 }
}
function playFwStageEmote(kind){
 const st=document.querySelector('#modal .fw-stage-man');if(!st)return;
 const info=FARMER_EMOTES[kind];if(!info)return;
 fwEmoteKind=kind;fwEmoteUntil=performance.now()+info.dur;
 fwBubbleText=info.lines[Math.floor(Math.random()*info.lines.length)];
 const bub=st.querySelector('.fw-stage-bubble');if(bub){bub.textContent=fwBubbleText;bub.style.display='block'}
 applyFwStageVisual();
 fwStageParticles(kind);
 clearTimeout(fwEmoteTimer);
 fwEmoteTimer=setTimeout(()=>{
  fwEmoteKind='';fwEmoteUntil=0;fwBubbleText='';
  const b=document.querySelector('#modal .fw-stage-bubble');if(b){b.textContent='';b.style.display='none'}
  applyFwStageVisual();
 },info.dur+120);
}
$('modal').addEventListener('close',()=>{$('modal').classList.remove('farmer-wardrobe-dialog');clearTimeout(fwEmoteTimer);fwEmoteKind='';fwEmoteUntil=0;fwBubbleText=''});

let myFarmerSt=null,npcFarmerSt=null,farmerWardrobeTab='char',fwStagePose='idle',fwBubbleText='',fwBubbleTimer=0;
const farmFramesCache=new Map(),farmActors=new Map();
const farmCam={x:0,y:0,tx:0,ty:0,s:1,ts:1,homeS:1,homeX:0,homeY:0,follow:true,initW:0,initH:0,initVW:0,initVH:0,settled:false,manualUntil:0,_pct:-1};
let farmRaf=0,farmSceneRef=null;

let farmFxSeq=0;
function playHarvestFx(idx,cropKey,qty){
 const scene=farmSceneRef;if(!scene||!scene.pan||page!=='farm')return;
 const plotEl=document.querySelector(`.farm-pan-layer .farm-plot[data-plot="${idx}"]`);
 const soilEl=plotEl?.querySelector('.soil'),panRect=scene.pan.getBoundingClientRect(),panSc=panRect.width>0&&scene.w>0?panRect.width/scene.w:1;
 let wx=scene.landBox[0]+300,wy=scene.landBox[1]+80,soilBottom=wy+30;
 if(soilEl){const sr=soilEl.getBoundingClientRect();wx=((sr.left+sr.width/2)-panRect.left)/panSc;soilBottom=(sr.bottom-panRect.top)/panSc;wy=((sr.top+sr.height*0.58)-panRect.top)/panSc}
 const layer=scene.fxLayer||scene.pan;
 const pop=document.createElement('div');pop.className='hf-pop-crop';pop.innerHTML=`<svg viewBox="0 0 32 32" shape-rendering="crispEdges">${cropArt(cropKey,3)}</svg>`;
 pop.style.left=(wx-36)+'px';pop.style.top=(wy-64)+'px';layer.appendChild(pop);setTimeout(()=>pop.remove(),720);
 const ring=document.createElement('div');ring.className='hf-ring';ring.style.left=(wx-30)+'px';ring.style.top=(wy-30)+'px';layer.appendChild(ring);setTimeout(()=>ring.remove(),650);
 if(plotEl){plotEl.classList.add('hf-plot-bounce');setTimeout(()=>plotEl.classList.remove('hf-plot-bounce'),700)}
 for(let i=0;i<14;i++){
  const p=document.createElement('i');p.className='hf-bit';p.style.background=['#7ac85a','#ffd45c','#ff9bb8','#8f5e34'][i%4];layer.appendChild(p);
  const ang=(i/14)*Math.PI*2+Math.random()*.4,sp=90+Math.random()*130;
  scene.fx.push({kind:'bit',el:p,x:wx,y:wy-8,vx:Math.cos(ang)*sp,vy:Math.sin(ang)*sp-110,life:.65,max:.65,seed:i});
 }
 const spreadMap={1:[0],2:[-36,36],3:[-44,0,44],4:[-56,-19,19,56]};
 const items=[],n=Math.max(1,Math.min(4,qty)),spread=spreadMap[n]||spreadMap[2];
 for(let i=0;i<n;i++){
  const el=document.createElement('div');el.className='hf-drop';el.innerHTML=`<b class="hf-drop-shadow"></b><svg viewBox="0 0 32 32" shape-rendering="crispEdges">${cropArt(cropKey,3)}</svg>`;
  const tx=wx+spread[i%4]+(Math.random()*6-3),gy=soilBottom-16+(i%2)*5;
  el.style.left='-23px';el.style.top='-48px';layer.appendChild(el);
  const d={kind:'drop',el,landX:tx,x:wx,y:wy-18,groundY:gy,vx:(tx-wx)*2.5,vy:-235-i*20,mode:'drop',seed:Math.random()*10,done:false,petSt:null,t:0};
  scene.fx.push(d);items.push(d);
 }
 const gainEl=document.createElement('div');gainEl.className='hf-gain';gainEl.textContent=`+${qty} ${CROPS[cropKey]?.name||'作物'} 已入仓`;gainEl.style.left=(wx-80)+'px';gainEl.style.top=(wy-110)+'px';layer.appendChild(gainEl);
 const candidate=(scene.roams||[]).filter(r=>r&&r.st).sort((a,b)=>Math.hypot(a.st.x-wx,a.st.y-wy)-Math.hypot(b.st.x-wx,b.st.y-wy));
 if(candidate.length){
  const r=candidate[0],st=r.st;
  const gx=items.reduce((s,d)=>s+d.landX,0)/items.length,gy=soilBottom-8;
  const task={scene,phase:'go',items,goalX:gx,goalY:gy,got:0,cropName:CROPS[cropKey]?.name||'作物',qty,gainEl,phaseT:performance.now(),until:0};
  st.path=[];st.fxTask=task;
 }else{
  scene.fx.push({kind:'autoCollect',items,t:0,el:null,x:wx,y:wy});
  setTimeout(()=>gainEl.classList.add('show'),950);setTimeout(()=>gainEl.remove(),2700);
 }
}

function runPetFxTask(scene,r,dt,now){
 const st=r.st,task=st.fxTask;
 if(!task||task.scene!==scene){st.fxTask=null;st.hopY=0;return}
 const remaining=task.items.filter(d=>!d.done);
 if(task.phase==='go'){
  const tx=task.goalX,ty=task.goalY,dx=tx-st.x,dy=ty-st.y,dist=Math.hypot(dx,dy);
  const speed=Math.max(200,Math.min(470,Math.max(0,dist-10)/0.85));
  st.pose='walk';st.fps=13;st.speed=speed;
  if(dist<=14||!remaining.length){task.phase=remaining.length?'pick':'happy';task.phaseT=now;task.until=now+1500}
  else{const step=Math.min(dist,speed*dt);st.x+=dx/dist*step;st.y+=dy/dist*step;if(Math.abs(dx)>1)st.flip=dx<0?-1:1}
 }else if(task.phase==='pick'){
  const target=remaining[0];
  if(!target){task.phase='happy';task.phaseT=now;task.until=now+1550;st.hopY=0;return}
  const dx=target.x-st.x;if(Math.abs(dx)>2)st.flip=dx<0?-1:1;
  st.pose='idle';st.fps=8;
  const p=(now-task.phaseT)/250;st.hopY=Math.max(0,Math.sin(Math.min(1,p)*Math.PI))*22;
  if(p>=0.35&&!target.vac){target.vac=true;target.mode='vac';target.petSt=st;target.t=0;target.sx=target.x;target.sy=target.y}
  if(p>=1){target.done=true;target.el?.remove();target.dead=true;st.hopY=0;task.got++;task.phaseT=now;
   for(let k=0;k<4;k++){const s=document.createElement('i');s.className='hf-bit';s.style.background='#ffd45c';(scene.fxLayer||scene.pan).appendChild(s);const ang=k*1.6;scene.fx.push({kind:'bit',el:s,x:st.x,y:st.y-56,vx:Math.cos(ang)*70,vy:Math.sin(ang)*70-40,life:.38,max:.38,seed:k})}
  }
 }else if(task.phase==='happy'){
  st.pose='dance';st.fps=8;st.hopY=Math.max(0,Math.sin((now-task.phaseT)/95))*10;
  if(task.gainEl){task.gainEl.classList.add('show');task.gainEl.style.left=(st.x-task.gainEl.offsetWidth/2)+'px';task.gainEl.style.top=(st.y-124)+'px'}
  if(now>=task.until){if(task.gainEl){const g=task.gainEl;setTimeout(()=>g.remove(),450);task.gainEl=null}st.fxTask=null;st.hopY=0;st.path=[];st.until=now+1200+Math.random()*1500;st.pose='idle';st.fps=2.4}
 }
}

function stepFarmFx(scene,dt,now){
 if(!scene.fx||!scene.fx.length)return;
 const keep=[];
 for(const it of scene.fx){
  if(it.dead){it.el?.remove();continue}
  if(it.kind==='bit'){
   it.life-=dt;if(it.life<=0){it.el.remove();continue}
   it.x+=it.vx*dt;it.y+=it.vy*dt;it.vy+=620*dt;
   it.el.style.transform=`translate3d(${it.x.toFixed(1)}px,${it.y.toFixed(1)}px,0) rotate(${(it.life*300).toFixed(0)}deg)`;
   it.el.style.opacity=Math.min(1,it.life/it.max*1.6).toFixed(2);
   keep.push(it);
  }else if(it.kind==='drop'){
   if(it.mode==='drop'){
    it.x+=it.vx*dt;it.y+=it.vy*dt;it.vy+=1180*dt;
    if(it.y>=it.groundY){it.y=it.groundY;if(Math.abs(it.vy)>80){it.vy=-it.vy*.42;it.vx*=.55}else{it.mode='rest';it.vy=0;it.vx=0}}
    it.el.style.transform=`translate3d(${it.x.toFixed(1)}px,${it.y.toFixed(1)}px,0)`;
   }else if(it.mode==='rest'){
    const bob=Math.sin(now/260+it.seed)*2;
    it.el.style.transform=`translate3d(${it.x.toFixed(1)}px,${(it.groundY+bob).toFixed(1)}px,0)`;
   }else if(it.mode==='vac'){
    it.t=Math.min(1,it.t+dt/.28);const k=it.t*it.t,tx=it.petSt?it.petSt.x:it.sx,ty=it.petSt?it.petSt.y-56:it.sy;
    const cx=it.sx+(tx-it.sx)*k,cy=it.sy+(ty-it.sy)*k-30*Math.sin(it.t*Math.PI);
    const sc=1-.62*it.t;
    it.el.style.transform=`translate3d(${cx.toFixed(1)}px,${cy.toFixed(1)}px,0) scale(${sc.toFixed(2)})`;
    if(it.t>=1){it.el.remove();it.dead=true;continue}
   }
   keep.push(it);
  }else if(it.kind==='autoCollect'){
   it.t+=dt;
   for(const d of it.items){if(d.dead)continue;const p=Math.min(1,Math.max(0,(it.t-.95)/.4));d.mode='vac';d.petSt=null;d.t=p;d.sx=d.x;d.sy=d.y;if(p>=1){d.dead=true;d.el.remove()}}
   if(it.t<1.5)keep.push(it);
  }
 }
 scene.fx=keep;
}

function farmGetFrames(pet){
 const key=`${pet.type}|${pet.outfit||''}|${pet.head||''}`;
 if(farmFramesCache.has(key))return farmFramesCache.get(key);
 let res=null;try{if(window.FocusPet3D&&FocusPet3D.buddyFrames)res=FocusPet3D.buddyFrames({id:pet.type,slot:pet.outfit||'',head:pet.head||''})}catch{}
 if(farmFramesCache.size>32)farmFramesCache.delete(farmFramesCache.keys().next().value);
 farmFramesCache.set(key,res);return res;
}
function garden(plots,guest,pets){
 const nowMs=Date.now()+serverOffset;if(guest)farmPlot=null;
 if(farmPlot!==null&&(!Number.isInteger(farmPlot)||farmPlot<0||farmPlot>=plots.length))farmPlot=null;
 const owned=plots.length,buySlot=!guest&&owned<FARM_MAX_PLOTS;
 const cols=guest&&owned<=3?3:(owned<6?4:owned<=15?5:6),cellCount=owned+(buySlot?1:0),rows=Math.max(1,Math.ceil(cellCount/cols));
 const gx=10,gy=10,pad=12,cellW=206,cellH=196,meadowCount=Math.max(0,rows*cols-cellCount),landLeft=236,landTop=232,landW=cols*cellW+(cols-1)*gx+pad*2,landH=rows*cellH+(rows-1)*gy+pad*2;
 const worldW=landLeft+landW+356,worldH=landTop+landH+256,landRight=landLeft+landW,landBottom=landTop+landH;
 const cells=plots.map((g,i)=>{
  const m=plotLiveModel(g||null,i,nowMs,guest);
  return `<div class="farm-plot ${g?'planted':'empty'} ${m.ready?'ripe':''} ${m.picking?'picking':''}" data-plot="${i}" data-hsig="${esc(m.htmlSig)}"><button class="soil" ${m.action?`data-action="${m.action}" data-value="${i}"`:''} ${!m.action?'disabled':''} aria-label="${esc(m.label)}">${plotInnerWithBar(m)}</button><p class="plot-info">${esc(m.label)}</p>${m.tagHtml}</div>`;
 }).join('');
 const expandCell=buySlot?`<div class="farm-plot farm-plot-buy"><button type="button" class="soil farm-expand-soil" data-action="expandFarm"><span class="farm-expand-plus">＋</span><b>开垦新地</b><span class="farm-expand-cost">${FocusPet3D.iconImg('coin','px')} ${farmPlotCost(owned)} 金币</span></button><p class="plot-info">第 ${owned+1} 块新田</p><span class="plot-tag">点击开垦 · 扩大农场</span></div>`:'';
 const meadowArt=`<svg viewBox='0 0 32 32' shape-rendering='crispEdges' aria-hidden='true'><path fill='#7db85c' d='M7 25h2v-5H7zM9 25h2v-7H9zM12 25h2v-4h-2zM19 25h2v-6h-2zM21 25h2v-4h-2z'/><path fill='#6aa64b' d='M5 26h22v2H5z'/><rect x='14' y='18' width='3' height='3' fill='#fff4b8'/><rect x='23' y='16' width='2' height='2' fill='#ffc7d8'/></svg>`;
 const meadows=meadowCount?Array.from({length:meadowCount},()=>`<div class='farm-plot farm-meadow-cell' aria-hidden='true'><div class='meadow-art'>${meadowArt}</div></div>`).join(''):'';
 const bagTotal=Object.values(d.seedBag||{}).reduce((a,n)=>a+(Number(n)||0),0),tray=guest?'':`<div class="seed-tray"><div class="seed-tray-head"><b>种子筐</b><span>${FocusPet3D.iconImg('seed','px')} 种子袋 ${bagTotal} 袋 · 通用粒 ${d.seeds||0} 粒</span></div><div class="seed-row">${Object.entries(CROPS).map(([k,c])=>{const ownedSeeds=(d.seedBag&&d.seedBag[k])||0,ok=seedCanPlant(k),small=ok?((ownedSeeds?'种子袋×'+ownedSeeds:(c.seeds?'通用粒×'+c.seeds:'免费'))+' · '+c.minutes+'分钟'):('缺货可补货 · '+c.minutes+'分钟熟');return `<div class="seed-choice"><button type="button" class="seed-btn${ok?'':' seed-lack'}" data-action="${ok?'sow':'seedBuyOpen'}" data-value="${k}" data-plot="${farmPlot===null?'':farmPlot}" data-seed-tip="${k}"><svg viewBox="0 0 32 32" shape-rendering="crispEdges" aria-hidden="true">${cropArt(k,3)}</svg><b>${c.name}</b><small>${small}</small></button><button type="button" class="seed-detail" data-action="cropDetail" data-value="${k}" aria-label="查看${c.name}详情">详情 ↗</button></div>`}).join('')}</div><p class="muted">完成学习每次至少得 1 粒（每满 15 分钟多 1 粒）· ${farmPlot===null?'先点一块空地，再点下方种子播种；悬停或点缺货种子可补货。':'正在给 '+(farmPlot+1)+' 号地播种，点有货种子直接种下，缺货点种子补货。'}</p></div>`;
 const roamPets=(pets||[]).filter(p=>p&&approved.includes(p.type)),roamName=p=>guest?(species[p.type]?.name||'伙伴'):(p.name||species[p.type]?.name||'伙伴');
 return `<div class="farm farm-big"><div class="farm-viewport" data-w="${worldW}" data-h="${worldH}" data-land="${landLeft},${landTop},${landRight},${landBottom}">
 <div class="farm-pan-layer" style="width:${worldW}px;height:${worldH}px">${farmWorldSvg(worldW,worldH,landLeft,landTop,landRight,landBottom)}<div class="farm-land cols-${cols}" style="left:${landLeft}px;top:${landTop}px;width:${landW}px;height:${landH}px;grid-template-columns:repeat(${cols},minmax(0,1fr));grid-template-rows:repeat(${rows},${cellH}px);gap:${gy}px ${gx}px;padding:${pad}px">${cells}${expandCell}${meadows}</div><div class="farm-roam-layer">${roamPets.map(p=>`<button type="button" class="farm-roamer" data-look="${p.type}|${esc(p.outfit||"")}|${esc(p.head||"")}" data-action="farmPetOpen" data-value="${esc(p.id)}" title="按住拖动移动位置 · 点击查看养护" aria-label="查看${esc(roamName(p))}"><span class="fr-name">${esc(roamName(p))}</span><img alt="${esc(roamName(p))}" draggable="false"></button>`).join('')}${farmerHtml(0)}${farmerHtml(1)}</div></div>
 <div class="farm-cam-tools"><button type="button" class="${farmCam.follow?'active':''}" data-action="farmFollow">${farmCam.follow?'鼠标跟随：开':'鼠标跟随：关'}</button><span class="farm-zoom-ctl" role="group" aria-label="界面大小缩放"><span class="farm-zoom-tag">大小</span><button type="button" data-action="farmCamZoomOut" title="缩小界面" aria-label="缩小界面">缩小</button><button type="button" class="farm-zoom-pct" data-action="farmCamZoom100" data-farm-zoom-pct="1" title="点击恢复 100%" aria-label="当前缩放 ${Math.round(farmCam.ts*100)}%，点击恢复 100%">${Math.round(farmCam.ts*100)}%</button><button type="button" data-action="farmCamZoomIn" title="放大界面" aria-label="放大界面">放大</button></span><button type="button" data-action="farmCamReset">回到农田</button><span class="farm-cam-badge">田地 ${owned}/${FARM_MAX_PLOTS}</span></div>
 <span class="farm-map-hint">${guest?'拜访好友农场 · 移动鼠标或拖动画面逛逛':'按住小人/小猫可拖到农田或草地 · 点草地让分身走过去 · 拖空白处漫游农场'}</span>
 </div></div>${guest?'':tray+barn()}`;
}
function seedCanPlant(k){const c=CROPS[k];return (d.seedBag?.[k]||0)>0||(d.seeds||0)>=(c?.seeds||0)}
function farmSeedTagsHtml(){
 return Object.entries(CROPS).map(([k,c])=>{const ownedSeeds=d.seedBag?.[k]||0,ok=seedCanPlant(k);
  return `<button type="button" class="farm-seed-tag${ok?'':' seed-lack'}" data-action="${ok?'sow':'seedBuyOpen'}" data-value="${k}" data-seed-tip="${k}" aria-disabled="${ok?'false':'true'}"><svg viewBox="0 0 32 32" shape-rendering="crispEdges" aria-hidden="true">${cropArt(k,3)}</svg><span><b>${c.name}</b><small>${ok?((ownedSeeds?'袋×'+ownedSeeds:(c.seeds?'粒×'+c.seeds:'免费'))+' · '+c.minutes+'分'):'缺货 · 点补货'}</small></span></button>`}).join('');
}
function closeFarmSeedPop(){document.getElementById('farmSeedPop')?.remove();hideSeedTip()}
function openFarmSeedPop(idx,x,y){
 closeFarmSeedPop();closeFarmCropPop();
 if(page!=='farm'||!d||idx<0||idx>=d.garden.length||d.garden[idx])return;
 const pop=document.createElement('div');pop.id='farmSeedPop';pop.dataset.opened=String(Date.now());pop.dataset.plot=String(idx);pop.className='farm-seed-pop';pop.setAttribute('role','dialog');pop.setAttribute('aria-label','选择要播种的植物');
 pop.innerHTML=`<div class="farm-seed-pop-head"><b>第 ${idx+1} 块空地 · 点种子播种，缺货可补货</b><button type="button" class="farm-seed-close" data-action="closeSeedPop" aria-label="关闭选种">×</button></div><div class="farm-seed-pop-grid">${farmSeedTagsHtml()}</div><div class="farm-seed-pop-foot">${FocusPet3D.iconImg('seed','px')} 通用种子 ${d.seeds||0} 粒 · 播种先用种子袋，没有才扣通用粒</div>`;
 document.body.appendChild(pop);
 const w=pop.offsetWidth,h=pop.offsetHeight,m=8;let left=x+16,top=y+14;
 if(left+w>window.innerWidth-m)left=Math.max(m,x-w-14);
 if(top+h>window.innerHeight-m)top=Math.max(m,window.innerHeight-h-m);
 pop.style.left=left+'px';pop.style.top=top+'px';
}
let seedTipHideId=0,seedTipShowId=0,seedTipMuteUntil=0,seedTipKey='',seedTipPlot=null;
function hideSeedTip(){clearTimeout(seedTipHideId);clearTimeout(seedTipShowId);seedTipShowId=0;seedTipMuteUntil=performance.now()+380;document.getElementById('seedTip')?.remove();seedTipKey=''}
function scheduleHideSeedTip(){clearTimeout(seedTipShowId);seedTipShowId=0;clearTimeout(seedTipHideId);seedTipHideId=setTimeout(()=>{const t=document.getElementById('seedTip');if(t&&!t.matches(':hover'))hideSeedTip()},240)}
function seedTipHtml(k,plotIdx){
 const c=CROPS[k];if(!c)return '';
 const owned=d.seedBag?.[k]||0,gen=d.seeds||0,item=shopItems.find(z=>z.kind==='seed'&&z.crop===k),price=item?item.price:0;
 const pIdx=(plotIdx===null||plotIdx===undefined||plotIdx==='')?null:Number(plotIdx),hasPlot=pIdx!==null&&Number.isInteger(pIdx)&&(d.garden||[])[pIdx]===null;
 const ok=seedCanPlant(k),free=c.seeds===0;
 const rows=[`<div class="seed-tip-line"><span>专属种子袋</span><b>${owned} 袋</b></div>`,`<div class="seed-tip-line"><span>通用种子粒</span><b>${gen} 粒</b></div>`];
 if(free)rows.push(`<div class="seed-tip-line"><span>播种消耗</span><b class="free">免费，不用种子</b></div>`);
 else rows.push(`<div class="seed-tip-line"><span>播种消耗</span><b>1袋专属袋 或 ${c.seeds}粒通用粒</b></div>`);
 rows.push(`<div class="seed-tip-line"><span>成熟收获</span><b>${c.minutes}分钟 · 2份卖${cropPrice(k)*2}金币</b></div>`);
 let foot='';
 if(ok)foot=(hasPlot?`<div class="seed-tip-btns"><button type="button" class="seed-tip-buy-main" data-action="sowInTip" data-value="${k}" data-plot="${pIdx}">种到第 ${pIdx+1} 号地</button></div>`:'')+`<div class="seed-tip-hint ok">${free?'免费播种，可直接种下':owned?'有专属种子袋，优先扣 1 袋':'袋子为 0，扣 '+c.seeds+' 粒通用种子'}</div>`;
 else{
   const canBuy=!!item,adm=isAdmin();
   const btns=canBuy?(hasPlot?`<div class="seed-tip-btns"><button type="button" class="seed-tip-buy-main" data-action="seedBuyPlant" data-value="${k}" data-plot="${pIdx}">${adm?'免费领取并种下':`✦${price} 购买并种下`}</button><button type="button" class="seed-tip-buy-sub" data-action="seedBuyOnly" data-value="${k}">${adm?'免费领1袋':'只买1袋'}</button></div>`:`<div class="seed-tip-btns"><button type="button" class="seed-tip-buy-main" data-action="seedBuyOnly" data-value="${k}" style="flex:1">${adm?'免费领取 1 袋（存入种子袋）':`✦${price} 购买1袋（存入种子袋）`}</button></div>`):'';
   foot=`${btns}<div class="seed-tip-hint">${adm?(hasPlot?'管理者补种免金币，点上方按钮领取后自动种下':'管理者补种免金币，领取后存入种子袋'):(d.coins<price?`金币不足（现有 ${d.coins}，学习每分钟得 1 金币）`:hasPlot?('点上方按钮买后自动种下'+(gen>=c.seeds?'，也可直接用通用粒':'')):'种子袋优先使用；通用粒来自学习奖励')}</div>`;
 }
 return `<div class="seed-tip-head"><svg viewBox="0 0 32 32" shape-rendering="crispEdges" aria-hidden="true">${cropArt(k,3)}</svg><b>${c.name}</b><span class="seed-tip-own ${owned?'has':''}">${owned?`种袋×${owned}`:'无种袋'}</span></div><p class="seed-tip-desc">${cropNotes[k]||''}</p><div class="seed-tip-rows">${rows.join('')}</div>${foot}`;
}
let seedTipCursor=null;
function placeSeedTip(anchor){
 const tip=document.getElementById('seedTip');if(!tip||!anchor||!anchor.isConnected)return;
 const r=anchor.getBoundingClientRect(),w=tip.offsetWidth,h=tip.offsetHeight,m=10;
 const bx=seedTipCursor?seedTipCursor.x:r.right,by=seedTipCursor?seedTipCursor.y:(r.top+r.height/2);
 let left=bx+20,top=by-24;
 if(left+w>window.innerWidth-m)left=bx-w-18;
 if(left<m){left=Math.min(Math.max(m,bx+14),window.innerWidth-w-m);top=by+20}
 top=Math.min(Math.max(m,top),window.innerHeight-h-m);
 tip.style.left=Math.round(left)+'px';tip.style.top=Math.round(top)+'px';
}
function showSeedTip(anchor,px,py){
 const k=anchor?.dataset?.seedTip;if(!k||!CROPS[k]||!d)return;
 let plotIdx=null;
 const pop=anchor.closest('#farmSeedPop');
 if(pop&&pop.dataset.plot!=='')plotIdx=Number(pop.dataset.plot);
 else if(anchor.dataset.plot!==undefined&&anchor.dataset.plot!=='')plotIdx=Number(anchor.dataset.plot);
 else if(farmPlot!==null)plotIdx=farmPlot;
 if(px!==undefined)seedTipCursor={x:px,y:py};else seedTipCursor=null;if(plotIdx!==null&&!Number.isInteger(plotIdx))plotIdx=null;
 seedTipKey=k;seedTipPlot=plotIdx;
 let tip=document.getElementById('seedTip');
 if(!tip){tip=document.createElement('div');tip.id='seedTip';tip.className='seed-tip';tip.setAttribute('role','tooltip');document.body.appendChild(tip)}
 tip.innerHTML=seedTipHtml(k,plotIdx);
 clearTimeout(seedTipHideId);
 placeSeedTip(anchor);
}
function refreshSeedSurfaces(k){
 const pop=document.getElementById('farmSeedPop');
 if(pop){const grid=pop.querySelector('.farm-seed-pop-grid');if(grid)grid.innerHTML=farmSeedTagsHtml();const foot=pop.querySelector('.farm-seed-pop-foot');if(foot)foot.innerHTML=`${FocusPet3D.iconImg('seed','px')} 通用种子 ${d.seeds||0} 粒 · 播种先用种子袋，没有才扣通用粒`}
 render();
}
document.addEventListener('mouseover',e=>{const a=e.target.closest?.('[data-seed-tip]');if(!a||performance.now()<seedTipMuteUntil)return;clearTimeout(seedTipHideId);const k=a.dataset.seedTip;if(!document.getElementById('seedTip')){clearTimeout(seedTipShowId);seedTipShowId=0;showSeedTip(a)}else if(seedTipKey!==k){clearTimeout(seedTipShowId);seedTipShowId=setTimeout(()=>{seedTipShowId=0;const hov=document.querySelector('[data-seed-tip]:hover');if(hov&&hov.dataset.seedTip===k&&performance.now()>=seedTipMuteUntil)showSeedTip(hov)},130)}});
document.addEventListener('mouseout',e=>{const a=e.target.closest?.('[data-seed-tip]');if(a&&!a.contains(e.relatedTarget)&&!document.getElementById('seedTip')?.contains(e.relatedTarget))scheduleHideSeedTip()});
document.addEventListener('mouseover',e=>{if(e.target.closest?.('#seedTip')){clearTimeout(seedTipHideId);clearTimeout(seedTipShowId);seedTipShowId=0}});
document.addEventListener('mouseout',e=>{const t=e.target.closest?.('#seedTip');if(t&&!t.contains(e.relatedTarget))scheduleHideSeedTip()});
window.addEventListener('resize',()=>{if(document.getElementById('seedTip'))hideSeedTip()});
window.addEventListener('scroll',()=>{const p=document.getElementById('farmSeedPop');if(p&&Date.now()-Number(p.dataset.opened||0)>300)closeFarmSeedPop();else if(document.getElementById('seedTip'))hideSeedTip()},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'){hideSeedTip();closeFarmSeedPop()}});

let cropPopPos={x:0,y:0};
const speedGrowCost=(mins,maxRem)=>Math.max(1,Math.ceil(Math.max(1,Math.min(mins,maxRem))/2));
let cropPopLeaveTimer=0;
function clearCropPopLeave(){clearTimeout(cropPopLeaveTimer);cropPopLeaveTimer=0}
function closeFarmCropPop(){
 clearCropPopLeave();
 document.getElementById('farmCropPop')?.remove();
 document.querySelectorAll('.farm-plot.crop-pop-open').forEach(el=>el.classList.remove('crop-pop-open'));
}
function scheduleCropPopLeave(){
 clearCropPopLeave();
 cropPopLeaveTimer=setTimeout(()=>{
  cropPopLeaveTimer=0;
  const pop=document.getElementById('farmCropPop');if(!pop)return;
  const soil=document.querySelector(`.farm-pan-layer .farm-plot[data-plot="${pop.dataset.plot}"] .soil`);
  if(pop.matches(':hover')||(soil&&soil.matches(':hover')))return;
  closeFarmCropPop();
 },230);
}
document.addEventListener('mouseout',e=>{
 const pop=document.getElementById('farmCropPop');if(!pop)return;
 const soilSel=`.soil[data-action="cropInfo"][data-value="${pop.dataset.plot}"]`;
 if(!e.target.closest?.('#farmCropPop')&&!e.target.closest?.(soilSel))return;
 const rt=e.relatedTarget;
 if(rt&&(rt.closest?.('#farmCropPop')||rt.closest?.(soilSel))){clearCropPopLeave();return}
 scheduleCropPopLeave();
});
document.addEventListener('mouseover',e=>{
 const pop=document.getElementById('farmCropPop');if(!pop)return;
 const soilSel=`.soil[data-action="cropInfo"][data-value="${pop.dataset.plot}"]`;
 if(e.target.closest?.('#farmCropPop')||e.target.closest?.(soilSel))clearCropPopLeave();
});
window.addEventListener('blur',()=>closeFarmCropPop());
function cropPopBodyHtml(idx){
 const g=d.garden[idx];if(!g)return '';
 const c=CROPS[g.crop||'clover']||CROPS.clover,key=g.crop||'clover',nowMs=Date.now()+serverOffset; farmClientClockTick(nowMs);
 const ready=g.readyAt<=nowMs,prog=Math.max(0,Math.min(1,(nowMs-g.plantedAt)/(g.readyAt-g.plantedAt)));
 const remMin=Math.max(1,Math.ceil((g.readyAt-nowMs)/60000));
 const growing=!!(d.active&&d.active.started),sp=(shopItems.find(z=>z.kind==='seed'&&z.crop===key)||{}).price||c.sell*2,refundPreview=c.seeds<=0?0:Math.max(0,Math.min(sp-1,Math.floor(sp*0.3)));
 let actionHtml='';
 if(!ready){
  const c15=speedGrowCost(15,remMin),cAll=speedGrowCost(remMin,remMin);
  actionHtml=`<div class="crop-pop-boost-label">${FocusPet3D.iconImg('coin','px')} 金币加速（缩短学习时长）</div><div class="crop-pop-btns">${remMin>15?`<button type="button" class="crop-boost-step" data-action="speedGrowPlot" data-value="${idx}" data-minutes="15" data-poor="${d.coins<c15?1:0}">加速15分<br><b>✦${c15}</b></button>`:''}<button type="button" class="crop-boost-now" data-action="speedGrowPlot" data-value="${idx}" data-minutes="${remMin}" data-poor="${d.coins<cAll?1:0}">立即成熟<br><b>✦${cAll}</b></button></div>${d.coins<cAll?`<p class="crop-pop-poor">金币不足，现有 ${d.coins} 金币</p>`:''}`;
 }else{
  actionHtml=`<button type="button" class="primary crop-pop-harvest" data-action="harvest" data-value="${idx}">已成熟 · 收获 ${Math.max(1,2-(g.stolen||0))} 份入仓</button>`;
 }
 return `<div class="crop-pop-head"><svg viewBox="0 0 32 32" shape-rendering="crispEdges" aria-hidden="true">${cropArt(key,3)}</svg><div><b>${c.name}</b><small id="cropPopStageTxt">第 ${idx+1} 块地 · ${ready?'已成熟':(growing?(prog<.2?'刚播种':prog<.5?'发芽了':'专注生长中'):'生长已暂停')}</small></div><button type="button" class="farm-seed-close" data-action="closeCropPop" aria-label="关闭">×</button></div>
 <div class="crop-pop-bar"><i id="cropPopBarFill" style="width:${Math.round(prog*100)}%"></i><span id="cropPopPctTxt">${Math.round(prog*100)}%</span></div>
 <div class="seed-tip-rows">${ready?`<div class="seed-tip-line"><span>状态</span><b class="free">已成熟，随时可收</b></div>`:`<div class="seed-tip-line"><span>剩余学习时长</span><b id="cropPopRemMin">约 ${remMin} 分钟</b></div><div class="seed-tip-line"><span>生长状态</span><b id="cropPopGrowState" class="${growing?'t46-grow-on':'t46-grow-paused'}">${growing?'专注中 · 正在生长':'未在学习 · 生长已暂停'}</b></div>`}<div class="seed-tip-line"><span>收获收益</span><b>${Math.max(1,2-(g.stolen||0))}份 · 全卖${cropPrice(key)*Math.max(1,2-(g.stolen||0))}金币</b></div></div>${actionHtml}<div class="t46-clear-row"><button type="button" class="t46-clear-btn" data-action="farmClearPlot" data-value="${idx}">铲除作物 · 返 ${refundPreview} 金币</button><small>${refundPreview>0?'低于买价 · 不可恢复':'免费作物不返还 · 不可恢复'}</small></div>`;
}
function openFarmCropPop(idx,x,y){
 closeFarmSeedPop();closeFarmCropPop();closeFarmFarmerPop();
 if(document.getElementById('immersiveFocus')||document.body.classList.contains('immersive-focus'))return;
 if(page!=='farm'||!d||idx<0||idx>=d.garden.length||!d.garden[idx])return;
 cropPopPos={x,y};
 const pop=document.createElement('div');pop.id='farmCropPop';pop.dataset.opened=String(Date.now());pop.dataset.plot=String(idx);pop.className='farm-crop-pop';pop.setAttribute('role','dialog');pop.setAttribute('aria-label','作物生长详情与金币加速');
 pop.innerHTML=cropPopBodyHtml(idx);
 pop.dataset.ready=(d.garden[idx]&&d.garden[idx].readyAt<=Date.now()+serverOffset)?'1':'0';
 document.body.appendChild(pop);
 const el=document.querySelector(`.farm-pan-layer .farm-plot[data-plot="${idx}"]`);if(el)el.classList.add('crop-pop-open');
 const w=pop.offsetWidth,h=pop.offsetHeight,m=8;let left=x+16,top=y-12;
 if(left+w>window.innerWidth-m)left=Math.max(m,x-w-14);
 if(top+h>window.innerHeight-m)top=Math.max(m,window.innerHeight-h-m);
 pop.style.left=left+'px';pop.style.top=top+'px';
}
window.addEventListener('scroll',()=>{const cp=document.getElementById('farmCropPop');if(cp&&Date.now()-Number(cp.dataset.opened||0)>300)closeFarmCropPop()},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeFarmCropPop()});

const nowFarmer=()=>performance.now();
function farmComputeHome(vp){
 const w=+vp.dataset.w||1600,h=+vp.dataset.h||1100,parts=(vp.dataset.land||'0,0,1,1').split(',').map(Number);
 const ll=parts[0]||0,lt=parts[1]||0,lr=parts[2]||w,lb=parts[3]||h,lw=Math.max(1,lr-ll),lh=Math.max(1,lb-lt),vw=Math.max(1,vp.clientWidth),vh=Math.max(1,vp.clientHeight);
 const s=Math.max(0.5,Math.min(1,(vw-64)/lw,(vh-104)/lh)),maxTx=Math.max(0,w*s-vw),maxTy=Math.max(0,h*s-vh);
 const hx=Math.max(0,Math.min(maxTx,ll*s-(vw-lw*s)/2)),hy=Math.max(0,Math.min(maxTy,lt*s-(vh-lh*s)/2-6));
 return{s,hx,hy};
}
function farmCamResetView(){
 const vp=document.querySelector('#content .farm-viewport');if(!vp)return;
 const w=+vp.dataset.w||1600,h=+vp.dataset.h||1100,parts=(vp.dataset.land||'0,0,1,1').split(',').map(Number),ll=parts[0]||0,lt=parts[1]||0;
 const maxX=Math.max(0,w-vp.clientWidth),maxY=Math.max(0,h-vp.clientHeight);
 farmCam.ts=1;farmCam.tx=Math.max(0,Math.min(maxX,ll-236));farmCam.ty=Math.max(0,Math.min(maxY,lt-170));
 farmCam.homeS=1;farmCam.homeX=farmCam.tx;farmCam.homeY=farmCam.ty;
 farmCam.manualUntil=performance.now()+1200;
 syncFarmZoomPct();
}
function farmCamZoomBy(f){
 const vp=document.querySelector('#content .farm-viewport');if(!vp||!isFinite(f)||f<=0)return;
 const w=+vp.dataset.w||1600,h=+vp.dataset.h||1100,vw=Math.max(1,vp.clientWidth),vh=Math.max(1,vp.clientHeight);
 const ns=Math.max(0.45,Math.min(1.8,farmCam.ts*f)),k=ns/Math.max(0.01,farmCam.ts);
 farmCam.tx=Math.max(0,Math.min(Math.max(0,w*ns-vw),(farmCam.tx+vw/2)*k-vw/2));
 farmCam.ty=Math.max(0,Math.min(Math.max(0,h*ns-vh),(farmCam.ty+vh/2)*k-vh/2));
 farmCam.ts=ns;farmCam.manualUntil=performance.now()+2000;
 syncFarmZoomPct();
}
function syncFarmZoomPct(){
 const pct=Math.round(farmCam.ts*100);
 if(farmCam._pct===pct)return;farmCam._pct=pct;
 document.querySelectorAll('[data-farm-zoom-pct]').forEach(b=>{const t=pct+'%';if(b.textContent!==t)b.textContent=t});
}

function mountFarmScene(){
 const vp=document.querySelector('#content .farm-viewport');if(!vp)return;
 if(farmSceneRef&&farmSceneRef.vp===vp&&vp.isConnected)return;
 const w=+vp.dataset.w,h=+vp.dataset.h,[landLeft,landTop,landRight,landBottom]=vp.dataset.land.split(',').map(Number);
 const dec=farmDecor(landLeft,landTop,landRight,landBottom,w,h);
 const pan=vp.querySelector('.farm-pan-layer');
 const fxLayer=document.createElement('div');fxLayer.className='farm-fx-layer';pan.appendChild(fxLayer);
 for(const st0 of farmActors.values())if(st0&&st0.fxTask)st0.fxTask=null;
 const petList=[...vp.querySelectorAll('.farm-roamer')].map(el=>{const [type,outfit,head]=el.dataset.look.split('|');const pet=(page==='farm'&&d?safePets():[]).find(p=>p.id===el.dataset.value)||{id:el.dataset.value,type:+type,outfit,head,name:el.querySelector('.fr-name')?.textContent||''};return{el,img:el.querySelector('img'),pet}});
 const rightPathX=dec.rightPathX+14,bottomPathY=dec.bottomPathY+13,topPathY=dec.topPathY+13;
 const farmerPaths=[[[166,topPathY],[rightPathX,topPathY],[rightPathX,bottomPathY],[166,bottomPathY]],[[rightPathX,bottomPathY],[166,bottomPathY],[166,topPathY],[rightPathX,topPathY]]];
 const meLook0=myFarmerLook();
 if(!myFarmerSt||myFarmerSt.mapW!==w||myFarmerSt.mapH!==h){const fx=Math.max(166,Math.round((166+landLeft-44)/2));myFarmerSt={x:fx,y:Math.round((topPathY+bottomPathY)/2),flip:1,path:[],speed:60,until:performance.now()+5000,mapW:w,mapH:h,emote:'',emoteUntil:0,bubble:'',bubbleUntil:0}}
 if(!npcFarmerSt||npcFarmerSt.mapW!==w||npcFarmerSt.mapH!==h){npcFarmerSt={path:farmerPaths[1],seg:0,x:farmerPaths[1][0][0],y:farmerPaths[1][0][1],init:true,emoteUntil:0,bubble:'',bubbleUntil:0,flip:1,mapW:w,mapH:h}}
 const farmers=[...vp.querySelectorAll('[data-farmer]')].map((el,i)=>({el,isMe:el.dataset.farmer==='0',path:farmerPaths[0],seg:0,x:166,y:topPathY,init:false,lookKey:'',bubTxt:null,svgWrap:el.querySelector('.ff-svg-wrap')}));
 closeFarmFarmerPop();
 const blocks=[[landLeft,landTop,landRight,landBottom,22],[dec.pondX,dec.pondY,dec.pondX+192,dec.pondY+164,16],[dec.signX,dec.signY,dec.signX+256,dec.signY+88,16],[dec.hayX,dec.hayY,dec.hayX+76,dec.hayY+68,14],[18,22,142,162,14]];
 const inBlock=(x,y,extra=0)=>x<44||x>w-44||y<60||y>h-48||blocks.some(([x0,y0,x1,y1,m])=>x>x0-m-extra&&x<x1+m+extra&&y>y0-m-extra&&y<y1+m+extra);
 const hardBlock=(x,y,extra=0)=>x<44||x>w-44||y<60||y>h-48||blocks.slice(1).some(([x0,y0,x1,y1,m])=>x>x0-m-extra&&x<x1+m+extra&&y>y0-m-extra&&y<y1+m+extra);
 const S=40,gx0=58,gy0=62,nx=Math.floor((w-116)/S)+1,ny=Math.floor((h-118)/S)+1;
 const walk=new Uint8Array(nx*ny),nodes=[];
 for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const x=gx0+i*S,y=gy0+j*S;if(!inBlock(x,y)){walk[j*nx+i]=1;nodes.push({x,y,i:j*nx+i})}}
 const nearestNode=(x,y)=>{let best=nodes[0],bd=1e12;for(const n of nodes){const d=(n.x-x)**2+(n.y-y)**2;if(d<bd){bd=d;best=n}}return best};
 const route=(fx,fy,tx,ty)=>{
  if(!nodes.length)return[];
  const start=nearestNode(fx,fy),goal=nearestNode(tx,ty);
  if(start.i===goal.i)return[{x:tx,y:ty}];
  const prev=new Int32Array(nx*ny).fill(-1),q=new Int32Array(nx*ny);let qh=0,qt=0;q[qt++]=start.i;prev[start.i]=start.i;
  const dirs=[1,-1,nx,-nx];
  while(qh<qt){const cur=q[qh++];if(cur===goal.i)break;const cx=cur%nx;for(const d of dirs){if((d===1&&cx===nx-1)||(d===-1&&cx===0))continue;const nxt=cur+d;if(nxt<0||nxt>=nx*ny||!walk[nxt]||prev[nxt]!==-1)continue;prev[nxt]=cur;q[qt++]=nxt}}
  if(prev[goal.i]===-1)return[];
  const out=[];let c=goal.i;while(c!==start.i){out.push({x:gx0+(c%nx)*S,y:gy0+Math.floor(c/nx)*S});c=prev[c]}
  out.reverse();if(Math.hypot(fx-start.x,fy-start.y)>8)out.unshift({x:start.x,y:start.y});return out;
 };
 const randomGoal=(st)=>{for(let k=0;k<24;k++){const n=nodes[Math.random()*nodes.length|0];if(n&&Math.hypot(n.x-st.x,n.y-st.y)>130)return n}return nodes[Math.random()*nodes.length|0]};
 const roams=petList.map(({el,img,pet},idx)=>{
  let st=farmActors.get(pet.id);
  const needReset=!st||!st.ok||hardBlock(st.x,st.y,-4)||st.mapW!==w||st.mapH!==h||!nodes.length;
  if(!nodes.length){st=st||{};st.x=100;st.y=h-80;st.path=[]}
  else if(needReset){
   const near=[...nodes].filter(n=>n.x>landLeft-150&&n.x<landLeft+820&&n.y>landTop-20&&n.y<landBottom+215);
   const pool=near.length>=petList.length?near:nodes;
   let p=pool[(idx*Math.max(1,Math.floor(pool.length/Math.max(1,petList.length))))%pool.length];
   st={x:p.x,y:p.y,flip:st?.flip||1};
   st.path=[];st.mode='idle';st.until=performance.now()+400+idx*450+Math.random()*900;st.pose='idle';st.fps=2.4;st.speed=70;st.mapW=w;st.mapH=h;st.ok=true;
   farmActors.set(pet.id,st);
  }
  st.path=(st.path||[]).filter(pt=>!inBlock(pt.x,pt.y,-4));
  return{el,img,pet,st,frames:null,framesKey:''};
 });
 const maxTX=()=>Math.max(0,w*farmCam.ts-vp.clientWidth),maxTY=()=>Math.max(0,h*farmCam.ts-vp.clientHeight),clampCam=()=>{farmCam.ts=Math.max(0.45,Math.min(1.8,farmCam.ts));farmCam.tx=Math.max(0,Math.min(maxTX(),farmCam.tx));farmCam.ty=Math.max(0,Math.min(maxTY(),farmCam.ty))};
 const maxX0=Math.max(0,w-vp.clientWidth),maxY0=Math.max(0,h-vp.clientHeight);farmCam.homeS=1;farmCam.homeX=Math.max(0,Math.min(maxX0,landLeft-236));farmCam.homeY=Math.max(0,Math.min(maxY0,landTop-170));
 if(farmCam.initW!==w||farmCam.initH!==h||farmCam.initVW!==vp.clientWidth||farmCam.initVH!==vp.clientHeight){farmCam.ts=1;farmCam.tx=farmCam.homeX;farmCam.ty=farmCam.homeY;if(!farmCam.settled){farmCam.s=1;farmCam.x=farmCam.tx;farmCam.y=farmCam.ty}farmCam.initW=w;farmCam.initH=h;farmCam.initVW=vp.clientWidth;farmCam.initVH=vp.clientHeight}
 clampCam();
 syncFarmZoomPct();
 pan.style.transformOrigin='0 0';{const tf0=`translate3d(${(-farmCam.x).toFixed(1)}px,${(-farmCam.y).toFixed(1)}px,0) scale(${farmCam.s.toFixed(3)})`;pan.style.transform=tf0;pan._lastTf=tf0}
 const scene={vp,pan,w,h,roams,route,landBox:[landLeft,landTop,landRight,landBottom],fx:[],fxLayer};farmSceneRef=scene;
 let drag=null;
 const onMove=e=>{
  if(!vp.isConnected){cleanup();return}
  if(!drag||e.pointerId!==drag.id){if(e.target&&vp.contains(e.target)&&farmCam.follow&&!e.target.closest('.farm-cam-tools')&&performance.now()>farmCam.manualUntil){const r=vp.getBoundingClientRect();if(r.width>0&&r.height>0){farmCam.tx=((e.clientX-r.left)/r.width)*maxTX();farmCam.ty=((e.clientY-r.top)/r.height)*maxTY();clampCam()}}return}
  const dx=e.clientX-drag.sx,dy=e.clientY-drag.sy;
  if(Math.abs(dx)+Math.abs(dy)>8){drag.moved=true;vp.classList.add('dragging')}
  if(drag.moved){farmCam.manualUntil=performance.now()+2500;farmCam.tx=drag.bx-dx;farmCam.ty=drag.by-dy;clampCam()}
 };
 const onUp=e=>{if(drag&&e.pointerId===drag.id){if(drag.moved){farmCam.suppress=true;setTimeout(()=>{farmCam.suppress=false},80)}drag=null;vp.classList.remove('dragging')}cleanup()};
 const cleanup=()=>{window.removeEventListener('pointermove',onMove);window.removeEventListener('pointerup',onUp);window.removeEventListener('pointercancel',onUp)};
 vp.addEventListener('pointerdown',e=>{
  if(e.button!==0||e.pointerType==='touch')return;if(e.target.closest('.farm-cam-tools'))return;
  drag={sx:e.clientX,sy:e.clientY,bx:farmCam.tx,by:farmCam.ty,moved:false,id:e.pointerId};
  window.addEventListener('pointermove',onMove);window.addEventListener('pointerup',onUp);window.addEventListener('pointercancel',onUp);
 });
 vp.addEventListener('pointermove',e=>{if(drag||e.pointerType==='touch')return;if(farmCam.follow&&!e.target.closest('.farm-cam-tools,button')&&performance.now()>farmCam.manualUntil){const r=vp.getBoundingClientRect();if(r.width>0&&r.height>0){farmCam.tx=((e.clientX-r.left)/r.width)*maxTX();farmCam.ty=((e.clientY-r.top)/r.height)*maxTY();clampCam()}}});
 vp.addEventListener('pointerleave',()=>{farmCam.manualUntil=performance.now()+300});
 const onFarmWheel=e=>{if(!e.ctrlKey&&!e.metaKey)return;e.preventDefault();const dy=Math.max(-120,Math.min(120,e.deltaY||0));if(dy)farmCamZoomBy(dy<0?1.08:1/1.08)};
 vp.addEventListener('wheel',onFarmWheel,{passive:false});
 vp.addEventListener('pointerdown',e=>{if(!e.target.closest('.farm-farmer-me'))closeFarmFarmerPop()});
 vp.addEventListener('click',e=>{
  if(farmCam.suppress||page!=='farm'||!myFarmerSt||!nodes.length)return;
  if(e.target.closest('button,.farm-plot,.farm-cam-tools'))return;
  const pr=pan.getBoundingClientRect(),sc=pr.width>0&&w>0?pr.width/w:1,tx=(e.clientX-pr.left)/sc,ty=(e.clientY-pr.top)/sc;
  const goal=nearestNode(Math.max(60,Math.min(w-60,tx)),Math.max(70,Math.min(h-55,ty)));
  if(!goal)return;
  const st=myFarmerSt;st.emoteUntil=0;st.path=route(st.x,st.y,goal.x,goal.y);st.speed=132;st.until=nowFarmer()+9000;
  const dot=document.createElement('i');dot.className='ff-walk-dot';dot.style.left=goal.x+'px';dot.style.top=goal.y+'px';fxLayer.appendChild(dot);setTimeout(()=>dot.remove(),700);
 });
 vp.addEventListener('click',e=>{if(farmCam.suppress){farmCam.suppress=false;e.preventDefault();e.stopPropagation()}},true);
  let actorDrag=null;
  const stopActorDragEvents=()=>{window.removeEventListener('pointermove',onActorMove);window.removeEventListener('pointerup',onActorUp);window.removeEventListener('pointercancel',onActorUp)};
  const findActorSt=el=>{
   if(el.classList.contains('farm-farmer-me'))return myFarmerSt?{st:myFarmerSt,kind:'me'}:null;
   if(el.classList.contains('farm-farmer-npc'))return npcFarmerSt?{st:npcFarmerSt,kind:'npc'}:null;
   const r=roams.find(r=>r.el===el);return r?{st:r.st,kind:'pet'}:null;
  };
  const clampActorPos=(st,x,y)=>{
   x=Math.max(58,Math.min(w-52,x));y=Math.max(78,Math.min(h-52,y));
   const ok=(px,py)=>!hardBlock(px,py,-8);
   if(ok(x,y))return{x,y};
   if(ok(x,st.y))return{x,y:st.y};
   if(ok(st.x,y))return{x:st.x,y};
   return{x:st.x,y:st.y};
  };
  const onActorMove=e=>{
   if(!actorDrag)return;
   if(!vp.isConnected){onActorUp({type:'pointercancel'});return}
   if(e.pointerId!==undefined&&e.pointerId!==actorDrag.id)return;
   const dx=e.clientX-actorDrag.sx,dy=e.clientY-actorDrag.sy;
   if(!actorDrag.moved&&Math.hypot(dx,dy)>6){actorDrag.moved=true;actorDrag.el.classList.add('actor-dragging');vp.classList.add('actor-grabbing');closeFarmFarmerPop();closeFarmCropPop();closeFarmSeedPop();hideSeedTip()}
   if(!actorDrag.moved)return;
   farmCam.manualUntil=performance.now()+1800;
   const pr=pan.getBoundingClientRect(),sc=pr.width>0&&w>0?pr.width/w:1,st=actorDrag.st;
   const pos=clampActorPos(st,(e.clientX-pr.left)/sc-actorDrag.offX,(e.clientY-pr.top)/sc-actorDrag.offY);
   if(Math.abs(pos.x-st.x)>0.5||Math.abs(pos.y-st.y)>0.5){if(Math.abs(pos.x-st.x)>1.5)st.flip=pos.x<st.x?-1:1;st.x=pos.x;st.y=pos.y;st.dragMoveT=performance.now()}
  };
  const onActorUp=e=>{
   if(!actorDrag)return;
   if(e.type!=='pointercancel'&&e.pointerId!==undefined&&e.pointerId!==actorDrag.id)return;
   const{el,st,moved,kind}=actorDrag;
   st.dragging=false;el.classList.remove('actor-dragging');vp.classList.remove('actor-grabbing','actor-pressing');
   if(moved){
    farmCam.suppress=true;setTimeout(()=>{farmCam.suppress=false},160);
    const now=performance.now();
    if(kind==='me'){st.path=[];st.until=now+25000;st.bubble='这里风景不错！';st.bubbleUntil=now+2200}
    else if(kind==='npc'){st.custom=true;st.queue=[];st.until=now+20000}
    else{st.path=[];st.mode='idle';st.pose='idle';st.fps=2.4;st.until=now+20000+Math.random()*8000}
   }
   actorDrag=null;stopActorDragEvents();
  };
  vp.addEventListener('pointerdown',e=>{
   if(e.button!==0)return;
   const el=e.target.closest('.farm-farmer, .farm-roamer');
   if(!el||!vp.contains(el))return;
   const found=findActorSt(el);if(!found||!found.st)return;
   e.stopPropagation();
   const{st,kind}=found,pr=pan.getBoundingClientRect();
   if(st.fxTask){const tk=st.fxTask;if(tk.gainEl)tk.gainEl.remove();for(const it of(tk.items||[]))if(!it.done){it.dead=true;it.el?.remove()}st.fxTask=null}
   st.hopY=0;st.path=[];st.dragging=true;st.dragMoveT=0;if(kind==='npc')st.custom=true;vp.classList.add('actor-pressing');
   actorDrag={el,st,kind,sx:e.clientX,sy:e.clientY,offX:(e.clientX-pr.left)/(pr.width>0&&w>0?pr.width/w:1)-st.x,offY:(e.clientY-pr.top)/(pr.height>0&&h>0?pr.height/h:1)-st.y,moved:false,id:e.pointerId};
   farmCam.manualUntil=performance.now()+1800;
   window.addEventListener('pointermove',onActorMove);window.addEventListener('pointerup',onActorUp);window.addEventListener('pointercancel',onActorUp);
  },true);

 if(farmRaf)cancelAnimationFrame(farmRaf);
 let last=performance.now();
 const loop=now=>{
  if(!vp.isConnected||farmSceneRef!==scene){farmRaf=0;return}
  const dt=Math.min(.06,Math.max(.001,(now-last)/1000));last=now;
  const k=Math.min(1,dt*9);farmCam.x+=(farmCam.tx-farmCam.x)*k;farmCam.y+=(farmCam.ty-farmCam.y)*k;farmCam.s+=(farmCam.ts-farmCam.s)*k;if(Math.abs(farmCam.tx-farmCam.x)<0.2)farmCam.x=farmCam.tx;if(Math.abs(farmCam.ty-farmCam.y)<0.2)farmCam.y=farmCam.ty;if(Math.abs(farmCam.ts-farmCam.s)<0.002)farmCam.s=farmCam.ts;syncFarmZoomPct();
  const ptf=`translate3d(${(-farmCam.x).toFixed(1)}px,${(-farmCam.y).toFixed(1)}px,0) scale(${farmCam.s.toFixed(3)})`;if(ptf!==pan._lastTf){pan._lastTf=ptf;pan.style.transform=ptf}
  for(const r of roams){
   const st=r.st;
   if(!r.framesKey||r.framesKey!==`${r.pet.type}|${r.pet.outfit||''}|${r.pet.head||''}`){
    r.framesKey=`${r.pet.type}|${r.pet.outfit||''}|${r.pet.head||''}`;r.frames=farmGetFrames(r.pet);
   }
       if(st.dragging){st.pose=now-(st.dragMoveT||0)<130?'walk':'idle';st.fps=st.pose==='walk'?10:2.4;st.mode='idle'}
    else if(st.fxTask){runPetFxTask(scene,r,dt,now)}
   else if(st.path&&st.path.length){
    const t=st.path[0],dx=t.x-st.x,dy=t.y-st.y,dist=Math.hypot(dx,dy),step=st.speed*dt;
    if(dist<=step+1){st.x=t.x;st.y=t.y;st.path.shift();if(!st.path.length){st.mode='idle';st.pose=Math.random()<.22?'dance':'idle';st.fps=st.pose==='dance'?6:2.4;st.until=now+1400+Math.random()*2800}}
    else{st.x+=dx/dist*step;st.y+=dy/dist*step;if(Math.abs(dx)>1.5)st.flip=dx<0?-1:1;st.pose='walk'}
   }else if(now>=st.until&&nodes.length){
    const goal=randomGoal(st);st.path=route(st.x,st.y,goal.x,goal.y);
    const run=Math.random()<.28;st.speed=run?128:58+Math.random()*22;st.fps=run?11:7;
    if(!st.path.length)st.until=now+800;
   }
   const rtf=`translate3d(${(st.x-44).toFixed(1)}px,${(st.y-90-(st.hopY||0)).toFixed(1)}px,0)`;if(r.el._tf!==rtf){r.el._tf=rtf;r.el.style.transform=rtf}const rz=String(10+Math.round(st.y/8));if(r.el._z!==rz){r.el._z=rz;r.el.style.zIndex=rz}
   const f=Math.floor(now/1000*st.fps);
   if(r.frames&&r.frames.urls){const list=r.frames.urls[st.pose]||r.frames.urls.idle;const u=list&&list[f%list.length];if(u&&r.img.dataset.k!==r.framesKey+'|'+st.pose+'|'+(f%list.length)){r.img.src=u;r.img.dataset.k=r.framesKey+'|'+st.pose+'|'+(f%list.length)}}
   const itf=st.flip<0?'scaleX(-1)':'';if(r.img._itf!==itf){r.img._itf=itf;r.img.style.transform=itf}
  }
  for(const f of farmers){
   if(f.isMe){
    const st=myFarmerSt;if(!st)continue;
     let moving=false,hop=0;
     if(st.dragging){moving=now-(st.dragMoveT||0)<130}
     else if(st.emoteUntil>now){
     st.pose=FARMER_EMOTES[st.emote]?.pose||'idle';
     if(st.pose==='dance')hop=Math.abs(Math.sin(now/140))*7;else if(st.pose==='love')hop=Math.max(0,Math.sin(now/95))*11;
    }else if(st.path&&st.path.length){
     const t=st.path[0],dx=t.x-st.x,dy=t.y-st.y,dist=Math.hypot(dx,dy),step=st.speed*dt;
     if(dist<=step+1){st.x=t.x;st.y=t.y;st.path.shift();if(!st.path.length)st.until=now+7000+Math.random()*5000}
     else{st.x+=dx/dist*step;st.y+=dy/dist*step;if(Math.abs(dx)>1.5)st.flip=dx<0?-1:1;moving=true}
    }else if(now>=st.until&&nodes.length){
     const goal=randomGoal(st);st.path=route(st.x,st.y,goal.x,goal.y);st.speed=54+Math.random()*16;
     st.until=now+3500+Math.random()*4500;if(!st.path.length)st.until=now+1200;
    }
    const mc=f.el.dataset.mbti||myFarmMbti(),mg=f.el.dataset.mbtiG||'m',lk='mbti:'+mc+':'+mg;
    if(f.lookKey!==lk){f.svgWrap.innerHTML=mbtiFarmerSvgHtml(mc,48,68,mg);f.lookKey=lk}
    f.el.classList.toggle('face-left',st.flip<0);f.el.classList.toggle('walking',moving);
    f.el.classList.toggle('pose-wave',st.emoteUntil>now&&st.pose==='wave');
    f.el.classList.toggle('pose-dance',st.emoteUntil>now&&st.pose==='dance');
    f.el.classList.toggle('pose-love',st.emoteUntil>now&&st.pose==='love');
    const ftf=`translate3d(${(st.x-24).toFixed(1)}px,${(st.y-68-hop).toFixed(1)}px,0)`;if(f.el._tf!==ftf){f.el._tf=ftf;f.el.style.transform=ftf}const fz=String(30+Math.round(st.y/8));if(f.el._z!==fz){f.el._z=fz;f.el.style.zIndex=fz}
    const btxt=st.bubbleUntil>now?st.bubble:'';
    if(f.bubTxt!==btxt){f.bubTxt=btxt;const bub=f.el.querySelector('.ff-bubble');bub.textContent=btxt;bub.style.display=btxt?'block':'none'}
    continue;
   }
   const st=npcFarmerSt;if(!st)continue;
    let moving=false;
    if(st.dragging){moving=now-(st.dragMoveT||0)<130}
    else if(st.emoteUntil<=now){
     if(st.custom){
      if(st.queue&&st.queue.length){const t=st.queue[0],dx=t.x-st.x,dy=t.y-st.y,dist=Math.hypot(dx,dy),step=(st.speed||48)*dt;if(dist<=step+1){st.x=t.x;st.y=t.y;st.queue.shift();if(!st.queue.length)st.until=now+9000+Math.random()*8000}else{st.x+=dx/dist*step;st.y+=dy/dist*step;if(Math.abs(dx)>1)st.flip=dx<0?-1:1;moving=true}}
      else if(now>=(st.until||0)){const goal=randomGoal(st);st.queue=route(st.x,st.y,goal.x,goal.y);st.until=now+6000;if(!st.queue.length)st.until=now+2000}
     }else{
      const a=st.path[st.seg%st.path.length],b=st.path[(st.seg+1)%st.path.length];
      if(!st.init){st.x=a[0];st.y=a[1];st.init=true}
      const dx=b[0]-st.x,dy=b[1]-st.y,dist=Math.hypot(dx,dy),step=46*dt;
      if(dist<=step){st.seg=(st.seg+1)%st.path.length;st.x=b[0];st.y=b[1]}else{st.x+=dx/dist*step;st.y+=dy/dist*step}
      moving=dist>1;if(Math.abs(dx)>1)st.flip=dx<0?-1:1;
     }
    }
   f.el.classList.toggle('face-left',st.flip<0);f.el.classList.toggle('walking',moving);
   f.el.classList.toggle('pose-wave',st.emoteUntil>now);
   const ftf=`translate3d(${(st.x-24).toFixed(1)}px,${(st.y-68).toFixed(1)}px,0)`;if(f.el._tf!==ftf){f.el._tf=ftf;f.el.style.transform=ftf}const fz=String(30+Math.round(st.y/8));if(f.el._z!==fz){f.el._z=fz;f.el.style.zIndex=fz}
   const btxt=st.bubbleUntil>now?st.bubble:'';
   if(f.bubTxt!==btxt){f.bubTxt=btxt;const bub=f.el.querySelector('.ff-bubble');bub.textContent=btxt;bub.style.display=btxt?'block':'none'}
  }
  stepFarmFx(scene,dt,now);
  farmRaf=requestAnimationFrame(loop);
 };
 farmRaf=requestAnimationFrame(loop);
}
function visitKindSvg(kind){
 if(kind==='gift')return `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 20.2s-7.2-4.5-7.2-9.7c0-2.3 1.7-3.8 3.7-3.8 1.5 0 2.7.8 3.5 2 .8-1.2 2-2 3.5-2 2 0 3.7 1.5 3.7 3.8 0 5.2-7.2 9.7-7.2 9.7z" fill="#f06490"/><circle cx="8.2" cy="9.5" r="1.1" fill="#ffd6e4"/></svg>`;
 if(kind==='steal')return `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 20v-7.5" stroke="#4b9a68" stroke-width="2.2" stroke-linecap="round"/><path d="M12 13.5C7 13.5 4.5 10.6 4.5 6.5c4.2 0 7.5 2.6 7.5 7z" fill="#82ce93"/><path d="M12 15.5c0-4.2 3-7 7.5-7 0 3.8-2.8 7-7.5 7z" fill="#56b67b"/><rect x="7" y="19" width="10" height="1.8" rx=".9" fill="#e3cfa8"/></svg>`;
 return `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 3.2s-6.3 7-6.3 11a6.3 6.3 0 0 0 12.6 0c0-4-6.3-11-6.3-11z" fill="#59b6ee"/><path d="M9 14.2a3.1 3.1 0 0 0 3 3.1" stroke="#e5f6ff" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="15.5" cy="10.5" r="1" fill="#bfe6ff"/></svg>`;
}
function visitTimeLabel(t){
 const dt=new Date(t),now=new Date(),diff=now.getTime()-dt.getTime(),pad=n=>String(n).padStart(2,'0'),hm=`${pad(dt.getHours())}:${pad(dt.getMinutes())}`;
 if(diff>=0&&diff<60000)return '刚刚';
 const d0=new Date(now);d0.setHours(0,0,0,0);const dayStart=d0.getTime();
 if(dt.getTime()>=dayStart)return `今天 ${hm}`;
 if(dt.getTime()>=dayStart-86400000)return `昨天 ${hm}`;
 return `${dt.getMonth()+1}月${dt.getDate()}日 ${hm}`;
}
function visitLog(v){
 const list=(Array.isArray(v)?v:[]).slice().reverse();
 if(!list.length)return `<div class="vl-empty"><span class="vl-empty-ico"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M12 20v-8" stroke="#5aa874" stroke-width="2.2" stroke-linecap="round"/><path d="M12 13C6.5 13 4 9.5 4 5c4.5 0 8 2.8 8 8z" fill="#8fd39f"/><path d="M12 15c0-4.5 3-8 8-8 0 4.5-3 8-8 8z" fill="#6ec288"/></svg></span><div class="vl-empty-txt"><b>还没有好友来访互动</b><p>去好友家园串门送祝福或浇水，这里就会留下温暖足迹啦。</p></div><button type="button" class="soft vl-go" data-page="friends">去拜访好友</button></div>`;
 return `<div class="vl-grid">${list.map(x=>{const k=x.kind==='gift'?'gift':x.kind==='steal'?'steal':'water',tag=k==='gift'?'祝福':k==='steal'?'偷菜':'浇水',act=k==='gift'?'送来了一份温暖的祝福':k==='steal'?`偷走了你的${esc(x.crop||'作物')}`:'帮忙给田地浇了水，谢谢照顾';return `<div class="vl-item vk-${k}"><div class="vl-ico">${visitKindSvg(k)}</div><div class="vl-body"><div class="vl-line1"><b>${esc(x.name||'好友')}</b><span class="vl-tag">${tag}</span></div><div class="vl-act">${act}</div></div><div class="vl-time" title="${esc(new Date(x.time).toLocaleString('zh-CN'))}">${visitTimeLabel(x.time)}</div></div>`}).join('')}</div>`;
}
function visitLogPanelHtml(v,friendPage=false){
 const list=Array.isArray(v)?v:[],n=list.length,cGift=list.filter(x=>x.kind==='gift').length,cWater=list.filter(x=>x.kind==='water').length,cSteal=list.filter(x=>x.kind==='steal').length;
 const chips=[cGift?`<span class="vl-chip vc-gift">祝福 ${cGift}</span>`:'',cWater?`<span class="vl-chip vc-water">浇水 ${cWater}</span>`:'',cSteal?`<span class="vl-chip vc-steal">偷菜 ${cSteal}</span>`:''].join('');
 return `<section class="panel visit-log vl-panel"><div class="vl-head"><div class="vl-title"><span class="vl-title-ico"><svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true"><path d="M4 10.5L12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1z" fill="#f2c15c"/><path d="M12 4L4 10.5h16z" fill="#f08a8a"/><rect x="10.4" y="15" width="3.2" height="6" fill="#fff6df"/></svg></span><div><h3>来访记录</h3><p>${friendPage?'最近来 TA 家园串门的伙伴':'好友来家园串门的温暖足迹'}</p></div></div>${n?`<div class="vl-summary"><div class="vl-chips">${chips}</div><span class="vl-total">共 <b>${n}</b> 条足迹</span></div>`:''}</div>${visitLog(list)}</section>`;
}
function rank(){return `<div class="rank-page"><div class="section-title section-title-group"><div class="rk-head-l"><span class="rk-head-emblem">${uiPix('trophy')}</span><div><div class="eyebrow">HALL OF FOCUS</div><h2>学习风云榜</h2></div></div><div class="rk-head-side"><p>专注每满 1 分钟积 1 分，每完整完成一份规划额外 +50 分。</p>${dailyPageBgSyncPillHtml()}</div></div><div id="weeklySummaryBox"></div><div class="panel rank-panel"><div class="rank-panel-head"><div class="rk-title"><span class="rk-title-badge">榜</span><div><h3>小镇积分榜</h3><small>专注积累的每一分，都会在这里被看见</small></div></div><div class="tabs rk-tabs"><button data-action="rankPeriod" data-value="all" class="${rankPeriod==='all'?'selected':''}"><span class="rkt-ico">${uiPix('trophy')}</span>累计榜</button><button data-action="rankPeriod" data-value="week" class="${rankPeriod==='week'?'selected':''}"><span class="rkt-ico">${uiPix('clock')}</span>近 7 天</button></div></div><div id="socialBody"><p class="rk-placeholder">正在读取榜单…</p></div></div></div>`}
function friends(){return `<div class="friends-page"><div class="section-title section-title-group"><div><div class="eyebrow">REALM OF FRIENDS</div><h2>好友家园</h2></div><p>与好友结契，拜访萌宠家园，互赠祝福。</p></div><div class="panel wx-panel fr-panel"><div class="fr-panel-hero"><div class="fr-hero-left"><span class="fr-hero-badge">伙伴广场</span><div><h3>发现正在努力的伙伴</h3><p>查看公开伙伴与好友的实时学习状态、星座与 MBTI，串门拜访或送上鼓励</p></div></div><div class="actions"><button type="button" class="fr-btn-mint" data-action="refreshWx">刷新状态</button></div></div><div class="my-fpid-bar fr-fpid-bar"><div class="fr-fpid-main"><span class="fpid-label">我的专属 ID</span><b id="myFpidText">${esc(userFpid)}</b><button type="button" class="fr-copy-btn" data-action="copyFpid">复制</button></div><span class="fr-fpid-note">名字唯一，支持 8 位专属 ID 精准找人 · 展示本服务器真实伙伴的在线与专注状态</span></div><form id="wxSearch" class="task-form fr-search-form"><span class="fr-search-ico">${FR_SEARCH_SVG}</span><input id="wxQueryInput" placeholder="搜索昵称或 8 位专属 ID" value="${esc(wxQuery)}"><button class="fr-btn-search" type="submit">搜索伙伴</button>${wxQuery?'<button type="button" class="fr-btn-reset" data-action="clearWxQuery">清空</button>':''}</form><div id="wxSocialBody"><p class="rk-placeholder">正在读取伙伴动态…</p></div></div><div class="panel fr-panel fr-friend-panel"><div class="fr-friend-head"><div><div class="eyebrow">FRIENDS LIST &amp; SEARCH</div><h3>好友名录与添加</h3></div><span class="fr-hint-chip">互赠祝福 · 串门照料</span></div><form id="friendSearch" class="task-form fr-search-form"><span class="fr-search-ico">${FR_SEARCH_SVG}</span><input id="friendQuery" placeholder="输入好友昵称，搜索添加新朋友" value="${esc(friendQuery)}"><button class="fr-btn-search" type="submit">搜索</button><button type="button" class="fr-btn-reset" data-action="friendReset">我的好友</button></form><div id="socialBody"><p class="rk-placeholder">正在读取…</p></div></div></div>`}
function visit(){return `<div class="visit-top-bar"><button type="button" class="outline vtb-back" data-page="friends">← 返回好友</button><span class="vtb-hint">好友家园实时预览 · 展示公开资料与农场实况</span></div><div id="socialBody"><div class="panel visit-loading">正在读取好友家园…</div></div>`}
async function social(){const p=page,el=$('socialBody');if(!el)return;try{
 if(p==='rank'){
  const x=await api('rank?period='+rankPeriod);if(page!==p||!el.isConnected)return;
  const my=x.me||{score:0,bonus:0,seconds:0},myIdx=x.rows.findIndex(r=>r.id===user),myPt=(d.pets[0]&&d.pets[0].type)||0,maxScore=x.rows.length?Math.max(1,x.rows[0].score):1;
  const hero=`<div class="rank-my-score rk-hero"><div class="rk-hero-left">${socialAvatarHtml({avatar:d.avatar,petType:myPt})}<div><small>我的当前积分（${rankPeriod==='week'?'近7天':'累计'}） · ${myIdx>=0?'当前第 '+(myIdx+1)+' 名':'暂未上榜'}</small><strong>${my.score}<em> 分</em></strong></div></div><div class="rk-hero-stats"><div><b>${duration(my.seconds)}</b><small>专注时长</small></div><div><b>${my.plansDone||0} 次</b><small>规划完成</small></div><div><b>+${my.bonus}</b><small>规划加分</small></div></div></div>`;
  const medal=i=>i===0?uiPix('crown'):'';
  const pod=x.rows.slice(0,3).map((r,i)=>`<div class="pod-card pod-${i+1} ${r.id===user?'me':''}"><div class="pod-crown">${i===0?medal(0):`<span class="pod-rank-num r${i+1}">TOP ${i+1}</span>`}</div><div class="pod-ava">${socialAvatarHtml(r)}</div><b class="pod-name">${esc(r.name)}${adminBadgeHtml(r.id)}${r.id===user?'<em class="me-tag">我</em>':''}</b>${socialTagsHtml(r,'t46-pod-tags')}<div class="pod-score"><strong>${r.score}</strong><small>积分</small></div><div class="pod-meta">学习 ${r.count} 次 · 规划加分 +${r.bonus||0}</div><div class="pod-pedestal">${i+1}</div></div>`).join('');
  const rest=x.rows.slice(3).map((r,idx)=>{const i=idx+3,pct=Math.max(3,Math.round(r.score/maxScore*100));return `<div class="rk-row ${r.id===user?'me':''}"><span class="rk-no">${String(i+1).padStart(2,'0')}</span>${socialAvatarHtml(r)}<div class="rk-info"><b>${esc(r.name)}${adminBadgeHtml(r.id)}${r.id===user?'<em class="me-tag">我</em>':''}</b><small>${r.count} 次学习 · 规划加分 <b>+${r.bonus||0}</b></small>${socialTagsHtml(r,'t46-left')}</div><div class="rk-bar"><i style="width:${pct}%"></i></div><div class="rk-score"><div><strong>${r.score}</strong><span>分</span></div><small>${duration(r.seconds)}</small></div></div>`}).join('');
  el.innerHTML=hero+(pod?`<div class="rank-podium">${pod}</div>`:'')+(rest?`<div class="rk-list-head"><span>全部上榜伙伴</span><small>积分条按榜首比例显示</small></div><div class="rk-list">${rest}</div>`:'')+(!x.rows.length?'<p class="empty">暂时没有排行数据</p>':'');loadWeeklySummaryCard();
 }else if(p==='friends'){
  const x=await api('friends?q='+encodeURIComponent(friendQuery));if(page!==p||!el.isConnected)return;
  const relTxt=r=>r.relation==='friend'?'已是好友':r.relation==='received'?'收到好友申请':r.relation==='sent'?'等待对方确认':'可申请添加';
  el.innerHTML=(x.rows.length?`<div class="fr-list-meta"><span>显示 <b>${x.rows.length}</b> 位伙伴</span></div><div class="fr-friend-grid">`+x.rows.map(r=>`<div class="fr-friend-card rel-${esc(r.relation)}"><div class="fr-card-main"><div class="fr-ava-wrap">${socialAvatarHtml(r)}</div><div class="fr-info"><b class="fr-name">${esc(r.name)}${adminBadgeHtml(r.id)}</b><div class="fr-id-row"><span class="id-chip">ID ${esc(r.fpid||'')}</span></div>${socialTagsHtml(r,'t46-left')}</div></div><div class="fr-friend-rel"><span class="fr-rel-badge ${esc(r.relation)}">${relTxt(r)}</span><small>累计专注 ${Math.floor((r.seconds||0)/60)} 分钟 · ${r.pets||0} 只萌宠</small></div>${wxActionHtml(r)}</div>`).join('')+`</div>`:`<div class="fr-empty"><img src="${FocusPet3D.portrait(1)}" alt=""><b>${friendQuery?'没有找到这位昵称的伙伴':'好友列表还是空的'}</b><p>${friendQuery?'换个昵称关键词试试，也可以在上方伙伴广场按专属 ID 查找。':'在搜索框输入对方昵称发送好友申请，通过后就能互相拜访家园。'}</p></div>`);
 }else if(p==='visit'){
  const vid=visitId,ep=accountEpoch;let x=await api('home?id='+encodeURIComponent(vid));if(ep!==accountEpoch||page!==p||visitId!==vid||!el.isConnected)return;await renderVisitHome(el,x)}
 }catch(e){if(el.isConnected)el.textContent=e.message}}
const J_MOODS=['充实','平静','开心','加油','疲惫','治愈'],J_TOPICS=['期末复习','考研打卡','英语单词','编程学习','阅读时光','早起学习','自律日常','治愈瞬间'],J_PROMPTS=['今天最有成就感的一件事是……','今天终于学明白了一个之前卡住的知识点：','虽然有点累，但让我感到开心的是……','今天专注下来，我发现自己的节奏是……','明天打算优先完成……'];
function fmtJTime(ts){const diff=Date.now()+serverOffset-ts;if(diff<60000)return'刚刚';if(diff<3600000)return Math.max(1,Math.floor(diff/60000))+' 分钟前';const dt=new Date(ts),dkey=isoDayKey(dt),hm=String(dt.getHours()).padStart(2,'0')+':'+String(dt.getMinutes()).padStart(2,'0');return (dkey===isoDayKey()?'今天':dkey===isoDayKey(Date.now()-86400000)?'昨天':`${dt.getMonth()+1}月${dt.getDate()}日`)+' '+hm}
function fmtDayLabel(ds){const dt=new Date(ds+'T12:00:00');return `${dt.getMonth()+1}月${dt.getDate()}日 · 周${'日一二三四五六'[dt.getDay()]}`}
function jFocusText(sec){return sec<60?`${sec} 秒`:`${Math.floor(sec/60)} 分钟`}
function jCanEdit(ds){return (Date.parse(isoDayKey())-Date.parse(ds))/86400000<=7}
function isCustomAv(av){return typeof av==='string'&&av.startsWith('data:image/')}
function avatarImgSrc(av,fallbackPt=0){
 if(typeof av==='string'&&av.startsWith('pet:')){const n=Number(av.slice(4));return FocusPet3D.portrait(Number.isInteger(n)&&n>=0?n:0)}
 if(isCustomAv(av))return av;
 return FocusPet3D.portrait(fallbackPt||0);
}
function findJPost(pid){return journalPosts.find(x=>x.id===pid)||(profileData?.rows||[]).find(x=>x.id===pid)}
function journalComposerInner(){
 const today=isoDayKey(),day=journalEditDay||today,updating=journalTodayDone&&day===today&&journalDraft===(journalMeta?.myToday?.content||'');
 return `<div class="j-comp-head"><div><span class="eyebrow">MY DAILY NOTE</span><h3>${day===today?'写下今天的学习心得':'补写这一天的心得'}</h3></div><div class="j-comp-tools"><span class="j-date-chip">${fmtDayLabel(day)}</span><button type="button" class="link" data-action="journalPrompt">灵感一句</button></div></div>
 ${journalEditDay&&journalEditDay!==today?`<div class="j-editing-note">正在补记 ${journalEditDay} <button type="button" class="link" data-action="journalBackToday">回到今天</button></div>`:''}
 <div class="j-mood-row"><span class="j-row-label">今天的心情</span><div class="j-moods">${J_MOODS.map(m=>`<button type="button" class="j-mood ${journalMood===m?'selected':''}" data-mood="${m}" data-action="journalMood" data-value="${m}"><i></i>${m}</button>`).join('')}</div></div>
 <textarea id="journalText" class="j-editor" maxlength="500" rows="4" placeholder="今天学了什么？有什么收获、卡点或小情绪，都可以写在这里…">${esc(journalDraft)}</textarea>
 <div class="j-comp-meta"><span>发布后与同伴互相鼓励，友善交流</span><span class="j-count"><b id="jCount">${journalDraft.length}</b>/500</span></div>
 <div class="j-topic-row"><span class="j-row-label">加个话题（最多 3 个）</span><div class="j-topics">${J_TOPICS.map(t=>`<button type="button" class="j-tagpick ${journalTags.includes(t)?'selected':''}" data-action="journalTagPick" data-value="${t}">#${t}</button>`).join('')}</div></div>
 <div class="j-comp-foot"><small class="muted">同一天再次发布会更新当天这篇心得，已有点赞和评论会保留</small><button type="button" class="primary" data-action="journalPublish">${updating?'更新今日心得':'发布到广场'}</button></div>`;
}
function journalCardHtml(p){
 const pt=[0,1,2,3,4,5,6,12].includes(p.petType)?p.petType:0,mood=p.mood||'平静';
 return `<article class="panel j-card" id="jcard-${p.id}">
 <div class="j-card-top" data-mood="${esc(mood)}"><div class="j-author"><button type="button" class="j-ava j-ava-btn" data-action="openProfile" data-value="${esc(p.uid)}" title="进入 ${esc(p.name)} 的个人主页"><img class="${isCustomAv(p.avatar)?'custom':''}" src="${avatarImgSrc(p.avatar,pt)}" alt=""></button><div class="j-aname"><div class="j-name-line"><button type="button" class="j-name-btn" data-action="openProfile" data-value="${esc(p.uid)}" title="进入 ${esc(p.name)} 的个人主页">${esc(p.name)}</button>${p.mine?'<em class="j-me">我</em>':''}</div><small>${fmtJTime(p.created)}${p.day?` · 记录 ${p.day.slice(5).replace('-','/')}`:''}</small></div></div><span class="j-mood-pill" data-mood="${esc(mood)}">${esc(mood)}</span></div>
 <div class="j-card-body"><div class="j-text">${esc(p.content)}</div>${p.tags&&p.tags.length?`<div class="j-card-tags">${p.tags.map(t=>`<button type="button" data-action="journalTagFilter" data-value="${esc(t)}" class="${journalTag===t?'on':''}">#${esc(t)}</button>`).join('')}</div>`:''}${p.focusSec>0?`<div class="j-focus-stat"><img class="px" src="${FocusPet3D.icon('clock')}" alt=""><span>这一天专注了 <b>${jFocusText(p.focusSec)}</b></span></div>`:''}</div>
 <div class="j-card-foot"><div class="j-react"><button type="button" class="j-like ${p.liked?'liked':''}" data-action="journalLike" data-value="${p.id}" aria-pressed="${p.liked}"><span class="j-heart">${p.liked?'♥':'♡'}</span><b>${p.likeCount}</b><span class="j-like-word">${p.liked?'已赞':'点赞'}</span></button><button type="button" class="j-cbtn" data-action="journalFocusInput" data-value="${p.id}" aria-label="写评论">评论 <b>${p.commentCount}</b></button></div>${p.mine?`<div class="j-own">${jCanEdit(p.day)?`<button type="button" class="link" data-action="journalEdit" data-value="${p.id}">编辑</button>`:''}<button type="button" class="link j-del" data-action="journalDelete" data-value="${p.id}">删除</button></div>`:''}</div>
 <div class="j-comments" id="jc-${p.id}">${journalCommentsInner(p)}</div></article>`;
}
function journalCommentsInner(p){
 const list=(p.comments||[]).map(c=>`<div class="j-comment"><button type="button" class="j-cava" data-action="openProfile" data-value="${esc(c.uid)}" title="查看 ${esc(c.name)} 的个人主页"><img class="${isCustomAv(c.avatar)?'custom':''}" src="${avatarImgSrc(c.avatar,0)}" alt=""></button><div class="j-cmain"><div class="j-chead"><button type="button" class="j-cname" data-action="openProfile" data-value="${esc(c.uid)}" title="进入 ${esc(c.name)} 的个人主页">${esc(c.name)}</button><small>${fmtJTime(c.at)}</small>${(p.mine||c.uid===user)?`<button type="button" class="j-cdel" data-action="journalDelComment" data-value="${p.id}|${c.id}" title="删除这条评论" aria-label="删除这条评论">×</button>`:''}</div><div class="j-ctext">${esc(c.text)}</div></div></div>`).join('');
 return `${list?`<div class="j-clist">${list}</div>`:''}<div class="j-cinput"><input type="text" id="jin-${p.id}" data-jcomment="${p.id}" maxlength="200" placeholder="写下一句鼓励或共鸣…" aria-label="发表评论"><button type="button" class="soft j-send" data-action="journalCommentSend" data-value="${p.id}">发送</button></div>`;
}
function journalSideHtml(m){
 const [y,mo]=m.today.split('-').map(Number),start=(new Date(y,mo-1,1).getDay()+6)%7,days=new Date(y,mo,0).getDate(),dset=new Set(m.myDays||[]);
 let cells=['一','二','三','四','五','六','日'].map(w=>`<span class="j-cal-w">${w}</span>`).join('');for(let i=0;i<start;i++)cells+='<span></span>';
 for(let n=1;n<=days;n++){const ds=`${y}-${String(mo).padStart(2,'0')}-${String(n).padStart(2,'0')}`,has=dset.has(ds);cells+=has?`<button type="button" class="j-cal-d has${ds===m.today?' today':''}${journalDayFilter===ds?' picked':''}" data-action="journalDayFilter" data-value="${ds}" title="查看 ${ds} 的记录">${n}<i></i></button>`:`<span class="j-cal-d${ds===m.today?' today':''}">${n}</span>`}
 const tags=(m.tagCounts&&m.tagCounts.length?m.tagCounts.map(t=>`<button type="button" class="j-side-tag ${journalTag===t.tag?'on':''}" data-action="journalTagFilter" data-value="${esc(t.tag)}">#${esc(t.tag)}<small>${t.count}</small></button>`).join(''):J_TOPICS.slice(0,6).map(t=>`<button type="button" class="j-side-tag" data-action="journalTagFilter" data-value="${t}">#${t}</button>`).join(''));
 return `<section class="panel j-side-card"><div class="panel-head"><h3>我的心得日历</h3><span class="tag">${mo} 月</span></div><div class="j-cal">${cells}</div><div class="j-cal-legend"><span><i></i>当天有心得</span><small>累计 ${m.myTotal} 天 · 连续 ${m.myStreak} 天</small></div><p class="j-cal-tip">点击带绿点的日期，只看那一天发布的心得。</p></section><section class="panel j-side-card"><div class="panel-head"><h3>大家都在聊</h3></div><div class="j-side-tags">${tags}</div></section><section class="panel j-side-card j-warm"><b>今天也很棒，继续保持</b><p>写心得不必长篇大论，三五句复盘也很珍贵。看到别人的心得时，留一句鼓励，也许正好给了对方坚持下去的力量。</p></section>`;
}
function journal(){
 return `<section class="journal-hero"><div class="jh-main"><span class="eyebrow jh-eyebrow">DAILY NOTES · 每日心得手账</span><h2>把今天的努力写下来</h2><p>学习结束后来这里留一小段话吧。记录复盘、收获和心情，也给正在一起努力的同伴点一个赞。</p><div class="jh-date"><span class="j-dot"></span>${fmtDayLabel(isoDayKey())}<small>每天一小段，写给坚持的自己</small></div></div><div class="jh-stats" id="jHeroStats"><div class="js-today"><b>—</b><small>今日心得篇数</small></div><div class="js-total"><b>—</b><small>广场累计篇数</small></div><div class="js-streak"><b>—</b><small>我的连续天数</small></div></div><span class="jh-paw" aria-hidden="true"><svg viewBox="0 0 64 64" width="96" height="96"><path d="M10 16h20c4 0 6 2 6 4v28c0-2-2-4-6-4H10z" fill="#f3b75b"/><path d="M54 16H34c-4 0-6 2-6 4v28c0-2 2-4 6-4h20z" fill="#f7ca77"/><rect x="28" y="18" width="8" height="30" fill="#e29b3d"/><rect x="14" y="23" width="14" height="3" rx="1" fill="#fff3d4"/><rect x="14" y="30" width="14" height="3" rx="1" fill="#fff3d4"/><rect x="36" y="23" width="14" height="3" rx="1" fill="#fff3d4"/></svg></span></section>
  <div class="journal-layout"><div class="journal-maincol"><section class="panel j-composer" id="jComposerBox">${journalComposerInner()}</section><div class="j-feedbar"><div class="tabs"><button data-action="journalFilter" data-value="all" class="${journalFilter==='all'?'selected':''}">心得广场</button><button data-action="journalFilter" data-value="mine" class="${journalFilter==='mine'?'selected':''}">只看我的</button></div><div class="j-filter-chips">${journalTag?`<button type="button" class="j-active-filter" data-action="journalTagFilter" data-value="">#${esc(journalTag)} ×</button>`:''}${journalDayFilter?`<button type="button" class="j-active-filter" data-action="journalDayFilter" data-value="">${journalDayFilter} ×</button>`:''}<button type="button" class="outline j-refresh" data-action="journalRefresh">刷新</button></div></div><div class="j-grid" id="journalFeed"><p class="muted j-loading">正在翻开大家的手账…</p></div><div class="j-more-wrap" id="jMoreWrap" hidden><button type="button" class="outline" data-action="journalMore">加载更多心得</button></div></div><aside class="journal-side" id="journalSide"><section class="panel j-side-card"><h3>我的心得日历</h3><p class="muted">正在读取…</p></section></aside></div>`;
}
async function loadJournal(more=false){
 const seq=++journalReqSeq;if(page!=='journal')return;
 try{
  const m=await api(`journal?filter=${journalFilter}&offset=${more?journalOffset:0}&tag=${encodeURIComponent(journalTag)}&day=${encodeURIComponent(journalDayFilter)}`);
  if(seq!==journalReqSeq||page!=='journal'||!$('journalFeed'))return;
  journalMeta=m;if(m.myToday)journalTodayDone=true;
  if(!journalHydrated&&!journalDirty){journalDraft=m.myToday?m.myToday.content:'';journalMood=m.myToday?.mood||'充实';journalTags=m.myToday?[...m.myToday.tags]:[];journalHydrated=true;if($('jComposerBox'))$('jComposerBox').innerHTML=journalComposerInner()}
  if(more){journalPosts=[...journalPosts,...m.rows];$('journalFeed').insertAdjacentHTML('beforeend',m.rows.map(journalCardHtml).join(''))}
  else{journalPosts=m.rows;$('journalFeed').innerHTML=m.rows.map(journalCardHtml).join('')||`<div class="j-empty"><b>${journalDayFilter?'这一天没有找到心得':journalFilter==='mine'?'你还没有写过心得':'心得广场还很安静'}</b><p>${journalDayFilter?'换个日期看看，或者当天补写一段。':'写下今天学习后的一小段心得，成为第一个分享的人吧。'}</p><button type="button" class="primary" data-action="journalBackComposer">${journalDayFilter?'看看其他心得':'写今天的心得'}</button></div>`}
  journalOffset=m.nextOffset;if($('jMoreWrap'))$('jMoreWrap').hidden=!m.hasMore;
  if($('jHeroStats'))$('jHeroStats').innerHTML=`<div class="js-today"><b>${m.todayCount}</b><small>今日心得篇数</small></div><div class="js-total"><b>${m.totalCount}</b><small>广场累计篇数</small></div><div class="js-streak"><b>${m.myStreak}</b><small>我的连续天数</small></div>`;
  if($('journalSide'))$('journalSide').innerHTML=journalSideHtml(m);
 }catch(e){if($('journalFeed')&&seq===journalReqSeq)$('journalFeed').innerHTML=`<div class="empty">${esc(e.message)}</div>`}
}
async function sendJournalComment(pid){
 const inp=$('jin-'+pid);if(!inp)return;const txt=inp.value.trim();if(!txt){toast('先写点评论内容');inp.focus();return}
 const r=await api('journal',{op:'comment',id:pid,text:txt}),p=findJPost(pid);
 if(p){p.comments=r.comments;p.commentCount=r.commentCount}
 const box=$('jc-'+pid);if(box)box.innerHTML=journalCommentsInner(p||{id:pid,name:'',mine:profileData?.isMe||false,comments:r.comments});
 const cb=document.querySelector(`.j-cbtn[data-value="${pid}"] b`);if(cb)cb.textContent=r.commentCount;
 if(profileData&&page==='profile'){profileData.stats.commentTotal+=1;if($('hpStatComments'))$('hpStatComments').textContent=profileData.stats.commentTotal}
 $('jin-'+pid)?.focus();
}
function openProfilePage(uid){
 if(!uid)return;if(page!=='profile')profileBack=page;
 profileUid=uid;profileData=null;page='profile';window.scrollTo(0,0);render();
}
function profilePage(){return `<div id="profileRoot"><p class="muted j-loading">正在打开个人主页…</p></div>`}
async function loadProfilePage(){
 const seq=++profileReqSeq,uid=profileUid||user;if(!$('profileRoot'))return;
 try{
  const m=await api('profile?id='+encodeURIComponent(uid));
  if(seq!==profileReqSeq||page!=='profile'||!$('profileRoot'))return;
  profileData=m;profileUid=m.profile.id;$('profileRoot').innerHTML=profileHomeHtml(m);ensureProfileInfoLoaded(m,seq);
 }catch(e){if($('profileRoot')&&seq===profileReqSeq)$('profileRoot').innerHTML=`<section class="panel hp-empty"><b>${esc(e.message)}</b><p><button type="button" class="outline" data-action="profileBack">← 返回上一页</button></p></section>`}
}
function profileHomeHtml(m){
 const p=m.profile,st=m.stats,isMe=m.isMe,avKey=isCustomAv(p.avatar)?'custom':p.avatar;
 const joined=new Date(p.joined),jText=`${joined.getFullYear()} 年 ${joined.getMonth()+1} 月加入`;
 const avInner=`<img class="${isCustomAv(p.avatar)?'custom':''}" src="${avatarImgSrc(p.avatar,p.petType)}" alt="${esc(p.name)} 的头像">`;
 const avHtml=isMe?`<button type="button" class="hp-ava-box hp-ava-btn" data-action="avatarUploadBtn" title="点击上传新头像">${avInner}<span class="hp-ava-badge">更换头像</span></button>`:`<div class="hp-ava-box">${avInner}</div>`;
 let friendBtns='';
 if(!isMe){
  if(p.friendRel==='friend')friendBtns=`<button type="button" class="primary" data-action="visit" data-value="${esc(p.id)}">拜访 TA 的家园 →</button>`;
  else if(p.friendRel==='none')friendBtns=`<button type="button" class="soft" data-action="friendAdd" data-value="${esc(p.id)}">+ 加为好友</button>`;
  else friendBtns=`<span class="tag">${p.friendRel==='sent'?'好友申请已发送':'收到 TA 的好友申请'}</span>`;
 }
 const statTiles=st.publicStudy?`<div class="hp-stat hl-gold"><b>${duration(st.seconds)}</b><small>累计专注</small></div><div class="hp-stat"><b>${st.count}</b><small>专注次数</small></div>`:`<div class="hp-stat hl-gold"><b>${st.totalDays} 天</b><small>记录天数</small></div>`;
 const petsHtml=m.pets.length?m.pets.map(pt=>`<div class="hp-pet"><div class="hp-pet-stage">${art(pt.type,pt.seconds,false,pt)}</div><div class="hp-pet-meta"><b>${esc(isMe?pt.name:(species[pt.type]?.name||'伙伴'))}</b><small>${isMe?`${esc(species[pt.type]?.name||'伙伴')} · `:''}Lv.${level(pt)}</small></div></div>`).join(''):`<p class="muted tiny">${isMe?'还没有领养伙伴，去学习领养第一只吧。':st.publicStudy?'TA 还没有领养萌宠伙伴。':'TA 设置了隐私保护，伙伴信息不公开。'}</p>`;
 const editCard=isMe?`<section class="panel hp-side-card hp-edit-card"><div class="panel-head"><h3>头像与个人资料</h3><span class="tag">仅本人可见此设置</span></div><p class="muted tiny hp-edit-tip">上传 JPG / PNG / WebP 图片，会自动裁成正方形小头像；更换后社区帖子、历史评论和右上角头像同步更新。</p><button type="button" class="primary full" data-action="avatarUploadBtn">上传本地图片做头像 ↥</button><small class="hp-sub-label">或者选一只像素伙伴当头像</small><div class="hp-pet-ava-grid">${[0,1,2,3,4,5,6,12].map(t=>`<button type="button" class="hp-pet-ava ${avKey==='pet:'+t?'on':''}" data-action="avatarPreset" data-value="${t}" title="${esc(species[t].name)}"><span class="hp-pet-thumb"><img src="${FocusPet3D.portrait(t)}" alt=""></span><span class="hp-pet-label">${esc(species[t].name)}</span></button>`).join('')}</div><button type="button" class="link hp-reset-ava" data-action="avatarDefault">恢复默认（跟随当前伙伴）</button><div class="hp-profile-info-entry"><b>性别 · 星座 · MBTI · 个性标签</b><small>保存后自动生成为主页专属徽章，向访客展示。</small><button type="button" class="primary full hp-edit-info-btn" data-action="profileEditOpen">编辑个人资料与标签</button></div><label class="hp-bio-label" for="bioInput">个性签名</label><textarea id="bioInput" class="hp-bio-input" maxlength="60" rows="2" placeholder="写一句签名介绍自己，最多 60 字…">${esc(p.bio||'')}</textarea><button type="button" class="soft full" data-action="bioSave">保存个性签名</button></section>`:'';
 const heroActions=isMe?'<button type="button" class="primary hp-edit-profile-btn" data-action="profileEditOpen">编辑资料</button>':friendBtns;
 const infoInit=isMe?(d?.profileInfo||m.profileInfo||null):(m.profileInfo||profileInfoCache[p.id]?.profileInfo||null);
 return `<div class="hp-topbar"><button type="button" class="outline" data-action="profileBack">← 返回</button><div class="hp-crumb"><span class="eyebrow">PERSONAL SPACE</span><b>${esc(p.name)} 的个人主页</b></div>${isMe?'<button type="button" class="soft" data-page="journal">去写今日心得 →</button>':''}</div>
 <section class="panel hp-hero"><div class="hp-hero-deco">HP</div>${avHtml}<div class="hp-info"><div class="hp-name-row"><h2>${esc(p.name)}</h2>${isMe?'<em class="j-me">我</em>':''}<span class="hp-online ${p.online?'on':''}">${p.online?'● 在线':'○ 离线'}</span></div><div id="hpTagBadges" class="hp-tag-badges-wrap">${profileTagAreaHtml(infoInit,isMe)}</div><p class="hp-bio">${p.bio?esc(p.bio):(isMe?'尚未填写个性签名，可点击「编辑资料」补充个人介绍。':'这位同学暂未填写个性签名。')}</p><div class="hp-meta"><span class="hp-chip">专属 ID：<b>${esc(p.fpid)}</b></span><button type="button" class="link hp-copy-id" data-action="copyProfileFpid" data-value="${esc(p.fpid)}">复制 ID</button><span class="hp-chip plain">${jText}</span></div></div>${heroActions?`<div class="hp-hero-actions">${heroActions}</div>`:''}</section>
 <section class="hp-stats">${statTiles}<div class="hp-stat hl-mint"><b>${st.postCount}</b><small>心得篇数</small></div><div class="hp-stat"><b id="hpStatLikes">${st.likeTotal}</b><small>收获点赞</small></div><div class="hp-stat"><b id="hpStatComments">${st.commentTotal}</b><small>收到评论</small></div><div class="hp-stat"><b>${st.streak} 天</b><small>连续记录</small></div></section>
 <div class="hp-layout"><div class="hp-maincol"><div class="hp-section-head"><div><span class="eyebrow">DAILY NOTES</span><h3>${isMe?'我的心得手账':'TA 的学习手账'}</h3></div><span class="tag">共 ${m.postsTotal} 篇</span></div><div class="hp-posts">${m.rows.length?m.rows.map(journalCardHtml).join(''):`<div class="panel hp-empty"><b>这里还没有写下心得</b><p>${isMe?'去「每日心得」写下今天的第一段学习心得吧。':'TA 还没有发布过每日学习心得。'}</p>${isMe?'<button type="button" class="primary" data-page="journal">去写今天的记录 →</button>':''}</div>`}</div></div>
 <aside class="hp-sidecol">${editCard}<section class="panel hp-side-card"><div class="panel-head"><h3>${isMe?'我的萌宠伙伴':'TA 的萌宠伙伴'}</h3><span class="tag">${st.publicStudy?m.petsTotal+' 只':'未公开'}</span></div><div class="hp-pets">${petsHtml}</div>${m.petsTotal>m.pets.length?`<p class="muted tiny" style="margin:8px 0 0">仅展示前 6 只伙伴${isMe?`，<button type="button" class="link" data-page="room">去家园看全部 →</button>`:''}</p>`:''}</section><section class="panel hp-side-card hp-tip-card"><b>${isMe?'个人主页小贴士':'来都来了，互相鼓励一下吧'}</b><p>${isMe?'在社区里点任何人的名字或头像，都能来到 TA 的个人主页；你的主页也会展示签名、学习足迹和写过的所有心得。':'在 TA 的心得下面点一个赞、留一句温暖的评论，一起坚持学习会更有动力。'}</p></section></aside></div>`;
}
async function handleAvatarFile(file){
 if(!/^image\/(png|jpeg|webp)$/.test(file.type)){toast('请上传 JPG、PNG 或 WebP 格式的图片');return}
 if(file.size>10*1024*1024){toast('图片太大了，请选择 10MB 以内的图片');return}
 run(async()=>{
  const url=await new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result);r.onerror=()=>rej(Error('图片读取失败'));r.readAsDataURL(file)});
  const img=await new Promise((res,rej)=>{const im=new Image();im.onload=()=>res(im);im.onerror=()=>rej(Error('图片解析失败，请换一张图片'));im.src=url});
  const S=200,cv=document.createElement('canvas');cv.width=S;cv.height=S;const cx=cv.getContext('2d'),side=Math.min(img.width,img.height);
  cx.fillStyle='#fdfbf3';cx.fillRect(0,0,S,S);cx.imageSmoothingEnabled=true;cx.imageSmoothingQuality='high';
  cx.drawImage(img,(img.width-side)/2,(img.height-side)/2,side,side,0,0,S,S);
  let out=cv.toDataURL('image/png');
  if(out.length>240000)out=cv.toDataURL('image/jpeg',0.85);
  if(out.length>280000)out=cv.toDataURL('image/jpeg',0.7);
  await act('profileUpdate',{avatar:out});
  header();if($('modal').open)showProfile();
  if(page==='profile')await loadProfilePage();else if(page==='journal')loadJournal();
 });
}
// Task 30: 沉浸专注计时全屏模式 —— 开始专注即进入，结束/放弃计时才退出
let imFocusOrigTitle='',imFocusLastTitleSec=-1;
const IM_FOCUS_QUOTES=['我在旁边陪着你，专心做好眼前这一件事就好。','慢慢来，每一分钟都在积累成长。','不看消息不分心，我们一起完成这段时间。','做得很棒，保持自己的节奏就好。'];
function immersiveFocusHtml(){
 return `<div class="im-bg" aria-hidden="true">
   <svg class="im-cloud c1" viewBox="0 0 160 52" shape-rendering="crispEdges"><path d="M0 36h16V24h20v-8h28V4h40v8h24v8h16v16h16v12H0z" fill="#ffffff"/><rect x="0" y="44" width="160" height="8" fill="#e3f2fc"/></svg>
   <svg class="im-cloud c2" viewBox="0 0 160 52" shape-rendering="crispEdges"><path d="M0 36h16V24h20v-8h28V4h40v8h24v8h16v16h16v12H0z" fill="#ffffff"/><rect x="0" y="44" width="160" height="8" fill="#e3f2fc"/></svg>
   <svg class="im-cloud c3" viewBox="0 0 160 52" shape-rendering="crispEdges"><path d="M0 36h16V24h20v-8h28V4h40v8h24v8h16v16h16v12H0z" fill="#ffffff"/><rect x="0" y="44" width="160" height="8" fill="#e3f2fc"/></svg>
   <svg class="im-hills" viewBox="0 0 1600 180" preserveAspectRatio="xMidYMax slice" shape-rendering="crispEdges">
     <path d="M0 120h80V96h80V72h120v24h80v24h120v-16h80V72h120v24h120v24h120v-20h80V72h120v24h80v24h140V180H0z" fill="#a9dcf2" opacity=".85"/>
     <path d="M0 144h120v-20h120v20h160v-28h160v28h200v-16h160v16h180v-24h180v24h210V180H0z" fill="#95d3b2"/>
     <path d="M140 124h8v20h-8z" fill="#9b7350"/><path d="M124 96h40v8h8v20h-8v8h-40v-8h-8v-20h8z" fill="#5fb08b"/><path d="M124 96h40v8h-40z" fill="#7ac7a1"/>
     <rect x="1180" y="120" width="8" height="20" fill="#9b7350"/><path d="M1164 92h40v8h8v20h-8v8h-40v-8h-8v-20h8z" fill="#5fb08b"/><path d="M1164 92h40v8h-40z" fill="#7ac7a1"/>
   </svg>
 </div>
 <div class="im-shell">
  <div class="im-topbar">
   <div class="im-brand"><img src="logo.png?v=074" alt=""><div><b>星屿伴读 · 沉浸专注</b><small>专注进行中 · 结束计时后返回主界面</small></div></div>
   <div class="im-top-stats"><span class="im-now-wrap">此刻 <b id="imNowTime">--:--</b></span><i></i><span>今日累计 <b id="imTodayMin">0</b> 分钟</span></div>
  </div>
  <div class="im-card">
   <div class="im-card-head"><h3><span class="im-dot"></span>专注时光</h3><span class="im-status-tag" id="imTimerStatus">专注中</span></div>
   <div class="im-subject-row"><span class="im-subject-label">本次科目</span><b id="imSubject"></b><span class="im-mode-pill" id="imModePill">倒计时</span></div>
   <div class="im-clock-wrap">
    <svg viewBox="0 0 240 240" aria-hidden="true"><circle cx="120" cy="120" r="110" fill="none" stroke="#d5e8fb" stroke-width="12"/><circle id="imRing" cx="120" cy="120" r="110" fill="none" stroke="#3f7fd9" stroke-width="12" stroke-linecap="round" stroke-dasharray="691.15" stroke-dashoffset="691.15"/></svg>
    <div class="im-clock-inner"><div class="im-clock" id="imClock">--:--</div><small id="imClockHint">正在专注</small></div>
   </div>
   <div class="im-progress-row" id="imProgressRow"><div class="im-progress"><i id="imBarFill"></i></div><div class="im-progress-text" id="imProgressText"></div></div>
   <div class="im-pet-strip">
    <img id="imPetImg" src="${FocusPet3D.portrait(selected().type||0)}" alt="学习伙伴">
    <div class="im-pet-info"><b id="imPetName"></b><span id="imPetBubbleText"></span></div>
    <div class="im-elapsed-box"><small>本次已专注</small><b id="imElapsedText">00:00</b></div>
   </div>
   <div class="im-actions">
    <button type="button" class="im-btn im-btn-primary" id="imPauseBtn" data-action="pause">暂停</button>
    <button type="button" class="im-btn im-btn-outline" data-action="finish">结束并保存</button>
    <button type="button" class="im-btn im-btn-danger" data-action="cancel">放弃计时</button>
   </div>
   <p class="im-tip">空格键：暂停 / 继续 · 每分钟 1 金币，每 2 分钟 1 点能量、每 10 分钟 1 份食物</p>
  </div>
 </div>`;
}
function syncImmersiveFocus(){
 const a=d?.active,appEl=$('app'),root=$('immersiveFocus');
 if(!a){
  if(root)root.remove();
  if(document.body.classList.contains('immersive-focus'))document.body.classList.remove('immersive-focus');
  if(appEl&&appEl.inert)appEl.inert=false;
  if(imFocusOrigTitle){document.title=imFocusOrigTitle;imFocusOrigTitle=''}
  imFocusLastTitleSec=-1;
  return;
 }
 let el=root;
 if(!el){
  el=document.createElement('section');el.id='immersiveFocus';el.className='im-focus';
  el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','沉浸专注计时');
  el.innerHTML=immersiveFocusHtml();
  document.body.appendChild(el);
  if(!document.body.classList.contains('immersive-focus'))document.body.classList.add('immersive-focus');
  if(appEl)appEl.inert=true;
  document.querySelectorAll('dialog[open]').forEach(dg=>dg.close());
  closeFarmCropPop();closeFarmFarmerPop();closeFarmSeedPop();
  imFocusOrigTitle=imFocusOrigTitle||document.title;
  window.scrollTo(0,0);
  requestAnimationFrame(()=>{$('imPauseBtn')?.focus({preventScroll:true})});
 }
 const s=elapsed(a),isRun=!!a.started,c=clock(a.mode==='down'?Math.max(0,a.target-s):s);
 if(el.dataset.clock!==c){
  el.dataset.clock=c;$('imClock').textContent=c;
  if(imFocusLastTitleSec!==s){imFocusLastTitleSec=s;document.title=`${c} · ${a.subject||'专注中'} - 星屿伴读`}
 }
 $('imClockHint').textContent=isRun?(a.mode==='down'?'正在专注 · 剩余时间':'正在专注 · 已学习时长'):'已暂停 · 休息一下';
 $('imTimerStatus').textContent=isRun?'专注中':'已暂停';
 $('imTimerStatus').classList.toggle('paused',!isRun);
 el.classList.toggle('is-paused',!isRun);
 $('imPauseBtn').textContent=isRun?'暂停':'继续学习';
 if(el.dataset.subject!==(a.subject||'')){el.dataset.subject=a.subject||'';$('imSubject').textContent=a.subject||'自主学习'}
 $('imModePill').textContent=a.mode==='down'?'倒计时':'自由计时';
 const ratio=a.mode==='down'?Math.max(0,Math.min(1,s/(a.target||1))):Math.min(1,s/1500);
 $('imRing').setAttribute('stroke-dashoffset',String(691.15*(1-ratio)));
 $('imBarFill').style.width=(ratio*100).toFixed(1)+'%';
 $('imProgressText').textContent=a.mode==='down'?`已完成 ${Math.floor(ratio*100)}% · 剩余 ${clock(Math.max(0,a.target-s))} · 目标 ${Math.round(a.target/60)} 分钟`:`自由计时进行中 · 已坚持 ${clock(s)}`;
 $('imElapsedText').textContent=clock(s);
 $('imTodayMin').textContent=String(Math.floor((today()+s)/60));
 const now=new Date(),hh=String(now.getHours()).padStart(2,'0'),mm=String(now.getMinutes()).padStart(2,'0');
 if(el.dataset.now!==hh+mm){el.dataset.now=hh+mm;$('imNowTime').textContent=`${hh}:${mm}`}
 const p=selected();
 if(el.dataset.pet!==String(p.type)){el.dataset.pet=String(p.type);$('imPetImg').src=FocusPet3D.portrait(p.type||0);$('imPetName').textContent=p.name||species[p.type]?.name||'学习伙伴'}
 $('imPetBubbleText').textContent=isRun?IM_FOCUS_QUOTES[Math.floor(s/60)%IM_FOCUS_QUOTES.length]:'暂停一下喝口水，点击「继续学习」随时回来～';
}
document.addEventListener('keydown',e=>{
 if(e.key!==' '||!d?.active||!$('immersiveFocus'))return;
 const t=e.target;if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.isContentEditable))return;
 if($('modal')?.open)return;
 e.preventDefault();if(!busy)$('imPauseBtn')?.click();
});

function render(){
 safeRun('render:immersive',()=>syncImmersiveFocus());
 if(!d)return;
 if(page==='manage'&&!isAdmin())page='focus';
 let oldView=null,angle=null;
 safeRun('render:viewAngle',()=>{oldView=$('content').querySelector('.fitting .model3d,.dashboard6 .model3d,.mg-stage-box .model3d');angle=oldView?FocusPet3D.getView(oldView):null});
 safeRun('render:header',()=>header());
 let html=null;
 try{
  const fn=({focus,room,farm:farmPage,dex,stats,tasks,settings,rank,friends,visit,shop,journal,profile:profilePage,manage:managerPage}[page]||focus);
  html=fn();
  if(typeof html!=='string')throw Error('页面内容格式异常');
 }catch(e){window.__renderCatchErrors=(window.__renderCatchErrors||0)+1;console.error('render page:'+page,e);html=renderErrorCardHtml()}
 try{$('content').innerHTML=html}catch(e){console.error('render innerHTML',e);try{$('content').innerHTML=renderErrorCardHtml()}catch(e2){console.error(e2)}}
 safeRun('render:heroBubble',()=>{if(typeof syncHeroBubble==='function')syncHeroBubble()});
 safeRun('render:restoreView',()=>{const nextView=$('content').querySelector('.fitting .model3d,.dashboard6 .model3d,.mg-stage-box .model3d');if(nextView&&angle&&oldView&&nextView.dataset.pet3d===oldView.dataset.pet3d)FocusPet3D.restore(nextView,angle)});
 if(page==='farm')safeRun('render:farmScene',()=>mountFarmScene());
 if(page==='focus'){
  safeRun('render:dashRank',()=>dashRank());safeRun('render:dashJournal',()=>dashJournalBrief());safeRun('render:ciPrefetch',()=>ciPrefetch());
  const mEl=$('minutes');if(mEl)mEl.onchange=e=>{minutes=Math.max(1,Math.min(720,Number(e.target.value)||25));e.target.value=minutes;tick()};
  const sEl=$('subject');if(sEl)sEl.oninput=e=>{subject=e.target.value};
  const pEl=$('petChoice');if(pEl)pEl.onchange=e=>{choice=e.target.value;render()};
  safeRun('render:tick',()=>tick());
 }
 if(page==='tasks'){
  const pf=$('planPasteForm');
  if(pf)pf.onsubmit=e=>{e.preventDefault();const ta=$('planPasteText'),text=ta?ta.value.trim():'';if(!text)return toast('请先粘贴计划内容');run(async()=>{await act('planImport',null,{fileName:'粘贴的计划文本',text,date:planDate});render()})};
  const dz=$('planDropZone');
  if(dz){dz.ondragover=e=>{e.preventDefault();dz.classList.add('dragging')};dz.ondragleave=()=>dz.classList.remove('dragging');dz.ondrop=e=>{e.preventDefault();dz.classList.remove('dragging');importPlanFile(e.dataTransfer?.files?.[0])}}
 }
 if(page==='friends'){
  const fs=$('friendSearch');if(fs)fs.onsubmit=e=>{e.preventDefault();friendQuery=($('friendQuery')?.value||'').trim();render()};
  const ws=$('wxSearch');if(ws)ws.onsubmit=e=>{e.preventDefault();wxQuery=($('wxQueryInput')?.value||'').trim();loadWxSocial()};
  safeRun('render:loadWxSocial',()=>loadWxSocial());
 }
 if(['rank','friends','visit'].includes(page))safeRun('render:social',()=>social());
 if(page==='journal')safeRun('render:journal',()=>loadJournal());
 if(page==='profile')safeRun('render:profile',()=>loadProfilePage());
 if(page==='manage')safeRun('render:manager',()=>mountManagerPage());
 updateDateLabel();
 safeRun('render:dayBg',()=>applyDailyPageBg());
 safeRun('render:wxFx',()=>applyWxFx());
 safeRun('render:wxFloat',()=>renderWxFloat());
 safeRun('render:farmChip',()=>syncFarmWeatherChip());
 safeRun('render:t46Sync',()=>{syncFarmGrowPill();maybeKickNoticePoll();});
 if(page==='shop')safeRun('render:uiBgThumbs',()=>drawUiBgPanelThumbs());
}
function tick(){
 safeRun('tick:immersive',()=>syncImmersiveFocus());
 if(!d)return;
 farmClientClockTick(Date.now()+serverOffset);safeRun('tick:farmGrowPill',()=>syncFarmGrowPill());
 const dk=dateKey(),crossDay=tick._dayKey!==undefined&&tick._dayKey!==dk;
 tick._dayKey=dk;
 if(crossDay){updateDateLabel();if(!busy&&!document.querySelector('dialog[open]'))safeRun('tick:crossDayRender',()=>render())}
 else if(!tick._dateInit){tick._dateInit=true;updateDateLabel()}
 try{const ck=wxCacheKey();if(wxLastCityKey&&ck!==wxLastCityKey){wxLastCityKey=ck;wxState.city=wxCityLabel();refreshWeather(true)}}catch(e){console.error('tick:wxCity',e)}
 safeRun('tick:planTime',()=>refreshPlanTimeViews());safeRun('tick:farmLive',()=>refreshFarmLiveDom());safeRun('tick:teaserLive',()=>refreshTeaserLiveDom());
 const a=d.active,s=elapsed(a);
 if(a?.mode==='down'&&s>=a.target){
  if(!busy){const old=String(a.choice||choice||'new:0');run(async()=>{await act('finish');choice=old.startsWith('new:')?(safePets().at(-1)?.id||'new:0'):old;render()})}
  return;
 }
 if(page!=='focus')return;
 const clockEl=$('clock');if(!clockEl)return;
 safeRun('tick:focusDom',()=>{
  const p=selected(),lv=level(p),xp=Number(p.xp)||0,base=60*(lv-1)**2,next=60*lv**2;
  clockEl.textContent=clock(a?(a.mode==='down'?a.target-s:s):mode==='down'?minutes*60:0);
  const hint=$('clockHint');if(hint)hint.textContent=a?(a.started?'正在专注 · 已学习 '+clock(s):'已暂停 · '+clock(s)):'每一秒，都有收获';
  const ts=$('timerStatus');if(ts)ts.textContent=a?(a.started?'专注中':'已暂停'):'准备开始';
  const ring=$('ring');if(ring)ring.setAttribute('stroke-dashoffset',String(691.15*(1-(a?Math.min(1,s/(a.mode==='down'?Math.max(1,a.target):1500)):0))));
  const st=$('petStage');if(st)st.textContent=p.id?'Lv.'+lv:'等待领养';
  const gl=$('growthLabel');if(gl)gl.textContent=`${xp-base} / ${next-base} XP`;
  const gb=$('growthBar');if(gb)gb.style.width=Math.max(0,Math.min(100,(xp-base)/Math.max(1,next-base)*100))+'%';
  const gt=$('growthText');if(gt)gt.textContent=p.id?`距离 Lv.${lv+1} 还需 ${Math.max(0,next-xp)} XP`:'完成首次学习后领养伙伴';
 });
}
function careReact(a){const view=$('modal').querySelector('.model3d');if(!view)return;const effects={feed:'好吃！',train:'经验提升',bath:'洗干净啦！',rest:'休息一下',touch:'喜欢你',play:'真开心！'};if(!effects[a])return;window.FocusPet3D.play(view,a);const stage=view.querySelector('.model-stage');let e=document.createElement('div');e.className='care-effect';e.textContent=effects[a];stage.append(e);e.animate([{opacity:0,transform:'translate(-50%, 6px)'},{opacity:1,transform:'translate(-50%, -15px)',offset:.25},{opacity:1,offset:.7},{opacity:0,transform:'translate(-50%, -48px)'}],{duration:1600}).onfinish=()=>e.remove();if(a==='bath'){for(let i=0;i<9;i++){let b=document.createElement('i');b.className='bath-bubble';b.style.left=(15+i*8)+'%';b.style.top=(56+(i%3)*9)+'%';stage.append(b);b.animate([{opacity:0,transform:'translateY(0)'},{opacity:.9,offset:.25},{opacity:0,transform:'translateY(-90px)'}],{duration:1300+i*70}).onfinish=()=>b.remove()}}}
const careNames={feed:'投喂',train:'能量训练',touch:'抚摸',play:'玩耍',bath:'洗澡',rest:'休息'};
function careIconHtml(ico,cls='px big'){if(ico==='moon')return `<svg class="care-moon ${cls}" viewBox="0 0 14 14" shape-rendering="crispEdges" aria-hidden="true"><path fill="#232848" d="M11 0h1v1h-1zM10 1h1v1h-1zM12 1h1v1h-1zM3 2h3v1h-3zM9 2h1v1h-1zM13 2h1v1h-1zM2 3h1v1h-1zM6 3h1v1h-1zM10 3h1v1h-1zM12 3h1v1h-1zM1 4h1v1h-1zM5 4h1v1h-1zM11 4h1v1h-1zM0 5h1v1h-1zM5 5h1v1h-1zM0 6h1v1h-1zM5 6h1v1h-1zM0 7h1v1h-1zM5 7h1v1h-1zM0 8h1v1h-1zM5 8h1v1h-1zM0 9h1v1h-1zM6 9h2v1h-2zM1 10h1v1h-1zM8 10h1v1h-1zM1 11h1v1h-1zM9 11h1v1h-1zM2 12h2v1h-2zM8 12h1v1h-1zM4 13h4v1h-4z"/><path fill="#bfa8f5" d="M3 3h3v1h-3zM2 4h3v1h-3zM4 5h1v1h-1zM4 6h1v1h-1zM4 7h1v1h-1zM4 8h1v1h-1zM4 9h2v1h-2zM2 10h6v1h-6zM2 11h7v1h-7zM4 12h4v1h-4z"/><path fill="#e4dbff" d="M1 5h3v1h-3zM1 6h3v1h-3zM1 7h3v1h-3zM1 8h3v1h-3zM1 9h3v1h-3z"/><path fill="#ffd86b" d="M11 1h1v1h-1zM10 2h3v1h-3zM11 3h1v1h-1z"/></svg>`;return FocusPet3D.iconImg(ico,cls)}
function careMeter(name,val,cls='',ico='heart'){const v=Number(val)||0,pct=Math.max(0,Math.min(100,v));return `<div class="care-meter ${cls}"><div class="cm-top"><span class="cm-lab">${careIconHtml(ico,'')}${name}</span><b>${v}/100</b></div><div class="progress"><i style="width:${pct}%"></i></div></div>`}
const careKindMeta={
 feed:{ico:'food',label:'投喂',tag:'饱食 · 经验UP',sub:'享用营养美食 · +15 XP / 份',cls:'c-feed'},
 train:{ico:'bolt',label:'能量训练',tag:'成长加速',sub:'注入能量 · +3 XP / 点',cls:'c-train'},
 bath:{ico:'bubble',label:'洗澡',tag:'清洁拉满',sub:'泡泡浴洗得香香软软 · 亲密 +3',cls:'c-bath'},
 rest:{ico:'moon',label:'休息',tag:'活力回满',sub:'舒舒服服睡一觉 · 恢复活力',cls:'c-rest'},
 touch:{ico:'heart',label:'抚摸',tag:'亲密 +2',sub:'轻轻摸摸小脑袋 · 彼此更亲近',cls:'c-touch'},
 play:{ico:'star',label:'玩耍',tag:'亲密 +5',sub:'一起开心玩耍 · 留下快乐回忆',cls:'c-play'}
};
function careTimeLabel(t){const dt=new Date(t);if(isNaN(dt.getTime()))return{day:'刚刚',hm:'',full:''};const hm=`${String(dt.getHours()).padStart(2,'0')}:${String(dt.getMinutes()).padStart(2,'0')}`,now=new Date(),d0=new Date(now.getFullYear(),now.getMonth(),now.getDate()).getTime(),d1=new Date(dt.getFullYear(),dt.getMonth(),dt.getDate()).getTime(),diff=Math.round((d0-d1)/864e5);const day=diff===0?'今天':diff===1?'昨天':diff>1&&diff<7?`${diff} 天前`:`${dt.getMonth()+1}月${dt.getDate()}日`;return{day,hm,full:dt.toLocaleString('zh-CN')}}
function fmtCareDur(sec){const m=Math.max(0,Math.floor((Number(sec)||0)/60));if(m>=60){const h=Math.floor(m/60),r=m%60;return r?`${h}小时${r}分`:`${h}小时`}return m>0?`${m}分钟`:'不到1分钟'}
function showPet(id){
 const p=d.pets.find(x=>x.id===id);if(!p)return;
 const lv=level(p),xp=p.xp||0,base=60*(lv-1)**2,next=60*lv**2,xpNext=Math.max(0,next-xp);
 const sp=species[p.type]||{name:'萌宠伙伴',title:'可爱伙伴',rarity:'伙伴'};
 const dlg=$('modal');
 const previous=dlg.open&&dlg.dataset.petId===id?window.FocusPet3D.getView(dlg.querySelector('.model3d')):null;
 dlg.classList.remove('checkin-dialog','farmer-wardrobe-dialog','bubble-studio-dialog','resource-dialog');
 dlg.dataset.petId=id;dlg.classList.add('care-dialog');delete dlg.dataset.resource;
 const allLogs=Array.isArray(p.careLog)?p.careLog.filter(x=>x&&x.time):[];
 const logs=allLogs.slice(-8).reverse();
 const lastMeta=logs.length?(careKindMeta[logs[0].kind]||{label:careNames[logs[0].kind]||'互动'}):null;
 const lowStats=[['hunger',p.hunger??80],['clean',p.cleanliness??90],['rest',p.rest??85],['mood',p.mood??85]].sort((a,b)=>a[1]-b[1])[0];
 const tipText=lowStats[1]>=80?'状态很棒！今天也是元气满满的小伙伴。':({hunger:'肚子有点饿了，喂份美食补充饱食吧。',clean:'想洗香香了，给它来个泡泡浴吧。',rest:'有点困困的，让它好好休息一下。',mood:'想让你多陪陪它，摸摸头或玩一会儿吧。'})[lowStats[0]];
 const careBtns=[['feed','food','喂食','1份食物 · +15 XP','ca-feed'],['train','bolt','注入能量','1能量 · +3 XP','ca-train'],['bath','bubble','洗澡','恢复清洁','ca-bath'],['rest','moon','休息','恢复活力','ca-rest'],['touch','heart','摸摸','亲密度 +2','ca-touch'],['play','star','玩耍','亲密度 +5','ca-play']];
 $('modalContent').innerHTML=`<div class="panel-head care-head"><div class="ch-left"><span class="ch-ava"><img src="${FocusPet3D.portrait(p.type)}" alt=""></span><div class="ch-txt"><div class="eyebrow">MY PET · 专属养护小窝</div><h2>${esc(p.name)}<span class="lv-pill">Lv.${lv}</span><span class="sp-pill">${esc(sp.title||sp.name)}</span></h2></div></div><button type="button" class="dialog-close care-close" data-action="close" aria-label="关闭">×</button></div>
 <div class="care-layout">
  <section class="care-left">
   <div class="scene care-stage">${art(p.type,p.seconds,true,p)}</div>
   <div class="care-identity"><div class="ci-info"><b>${esc(p.name)}</b><small>品种：${esc(sp.name)} · ${esc(sp.rarity||'伙伴')}</small></div><div class="ci-btns"><button type="button" class="outline ci-btn" data-action="rename" data-value="${esc(id)}">改名</button><button type="button" class="soft ci-btn" data-action="wardrobe" data-value="${esc(id)}">去商店 →</button></div></div>
   <div class="care-companion"><div class="cc-stat"><span>${FocusPet3D.iconImg('clock')}累计陪伴</span><b>${fmtCareDur(p.seconds)}</b></div><div class="cc-stat"><span>${FocusPet3D.iconImg('heart')}近期互动</span><b>${allLogs.length} 次</b></div><small class="cc-tip">${FocusPet3D.iconImg('sprout')}<span>${tipText}</span></small></div>
  </section>
  <section class="care-right">
   <div class="care-resources"><div class="cr-chip cr-food"><span class="cr-ico">${FocusPet3D.iconImg('food')}</span><div class="cr-txt"><small>食物（份）</small><b>${d.food}</b></div></div><div class="cr-chip cr-energy"><span class="cr-ico">${FocusPet3D.iconImg('bolt')}</span><div class="cr-txt"><small>能量（点）</small><b>${d.energy}</b></div></div><div class="cr-chip cr-coin"><span class="cr-ico">${FocusPet3D.iconImg('coin')}</span><div class="cr-txt"><small>金币（枚）</small><b>${d.coins}</b></div></div></div>
   <div class="care-meters">${careMeter('饱食度',p.hunger??80,'cm-hunger','food')}${careMeter('清洁度',p.cleanliness??90,'cm-clean','bubble')}${careMeter('活力',p.rest??85,'cm-rest','bolt')}${careMeter('亲密度',p.mood??85,'cm-mood','heart')}<div class="care-meter xp-meter"><div class="cm-top"><span class="cm-lab">${FocusPet3D.iconImg('trophy')}等级经验</span><span class="xp-mid">再得 ${xpNext} XP 升到 Lv.${lv+1}</span><b>${xp-base} / ${next-base} XP</b></div><div class="progress"><i style="width:${Math.max(0,Math.min(100,(xp-base)/(next-base)*100))}%"></i></div></div></div>
   <div class="care-buttons">${careBtns.map(([a,e,n,sub,cls])=>`<button type="button" class="care-action ${cls}" data-action="${a}" data-value="${esc(id)}" ${a==='feed'&&!d.food||a==='train'&&!d.energy?'disabled':''}><span>${careIconHtml(e,'px big')}</span><b>${n}</b><small>${sub}</small></button>`).join('')}</div>
   <div class="actions care-actions"><button type="button" class="outline ca-bulk" data-action="feed10" data-value="${esc(id)}" ${d.food<10?'disabled':''}>喂食10份</button><button type="button" class="outline ca-bulk" data-action="train10" data-value="${esc(id)}" ${d.energy<10?'disabled':''}>注入10能量</button><button type="button" class="primary ca-study" data-action="careContinue" data-value="${esc(id)}">${FocusPet3D.iconImg('star')}带它学习</button></div>
  </section>
 </div>
 <div class="care-log">
  <div class="cl-head"><div class="cl-title"><span class="cl-ico">${FocusPet3D.iconImg('heart')}</span><div><h3>养护日记</h3><p>每一次陪伴，都值得认真记下来</p></div></div><div class="cl-badges">${lastMeta?`<span class="cl-badge cl-latest">最近 · ${esc(lastMeta.label)}</span>`:''}<span class="cl-badge cl-total">记录 ${allLogs.length} 条</span></div></div>
  ${logs.length?`<div class="cl-grid">${logs.map((x,idx)=>{const m=careKindMeta[x.kind]||{ico:'heart',label:careNames[x.kind]||'互动',tag:'温馨陪伴',sub:'和主人的专属互动时光',cls:'c-touch'},tm=careTimeLabel(x.time);return `<div class="cl-item ${m.cls}${idx===0?' is-newest':''}"><span class="cl-icobox">${careIconHtml(m.ico,'')}</span><div class="cl-body"><div class="cl-row1"><b>${esc(m.label)}</b><em class="cl-tag">${m.tag}</em>${idx===0?'<i class="cl-new">最新</i>':''}</div><p>${m.sub}</p></div><div class="cl-time" title="${esc(tm.full)}"><b>${tm.day}</b><small>${tm.hm}</small></div></div>`}).join('')}</div>`:`<div class="cl-empty"><span class="cl-empty-ico">${FocusPet3D.iconImg('star')}</span><b>还没有养护记录</b><p>点上方「摸摸」或「喂食」，写下你们的第一条回忆吧～</p></div>`}
  <div class="cl-foot">${FocusPet3D.iconImg('sprout')}<span>每只宠物独立记录等级、饱食、清洁、活力和亲密度；暂时离开不会生病或死亡。</span></div>
 </div>`;
 if(!dlg.open)dlg.showModal();
 if(previous)window.FocusPet3D.restore(dlg.querySelector('.model3d'),previous)
}
let trial={},shopDemoType=0;let shopPet='',shopCategory='服装',shopPreview='',shopOwned=false;
function shopCropCard(z){
 const c=CROPS[z.crop],owned=d.seedBag?.[z.crop]||0;
 return `<article class="panel shop-card crop-shop-card"><button class="shop-sample crop-product" data-action="cropDetail" data-value="${z.crop}" aria-label="查看${c.name}详情"><svg viewBox="0 0 32 32" shape-rendering="crispEdges" aria-hidden="true">${cropArt(z.crop,3)}</svg><span>生长图鉴 ↗</span></button><div class="shop-info"><small>农场种子 · ${c.minutes}分钟成熟</small><h3>${z.name}</h3><p>${z.desc}</p></div><div class="shop-price">✦ ${z.price} 金币 <small>袋内 ${owned} 份</small></div><div class="shop-actions"><button class="outline" data-action="cropDetail" data-value="${z.crop}">详情</button>${isAdmin()?`<button class="primary mg-shop-real-btn" data-mgshop="seed" data-value="${esc(z.id)}">免费领取种子</button>`:`<button class="primary" data-action="buy" data-value="${z.id}" ${d.coins<z.price?'disabled':''}>${d.coins<z.price?'金币不足':'购买'}</button>`}</div></article>`;
}
const BUBBLE_THEMES={
 '':{top:'#fffdf8',bot:'#fff4e4',border:'#3d425c',text:'#26345c',r:20,sw:3,decor:'none',tailPos:.24},
 bub_milk:{top:'#ffffff',bot:'#d4eaff',border:'#69a5e0',text:'#1f4368',r:24,sw:2.5,decor:'bubbles',tailPos:.25},
 bub_lemon:{top:'#fffef4',bot:'#ffe585',border:'#e6a91c',text:'#6b480d',r:22,sw:2.8,decor:'dots',tailPos:.76},
 bub_mint:{top:'#f3fffa',bot:'#b4efd6',border:'#38b389',text:'#175c44',r:24,sw:2.5,decor:'bubbles',tailPos:.24},
 bub_sakura:{top:'#fff7fa',bot:'#ffc9dc',border:'#e36f96',text:'#7c2444',r:22,sw:2.5,decor:'petals',tailPos:.74},
 bub_pixel:{top:'#fff5cc',bot:'#ffe284',border:'#2b2620',text:'#2b2620',r:3,sw:4,decor:'pixel',tailPos:.25},
 bub_berry:{top:'#fff3f6',bot:'#ffabc3',border:'#d84367',text:'#7d1432',r:22,sw:2.8,decor:'berries',tailPos:.75},
 bub_star:{top:'#222a52',bot:'#4e5794',border:'#93a6ff',text:'#fff2ad',r:22,sw:2.5,decor:'stars',gloss:.1,tailPos:.24},
 bub_cat:{top:'#faf4ff',bot:'#dec2ff',border:'#8a54d6',text:'#43206e',r:20,sw:2.8,decor:'none',ears:'cat',innerEar:'#ffb9d1',tailPos:.78},
 bub_cloud:{top:'#f8fdff',bot:'#cfe9ff',border:'#5b97d1',text:'#225280',r:28,sw:2.6,decor:'clouds',shape:'cloud'},
 bub_peach:{top:'#fff8f6',bot:'#ffc4d1',border:'#e2698b',text:'#842947',r:26,sw:2.6,decor:'peach',tailPos:.77},
 bub_mocha:{top:'#fff6e8',bot:'#e8c59a',border:'#8c5a32',text:'#4e2d16',r:18,sw:2.6,decor:'beans',tailPos:.24},
 bub_ocean:{top:'#dff7ff',bot:'#6cc6f2',border:'#2376ad',text:'#0f4975',r:26,sw:2.6,decor:'waves',tailPos:.28},
 bub_grape:{top:'#fbf4ff',bot:'#d8b4fe',border:'#7e3af2',text:'#4c1d95',r:26,sw:2.6,decor:'grapes',tailPos:.75},
 bub_avocado:{top:'#f8ffe9',bot:'#bfe39a',border:'#4e8b3a',text:'#264d1d',r:26,sw:2.6,decor:'avocado',tailPos:.25},
 bub_sunset:{top:'#fff3d6',bot:'#ffab88',border:'#c9513d',text:'#7a2618',r:24,sw:2.6,decor:'sunset',tailPos:.5},
 bub_aurora:{top:'#1e2754',bot:'#2c6f6d',border:'#8ef0d2',text:'#eafff7',r:26,sw:2.6,decor:'aurora',gloss:.12,tailPos:.74},
 bub_bear:{top:'#fffaf0',bot:'#f3d5a5',border:'#9c6b3c',text:'#5c3a17',r:28,sw:2.6,decor:'bearPaw',ears:'bear',innerEar:'#f4b8a0',tailPos:.5},
 bub_note:{top:'#fffbe0',bot:'#ffef9f',border:'#b3932a',text:'#5e4a0d',r:5,sw:2.2,decor:'noteDoodle',shape:'note',tape:'#f49ab8'},
 bub_comic:{top:'#fffbe6',bot:'#ffe14d',border:'#262233',text:'#262233',r:0,sw:3.2,decor:'comicLines',shape:'burst'},
 bub_paws:{top:'#fff7fa',bot:'#ffd0e2',border:'#e06a98',text:'#8a2552',r:24,sw:2.8,decor:'paws',ears:'cat',innerEar:'#ff9ebb',tailPos:.24},
 bub_bamboo:{top:'#fbfaf2',bot:'#e3ecd8',border:'#466b50',text:'#24402c',r:14,sw:2.4,decor:'bamboo',tailPos:.78},
 bub_royal:{top:'#2b2633',mid:'#3a3142',bot:'#1b1822',border:'#e8c470',inner:'#e8c470',text:'#f6dc96',r:18,sw:2.6,decor:'royalCrest',gloss:.16,tailPos:.25},
 bub_lotus:{top:'#fffaf3',bot:'#f6e7dc',border:'#b6453c',inner:'#d9a49a',text:'#4a2622',r:16,sw:2.6,decor:'inkSeal',gloss:.35,tailPos:.76},
 bub_prism:{top:'#c8f7ff',mid:'#f6d4ff',bot:'#fff0c7',border:'#8b7bd8',inner:'#ffffff',text:'#3e3370',r:26,sw:2.6,decor:'prismShards',gloss:.42,tailPos:.24},
 bub_bunny:{top:'#fbf7ff',mid:'#efe4ff',bot:'#dfd0ff',border:'#8e6bc8',inner:'#ffffff',ears:'bunny',innerEar:'#ffb7d5',text:'#49307a',r:24,sw:2.6,decor:'moonBunny',gloss:.36,tailPos:.74},
 bub_cyber:{top:'#17162e',mid:'#1e1b40',bot:'#2a1640',border:'#37f5e8',inner:'#ff4fd8',text:'#9ffcf4',shape:'chamfer',neon:true,r:0,sw:2.6,decor:'neonCircuit',gloss:0,tailPos:.25},
 bub_candy:{top:'#fff5fa',mid:'#ffe0f0',bot:'#ffd1e8',border:'#d9579b',inner:'#ffffff',text:'#7d2154',r:24,sw:2.6,decor:'sprinkles',gloss:.45,tailPos:.25},
 bub_jade:{top:'#f2fbf6',mid:'#d4f0e2',bot:'#b2dfc8',border:'#c9a24b',inner:'#c9a24b',text:'#1f4d3b',r:20,sw:2.6,decor:'auspicious',gloss:.38,tailPos:.76},
 bub_galaxy:{top:'#1d1b4b',mid:'#4b2c82',bot:'#9e4f8c',border:'#b7a2ff',inner:'#e7dcff',text:'#fff3ff',r:24,sw:2.6,decor:'planet',gloss:.12,tailPos:.25},
 bub_doge:{top:'#fff8df',mid:'#ffeaa6',bot:'#ffd46e',border:'#5c3d15',inner:'#fff3cb',text:'#4c2d0b',r:20,sw:2.6,decor:'dogePaw',topper:'dogeBadge',gloss:.34,tailPos:.24,textDx:-6},
 bub_sweat:{top:'#fffde8',bot:'#ffe169',border:'#c99015',text:'#5b3d06',r:22,sw:2.6,decor:'sweatMini',topper:'sweatFace',gloss:.38,tailPos:.24,textDx:10},
 bub_fish:{top:'#e9fffb',mid:'#aef3eb',bot:'#6ad6cf',border:'#288689',text:'#0d4f54',shape:'fish',sw:2.6,decor:'fishBody',gloss:.3,tailPos:.3,textDx:8},
 bub_melon:{top:'#fff3f5',mid:'#ffb5c3',bot:'#ff7f94',border:'#2e8b57',inner:'#d7f7b8',text:'#6d1228',r:22,sw:3,decor:'melon',gloss:.32,tailPos:.74,textDx:-4},
 bub_crack:{top:'#f6faff',mid:'#dceafa',bot:'#bdd4f2',border:'#4a6285',text:'#233858',r:12,sw:2.6,decor:'cracks',gloss:.3,tailPos:.24,textDx:2},
 bub_grass:{top:'#f9fff2',mid:'#dcf8bd',bot:'#b4ea86',border:'#4e993c',text:'#23541a',r:24,sw:2.6,decor:'meadow',topper:'sprout',gloss:.34,tailPos:.76,textDx:10},
 bub_boba:{top:'#fffaf1',mid:'#f6dcc0',bot:'#dfb07e',border:'#7c4a25',inner:'#fff5e4',text:'#4e2a10',r:22,sw:2.6,decor:'boba',topper:'straw',gloss:.32,tailPos:.24,textDx:-4},
 bub_capy:{top:'#f8ecdc',mid:'#e2c09c',bot:'#c99a6e',border:'#6b4728',text:'#3d2613',r:20,sw:2.6,decor:'capySteam',ears:'capy',topper:'orange',gloss:.26,tailPos:.24,textDx:-4},
 bub_cow:{top:'#ffffff',bot:'#f2eef9',border:'#3b3348',text:'#2d2538',r:26,sw:2.6,decor:'cow',ears:'cow',innerEar:'#ffb3c7',gloss:.25,tailPos:.76,textDx:-4},
 bub_floppy:{top:'#ffffff',bot:'#eef5ff',border:'#232735',text:'#232735',r:24,sw:2.6,decor:'puppy',ears:'floppy',innerEar:'#ffc2d4',gloss:.22,tailPos:.5,textDx:0},
 bub_gummy:{top:'#fff0f7',mid:'#ffd1e8',bot:'#d8b8ff',border:'#a64d8e',inner:'#ffffff',text:'#5e1f52',r:26,sw:2.5,decor:'gummy',ears:'bear',innerEar:'#ffb7d5',gloss:.48,tailPos:.25,textDx:-4},
 bub_strawbun:{top:'#fff7fa',mid:'#ffe0eb',bot:'#ffc0d5',border:'#d94472',inner:'#ffffff',text:'#7c173b',r:24,sw:2.6,decor:'strawbun',ears:'bunny',innerEar:'#ff9ec2',gloss:.4,tailPos:.24,textDx:-4}
};
const FREE_BUBBLE_IDS=['bub_cloud','bub_peach','bub_mocha','bub_ocean','bub_grape','bub_avocado','bub_sunset','bub_aurora','bub_bear','bub_note','bub_comic','bub_paws','bub_bamboo'];
const FREE_BUBBLE_META={
 bub_cloud:['云朵棉花糖','软乎乎云朵轮廓 · 思考尾'],
 bub_peach:['蜜桃气泡水','粉橘渐变 · 蜜桃切片'],
 bub_mocha:['焦糖拿铁','暖咖奶油 · 咖啡豆拉花'],
 bub_ocean:['海盐气泡水','清透海蓝 · 浪花泡沫'],
 bub_grape:['多肉葡萄','水晶葡萄紫 · 果串'],
 bub_avocado:['牛油果抹茶','清新抹茶绿 · 牛油果'],
 bub_sunset:['落日橘子海','晚霞暖橘 · 落日飞鸟'],
 bub_aurora:['极光星夜','极光青绿夜空 · 星芒'],
 bub_bear:['小熊饼干','圆圆小熊耳 · 爪印'],
 bub_note:['手账便利贴','折角便签 · 纸胶带'],
 bub_comic:['漫画星爆弹','爆炸星形 · 热血漫画感'],
 bub_paws:['猫爪奶芙','粉嫩猫耳 · 猫爪肉垫'],
 bub_bamboo:['青竹国风','宣纸青绿 · 竹叶清风']
};
const BUBBLE_NAMES={'':'经典奶白气泡',bub_milk:'软萌牛乳',bub_lemon:'柠檬气泡',bub_mint:'薄荷冰沙',bub_sakura:'樱花来信',bub_pixel:'像素方块',bub_berry:'莓果甜心',bub_star:'星夜追光',bub_cat:'紫薯猫耳',bub_royal:'黑金典藏',bub_lotus:'胭脂水墨',bub_prism:'琉璃极光',bub_bunny:'月光兔耳',bub_cyber:'霓虹矩阵',bub_candy:'糖霜派对',bub_jade:'翡翠鎏金',bub_galaxy:'漫游星河',bub_doge:'狗头保命',bub_sweat:'流汗黄豆',bub_fish:'摸鱼划水',bub_melon:'前排吃瓜',bub_crack:'心态裂开',bub_grass:'头上长草',bub_boba:'珍珠奶茶',bub_capy:'卡皮巴拉',bub_cow:'奶牛哞哞',bub_floppy:'线条修勾',bub_gummy:'小熊软糖',bub_strawbun:'草莓兔兔',...Object.fromEntries(FREE_BUBBLE_IDS.map(id=>[id,FREE_BUBBLE_META[id][0]]))};
const BUBBLE_GROUP_NAMES={funny:'搞怪有梗',cute:'软萌可爱',fancy:'颜值典藏'};
const BUBBLE_SAMPLES={'':'每一分钟都是成长',bub_milk:'把书读烂，把路走宽',bub_lemon:'今日份努力已加满',bub_mint:'慢慢来，比较快',bub_sakura:'你比想象中更优秀',bub_pixel:'刷题蓄力中 +1',bub_berry:'甜甜的努力会开花',bub_star:'追光的人终会发光',bub_cat:'喵~ 陪你一起上岸',
 bub_cloud:'软乎乎地陪你学',bub_peach:'今天也要甜甜努力',bub_mocha:'喝杯咖啡接着冲',bub_ocean:'心之所向 皆是蔚蓝',bub_grape:'葡萄紫的幸运日',bub_avocado:'元气满格不掉线',bub_sunset:'落日与晚风都值得',bub_aurora:'奔赴下一场极光',bub_bear:'小熊为你加油呀',bub_note:'今日待办：全对！',bub_comic:'全力一击！！',bub_paws:'猫爪盖章 好耶',bub_bamboo:'静心沉淀 自有清风',bub_royal:'每一分钟都值得加冕',bub_lotus:'心有山海 静而不争',bub_prism:'把彩虹装进气泡里',bub_bunny:'今晚也要好梦喵~',bub_cyber:'系统在线 · 灵感满格',bub_candy:'今天也是甜甜的满分',bub_jade:'温故知新 · 万事顺遂',bub_galaxy:'一起去宇宙尽头摘星星',
 bub_doge:'狗头保命先溜了',bub_sweat:'啊这…听我狡辩',bub_fish:'摸鱼使我快乐',bub_melon:'前排吃瓜围观',bub_crack:'心态原地裂开',bub_grass:'脑袋长草啦！',bub_boba:'奶茶加双份珍珠',bub_capy:'淡定，豚门永存',bub_cow:'哞~今天也很棒',bub_floppy:'修勾爱你哟~',bub_gummy:'QQ弹弹捏一下',bub_strawbun:'草莓味的心动'};
function webBubbleSkin(){const bs=d?.bubbleSkin||'';if(bs&&BUBBLE_THEMES[bs])return bs;const st=d?.bubbleStyle||'';return BUBBLE_THEMES[st]?st:''}
function bubbleDecorSvg(t,mx,topY,bw,bh){
 const R=x=>+(mx+bw-x).toFixed(1),L=x=>+(mx+x).toFixed(1),T=y=>+(topY+y).toFixed(1),B=y=>+(topY+bh-y).toFixed(1);
 const star4=(x,y,s,c,o=1)=>`<path d="M0 -9 Q1.5 -1.5 9 0 Q1.5 1.5 0 9 Q-1.5 1.5 -9 0 Q-1.5 -1.5 0 -9Z" transform="translate(${x} ${y}) scale(${s})" fill="${c}" opacity="${o}"/>`;
 const heart=(x,y,s,c,o=1)=>`<path d="M0 6 C-8 -1 -10 -6 -5 -8.5 C-1.5 -10 0 -6.5 0 -6.5 C0 -6.5 1.5 -10 5 -8.5 C10 -6 8 -1 0 6Z" transform="translate(${x} ${y}) scale(${s})" fill="${c}" opacity="${o}"/>`;
 const paw=(x,y,s,c,o=1)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="${c}" opacity="${o}"><ellipse cx="0" cy="3.2" rx="7" ry="5.6"/><circle cx="-8.5" cy="-2.5" r="2.8"/><circle cx="-3" cy="-6.5" r="2.8"/><circle cx="3" cy="-6.5" r="2.8"/><circle cx="8.5" cy="-2.5" r="2.8"/></g>`;
 const d=t.decor;
 if(d==='bubbles')return `<circle cx="${R(38)}" cy="${T(20)}" r="7" fill="#fff" opacity=".7"/><circle cx="${R(24)}" cy="${T(36)}" r="4.5" fill="#fff" opacity=".85"/><circle cx="${L(28)}" cy="${B(16)}" r="5" fill="#fff" opacity=".6"/>`;
 if(d==='dots')return `<circle cx="${R(38)}" cy="${T(20)}" r="4.2" fill="#fff" opacity=".85"/><circle cx="${R(24)}" cy="${T(36)}" r="3" fill="${t.border}" opacity=".4"/><circle cx="${L(28)}" cy="${B(16)}" r="4" fill="#fff" opacity=".75"/>`;
 if(d==='petals')return `<ellipse cx="${R(40)}" cy="${T(19)}" rx="6" ry="3.6" transform="rotate(30 ${R(40)} ${T(19)})" fill="#fff" opacity=".88"/><ellipse cx="${R(25)}" cy="${T(35)}" rx="5" ry="3" transform="rotate(-35 ${R(25)} ${T(35)})" fill="${t.border}" opacity=".38"/><ellipse cx="${L(28)}" cy="${B(16)}" rx="5.5" ry="3.2" transform="rotate(20 ${L(28)} ${B(16)})" fill="#fff" opacity=".8"/>`;
 if(d==='pixel')return `<rect x="${L(20)}" y="${T(14)}" width="8" height="8" fill="#e6a91c"/><rect x="${L(28)}" y="${T(22)}" width="8" height="8" fill="#e6a91c"/><rect x="${R(40)}" y="${B(18)}" width="8" height="8" fill="#2b2620" opacity=".2"/>`;
 if(d==='berries')return `<circle cx="${R(40)}" cy="${T(19)}" r="5" fill="#d84367" opacity=".78"/><circle cx="${R(31)}" cy="${T(27)}" r="4" fill="#d84367" opacity=".62"/><circle cx="${R(39)}" cy="${T(18)}" r="1.4" fill="#fff"/><circle cx="${L(28)}" cy="${B(16)}" r="4" fill="#fff" opacity=".8"/>`;
 if(d==='stars')return `${star4(R(38),T(22),.95,'#ffe37e')}${star4(R(25),T(42),.55,'#ffffff',.8)}${star4(L(32),B(18),.6,'#ffe37e',.85)}`;
 if(d==='clouds')return `<g fill="#ffffff" opacity=".85"><ellipse cx="${R(36)}" cy="${T(21)}" rx="11" ry="6"/><circle cx="${R(40)}" cy="${T(16)}" r="6"/><circle cx="${R(30)}" cy="${T(18)}" r="5"/></g>${heart(L(28),B(16),.7,'#6ea8dc',.65)}${star4(R(62),T(13),.45,'#6ea8dc',.55)}`;
 if(d==='peach')return `<g transform="translate(${R(38)} ${T(25)})"><ellipse cx="0" cy="0" rx="10" ry="9" fill="#ff8aa5" opacity=".8"/><path d="M0 -8 Q3 0 0 8" fill="none" stroke="#d84c74" stroke-width="1.6" opacity=".6"/><path d="M1 -9 Q8 -16 13 -10 Q8 -5 1 -9Z" fill="#63b36d"/></g>${heart(L(28),B(16),.72,'#ff6f95',.55)}`;
 if(d==='beans')return `<g transform="rotate(-30 ${R(36)} ${T(24)})"><ellipse cx="${R(36)}" cy="${T(24)}" rx="8" ry="6" fill="#6f4220" opacity=".8"/><path d="M${R(36)-6} ${T(24)} Q${R(36)} ${T(19)} ${R(36)+6} ${T(24)}" fill="none" stroke="#f3d9b8" stroke-width="1.6"/></g><g transform="rotate(25 ${R(24)} ${T(40)})"><ellipse cx="${R(24)}" cy="${T(40)}" rx="6" ry="4.5" fill="#8c5a32" opacity=".65"/></g><path d="M${L(26)} ${B(24)} q-5 -4 0 -8 q5 -4 0 -8" fill="none" stroke="#8c5a32" stroke-width="2" stroke-linecap="round" opacity=".45"/>`;
 if(d==='waves')return `<path d="M${R(56)} ${T(25)} q5 -6 10 0 t10 0" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".85"/><path d="M${R(50)} ${T(36)} q4 -5 8 0 t8 0" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".65"/><circle cx="${L(28)}" cy="${B(16)}" r="4.5" fill="#fff" opacity=".8"/><circle cx="${L(40)}" cy="${B(24)}" r="2.6" fill="#fff" opacity=".65"/>`;
 if(d==='grapes')return `<g transform="translate(${R(36)} ${T(23)})" fill="#8e44ad" opacity=".75"><circle cx="-5" cy="0" r="4.8"/><circle cx="5" cy="0" r="4.8"/><circle cx="0" cy="8" r="4.8"/><circle cx="0" cy="-6" r="4.5"/><path d="M0 -10 Q8 -16 13 -10 Q8 -5 0 -10Z" fill="#4e9c47"/></g>${star4(L(28),B(16),.5,'#9b59d0',.5)}`;
 if(d==='avocado')return `<g transform="rotate(20 ${R(36)} ${T(26)})"><path d="M${R(36)} ${T(10)} C${R(44)} ${T(10)} ${R(47)} ${T(22)} ${R(46)} ${T(31)} C${R(45)} ${T(40)} ${R(27)} ${T(40)} ${R(26)} ${T(31)} C${R(25)} ${T(22)} ${R(28)} ${T(10)} ${R(36)} ${T(10)}Z" fill="#5d9c46" opacity=".85"/><circle cx="${R(36)}" cy="${T(30)}" r="5.5" fill="#8c5a2e"/></g><path d="M${L(24)} ${B(14)} q8 -10 15 -2 q-8 6 -15 2Z" fill="#4e8b3a" opacity=".55"/>`;
 if(d==='sunset')return `<circle cx="${R(38)}" cy="${T(26)}" r="10" fill="#ff7b4d" opacity=".65"/><circle cx="${R(38)}" cy="${T(26)}" r="13.5" fill="none" stroke="#fff3d6" stroke-width="2" opacity=".45"/><path d="M${L(22)} ${B(20)} q4 -4 8 0 q4 -4 8 0" fill="none" stroke="#b33e2e" stroke-width="1.8" stroke-linecap="round" opacity=".65"/>`;
 if(d==='aurora')return `${star4(R(38),T(22),.95,'#8ef0d2')}${star4(R(24),T(40),.55,'#ffe98a')}${star4(L(32),B(16),.7,'#b8ffe9',.85)}<circle cx="${L(44)}" cy="${B(26)}" r="1.8" fill="#fff" opacity=".8"/>`;
 if(d==='bearPaw')return `${paw(L(32),B(18),.8,'#b97b45',.5)}<circle cx="${R(32)}" cy="${T(20)}" r="4" fill="#fff" opacity=".55"/>`;
 if(d==='noteDoodle')return `${heart(R(38),T(24),.85,'#e26a8d',.72)}<path d="M${L(22)} ${B(16)} l6 -3 l6 3 l6 -3" fill="none" stroke="#b3932a" stroke-width="2" stroke-linecap="round" opacity=".6"/>`;
 if(d==='comicLines')return `<g stroke="${t.border}" stroke-width="3" stroke-linecap="round" opacity=".85"><path d="M${R(42)} ${T(14)} l10 -8"/><path d="M${R(30)} ${T(24)} l12 -3"/><path d="M${L(38)} ${B(14)} l-10 8"/><path d="M${L(28)} ${B(24)} l-12 3"/></g>`;
 if(d==='paws')return `${paw(R(38),T(24),.85,'#f06a9b',.6)}${paw(L(30),B(18),.62,'#f06a9b',.42)}`;
 if(d==='bamboo')return `<g><rect x="${R(42)}" y="${T(9)}" width="5" height="24" rx="2" fill="#5d8f64" opacity=".8"/><rect x="${R(42.5)}" y="${T(19)}" width="4" height="1.8" fill="#335c3a" opacity=".7"/><path d="M${R(39)} ${T(14)} Q${R(25)} ${T(2)} ${R(19)} ${T(13)} Q${R(29)} ${T(18)} ${R(39)} ${T(14)}Z" fill="#466b50" opacity=".82"/><path d="M${R(38)} ${T(26)} Q${R(24)} ${T(20)} ${R(20)} ${T(31)} Q${R(30)} ${T(32)} ${R(38)} ${T(26)}Z" fill="#6aa874" opacity=".78"/></g>${star4(L(28),B(16),.42,'#6aa874',.5)}`;
 if(d==='royalCrest'){
  const cx=R(35),cy=T(24);
  return `<g><path d="M${cx-13} ${cy+4} L${cx-15} ${cy-8} L${cx-7} ${cy-1} L${cx} ${cy-11} L${cx+7} ${cy-1} L${cx+15} ${cy-8} L${cx+13} ${cy+4}Z" fill="#e8c470"/><rect x="${cx-13}" y="${cy+5}" width="26" height="4.5" rx="1.5" fill="#e8c470"/><circle cx="${cx-15}" cy="${cy-10}" r="2.2" fill="#fff1c2"/><circle cx="${cx}" cy="${cy-13}" r="2.4" fill="#fff1c2"/><circle cx="${cx+15}" cy="${cy-10}" r="2.2" fill="#fff1c2"/>${star4(L(30),B(16),.55,'#e8c470',.85)}<circle cx="${L(44)}" cy="${B(11)}" r="2" fill="#e8c470" opacity=".65"/></g>`;
 }
 if(d==='inkSeal'){
  const sx=R(42),sy=T(13);
  return `<g transform="rotate(-6 ${sx+9} ${sy+9})"><rect x="${sx}" y="${sy}" width="19" height="19" rx="3" fill="#b6453c" opacity=".9"/><path d="M${sx+4} ${sy+6} H${sx+15} M${sx+9.5} ${sy+3.5} V${sy+15.5} M${sx+4} ${sy+11} H${sx+15} M${sx+6} ${sy+14} L${sx+4.5} ${sy+16.5} M${sx+13} ${sy+14} L${sx+14.5} ${sy+16.5}" stroke="#fffaf3" stroke-width="1.7" stroke-linecap="round" fill="none"/></g><circle cx="${L(30)}" cy="${B(15)}" r="4" fill="#b6453c" opacity=".28"/><circle cx="${L(40)}" cy="${B(19)}" r="2.4" fill="#b6453c" opacity=".35"/><path d="M${L(18)} ${B(12)} q7 -7 14 -2 q6 -4 11 1" fill="none" stroke="#b6453c" stroke-width="1.6" stroke-linecap="round" opacity=".38"/>`;
 }
 if(d==='prismShards'){
  return `<g><path d="M${R(40)} ${T(10)} L${R(49)} ${T(24)} L${R(40)} ${T(36)} L${R(31)} ${T(24)}Z" fill="#ffffff" opacity=".58"/><path d="M${R(40)} ${T(10)} L${R(40)} ${T(36)} L${R(31)} ${T(24)}Z" fill="#b9a4f7" opacity=".42"/><path d="M${R(23)} ${T(18)} L${R(28)} ${T(26)} L${R(23)} ${T(33)} L${R(18)} ${T(26)}Z" fill="#9ef0ff" opacity=".65"/><path d="M${L(26)} ${B(12)} L${L(34)} ${B(21)} L${L(26)} ${B(29)} L${L(18)} ${B(21)}Z" fill="#ffffff" opacity=".6"/>${star4(R(56),T(13),.5,'#ffffff',.95)}${star4(L(45),B(13),.45,'#fff',.9)}</g>`;
 }
 if(d==='moonBunny'){
  const mxp=R(34),myp=T(23);
  return `<g><path d="M${mxp+3.28} ${myp-9.45} A10 10 0 1 0 ${mxp+7.77} ${myp+6.29} A8.3 8.3 0 1 1 ${mxp+3.28} ${myp-9.45}Z" fill="#f7c95c" opacity=".92"/>${star4(R(53),T(16),.45,'#c9a2ff',.85)}${star4(R(19),T(34),.35,'#f2b7d6',.8)}<circle cx="${L(28)}" cy="${B(16)}" r="3.2" fill="#ffb7d5" opacity=".65"/>${star4(L(39),B(20),.42,'#b39af0',.6)}</g>`;
 }
 if(d==='neonCircuit'){
  return `<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M${R(54)} ${T(12)} H${R(38)} L${R(30)} ${T(20)} H${R(14)}" stroke="#ff4fd8" stroke-width="1.8" opacity=".85"/><path d="M${R(46)} ${T(31)} H${R(28)} V${T(40)}" stroke="#37f5e8" stroke-width="1.6" opacity=".8"/><circle cx="${R(54)}" cy="${T(12)}" r="2.3" fill="#ff4fd8"/><circle cx="${R(14)}" cy="${T(20)}" r="2.3" fill="#37f5e8"/><circle cx="${R(28)}" cy="${T(40)}" r="2" fill="#37f5e8"/><path d="M${L(14)} ${B(24)} V${B(13)} H${L(26)}" stroke="#37f5e8" stroke-width="2" opacity=".8"/><path d="M${L(18)} ${B(31)} H${L(36)} L${L(42)} ${B(25)}" stroke="#ff4fd8" stroke-width="1.5" opacity=".65"/><circle cx="${L(42)}" cy="${B(25)}" r="2" fill="#ff4fd8"/></g>`;
 }
 if(d==='sprinkles'){
  const sp=(x,y,a,c)=>`<rect x="${x-5}" y="${y-2}" width="10" height="4" rx="2" fill="${c}" transform="rotate(${a} ${x} ${y})"/>`;
  return `${sp(R(36),T(18),28,'#f45b7c')}${sp(R(48),T(32),-24,'#5ec4ae')}${sp(R(24),T(40),40,'#f4b942')}${sp(R(58),T(21),-38,'#7bbcf7')}${sp(L(26),B(16),-20,'#a97ff0')}${sp(L(40),B(23),32,'#5ec4ae')}${heart(R(22),T(23),.52,'#ffffff',.9)}${heart(L(52),B(12),.45,'#ff8ab8',.7)}`;
 }
 if(d==='auspicious'){
  return `<g fill="none" stroke="#c9a24b" stroke-linecap="round"><path d="M${R(52)} ${T(26)} Q${R(46)} ${T(14)} ${R(35)} ${T(17)} Q${R(29)} ${T(9)} ${R(21)} ${T(17)} Q${R(13)} ${T(19)} ${R(17)} ${T(27)} H${R(49)}" stroke-width="2" opacity=".85"/><path d="M${R(40)} ${T(20)} Q${R(36)} ${T(15)} ${R(32)} ${T(20)}" stroke-width="1.5" opacity=".7"/><path d="M${L(16)} ${B(17)} Q${L(22)} ${B(10)} ${L(30)} ${B(14)} Q${L(37)} ${B(8)} ${L(43)} ${B(15)}" stroke-width="1.7" opacity=".65"/></g><circle cx="${R(25)}" cy="${T(33)}" r="1.8" fill="#c9a24b" opacity=".7"/>${star4(L(50),B(12),.38,'#c9a24b',.7)}`;
 }
 if(d==='planet'){
  const px=R(33),py=T(25);
  return `<g><g transform="rotate(-22 ${px} ${py})"><ellipse cx="${px}" cy="${py}" rx="16" ry="4.8" fill="none" stroke="#ffe0a8" stroke-width="2.4" opacity=".55"/></g><circle cx="${px}" cy="${py}" r="9.5" fill="#c8a2ff"/><path d="M${px-8} ${py-3} Q${px} ${py+1} ${px+8} ${py-2} L${px+7} ${py+2} Q${px} ${py+5} ${px-8} ${py+1}Z" fill="#9e6fd8" opacity=".65"/><g transform="rotate(-22 ${px} ${py})"><path d="M${px-16} ${py} A16 4.8 0 0 0 ${px+16} ${py}" fill="none" stroke="#ffe0a8" stroke-width="2.4" stroke-linecap="round" opacity=".95"/></g>${star4(R(56),T(13),.42,'#fff6c4',.9)}${star4(L(28),B(15),.6,'#ffe9a8',.85)}<circle cx="${L(41)}" cy="${B(11)}" r="1.8" fill="#b8f4ff" opacity=".85"/></g>`;
 }
 if(d==='dogePaw')return `${paw(L(30),B(20),.78,'#b67b32',.5)}${paw(R(28),B(15),.56,'#b67b32',.38)}<g transform="rotate(-8 ${L(44)} ${T(16)})"><rect x="${L(33)}" y="${T(5)}" width="21" height="21" rx="4" fill="#e0523d" opacity=".88"/><text x="${L(43.5)}" y="${T(20)}" text-anchor="middle" font-size="13" font-weight="700" fill="#fff8e8" font-family="PingFang SC,sans-serif">保</text></g>${star4(R(44),T(16),.45,'#d49a2a',.65)}`;
 if(d==='sweatMini'){
  const drop=(x,y,s)=>`<path d="M0 -12 C5 -5 8 -1.5 8 2.5 A8 8 0 0 1 -8 2.5 C-8 -1.5 -5 -5 0 -12Z" transform="translate(${x} ${y}) scale(${s})" fill="#6fd2ff" stroke="#2f86bd" stroke-width="1.8"/>`;
  return `${drop(L(28),B(19),1)}${drop(L(44),B(11),.58)}${drop(L(24),T(17),.62)}<g stroke="#9c7a2c" stroke-width="2.2" stroke-linecap="round" opacity=".55"><path d="M${R(46)} ${B(13)} h6"/><path d="M${R(34)} ${B(13)} h6"/><path d="M${R(22)} ${B(13)} h4"/></g>`;
 }
 if(d==='fishBody'){
  const cyT=T(bh*.5),ex=R(36),ey=T(bh*.42);
  return `<g><circle cx="${ex}" cy="${ey}" r="7.6" fill="#fff" stroke="${t.border}" stroke-width="1.6"/><circle cx="${ex+1.5}" cy="${ey}" r="3.7" fill="#124e54"/><circle cx="${ex+2.6}" cy="${ey-1.4}" r="1.3" fill="#fff"/><path d="M${R(15)} ${ey-3} Q${R(7)} ${ey-3} ${R(11)} ${ey} Q${R(7)} ${ey+3} ${R(15)} ${ey+3}" fill="none" stroke="#1f7478" stroke-width="2" stroke-linecap="round"/><path d="M${R(56)} ${T(11)} Q${R(45)} ${cyT} ${R(56)} ${B(11)}" fill="none" stroke="#1f7478" stroke-width="2" stroke-linecap="round" opacity=".5"/><g fill="#ffffff" stroke="#288689" stroke-width="1.2" opacity=".92"><circle cx="${L(24)}" cy="${B(19)}" r="5"/><circle cx="${L(15)}" cy="${T(24)}" r="3.4"/><circle cx="${L(33)}" cy="${T(12)}" r="2.4"/></g></g>`;
 }
 if(d==='melon'){
  const seed=(x,y,a)=>`<path d="M0 -5.5 C3.2 -1.5 3.8 3.2 0 3.2 C-3.8 3.2 -3.2 -1.5 0 -5.5Z" transform="translate(${x} ${y}) rotate(${a})" fill="#2b1d22" opacity=".82"/>`;
  return `<rect x="${mx-4}" y="${topY-2}" width="${bw+8}" height="8" fill="#2e9e5b" opacity=".58"/><rect x="${mx-4}" y="${topY+6}" width="${bw+8}" height="3.2" fill="#c9f5a8" opacity=".85"/><rect x="${mx-4}" y="${B(0)-3.5}" width="${bw+8}" height="4" fill="#2e9e5b" opacity=".45"/>${seed(R(22),T(22),18)}${seed(R(40),T(12),-14)}${seed(R(20),B(13),-8)}${seed(L(22),T(23),-20)}${seed(L(40),T(12),14)}${seed(L(20),B(13),8)}`;
 }
 if(d==='cracks'){
  return `<g fill="none" stroke="#3b577d" stroke-linecap="round" stroke-linejoin="round" opacity=".62"><path d="M${L(2)} ${T(3)} L${L(20)} ${T(15)} L${L(16)} ${T(27)} L${L(36)} ${T(39)}" stroke-width="2"/><path d="M${L(20)} ${T(15)} L${L(44)} ${T(12)}" stroke-width="1.4"/><path d="M${L(20)} ${T(15)} L${L(28)} ${T(29)}" stroke-width="1.3"/><path d="M${L(2)} ${T(3)} L${L(6)} ${T(34)}" stroke-width="1.4"/><path d="M${R(2)} ${B(3)} L${R(22)} ${B(17)} L${R(17)} ${B(29)} L${R(38)} ${B(40)}" stroke-width="2"/><path d="M${R(22)} ${B(17)} L${R(45)} ${B(14)}" stroke-width="1.4"/><path d="M${R(22)} ${B(17)} L${R(30)} ${B(31)}" stroke-width="1.2"/></g>`;
 }
 if(d==='meadow'){
  const daisy=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="#ffffff"><circle cx="0" cy="-5.5" r="3.6"/><circle cx="5.2" cy="-1.7" r="3.6"/><circle cx="3.2" cy="4.4" r="3.6"/><circle cx="-3.2" cy="4.4" r="3.6"/><circle cx="-5.2" cy="-1.7" r="3.6"/><circle cx="0" cy="0" r="3.2" fill="#f6c945"/></g>`;
  return `${daisy(L(26),B(14),1)}${daisy(L(46),B(9),.68)}${daisy(R(28),B(14),.88)}<path d="M${L(14)} ${B(4)} q3 -8 7 -10 M${L(40)} ${B(4)} q4 -7 9 -8 M${R(44)} ${B(4)} q-3 -7 -8 -9" stroke="#4e993c" stroke-width="2" fill="none" stroke-linecap="round" opacity=".65"/><circle cx="${R(28)}" cy="${T(15)}" r="3" fill="#aee9ff" stroke="#5aa7cc" stroke-width="1" opacity=".85"/>`;
 }
 if(d==='boba'){
  const pearl=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#3b2316"/><circle cx="${x-r*.32}" cy="${y-r*.35}" r="${(r*.28).toFixed(1)}" fill="#a97855" opacity=".85"/>`;
  return `<g transform="rotate(-12 ${L(26)} ${T(18)})"><rect x="${L(16)}" y="${T(10)}" width="18" height="17" rx="4" fill="#fff" opacity=".52" stroke="#d9b08a" stroke-width="1.2"/></g><g transform="rotate(9 ${L(46)} ${T(16)})"><rect x="${L(38)}" y="${T(8)}" width="14" height="14" rx="3" fill="#fff" opacity=".42"/></g><path d="M${R(70)} ${B(18)} Q${R(42)} ${B(26)} ${R(14)} ${B(17)}" fill="none" stroke="#b97a44" stroke-width="2" opacity=".38"/>${pearl(R(18),B(11),6)}${pearl(R(31),B(10),6.6)}${pearl(R(44),B(11),5.9)}${pearl(R(57),B(9),5.1)}${pearl(L(13),B(10),5.2)}`;
 }
 if(d==='capySteam'){
  return `<g fill="none" stroke="#ffffff" stroke-linecap="round" opacity=".78"><path d="M${R(24)} ${B(13)} Q${R(18)} ${B(22)} ${R(26)} ${B(31)} T${R(25)} ${B(42)}" stroke-width="2.4"/><path d="M${R(38)} ${B(12)} Q${R(32)} ${B(20)} ${R(40)} ${B(28)}" stroke-width="2"/><path d="M${R(12)} ${B(15)} Q${R(7)} ${B(22)} ${R(13)} ${B(28)}" stroke-width="1.7" opacity=".7"/></g><g transform="rotate(-24 ${L(28)} ${B(17)})"><ellipse cx="${L(28)}" cy="${B(17)}" rx="10" ry="5.5" fill="#58b957" opacity=".85"/><path d="M${L(20)} ${B(17)} H${L(36)}" stroke="#2f7a2e" stroke-width="1.2" opacity=".6"/></g><circle cx="${L(46)}" cy="${B(10)}" r="2.6" fill="#fff" opacity=".65"/>`;
 }
 if(d==='cow'){
  return `<path d="M${L(-6)} ${T(4)} Q${L(22)} ${T(-4)} ${L(31)} ${T(13)} Q${L(39)} ${T(28)} ${L(21)} ${T(29)} Q${L(3)} ${T(31)} ${L(-6)} ${T(19)}Z" fill="#3b3348" opacity=".9"/><path d="M${R(-6)} ${B(2)} Q${R(26)} ${B(-2)} ${R(34)} ${B(15)} Q${R(40)} ${B(29)} ${R(20)} ${B(31)} Q${R(2)} ${B(29)} ${R(-6)} ${B(16)}Z" fill="#3b3348" opacity=".9"/><circle cx="${L(14)}" cy="${B(22)}" r="6.5" fill="#3b3348" opacity=".88"/><g transform="rotate(10 ${L(34)} ${B(14)})"><ellipse cx="${L(34)}" cy="${B(14)}" rx="12.5" ry="8.2" fill="#ffb3c7" stroke="#d97796" stroke-width="1.4"/><ellipse cx="${L(30)}" cy="${B(14)}" rx="2" ry="2.8" fill="#b34d6d"/><ellipse cx="${L(38)}" cy="${B(14)}" rx="2" ry="2.8" fill="#b34d6d"/></g>`;
 }
 if(d==='puppy'){
  return `<path d="M${L(10)} ${B(13)} Q${L(0)} ${B(27)} ${L(13)} ${B(32)}" fill="none" stroke="${t.border}" stroke-width="2.4" stroke-linecap="round"/>${heart(L(23),T(19),.58,'#ff7f9f',.85)}<ellipse cx="${L(16)}" cy="${T(31)}" rx="5.5" ry="3.2" fill="#ffb3c7" opacity=".65"/><ellipse cx="${R(16)}" cy="${T(31)}" rx="5.5" ry="3.2" fill="#ffb3c7" opacity=".65"/>${paw(R(30),B(15),.55,'#232735',.5)}<circle cx="${R(42)}" cy="${T(15)}" r="2.4" fill="#ffd166"/>`;
 }
 if(d==='gummy'){
  const gb=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><circle cx="-8" cy="-11" r="4.4"/><circle cx="8" cy="-11" r="4.4"/><circle cx="0" cy="-5" r="8.6"/><rect x="-8.5" y="1" width="17" height="16" rx="7.5"/><circle cx="-9.5" cy="6" r="4"/><circle cx="9.5" cy="6" r="4"/><circle cx="-5" cy="17" r="4.4"/><circle cx="5" cy="17" r="4.4"/><ellipse cx="0" cy="9" rx="4.6" ry="5.2" fill="#ffffff" opacity=".32"/></g>`;
  return `${gb(R(30),T(22),.88,'#ff8a3d')}${gb(R(48),T(38),.58,'#8a5cf6')}${gb(L(28),B(15),.72,'#f43f7f')}${star4(R(13),T(12),.42,'#ffffff',.95)}${star4(L(46),T(13),.38,'#ffffff',.9)}`;
 }
 if(d==='strawbun'){
  const sx=R(33),sy=T(25);
  return `<g><path d="M${sx} ${sy+14} C${sx-13} ${sy+6} ${sx-15} ${sy-6} ${sx-8} ${sy-10} C${sx-3} ${sy-12} ${sx+3} ${sy-12} ${sx+8} ${sy-10} C${sx+15} ${sy-6} ${sx+13} ${sy+6} ${sx} ${sy+14}Z" fill="#ff4d6d" stroke="#c9234b" stroke-width="1.6"/><path d="M${sx} ${sy-9} L${sx-10} ${sy-15} L${sx-3} ${sy-7} L${sx} ${sy-17} L${sx+3} ${sy-7} L${sx+10} ${sy-15}Z" fill="#46b862" stroke="#2a8a43" stroke-width="1.2" stroke-linejoin="round"/><g fill="#ffe98a"><circle cx="${sx-5}" cy="${sy-2}" r="1.2"/><circle cx="${sx+4}" cy="${sy-2}" r="1.2"/><circle cx="${sx}" cy="${sy+3}" r="1.2"/><circle cx="${sx-5}" cy="${sy+6}" r="1.2"/><circle cx="${sx+5}" cy="${sy+6}" r="1.2"/></g></g><g transform="translate(${L(28)} ${B(14)})" fill="#ff8fb3" stroke="#d94472" stroke-width="1.4" stroke-linejoin="round"><path d="M0 0 L-13 -8 Q-16 0 -13 8Z"/><path d="M0 0 L13 -8 Q16 0 13 8Z"/><circle cx="0" cy="0" r="4.2" fill="#ffd6e5"/></g>${heart(L(47),B(22),.46,'#ff6f95',.75)}<circle cx="${R(52)}" cy="${T(14)}" r="2.4" fill="#fff" opacity=".85"/><circle cx="${L(50)}" cy="${T(15)}" r="2" fill="#fff" opacity=".8"/>`;
 }
 return '';
}
function chamferD(x,y,w,h,c){
 return `M${+(x+c).toFixed(1)} ${+y.toFixed(1)} H${+(x+w-c).toFixed(1)} L${+(x+w).toFixed(1)} ${+(y+c).toFixed(1)} V${+(y+h-c).toFixed(1)} L${+(x+w-c).toFixed(1)} ${+(y+h).toFixed(1)} H${+(x+c).toFixed(1)} L${+x.toFixed(1)} ${+(y+h-c).toFixed(1)} V${+(y+c).toFixed(1)} Z`;
}
function bubbleSplitLines(tx){
 const s=String(tx??'').trim();
 if(!s)return [''];
 if(s.includes('\n'))return s.split('\n').filter((_,i)=>i<3);
 if(s.length<=8)return [s];
 const mid=s.length/2;let best=-1,bestD=1e9;
 for(let i=3;i<s.length-2;i++){const w='，。！？、~～—,.!?'.includes(s[i-1])?-12:0,d=Math.abs(i-mid)+w;if(d<bestD){bestD=d;best=i}}
 const cut=best>0?best:Math.ceil(s.length/2);
 return [s.slice(0,cut),s.slice(cut)];
}
function bubbleTextSvg(tx,x,cy,fs,fill,weight=600){
 const lines=bubbleSplitLines(tx),ff='PingFang SC, Hiragino Sans GB, sans-serif';
 if(lines.length===1)return `<text x="${x}" y="${+(cy+fs*.36).toFixed(1)}" text-anchor="middle" font-family="${ff}" font-size="${fs}" font-weight="${weight}" fill="${fill}">${esc(lines[0])}</text>`;
 const lh=+(fs*1.22).toFixed(1),y0=+(cy-(lines.length-1)*lh/2+fs*.34).toFixed(1);
 return `<text x="${x}" y="${y0}" text-anchor="middle" font-family="${ff}" font-size="${fs}" font-weight="${weight}" fill="${fill}">${lines.map((l,i)=>`<tspan x="${x}" dy="${i?lh:0}">${esc(l)}</tspan>`).join('')}</text>`;
}
function bubbleTopperSvg(kind,cx,topY,border,sw){
 if(kind==='dogeBadge')return `<g transform="rotate(-12 ${cx} ${topY-2})"><path d="M${cx-21} ${topY-8} L${cx-23} ${topY-29} L${cx-6} ${topY-19}Z" fill="#f2b44f" stroke="#5c3d15" stroke-width="${sw}" stroke-linejoin="round"/><path d="M${cx+21} ${topY-8} L${cx+23} ${topY-29} L${cx+6} ${topY-19}Z" fill="#f2b44f" stroke="#5c3d15" stroke-width="${sw}" stroke-linejoin="round"/><path d="M${cx-18} ${topY-12} L${cx-20} ${topY-24} L${cx-10} ${topY-17}Z" fill="#f5a19b"/><path d="M${cx+18} ${topY-12} L${cx+20} ${topY-24} L${cx+10} ${topY-17}Z" fill="#f5a19b"/><ellipse cx="${cx}" cy="${topY-4}" rx="24" ry="21" fill="#f6c45c" stroke="#5c3d15" stroke-width="${sw}"/><path d="M${cx-22} ${topY-3} Q${cx-14} ${topY-8} ${cx-4} ${topY-3} Q${cx} ${topY-1} ${cx+4} ${topY-3} Q${cx+14} ${topY-8} ${cx+22} ${topY-3} Q${cx+22} ${topY+16} ${cx} ${topY+17} Q${cx-22} ${topY+16} ${cx-22} ${topY-3}Z" fill="#fff8ea"/><path d="M${cx-15} ${topY-8} Q${cx-10} ${topY-12} ${cx-5} ${topY-9}" fill="none" stroke="#3d2508" stroke-width="2.3" stroke-linecap="round"/><path d="M${cx+5} ${topY-9} Q${cx+10} ${topY-11} ${cx+15} ${topY-7}" fill="none" stroke="#3d2508" stroke-width="2.3" stroke-linecap="round"/><ellipse cx="${cx-11}" cy="${topY-3}" rx="2.3" ry="1.6" fill="#3d2508"/><ellipse cx="${cx+10}" cy="${topY-2.6}" rx="2.3" ry="1.6" fill="#3d2508"/><ellipse cx="${cx}" cy="${topY+1}" rx="3.4" ry="2.5" fill="#3d2508"/><path d="M${cx-1} ${topY+5} Q${cx+4} ${topY+9} ${cx+10} ${topY+4}" fill="none" stroke="#3d2508" stroke-width="2.2" stroke-linecap="round"/><path d="M${cx+5} ${topY+6.6} L${cx+6.5} ${topY+10} L${cx+8} ${topY+5.6}Z" fill="#fff" stroke="#3d2508" stroke-width=".8"/><ellipse cx="${cx-15}" cy="${topY+2}" rx="4" ry="2.2" fill="#ff9d8a" opacity=".5"/></g>`;
 if(kind==='sweatFace')return `<g transform="translate(${cx} ${topY-2})"><circle r="23" fill="#ffe259" stroke="#b98212" stroke-width="${sw}"/><ellipse cx="-4" cy="-11" rx="13" ry="6.5" fill="#fff7bd" opacity=".6"/><path d="M-14 -3 L-7 0 L-13 4 M14 -3 L7 0 L13 4" fill="none" stroke="#6b4308" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M-9 10 Q-4.5 6.5 0 10 T9 10" fill="none" stroke="#6b4308" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="-15" cy="5" rx="4.2" ry="2.4" fill="#ffad66" opacity=".65"/><ellipse cx="15" cy="5" rx="4.2" ry="2.4" fill="#ffad66" opacity=".65"/><path d="M14 -30 C20 -19 25 -13 25 -7.5 A10 10 0 0 1 5 -7.5 C5 -13 10 -19 14 -30Z" fill="#69d1ff" stroke="#2b82b8" stroke-width="2.2" stroke-linejoin="round"/><path d="M11 -12 C9 -9 9 -6 10 -4.5" fill="none" stroke="#e3f7ff" stroke-width="2.2" stroke-linecap="round"/></g>`;
 if(kind==='sprout')return `<g transform="translate(${cx} ${topY+2})"><path d="M0 4 Q-2 -8 0 -16" stroke="#4ea83e" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M-1 -12 C-16 -11 -23 -23 -19 -29 C-7 -29 -1 -22 -1 -12Z" fill="#6fd45a" stroke="#3d8c2e" stroke-width="2.1" stroke-linejoin="round"/><path d="M1 -14 C15 -18 23 -28 19 -33 C8 -31 2 -24 1 -14Z" fill="#8be36f" stroke="#3d8c2e" stroke-width="2.1" stroke-linejoin="round"/><path d="M-14 -24 L-4 -15 M14 -28 L4 -17" stroke="#3d8c2e" stroke-width="1.4" stroke-linecap="round" opacity=".6"/><circle cx="-13" cy="-24" r="2.4" fill="#c9f2ff" opacity=".95"/></g>`;
 if(kind==='straw')return `<g transform="translate(${cx} ${topY})"><g transform="rotate(14 0 0)"><rect x="-6.5" y="-40" width="13" height="42" rx="4" fill="#ff85b3" stroke="#b63a67" stroke-width="2.3"/><path d="M-6 -28 H6 M-6 -20 H6" stroke="#ffd6e7" stroke-width="3.2"/><rect x="-2.6" y="-37" width="3" height="32" rx="1.5" fill="#fff" opacity=".45"/></g><rect x="-38" y="-5.5" width="76" height="11" rx="5.5" fill="#fff3e2" stroke="#b88250" stroke-width="1.8"/><circle cx="-22" cy="0" r="2.2" fill="#d9a066" opacity=".7"/><circle cx="24" cy="0" r="2.2" fill="#d9a066" opacity=".7"/></g>`;
 if(kind==='orange')return `<g transform="translate(${cx} ${topY})"><path d="M0 -23 C7 -30 17 -28 16 -22 C12 -17 4 -18 0 -23Z" fill="#5cc45a" stroke="#2f8a31" stroke-width="2" stroke-linejoin="round"/><circle cx="0" cy="-11" r="12.5" fill="#ff9f2e" stroke="#a8560d" stroke-width="${sw}"/><ellipse cx="-3.5" cy="-15" rx="4.6" ry="3" fill="#ffd591" opacity=".75"/><circle cx="-7" cy="-7" r="1" fill="#c96b16" opacity=".65"/><circle cx="6" cy="-8" r="1" fill="#c96b16" opacity=".65"/><circle cx="3" cy="-4" r="1" fill="#c96b16" opacity=".65"/></g>`;
 return '';
}
function bubbleQuoteHeight(id){
 const t=bubbleThemeGet(id);
 if(t.shape==='fish')return 120;
 if(t.topper&&t.ears)return 140;
 if(t.topper)return 124;
 if(t.ears==='bunny')return 112;
 if(t.ears)return 112;
 if(t.shape==='cloud'||t.shape==='burst'||t.shape==='note')return 108;
 return 100;
}
function bubbleSvgMarkup(id,tx,W,H,mode){
 const t=bubbleThemeGet(id),gid='bs_'+(++bubbleSvgSeq),shape=t.shape||'round',mx=16,bw=W-mx*2;
 const fontStack='PingFang SC, Hiragino Sans GB, sans-serif';
 const grad=`<defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t.top}"/><stop offset="1" stop-color="${t.bot}"/></linearGradient></defs>`;
 if(shape==='cloud'){
  const y0=H>100?32:22,y1=H-24,h2=y1-y0,X=f=>+(mx+8+bw*f).toFixed(1),Y=f=>+(y0+h2*f).toFixed(1);
  const path=`M${X(.1)} ${Y(1)} C${X(.02)} ${Y(1)} ${X(-.03)} ${Y(.78)} ${X(.04)} ${Y(.64)} C${X(-.04)} ${Y(.42)} ${X(.04)} ${Y(.14)} ${X(.17)} ${Y(.2)} C${X(.2)} ${Y(-.16)} ${X(.4)} ${Y(-.18)} ${X(.45)} ${Y(.08)} C${X(.52)} ${Y(-.22)} ${X(.74)} ${Y(-.18)} ${X(.77)} ${Y(.06)} C${X(.88)} ${Y(-.08)} ${X(1)} ${Y(.12)} ${X(.95)} ${Y(.34)} C${X(1.05)} ${Y(.48)} ${X(1.04)} ${Y(.74)} ${X(.94)} ${Y(.78)} C${X(.99)} ${Y(.94)} ${X(.94)} ${Y(1.02)} ${X(.84)} ${Y(1)} C${X(.66)} ${Y(1.06)} ${X(.5)} ${Y(.96)} ${X(.36)} ${Y(1)} C${X(.26)} ${Y(1.04)} ${X(.18)} ${Y(1)} ${X(.1)} ${Y(1)}Z`;
  const fs=mode==='quote'?17:17,ty=((y0+y1)/2)+fs*.36;
  return `<svg viewBox="0 0 ${W} ${H}" width="100%" height="100%" aria-hidden="true">${grad}<circle cx="${mx+34}" cy="${y1+9}" r="4" fill="${t.bot}" stroke="${t.border}" stroke-width="${t.sw*0.85}"/><circle cx="${mx+22}" cy="${y1+15}" r="2.4" fill="${t.bot}" stroke="${t.border}" stroke-width="${t.sw*0.75}"/><path d="${path}" fill="url(#${gid})" stroke="${t.border}" stroke-width="${t.sw}" stroke-linejoin="round"/>${bubbleDecorSvg(t,mx,y0,bw,h2)}${bubbleTextSvg(tx,W/2,(y0+y1)/2,fs,t.text,600)}</svg>`;
 }
 if(shape==='burst'){
  const x0=18,y0=14,bw2=W-x0*2,bh2=H-y0*2;
  const pts=[[.0,.32],[.13,.26],[.06,.02],[.27,.12],[.32,.0],[.48,.1],[.66,.01],[.7,.13],[.91,.04],[.87,.24],[1,.3],[.9,.46],[1,.62],[.88,.68],[.96,.94],[.75,.86],[.68,1],[.53,.9],[.36,.99],[.32,.86],[.11,.94],[.14,.73],[0,.66],[.1,.5]];
  const poly=pts.map(([px,py])=>(x0+px*bw2).toFixed(1)+','+(y0+py*bh2).toFixed(1)).join(' ');
  const fs=mode==='quote'?17.5:18,ty=y0+bh2/2+fs*.36;
  return `<svg viewBox="0 0 ${W} ${H}" width="100%" height="100%" aria-hidden="true">${grad}<polygon points="${poly}" fill="url(#${gid})" stroke="${t.border}" stroke-width="${t.sw}" stroke-linejoin="round"/><polygon points="${poly}" fill="none" stroke="#ffffff" stroke-width="1.2" opacity=".28" transform="translate(0 3)"/>${bubbleDecorSvg(t,x0,y0,bw2,bh2)}${bubbleTextSvg(tx,W/2,y0+bh2/2,fs,t.text,800)}</svg>`;
 }
 if(shape==='note'){
  const topY=21,bottom=H-18,fh=bottom-topY,fc=14,x1=mx+bw;
  const fs=mode==='quote'?17.5:17.5,ty=topY+fh/2+fs*.36+2;
  const tape=`<g transform="rotate(-4 ${mx+52} ${topY})"><rect x="${mx+22}" y="${topY-9}" width="62" height="17" rx="2" fill="${t.tape||'#f49ab8'}" opacity=".82"/><rect x="${mx+22}" y="${topY-9}" width="62" height="4" fill="#fff" opacity=".35"/></g>`;
  return `<svg viewBox="0 0 ${W} ${H}" width="100%" height="100%" aria-hidden="true">${grad}<path d="M${mx} ${topY} H${x1} V${bottom-fc} L${x1-fc} ${bottom} H${mx}Z" fill="url(#${gid})" stroke="${t.border}" stroke-width="${t.sw}" stroke-linejoin="round"/><path d="M${x1-fc} ${bottom-fc} L${x1} ${bottom-fc} L${x1-fc} ${bottom}Z" fill="#fff" opacity=".65" stroke="${t.border}" stroke-width="${t.sw*0.7}" stroke-linejoin="round"/>${tape}${bubbleDecorSvg(t,mx,topY,bw,fh)}${bubbleTextSvg(tx,W/2,topY+fh/2+2,fs,t.text,600)}</svg>`;
 }
 if(shape==='fish'){
  const topY=22,bottom=H-28,bh=bottom-topY,cy=topY+bh/2,fx0=mx+40,fw=mx+bw-fx0,cx=fx0+fw/2;
  const tail=`<path d="M${fx0+12} ${cy} Q${mx+10} ${cy-28} ${mx+4} ${cy-31} Q${mx+12} ${cy} ${mx+4} ${cy+31} Q${mx+10} ${cy+28} ${fx0+12} ${cy}Z" fill="url(#${gid})" stroke="${t.border}" stroke-width="${t.sw}" stroke-linejoin="round"/>`;
  const dorsal=`<path d="M${cx-34} ${topY+5} Q${cx-28} ${topY-15} ${cx-2} ${topY+2}Z" fill="${t.mid||t.top}" stroke="${t.border}" stroke-width="${t.sw}" stroke-linejoin="round"/>`;
  const bodyEl=attrs=>`<ellipse cx="${cx}" cy="${cy}" rx="${fw/2}" ry="${bh/2}" ${attrs}/>`;
  const clipId=gid+'_fc',clipDef=`<clipPath id="${clipId}">${bodyEl('')}</clipPath>`;
  return `<svg viewBox="0 0 ${W} ${H}" width="100%" height="100%" aria-hidden="true"><defs>${clipDef}</defs>${grad}<circle cx="${mx+bw*.34}" cy="${bottom+9}" r="4.8" fill="${t.top}" stroke="${t.border}" stroke-width="${t.sw*0.75}"/><circle cx="${mx+bw*.27}" cy="${bottom+19}" r="2.8" fill="${t.top}" stroke="${t.border}" stroke-width="${t.sw*0.65}"/>${tail}${dorsal}${bodyEl(`fill="url(#${gid})" stroke="${t.border}" stroke-width="${t.sw}"`)}<g clip-path="url(#${clipId})"><path d="M${fx0+18} ${topY+8} Q${cx} ${topY-4} ${mx+bw-22} ${topY+14}" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity="${t.gloss??0.3}"/>${bubbleDecorSvg(t,fx0,topY,fw,bh)}</g>${bubbleTextSvg(tx,cx-4,cy,(mode==='hero'?15.5:17),t.text,600)}</svg>`;
 }
 const isBunny=t.ears==='bunny',isChamfer=shape==='chamfer';
 const earsH=isBunny?22:((t.ears==='cat'||t.ears==='bear'||t.ears==='cow')?20:(t.ears==='capy'?12:0)),topperH=t.topper?(earsH?24:30):0,topY=isChamfer?16+topperH:15+earsH+topperH,bottom=H-(isBunny?19:(t.topper?21:23)),bh=bottom-topY,sw=t.sw,tp=t.tailPos??.22,tx0=mx+bw*tp,tw=isChamfer?11:14,x1=mx+bw;
 const defsExtra=t.mid?`<stop offset=".52" stop-color="${t.mid}"/>`:'';
 const gradAll=grad.replace('</linearGradient>',defsExtra+'</linearGradient>');
 let ears='';
 if(t.ears==='cat'){const ex=mx+22,rx=mx+bw-58;ears=`<path d="M${ex} ${topY+9} L${ex+8} ${topY-19} L${ex+36} ${topY+1}Z" fill="${t.top}" stroke="${t.border}" stroke-width="${sw}" stroke-linejoin="round"/><path d="M${ex+7} ${topY+4} L${ex+11} ${topY-12} L${ex+28} ${topY+1}Z" fill="${t.innerEar||'#ffb9d1'}"/><path d="M${rx} ${topY+1} L${rx+28} ${topY-19} L${rx+36} ${topY+9}Z" fill="${t.top}" stroke="${t.border}" stroke-width="${sw}" stroke-linejoin="round"/><path d="M${rx+8} ${topY+1} L${rx+25} ${topY-12} L${rx+29} ${topY+4}Z" fill="${t.innerEar||'#ffb9d1'}"/>`}
 else if(t.ears==='bear'){ears=`<circle cx="${mx+32}" cy="${topY+1}" r="18" fill="${t.top}" stroke="${t.border}" stroke-width="${sw}"/><circle cx="${mx+32}" cy="${topY+1}" r="9.5" fill="${t.innerEar||'#f4b8a0'}"/><circle cx="${mx+bw-32}" cy="${topY+1}" r="18" fill="${t.top}" stroke="${t.border}" stroke-width="${sw}"/><circle cx="${mx+bw-32}" cy="${topY+1}" r="9.5" fill="${t.innerEar||'#f4b8a0'}"/>`}
 else if(isBunny){
  const ex=mx+38,rx=mx+bw-38,ic=t.innerEar||'#ffb7d5';
  ears=`<g transform="rotate(-12 ${ex} ${topY})"><rect x="${ex-9.5}" y="${topY-24}" width="19" height="30" rx="9.5" fill="url(#${gid})" stroke="${t.border}" stroke-width="${sw}"/><rect x="${ex-4.5}" y="${topY-17}" width="9" height="19" rx="4.5" fill="${ic}"/></g><g transform="rotate(12 ${rx} ${topY})"><rect x="${rx-9.5}" y="${topY-24}" width="19" height="30" rx="9.5" fill="url(#${gid})" stroke="${t.border}" stroke-width="${sw}"/><rect x="${rx-4.5}" y="${topY-17}" width="9" height="19" rx="4.5" fill="${ic}"/></g>`;
 }
 if(t.ears==='capy'){ears=`<circle cx="${mx+34}" cy="${topY+1}" r="10" fill="#b98c63" stroke="${t.border}" stroke-width="${sw}"/><circle cx="${mx+34}" cy="${topY+1}" r="4.6" fill="#6e482b"/><circle cx="${mx+bw-34}" cy="${topY+1}" r="10" fill="#b98c63" stroke="${t.border}" stroke-width="${sw}"/><circle cx="${mx+bw-34}" cy="${topY+1}" r="4.6" fill="#6e482b"/>`}
 else if(t.ears==='cow'){const ix=t.innerEar||'#ffb3c7';ears=`<ellipse cx="${mx+12}" cy="${topY-3}" rx="13" ry="7.2" transform="rotate(-24 ${mx+12} ${topY-3})" fill="#fff" stroke="${t.border}" stroke-width="${sw}"/><ellipse cx="${mx+11}" cy="${topY-3}" rx="7" ry="3.6" transform="rotate(-24 ${mx+12} ${topY-3})" fill="${ix}"/><ellipse cx="${mx+bw-12}" cy="${topY-3}" rx="13" ry="7.2" transform="rotate(24 ${mx+bw-12} ${topY-3})" fill="#fff" stroke="${t.border}" stroke-width="${sw}"/><ellipse cx="${mx+bw-11}" cy="${topY-3}" rx="7" ry="3.6" transform="rotate(24 ${mx+bw-12} ${topY-3})" fill="${ix}"/><path d="M${mx+44} ${topY+1} Q${mx+37} ${topY-20} ${mx+53} ${topY-21} Q${mx+50} ${topY-8} ${mx+56} ${topY}Z" fill="#fff3d6" stroke="${t.border}" stroke-width="${sw*0.85}" stroke-linejoin="round"/><path d="M${mx+bw-44} ${topY+1} Q${mx+bw-37} ${topY-20} ${mx+bw-53} ${topY-21} Q${mx+bw-50} ${topY-8} ${mx+bw-56} ${topY}Z" fill="#fff3d6" stroke="${t.border}" stroke-width="${sw*0.85}" stroke-linejoin="round"/>`}
 else if(t.ears==='floppy'){ears=`<g transform="rotate(14 ${mx+16} ${topY+4})"><path d="M${mx+18} ${topY-1} C${mx-8} ${topY-10} ${mx-22} ${topY+12} ${mx-19} ${topY+40} C${mx-17} ${topY+58} ${mx+4} ${topY+62} ${mx+12} ${topY+46} C${mx+17} ${topY+32} ${mx+16} ${topY+10} ${mx+18} ${topY-1}Z" fill="#ffffff" stroke="${t.border}" stroke-width="${sw}" stroke-linejoin="round"/><path d="M${mx-6} ${topY+14} C${mx-10} ${topY+26} ${mx-9} ${topY+38} ${mx-5} ${topY+44}" fill="none" stroke="#ffc2d4" stroke-width="4.5" stroke-linecap="round"/></g><g transform="rotate(-14 ${mx+bw-16} ${topY+4})"><path d="M${mx+bw-18} ${topY-1} C${mx+bw+8} ${topY-10} ${mx+bw+22} ${topY+12} ${mx+bw+19} ${topY+40} C${mx+bw+17} ${topY+58} ${mx+bw-4} ${topY+62} ${mx+bw-12} ${topY+46} C${mx+bw-17} ${topY+32} ${mx+bw-16} ${topY+10} ${mx+bw-18} ${topY-1}Z" fill="#ffffff" stroke="${t.border}" stroke-width="${sw}" stroke-linejoin="round"/><path d="M${mx+bw+6} ${topY+14} C${mx+bw+10} ${topY+26} ${mx+bw+9} ${topY+38} ${mx+bw+5} ${topY+44}" fill="none" stroke="#ffc2d4" stroke-width="4.5" stroke-linecap="round"/></g>`}
 const bodyD=isChamfer?chamferD(mx,topY,bw,bh,13):'';
 const bodyShape=attrs=>isChamfer?`<path d="${bodyD}" ${attrs}/>`:`<rect x="${mx}" y="${topY}" width="${bw}" height="${bh}" rx="${t.r}" ${attrs}/>`;
 const glow=t.neon?`${bodyShape(`fill="none" stroke="${t.border}" stroke-width="${sw+10}" stroke-opacity=".14" stroke-linejoin="round" `)}${bodyShape(`fill="none" stroke="${t.border}" stroke-width="${sw+5}" stroke-opacity=".3" stroke-linejoin="round" `)}`:'';
 const ins=+(sw*2+1.4).toFixed(1),innerR=Math.max(2,Math.min(t.r-ins,(bh-2*ins)/2-0.5));
 const innerEl=t.inner?(isChamfer?`<path d="${chamferD(mx+ins,topY+ins,bw-2*ins,bh-2*ins,Math.max(3,13-ins))}" fill="none" stroke="${t.inner}" stroke-width="1.35" opacity=".88" stroke-linejoin="round"/>`:`<rect x="${mx+ins}" y="${topY+ins}" width="${bw-2*ins}" height="${bh-2*ins}" rx="${innerR}" fill="none" stroke="${t.inner}" stroke-width="1.35" opacity=".88"/>`):'';
 const clipId=gid+'_c',clipDef=`<clipPath id="${clipId}">${bodyShape('')}</clipPath>`;
 const fs=mode==='quote'?(bubbleSplitLines(tx).length>1?17:18):(mode==='hero'?16:17.5),cyText=topY+bh/2;
 const topX=t.topper==='dogeBadge'?mx+bw-38:(t.topper==='straw'?mx+bw-66:(t.topper==='sprout'||t.topper==='sweatFace'?mx+40:(t.topper==='orange'?mx+bw*.32:W/2)));
 const topper=t.topper?bubbleTopperSvg(t.topper,topX,topY,t.border,sw):'';
 return `<svg viewBox="0 0 ${W} ${H}" width="100%" height="100%" aria-hidden="true"><defs>${clipDef}</defs>${gradAll}${glow}${ears}${bodyShape(`fill="url(#${gid})" stroke="${t.border}" stroke-width="${sw}" stroke-linejoin="round"`)}<rect x="${tx0-tw+0.5}" y="${bottom-3.5}" width="${(tw-0.5)*2}" height="4.5" fill="url(#${gid})"/><path d="M${tx0-tw-0.8} ${bottom-4.2} L${tx0-tw*.7} ${bottom+14} L${tx0+tw+0.8} ${bottom-4.2}Z" fill="url(#${gid})" stroke="${t.border}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/><path d="M${tx0-tw+0.6} ${bottom-2} H${tx0+tw-0.6}" stroke="${t.bot}" stroke-width="3"/><rect x="${mx+14}" y="${topY+5}" width="${Math.max(20,bw-28)}" height="5.5" rx="2.75" fill="#fff" opacity="${t.gloss??0.32}"/><g clip-path="url(#${clipId})">${bubbleDecorSvg(t,mx,topY,bw,bh)}</g>${innerEl}${topper}${bubbleTextSvg(tx,W/2+(t.textDx??(t.inner?-4:0)),cyText,fs,t.text,600)}</svg>`;
}
function bubbleThemeGet(id){return BUBBLE_THEMES[id]||BUBBLE_THEMES['']}
function shapeOfPreview(t){return t.shape||'round'}
function bubbleSvgArt(id,text){
 const tx=text||BUBBLE_SAMPLES[id]||BUBBLE_SAMPLES[''],t=bubbleThemeGet(id);
 const vh=bubbleQuoteHeight(id),svg=bubbleSvgMarkup(id,tx,320,vh,'preview');
 let minY=0,maxY=vh;
 if(shapeOfPreview(t)==='fish'){minY=10;maxY=vh-28+22}
 else if(shapeOfPreview(t)==='round'){const earsH=t.ears==='bunny'?22:((t.ears==='cat'||t.ears==='bear'||t.ears==='cow')?20:(t.ears==='capy'?12:0)),topperH=t.topper?(earsH?24:30):0,topY=15+earsH+topperH,bottom=vh-(t.ears==='bunny'?19:(t.topper?21:23));minY=topY-(t.topper==='straw'?43:(t.topper?35:(earsH?earsH+4:4)));maxY=bottom+15}
 else return svg;
 return svg.replace(`viewBox="0 0 320 ${vh}"`,`viewBox="0 ${minY} 320 ${maxY-minY}"`);
}
function syncHeroBubble(){
 const el=document.querySelector('.hero-bubble');if(!el)return;
 const id=webBubbleSkin(),q=el.dataset.quote||'今天也一起\n专注学习吧！';
 el.dataset.quote=q;
 const lines=bubbleSplitLines(q),ml=Math.max(...lines.map(l=>l.length));
 const vw=Math.max(210,Math.ceil(ml*17.5+74)),vh=bubbleQuoteHeight(id);
 el.classList.add('svg-bubble');el.style.aspectRatio=`${vw} / ${vh}`;
 el.innerHTML=bubbleSvgMarkup(id,q,vw,vh,'hero');
}
function applyBubbleSkin(){const id=webBubbleSkin(),t=bubbleThemeGet(id),st=document.documentElement.style;st.setProperty('--bt-bg',t.mid?`linear-gradient(180deg,${t.top},${t.mid},${t.bot})`:`linear-gradient(180deg,${t.top},${t.bot})`);st.setProperty('--bt-border',t.border);st.setProperty('--bt-text',t.text);st.setProperty('--bt-tail',t.bot);st.setProperty('--bt-r',t.r+'px');st.setProperty('--bt-sw',t.sw+'px');document.body.dataset.bubbleSkin=id||'classic';if(typeof syncHeroBubble==='function')syncHeroBubble()}
function shopBubbleCard(z){
 const owned=d.inventory.includes(z.id),on=(d.bubbleStyle||'')===z.id;
 return `<article class="panel shop-card bubble-shop-card ${on?'previewed':''}"><div class="bubble-preview-box">${bubbleSvgArt(z.id)}</div><div class="shop-info"><small><span class="bub-tag-pill g-${z.group||'cute'}">${BUBBLE_GROUP_NAMES[z.group]||'软萌可爱'}</span> 软件内 + 桌面</small><h3>${z.name}</h3><p>${z.desc}</p></div><div class="shop-price">${owned?(on?'正在使用':'已收藏'):`✦ ${z.price} 金币`}${isAdmin()?'<small class="mg-free-tag">管理者免费</small>':''}</div><div class="shop-actions">${isAdmin()?(on?'<button class="outline" disabled>使用中</button>':`<button class="primary" data-mgshop="buyEquip" data-value="${esc(z.id)}">${owned?'装备':'购买并装备'}</button>`):(owned?`<button class="${on?'outline':'primary'}" data-action="equip" data-value="${z.id}" ${on?'disabled':''}>${on?'使用中':'装备'}</button>`:`<button class="primary" data-action="buy" data-value="${z.id}" ${d.coins<z.price?'disabled':''}>${d.coins<z.price?'金币不足':'购买并装备'}</button>`)}</div></article>`;
}
function shopBubbleDefaultCard(){
 const on=!(d.bubbleStyle||'');
 return `<article class="panel shop-card bubble-shop-card ${on?'previewed':''}"><div class="bubble-preview-box">${bubbleSvgArt('')}</div><div class="shop-info"><small>默认款 · 免费 · 软件内+桌面</small><h3>经典奶白气泡</h3><p>星屿伴读经典奶白气泡，网页端与桌面伙伴同步使用。</p></div><div class="shop-price">${on?'正在使用':'默认拥有'}</div><div class="shop-actions"><button class="${on?'outline':'primary'}" data-action="equipBubbleDefault" ${on?'disabled':''}>${on?'使用中':'恢复默认'}</button></div></article>`;
}
function showBubbleStudio(){
 const dlg=$('modal');dlg.classList.remove('care-dialog','resource-dialog');dlg.classList.add('bubble-studio-dialog');delete dlg.dataset.resource;delete dlg.dataset.petId;
 const cur=webBubbleSkin(),mix=d.bubbleMix!==false,ownedShop=shopItems.filter(x=>x.kind==='bubble'&&d.inventory.includes(x.id)).length,totalShopBub=shopItems.filter(x=>x.kind==='bubble').length;
 const freeCards=FREE_BUBBLE_IDS.map(id=>{const on=cur===id&&(d.bubbleSkin||'')===id;return `<article class="bub-card ${on?'on':''}"><div class="bub-card-art">${bubbleSvgArt(id)}</div><div class="bub-card-info"><b>${FREE_BUBBLE_META[id][0]}</b><small>${FREE_BUBBLE_META[id][1]}</small></div><button class="${on?'outline':'primary'} full" data-action="bubbleSkinPick" data-value="${id}" ${on?'disabled':''}>${on?'正在使用':'立即换上'}</button></article>`}).join('');
 const shopIds=['',...shopItems.filter(x=>x.kind==='bubble').map(x=>x.id)];
 const shopCards=shopIds.map(id=>{
  if(id===''){const on=!(d.bubbleStyle||'')&&!(d.bubbleSkin||'');return `<article class="bub-card ${on?'on':''}"><div class="bub-card-art">${bubbleSvgArt('')}</div><div class="bub-card-info"><b>经典奶白气泡</b><small>商店默认 · 同步桌面小猫</small></div><button class="${on?'outline':'primary'} full" data-action="bubbleShopUse" data-value="" ${on?'disabled':''}>${on?'正在使用':'使用默认款'}</button></article>`}
  const owned=d.inventory.includes(id),on=cur===id&&!(d.bubbleSkin||''),item=shopItems.find(x=>x.id===id);
  if(isAdmin())return `<article class="bub-card ${on?'on':''}"><div class="bub-card-art">${bubbleSvgArt(id)}</div><div class="bub-card-info"><b>${esc(BUBBLE_NAMES[id]||item.name)}</b><small>${on?'正在使用':(owned?'已拥有 · 同步桌面':'管理者免费获取')}</small></div><button class="${on?'outline':'primary'} full" data-action="bubbleShopUse" data-value="${id}" ${on?'disabled':''}>${on?'正在使用':owned?'装备并同步桌面':'购买并装备'}</button></article>`;
  return `<article class="bub-card ${on?'on':''}"><div class="bub-card-art">${bubbleSvgArt(id)}</div><div class="bub-card-info"><b>${esc(BUBBLE_NAMES[id]||item.name)}</b><small>${owned?(on?'正在使用':'已拥有 · 同步桌面'):`${item.price} 金币 · 未拥有`}</small></div><button class="${owned&&!on?'primary':'outline'} full" data-action="${owned?'bubbleShopUse':'bubbleShopBuy'}" data-value="${id}" ${on||(!owned&&d.coins<item.price)?'disabled':''}>${on?'正在使用':owned?'装备并同步桌面':d.coins<item.price?'金币不足':'购买并装备'}</button></article>`;
 }).join('');
 $('modalContent').innerHTML=`<div class="dialog-hero bub-studio-hero"><div><div class="eyebrow">BUBBLE WARDROBE / 气泡衣橱</div><h2>气泡衣橱</h2><p>13 款全新免费气泡随心换 · 飘屏鸡汤还能开启多彩随机混搭</p></div><button class="dialog-close" data-action="close" aria-label="关闭">×</button></div>
 <div class="bub-studio-body">
  <div class="bub-mix-bar"><div class="bub-mix-left"><span class="bub-mix-ico">${FocusPet3D.iconImg('bubble','px')}</span><div><b>飘屏鸡汤 · 多彩混搭 <em class="bub-tag ${mix?'green':'gray'}">${mix?'已开启':'已关闭'}</em></b><p>${mix?'开启中：每条飘过的鸡汤随机穿一款漂亮气泡（免费新款 + 你已收藏的商店款）。':'关闭中：所有飘屏鸡汤统一使用当前选中的气泡皮肤。'}</p></div></div><button type="button" class="bub-switch ${mix?'on':''}" role="switch" aria-checked="${mix}" data-action="bubbleMixToggle" aria-label="切换飘屏多彩混搭"><i></i></button></div>
  ${bubbleRangePickerHtml('studio')}
  ${bubbleDensityPickerHtml('studio')}
  <div class="bub-sec-head"><h3>免费新款 · 13 款</h3><span>网页内即点即换，作用于伙伴气泡与飘屏（不影响桌面小猫）</span></div>
  <div class="bub-studio-grid">${freeCards}</div>
  <div class="bub-sec-head"><h3>商店精选气泡 · 同步桌面</h3><span>已收藏商店气泡 ${ownedShop}/${totalShopBub} 款 · 装备后软件与桌面小猫一起换</span></div>
  <div class="bub-studio-grid shop-grid">${shopCards}</div>
 </div>`;
 if(!dlg.open)dlg.showModal();
}
$('modal').addEventListener('close',()=>$('modal').classList.remove('bubble-studio-dialog'));

function bubbleQuoteWidth(text,styleId){const t=bubbleThemeGet(styleId),lines=bubbleSplitLines(text),ml=Math.max(...lines.map(l=>l.length));if(t.shape==='fish')return Math.max(310,Math.ceil(ml*18+138));if(t.shape==='cloud'||t.shape==='burst')return Math.max(320,Math.ceil(ml*18+136));return Math.max(290,Math.ceil(ml*18+(t.inner?124:102)))}

let introAutoShown=false;
function introStoreKey(){return 'fpIntroNoMore_'+(user||'anon')}
function getIntroNoMore(){try{return localStorage.getItem(introStoreKey())==='1'}catch{return false}}
function setIntroNoMore(v){try{localStorage.setItem(introStoreKey(),v?'1':'0')}catch{}}
let introTabKey='quick';
function introIcon(ic){return FocusPet3D.iconImg(ic,'px')}
function introTabs(){return [
 ['quick','快速上手','compass'],
 ['focus','专注与签到','clock'],
 ['pet','家园与图鉴','home'],
 ['farm','开心农场','sprout'],
 ['social','好友与排行','friends'],
 ['journal','心得与统计','bubble'],
 ['plan','计划与目标','task'],
 ['bubble','气泡与桌宠','star'],
 ['bag','商店与行囊','shop'],
 ['feedback','意见反馈','bubble']
]}
const INTRO_TAB_META={
 quick:{ico:'star',bg:'#e3f1fd',title:'新手快速上手 · 资源循环与全站导航',desc:'从一次专注出发，串起伙伴养成、农场经营、好友互动与每周奖励的完整旅程。',go:'focus',goLabel:'前往学习页 →'},
 focus:{ico:'clock',bg:'#e8f1ff',title:'专注计时 · 每日签到与共享诗库',desc:'计时模式、资源结算、诗签背诵默写、诗友共创诗库与沉浸天气氛围全说明。',go:'focus',goLabel:'前往专注学习 →'},
 pet:{ico:'home',bg:'#eef6ff',title:'萌宠家园 · 养护成长与八位图鉴',desc:'伙伴四维属性、喂养训练升级、八位伙伴解锁条件与个人主页展示。',go:'room',goLabel:'前往萌宠家园 →'},
 farm:{ico:'sprout',bg:'#e3f1fd',title:'开心农场 · 学习时生长与批量经营',desc:'仅专注学习时作物生长、一键播种收获、铲除返还与全新作物价格体系。',go:'farm',goLabel:'前往开心农场 →'},
 social:{ico:'friends',bg:'#e8f1ff',title:'伙伴社区 · 星座标签、周结奖励与提醒',desc:'伙伴广场、星座与 MBTI 徽章、家园互助、每周 100 金币冠军奖与系统提醒中心。',go:'friends',goLabel:'前往好友页 →'},
 journal:{ico:'bubble',bg:'#eef6ff',title:'每日心得 · 社区互动与学习统计',desc:'心情话题记录、广场互动、专注趋势统计与 CSV / JSON 数据留存。',go:'journal',goLabel:'前往每日心得 →'},
 plan:{ico:'task',bg:'#e4f6ff',title:'学习计划 · 智能导入、8 套模版与打卡',desc:'多格式计划解析、精选模版库、按天独立打卡与每日专注目标管理。',go:'tasks',goLabel:'前往学习计划 →'},
 bubble:{ico:'bubble',bg:'#e8f1ff',title:'气泡衣橱 · 飘屏语录与桌面伙伴',desc:'气泡皮肤、飘屏密度与范围、网页陪伴挂件及桌面伙伴联动。',go:'shop',goLabel:'前往商店选气泡 →'},
 bag:{ico:'shop',bg:'#e3f1fd',title:'萌宠百货 · 新价格、星座背景与主题颜色',desc:'五大分类新价格、十二星座背景同价、界面主题色、居民证与隐私设置。',go:'shop',goLabel:'前往萌宠百货 →'},
 feedback:{ico:'paw',bg:'#eef6ff',title:'意见反馈 · 功能构想、作品共创与采纳回音',desc:'四类反馈渠道、小诗投稿规则，以及意见与作品被采用后的系统提醒说明。',go:'',goLabel:''}
};
function introCard(ic,bg,title,sub,lis,links=''){
 return `<section class="intro-card"><div class="intro-card-h"><span class="intro-ic">${uiPix(INTRO_IC_PIX[ic]||'star')}</span><div><b>${title}</b><small>${sub}</small></div></div><ul class="intro-list">${lis.map(t=>`<li>${t}</li>`).join('')}</ul>${links?`<div class="intro-card-links">${links}</div>`:''}</section>`;
}
function introGoBtn(target,label){return `<button type="button" class="intro-link-pill" data-intro-go="${target}">${label} →</button>`}
function introPanelHtml(key){
 const IC=(c,b,t,s,lis,links)=>introCard(c,b,t,s,lis,links);
 const spBtn=(sp,label)=>`<button type="button" class="intro-link-pill" data-intro-special="${sp}">${label}</button>`;
 const resBtn=(r,label)=>`<button type="button" class="intro-link-pill" data-resource="${r}">${label}</button>`;
 if(key==='quick'){
  const mapPages=[['focus','学习','计时 · 签到 · 诗库'],['room','家园','养护 · 来访足迹'],['farm','农场','学习生长 · 一键经营'],['friends','好友','伙伴广场 · 串门互助'],['rank','排行','积分榜 · 每周总结'],['dex','图鉴','8 位伙伴收集'],['shop','商店','新价格 · 星座背景'],['journal','每日心得','心情 · 话题社区'],['stats','学习统计','趋势 · CSV 导出'],['tasks','计划','导入 · 模版打卡'],['settings','设置','主题色 · 目标 · 隐私']];
  return `<div class="intro-steps-v2">
    <div class="intro-step-v2"><i>1</i><div><b>开始专注</b><small>学习时长推动作物生长并产出资源</small></div></div><em>→</em>
    <div class="intro-step-v2"><i>2</i><div><b>喂养装扮</b><small>用食物、能量与金币照料伙伴、布置舞台</small></div></div><em>→</em>
    <div class="intro-step-v2"><i>3</i><div><b>收获成长</b><small>经营农场、打卡计划、记录心得赢周奖</small></div></div>
   </div>
   <div class="intro-wide-card">${IC('bolt','#e3f1fd','小镇资源的获取与用途','结束并保存专注时统一结算，点击顶栏数值可看对应手册',[
    '<b>金币</b>：有效专注每累计满 <b>1 分钟得 1 金币</b>，不足 1 分钟的零头秒数自动跨次累计；用于买种子袋、服饰、背景、气泡、开垦土地与金币加速。',
    '<b>能量与食物</b>：有效专注每累计 <b>2 分钟得 1 点能量</b>（约 30 点/小时）、每 <b>10 分钟得 1 份食物</b>（约 6 份/小时）；能量用于注入训练，食物用于喂食。',
    '<b>通用种子</b>：每次保存专注至少得 <b>1 粒</b>，并按每满 15 分钟加 1 粒（如 32 分钟得 2 粒），用于农场普通播种。',
    '<b>额外赚币</b>：每日签到得 <b>20 金币</b>；签到后当天 24:00 前默写全对再得 <b>30 金币</b>；每周学习时长冠军再得 <b>100 金币</b>；建议被采纳还可能收到奖励金币。',
    '<b>纯学习赚取</b>：全站无充值入口，所有装扮、种子袋与气泡均可通过学习与农场经营免费获得。'
   ],resBtn('coins','金币手册')+resBtn('energy','能量手册')+resBtn('food','食物手册'))}</div>
   <h4 class="intro-sec-title">全功能导航 · 点击卡片直达对应页面</h4>
   <div class="intro-map-grid">${mapPages.map(([p,t,s])=>`<button type="button" class="intro-map-item" data-intro-go="${p}"><span class="imi-ico">${uiPix(INTRO_MAP_PIX[p]||'star')}</span><b>${t}</b><small>${s}</small><span class="imi-go">进入 →</span></button>`).join('')}</div>
   <p class="intro-note-line">小提示：右上角铃铛是「系统提醒」入口，有新公告、建议采纳、诗被采用或奖励到账时会亮角标并弹出提醒卡；农场作物只在你专注学习时生长。</p>`;
 }
 if(key==='focus')return `<div class="intro-cards">${
  IC('clock','#e8f1ff','专注计时器与保存规则','默认 25 分钟倒计时，也可切换自由正计时',[
   '可选 <b>1–720 分钟</b>倒计时，或切换正计时自由学习；填写科目（≤40 字）并选陪学伙伴，新伙伴在首次保存时领养入住。',
   '<b>暂停 / 继续</b>：暂停期间不计入有效学习时长，农场作物也同步冻结生长。',
   '<b>结束并保存</b>：写入学习记录与排行榜、累计伙伴时长与经验，并结算金币、能量、食物与种子；倒计时模式保存时长封顶目标时长，正计时按实际时长记录。',
   '<b>放弃本次</b>：经二次确认后清空本次计时，不写学习记录、不发放资源；单次不足 1 秒不计入记录。',
   '<b>学习即耕耘</b>：只有计时正在运行且未暂停时农场作物才生长；进入专注会自动开启沉浸计时视图，结束后返回主界面。'
  ],introGoBtn('focus','去学习页开始专注'))}${
  IC('star','#eef6ff','每日签到 · 诗签与默写挑战','每天领一首今日诗签，边背边赚金币',[
   '每天签到得 <b>20 金币</b>（重复签到不重复发币），自动累计连续与累计签到天数，左栏月历可回看历史日期诗签与诗囊回顾。',
   '<b>诗签原文</b>：欣赏完整诗文，支持切换历史诗签阅读。',
   '<b>背诵模式</b>：逐句展开提示或全展开自测，按自己的节奏巩固记忆。',
   '<b>默写挑战</b>：签到后可逐句填空作答，支持提示与偷看辅助；当天 <b>24:00 前</b>整首全对（自动忽略标点与空格）额外得 <b>30 金币</b>。'
  ],spBtn('checkin','打开每日签到'))}${
  IC('dex','#e3f1fd','共享诗库 · 共读诗友共创作品','经典诗词、现代诗与伙伴投稿一站浏览',[
   '签到弹窗切换到「<b>诗库</b>」页签，即可浏览收录的经典古诗、现代诗与「<b>诗友共创</b>」分类作品。',
   '诗库按分类整理，点开篇目即可阅读诗句全文，学习间隙随时可以点开共读。',
   '伙伴在意见反馈中投稿的原创小诗被采用后，会自动收入「诗友共创」分类，并通过系统提醒通知全站伙伴共读。'
  ],spBtn('poemlib','打开诗库')+'<button type="button" class="intro-link-pill" data-fb="open">投稿我的小诗</button>')}${
  IC('chart','#e8f1ff','今日目标与右侧学习助手','进度、计划打卡与近 7 天趋势同屏掌握',[
   '学习页展示今日目标完成百分比、今日计划打卡 x/y、今日专注次数、累计与近 7 天专注时长。',
   '修改每日目标有两处入口：<b>学习页右侧「今日目标」卡点「编辑」</b>弹窗修改，或在<b>设置页「每日目标」卡</b>修改（1–1440 分钟，含 30/60/90/120 分快捷填入）。',
   '右侧近 7 天迷你排行展示前 5 名伙伴，附每日心得快捷入口、好友拜访入口与近 7 天专注柱状图。'
  ],introGoBtn('stats','查看学习统计'))}${
  IC('heart','#eef6ff','学习页伙伴互动','学习间隙摸摸小猫，补充状态',[
   '学习页可直接给当前伙伴<b>喂食、注入能量、玩耍、抚摸</b>，或点「更多养护」做洗澡与休息，抚摸后伙伴会冒泡回应。',
   '点「换气泡」可更换伙伴对话气泡样式；鼓励文案可点「换一句」重新抽取，风格随你在气泡衣橱中的选择同步。',
   '专注进行中仍可查看农场与天气信息，但软件介绍不会在学习中自动弹出打扰。'
  ],introGoBtn('room','去家园看伙伴'))}${
  IC('moon','#e3f1fd','实时天气与像素天气氛围','右上角天气胶囊查看实时天气',[
   '点击右上角<b>天气胶囊</b>打开实时天气窗口，可自动定位或手动设置城市，查看实时温度与天气状况。',
   '像素天气动效支持自动跟随、晴、多云、雨、雪、雷暴、雾或关闭，与像素界面背景联动营造氛围。',
   '天气信息只作界面氛围与展示，不影响专注计时与资源结算。'
  ],spBtn('weather','查看实时天气'))}${
  `</div>`}`;
 if(key==='pet')return `<div class="intro-cards">${
  IC('home','#e8f1ff','萌宠家园总览与专属舞台','一屏掌握所有伙伴的状态与等级',[
   '家园顶部汇总当前<b>伙伴数量、累计陪伴时长与图鉴收集进度（x/8）</b>，并展示专属舞台与主打伙伴。',
   '「换一只」切换舞台展示伙伴，「带它去学习」设为本次专注陪学伙伴并跳转学习页，「打开养护」进入详细养护面板。',
   '每张伙伴卡展示 <b>Lv. 等级、经验进度与饱食度、清洁度、活力、亲密度</b>四项状态数值。'
  ],introGoBtn('room','进入萌宠家园'))}${
  IC('heart','#eef6ff','养护数值与成长经验','喂食、训练、清洁、休息各有分工',[
   '<b>喂食</b>：消耗 1 份食物，获得 <b>+15 XP</b>、饱食度 +20、亲密度 +12；支持「喂食 10 份」批量操作。',
   '<b>注入能量</b>：每消耗 1 点能量获得 <b>+3 XP</b>、亲密度 +2；支持「注入 10 能量」快速升级。',
   '<b>洗澡</b>：清洁度恢复至 100、亲密度 +3；<b>休息</b>：活力恢复至 100；<b>抚摸</b>：亲密度 +2；<b>玩耍</b>：亲密度 +5（活力 -5、清洁 -3）。',
   '<b>等级公式</b>：Lv = 1 + ⌊√(累计 XP / 60)⌋，即 Lv.2 需 60 XP、Lv.3 需 240 XP、Lv.4 需 540 XP，逐级递增。',
   '支持<b>改名（≤16 字）</b>、智能养护提示与最近养护日记；每次保存专注时陪伴伙伴还会自动增加 3 点亲密度。'
  ],introGoBtn('room','去照料伙伴'))}${
  IC('dex','#e3f1fd','八位伙伴图鉴与解锁条件','累计专注分钟与学习次数同时达标即可领养',[
   '<b>雪球</b>：0 分钟 / 0 次（初始可领养）；<b>橘猫大橘</b>：20 分钟 / 2 次；<b>浪人小猫</b>：60 分钟 / 4 次；<b>魔法小猫</b>：120 分钟 / 7 次。',
   '<b>小猫麦麦</b>：180 分钟 / 8 次；<b>灰猫波波</b>：300 分钟 / 12 次；<b>金黄团子</b>：600 分钟 / 20 次；<b>粉猫嘟嘟</b>：900 分钟 / 28 次。',
   '图鉴支持按稀有度排序与筛选、按名字搜索；点进伙伴详情可 <b>360° 拖动旋转、Ctrl + 滚轮缩放、全屏观览</b>模型，模型带有呼吸、眨眼与小动作。'
  ],introGoBtn('dex','打开伙伴图鉴'))}${
  IC('star','#eef6ff','栖息地人气与头像联动','喜欢的伙伴可以带上舞台、陪学或做头像',[
   '图鉴详情展示专属栖息地场景与全服人气排名，支持轻点模型互动。',
   '未领养伙伴可点「领养 TA 并去学习」直接领养，已领养伙伴可点「带 TA 去学习」设为陪学伙伴。',
   '个人头像可选择这 <b>8 位伙伴的形象</b>，或上传本地图片，也可一键恢复默认；个人头像与伙伴形象彼此独立。'
  ],introGoBtn('dex','去图鉴挑选伙伴'))}${
  IC('friends','#e8f1ff','来访记录与家园足迹','好友的每一次互动都有迹可循',[
   '家园记录好友来访赠送祝福、帮忙浇水、采摘作物的来访人、时间与内容（保留最近记录供回看）。',
   '想回访好友时，可从家园来访记录或好友页直接进入对方公开家园串门。',
   '家园内还可直接前往农场经营或打开伙伴衣橱换装。'
  ],introGoBtn('room','查看家园来访记录'))}${
  IC('task','#e3f1fd','个人主页与身份标签','打造属于你的小镇名片',[
   '「我的个人主页」展示头像、个性签名、星座、MBTI、个性标签、心得帖子与学习数据；其他伙伴点击你的头像看到的也是这一页。',
   '点「编辑资料」可修改头像、签名、性别、生日、星座、MBTI、地区与个性标签，保存后即时同步到排行与社区。'
  ],spBtn('profilePage','打开我的个人主页')+spBtn('profileEdit','编辑个人资料'))}${
  `</div>`}`;
 if(key==='farm')return `<div class="intro-cards">${
  IC('sprout','#e3f1fd','仅学习时生长 · 作物生长核心规则','你的每一分钟专注，都是作物的养分',[
   '<b>只有专注学习进行中且未暂停时，作物才会生长</b>。未开始专注、暂停、结束或放弃专注期间，未成熟作物的生长进度与剩余学习时长完全冻结保留。',
   '恢复专注后，所有未成熟作物从上次冻结的进度<b>接着生长</b>，挂时间不会让作物提前成熟。',
   '<b>已成熟作物不受影响</b>：一旦成熟会一直保持可收获状态，可随时回来收进仓库。',
   '农场顶部状态胶囊实时显示「<b>专注进行中 · 作物正在生长</b>」或「<b>未在专注学习 · 作物生长已暂停（进度保留）</b>」；未成熟地块标签同步提示「生长已暂停」，点开作物面板可查看剩余学习时长与实时生长状态。'
  ],introGoBtn('farm','查看农场生长状态'))}${
  IC('task','#eef6ff','一键播种与一键收获','批量打理土地，省去逐块点击',[
   '<b>一键播种</b>：只填入当前空地块，已有作物不动。优先消耗背包里的<b>专属种子袋</b>并轮换品种尽量播得多样；袋子用完后用<b>通用种子粒</b>继续搭配不同品种（按品种轮转，不自动种 0 粒消耗的幸运草）。',
   '<b>不自动花金币买种</b>：种子袋与通用种子都不足时，剩余空地块保持空闲；工具条下方实时显示种子袋袋数与通用种子粒数。',
   '<b>一键收获</b>：一次收下所有已成熟地块的作物放入仓库，<b>不自动出售</b>；按钮上实时标注当前成熟地块数量。',
   '收获入仓后在下方「农产品仓库」出售换金币；没有可收作物时也会给出友好提示，不报错。'
  ],introGoBtn('farm','去试用一键播种收获'))}${
  IC('pumpkin','#e8f1ff','铲除作物与仓库出售','不想种的作物可以清掉重种',[
   '点开任意<b>未成熟地块</b>的作物面板，底部有「<b>铲除作物</b>」按钮，二次确认后立即清空该地块。',
   '<b>铲除返还</b>：返还约为种子袋买价 30% 的金币，且<b>严格低于买价</b>（如胡萝卜袋买价 15 返 4、火龙果袋买价 135 返 40）；幸运草等免费作物返 0 金币。',
   '铲除的作物<b>不会进入仓库且不可恢复</b>，铲除后空出的地块可立即重新播种。',
   '仓库支持单品种「<b>卖1个</b>」「<b>全卖</b>」，以及右上角「<b>全部出售</b>」一键清空全部品种并按总售价结算金币（有二次确认）。'
  ],introGoBtn('farm','查看作物与仓库'))}${
  IC('shop','#e3f1fd','12 种作物时长与全新价格表','袋装买种再售卖净赚更高，高阶作物回报更丰厚',[
   '<b>幸运草</b>：15 分 · 袋 5（无需袋免费种）· 卖 1（2 份 2）；<b>胡萝卜</b>：20 分 · 袋 15 · 卖 11（2 份 22，净赚 7）；<b>向日葵</b>：30 分 · 袋 22 · 卖 15（2 份 30，净赚 8）。',
   '<b>蓝莓</b>：40 分 · 袋 30 · 卖 20（2 份 40，净赚 10）；<b>番茄</b>：45 分 · 袋 38 · 卖 25（2 份 50，净赚 12）；<b>甜玉米</b>：50 分 · 袋 42 · 卖 28（2 份 56，净赚 14）。',
   '<b>草莓</b>：60 分 · 袋 54 · 卖 36（2 份 72，净赚 18）；<b>水蜜桃</b>：75 分 · 袋 68 · 卖 45（2 份 90，净赚 22）；<b>紫葡萄</b>：90 分 · 袋 84 · 卖 56（2 份 112，净赚 28）。',
   '<b>大西瓜</b>：105 分 · 袋 100 · 卖 66（2 份 132，净赚 32）；<b>金南瓜</b>：120 分 · 袋 115 · 卖 76（2 份 152，净赚 37）；<b>火龙果</b>：150 分 · 袋 135 · 卖 90（2 份 180，净赚 45）。',
   '普通单块播种有对应种子袋优先扣 1 袋，无袋时扣通用种子（依次为 0/1/1/2/2/2/2/3/3/4/3/4 粒）；常规每块收获 2 份（被好友偷过的按保底减少），售价均为上调后的新价格。'
  ],introGoBtn('shop','去商店买种子袋'))}${
  IC('gear','#eef6ff','土地开垦与金币加速','最多开垦 24 块地，急用时可用金币缩短学习时长',[
   '初始拥有 <b>3 块土地</b>；第 4 块开垦费 <b>50 金币</b>，第 5 块 <b>75 金币</b>，之后每多开垦一块递增 25 金币，上限 <b>24 块</b>。',
   '点开未成熟作物可点「<b>加速15分</b>」或「<b>立即成熟</b>」，按缩短的学习时长以 <b>2 分钟 1 金币</b>折算（向上取整、最少 1 金币）。',
   '加速直接扣减作物所需的学习时长；未在专注时加速后，剩余部分仍保持冻结直到下次学习。',
   '好友来家园帮忙<b>浇水</b>可让未成熟作物所需学习时长缩短 5 分钟（每块作物限浇一次）。'
  ],introGoBtn('farm','去开垦新土地'))}${
  IC('star','#eef6ff','农场场景互动与分身衣橱','在农田里拖动你的专属分身与小猫',[
   '按住小人或小猫可直接拖到农田土壤或草地上摆放；点草地或小径分身会自动走过去，按住空白处可拖动漫游视角。',
   '轻点分身可切换 <b>16 型 MBTI 专属形象</b>；右上角「衣橱」或农场横幅「我的分身」随时打开分身衣橱。',
   '分身衣橱含 <b>6 款角色形象</b>（0 / 180 / 180 / 260 / 280 / 320 金币）、<b>8 款服装</b>（0 / 120 / 140 / 150 / 260 / 280 / 320 / 420 金币）与 <b>8 款头饰选项</b>（含不戴帽子与免费草帽，付费款 90–260 金币）。',
   '购买前支持预览叠穿效果，确认购买后自动穿戴、买过的单品随时免费更换；还可点击预览挥手、跳舞、比心、撒花互动动作。'
  ],introGoBtn('farm','去农场打开分身衣橱'))}${
  `</div>`}`;
 if(key==='social')return `<div class="intro-cards">${
  IC('friends','#e8f1ff','伙伴广场与好友名录','发现正在努力的伙伴，扩展你的学习圈子',[
   '好友页顶部「<b>伙伴广场</b>」展示本服务器公开伙伴与好友的实时状态：专注中、在线中、休息中，并显示今日专注分钟数与伙伴数。',
   '支持按<b>昵称或 8 位专属 ID</b>搜索伙伴，也可一键复制自己的专属 ID 发给朋友精准互加。',
   '下方「<b>好友名录与添加</b>」支持按昵称搜索并发送好友申请；收到申请可同意，已是好友可串门或解除，发出的申请可取消。',
   '好友关系互相确认后，即可互相进入家园拜访与每日互助。'
  ],introGoBtn('friends','去伙伴广场看看'))}${
  IC('star','#eef6ff','星座与 MBTI 标签展示','在排行与好友页亮出你的专属性格徽章',[
   '在「编辑个人资料」中填写<b>生日</b>会自动计算十二星座（未填生日也可手动选择星座），并可选择 <b>16 型 MBTI</b> 人格类型。',
   '设置后，你的星座与 MBTI 徽章会出现在<b>学习排行前三名领奖台、排行列表、伙伴广场卡片和好友列表</b>中。',
   '他人设置后你同样能看到他们的标签；未设置的项目不显示空占位，随时修改资料即可更新。'
  ],spBtn('profileEdit','去设置星座与 MBTI')+introGoBtn('rank','去看排行榜'))}${
  IC('home','#e3f1fd','家园拜访与每日互助规则','仅限互相确认且公开家园的好友串门',[
   '进入好友家园需满足两个条件：<b>双方已是互相确认的好友</b>，且对方开启了「公开排行及好友拜访」。',
   '<b>赠送祝福</b>：给指定伙伴送上祝福，其亲密度 <b>+5</b>；<b>帮忙浇水</b>：让一块未成熟且未浇过水的作物所需学习时长 <b>缩短 5 分钟</b>（每块作物限浇 1 次）。',
   '<b>采摘偷菜</b>：可从已成熟且未被偷满的地块摘走 <b>1 份</b>放入自己仓库；每块地最多被偷 2 次，原主人每块地保底收获（常规 2 份的地保底收 1 份）。',
   '<b>每日次数</b>：对同一位好友，祝福、浇水、偷菜<b>每天每种各限 1 次</b>；打开他人家园时会同步最新生长状态。'
  ],introGoBtn('friends','去好友家园串门'))}${
  IC('trophy','#eef6ff','学习排行榜积分规则','专注时长与规划打卡共同计分',[
   '<b>积分公式</b>：有效专注每满 <b>1 分钟积 1 分</b>，每完整打卡完成一份学习规划额外 <b>+50 分</b>（同一规划每天限加一次）。',
   '支持「<b>累计榜</b>」与「<b>近 7 天</b>」两个周期切换；前三名以领奖台卡片展示，其余进入积分榜列表，本人行标注「我」。',
   '顶部「我的当前积分」卡展示你的积分与数据；开启隐私保护的伙伴不在他人榜单中公开显示（本人仍可见自己）。'
  ],introGoBtn('rank','打开学习风云榜'))}${
  IC('chart','#e3f1fd','每周学习排名总结与冠军奖励','每周一次总结，周冠军多得 100 金币',[
   '排行榜顶部「<b>每周学习排名总结</b>」卡分为「上周排名回顾」与「本周实时进度」两栏。',
   '上周栏展示上一自然周的<b>日期范围、参与人数、全站总时长、冠军与公开前 3 名</b>；本周栏展示<b>本周时间范围、我的本周专注时长、当前名次、参与人数与公开前 3</b>。',
   '<b>奖励规则</b>：每周一自动结算上一自然周专注总时长，<b>周冠军额外获得 100 金币</b>直接发到本人账户，同时收到「奖励到账」个人通知，全站伙伴收到每周总结广播。',
   '开启隐私保护的伙伴照常参与统计与发奖，仅昵称不公开展示（显示为「一位开启隐私保护的伙伴」）。'
  ],introGoBtn('rank','查看周总结卡'))}${
  IC('bubble','#eef6ff','系统提醒中心与实时提醒卡','重要更新与奖励到账，一条都不错过',[
   '登录后右上角天气胶囊旁出现<b>铃铛按钮与未读角标</b>，点击即可打开「系统提醒中心」。',
   '收到新提醒时，屏幕右上角会短暂弹出<b>非模态提醒小卡片</b>（不遮挡你正在看的窗口），可点「查看详情」进入提醒中心或「知道了」标为已读；12 秒无操作自动收起。',
   '提醒中心支持<b>单条标为已读、全部标为已读</b>；有未读意见回复时顶部会出现直达反馈记录入口。',
   '通知类型涵盖：<b>功能更新</b>（版本更新、诗库新收录、每周总结）、<b>采纳通知</b>（你的意见被采纳更新、你的诗被采用收入诗库）、<b>奖励到账</b>（周冠军 100 金币、建议采纳奖励金币等）。'
  ],spBtn('notices','打开系统提醒中心'))}${
  `</div>`}`;
 if(key==='journal')return `<div class="intro-cards">${
  IC('bubble','#eef6ff','撰写每日心得','记录今天的心情、收获与复盘',[
   '提供 <b>6 种心情</b>可选：充实、平静、开心、加油、疲惫、治愈；另有 <b>8 个预设话题</b>，每篇最多选 <b>3 个</b>话题标签。',
   '正文最多 <b>500 字</b>；支持在日历中选择历史日期<b>补写</b>过去的心得。',
   '同一天再次发布属于<b>更新当天内容</b>，保留原有的点赞与评论不丢失；左栏显示连续写作天数与日历标记。'
  ],introGoBtn('journal','写一篇今日心得'))}${
  IC('friends','#e8f1ff','心得广场与互动','看看伙伴们的学习日常，互相打气',[
   '支持「<b>广场 / 只看我的</b>」切换，以及按话题标签与具体日期筛选；右侧有话题榜与心得日历。',
   '每条心得可<b>点赞、发表评论、删除自己的评论</b>；本人发布的帖子支持编辑与删除。',
   '列表支持「加载更多」翻页浏览；点击对方头像可进入对方的个人主页查看公开资料。'
  ],introGoBtn('journal','逛心得广场'))}${
  IC('chart','#e3f1fd','学习统计与趋势','把每一次专注变成清晰的数据',[
   '汇总展示<b>累计专注时长、完成次数、坚持天数</b>等核心指标与近期学习概览。',
   '<b>近 7 天趋势</b>柱状图直观展示最近一周的专注起伏与日均情况，帮助你调整学习节奏。',
   '下方按日期分组列出详细专注记录，支持「<b>全部 / 今天 / 近 7 天</b>」快捷筛选与展开更多历史记录。'
  ],introGoBtn('stats','查看学习统计'))}${
  IC('gear','#eef6ff','数据导出与备份','学习成果随时留存到本地',[
   '统计页与设置页均可导出 <b>CSV 学习记录</b>，可直接用表格软件打开分析。',
   '设置页「数据导出」还可下载 <b>JSON 完整个人备份</b>，包含伙伴、仓库、装扮与学习记录等存档信息。',
   '导出的备份文件用于个人留存纪念与查阅，不能直接重新导入排行榜。'
  ],introGoBtn('settings','去设置页导出数据'))}${
  `</div>`}`;
 if(key==='plan')return `<div class="intro-cards">${
  IC('task','#e3f1fd','计划导入与粘贴生成','把文件或文本里的计划自动整理成时间轴',[
   '支持 <b>.md / .markdown / .txt / .docx</b> 格式文件，单文件不超过 <b>4MB</b>，可拖拽上传或点击选择文件。',
   '也可直接在输入框<b>粘贴计划文本</b>；自动识别表格、时间段区间与列表项并解析成结构化规划。',
   '提供「<b>下载导入模板</b>」「载入示例规划」与「整理成规划图」工具；导入新规划<b>不会删除旧规划</b>，多份规划可随时切换、改标题或删除。'
  ],introGoBtn('tasks','导入我的计划'))}${
  IC('star','#eef6ff','规划模版库 · 8 套精选','内置多场景模版，一键生成自己的规划',[
   '模版库精选 <b>8 套规划模版</b>（如期末冲刺等场景），所有用户均可直接选用。',
   '每套模版支持<b>先展开预览详细表格</b>再决定是否使用，看清时间安排后一键生成个人规划。',
   '重复点击选用同一模版只会切换到对应规划，<b>不会重复导入</b>产生冗余副本；生成后仍可自由增改条目。'
  ],introGoBtn('tasks','逛规划模版库'))}${
  IC('clock','#e8f1ff','时间视图与按天打卡','可视化今日节奏，逐项完成打卡',[
   '顶部展示分类时间分布条与图例，并自动定位当前时段，一眼看清接下来该做什么。',
   '提供「<b>当前重点 / 全部时间轴 / 未打卡</b>」三种视图筛选；支持「前一天 / 后一天 / 今天」切换查看日期，<b>每天的打卡状态独立记录</b>。',
   '规划内单个条目支持新增、修改与删除；「<b>全部打卡完成</b>」会触发庆祝彩蛋，并为学习排行贡献 <b>+50 分</b>（每份规划每天限一次）。'
  ],introGoBtn('tasks','去打卡今日计划'))}${
  IC('chart','#eef6ff','每日专注目标管理','设一个刚刚好的每日目标',[
   '每日目标支持 <b>1–1440 分钟</b>整数，提供 <b>30 / 60 / 90 / 120 分</b>四档快捷填入，保存后生效。',
   '修改入口有两处：<b>学习页</b>右侧「今日目标」卡点「编辑」弹窗修改，或在<b>设置页</b>「每日目标」卡修改。',
   '设置后，学习页进度条、商店页「今日专注赚币」进度与统计页都会按同一目标展示完成百分比。'
  ],introGoBtn('settings','去设置每日目标'))}${
  `</div>`}`;
 if(key==='bubble')return `<div class="intro-cards">${
  IC('bubble','#e4f6ff','气泡皮肤与衣橱','给伙伴的对话气泡换上喜欢的皮肤',[
   '衣橱内提供 <b>13 款免费气泡</b>与经典默认款，无需购买即可随时更换；商店另有 3 组共 <b>28 款</b>主题气泡（软萌可爱 15 款、搞怪有梗 6 款、颜值典藏 7 款，价格 120–670 金币）。',
   '换好后，网页端伙伴对话气泡与飘屏语录立即应用新皮肤；商店款气泡装备后还可同步至桌面伙伴气泡。',
   '预览不影响已装备皮肤，确认使用后自动保存到账号。'
  ],spBtn('studio','打开气泡衣橱'))}${
  IC('star','#eef6ff','飘屏语录与密度范围','让鼓励的话按舒服的节奏出现',[
   '支持开启或关闭<b>多彩混搭</b>（多款气泡皮肤混合飘过），也能只用当前选定的一款皮肤。',
   '<b>飘过范围</b>可选「全屏」或「只在最上方」，避免遮挡阅读与答题区域。',
   '<b>飘屏密度</b>三档可调：稀疏（同屏不超 2 条）、适中（不超 4 条，默认）、密集（不超 7 条），也可彻底关闭飘屏；设置自动保存到账号。',
   '飘屏气泡支持按住拖动摆放位置；设置页「飘屏气泡设置」卡与气泡衣橱内都可调整。'
  ],introGoBtn('settings','去设置飘屏参数'))}${
  IC('home','#e3f1fd','网页陪伴挂件','右下角的小家伙陪你学习',[
   '网页右下角常驻陪伴挂件，<b>按住可拖动摆位</b>并记忆位置。',
   '<b>单击摸头</b>触发伙伴对话，<b>双击</b>跳舞互动；平时会自动散步、小憩、跳舞或冒泡语录。',
   '挂件面板可切换陪伴伙伴、打开换装、管理桌面伙伴，轻量陪伴不占学习空间。'
  ],introGoBtn('room','去家园看更多伙伴'))}${
  IC('paw','#e8f1ff','桌面伙伴（macOS 桌面端）','跳出浏览器，悬浮在桌面陪你专注',[
   '开启后桌面出现悬浮像素伙伴，自动同步你的<b>伙伴形象装扮、专注倒计时状态与商店款气泡</b>。',
   '<b>单击或双击摸头</b>都会给出回应（双击不会弹开网页窗口）；按住可自由拖动桌面位置。',
   '右键菜单可快速<b>切换伙伴、换装、散步、跳舞、小憩、开启「陪我专注」（25 / 45 分钟）或退出</b>桌面伙伴。',
   '通过网页挂件面板即可开启或收回桌面伙伴；关闭桌面伙伴不会影响网页端任何功能与数据。'
  ],introGoBtn('room','回萌宠家园'))}${
  `</div>`}`;
 if(key==='bag')return `<div class="intro-cards">${
  IC('shop','#e3f1fd','萌宠百货五大分类与新价格','所有商品均用学习金币兑换，无充值',[
   '<b>服装</b> 82 款（150–325 金币）、<b>饰品</b> 44 款（110–160 金币）、<b>背景</b> 28 款（100–600 金币）、<b>农作物种子袋</b> 12 款（5–135 金币）、<b>气泡</b> 28 款（120–670 金币，另有免费气泡）。',
   '部分服装与饰品有<b>伙伴品种或等级限制</b>（商品卡片标注所需 Lv.），购买或试穿前会自动提示是否满足条件，试衣间只显示当前伙伴可穿的款式。',
   '支持<b>免费试穿</b>（服装/饰品/背景可叠穿预览）、未领养伙伴用<b>试穿样模</b>预览、「<b>我的收藏</b>」筛选已购商品、「取消全部试穿」一键还原。',
   '点「试穿」只改预览，点「装备」才保存到伙伴身上；商店顶部钱包卡可查看金币余额与今日目标赚币进度。'
  ],introGoBtn('shop','去萌宠百货逛逛'))}${
  IC('star','#eef6ff','十二星座专属背景 · 统一同价 500','12 款星座背景全部 500 金币，喜欢哪款选哪款',[
   '商店切换到「背景」分类后，可用「<b>全部背景 / 十二星座 / 经典背景</b>」分组标签快速筛选。',
   '<b>十二星座系列 12 款统一售价 500 金币</b>：白羊座·星焰草野、金牛座·星穗田园、双子座·双星幻湖、巨蟹座·月汐海岸、狮子座·曜阳王庭、处女座·星芒麦浪。',
   '另有：天秤座·衡星镜湖、天蝎座·冥夜晶谷、射手座·流星雪原、摩羯座·星巅冰峰、水瓶座·极光星瓶、双鱼座·星海双游，定价完全一致。',
   '16 款经典像素场景背景售价在 <b>100–600 金币</b>之间；买到的背景可设为<b>伙伴舞台背景</b>，也可应用到全站或单个页面的像素界面底面。'
  ],introGoBtn('shop','去挑选星座背景'))}${
  IC('gear','#e8f1ff','界面主题颜色自定义','15 款预设色 + 自定义取色，外框随心换',[
   '设置页「<b>主题颜色</b>」卡内置 <b>15 款预设色</b>：经典蓝白、深海蓝、晴空蓝、松石青、翡翠绿、森野绿、琥珀黄、暖橙、珊瑚红、莓果红、樱花粉、紫藤、葡萄紫、靛青紫、岩石灰蓝，也可点自定义色板自由取色。',
   '主题色作用于<b>界面外框、边框、阴影、横幅外框与徽章</b>等装饰层，同时自动搭配对比度清晰的文字颜色，白色卡片内底保持干净清爽。',
   '颜色保存在当前浏览器中，刷新后依然生效；点「<b>还原默认值</b>」或选「经典蓝白」即可恢复默认蓝白配色。'
  ],introGoBtn('settings','去选择主题颜色'))}${
  IC('paw','#eef6ff','小镇居民证与资料编辑','专属 8 位 ID，完善你的社区形象',[
   '点击右上角<b>头像</b>打开「小镇居民证」：查看并一键复制 <b>8 位专属 ID</b>、累计专注分钟数、完成次数与伙伴数量，上传图片头像或换伙伴头像。',
   '点「编辑资料」还可设置<b>个性签名（≤60 字）</b>、性别、生日（自动推算星座）、12 星座、16 型 MBTI 与地区。',
   '<b>个性标签</b>：最多 <b>4 个</b>、每个不超过 <b>8 字</b>（内置常用标签可一键点选，也可自定义输入），保存后展示在个人主页昵称下方。'
  ],spBtn('profile','打开小镇居民证')+spBtn('profileEdit','编辑个人资料'))}${
  IC('moon','#e3f1fd','隐私保护与像素试衣间','决定谁能看到你，独立空间慢慢试装',[
   '设置页「<b>公开排行及好友拜访</b>」开关：开启时好友可来你的农场浇水互动；关闭后其他伙伴的排行、搜索与伙伴广场不再展示你，他人也不能进入你的家园拜访。',
   '每周学习排名结算与奖励发放不受隐私开关影响，只是昵称不会公开公示。',
   '「试衣间 ↗」会在新标签页打开独立的<b>像素试衣间</b>页面，支持自由搭配模型服装与预览。'
  ],spBtn('fitting','在新标签页打开试衣间')+introGoBtn('settings','查看隐私开关'))}${
  IC('chart','#eef6ff','自动保存、背景与数据备份','数据实时落库，换设备登录不丢失',[
   '学习、养成、购物、农场与资料修改都会<b>实时自动保存</b>到服务器账号数据库，无需手动存档。',
   '设置页「界面与舞台背景」支持开关本页像素背景、全部跟随今日天幕或全部关闭，也可把伙伴舞台背景设为「每日天幕」或「我的背景」。',
   '「数据导出」支持下载 <b>JSON 完整个人备份</b>与 <b>CSV 学习记录</b>；侧栏底部可执行<b>退出登录</b>，专属 ID 与意见反馈入口集中在设置页底部。'
  ],introGoBtn('settings','前往设置页'))}${
  `</div>`}`;
 if(key==='feedback')return `<div class="intro-cards t46-odd-last">${
  IC('task','#e3f1fd','四类意见与作品呈递渠道','站内直达窗口，想法与作品都能投递',[
   '「意见反馈」窗口共开放 <b>4 类呈递类型</b>：<b>功能构想</b>（功能玩法、界面布局与使用体验建议）、<b>新伙伴建模</b>（新伙伴形象、性格与设定构想）、<b>建模参考</b>（素材、风格与图稿参考）、<b>小诗投稿</b>（原创诗歌）。',
   '前三类可填写标题与详细正文，并可附<b>选填参考链接</b>（http/https 开头，最长 300 字）。',
   '<b>小诗投稿格式</b>：诗题不超过 40 字、署名不超过 30 字、体裁选<b>古典诗词或现代诗</b>，正文<b>每行一句共 2–40 句</b>、单句不超过 80 字。',
   '<b>私密阅览规则</b>：你提交的反馈内容只供审阅处理，不会公开展示在每日心得、广场或好友动态中，其他普通伙伴无法查看你的投稿原文。'
  ],'<button type="button" class="intro-link-pill" data-fb="open">打开意见反馈窗口</button>')}${
  IC('bubble','#eef6ff','回复查看、采纳通知与更新提醒','你的建议被采纳后，全站都会知道',[
   '反馈窗口底部「<b>我的近期呈递记录</b>」可随时查看每条的审阅状态与回复内容；有未读回复时「意见反馈」按钮上会出现未读数字角标，展开阅读后自动标为已读。',
   '<b>意见被采纳并更新</b>：全站伙伴收到<b>功能更新公告</b>（说明本次改了哪些内容）；建议提出者额外收到「<b>你的意见已被采纳并更新</b>」定向通知。若附带了金币奖励，奖励直接发到提出者账户并收到<b>奖励到账提醒</b>。',
   '<b>小诗被采用</b>：作品收入全站共享诗库「<b>诗友共创</b>」分类，全站收到诗库更新通知，作者本人另收「<b>你的诗已被采用并收入诗库</b>」专属通知；重复操作不会重复推送。',
   '以上通知都会进入右上角铃铛的<b>系统提醒中心</b>并累计未读角标，随时可以回看历史通知详情。'
  ],spBtn('notices','打开系统提醒中心'))}${
  IC('star','#e8f1ff','邮件投递渠道 · 适合长篇建议与附件','邮箱：bukao660bugaiming@qq.com',[
   '官方联络邮箱：<b>bukao660bugaiming@qq.com</b>。建议在邮件标题注明「星屿伴读 · 意见与建议」及类别（功能构想 / 新伙伴建模 / 建模参考）。',
   '邮件渠道特别适合投递<b>长篇功能构想、详细策划案、多张参考图或图稿压缩包</b>等不便粘贴进网页表单的素材。',
   '请尽量在邮件中写清你的<b>昵称或 8 位专属 ID</b>，方便后续回复与沟通；简短想法直接走上方「意见反馈」窗口即可。'
  ],'<button type="button" class="intro-link-pill" data-fb="copyEmail">复制邮箱</button><a class="intro-link-pill t46-mail-link" href="mailto:bukao660bugaiming@qq.com">写邮件</a>')}${
  `</div>`}`;
 return '';
}
function renderIntroDialogBody(){
 const tabs=introTabs();if(!tabs.some(t=>t[0]===introTabKey))introTabKey='quick';
 const meta=INTRO_TAB_META[introTabKey];
 $('introDialogBody').innerHTML=`<div class="intro-shell">
  <aside class="intro-brand">
   <div class="intro-brand-top"><img src="logo.png?v=074" alt="星屿伴读"><div><b>星屿伴读</b><small>星屿相伴 · 专注成长</small></div><span class="intro-ver">V0.15</span></div>
   <h3 class="intro-slogan">把每一分钟，<br>都变成<em>看得见的成长</em></h3>
   <p class="intro-sub">使用指南 · 十大模块全览</p>
   <div class="intro-art-wrap">
    <span class="ia-sparkle s1" aria-hidden="true"></span><span class="ia-sparkle s2" aria-hidden="true"></span>
    <div class="intro-art-bubble">${bubbleSvgArt('bub_bear','功能指南\n一册全览')}</div>
    <div class="intro-polaroids">${[0,12,6].map((pi,i)=>`<div class="intro-polaroid p${i}"><img src="${FocusPet3D.portrait(pi)}" alt="${esc(species[pi]?.name||'伙伴')}"><small><span class="pl-ui">${uiPix(['heart','star','spark'][i])}</span>${esc(species[pi]?.name||'伙伴')}</small></div>`).join('')}</div>
   </div>
   <div class="intro-note-strip"><span class="ins-ico">${uiPix('heart')}</span><span>今日宜专注，小猫陪你慢慢来</span></div>
   <div class="intro-side-res">
    <div class="intro-side-res-h"><span class="isrh-l"><span class="isrh-ico">${uiPix('bag')}</span>行囊速查</span><small>点开看手册 ›</small></div>
    <button type="button" data-resource="coins"><span class="isr-ico">${uiPix('coin')}</span><span>金币</span><small>1分钟1枚</small></button>
    <button type="button" data-resource="energy"><span class="isr-ico">${uiPix('bolt')}</span><span>能量</span><small>2分钟1点</small></button>
    <button type="button" data-resource="food"><span class="isr-ico">${uiPix('heart')}</span><span>食物</span><small>10分钟1份</small></button>
   </div>
   <div class="intro-badges"><span><i class="ib-ico">${uiPix('book')}</i>专注养成</span><span><i class="ib-ico">${uiPix('leaf')}</i>农场家园</span><span><i class="ib-ico">${uiPix('users')}</i>好友社区</span><span><i class="ib-ico">${uiPix('star')}</i>桌面陪伴</span></div>
  </aside>
  <section class="intro-main">
   <button type="button" class="intro-close-x" data-action="closeIntro" aria-label="关闭软件介绍">×</button>
   <div class="intro-eyebrow">XINGYU STUDY · 软件介绍与使用指南</div>
   <h2 class="intro-title">欢迎使用星屿伴读</h2>
   <p class="intro-lead">本指南系统整理了软件<b>全部功能模块与规则数值</b>。点击分类页签切换主题，可通过各模块下方按钮直接前往对应页面。</p>
   <nav class="intro-tabs" aria-label="指南分类">${tabs.map(([k,label])=>`<button type="button" class="intro-tab ${k===introTabKey?'on':''}" data-intro-tab="${k}" aria-pressed="${k===introTabKey}"><span class="intro-tab-ico">${uiPix(INTRO_TAB_PIX[k]||'star')}</span><span class="intro-tab-lb">${label}</span></button>`).join('')}</nav>
   <div class="intro-scroll"><div class="intro-pane-head"><span class="intro-pane-ico">${uiPix(INTRO_TAB_PIX[introTabKey]||'star')}</span>
     <div class="intro-pane-hl"><h3>${meta.title}</h3><p>${meta.desc}</p></div>
     ${meta.go?`<button type="button" class="intro-pane-go" data-intro-go="${meta.go}">${meta.goLabel}</button>`:''}
    </div>${introPanelHtml(introTabKey)}</div>
   <div class="intro-foot">
    <label class="intro-nomore"><input type="checkbox" id="introNoMore" ${getIntroNoMore()?'checked':''}> 下次打开软件时不再自动显示本指南</label>
    <div class="intro-actions"><button type="button" class="outline intro-ghost" data-action="closeIntro">暂不查看，直接进入</button><button type="button" class="primary intro-go" data-action="introStart">开始专注学习 →</button></div>
   </div>
  </section>
 </div>`;
}
function ensureIntroDialog(){
 let dlg=$('introDialog');if(dlg)return dlg;
 dlg=document.createElement('dialog');dlg.id='introDialog';dlg.className='intro-dialog';
 dlg.innerHTML='<div id="introDialogBody"></div>';document.body.append(dlg);
 dlg.addEventListener('close',()=>{const cb=$('introNoMore');if(cb)setIntroNoMore(cb.checked)});
 dlg.addEventListener('click',e=>{
  if(e.target!==dlg)return;const r=dlg.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close();
 });
 dlg.addEventListener('click',e=>{
  const tabBtn=e.target.closest('[data-intro-tab]');
  if(tabBtn){e.stopPropagation();if(tabBtn.dataset.introTab!==introTabKey){introTabKey=tabBtn.dataset.introTab;renderIntroDialogBody();const sc=dlg.querySelector('.intro-scroll');if(sc)sc.scrollTop=0}return}
  const goBtn=e.target.closest('[data-intro-go]');
  if(goBtn){e.stopPropagation();const target=goBtn.dataset.introGo;closeIntroDialog();if(target){page=target;render();window.scrollTo(0,0)}return}
  const sp=e.target.closest('[data-intro-special]');
  if(sp){e.stopPropagation();const t=sp.dataset.introSpecial;if(t==='studio'){showBubbleStudio()}else if(t==='fitting'){window.open(studioUrl(),'_blank','noopener')}else if(t==='checkin'){closeIntroDialog();ciPreviewDate='';showCheckinDialog('read')}else if(t==='poemlib'){closeIntroDialog();ciPreviewDate='';showCheckinDialog('lib')}else if(t==='notices'){closeIntroDialog();openNoticeCenter()}else if(t==='profile'){closeIntroDialog();showProfile()}else if(t==='profilePage'){closeIntroDialog();if(user)openProfilePage(user)}else if(t==='profileEdit'){closeIntroDialog();openProfileEditDialog()}else if(t==='weather'){closeIntroDialog();openWeatherDialog()}}
 });
 return dlg;
}
function showIntroDialog(){
 if(d?.active)return;
 const dlg=ensureIntroDialog();
 renderIntroDialogBody();
 if(!dlg.open)dlg.showModal();
}
function closeIntroDialog(){const dlg=$('introDialog');if(dlg?.open)dlg.close()}
function scheduleIntroAutoShow(){
 if(introAutoShown||!user||$('app').hidden)return;introAutoShown=true;
 if(getIntroNoMore())return;
 const tryOpen=()=>{if($('app').hidden||$('introDialog')?.open||d?.active)return;if($('modal')?.open){setTimeout(tryOpen,2400);return}showIntroDialog()};
 setTimeout(tryOpen,550);
}

const APP_SOUP_QUOTES=['你只管努力，剩下的交给时间。','看似不起波澜的日复一日，终会让你看到坚持的意义。','追光的人，终会光芒万丈。','你今天的努力，是幸运的伏笔。','那些披星戴月走过的路，终会繁花满地。','所有的横空出世，都是蓄谋已久的厚积薄发。','你的坚持，终将美好。','熬过无人问津的日子，才有诗和远方。','半山腰太挤了，我们山顶见。','总有人要赢的，为什么不能是你？','乾坤未定，你我皆是黑马。','没有白走的路，每一步都算数。','你想要的未来，藏在当下的每一分努力里。','与其担心未来，不如现在好好努力。','世界上最亮的光芒，一个是太阳，一个是你努力的模样。','慢慢来，谁还没有一个努力的过程。','所有逆袭，都是有备而来；所有光芒，都需要时间被看到。','每一次认真的积累，都在悄悄改变你的人生。','愿你合上笔盖的那一刻，有着战士收刀入鞘的骄傲。','你现在的气质里，藏着你走过的路、读过的书。','坚持不下去的时候，想想当初为什么开始。','努力不是为了超越别人，而是成为更好的自己。','花会沿路盛开，你以后的路也是。','那些你独自努力的时光，会让你变成闪闪发光的人。','你的负担将变成礼物，你受的苦将照亮你的路。','与其羡慕别人的光芒，不如点亮自己的灯。','每一道错题都是台阶，每一次复盘都在靠近答案。','你只管悄悄拔尖，然后惊艳所有人。','专注当下这一题，剩下的交给时间。','认真学习的你，真的在发光喵~','休息是为了走更长远的路，加油喵~','别怕，你走的每一步都在靠近想要的生活。','今天也很棒呀，比昨天又多懂了一点点。','生活不会辜负每一个认真努力的人。','心里有光，脚下有路，未来可期。','把普通的日子过得认真，就是不普通。','你只管向阳生长，时间会给你答案。','那些熬过的夜，终会变成照亮你的光。','努力的意义，是拥有选择生活的底气。','你远比自己想象的更强大，再坚持一下下。','别着急，美好的东西都值得等待，包括你的蜕变。','愿你眼里有光，心中有梦，笔下有力量。','此刻的每一分专注，都在为未来积攒好运。','累了就歇一歇，但千万别放弃，喵会一直陪着你。','认真生活的人，运气都不会太差。','小小的进步乘以每一天，就是大大的奇迹。','别怕暂时的落后，人生是一场自己的马拉松。','星光不负赶路人，你走的每一步都算数。','愿你所有的努力，都能开花结果。','把喜欢的事做到极致，生活自会温柔以待。','今天也在好好长大，给你一朵小红花。','心里的火永远不要灭，哪怕别人只能看到烟。','你要悄悄努力，然后惊艳所有人。','风很温柔，花很浪漫，认真努力的你很好看。','只要还在往前走，就离梦想越来越近。','别怕题目难，你多算的每一步都在变强。','你的努力里，藏着父母晚年的欢喜和自己的底气。','不为模糊的未来担忧，只为清晰的现在努力。','每一次想要放弃却又坚持下来的瞬间，都很了不起。','时间会回答成长，成长会回答梦想。','保持热爱，奔赴山海，忠于自己，热爱生活。','万物皆有裂痕，那是光照进来的地方。','当你真心渴望一件事，全世界都会来帮你。','你未来的样子，藏在你现在的努力里。','人生值得，未来可期，今天的你也要加油鸭。','把不开心丢掉，腾出地方装鲜花和知识。','做自己的太阳，无需借谁的光。','温柔半两，从容一生，认真读书的你最美。','所有温柔浪漫，都值得你努力向前去遇见。','日子渺小重复，却因奋斗而闪闪发光。','慢慢来，别着急，你正在一点点变成更好的自己。','今天的汗水，是明天惊喜的铺垫。','相信尘埃里会开出一朵花，因为曾有漫天星光。','专注的你最可爱，继续加油喵~','喝完这碗鸡汤，咱们接着元气满满地冲喵~'];
function appQuoteSvg(text,styleId){const vw=bubbleQuoteWidth(text,styleId);return bubbleSvgMarkup(styleId,text,vw,bubbleQuoteHeight(styleId),'quote')}
let bubbleSvgSeq=0,appQuoteSeq=0,appQuoteLayer=null;
const APP_QUOTE_TOP_H=164;
const APP_QUOTE_LANES=[0,1,2,3,4,5,6,7].map(i=>({baseTop:12,active:false,text:'',vw:360,vh:96,x:0,oy:0,lastTs:0,nextAt:Date.now()+500+i*1300,lastIdx:-1,styleId:'',mixMode:false,drag:null,moved:false,el:null,phase:i*1.37,range:''}));
function bubbleRangeMode(){return d&&d.bubbleRange==='top'?'top':'full'}
const BUBBLE_DENSITY_CONF={
 low:{label:'稀疏',cap:'同屏 ≤2 条',maxActive:2,gapMin:6000,gapMax:10000,gapX:460,desc:'安静不打扰，间隔片刻再飘过'},
 medium:{label:'适中',cap:'同屏 ≤4 条',maxActive:4,gapMin:3200,gapMax:6000,gapX:300,desc:'疏密适中，学习陪伴推荐'},
 high:{label:'密集',cap:'同屏 ≤7 条',maxActive:7,gapMin:800,gapMax:1800,gapX:190,desc:'氛围热闹，鼓励接连飘过'},
 off:{label:'关闭',cap:'不生成气泡',maxActive:0,gapMin:3600000,gapMax:3600000,gapX:9999,desc:'完全停止生成飘屏语录，保持界面清爽'}
};
function bubbleDensityMode(){if(d&&(d.bubbleOff===true||d.bubbleDensity==='off'))return 'off';return d&&BUBBLE_DENSITY_CONF[d.bubbleDensity]?d.bubbleDensity:(d&&d.bubbleOff===false?'medium':'off')}
function bubbleDensityConf(){return BUBBLE_DENSITY_CONF[bubbleDensityMode()]}
function bubbleDensityPickerHtml(where='studio'){
 const cur=bubbleDensityMode(),isOff=cur==='off',cols=['#3f7fd9','#6ba6f5','#2f5cb8','#7fc0ff','#4b6cb7','#58a6ff','#3257a8'];
 const dotPos={low:[[24,52],[74,50]],medium:[[16,28],[52,24],[84,30],[38,74]],high:[[12,20],[35,18],[60,20],[86,18],[22,76],[50,72],[80,76]]};
 const opt=key=>{
  const c=BUBBLE_DENSITY_CONF[key],on=cur===key,dots=dotPos[key];
  const prev=key==='off'
   ?`<div class="bro-preview bdo-preview bdo-off-prev"><svg viewBox="0 0 24 24" width="34" height="34" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="#3f7fd9" stroke-width="2"/><path d="M5.8 18.2L18.2 5.8" stroke="#3f7fd9" stroke-width="2"/></svg></div>`
   :`<div class="bro-preview bdo-preview">${dots.map(([x,y],i)=>`<i style="left:${x}%;top:${y}%;background:${cols[(i+(key==='high'?2:0))%cols.length]}"></i>`).join('')}</div>`;
  return `<button type="button" class="bub-density-opt d-${key} ${on?'on':''}" data-action="bubbleDensitySet" data-value="${key}" aria-pressed="${on}">${prev}<div class="bdo-info"><b>${c.label}<span class="bro-check">${on?'✓ 当前使用':'点击切换'}</span></b><div><span class="bdo-cap">${c.cap}</span></div><p>${c.desc}</p></div></button>`;
 };
 return `<div class="bub-range-bar bub-density-bar ${where==='settings'?'in-settings':''}" data-bubble-density-box="${where}">
  <div class="bub-master-row ${isOff?'is-off':''}">
   <div class="bmr-text"><b>生成悬浮气泡（飘屏语录）</b><small>${isOff?'当前已关闭：不再生成新的悬浮气泡':'当前已开启：心灵鸡汤将按所选密度飘过屏幕'}</small></div>
   <button type="button" class="bub-switch ${isOff?'':'on'}" role="switch" aria-checked="${!isOff}" data-action="bubbleEnableToggle"><span class="bs-knob"></span><span class="bs-txt">${isOff?'已关闭':'开启中'}</span></button>
  </div>
  <div class="brr-head"><div><b>飘屏气泡密度</b><span class="brr-cur">当前：${BUBBLE_DENSITY_CONF[cur].label} · ${BUBBLE_DENSITY_CONF[cur].cap}</span></div><small>控制同屏气泡数量与出现频率</small></div>
  <div class="bub-density-opts bub-density-4">${opt('low')}${opt('medium')}${opt('high')}${opt('off')}</div>
 </div>`;
}
function applyBubbleDensity(){
 const layer=appQuoteLayer&&appQuoteLayer.isConnected?appQuoteLayer:null,mode=bubbleDensityMode(),conf=bubbleDensityConf(),now=Date.now();
 if(layer)layer.dataset.density=mode;
 if(mode==='off'){
  if(layer)layer.style.display='none';
  APP_QUOTE_LANES.forEach(lane=>{lane.active=false;lane.drag=null;lane.lastTs=0;if(lane.el)lane.el.style.display='none'});
  return;
 }
 if(layer&&layer.style.display==='none'&&layer.dataset.resume!=='0')layer.dataset.resume='0';
 APP_QUOTE_LANES.forEach((lane,i)=>{
  if(i<conf.maxActive&&(!lane.active||lane.nextAt>now+4000))lane.nextAt=now+500+i*900;
 });
}
function bubbleRangePickerHtml(where='studio'){
 const r=bubbleRangeMode(),cols=['#ff9fb8','#8cc9ff','#ffd36b','#7fd8a8','#c5a8ff'];
 const opt=(key,title,desc)=>{
  const on=r===key,full=key==='full';
  const dots=full?[[13,18],[40,40],[66,14],[86,54],[24,70],[56,84],[82,90]]:[[12,13],[34,13],[58,13],[80,13]];
  return `<button type="button" class="bub-range-opt ${on?'on':''} ${full?'ro-full':'ro-top'}" data-action="bubbleRangeSet" data-value="${key}" aria-pressed="${on}"><div class="bro-preview">${full?'':'<span class="bro-band"></span>'}${dots.map(([x,y],i)=>`<i style="left:${x}%;top:${y}%;background:${cols[i%cols.length]}"></i>`).join('')}</div><div class="bro-info"><b>${title}<span class="bro-check">${on?'✓ 当前使用':'点击切换'}</span></b><p>${desc}</p></div></button>`;
 };
 return `<div class="bub-range-bar ${where==='settings'?'in-settings':''}" data-bubble-range-box="${where}"><div class="brr-head"><div><b>飘屏扩散范围</b><span class="brr-cur">当前：${r==='full'?'全屏':'只在最上方'}</span></div><small>控制鸡汤气泡在屏幕上的分布区域</small></div><div class="bub-range-opts">${opt('full','全屏','鸡汤气泡在整个屏幕高度内自然散开飘过')}${opt('top','只在最上方','鸡汤气泡只聚集在屏幕最上方的条带飘过')}</div></div>`;
}
function applyBubbleRange(){const layer=appQuoteLayer&&appQuoteLayer.isConnected?appQuoteLayer:null;if(layer)layer.dataset.range=bubbleRangeMode()}
function quoteLaneYBounds(range,vh){if(range==='top')return [12,Math.max(12,APP_QUOTE_TOP_H-vh)];const top=12,bot=Math.max(top+50,window.innerHeight-vh-22);return [top,bot]}
function pickQuoteLaneY(lane,range,vh){const [lo,hi]=quoteLaneYBounds(range,vh);let best=(lo+hi)/2,bestScore=-1;for(let k=0;k<14;k++){const y=lo+Math.random()*Math.max(0,hi-lo);let minD=1e9;for(const o of APP_QUOTE_LANES){if(o===lane||!o.active)continue;const dy=Math.abs(y-o.baseTop);if(dy<minD)minD=dy}if(minD>bestScore){bestScore=minD;best=y}}return Math.round(Math.max(lo,Math.min(hi,best)))}
function bubbleMixPool(){if(!d)return ['',...FREE_BUBBLE_IDS];const own=shopItems.filter(x=>x.kind==='bubble'&&d.inventory.includes(x.id)).map(x=>x.id);return ['',...FREE_BUBBLE_IDS,...own]}
function pickMixStyle(avoidA,avoidB){const pool=bubbleMixPool();let id=pool[Math.floor(Math.random()*pool.length)];for(let i=0;i<14&&(id===avoidA||id===avoidB);i++)id=pool[Math.floor(Math.random()*pool.length)];return id}
function placeQuoteBubble(lane,now){
 const [lo,hi]=quoteLaneYBounds(lane.range,lane.vh);
 if(lane.range==='top')lane.baseTop=Math.max(lo,Math.min(hi,lane.baseTop));
 else lane.baseTop=Math.max(2,Math.min(Math.max(2,window.innerHeight-lane.vh-6),lane.baseTop));
 lane.el.style.transform=`translate(${Math.round(lane.x)}px,${Math.round(lane.baseTop+lane.oy)}px)`;
}
function getAppQuoteLayer(){
 if(appQuoteLayer&&appQuoteLayer.isConnected)return appQuoteLayer;
 appQuoteLayer=document.createElement('div');appQuoteLayer.id='appQuoteLayer';
 appQuoteLayer.dataset.range=bubbleRangeMode();
 appQuoteLayer.dataset.density=bubbleDensityMode();
 document.body.appendChild(appQuoteLayer);
 APP_QUOTE_LANES.forEach((lane,li)=>{
  const el=document.createElement('div');el.className='app-quote-bubble';el.style.top='0px';el.style.display='none';el.title='点一下收下这句鸡汤 · 按住可拖动';
  el.addEventListener('pointerdown',e=>{
   if(!lane.active)return;e.preventDefault();e.stopPropagation();
   lane.drag={px:e.clientX,py:e.clientY,x0:lane.x,y0:lane.baseTop};lane.moved=false;lane.lastTs=0;lane.oy=0;el.classList.add('dragging');
   try{el.setPointerCapture(e.pointerId)}catch{}
  });
  el.addEventListener('pointermove',e=>{
   if(!lane.drag)return;
   const dx=e.clientX-lane.drag.px,dy=e.clientY-lane.drag.py;
   if(Math.hypot(dx,dy)>5)lane.moved=true;
   lane.x=Math.max(-lane.vw*0.4,Math.min(window.innerWidth-lane.vw*0.6,lane.drag.x0+dx));
   lane.baseTop=Math.max(4,Math.min(Math.max(4,window.innerHeight-lane.vh-6),lane.drag.y0+dy));
   el.style.transform=`translate(${Math.round(lane.x)}px,${Math.round(lane.baseTop)}px)`;
  });
  const finish=e=>{if(!lane.drag)return;lane.drag=null;el.classList.remove('dragging');if(!lane.moved){lane.active=false;el.style.display='none';lane.nextAt=Date.now()+bubbleDensityConf().gapMin;toast('这句鼓励已收下，继续专注前行')}};
  el.addEventListener('pointerup',finish);el.addEventListener('pointercancel',finish);
  lane.el=el;appQuoteLayer.appendChild(el);
 });
 return appQuoteLayer;
}
function tickAppQuote(){
 if(bubbleDensityMode()==='off'){
  if(appQuoteLayer&&appQuoteLayer.isConnected&&appQuoteLayer.style.display!=='none')appQuoteLayer.style.display='none';
  APP_QUOTE_LANES.forEach(l=>{if(l.active){l.active=false;l.drag=null;if(l.el)l.el.style.display='none'}l.lastTs=0});
  return;
 }
 const layer=getAppQuoteLayer(),now=Date.now();
 if(!d||$('app').hidden||document.visibilityState!=='visible'||$('modal')?.open||$('introDialog')?.open){
  if(layer.style.display!=='none')layer.style.display='none';
  APP_QUOTE_LANES.forEach(l=>{l.lastTs=0});
  return;
 }
 layer.style.display='block';
 const range=bubbleRangeMode(),conf=bubbleDensityConf(),bdMode=bubbleDensityMode();
 if(layer.dataset.range!==range)layer.dataset.range=range;
 if(layer.dataset.density!==bdMode)layer.dataset.density=bdMode;
 APP_QUOTE_LANES.forEach((lane,li)=>{
  const dt=lane.lastTs?Math.max(0,Math.min(0.5,(now-lane.lastTs)/1000)):0.05;lane.lastTs=now;
  if(lane.range!==range){lane.range=range;if(lane.active&&!lane.drag){lane.baseTop=pickQuoteLaneY(lane,range,lane.vh);placeQuoteBubble(lane,now)}}
  if(!lane.active){
   if(now<lane.nextAt||li>=conf.maxActive)return;
   const other=APP_QUOTE_LANES.find(o=>o!==lane&&o.active);
   let idx=Math.floor(Math.random()*APP_SOUP_QUOTES.length);
   for(let k=0;k<8&&(idx===lane.lastIdx||(other&&APP_SOUP_QUOTES[idx]===other.text));k++)idx=(idx+1)%APP_SOUP_QUOTES.length;
   const mixMode=d.bubbleMix!==false,styleId=mixMode?pickMixStyle(other?.styleId,lane.styleId):webBubbleSkin(),text=APP_SOUP_QUOTES[idx];
   const vw=bubbleQuoteWidth(text,styleId),vh=bubbleQuoteHeight(styleId),y=pickQuoteLaneY(lane,range,vh);
   const blocked=APP_QUOTE_LANES.some(o=>o!==lane&&o.active&&(range==='top'?o.x+o.vw>window.innerWidth-conf.gapX*0.55:o.x>window.innerWidth-conf.gapX));
   if(blocked){lane.nextAt=now+450;return}
   lane.lastIdx=idx;lane.text=APP_SOUP_QUOTES[idx];lane.mixMode=mixMode;lane.styleId=styleId;
   lane.vw=vw;lane.vh=vh;lane.baseTop=y;lane.x=window.innerWidth+20;lane.oy=0;lane.active=true;
   lane.el.style.width=lane.vw+'px';lane.el.style.height=lane.vh+'px';lane.el.innerHTML=appQuoteSvg(lane.text,lane.styleId);lane.el.style.display='block';
   placeQuoteBubble(lane,now);
  }
  const mixNow=d.bubbleMix!==false,fixed=webBubbleSkin();
  if(lane.mixMode!==mixNow||(!mixNow&&lane.styleId!==fixed)){
   lane.mixMode=mixNow;lane.styleId=mixNow?pickMixStyle():fixed;lane.vw=bubbleQuoteWidth(lane.text,lane.styleId);
   lane.vh=bubbleQuoteHeight(lane.styleId);lane.el.style.width=lane.vw+'px';lane.el.style.height=lane.vh+'px';lane.el.innerHTML=appQuoteSvg(lane.text,lane.styleId);
  }
  if(!lane.drag){
   lane.x-=dt*105;lane.oy=Math.sin(now/1700+lane.phase)*7;
   placeQuoteBubble(lane,now);
  }
  if(!lane.drag&&lane.x<-lane.vw-40){lane.active=false;lane.el.style.display='none';lane.nextAt=now+conf.gapMin+Math.random()*(conf.gapMax-conf.gapMin)}
 });
 if(!APP_QUOTE_LANES.some(l=>l.active)){const soonest=APP_QUOTE_LANES.reduce((a,b)=>a.nextAt<=b.nextAt?a:b);if(soonest.nextAt>now+1000)soonest.nextAt=now+1000}
}
setInterval(tickAppQuote,50);
let shopBubbleGroup='all';
let shopBgGroup='all';
function shopCatIconSvg(cat){const svgs={
 '服装':'<path d="M4 2h3v2h4V2h3l3 3-2 2v8H3V7L1 5z" fill="#f7a8c4" stroke="#232848" stroke-width="1.5" stroke-linejoin="round"/><path d="M7 4h4" stroke="#232848" stroke-width="1.3"/><rect x="8" y="9" width="2" height="2" fill="#fffdf8"/>',
 '饰品':'<path d="M7 8L2 4v10l5-4zM11 8l5-4v10l-5-4z" fill="#ffb3cc" stroke="#232848" stroke-width="1.4" stroke-linejoin="round"/><rect x="7" y="7" width="4" height="4" fill="#ffd86b" stroke="#232848" stroke-width="1.4"/>',
 '背景':'<rect x="2" y="3" width="14" height="12" fill="#bfe3ff" stroke="#232848" stroke-width="1.5"/><rect x="5" y="5" width="3" height="3" fill="#ffd86b"/><path d="M2 13l5-4 4 3 3-2 2 2v3H2z" fill="#9fd9a8" stroke="#232848" stroke-width="1.2"/>',
 '农作物':'<path d="M9 15v-6" stroke="#232848" stroke-width="1.6"/><path d="M9 10C5 10 3 7 3 4c4 0 6 2 6 6zM9 9c0-4 2-6 6-6 0 3-2 6-6 6z" fill="#8ad9ab" stroke="#232848" stroke-width="1.2"/><rect x="5" y="14" width="8" height="3" fill="#e0a368" stroke="#232848" stroke-width="1.2"/>',
 '气泡':'<rect x="2" y="3" width="14" height="10" rx="3" fill="#a8dcff" stroke="#232848" stroke-width="1.5"/><path d="M5 13v3l4-3z" fill="#a8dcff" stroke="#232848" stroke-width="1.5" stroke-linejoin="round"/><rect x="5" y="7" width="2" height="2" fill="#fff"/><rect x="11" y="7" width="2" height="2" fill="#fff"/>'
};return `<svg class="cat-svg" viewBox="0 0 18 18" aria-hidden="true">${svgs[cat]||svgs['服装']}</svg>`}
function shopHeroBgSvg(){return `<svg class="sh-bg" viewBox="0 0 1000 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
 <g opacity=".85" fill="#ffffff" stroke="#d8e5f5" stroke-width="3">
  <path d="M120 52h18V38h26v-8h30v8h22v14h16v14H120z"/>
  <path d="M330 20h12V11h18V6h20v5h14v9h12v9H330z" opacity=".5"/>
  <path d="M690 118h12v-10h18v-6h22v6h14v10h12v12H690z"/>
 </g>
 <g fill="#f6c84b" opacity=".8">
  <rect x="356" y="96" width="8" height="22"/><rect x="349" y="103" width="22" height="8"/>
  <rect x="598" y="40" width="6" height="18"/><rect x="592" y="46" width="18" height="6"/>
  <rect x="640" y="172" width="6" height="16"/><rect x="635" y="177" width="16" height="6"/>
 </g>
 <g opacity=".9">
  <rect x="520" y="142" width="22" height="22" rx="4" fill="#f6c84b" stroke="#c98a2a" stroke-width="3"/><rect x="528" y="148" width="6" height="10" fill="#fff3c4"/>
  <rect x="556" y="112" width="16" height="16" rx="3" fill="#f6c84b" stroke="#c98a2a" stroke-width="3"/>
  <rect x="806" y="34" width="18" height="18" rx="4" fill="#ffd86b" stroke="#c98a2a" stroke-width="3"/>
 </g>
 <g fill="#b9e6cf" opacity=".7"><rect x="900" y="196" width="46" height="18"/><rect x="912" y="180" width="22" height="16"/></g>
</svg>`}
function shopBgGroupBarHtml(){
 const all=shopItems.filter(x=>x.kind==='background'&&!x.archived),z=all.filter(x=>!!x.zodiac).length,c=all.length-z;
 return `<div class="shop-bg-group-bar">${[['all','全部背景',all.length],['zodiac','十二星座',z],['classic','经典背景',c]].map(([g,n,cnt])=>`<button type="button" class="bg-tab shop-bg-tab ${shopBgGroup===g?'selected':''}" data-action="shopBgGroup" data-value="${g}">${n}<span>${cnt}</span></button>`).join('')}</div>`;
}
function shop(){
 const ownedPet=d.pets.find(p=>p.id===shopPet)||d.pets.find(p=>p.id===choice)||d.pets[0],demo=!ownedPet;
 const pet=ownedPet||{id:'',type:shopDemoType,name:species[shopDemoType].name,seconds:0,xp:0};shopPet=pet.id;
 const eligible=x=>!x.archived&&(x.petType===undefined||x.petType===pet.type),z=shopItems.find(x=>x.id===shopPreview&&eligible(x)),preview={...pet,...trial,_shopPreview:true};
 const catMatch=x=>shopCategory==='服装'?x.kind==='outfit':shopCategory==='饰品'?x.kind==='head':shopCategory==='背景'?x.kind==='background':shopCategory==='农作物'?x.kind==='seed':shopCategory==='气泡'?x.kind==='bubble':false;
 const groupBase=shopItems.filter(x=>x.kind==='bubble'&&(!shopOwned||d.inventory.includes(x.id))),available=shopItems.filter(x=>eligible(x)&&catMatch(x)&&(!shopOwned||(x.kind!=='seed'&&d.inventory.includes(x.id)))&&(shopCategory!=='气泡'||shopBubbleGroup==='all'||(x.group||'cute')===shopBubbleGroup)&&(shopCategory!=='背景'||shopBgGroup==='all'||(shopBgGroup==='zodiac'?!!x.zodiac:!x.zodiac)));
 const archived=shopItems.filter(x=>x.archived&&d.inventory.includes(x.id));
 const wearName=k=>shopItems.find(x=>eligible(x)&&x.id===pet[k])?.name||(k==='outfit'?(plainTypes.includes(pet.type)?'未装备':outfitNames[pet.type]||'原装'):'原装');
 const catMeta=['服装','饰品','背景','农作物','气泡'],catKind={服装:'outfit',饰品:'head',背景:'background',农作物:'seed',气泡:'bubble'};
 const trialIds=['outfit','head','background'].map(k=>trial[k]).filter(Boolean),hasTrial=trialIds.length>0,trialNames=trialIds.map(id=>esc(shopItems.find(t=>t.id===id)?.name||id)).join(' + ');
 const catCount=c=>shopItems.filter(x=>eligible(x)&&x.kind===catKind[c]).length;
 const todayMin=Math.floor(today()/60),goalMin=Math.max(1,Number(d.goal)||60),goalPct=Math.min(100,Math.round(todayMin/goalMin*100));
 const affordOutfits=shopItems.filter(x=>eligible(x)&&x.kind==='outfit'&&!d.inventory.includes(x.id)&&x.price<=d.coins).length;
 return `<div class="shop-hero shop-hero-v2">${shopHeroBgSvg()}<div class="sh-left"><div class="sh-badge">${FocusPet3D.iconImg('shop')}<span>PET MARKET · 萌宠百货</span></div><h2>萌宠百货商店</h2><p class="sh-desc">装扮支持免费试穿，满意再兑换；农作物种子与萌系气泡也能用学习金币直接购买。</p><div class="sh-perks"><span class="sp-pink">${FocusPet3D.iconImg('heart')}免费试穿搭配</span><span class="sp-mint">${FocusPet3D.iconImg('coin')}专注学习赚金币</span><span class="sp-sky">${FocusPet3D.iconImg('sprout')}种子 · 服饰 · 气泡一站购</span></div></div><button type="button" class="shop-wallet wallet-v2" data-resource="coins" aria-label="查看金币详情" aria-haspopup="dialog"><span class="w-top"><span class="w-coin-ico">${FocusPet3D.iconImg('coin')}</span><span class="w-title"><small>我的学习金币</small><b><em>✦</em>${d.coins}</b></span><span class="w-go">明细 ↗</span></span><span class="w-goal"><span class="w-goal-lab"><span>今日专注赚币</span><b>${todayMin} / ${goalMin} 分钟</b></span><span class="w-bar"><i style="width:${goalPct}%"></i></span></span><span class="w-stats"><span class="w-stat"><b>${affordOutfits}</b><small>件新装可兑换</small></span><i class="w-div"></i><span class="w-stat"><b class="w-rate">1 分钟 ≈ 1 币</b><small>纯学习赚取 · 无充值</small></span></span><span class="w-foot">点击查看金币明细与获取攻略 →</span></button></div>${isAdmin()?'<div class="mg-shop-privilege-bar"><b>管理者自由衣橱特权</b><span>您可以直接购买并装备商店全部在售单品、免费领取种子：不消耗学习金币、不受伙伴等级限制，购买与装备结果实时保存至您的账号库存。</span></div>':''}<div class="wardrobe-layout shop8"><section class="panel fitting"><div class="panel-head"><h3>试衣间</h3><span class="tag">${hasTrial?'试穿预览中':'当前已装备'}</span></div><select id="shopPet">${demo?approved.map(i=>`<option value="demo:${i}" ${i===shopDemoType?'selected':''}>${esc(species[i].name)} · 试穿样模</option>`).join(''):d.pets.map(p=>`<option value="${esc(p.id)}" ${p.id===pet.id?'selected':''}>${esc(p.name)} · Lv.${level(p)}</option>`).join('')}</select>${demo?'<p class="muted">未领养也可浏览和试穿；种子商品无需领养即可购买。</p><button class="outline full" data-page="focus">开始学习 · 领养伙伴</button>':''}<div class="scene">${art(pet.type,pet.seconds,true,preview)}</div><h3>${esc(pet.name)} · Lv.${level(pet)}</h3>${!demo?`<button type="button" class="link rename-shop-link" data-action="rename" data-value="${esc(pet.id)}">修改昵称（仅自己可见）</button>`:''}${hasTrial?`<p class="trial-now">试穿预览 · ${trialNames}</p><small class="muted trial-tip">预览只改变上方展示，不影响已装备外观</small><button type="button" class="outline full" data-action="clearPreview">取消全部试穿</button>`:'<p class="muted">点击卡片「试穿」只在上方预览，点「装备」才保存到伙伴身上；切换分类不会丢失试穿。</p>'}<div class="wear-slots">${[['outfit','服装'],['head','饰品'],['background','背景']].map(([k,n])=>{const nm=wearName(k);return `<div class="wear-slot"><span class="slot-tag">${n}</span><b title="${esc(nm)}">${esc(nm)}</b><button type="button" class="link wear-reset" data-action="unequip" data-value="${k}" ${demo||!pet[k]?'disabled':''}>卸下</button></div>`}).join('')}</div><small class="muted fitting-note">试穿与装备互不干扰：装备只替换对应部位并清除该部位试穿。</small></section><section><div class="panel default-suit ds-strip"><div class="ds-main"><span class="ds-ico">${shopCatIconSvg('服装')}</span><div class="ds-txt"><div class="ds-title"><b>初始造型还原</b><span class="ds-tag">保留舞台背景</span></div><p class="muted">初始造型不额外穿戴服装与头饰；一键卸下当前服装和头饰，不影响舞台背景与其他伙伴。</p></div></div><div class="ds-side"><button type="button" class="outline ds-reset" data-action="unequipOutfitHead" ${demo||(!pet.outfit&&!pet.head&&!trial.outfit&&!trial.head)?'disabled':''}>卸下服装与头饰</button></div></div><div class="shop-filter"><div class="tabs shop-cat-tabs">${catMeta.map(c=>`<button type="button" data-action="shopCategory" data-value="${c}" class="${shopCategory===c?'selected':''}">${shopCatIconSvg(c)}<span>${c}</span><em class="cat-cnt">${catCount(c)}</em></button>`).join('')}</div><div class="sf-right"><span class="sf-count">共 ${available.length} 件${shopOwned?'收藏':''}</span><button class="outline ${shopOwned?'selected':''}" data-action="shopOwned">${shopOwned?'✓ 我的收藏':'我的收藏'}</button></div></div>${shopCategory==='气泡'?`<div class="bubble-shop-tip"><div><b>抖音风新气泡上新！</b> 狗头保命、流汗黄豆、摸鱼、吃瓜、卡皮巴拉、珍珠奶茶、线条修勾…… 商店款装备后同步桌面小猫；衣橱内另有 <b>13 款免费气泡</b>与飘屏混搭。</div><button type="button" class="primary bubble-shop-open-btn" data-action="bubbleStudio">打开气泡衣橱</button></div><div class="bubble-group-tabs">${[['all','全部气泡'],['funny','搞怪有梗'],['cute','软萌可爱'],['fancy','颜值典藏']].map(([g,n])=>{const cnt=g==='all'?groupBase.length:groupBase.filter(x=>(x.group||'cute')===g).length;return `<button type="button" class="bg-tab g-${g} ${shopBubbleGroup===g?'selected':''}" data-action="shopBubbleGroup" data-value="${g}">${n}<span>${cnt}</span></button>`}).join('')}</div>`:''}${shopCategory==='背景'?shopBgApplyPanelHtml():''}${shopCategory==='背景'?shopBgGroupBarHtml():''}${shopCategory==='背景'?shopDailyBgBarHtml():''}<div class="shop-items">${shopCategory==='气泡'&&shopBubbleGroup==='all'?shopBubbleDefaultCard():''}${available.map(z=>{if(z.kind==='seed')return shopCropCard(z);if(z.kind==='bubble')return shopBubbleCard(z);const owned=d.inventory.includes(z.id),on=!demo&&pet[z.kind]===z.id,trialing=trial[z.kind]===z.id,locked=!demo&&level(pet)<z.level,adm=isAdmin();let actsHtml='';if(adm){actsHtml=demo?`<button type="button" class="primary mg-shop-real-btn" data-mgshop="buyOnly" data-value="${esc(z.id)}">购买收藏</button>`:(on?`<button type="button" class="outline mg-shop-real-btn equipped-btn" disabled>已装备</button>`:`<button type="button" class="primary mg-shop-real-btn" data-mgshop="buyEquip" data-value="${esc(z.id)}" data-pet="${esc(pet.id)}">${owned?'装备':'购买并装备'}</button>`)}else if(on)actsHtml=`<button type="button" class="outline equipped-btn" disabled>已装备</button>`;else if(demo)actsHtml=`<button type="button" class="outline" disabled>领养后购买</button>`;else if(locked||(!owned&&d.coins<z.price))actsHtml=`<button type="button" class="outline lv-locked-btn" data-lg="guide" data-value="${esc(z.id)}">${locked?'等级不足':'金币不足'}</button>`;else actsHtml=`<button type="button" class="primary" data-action="${owned?'equip':'buy'}" data-value="${z.id}">${owned?'装备':'购买并装备'}</button>`;return `<article class="panel shop-card ${trialing?'previewed':''}">${(trialing||on)?`<div class="sc-badges">${trialing?'<em class="sc-badge trialing">试穿中</em>':''}${on?'<em class="sc-badge equipped">已装备</em>':''}</div>`:''}<button type="button" class="shop-sample theme-${z.id}" data-action="previewItem" data-value="${z.id}" aria-label="${trialing?'取消试穿':'试穿'}${esc(z.name)}" aria-pressed="${trialing}">${garmentArt(z)}</button><div class="shop-info"><small>${z.zodiac?'星座背景 · '+esc(z.zodiac):z.category} · Lv.${z.level}</small><h3>${z.name}</h3><p>${z.desc}</p></div><div class="shop-price">${adm?`<span class="mg-shop-price-l">${owned?'已收藏':`✦ ${z.price} 金币`}</span>`:(owned?'已收藏':`✦ ${z.price} 金币`)}${adm?'<small class="mg-free-tag">管理者免费</small>':''}</div><div class="shop-actions"><button type="button" class="${trialing?'primary':'outline'} shop-try-btn" data-action="previewItem" data-value="${z.id}" aria-pressed="${trialing}">${trialing?'取消试穿':'试穿'}</button>${actsHtml}</div>${z.kind==='background'?`<div class="shop-card-extra"><button type="button" class="outline shop-apply-ui-btn" data-action="uiBgCardApply" data-value="${z.id}" title="${esc(shopBgCardApplyMeta().title)}">${esc(shopBgCardApplyMeta().label)}</button></div>`:''}</article>`}).join('')||'<div class="panel empty">此分类暂时没有可用商品。</div>'}</div>${archived.length?`<div class="panel"><h3>旧版收藏（保留）</h3><p class="muted">旧版贴图商品暂时归档，购买记录仍保留。</p><p>${archived.map(x=>esc(x.name)).join(' · ')}</p></div>`:''}</section></div>`;
}
function download(name,body,mime){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([body],{type:mime}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
document.addEventListener('click',e=>{const resource=e.target.closest('[data-resource]');if(resource&&d&&!resource.closest('#modal')){showResource(resource.dataset.resource);return}if(d){const inPop=e.target.closest('#farmSeedPop'),pickSoil=e.target.closest('[data-action="farmPlot"]'),inTip=e.target.closest('#seedTip'),inCrop=e.target.closest('#farmCropPop'),cropSoil=e.target.closest('[data-action="cropInfo"]'),inFarmerPop=e.target.closest('#farmFarmerPop'),farmerBtn=e.target.closest('[data-action="myFarmer"],[data-action="npcFarmer"],[data-action="openFarmerWardrobe"]');if(!inPop&&!pickSoil&&!inTip)closeFarmSeedPop();if(!inCrop&&!cropSoil&&!inTip)closeFarmCropPop();if(!inFarmerPop&&!farmerBtn)closeFarmFarmerPop()}const b=e.target.closest('button');if(!b||!d)return;if(b.dataset.page){page=b.dataset.page;render();return}const a=b.dataset.action,v=b.dataset.value;if(!a)return;if(a==='closePlanCelebration'){$('planCelebration')?.remove();return}if(a==='openIntro'){showIntroDialog();return}if(a==='openLocalAiSettings'){openLocalAiDialog();return}if(a==='openNotices'){openNoticeCenter();return}if(a==='closeIntro'){closeIntroDialog();return}if(a==='introStart'){closeIntroDialog();page='focus';render();window.scrollTo(0,0);return}if(a==='bubbleStudio'){showBubbleStudio();return}if(a==='close'){$('modal').close();return}if(a==='roomHeroNext'){const list=d.pets.filter(x=>!x.archived);if(list.length>1){const cur=list.find(x=>x.id===roomHeroPetId)||list.find(x=>x.id===choice)||list[0];roomHeroPetId=list[(list.indexOf(cur)+1)%list.length].id;const box=$('roomHeroStage');if(box)box.innerHTML=roomHeroStageHtml()}return}if(a==='editGoal'){showGoalEditor();return}if(a==='planViewFilter'){planViewFilter=v;render();return}if(a==='ciMode'){ciMode=v;ciDictErr='';ciDictHint=false;ciDictPeek=false;refreshCiDialog(v==='dict');return}if(a==='poemQuizOpen'){ciPreviewDate='';ciReciteOpen=new Set();ciReciteFull=false;showCheckinDialog('recite');return}if(a==='recitePeekLine'){const idx=Number(v);if(ciReciteOpen.has(idx))ciReciteOpen.delete(idx);else ciReciteOpen.add(idx);refreshCiDialog(false);return}if(a==='reciteToggleAll'){ciReciteFull=!ciReciteFull;refreshCiDialog(false);return}if(a==='dictHintLine'){ciDictHint=!ciDictHint;refreshCiDialog(true);return}if(a==='dictPeekLine'){ciDictPeek=!ciDictPeek;refreshCiDialog(true);return}if(a==='dictPrevLine'){if(ciDictDraft&&ciDictDraft.idx>0){const inp=$('poemDictInput');if(inp)ciDictDraft.answers[ciDictDraft.idx]=inp.value;ciDictDraft.idx--;ciDictErr='';ciDictHint=false;ciDictPeek=false;refreshCiDialog(true)}return}if(a==='dictPractice'){const poem=ciCache?.todayPoem;ciPracticing=true;ciDictDraft=poem?{date:isoDayKey(),poemId:poem.id,idx:0,answers:[]}:null;ciDictErr='';ciMode='dict';refreshCiDialog(true);return}if(a==='openProfile'){if($('modal').open)$('modal').close();openProfilePage(v);return}if(a==='profileBack'){page=profileBack||'journal';render();return}if(a==='profileEditOpen'){openProfileEditDialog();return}if(a==='journalMood'){journalMood=v;document.querySelectorAll('.j-mood').forEach(x=>x.classList.toggle('selected',x.dataset.value===v));return}if(a==='journalTagPick'){if(journalTags.includes(v))journalTags=journalTags.filter(t=>t!==v);else if(journalTags.length>=3){toast('一篇记录最多选 3 个话题');return}else journalTags.push(v);document.querySelectorAll('.j-tagpick').forEach(x=>x.classList.toggle('selected',journalTags.includes(x.dataset.value)));return}run(async()=>{switch(a){case'mode':mode=v;render();break;case'start':minutes=Math.max(1,Math.min(720,Math.round(Number($('minutes').value)||25)));subject=$('subject').value.trim()||'自主学习';await act('start',null,{choice,mode,minutes,subject});render();break;case'pause':await act(a);render();break;case'finish':{const old=d.active?.choice;await act(a);choice=old?.startsWith('new:')?(d.pets.at(-1)?.id||'new:0'):old||'new:0';render();break}case'cancel':if(confirm('放弃本次学习？')){await act(a);render()}break;case'continue':case'new':if(d.active)return toast('请先结束当前学习');{const own=a==='new'?d.pets.find(x=>x.type===+v&&!x.archived):null;choice=a==='new'?(own?own.id:'new:'+v):v}page='focus';render();break;case'pet':showPet(v);break;case'checkinDialog':ciPreviewDate='';await showCheckinDialog('read');break;case'checkin':{ciPreviewDate='';const ck=await hubApiFresh('hub/daily/checkin',{});if(ck&&ck.data){d=ck.data;if(ck.serverNow)serverOffset=ck.serverNow-Date.now();toast(ck.message||'签到成功')}else{await act('checkin')}ciCache=null;ciMode='read';ciReciteOpen=new Set();ciReciteFull=false;ciDictDraft=null;ciDictErr='';ciDictHint=false;ciDictPeek=false;ciPracticing=false;header();render();await showCheckinDialog('read');break}case'checkinMonth':shiftCiMonth(Number(v));renderCheckinDialog();break;case'checkinDay':case'checkinHistory':ciPreviewDate=v;ciMode='read';ciDictErr='';renderCheckinDialog();break;case'checkinTodayPoem':ciPreviewDate='';ciMode='read';ciDictErr='';renderCheckinDialog();break;case'profile':showProfile();break;case'heroBubble':{const el=document.querySelector('.hero-bubble');if(el){let t=APP_SOUP_QUOTES[Math.floor(Math.random()*APP_SOUP_QUOTES.length)];if(t===el.dataset.quote)t=APP_SOUP_QUOTES[(APP_SOUP_QUOTES.indexOf(t)+1)%APP_SOUP_QUOTES.length];el.dataset.quote=t;applyBubbleSkin()}}break;case'cropDetail':showCrop(v);break;case'close':$('modal').close();break;case'resourceGo':closeIntroDialog();$('modal').close();page=v;render();window.scrollTo(0,0);break;case'wardrobe':shopPreview='';trial={};shopCategory='服装';shopPet=v;$('modal').close();page='shop';render();break;case'shopCategory':shopCategory=v;shopBubbleGroup='all';shopBgGroup='all';syncShopPreviewId();render();break;case'shopBgGroup':shopBgGroup=v;render();break;case'shopBubbleGroup':shopBubbleGroup=v;render();break;case'shopOwned':shopOwned=!shopOwned;render();break;case'previewItem':{const it=shopItems.find(t=>t.id===v);if(!it)break;if(trial[it.kind]===v){delete trial[it.kind];syncShopPreviewId();render();toast('已取消该件试穿，恢复显示已装备款')}else{trial[it.kind]=v;shopPreview=v;render();toast('试穿预览中 · 不影响已装备外观')}break}case'clearPreview':shopPreview='';for(const k of Object.keys(trial))delete trial[k];render();toast('已结束全部试穿预览，已装备外观保持不变');break;case'uiBgTabPick':{if(['all','zodiac','classic','daily'].includes(v)){uiBgTab=v;uiBgGridMore=false;refreshUiBgPanelDom()}break}
case'uiBgGridMore':{uiBgGridMore=!uiBgGridMore;refreshUiBgPanelDom();break}
case'uiBgDest':{if(v==='ui'||v==='pet'){uiBgDest=v;uiBgPickedScene=null;if(uiBgDest==='pet'){const cp=uiBgCurrentPet();if(cp)uiBgStagePetId=cp.id}render()}break}
case'uiBgScopeChip':{if(v==='global'||(typeof v==='string'&&v.startsWith('page:')&&Object.prototype.hasOwnProperty.call(UI_BG_PAGES,v.slice(5)))){uiBgScope=v;uiBgPickedScene=null;refreshUiBgPanelDom()}break}
case'uiBgPick':{uiBgPickedScene=v||null;refreshUiBgPanelDom();break}
case'uiBgStagePetPick':{uiBgStagePetId=v||'';uiBgPickedScene=null;refreshUiBgPanelDom();break}
case'uiBgApplyPanel':{
 const scope=uiBgScopeNorm(uiBgScope);
 const val=uiBgWizardSelection(uiBgWizardPet());
 await applyUiBgValue(scope,val);
 render();
 break
}
case'uiBgCardApply':{
 if(!v||!shopItems.some(x=>x.id===v&&x.kind==='background'))break;
 uiBgPickedScene=v;
 if(uiBgDest==='pet'){
  const p=uiBgCurrentPet();
  if(!p){toast('请先领养一只伙伴');uiBgPickedScene=null;break}
  uiBgStagePetId=p.id;
  await runStageBgPlan(uiBgStageApplyPlan(v,p),p);
 }else{
  await applyUiBgValue(uiBgScopeNorm(uiBgScope),v);
 }
 uiBgPickedScene=null;applyDailyPageBg();render();
 break
}
case'uiBgClearPage':{
 if(!v||!Object.prototype.hasOwnProperty.call(UI_BG_PAGES,v))break;
 const nextPages=Object.assign({},d.uiBgPages||{});delete nextPages[v];
 await savePrefs({uiBgPages:nextPages},{silent:true});
 uiBgPickedScene=null;applyDailyPageBg();render();
 toast('已恢复「'+(UI_BG_PAGES[v]||'该')+'」页为全局界面背景');
 break
}
case'uiBgQuick':{
 const on=v!=='off';
 await savePrefs({uiBgGlobal:on?'daily':'off',uiBgPages:{},dailyPageBg:on},{silent:true});
 uiBgPickedScene=null;applyDailyPageBg();render();
 toast(on?'全部界面已恢复跟随今日天幕':'已关闭全部界面的像素背景');
 break
}
case'uiBgStageApply':{
 const p=uiBgWizardPet(),val=uiBgWizardSelection(p),plan=uiBgStageApplyPlan(val,p);
 if(plan.disabled||!p)break;
 if(plan.kind==='modeDaily'){
  await setStageBgMode('daily');broadcastLookChangeApp();
  toast('全部伙伴舞台已切换为跟随今日天幕');
 }else if(plan.kind==='unequip'){
  await equipBgViaSidecar(p.id,'',p.name);
 }else if(plan.kind==='dailyItem'){
  await equipBgViaSidecar(p.id,plan.item,p.name);
 }else if(plan.kind==='equip'){
  await act('equip',p.id,{item:plan.item,kind:'background'});
 }else if(plan.kind==='buy'){
  await act('buy',p.id,{item:plan.item,kind:'background'});
 }
 if(plan.kind!=='modeDaily'){if(d)d.stageBgMode='shop';delete trial.background;syncShopPreviewId()}
 uiBgPickedScene=null;
 render();
 break
}case'openWeather':openWeatherDialog();break;case'buy':case'equip':{const item=shopItems.find(t=>t.id===v);if(!item)break;if(item.kind==='bubble'){await act(a,null,{item:v});render();break}if(item.kind==='seed'){await act(a,shopPet,{item:v});render();if(a==='buy')showCrop(item.crop);break}if(!shopPet)return toast('请先选择要装备的伙伴');await act(a,shopPet,{item:v});delete trial[item.kind];syncShopPreviewId();if(item.kind==='background')await setStageBgMode('shop');render();break}case'equipBubbleDefault':await act('equip',null,{item:'',kind:'bubble'});render();break;case'unequipOutfitHead':{if(shopPet&&d.pets.some(p=>p.id===shopPet)){delete trial.outfit;delete trial.head;const c1=d.pets.find(p=>p.id===shopPet);if(c1&&c1.outfit)await act('equip',shopPet,{item:'',kind:'outfit'});const c2=d.pets.find(p=>p.id===shopPet);if(c2&&c2.head)await act('equip',shopPet,{item:'',kind:'head'});delete trial.outfit;delete trial.head;syncShopPreviewId();render();}break}
case'unequip':{if(!['outfit','head','background'].includes(v))break;delete trial[v];syncShopPreviewId();if(!shopPet){render();break}await act('equip',shopPet,{item:'',kind:v});render();break}case'careContinue':if(d.active)return toast('请先结束当前学习');$('modal').close();choice=v;page='focus';render();break;case'feed10':case'train10':await act(a==='feed10'?'feed':'train',v,{amount:10});render();showPet(v);careReact(a==='feed10'?'feed':'train');break;case'rename':openPetNameDialog(v);break;case'bath':case'rest':case'train':case'touch':case'play':case'feed':{await act(a,v,{});render();showPet(v);careReact(a);break}case'choosePlanFile':$('planFile')?.click();break;case'planTemplate':download('每日计划导入模板.md','# 我的每日规划\n\n| 时间 | 任务 |\n| --- | --- |\n| 08:00-09:00 | 起床、洗漱、早餐 |\n| 09:00-10:30 | 学习时段 A：填写具体科目和任务 |\n| 10:30-10:45 | 休息 |\n- [ ] 14:00-15:00 阅读 30 页\n','text/markdown;charset=utf-8');toast('模板已下载，填写后可以重新导入');break;case'planSample':await act('planImport',null,{fileName:'内置示例规划.md',text:planSampleText,date:planDate});render();break;case'importPlanText':{const text=$('planPasteText')?.value.trim();if(!text){toast('请先粘贴计划内容');break}await act('planImport',null,{fileName:'粘贴的计划文本',text,date:planDate});render();break}case'planAddItem':if(!activePlan()){await act('planImport',null,{fileName:'自定义规划_'+planDate+'.md',text:planCustomBlankMd,date:planDate});render()}showPlanItemEditor();break;case'planUseTemplate':{const tpl=PLAN_TEMPLATES.find(t=>t.id===v);if(!tpl)break;const exist=(d.plans||[]).find(p=>p.source===tpl.source);if(exist){if(d.activePlan!==exist.id){await act('planSelect',exist.id);toast('已切换至已有规划「'+exist.title+'」')}else toast('该模版已是当前使用的规划')}else{await act('planImport',null,{fileName:tpl.source,text:tpl.md,date:planDate})}planViewFilter='now';render();break}case'planToggleTplPreview':planTplPreview=planTplPreview===v?'':v;render();break;case'planEditItem':showPlanItemEditor(v);break;case'planTitleEdit':showPlanTitleEditor();break;case'planDeleteItem':if(confirm('删除这项每日安排？历史日期的这项打卡记录也会一并清理。')){await act('planItemDelete',v);render()}break;case'planDateShift':shiftPlanDate(Number(v));render();break;case'planDateToday':planDate=isoDayKey();planViewFilter='now';render();break;case'planDelete':if(confirm('确定删除这份规划吗？')){await act('planDelete',v);render()}break;case'closePlanCelebration':$('planCelebration')?.remove();break;case'goal':await act(a,Math.max(1,Math.min(1440,Math.round(Number($('goal').value)||60))));render();break;case'backup':download('FocusPet-backup.json',JSON.stringify({version:3,data:d},null,2),'application/json');break;case'csv':{const q=x=>'"'+String(x).replace(/^[=+\-@]/,"'$&").replace(/"/g,'""')+'"';download('学习记录.csv','\ufeff日期,科目,秒数,宠物\n'+d.records.map(r=>[new Date(r.end).toISOString(),r.subject,r.seconds,r.pet].map(q).join(',')).join('\n'),'text/csv');break}case'copyFpid':await copyText(userFpid);break;case'refreshWx':await loadWxSocial();toast('已刷新伙伴状态');break;case'clearWxQuery':wxQuery='';render();break;case'rankPeriod':rankPeriod=v;render();break;case'statsFilter':statsFilter=v||'all';statsExpanded=false;render();break;case'statsToggleMore':statsExpanded=!statsExpanded;render();break;case'friendReset':friendQuery='';render();break;case'friendAdd':case'friendAccept':case'friendRemove':await api('friend',{id:v,op:{friendAdd:'request',friendAccept:'accept',friendRemove:'remove'}[a]});toast('好友关系已更新');render();break;case'visit':visitId=v;page='visit';render();break;case'gift':case'water':case'steal':{
    const vid=visitId,pi=Number(v);
    try{
     const x=await api('visit',{id:vid,kind:a,pet:v,plot:pi});
     toast(x.message||'互动已完成');
     const kinds=Array.isArray(visitKindsCache[vid])?visitKindsCache[vid].slice():[];
     if(!kinds.includes(a))kinds.push(a);
     visitKindsCache[vid]=kinds;
     if(a==='water'&&Array.isArray(lastVisitGarden)&&lastVisitGarden[pi]){lastVisitGarden[pi]=Object.assign({},lastVisitGarden[pi],{watered:true,readyAt:Math.max(Date.now()+serverOffset,lastVisitGarden[pi].readyAt-5*60000)})}
     if(a==='steal'&&Array.isArray(lastVisitGarden)&&lastVisitGarden[pi]){const gg=Object.assign({},lastVisitGarden[pi]);gg.stolen=(gg.stolen||0)+1;lastVisitGarden[pi]=gg}
    }catch(err){
     const msg=(err&&err.message)||'互动未能完成';
     if(/已经互动/.test(msg)){const kinds=Array.isArray(visitKindsCache[vid])?visitKindsCache[vid].slice():[];if(!kinds.includes(a))kinds.push(a);visitKindsCache[vid]=kinds;toast('今日已完成对该好友的同类互动，明日可再次拜访')}
     else toast(msg);
    }
    try{const mine=await api('me');if(user===mine.id)d=mine.data}catch{}
    try{
     if(page==='visit'){
      const hx=await api('home?id='+encodeURIComponent(vid));
      lastVisitGarden=hx.garden||lastVisitGarden;
      const logWrap=document.querySelector('#socialBody .vl-panel');
      if(logWrap){const tmp=document.createElement('div');tmp.innerHTML=visitLogPanelHtml(hx.visits,true);if(tmp.firstElementChild)logWrap.replaceWith(tmp.firstElementChild)}
     }
    }catch{}
    if(page==='visit'){refreshFarmLiveDom();refreshVisitGiftBtns();const ib=document.querySelector('.vh-inter-body');if(ib)ib.innerHTML=visitInterStateHtml()}
    break;
   }case'farmPlot':farmPlot=Number(v);render();openFarmSeedPop(farmPlot,e.clientX,e.clientY);break;case'closeSeedPop':closeFarmSeedPop();break;case'renderRetry':hideSeedTip();closeFarmSeedPop();closeFarmCropPop();render();break;case'farmCamZoomIn':farmCamZoomBy(1.2);break;
case'farmCamZoom100':farmCamZoomBy(1/Math.max(0.01,farmCam.ts));break;case'farmCamZoomOut':farmCamZoomBy(1/1.2);break;case'closeCropPop':closeFarmCropPop();break;
case'myFarmer':openFarmFarmerPop(e.clientX,e.clientY);break;
case'npcFarmer':npcDoEmote();break;
case'closeFarmerPop':closeFarmFarmerPop();break;
case'openFarmerWardrobe':showFarmerWardrobe();break;
case'farmerWardrobeTab':farmerWardrobeTab=v;document.querySelectorAll('#modal .fw-tabs button').forEach(x=>x.classList.toggle('active',x.dataset.value===v));refreshFwSurfaces();break;
case'fwStagePose':fwStagePose=v;fwEmoteKind='';fwEmoteUntil=0;clearTimeout(fwEmoteTimer);{const b=document.querySelector('#modal .fw-stage-bubble');if(b){b.textContent='';b.style.display='none'}}applyFwStageVisual();break;
case'fwPreviewItem':{const it=FARMER_ITEM_MAP[v];if(!it)break;fwPreview={...(fwPreview||{}),[it.slot]:it.id};refreshFwSurfaces();break}
case'fwResetPreview':fwPreview=null;refreshFwSurfaces();break;
case'farmerEmote':farmerDoEmote(v);if($('modal')?.open&&$('modal').classList.contains('farmer-wardrobe-dialog'))playFwStageEmote(v);break;
case'buyFarmerItem':{await act('buyFarmer',v);const slot=FARMER_ITEM_MAP[v]?.slot;if(fwPreview&&slot){delete fwPreview[slot];if(!Object.keys(fwPreview).length)fwPreview=null}render();refreshFwSurfaces();playFwStageEmote('confetti');farmerDoEmote('confetti');break}
case'equipFarmerItem':{await act('equipFarmer',v);const slot=FARMER_ITEM_MAP[v]?.slot;if(fwPreview&&slot){delete fwPreview[slot];if(!Object.keys(fwPreview).length)fwPreview=null}render();refreshFwSurfaces();playFwStageEmote('wave');farmerDoEmote('wave');break}case'cropInfo':openFarmCropPop(Number(v),e.clientX,e.clientY);break;case'speedGrowPlot':{const idx=Number(v),mins=Math.max(1,Number(b.dataset.minutes)||1);await act('speedGrow',idx,{minutes:mins});render();const gNow=d.garden[idx];if(gNow)openFarmCropPop(idx,cropPopPos.x,cropPopPos.y);else closeFarmCropPop();break;}case'farmHarvestAll':{closeFarmSeedPop();closeFarmCropPop();hideSeedTip();farmPlot=null;await act('harvestAll');render();break}case'farmPlantAll':{closeFarmSeedPop();closeFarmCropPop();hideSeedTip();farmPlot=null;await act('plantAll');render();break}case'farmClearPlot':{const idx=Number(v),g=d.garden&&d.garden[idx];if(!g)break;const key=g.crop||'clover',c=CROPS[key]||CROPS.clover,it=shopItems.find(z=>z.kind==='seed'&&z.crop===key),sp=it?it.price:c.sell*2,rf=c.seeds<=0?0:Math.max(0,Math.min(sp-1,Math.floor(sp*0.3)));if(!confirm('确定铲除第 '+(idx+1)+' 块地的「'+c.name+'」吗？\n铲除后作物不会进入仓库、不可恢复，'+(rf>0?('仅返还 '+rf+' 金币（种子袋买价 '+sp+' 金币）'):'免费作物不返还金币')+'。'))break;closeFarmCropPop();hideSeedTip();farmPlot=null;await act('clearCrop',idx);render();break}case'farmSellAll':{const items=Object.keys(CROPS).filter(k=>(d.barn||{})[k]>0),sum=items.reduce((a,k)=>a+cropPrice(k)*d.barn[k],0),cnt=items.reduce((a,k)=>a+d.barn[k],0);if(!items.length){toast('仓库里还没有可出售的作物');break}if(!confirm('确定把仓库里全部 '+cnt+' 份作物一次卖出，获得 '+sum+' 金币吗？'))break;await act('sellAll');render();break}case'expandFarm':await act('expandFarm');render();break;case'farmPetOpen':showPet(v);break;case'farmFollow':farmCam.follow=!farmCam.follow;render();break;case'farmCamReset':farmCamResetView();break;case'sow':if(farmPlot===null){showSeedTip(b);toast('先点击一块空地，再点种子播种');break}if(!CROPS[v]||!seedCanPlant(v)){showSeedTip(b);toast('这份种子暂时不足，可在提示卡中补货');break}hideSeedTip();closeFarmCropPop();closeFarmSeedPop();await act('plant',farmPlot,{crop:v});farmPlot=null;render();break;case'sowInTip':{const tp=Number(b.dataset.plot);if(!CROPS[v]||!Number.isInteger(tp)||tp<0||tp>=(d.garden||[]).length||d.garden[tp]!==null)break;if(!seedCanPlant(v)){showSeedTip(b);break}hideSeedTip();closeFarmCropPop();closeFarmSeedPop();await act('plant',tp,{crop:v});farmPlot=null;render();break;}
case'seedBuyOpen':{seedTipCursor=null;showSeedTip(b);break}
case'seedBuyOnly':{const item=shopItems.find(z=>z.kind==='seed'&&z.crop===v);if(!item)break;await act('buy',null,{item:item.id});refreshSeedSurfaces(v);const next=document.querySelector(`#farmSeedPop [data-seed-tip="${v}"]`)||document.querySelector(`.seed-btn[data-seed-tip="${v}"]`);if(next)showSeedTip(next);break}
case'seedBuyPlant':{const item=shopItems.find(z=>z.kind==='seed'&&z.crop===v),tipPlot=b.dataset.plot===''?null:Number(b.dataset.plot),target=tipPlot===null?farmPlot:tipPlot;if(!item)break;if(!isAdmin()&&d.coins<item.price)return toast(`金币不足，还差 ${item.price-d.coins} 金币`);if(target===null||target===undefined||d.garden[target]!==null){await act('buy',null,{item:item.id});refreshSeedSurfaces(v);const next=document.querySelector(`#farmSeedPop [data-seed-tip="${v}"]`)||document.querySelector(`.seed-btn[data-seed-tip="${v}"]`);if(next)showSeedTip(next);break}await act('buy',null,{item:item.id});farmPlot=target;hideSeedTip();closeFarmSeedPop();await act('plant',target,{crop:v});farmPlot=null;render();break}case'sell':await act('sell',v,{amount:b.dataset.amount==='all'?'all':Math.max(1,Number(b.dataset.amount)||1)});render();break;case'plant':await act(a,Number(v),{crop:($('crop'+v)||{}).value||'clover'});render();break;case'harvest':{const hIdx=Number(v),hCrop=d.garden[hIdx]?.crop||'clover',hQty=Math.max(1,2-(d.garden[hIdx]?.stolen||0));farmPlot=null;closeFarmSeedPop();closeFarmCropPop();hideSeedTip();await act('harvest',hIdx);render();playHarvestFx(hIdx,hCrop,hQty);break;}case'journalFilter':journalFilter=v;render();break;case'journalTagFilter':journalTag=v;if(page==='profile'){journalFilter='all';journalDayFilter='';page='journal';window.scrollTo(0,0)}render();break;case'journalDayFilter':journalDayFilter=v;render();break;case'journalRefresh':await loadJournal();break;case'journalMore':await loadJournal(true);break;case'journalMood':journalMood=v;document.querySelectorAll('.j-mood').forEach(x=>x.classList.toggle('selected',x.dataset.value===v));break;case'journalTagPick':if(journalTags.includes(v))journalTags=journalTags.filter(t=>t!==v);else if(journalTags.length>=3)toast('一篇记录最多选 3 个话题');else journalTags.push(v);document.querySelectorAll('.j-tagpick').forEach(x=>x.classList.toggle('selected',journalTags.includes(x.dataset.value)));break;case'journalPrompt':{const inp=$('journalText');if(inp){if(inp.value.trim())toast('顺着现在的思路接着写就好');else{inp.value=J_PROMPTS[Math.floor(Math.random()*J_PROMPTS.length)];journalDraft=inp.value;journalDirty=true;if($('jCount'))$('jCount').textContent=String(inp.value.length);inp.focus()}}break}case'journalBackToday':journalEditDay='';journalDirty=false;{const m=journalMeta?.myToday;journalDraft=m?m.content:'';journalMood=m?.mood||'充实';journalTags=m?[...m.tags]:[]}$('jComposerBox').innerHTML=journalComposerInner();break;case'journalBackComposer':if(journalDayFilter){journalDayFilter='';render()}$('journalText')?.focus();$('jComposerBox')?.scrollIntoView({behavior:'smooth',block:'start'});break;case'journalPublish':{const txt=($('journalText')?.value||'').trim();if(!txt){toast('先写一小段今天的心得吧');$('journalText')?.focus();break}const x=await api('journal',{op:'publish',day:journalEditDay||undefined,content:txt,mood:journalMood,tags:journalTags});journalDraft='';journalDirty=false;journalMood='充实';journalTags=[];journalEditDay='';journalHydrated=true;journalFilter='all';journalDayFilter='';journalTag='';if(x.post?.day===isoDayKey())journalTodayDone=true;toast(x.message);render();break}case'journalEdit':{const p=findJPost(v);if(!p)break;journalEditDay=p.day===isoDayKey()?'':p.day;journalDraft=p.content;journalMood=p.mood||'充实';journalTags=[...(p.tags||[])];journalDirty=true;if(page!=='journal'){journalFilter='all';journalTag='';journalDayFilter='';page='journal';render();window.scrollTo(0,0);setTimeout(()=>{$('journalText')?.focus();$('jComposerBox')?.scrollIntoView({behavior:'smooth',block:'start'})},400);break}render();$('journalText')?.focus();$('jComposerBox')?.scrollIntoView({behavior:'smooth',block:'start'});break}case'journalDelete':if(confirm('确定删除这篇记录吗？下面的点赞和评论也会一起删除。')){const x=await api('journal',{op:'delete',id:v});toast(x.message);render()}break;case'journalLike':{const r=await api('journal',{op:'like',id:v});document.querySelectorAll(`.j-like[data-value="${v}"]`).forEach(btn=>{btn.classList.toggle('liked',r.liked);btn.setAttribute('aria-pressed',String(r.liked));btn.querySelector('.j-heart').textContent=r.liked?'♥':'♡';btn.querySelector('b').textContent=r.likeCount;btn.querySelector('.j-like-word').textContent=r.liked?'已赞':'点赞';if(r.liked){btn.classList.remove('pop');void btn.offsetWidth;btn.classList.add('pop')}});const p=findJPost(v);if(p){if(profileData?.rows&&p.liked!==r.liked&&page==='profile'&&p.uid===profileData.profile.id){profileData.stats.likeTotal+=r.liked?1:-1;if($('hpStatLikes'))$('hpStatLikes').textContent=profileData.stats.likeTotal}p.liked=r.liked;p.likeCount=r.likeCount}break}case'journalFocusInput':{const inp=$('jin-'+v);if(inp){inp.focus();inp.scrollIntoView({behavior:'smooth',block:'center'})}break}case'journalCommentSend':await sendJournalComment(v);break;case'journalDelComment':{const [pid,cid]=String(v).split('|'),r=await api('journal',{op:'delComment',id:pid,cid}),p=findJPost(pid);if(p){p.comments=r.comments;p.commentCount=r.commentCount}const box=$('jc-'+pid);if(box)box.innerHTML=journalCommentsInner(p||{id:pid,mine:profileData?.isMe||false,comments:r.comments});const cb=document.querySelector(`.j-cbtn[data-value="${pid}"] b`);if(cb)cb.textContent=r.commentCount;break}case'avatarUploadBtn':$('avatarFile')?.click();break;case'avatarPreset':await act('profileUpdate',{avatar:'pet:'+Number(v)});header();if($('modal').open)showProfile();if(page==='profile')await loadProfilePage();else if(page==='journal')loadJournal();break;case'avatarDefault':await act('profileUpdate',{avatar:''});header();if($('modal').open)showProfile();if(page==='profile')await loadProfilePage();else if(page==='journal')loadJournal();break;case'bioSave':{const val=($('bioInput')?.value||'').trim();if(val.length>60){toast('个性签名最多 60 字');break}await act('profileUpdate',{bio:val});if(page==='profile')await loadProfilePage();break}case'bubbleSkinPick':await act('profileUpdate',{bubbleSkin:v});applyBubbleSkin();render();showBubbleStudio();break;case'bubbleMixToggle':await act('profileUpdate',{bubbleMix:d.bubbleMix===false});showBubbleStudio();break;case'bubbleRangeSet':if(v!=='full'&&v!=='top')break;d.bubbleRange=v;applyBubbleRange();if($('modal').open&&$('modal').classList.contains('bubble-studio-dialog'))showBubbleStudio();else if(page==='settings')render();await act('profileUpdate',{bubbleRange:v});applyBubbleRange();if($('modal').open&&$('modal').classList.contains('bubble-studio-dialog'))showBubbleStudio();break;case'bubbleDensitySet':if(!BUBBLE_DENSITY_CONF[v])break;await savePrefs({bubbleDensity:v});applyBubbleDensity();if($('modal').open&&$('modal').classList.contains('bubble-studio-dialog'))showBubbleStudio();else if(page==='settings')render();break;
   case'bubbleEnableToggle':if(bubbleDensityMode()==='off')await savePrefs({bubbleOff:false});else await savePrefs({bubbleDensity:'off'});applyBubbleDensity();if($('modal').open&&$('modal').classList.contains('bubble-studio-dialog'))showBubbleStudio();else if(page==='settings')render();break;
   case'dailyPageBgToggle':{const pg=page||'focus',on=dailyPageBgOn(pg),nextPages=Object.assign({},d.uiBgPages||{});nextPages[pg]=on?'off':'daily';await savePrefs({uiBgPages:nextPages},{silent:true});applyDailyPageBg();render();toast(on?'本页已恢复经典浅色背景':'本页界面像素背景已开启');break}
   case'farmMbtiPick':{
    const code=normFarmMbti(v),cg=mbtiCardPreviewGender(code);
    if(code)mbtiCardGenderMap[code]=cg;
    await savePrefs({farmMbti:code,farmMbtiGender:cg});
    if($('modal')&&$('modal').open&&$('modal').classList.contains('mbti-farmer-dialog'))$('modalContent').innerHTML=mbtiFarmerDialogHtml();
    if(page==='farm'||page==='room'||page==='visit')render();
    break;
   }
   case'farmMbtiGenderPick':{
    const g=v==='f'?'f':'m',mc=normFarmMbti(b.dataset.mbti)||myFarmMbti();
    mbtiCardGenderMap[mc]=g;
    await savePrefs({farmMbti:mc,farmMbtiGender:g});
    if($('modal')&&$('modal').open&&$('modal').classList.contains('mbti-farmer-dialog'))$('modalContent').innerHTML=mbtiFarmerDialogHtml();
    if(page==='farm'||page==='room'||page==='visit')render();
    break;
   }
   case'farmMbtiEditProfile':if($('modal')&&$('modal').open)$('modal').close();openProfileEditDialog();break;
   case'hostFarmerGreet':{const mc=visitOwnerMbti();toast('房主 MBTI 形象 · '+mc+' '+MBTI_FARMER_NAMES[mc]);break}case'bubbleShopUse':await act('equip',null,{item:v,kind:'bubble'});applyBubbleSkin();render();showBubbleStudio();break;case'bubbleShopBuy':await act('buy',null,{item:v});applyBubbleSkin();render();showBubbleStudio();break;case'goMyProfile':$('modal').close();openProfilePage(user);break;case'copyProfileFpid':await copyText(v);break}},['friendAdd','friendAccept','friendRemove'].includes(a))});
{const avIn=document.createElement('input');avIn.type='file';avIn.id='avatarFile';avIn.accept='image/png,image/jpeg,image/webp';avIn.hidden=true;document.body.append(avIn)}
document.addEventListener('change',e=>{
 if(e.target.id==='avatarFile'){const f=e.target.files?.[0];e.target.value='';if(f)handleAvatarFile(f);return}
 if(e.target.id==='planFile'){const file=e.target.files?.[0];importPlanFile(file);return}
 if(!d)return;
 if(e.target.dataset.planCheck){const id=e.target.dataset.planCheck,done=e.target.checked,date=e.target.dataset.planDate;queueCheck(async()=>{const x=await act('planCheck',id,{done,date});$('toast').classList.remove('show');render();if(x.celebrate)showPlanCelebration()})}
 if(e.target.id==='planSelect')run(async()=>{await act('planSelect',e.target.value);render()});
 if(e.target.id==='planDateInput'&&e.target.value){planDate=e.target.value;render()}
 if(e.target.id==='shopPet'){if(e.target.value.startsWith('demo:')){shopDemoType=Number(e.target.value.slice(5));shopPet=''}else shopPet=e.target.value;const npType=shopPet?(d.pets.find(p=>p.id===shopPet)?.type??shopDemoType):shopDemoType;for(const k of ['outfit','head']){const z=shopItems.find(x=>x.id===trial[k]);if(z&&z.petType!==undefined&&z.petType!==npType)delete trial[k]}syncShopPreviewId();render()}
 if(e.target.id==='uiBgPageScope'){uiBgScope=uiBgScopeNorm(e.target.value);uiBgPickedScene=null;render()}
 if(e.target.id==='visibility')run(async()=>{await act('visibility',e.target.checked);render()})
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')$('planCelebration')?.remove();if(e.key==='Enter'&&!e.shiftKey&&e.target.dataset&&e.target.dataset.jcomment){e.preventDefault();run(()=>sendJournalComment(e.target.dataset.jcomment))}});
document.addEventListener('input',e=>{if(e.target.id==='journalText'){journalDraft=e.target.value;journalDirty=true;if($('jCount'))$('jCount').textContent=String(e.target.value.length)}});
setInterval(tick,500);setInterval(async()=>{if(!d||busy)return;try{const x=await api('me');if(!busy&&user===x.id){const had=!!d.active;d=x.data;serverOffset=x.serverNow-Date.now();header();if(!document.querySelector('.actor-pressing,.actor-grabbing,.farm-viewport.dragging')&&(page==='room'||page==='farm'||(page==='focus'&&had!==!!d.active)))render()}}catch{}},30000);function lookStampVal(){try{return Number(localStorage.getItem('fpPetLookUpdated')||0)||0}catch{return 0}}
async function pullExternalLook(force=false){
 if(!user||!d||lookSyncPulling||busy)return;
 const st=lookStampVal();
 if(!force&&st<=lookSyncStamp)return;
 const now=Date.now();
 if(!force&&now-lookSyncLastAt<900)return;
 lookSyncStamp=st;lookSyncLastAt=now;lookSyncPulling=true;
 try{
  const x=await api('me');
  if(user===x.id&&!busy){
   d=x.data;if(x.serverNow)serverOffset=x.serverNow-Date.now();
   header();applyBubbleSkin();applyDailyPageBg();render();
   try{if(typeof window.__fpBuddyPushSync==='function')window.__fpBuddyPushSync()}catch{}
  }
 }catch{}finally{lookSyncPulling=false}
}
addEventListener('storage',e=>{
 if(!user||!d||!e.key)return;
 if(e.key==='fpPetLookUpdated'||e.key==='fpStageBgMode_'+(user||''))pullExternalLook(true);
});
addEventListener('focus',()=>{pullExternalLook(false)});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)pullExternalLook(false)});
setInterval(()=>{if(user&&d&&!document.hidden)pullExternalLook(false)},3500);
lookSyncStamp=lookStampVal();loadMe().then(()=>{lookSyncStamp=lookStampVal()}).catch(e=>{window.__loadMeErrors=(window.__loadMeErrors||0)+1;console.error('loadMe failed',e);try{renderErrorState()}catch{}try{initWeatherForUser()}catch{}try{toast('页面初始化遇到问题，请点击重新加载本页')}catch{}});

// Gallery filtering and full-size 3D preview, independent of gameplay state.
function filterDex(){const q=$('dexSearch')?.value.trim().toLowerCase()||'',r=$('dexRarity')?.value||'';document.querySelectorAll('[data-dex-index]').forEach(el=>{const p=species[+el.dataset.dexIndex];el.hidden=!( (!r||p.rarity===r)&&(!q||(p.name+p.title+p.rarity).toLowerCase().includes(q)) );});}
document.addEventListener('input',e=>{if(e.target.id==='dexSearch')filterDex()});document.addEventListener('change',e=>{if(e.target.id==='dexRarity')filterDex()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-preview]');if(!b)return;const i=+b.dataset.preview,p=species[i];if(!p)return;const dlg=document.createElement('dialog');dlg.className='dex-detail';dlg.innerHTML=`<div class="dex-detail-head"><div><div class="eyebrow">TURNAROUND / ${p.rarity}</div><h2>${p.name} · ${p.title}</h2></div><button class="outline">关闭</button></div><div class="scene">${art(i,7200)}</div><p class="muted" style="margin-top:12px">像素视角 · 拖动 / 自动旋转 / Ctrl+滚轮缩放，轻点伙伴会回应你。此预览不改变学习或解锁进度。</p>`;dlg.querySelector('button').onclick=()=>dlg.close();dlg.addEventListener('close',()=>dlg.remove(),{once:true});document.body.append(dlg);dlg.showModal();});
setInterval(()=>{if(user&&d)fetch('/api/ping',{method:'POST',headers:{'Content-Type':'application/json'},body:'{}'}).catch(()=>{})},20000);



/* ==================== 实时天气与像素天气氛围 ==================== */
const WX_CITY_COORDS={"北京":[39.9042,116.4074],"上海":[31.2304,121.4737],"杭州":[30.2741,120.1551],"成都":[30.5728,104.0668],"广州":[23.1291,113.2644],"深圳":[22.5431,114.0579],"武汉":[30.5928,114.3055],"西安":[34.3416,108.9398],"南京":[32.0603,118.7969],"苏州":[31.2989,120.5853],"无锡":[31.4912,120.3119],"宁波":[29.8683,121.544],"温州":[27.9938,120.6994],"合肥":[31.8206,117.2272],"福州":[26.0745,119.2965],"厦门":[24.4798,118.0894],"南昌":[28.682,115.8579],"济南":[36.6512,117.1201],"青岛":[36.0671,120.3826],"烟台":[37.4638,121.4479],"郑州":[34.7466,113.6254],"洛阳":[34.6187,112.454],"长沙":[28.2282,112.9388],"天津":[39.0842,117.2],"重庆":[29.563,106.5516],"石家庄":[38.0428,114.5149],"太原":[37.8706,112.5489],"沈阳":[41.8057,123.4315],"大连":[38.914,121.6147],"长春":[43.8171,125.3235],"哈尔滨":[45.8038,126.5349],"南宁":[22.817,108.3669],"桂林":[25.2736,110.29],"海口":[20.044,110.1999],"三亚":[18.2528,109.5119],"贵阳":[26.647,106.6302],"昆明":[25.0389,102.7183],"拉萨":[29.6525,91.1721],"兰州":[36.0611,103.8343],"西宁":[36.6171,101.7782],"银川":[38.4872,106.2309],"乌鲁木齐":[43.8256,87.6168],"呼和浩特":[40.8426,111.7492],"香港":[22.3193,114.1694],"澳门":[22.1987,113.5439],"台北":[25.033,121.5654],"徐州":[34.2618,117.1848],"佛山":[23.0215,113.1214],"东莞":[23.0207,113.7518],"珠海":[22.271,113.5767]};
const WX_FX_OPTIONS=[['auto','跟随真实天气'],['sun','晴朗日光'],['cloud','多云流云'],['rain','细雨绵绵'],['snow','飘雪氛围'],['storm','雷雨风暴'],['fog','薄雾朦胧'],['off','关闭氛围']];
let wxState={data:null,kind:'sun',temp:null,label:'同步中',city:'北京',loading:false,locating:false,error:'',updatedAt:0};
let wxFxRaf=0,wxFxCanvas=null,wxFxBgCanvas=null,wxFxParts=[],wxFxKindNow='',wxFxLastT=0,wxFlash=0,wxNextFlash=8,wxTimer=null,wxReqSeq=0,wxSkyLayerEl=null;
function wxValidGeo(g){return typeof g==='string'&&/^\s*-?\d{1,2}(?:\.\d+)?\s*,\s*-?\d{1,3}(?:\.\d+)?\s*$/.test(g)}
function wxCityName(){
 const wc=d&&d.weatherCity;
 if(wc==='自动定位')return '自动定位';
 return (wc&&Object.prototype.hasOwnProperty.call(WX_CITY_COORDS,wc))?wc:'北京';
}
function wxCacheKey(){
 const wc=wxCityName();
 if(wc==='自动定位'){const g=d&&wxValidGeo(d.weatherGeo)?d.weatherGeo.trim():'';if(g)return 'geo:'+g;return 'city:北京'}
 return 'city:'+wc;
}
function wxNearestCityLabel(lat,lon){
 let best='当前位置',bd=1e9;
 for(const [n,c] of Object.entries(WX_CITY_COORDS)){const dd=(c[0]-lat)*(c[0]-lat)+(c[1]-lon)*(c[1]-lon);if(dd<bd){bd=dd;best=n}}
 return bd<1.44?best:'当前位置';
}
function wxKindOfCode(code,precip){
 code=Number(code)||0;
 if(code===95||code===96||code===99)return 'storm';
 if(code===71||code===73||code===75||code===77||code===85||code===86)return 'snow';
 if([51,53,55,56,57,61,63,65,66,67,80,81,82].includes(code)||Number(precip)>0.05)return 'rain';
 if(code===45||code===48)return 'fog';
 if(code===2||code===3)return 'cloud';
 return 'sun';
}
function wxShortLabelJs(code){
 code=Number(code)||0;
 if(code===0)return '晴';
 if(code===1)return '晴间多云';
 if(code===2)return '多云';
 if(code===3)return '阴';
 if(code===45||code===48)return '雾';
 if([51,53,55,56,57].includes(code))return '毛毛雨';
 if([61,80].includes(code))return '小雨';
 if([63,81].includes(code))return '中雨';
 if([65,66,67,82].includes(code))return '大雨';
 if(code===71)return '小雪';
 if(code===73)return '中雪';
 if(code===75||code===77)return '大雪';
 if(code===85)return '阵雪';
 if(code===86)return '暴雪';
 if(code===95)return '雷阵雨';
 if(code===96||code===99)return '雷雨冰雹';
 return '多云';
}
function wxFromWmo(code,temp,precip,isDay,cityLabel){
 code=Number(code)||0;precip=Number(precip)||0;
 const kind=wxKindOfCode(code,precip),label=wxShortLabelJs(code),t=Math.round((Number(temp)||0)*10)/10;
 return {ok:true,hv:2,city:cityLabel||'北京',temp:t,code,weatherLabel:label,shortLabel:label,kind,isDay:isDay!==false&&isDay!==0,precip,high:t,low:t,feelsLike:t,humidity:null,wind:0,hourly:[]};
}
function wxNormalizeWeather(data){
 if(!data||typeof data!=='object')return null;
 const code=Number(data.code)||0,precip=Number(data.precip)||0;
 const kind=wxKindOfCode(code,precip);
 const t=Number(data.temp)||0;
 const label=data.shortLabel||wxShortLabelJs(code)||data.weatherLabel||'多云';
 const isDay=!(data.isDay===false||data.isDay===0);
 const hourly=(Array.isArray(data.hourly)?data.hourly:[]).slice(0,8).map(h=>{
  const hc=Number(h&&h.code)||0;
  return {time:String(h&&h.time||''),label:String(h&&(h.label||h.time)||''),temp:Math.round((Number(h&&h.temp)||0)*10)/10,code:hc,kind:wxKindOfCode(hc,0),isDay:!(h&&h.isDay===false)};
 });
 return Object.assign({},data,{
  ok:true,hv:2,code,kind,temp:t,isDay,precip,
  weatherLabel:data.weatherLabel||label,shortLabel:label,
  high:typeof data.high==='number'?Math.round(data.high):Math.round(t),
  low:typeof data.low==='number'?Math.round(data.low):Math.round(t),
  feelsLike:typeof data.feelsLike==='number'?Math.round(data.feelsLike*10)/10:Math.round(t*10)/10,
  humidity:typeof data.humidity==='number'?Math.round(data.humidity):null,
  wind:typeof data.wind==='number'?Math.round(data.wind*10)/10:0,
  hourly
 });
}
function wxTimeout(p,ms){let id=0;const t=new Promise((_,rej)=>{id=setTimeout(()=>rej(Error('天气请求超时')),ms)});return Promise.race([p,t]).finally(()=>{clearTimeout(id)})}
async function wxFetchOpenMeteo(lat,lon,cityLabel){
 const url='https://api.open-meteo.com/v1/forecast?latitude='+Number(lat).toFixed(4)+'&longitude='+Number(lon).toFixed(4)+'&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,precipitation,wind_speed_10m,is_day&hourly=temperature_2m,weather_code,is_day&daily=temperature_2m_max,temperature_2m_min&forecast_days=2&timezone=Asia%2FShanghai';
 const r=await wxTimeout(fetch(url,{cache:'no-store'}),6500);
 if(!r.ok)throw Error('气象服务暂未连通');
 const j=await r.json();
 if(!j||!j.current)throw Error('气象数据格式异常');
 const c=j.current,base=wxFromWmo(c.weather_code,c.temperature_2m,c.precipitation,c.is_day,cityLabel);
 base.high=Array.isArray(j.daily&&j.daily.temperature_2m_max)?Math.round(Number(j.daily.temperature_2m_max[0])):base.high;
 base.low=Array.isArray(j.daily&&j.daily.temperature_2m_min)?Math.round(Number(j.daily.temperature_2m_min[0])):base.low;
 base.feelsLike=typeof c.apparent_temperature==='number'?Math.round(c.apparent_temperature*10)/10:base.temp;
 base.humidity=typeof c.relative_humidity_2m==='number'?Math.round(c.relative_humidity_2m):null;
 base.wind=typeof c.wind_speed_10m==='number'?Math.round(c.wind_speed_10m*10)/10:0;
 const hh=j.hourly;
 if(hh&&Array.isArray(hh.time)){
  let start=0;
  const curT=String(c.time||'');
  for(let i=0;i<hh.time.length;i++){if(String(hh.time[i])>=curT.slice(0,13)+':00'){start=i;break}}
  const list=[];
  for(let i=start;i<Math.min(hh.time.length,start+8);i++){
   const hc=Number(hh.weather_code&&hh.weather_code[i])||0,dis=Number(hh.is_day&&hh.is_day[i]);
   const ts=String(hh.time[i]||''),hm=ts.slice(11,16);
   list.push({time:hm,label:Number(hm.slice(0,2))+'时',temp:Math.round(Number(hh.temperature_2m[i])||0),code:hc,kind:wxKindOfCode(hc,0),isDay:dis!==0});
  }
  base.hourly=list;
 }
 return base;
}
function wxApplyWeatherData(data,at){
 const norm=wxNormalizeWeather(data);
 if(!norm)return;
 wxState.data=norm;wxState.kind=norm.kind||'cloud';wxState.temp=norm.temp;
 wxState.label=norm.shortLabel||norm.weatherLabel||'天气';wxState.city=norm.city||wxState.city;
 wxState.updatedAt=at||Date.now();wxState.error='';
}
function wxEffectiveFx(){
 if(!user||!d)return 'off';
 const m=(d.weatherFx&&WX_FX_OPTIONS.some(o=>o[0]===d.weatherFx))?d.weatherFx:'auto';
 return m==='auto'?(wxState.kind||'sun'):m;
}
function wxSkyIcon(kind,size=20,color='#3f7fd9',isDay=true){
 const isWhite=String(color).toLowerCase()==='#ffffff';
 const st=`fill="none" stroke="${color}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"`;
 const cloudD='M6.2 16.8h11.4a3.4 3.4 0 0 0 .4-6.77A5.4 5.4 0 0 0 7.4 8.5a4.15 4.15 0 0 0-1.2 8.3z';
 const cloud=(dy=0)=>`<g transform="translate(0 ${dy})" fill="${color}" fill-opacity="${isWhite?0.94:0.14}" stroke="${color}" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><path d="${cloudD}"/></g>`;
 let body='';
 if(kind==='moon'||(kind==='sun'&&!isDay)){
  body=`<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z" fill="${color}" fill-opacity="${isWhite?0.9:0.16}" stroke="${color}" stroke-width="1.5" stroke-linejoin="round"/>`;
 }else if(kind==='sun'){
  let rays='';
  for(let a=0;a<8;a++){
   const r=a*Math.PI/4,c=Math.cos(r),s=Math.sin(r);
   rays+=`<line x1="${(12+c*6.5).toFixed(2)}" y1="${(12+s*6.5).toFixed(2)}" x2="${(12+c*8.5).toFixed(2)}" y2="${(12+s*8.5).toFixed(2)}"/>`;
  }
  body=`<circle cx="12" cy="12" r="4.1" fill="${color}" fill-opacity="${isWhite?0.96:0.18}" stroke="${color}" stroke-width="1.6"/><g ${st}>${rays}</g>`;
 }else if(kind==='rain'){
  body=`${cloud(-1.6)}<g ${st}><line x1="8" y1="18" x2="7" y2="21.2"/><line x1="12.5" y1="18" x2="11.5" y2="21.2"/><line x1="17" y1="18" x2="16" y2="21.2"/></g>`;
 }else if(kind==='storm'){
  body=`${cloud(-1.6)}<path d="M12.8 16.4 10.2 19.9h2.6l-1 2.5" fill="none" stroke="${color}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`;
 }else if(kind==='snow'){
  body=`${cloud(-1.3)}<g fill="${color}"><circle cx="7.8" cy="18.9" r="1.2"/><circle cx="12" cy="20.5" r="1.2"/><circle cx="16.2" cy="18.9" r="1.2"/></g>`;
 }else if(kind==='fog'){
  body=`${cloud(-2.4)}<g ${st}><line x1="5.5" y1="18.2" x2="18.5" y2="18.2"/><line x1="7.5" y1="21.2" x2="16.5" y2="21.2"/></g>`;
 }else{
  if(kind==='cloud'&&isDay===false){
   body=`<path d="M18.5 9.5a4.2 4.2 0 1 1-5-5.4 3.4 3.4 0 0 0 5 5.4z" fill="${color}" fill-opacity="${isWhite?0.88:0.16}" stroke="${color}" stroke-width="1.35" stroke-linejoin="round"/>${cloud(1.2)}`;
  }else{
   body=cloud(0);
  }
 }
 return `<svg class="wx-ico" width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true">${body}</svg>`;
}

function wxPixelIcon(kind,size=20,color='#3f7fd9',isDay=true){return wxSkyIcon(kind,size,color,isDay)}
function ensureWxTopPill(){
 let el=$('wxTopPill');
 if(!el){
  const tr=document.querySelector('.top-right');
  if(tr){el=document.createElement('button');el.type='button';el.id='wxTopPill';el.className='wx-pill';el.dataset.action='openWeather';el.setAttribute('aria-haspopup','dialog');tr.prepend(el)}
 }
 return el;
}
let wxRetryCount=0,wxRetryTimer=0,wxLastCityKey='';
function wxCityLabel(){
 const wc=wxCityName();
 if(wc!=='自动定位')return wc;
 const dc=wxState.data&&wxState.data.city;
 if(dc&&dc!=='自动定位')return dc;
 return wxState.error?'定位失败':'定位中';
}
function wxFarmChipInnerHtml(owned){
 const dat=wxState.data,kind=dat?wxState.kind:'cloud',isDay=dat?dat.isDay!==false:true,temp=(dat&&wxState.temp!==null&&wxState.temp!==undefined)?Math.round(Number(wxState.temp))+'°':'--';
 const label=wxState.loading&&!dat?'同步天气中':(dat?wxState.label:(wxState.error?'点击重试天气':'同步天气中'));
 return `<span class="fw-icon">${wxPixelIcon(kind,22,'#3f7fd9',isDay)}</span><div><b>${esc(wxCityLabel())} ${temp} · ${esc(label)}</b><small>现有 ${owned} 块地 · 萌宠自由放养中</small></div>`;
}
function syncFarmWeatherChip(){
 try{
  const chips=document.querySelectorAll('[data-farm-weather-chip]');
  if(!chips.length||!d)return;
  const owned=Array.isArray(d.garden)?d.garden.length:0;
  chips.forEach(el=>{const h=wxFarmChipInnerHtml(owned);if(el._chipHtml!==h){el._chipHtml=h;el.innerHTML=h}});
 }catch(e){console.error('syncFarmWeatherChip',e)}
}
function wxScheduleRetry(){
 if(wxRetryTimer||!user||!d||wxRetryCount>=3)return;
 const delays=[12000,30000,60000],ms=delays[Math.min(wxRetryCount,delays.length-1)],seq=wxReqSeq,u0=user;
 wxRetryCount++;
 wxRetryTimer=setTimeout(()=>{wxRetryTimer=0;if(user===u0&&seq===wxReqSeq&&!document.hidden&&wxState.error)refreshWeather(true)},ms);
}

function renderWxPill(){
 const el=ensureWxTopPill();if(!el)return;
 if(!user||!d){el.hidden=true;return}
 el.hidden=false;
 const wm=d.weatherFx&&d.weatherFx!=='auto'?d.weatherFx:'';
 const modeTag=wm==='off'?'氛围关':(wm?'氛围':'');
 const tempTxt=(wxState.temp!==null&&wxState.temp!==undefined&&wxState.data)?Math.round(Number(wxState.temp))+'°':'--';
 const label=wxState.loading&&!wxState.data?'同步中':(wxState.data?wxState.label:(wxState.error?'点击重试':'同步中'));
 const isDay=wxState.data?wxState.data.isDay!==false:true;
 const iconKind=wxState.data?wxState.kind:'cloud';
 const inner=`${wxPixelIcon(iconKind,20,'#3f7fd9',isDay)}<span class="wx-p-city">${esc(wxCityLabel())}</span><b class="wx-p-temp">${tempTxt}</b><span class="wx-p-label">${esc(label)}</span>${modeTag?`<em class="wx-p-mode">${modeTag}</em>`:''}`;
 if(el._wxHtml!==inner){el._wxHtml=inner;el.innerHTML=inner}
 el.title='点击查看实时天气、逐小时预报与天气氛围'+(wxState.error?('（'+wxState.error+'）'):'');
 syncFarmWeatherChip();
}
function wxFloatHidden(){
 try{return localStorage.getItem('fpWxFloatHidden_'+(user||''))==='1'}catch{return false}
}
function wxHeroClass(kind,isDay){
 if(kind==='sun')return isDay===false?'h-moon':'h-sun';
 if(kind==='moon')return 'h-moon';
 if(kind==='cloud')return isDay===false?'h-nightcloud':'h-cloud';
 return ['rain','snow','storm','fog'].includes(kind)?('h-'+kind):'h-cloud';
}
function renderWxFloat(){
 let el=$('wxFloatWidget');
 const show=!!(user&&d&&!wxFloatHidden()&&!(d.weatherFx==='off'));
 if(!show){if(el)el.remove();return}
 const dat=wxState.data;
 const kind=dat?wxState.kind:'sun',isDay=dat?dat.isDay!==false:true;
 const cls=wxHeroClass(kind,isDay);
 const tempTxt=dat&&wxState.temp!==null?Math.round(Number(wxState.temp))+'°':'--';
 const city=wxCityLabel();
 const label=wxState.loading&&!dat?'同步中':(dat?wxState.label:(wxState.error?'点击重新同步':'同步天气'));
 const high=dat?dat.high:0,low=dat?dat.low:0;
 const html=`${dat?`<span class="wx-f-hl">最高 ${high}° 最低 ${low}°</span>`:`<span class="wx-f-hl">${wxState.error?'同步未成功，点击重试':'正在同步天气数据'}</span>`}`;
 const inner=`<button type="button" class="wx-f-close" data-wx-float-close aria-label="关闭桌面天气小卡" title="关闭天气小卡"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
 <div class="wx-f-city">${esc(city)}</div>
 <div class="wx-f-main"><div class="wx-f-temp">${tempTxt}</div><div class="wx-f-ico">${wxSkyIcon(kind,36,'#ffffff',isDay)}</div></div>
 <div class="wx-f-cond">${esc(label)}</div>
 ${html}`;
 if(!el){
  el=document.createElement('div');el.id='wxFloatWidget';el.setAttribute('role','button');el.tabIndex=0;el.title='点击或拖动调整位置 · 点击查看天气详情';
  el.innerHTML=inner;el._wxHtml=inner;
  const applyCustomPos=(x,y)=>{
   const maxX=Math.max(8,window.innerWidth-el.offsetWidth-8),maxY=Math.max(8,window.innerHeight-el.offsetHeight-8);
   const nx=Math.round(Math.min(maxX,Math.max(8,x))),ny=Math.round(Math.min(maxY,Math.max(8,y)));
   el.style.left=nx+'px';el.style.top=ny+'px';el.style.right='auto';el.style.bottom='auto';
   return {x:nx,y:ny};
  };
  try{
   const pos=JSON.parse(localStorage.getItem('fpWxFloatPos_'+user)||'null');
   if(pos&&Number.isFinite(pos.x)&&Number.isFinite(pos.y))requestAnimationFrame(()=>applyCustomPos(pos.x,pos.y));
  }catch{}
  el.addEventListener('pointerdown',e=>{
   if(e.button!==0||e.target.closest('[data-wx-float-close]'))return;
   const r=el.getBoundingClientRect(),sx=e.clientX,sy=e.clientY;
   let moved=false;
   const onMove=ev=>{
    const dx=ev.clientX-sx,dy=ev.clientY-sy;
    if(!moved&&dx*dx+dy*dy<36)return;
    moved=true;el.classList.add('is-dragging');
    applyCustomPos(r.left+dx,r.top+dy);
   };
   const onUp=()=>{
    window.removeEventListener('pointermove',onMove);
    window.removeEventListener('pointerup',onUp);
    window.removeEventListener('pointercancel',onUp);
    el.classList.remove('is-dragging');
    if(moved){
     el._suppressClick=true;
     try{const r2=el.getBoundingClientRect();localStorage.setItem('fpWxFloatPos_'+user,JSON.stringify({x:r2.left,y:r2.top}))}catch{}
    }
   };
   window.addEventListener('pointermove',onMove);
   window.addEventListener('pointerup',onUp);
   window.addEventListener('pointercancel',onUp);
  });
  el.addEventListener('click',e=>{
   if(el._suppressClick){el._suppressClick=false;return}
   if(e.target.closest('[data-wx-float-close]')){
    try{localStorage.setItem('fpWxFloatHidden_'+(user||''),'1')}catch{}
    renderWxFloat();renderWxDialogBody();
    toast('桌面天气小卡已隐藏，可在天气面板重新开启');
    return;
   }
   if(wxState.error&&!wxState.data)refreshWeather(true);openWeatherDialog();
  });
  el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openWeatherDialog()}});
  document.body.appendChild(el);
 }else{
  if(el._wxHtml!==inner){el.innerHTML=inner;el._wxHtml=inner}
 }
 const wasDrag=el.classList.contains('is-dragging');
 const wcls='wx-float '+cls+(wasDrag?' is-dragging':'');if(el.className!==wcls)el.className=wcls;
}

async function refreshWeather(force=false){
 if(!user||!d)return;
 const ck=wxCacheKey();wxLastCityKey=ck;
 if(!force){
  try{
   const raw=sessionStorage.getItem('fpWxCache_'+user+'_'+ck);
   if(raw){
    const x=JSON.parse(raw);
    if(x&&x.data&&Date.now()-Number(x.at||0)<600000){
     if(wxRetryTimer){clearTimeout(wxRetryTimer);wxRetryTimer=0}
     wxRetryCount=0;wxState.loading=false;wxApplyWeatherData(x.data,Number(x.at));
     renderWxPill();applyWxFx();renderWxFloat();
     const dlg=$('weatherDialog');if(dlg&&dlg.open)renderWxDialogBody();
     return;
    }
   }
  }catch{}
 }
 if(wxState.loading)return;
 wxState.loading=true;wxState.error='';wxState.city=wxCityLabel();
 renderWxPill();renderWxFloat();
 const od=$('weatherDialog');if(od&&od.open)renderWxDialogBody();
 const seq=++wxReqSeq,u0=user;
 try{
  const wc=wxCityName(),geo=(wc==='自动定位'&&wxValidGeo(d.weatherGeo))?d.weatherGeo.trim():'';
  const cityName=wc==='自动定位'?'北京':wc;
  let data=null;
  try{
   let qs='city='+encodeURIComponent(cityName);
   if(geo){const parts=geo.split(',').map(Number),lbl=wxNearestCityLabel(parts[0],parts[1]);qs='lat='+encodeURIComponent(parts[0])+'&lon='+encodeURIComponent(parts[1])+'&city='+encodeURIComponent('自动定位')+'&label='+encodeURIComponent(lbl)}
   data=await wxTimeout(hubApi('hub/daily/weather?'+qs),7000);
   if(!data||typeof data.temp!=='number')throw Error('天气数据异常');
  }catch(hubErr){
   let lat,lon,label;
   if(geo){const parts=geo.split(',').map(Number);lat=parts[0];lon=parts[1];label=wxNearestCityLabel(lat,lon)}
   else{const c=WX_CITY_COORDS[cityName]||WX_CITY_COORDS['北京'];lat=c[0];lon=c[1];label=cityName}
   data=await wxTimeout(wxFetchOpenMeteo(lat,lon,label),7000);
  }
  if(user!==u0||seq!==wxReqSeq)return;
  wxApplyWeatherData(data,Date.now());
  wxRetryCount=0;if(wxRetryTimer){clearTimeout(wxRetryTimer);wxRetryTimer=0}
  try{sessionStorage.setItem('fpWxCache_'+user+'_'+ck,JSON.stringify({at:wxState.updatedAt,data}))}catch{}
 }catch(e){
  if(user===u0&&seq===wxReqSeq){
   wxState.error=(e&&e.message)||'天气同步失败';
   if(!wxState.data){wxState.kind='cloud';wxState.label='暂不可用'}
   wxScheduleRetry();
  }
 }finally{
  if(user===u0&&seq===wxReqSeq){
   wxState.loading=false;renderWxPill();applyWxFx();renderWxFloat();
   const dlg=$('weatherDialog');if(dlg&&dlg.open)renderWxDialogBody();
  }
 }
}

function ensureWxSkyLayer(){
 let layer=$('weatherSkyLayer');
 if(!layer){
  layer=document.createElement('div');layer.id='weatherSkyLayer';layer.setAttribute('aria-hidden','true');
  layer.innerHTML='<div class="wx-sky-halo a"></div><div class="wx-sky-halo b"></div><canvas id="weatherFxBgLayer"></canvas>';
  document.body.appendChild(layer);
 }
 let bg=layer.querySelector('#weatherFxBgLayer');
 if(!bg){
  layer.querySelectorAll('canvas').forEach(c=>c.remove());
  bg=document.createElement('canvas');bg.id='weatherFxBgLayer';
  layer.appendChild(bg);
 }
 let fg=$('weatherFxLayer');
 if(!fg){fg=document.createElement('canvas');fg.id='weatherFxLayer'}
 fg.setAttribute('aria-hidden','true');
 if(fg.parentElement!==document.body)document.body.appendChild(fg);
 wxSkyLayerEl=layer;
 wxFxCanvas=fg;
 wxFxBgCanvas=bg;
 return layer;
}

function wxResizeFx(){
 ensureWxSkyLayer();
 const w=window.innerWidth||1280,h=window.innerHeight||800,sc=Math.max(0.5,Math.min(1,1600/w,1100/h)),pw=Math.max(1,Math.round(w*sc)),ph=Math.max(1,Math.round(h*sc));
 for(const c of [wxFxCanvas,wxFxBgCanvas]){
  if(!c)continue;
  if(c.width!==pw||c.height!==ph){c.width=pw;c.height=ph}
 }
 wxFxLoop._lastBg=0;
}

function wxSeedParts(kind,isNight){
 const w=window.innerWidth||1280,h=window.innerHeight||800,parts=[];
 if(kind==='snow'){
  const n=Math.min(150,Math.max(65,Math.round(w*h/13000)));
  for(let i=0;i<n;i++)parts.push({x:Math.random()*w,y:Math.random()*h,r:1.5+Math.random()*2.4,vy:38+Math.random()*52,vx:-8+Math.random()*16,ph:Math.random()*6.28,a:0.5+Math.random()*0.45});
 }else if(kind==='rain'||kind==='storm'){
  const n=Math.min(175,Math.max(70,Math.round(w*h/(kind==='storm'?8800:10800))));
  for(let i=0;i<n;i++)parts.push({x:Math.random()*(w+120),y:Math.random()*h,len:12+Math.random()*14,vy:480+Math.random()*220,vx:-60-Math.random()*35,a:0.38+Math.random()*0.3});
 }else if(kind==='cloud'){
  for(let i=0;i<9;i++)parts.push({x:Math.random()*w,y:30+Math.random()*Math.min(320,h*0.42),rx:70+Math.random()*95,ry:22+Math.random()*24,vx:5+Math.random()*9,a:0.14+Math.random()*0.12});
 }else if(kind==='fog'){
  for(let i=0;i<7;i++)parts.push({y:h*(i+0.4)/7,off:Math.random()*w,w:w*0.72,vx:(i%2?1:-1)*(10+Math.random()*12),a:0.12+Math.random()*0.08});
 }else if(kind==='sun'&&isNight){
  for(let i=0;i<64;i++)parts.push({x:Math.random()*w,y:Math.random()*h*0.78,r:0.8+Math.random()*1.5,ph:Math.random()*6.28});
 }else{
  for(let i=0;i<26;i++)parts.push({x:Math.random()*w,y:Math.random()*h,r:2+Math.random()*4,vx:-5+Math.random()*10,vy:-5-Math.random()*8,ph:Math.random()*6.28,a:0.12+Math.random()*0.18});
 }
 return parts;
}

function applyWxFx(){
 if(!document.body)return;
 ensureWxSkyLayer();
 const body=document.body,clsList=['wx-sky-sun','wx-sky-cloud','wx-sky-rain','wx-sky-snow','wx-sky-storm','wx-sky-fog','wx-sky-night'];
 let on=false,skyKind='sun',isNight=false;
 if(user&&d){
  const m=(d.weatherFx&&WX_FX_OPTIONS.some(o=>o[0]===d.weatherFx))?d.weatherFx:'auto';
  if(m!=='off'){
   on=true;
   skyKind=m==='auto'?(wxState.kind||'cloud'):m;
   if(m==='auto')isNight=wxState.data?wxState.data.isDay===false:false;
  }
 }
 if(body.classList.contains('wx-sky-on')!==on)body.classList.toggle('wx-sky-on',on);
 const wantList=on?['wx-sky-'+skyKind]:[];if(on&&isNight&&(skyKind==='sun'||skyKind==='cloud'))wantList.push('wx-sky-night');
 const wantSet=new Set();for(const s of wantList)for(const k of s.split(' '))if(k)wantSet.add(k);
 for(const c of clsList){const want=wantSet.has(c);if(body.classList.contains(c)!==want)body.classList.toggle(c,want)}
 try{applyDailyPageBg()}catch{}
 const key=on?(skyKind+(isNight?'|n':'|d')):'off';
 if(!on){
  wxFxKindNow='off';wxFxParts=[];wxFxLoop._lastBg=0;
  if(wxFxRaf){cancelAnimationFrame(wxFxRaf);wxFxRaf=0}
  for(const cv of [wxFxCanvas,wxFxBgCanvas]){
   if(cv){const cx=cv.getContext('2d');if(cx)cx.clearRect(0,0,cv.width,cv.height);cv.style.display='none'}
  }
  return;
 }
 const fgActive=skyKind==='snow'||skyKind==='rain'||skyKind==='storm';
 if(wxFxCanvas)wxFxCanvas.style.display=fgActive?'block':'none';
 if(wxFxBgCanvas)wxFxBgCanvas.style.display='block';
 wxResizeFx();
 if(wxFxKindNow!==key||!wxFxParts.length){
  wxFxKindNow=key;
  wxFxParts=wxSeedParts(skyKind,isNight);
  wxFlash=0;wxNextFlash=6+Math.random()*7;
  for(const cv of [wxFxCanvas,wxFxBgCanvas]){if(cv){const cx=cv.getContext('2d');if(cx)cx.clearRect(0,0,cv.width,cv.height)}}
 }
 wxFxLastT=performance.now();
 wxFxLoop._lastBg=0;
 if(!wxFxRaf)wxFxRaf=requestAnimationFrame(wxFxLoop);
}

const wxSpriteCache=new Map();
function wxGlowSprite(key,rgb){
 const ck=key+'|'+rgb;
 if(wxSpriteCache.has(ck))return wxSpriteCache.get(ck);
 const c=document.createElement('canvas');c.width=256;c.height=256;
 const ctx=c.getContext('2d'),g=ctx.createRadialGradient(128,128,3,128,128,128);
 g.addColorStop(0,'rgba('+rgb+',1)');g.addColorStop(0.45,'rgba('+rgb+',0.5)');g.addColorStop(1,'rgba('+rgb+',0)');
 ctx.fillStyle=g;ctx.fillRect(0,0,256,256);
 wxSpriteCache.set(ck,c);return c;
}
function wxSnowSprite(){
 if(wxSpriteCache.has('snow'))return wxSpriteCache.get('snow');
 const c=document.createElement('canvas');c.width=32;c.height=32;
 const ctx=c.getContext('2d'),g=ctx.createRadialGradient(16,16,0,16,16,16);
 g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(0.42,'rgba(255,255,255,0.98)');g.addColorStop(0.6,'rgba(255,255,255,0.4)');g.addColorStop(1,'rgba(255,255,255,0)');
 ctx.fillStyle=g;ctx.fillRect(0,0,32,32);
 wxSpriteCache.set('snow',c);return c;
}
function wxFxLoop(t){
 if(!document.body||!document.body.classList.contains('wx-sky-on')){wxFxRaf=0;return}
 if(!wxFxCanvas||!wxFxBgCanvas||!wxFxCanvas.isConnected||!wxFxBgCanvas.isConnected)ensureWxSkyLayer();
 const fg=wxFxCanvas,bg=wxFxBgCanvas;
 if(!fg||!bg){wxFxRaf=0;return}
 const w=window.innerWidth||1280,h=window.innerHeight||800;
 const isSnow=document.body.classList.contains('wx-sky-snow'),isRain=document.body.classList.contains('wx-sky-rain'),isStorm=document.body.classList.contains('wx-sky-storm');
 const bgOnly=!isSnow&&!isRain&&!isStorm;
 if(bgOnly&&wxFxLoop._lastBg&&t-wxFxLoop._lastBg<31){wxFxRaf=requestAnimationFrame(wxFxLoop);return}
 wxFxLoop._lastBg=t;
 const dt=Math.min(0.06,Math.max(0.001,(t-(wxFxLastT||t))/1000)),nowSec=t/1000;
 wxFxLastT=t;
 const prep=c=>{const ctx=c.getContext('2d');ctx.setTransform(c.width/w,0,0,c.height/h,0,0);ctx.clearRect(0,0,w,h);return ctx};
 const parts=wxFxParts,isNight=document.body.classList.contains('wx-sky-night');
 if(isSnow){
  const ctx=prep(fg),sp=wxSnowSprite();
  for(const p of parts){
   p.y+=p.vy*dt;p.x+=(p.vx+Math.sin(nowSec*0.9+p.ph)*20)*dt;
   if(p.y>h+8){p.y=-8;p.x=Math.random()*w}
   if(p.x>w+10)p.x=-8;if(p.x<-10)p.x=w+8;
   ctx.globalAlpha=Math.min(1,p.a+0.12);
   const s=p.r*4.8;ctx.drawImage(sp,p.x-s/2,p.y-s/2,s,s);
  }
  ctx.globalAlpha=1;
 }else if(isRain||isStorm){
  const ctx=prep(fg);
  ctx.lineCap='round';ctx.lineWidth=1.45;ctx.strokeStyle='rgba(216,236,255,0.55)';
  ctx.beginPath();
  for(const p of parts){
   p.y+=p.vy*dt;p.x+=p.vx*dt;
   if(p.y>h+30){p.y=-30-Math.random()*40;p.x=Math.random()*(w+160)}
   if(p.x<-30)p.x+=w+60;
   ctx.moveTo(p.x,p.y);ctx.lineTo(p.x+p.vx*0.034,p.y+p.vy*0.034);
  }
  ctx.stroke();
  if(isStorm){
   const bctx=prep(bg);
   wxNextFlash-=dt;
   if(wxNextFlash<=0){wxFlash=1;wxNextFlash=7+Math.random()*10}
   if(wxFlash>0){wxFlash=Math.max(0,wxFlash-dt*3.6);bctx.fillStyle='rgba(235,242,255,'+wxFlash*0.12+')';bctx.fillRect(0,0,w,h)}
  }
 }else if(document.body.classList.contains('wx-sky-cloud')){
  const ctx=prep(bg),sp=wxGlowSprite('cloud','255,255,255');
  for(const p of parts){
   p.x+=p.vx*dt;if(p.x-p.rx>w+40)p.x=-p.rx-30;
   ctx.globalAlpha=Math.min(1,p.a*1.35);
   ctx.drawImage(sp,p.x-p.rx,p.y-p.ry,p.rx*2,p.ry*2);
  }
  ctx.globalAlpha=1;
 }else if(document.body.classList.contains('wx-sky-fog')){
  const ctx=prep(bg),sp=wxGlowSprite('fog','246,250,255');
  for(const p of parts){
   p.off+=p.vx*dt;const cx=((p.off%w)+w)%w,rw=p.w*0.55,rh=rw*0.58;
   for(const ox of [cx-w,cx,cx+w]){
    if(ox+rw<0||ox-rw>w)continue;
    ctx.globalAlpha=Math.min(1,p.a*1.5);
    ctx.drawImage(sp,ox-rw,p.y-rh,rw*2,rh*2);
   }
  }
  ctx.globalAlpha=1;
 }else if(document.body.classList.contains('wx-sky-sun')&&isNight){
  const ctx=prep(bg),sp=wxGlowSprite('star','235,244,255');
  for(const p of parts){
   ctx.globalAlpha=0.35+0.4*(0.5+0.5*Math.sin(nowSec*1.4+p.ph));
   const s=p.r*5;ctx.drawImage(sp,p.x-s/2,p.y-s/2,s,s);
  }
  ctx.globalAlpha=1;
 }else{
  const ctx=prep(bg),sp=wxGlowSprite('mote','255,255,255');
  for(const p of parts){
   p.x+=p.vx*dt;p.y+=p.vy*dt;
   if(p.y<-12){p.y=h+10;p.x=Math.random()*w}
   if(p.x>w+12)p.x=-10;if(p.x<-12)p.x=w+10;
   ctx.globalAlpha=p.a*(0.65+0.35*Math.sin(nowSec*1.2+p.ph));
   const s=p.r*6;ctx.drawImage(sp,p.x-s/2,p.y-s/2,s,s);
  }
  ctx.globalAlpha=1;
 }
 wxFxRaf=requestAnimationFrame(wxFxLoop);
}

function wxBeaufort(kmh){
 const v=Number(kmh)||0,th=[1,6,12,20,29,39,50,62,75,89,103,118];
 let b=0;for(const t of th){if(v>=t)b++}
 return b;
}
function openWeatherDialog(){
 if(!user||!d)return;
 let dlg=$('weatherDialog');
 if(!dlg){
  dlg=document.createElement('dialog');dlg.id='weatherDialog';dlg.className='wx-dialog';
  document.body.appendChild(dlg);
  dlg.addEventListener('click',e=>{
   if(e.target===dlg){dlg.close();return}
   const fxBtn=e.target.closest('[data-wx-fx]');
   if(fxBtn){
    e.stopPropagation();
    const m=fxBtn.dataset.wxFx;
    run(async()=>{
     await savePrefs({weatherFx:m},{silent:true});
     applyWxFx();renderWxPill();renderWxFloat();renderWxDialogBody();
     const found=WX_FX_OPTIONS.find(o=>o[0]===m);
     toast('天气氛围已切换为：'+(found?found[1]:m));
    });
    return;
   }
   if(e.target.closest('[data-wx-float-toggle]')){
    e.stopPropagation();
    const next=wxFloatHidden()?'0':'1';
    try{localStorage.setItem('fpWxFloatHidden_'+(user||''),next)}catch{}
    renderWxFloat();renderWxDialogBody();
    return;
   }
   if(e.target.closest('[data-wx-refresh]')){e.stopPropagation();refreshWeather(true).then(()=>{if(!wxState.error)toast('天气数据已更新')});return}
   if(e.target.closest('[data-wx-locate]')){e.stopPropagation();wxLocateNow();return}
   if(e.target.closest('[data-wx-close]')){e.stopPropagation();dlg.close();return}
  });
  dlg.addEventListener('change',e=>{
   if(e.target.id!=='wxCitySelect')return;
   e.stopPropagation();
   const v=e.target.value;
   run(async()=>{
    await savePrefs({weatherCity:v},{silent:true});
    await refreshWeather(true);
    render();renderWxDialogBody();
    toast('天气城市已切换为「'+v+'」');
   });
  });
 }
 renderWxDialogBody();
 if(!dlg.open)dlg.showModal();
 refreshWeather(false);
}
function renderWxDialogBody(){
 const dlg=$('weatherDialog');if(!dlg||!d)return;
 const curCity=wxCityName(),curFx=(d.weatherFx&&WX_FX_OPTIONS.some(o=>o[0]===d.weatherFx))?d.weatherFx:'auto';
 const cityList=(wxState.data&&Array.isArray(wxState.data.cityOptions)&&wxState.data.cityOptions.length)?wxState.data.cityOptions:Object.keys(WX_CITY_COORDS);
 const opts=(curCity==='自动定位'?'<option value="自动定位" selected>自动定位</option>':'<option value="自动定位">自动定位</option>')+cityList.map(c=>`<option value="${esc(c)}" ${curCity===c?'selected':''}>${esc(c)}</option>`).join('');
 const dat=wxState.data,isDay=dat?dat.isDay!==false:true,kind=dat?wxState.kind:'sun';
 const heroCls=wxHeroClass(kind,isDay);
 const tempTxt=dat&&wxState.temp!==null?Math.round(Number(wxState.temp))+'°':'--';
 const cityLabel=wxState.city||curCity;
 let hourlyHtml='';
 if(dat&&Array.isArray(dat.hourly)&&dat.hourly.length){
  hourlyHtml=`<div class="wx-ios-hourly">${dat.hourly.slice(0,8).map((h,i)=>{
   const hlabel=i===0?'现在':(h.time?String(Number(h.time.slice(0,2)))+'时':(h.label||'--'));
   return `<div class="wx-hr"><span class="wx-hr-t">${esc(hlabel)}</span>${wxSkyIcon(h.kind,22,'#ffffff',h.isDay!==false)}<b class="wx-hr-v">${Math.round(h.temp)}°</b></div>`;
  }).join('')}</div>`;
 }else{
  hourlyHtml='<div class="wx-ios-hourly-empty">正在获取未来 8 小时逐小时预报</div>';
 }
 const feels=dat?Math.round(dat.feelsLike*10)/10:'--',hum=dat&&dat.humidity!==null?dat.humidity:null,wind=dat?dat.wind:0,prec=dat?dat.precip:0;
 const humSub=hum===null?'同步中':hum<40?'空气偏干燥':hum>75?'空气较潮湿':'湿度较舒适';
 const windSub=wind===0&&wind!==0?'':'蒲福 '+wxBeaufort(wind)+' 级风';
 const floatHidden=wxFloatHidden();
 const updatedTxt=wxState.updatedAt?('更新于 '+new Date(wxState.updatedAt).toTimeString().slice(0,5)):'';
 const pinSvg='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>';
 const refSvg='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/></svg>';
 dlg.innerHTML=`<div class="wx-dlg-head"><div><b>天气与氛围</b><small>参考手机天气应用 · 天空氛围铺在界面后方，不遮挡内容</small></div><button type="button" class="wx-dlg-close" data-wx-close aria-label="关闭天气面板">×</button></div>
 <div class="wx-ios-hero ${heroCls}">
  <div class="wx-h-top"><span class="wx-h-city">${pinSvg}<b>${esc(cityLabel)}</b></span><button type="button" class="wx-h-refresh" data-wx-refresh title="刷新天气">${refSvg}</button></div>
  <div class="wx-h-temp">${tempTxt}</div>
  <div class="wx-h-icon">${wxSkyIcon(kind,42,'#ffffff',isDay)}</div>
  <div class="wx-h-cond">${esc(dat?wxState.label:(wxState.loading?'正在同步天气':'天气待同步'))}</div>
  <div class="wx-h-hl">最高 ${dat?dat.high:'--'}°<span class="wx-h-sep"></span>最低 ${dat?dat.low:'--'}°</div>
  ${hourlyHtml}
 </div>
 ${wxState.error?`<div class="wx-warn"><span>天气同步提示：${esc(wxState.error)}</span><button type="button" class="outline sm" data-wx-refresh>重试</button></div>`:''}
 <div class="wx-metric-grid">
  <div class="wx-metric"><small>体感温度</small><b>${feels}${typeof feels==='number'?'°':''}</b><span>${dat?(Math.abs(dat.feelsLike-dat.temp)<1?'接近实际气温':'与实际温度略有差异'):'同步中'}</span></div>
  <div class="wx-metric"><small>相对湿度</small><b>${hum===null?'--':hum+'%'}</b><span>${humSub}</span></div>
  <div class="wx-metric"><small>风速</small><b>${wind}<em> km/h</em></b><span>${windSub}</span></div>
  <div class="wx-metric"><small>降水量</small><b>${prec}<em> mm</em></b><span>当前观测降水</span></div>
 </div>
 <div class="wx-sec">
  <div class="wx-sec-head"><b>城市与定位</b><span>${esc(updatedTxt)}</span></div>
  <div class="wx-city-row"><label for="wxCitySelect">天气城市</label><select id="wxCitySelect">${opts}</select><button type="button" class="outline sm" data-wx-locate ${wxState.locating?'disabled':''}>${wxState.locating?'定位中':'设备定位'}</button></div>
 </div>
 <div class="wx-sec">
  <div class="wx-sec-head"><b>天气氛围效果</b><span>白卡文字区保持干净</span></div>
  <div class="wx-fx-chips">${WX_FX_OPTIONS.map(o=>`<button type="button" class="wx-fx-chip ${curFx===o[0]?'active':''}" data-wx-fx="${o[0]}">${o[1]}</button>`).join('')}</div>
  <div class="wx-float-ctrl"><div><b>桌面天气小卡</b><small>${floatHidden?'当前已隐藏，开启后显示在屏幕右下方':'点击小卡查看天气详情，右上角可关闭'}</small></div><button type="button" class="${floatHidden?'primary':'outline'} sm" data-wx-float-toggle>${floatHidden?'开启小卡':'隐藏小卡'}</button></div>
 </div>`;
}
function wxLocateNow(){
 if(!user||!d||wxState.locating)return;
 if(!navigator.geolocation){toast('当前浏览器不支持设备定位');return}
 wxState.locating=true;renderWxDialogBody();
 navigator.geolocation.getCurrentPosition(pos=>{
  const la=pos.coords.latitude.toFixed(4),lo=pos.coords.longitude.toFixed(4);
  run(async()=>{
   try{
    await savePrefs({weatherCity:'自动定位',weatherGeo:la+','+lo},{silent:true});
    await refreshWeather(true);
    render();renderWxDialogBody();renderWxFloat();
   }finally{wxState.locating=false;const dg=$('weatherDialog');if(dg&&dg.open)renderWxDialogBody()}
  });
 },()=>{
  wxState.locating=false;renderWxDialogBody();
  toast('定位未成功，可手动选择城市');
 },{timeout:8000,maximumAge:600000});
}
function resetWeatherForAccount(){
 if(wxRetryTimer){clearTimeout(wxRetryTimer);wxRetryTimer=0}
 wxRetryCount=0;wxLastCityKey='';
 wxState={data:null,kind:'sun',temp:null,label:'同步中',city:'北京',loading:false,locating:false,error:'',updatedAt:0};
 wxReqSeq++;
 wxFxParts=[];wxFxKindNow='off';wxFlash=0;
 if(wxFxRaf){cancelAnimationFrame(wxFxRaf);wxFxRaf=0}
 if(document.body)document.body.classList.remove('wx-sky-on','wx-sky-sun','wx-sky-cloud','wx-sky-rain','wx-sky-snow','wx-sky-storm','wx-sky-fog','wx-sky-night');
 try{applyDailyPageBg()}catch{}
 if(wxSkyLayerEl){wxSkyLayerEl.remove();wxSkyLayerEl=null}
 const oldFg=$('weatherFxLayer');if(oldFg)oldFg.remove();
 wxFxCanvas=null;wxFxBgCanvas=null;
 const fw=$('wxFloatWidget');if(fw)fw.remove();
 const tp=$('wxTopPill');if(tp)tp.hidden=true;
 const dlg=$('weatherDialog');if(dlg&&dlg.open)dlg.close();
}
function initWeatherForUser(){
 if(wxRetryTimer){clearTimeout(wxRetryTimer);wxRetryTimer=0}
 wxRetryCount=0;wxReqSeq++;
 wxState={data:null,kind:'sun',temp:null,label:'同步中',city:wxCityName()==='自动定位'?'定位中':wxCityName(),loading:false,locating:false,error:'',updatedAt:0};
 wxLastCityKey=wxCacheKey();
 renderWxPill();
 applyWxFx();
 renderWxFloat();
 refreshWeather(false);
 if(!wxTimer)wxTimer=setInterval(()=>{if(user&&d){try{const ck=wxCacheKey();if(ck!==wxLastCityKey){wxLastCityKey=ck;refreshWeather(true);return}}catch{}refreshWeather(false);applyWxFx();renderWxFloat()}},600000);
 if(!initWeatherForUser._visBound){
  initWeatherForUser._visBound=true;
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&user&&d){if(wxState.error||!wxState.data)refreshWeather(true);else{applyWxFx();renderWxFloat()}}});
  addEventListener('resize',()=>{if(document.body&&document.body.classList.contains('wx-sky-on')){wxResizeFx();wxFxParts=wxSeedParts(wxEffectiveFx(),wxState.data?wxState.data.isDay===false:false)}});
 }
}
function studioUrl(petId){
 let p=null;
 if(d&&Array.isArray(d.pets)){
  const list=safePets().filter(x=>!x.archived);
  if(petId)p=list.find(x=>x.id===petId)||null;
  if(!p&&page==='room'&&typeof roomHeroPetId!=='undefined'&&roomHeroPetId)p=list.find(x=>x.id===roomHeroPetId)||null;
  if(!p&&page==='shop'&&shopPet)p=list.find(x=>x.id===shopPet)||null;
  if(!p&&choice)p=list.find(x=>x.id===choice)||null;
  if(!p&&d.active&&d.active.choice)p=list.find(x=>x.id===d.active.choice)||null;
  if(!p)p=list.find(x=>x.outfit||x.head)||list[0]||null;
 }
 const qs=new URLSearchParams();
 if(p){qs.set('petId',p.id);qs.set('pet',String(p.type))}
 if(page)qs.set('from',page);
 const q=qs.toString();
 return '/models-demo.html'+(q?('?'+q):'');
}
function syncStudioLinks(){
 document.querySelectorAll('a[href*="/models-demo.html"]').forEach(a=>{
  let explicit=null;
  try{explicit=new URL(a.getAttribute('href')||'',location.origin).searchParams.get('petId')}catch{}
  try{a.href=studioUrl(explicit||undefined)}catch(e){console.error('studioUrl',e)}
 });
}

/* TASK33_FRONTEND_MODULE */
/* ==================== 每日天幕 · 管理者预定 · 小诗联动 ==================== */
let dailyHub=null,dailyHubPromise=null,dailyHubFetchedAt=0,rebindTried=new Set(),rebindInflight=null;

function dailyBgCatalogList(){
 if(Array.isArray(window.DAILY_BG_LIST)&&window.DAILY_BG_LIST.length)return window.DAILY_BG_LIST;
 if(dailyHub&&Array.isArray(dailyHub.catalog)&&dailyHub.catalog.length)return dailyHub.catalog;
 return [];
}
function dailyBgTodayId(){
 if(!dailyHub||!dailyHub.bg||dailyHub.date!==isoDayKey())return '';
 const id=dailyHub.bg.id;
 return dailyBgCatalogList().some(x=>x.id===id)?id:'';
}
function stageBgMode(){
 if(d&&typeof d.stageBgMode==='string'&&(d.stageBgMode==='daily'||d.stageBgMode==='shop'))return d.stageBgMode;
 try{const v=localStorage.getItem('fpStageBgMode_'+(user||''));if(v==='shop'||v==='daily')return v}catch{}
 return 'shop';
}
async function setStageBgMode(m,opts={}){
 const v=m==='daily'?'daily':'shop';
 try{localStorage.setItem('fpStageBgMode_'+(user||''),v)}catch{}
 if(d)d.stageBgMode=v;
 if(!opts.localOnly){try{await savePrefs({stageBgMode:v},{silent:true})}catch{}}
 applyDailyPageBg();
 return v;
}
function resolveStageBg(pet,i){
 const owned=(pet&&pet.id&&d&&(d.pets||[]).find(x=>x.id===pet.id))||null;
 if(pet&&pet._shopPreview)return pet.background||'default';
 if(pet&&pet._showcaseBg)return showcaseBgId();
 if(!owned)return (pet&&pet.background)||'default';
 if(stageBgMode()==='shop')return owned.background||'default';
 return dailyBgTodayId()||owned.background||'default';
}
function showcaseBgId(){return dailyBgTodayId()||'sky';}
function popStageBgId(){return showcaseBgId()}
function syncShowcaseScenes(){
 try{
  if(typeof showcaseBgId!=='function')return;
  const sbg=showcaseBgId(),lbl=uiBgSceneLabel(sbg);
  document.querySelectorAll('canvas.pp-stage-canvas[data-live-scene],canvas.dhx-mini-stage-canvas[data-live-scene]').forEach(c=>{if(c.dataset.liveScene!==sbg)c.dataset.liveScene=sbg});
  document.querySelectorAll('[data-pp-bg-label]').forEach(el=>{const t='每日天幕 · '+lbl;if(el.textContent!==t)el.textContent=t});
  document.querySelectorAll('[data-dhx-bg-label]').forEach(el=>{const t='每日天幕 · '+lbl;if(el.textContent!==t)el.textContent=t});
 }catch(e){console.error('syncShowcaseScenes',e)}
}
function refreshDexShowcaseDom(){
 const sc=$('dhxShowcase');if(!sc)return;
 const sig=petPopularityList().slice(0,4).map(r=>r.type).join(',');
 if(sc.dataset.sig!==sig){sc.innerHTML=dexShowcaseInnerHtml();sc.dataset.sig=sig}
 else syncShowcaseScenes();
}
function syncShopPreviewId(){
 if(shopPreview&&Object.values(trial).includes(shopPreview))return;
 shopPreview=trial.background||trial.outfit||trial.head||'';
}
function dailyHubCacheKey(){return `fpDailyHub_${user||''}_${isoDayKey()}`}
function hydrateDailyHub(){
 dailyHub=null;dailyHubFetchedAt=0;
 if(!user)return;
 try{
  const raw=sessionStorage.getItem(dailyHubCacheKey());
  if(raw){const x=JSON.parse(raw);if(x&&x.date===isoDayKey()&&x.bg){dailyHub=x;dailyHubFetchedAt=Date.now()-20000}}
 }catch{}
}
function loadDailyHub(force=false){
 if(!user||!d)return Promise.resolve(null);
 if(!force&&dailyHub&&dailyHub.date===isoDayKey()&&Date.now()-dailyHubFetchedAt<30000)return Promise.resolve(dailyHub);
 if(dailyHubPromise)return dailyHubPromise;
 const u0=user;
 dailyHubPromise=hubApi('hub/daily').then(x=>{
  if(user!==u0||!x||!x.bg)return null;
  const prevId=dailyHub&&dailyHub.bg?dailyHub.bg.id:'';
  const prevTmr=dailyHub&&dailyHub.tomorrowBg?dailyHub.tomorrowBg.id:'';
  dailyHub=x;dailyHubFetchedAt=Date.now();applyDailyPageBg();
  try{sessionStorage.setItem(dailyHubCacheKey(),JSON.stringify(x))}catch{}
  const nextId=x.bg?x.bg.id:'',nextTmr=x.tomorrowBg?x.tomorrowBg.id:'';
  if(d&&(prevId!==nextId||prevTmr!==nextTmr)&&!document.querySelector('dialog[open]')){try{render()}catch(e){console.error('dailyHub render',e)}}
  return x;
 }).catch(()=>null).finally(()=>{dailyHubPromise=null});
 return dailyHubPromise;
}
function dailySkyBannerHtml(){
 if(!user||!d)return '';
 if(!dailyHub)loadDailyHub();
 const ok=dailyHub&&dailyHub.date===isoDayKey()&&dailyHub.bg,bg=ok?dailyHub.bg:null,tbg=ok?dailyHub.tomorrowBg:null;
 const mode=stageBgMode();
 return `<section class="panel daily-sky-card" id="dailySkyCard">
  <div class="daily-sky-grid">
   <div class="daily-sky-thumb-wrap">${bg?`<canvas class="daily-sky-canvas" data-scene-thumb="${esc(bg.id)}" data-scene-live="1" width="252" height="144"></canvas>`:''}<span class="daily-sky-live-tag">今日天幕</span></div>
   <div>
    <div class="daily-sky-eyebrow">DAILY SKY · 每日天幕</div>
    <div class="daily-sky-title-row"><h3>${bg?esc(bg.name):'今日天幕同步中'}</h3>${bg?`<em class="ds-pill ${bg.source==='manager'?'mgr':'sys'}">${bg.source==='manager'?'管理者预定':'系统自动'}</em>`:''}</div>
    <p class="daily-sky-desc">${bg?`${esc(bg.reasonLabel||'每日天幕')} · ${esc(bg.tag||'')}`:'正在为您获取今日天幕，请稍候…'}</p>
    <p class="daily-sky-sub">${bg?esc(bg.desc||''):''}</p>
   </div>
   <div class="daily-sky-mode-box">
    <div class="ds-mode-seg" role="group" aria-label="舞台背景来源">
     <button type="button" class="${mode==='daily'?'on':''}" data-daily="mode" data-mode="daily">每日天幕</button>
     <button type="button" class="${mode==='shop'?'on':''}" data-daily="mode" data-mode="shop">我的背景</button>
    </div>
    <div class="ds-page-bg-row" role="group" aria-label="界面像素背景">
     <span>界面像素背景</span>
     <button type="button" class="${uiBgRawValue('focus')!=='off'?'on':''}" data-daily="pageMode" data-mode="on">开启</button>
     <button type="button" class="${uiBgRawValue('focus')==='off'?'on':''}" data-daily="pageMode" data-mode="off">关闭</button>
    </div>
    <div class="daily-sky-next">
     ${tbg?`<canvas data-scene-thumb="${esc(tbg.id)}" width="252" height="144"></canvas>`:''}
     <div><b>${tbg?`明日预告 · ${esc(tbg.name)}`:'明日预告同步中'}</b><small>${tbg&&tbg.source==='manager'?'管理者已预定明日天幕':'明日小诗将于明日签到时揭晓'}</small></div>
    </div>
   </div>
  </div>
 </section>`;
}
function shopDailyBgBarHtml(){
 const bg=dailyHub&&dailyHub.date===isoDayKey()?dailyHub.bg:null,mode=stageBgMode();
 if(!dailyHub)loadDailyHub();
 return `<div class="shop-sky-bar"><div class="ssb-l"><b>今日天幕：${bg?esc(bg.name):'同步中…'}</b>${bg?`<span class="ds-pill ${bg.source==='manager'?'mgr':'sys'}">${bg.source==='manager'?'管理者预定':'系统自动'}</span>`:''}<span class="ssb-sub">伙伴舞台可跟随今日天幕或已装备背景；商店试穿只改上方预览，装备后立即保存并替换对应部位。</span></div><div class="ds-mode-seg"><button type="button" class="${mode==='daily'?'on':''}" data-daily="mode" data-mode="daily">每日天幕</button><button type="button" class="${mode==='shop'?'on':''}" data-daily="mode" data-mode="shop">我的背景</button></div></div>`;
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-daily]');
 if(!b)return;
 if(b.dataset.daily==='mode'){
  const m=b.dataset.mode==='shop'?'shop':'daily';
  run(async()=>{await setStageBgMode(m);render();toast(m==='shop'?'已切换为「我的背景」：您的伙伴舞台展示已装备的背景':'已开启「每日天幕」：您的伙伴舞台将随今日天幕每日更新')});
 }
 if(b.dataset.daily==='pageMode'){
  const on=b.dataset.mode!=='off';
  run(async()=>{await savePrefs({uiBgGlobal:on?'daily':'off',uiBgPages:{},dailyPageBg:on},{silent:true});applyDailyPageBg();render();toast(on?'界面像素背景已开启':'已关闭界面像素背景')});
 }
});

async function applyManagedTodayPoem(force=false){
 if(!user||!d)return false;
 const today=isoDayKey(),key=`${user}_${today}`;
 if(!force&&rebindTried.has(key))return false;
 if(rebindInflight)return rebindInflight;
 const task=(async()=>{
  if(!dailyHub||dailyHub.date!==today)await loadDailyHub(true);
  if(!dailyHub||dailyHub.date!==today||!dailyHub.poemManaged)return false;
  if(!d.checkins||!d.checkins[today])return false;
  if(d.poemDict&&d.poemDict[today])return false;
  const r=await hubApi('hub/daily/rebind-poem',{});
  rebindTried.add(key);
  if(r&&r.changed){
   ciCache=null;ciFetchedAt=0;
   const me=await api('me');
   if(user){d=me.data;serverOffset=me.serverNow-Date.now()}
   await fetchCheckin(true);
   if($('modal')?.open&&$('modal').classList.contains('checkin-dialog'))renderCheckinDialog();
   else if(!document.querySelector('dialog[open]'))render();
   return true;
  }
  return false;
 })().catch(()=>false);
 rebindInflight=task;
 const clearRebind=()=>{if(rebindInflight===task)rebindInflight=null};
 task.then(clearRebind,clearRebind);
 return task;
}

/* ==================== 宠物改名（仅本人可见） ==================== */
let rnDlg=null,rnPetId='',rnReopenCare=false,rnBusy=false;

function ensurePetNameDialog(){
 if(rnDlg&&rnDlg.isConnected)return rnDlg;
 rnDlg=document.createElement('dialog');
 rnDlg.id='petNameDialog';rnDlg.className='rn-dialog';
 rnDlg.addEventListener('click',e=>{
  const b=e.target.closest('[data-rn]');
  if(b){
   e.stopPropagation();
   const k=b.dataset.rn;
   if(k==='close')rnDlg.close();
   else if(k==='reset'){const p=d?.pets?.find(x=>x.id===rnPetId);if(p)savePetName(species[p.type]?.name||'')}
   return;
  }
  if(e.target===rnDlg){const r=rnDlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)rnDlg.close()}
 });
 rnDlg.addEventListener('submit',e=>{
  if(e.target.id!=='petNameForm')return;
  e.preventDefault();e.stopPropagation();
  savePetName($('rnInput')?.value||'');
 });
 document.body.appendChild(rnDlg);
 return rnDlg;
}
function openPetNameDialog(petId){
 if(!user||!d)return;
 const p=d.pets.find(x=>x.id===petId);
 if(!p)return;
 rnPetId=petId;rnBusy=false;
 rnReopenCare=!!($('modal')?.open&&$('modal').dataset.petId===petId&&$('modal').classList.contains('care-dialog'));
 const sp=species[p.type]||{name:'萌宠伙伴'};
 const dlg=ensurePetNameDialog();
 dlg.innerHTML=`<div class="rn-head"><div><div class="eyebrow">PRIVATE NICKNAME · 伙伴昵称</div><h3>修改伙伴昵称</h3><p>为朝夕相伴的伙伴取一个专属称呼</p></div><button type="button" class="fb-close rn-close" data-rn="close" aria-label="关闭">×</button></div>
 <div class="rn-body">
  <div class="rn-pet-head"><img src="${FocusPet3D.portrait(p.type)}" alt=""><div><b>品种名：${esc(sp.name)}</b><small>昵称仅保存在您的个人档案中，仅您本人可见。</small></div></div>
  <form id="petNameForm" autocomplete="off">
   <label class="rn-label" for="rnInput">新的昵称（最多 16 字）</label>
   <input id="rnInput" class="rn-input" type="text" maxlength="16" value="${esc(p.name)}" placeholder="请输入伙伴昵称" autocomplete="off">
   <div class="rn-count">当前 <span id="rnCount">${Array.from(p.name||'').length}</span> / 16 字</div>
   <div class="rn-privacy"><b>隐私说明：</b>改完后的昵称只有您自己可以看到。好友拜访您的家园、查看您的个人主页、浏览排行榜或「人气伙伴殿堂」时，看到的仍然是伙伴原本的品种名（${esc(sp.name)}）。</div>
   <div class="rn-err" id="rnErr" role="alert"></div>
   <div class="rn-actions"><button type="submit" class="mg-blue-btn" id="rnSaveBtn">保存昵称</button><button type="button" class="mg-soft-btn" data-rn="reset">恢复品种名</button><button type="button" class="mg-soft-btn" data-rn="close">取消</button></div>
  </form>
 </div>`;
 if(!dlg.open)dlg.showModal();
 const inp=$('rnInput');
 inp.addEventListener('input',()=>{const c=$('rnCount');if(c)c.textContent=String(Array.from(inp.value||'').length);const er=$('rnErr');if(er)er.textContent=''});
 inp.focus();inp.select();
}
async function savePetName(raw){
 if(rnBusy)return;
 const p=d?.pets?.find(x=>x.id===rnPetId);
 if(!p)return;
 const name=Array.from(String(raw||'').replace(/[\u0000-\u001f\u007f]/g,'').trim()).slice(0,16).join('');
 const err=$('rnErr');
 const fail=m=>{if(err)err.textContent=m};
 if(!name){fail('请输入有效的昵称，或点击「恢复品种名」。');return}
 if(p.type===12&&(name==='科小牛'||name==='奶牛麦麦')){fail('该品种保留专属名称（科小牛 / 奶牛麦麦），请另选一个昵称。');return}
 rnBusy=true;
 const btn=$('rnSaveBtn');if(btn){btn.disabled=true;btn.textContent='正在保存…'}
 try{
  await act('rename',rnPetId,{name});
  rnDlg.close();
  render();
  if(rnReopenCare&&d.pets.some(x=>x.id===rnPetId))showPet(rnPetId);
 }catch(e){
  fail(e.message||'昵称保存未能完成，请稍后再试');
 }finally{
  rnBusy=false;
  if(btn&&btn.isConnected){btn.disabled=false;btn.textContent='保存昵称'}
 }
}

/* ==================== 管理者自由实装、账号详档查阅与个人资料身份标签 ==================== */
const profileInfoCache={};
const PROFILE_GENDER_OPTS=['保密','男','女'];
const ZODIAC_LIST_UI=['白羊座','金牛座','双子座','巨蟹座','狮子座','处女座','天秤座','天蝎座','射手座','摩羯座','水瓶座','双鱼座'];
const MBTI_LIST_UI=[['ISTJ','物流师'],['ISFJ','守卫者'],['INFJ','提倡者'],['INTJ','建筑师'],['ISTP','鉴赏家'],['ISFP','探险家'],['INFP','调停者'],['INTP','逻辑学家'],['ESTP','企业家'],['ESFP','表演者'],['ENFP','竞选者'],['ENTP','辩论家'],['ESTJ','总经理'],['ESFJ','执政官'],['ENFJ','主人公'],['ENTJ','指挥官']];
const MBTI_TITLE_MAP_UI=Object.fromEntries(MBTI_LIST_UI);
const ZODIAC_BOUNDS_UI=[[120,'水瓶座'],[219,'双鱼座'],[321,'白羊座'],[420,'金牛座'],[521,'双子座'],[622,'巨蟹座'],[723,'狮子座'],[823,'处女座'],[923,'天秤座'],[1024,'天蝎座'],[1123,'射手座'],[1222,'摩羯座']];
const PROFILE_TAG_PRESETS=['图书馆常驻','晨型人','夜猫子','咖啡续命','考研上岸','期末冲刺','自律打卡','阅读爱好者','电影迷','音乐相伴','摄影记录','运动日常','猫派成员','犬派成员','慢热型','目标清晰'];
let peDlg=null,peTags=[],peBusy=false;
let mgUdDlg=null,mgUdSeq=0,mgUdUid='';

function peCleanText(v){
 return Array.from(String(v??'')).filter(ch=>ch.charCodeAt(0)>=32&&ch.charCodeAt(0)!==127).join('').trim();
}
function zodiacFromBirthday(b){
 if(typeof b!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(b))return '';
 const y=Number(b.slice(0,4)),m=Number(b.slice(5,7)),day=Number(b.slice(8,10)),dt=new Date(y,m-1,day);
 if(dt.getFullYear()!==y||dt.getMonth()!==m-1||dt.getDate()!==day)return '';
 if(b<'1900-01-01'||b>isoDayKey())return '';
 const md=m*100+day;
 if(md<120||md>=1222)return '摩羯座';
 let cur='摩羯座';
 for(const [start,name] of ZODIAC_BOUNDS_UI)if(md>=start)cur=name;
 return cur;
}
function sanitizeProfileInfoClient(raw){
 const s=raw&&typeof raw==='object'?raw:{};
 const gender=PROFILE_GENDER_OPTS.includes(s.gender)?s.gender:'保密';
 let birthday=typeof s.birthday==='string'?s.birthday.trim():'';
 if(birthday&&!zodiacFromBirthday(birthday))birthday='';
 let zodiac=birthday?zodiacFromBirthday(birthday):String(s.zodiac||'').trim();
 if(!ZODIAC_LIST_UI.includes(zodiac))zodiac='';
 let mbti=String(s.mbti||'').trim().toUpperCase();
 if(!MBTI_TITLE_MAP_UI[mbti])mbti='';
 let region=peCleanText(s.region);
 if(Array.from(region).length>12)region=Array.from(region).slice(0,12).join('');
 const tags=[];
 for(const t of (Array.isArray(s.tags)?s.tags:[])){
  const ct=peCleanText(t);
  if(!ct||!tags.includes(ct))tags.push(Array.from(ct).slice(0,8).join(''));
 }
 return {gender,birthday,zodiac,mbti,region,tags:tags.slice(0,4)};
}
function profileTagBadgesHtml(info){
 const p=sanitizeProfileInfoClient(info),out=[];
 if(p.gender!=='保密')out.push(`<span class="hp-tag hp-tag-gender" title="性别标签">${p.gender==='男'?'男':'女'}</span>`);
 if(p.zodiac)out.push(`<span class="hp-tag hp-tag-zodiac" title="星座标签">${esc(p.zodiac)}</span>`);
 if(p.mbti)out.push(`<span class="hp-tag hp-tag-mbti" title="MBTI 人格标签">${esc(p.mbti)} · ${esc(MBTI_TITLE_MAP_UI[p.mbti])}</span>`);
 if(p.region)out.push(`<span class="hp-tag hp-tag-region" title="地区标签">地区 · ${esc(p.region)}</span>`);
 for(const t of p.tags)out.push(`<span class="hp-tag hp-tag-custom" title="个性标签">#${esc(t)}</span>`);
 return out.join('');
}
function profileTagAreaHtml(info,isMe){
 const chips=profileTagBadgesHtml(info);
 if(chips)return `<div class="hp-tag-badges">${chips}${isMe?'<button type="button" class="hp-tag-edit-btn" data-action="profileEditOpen" title="编辑个人资料与身份标签">编辑资料</button>':''}</div>`;
 if(isMe)return '<div class="hp-tag-badges hp-tag-badges-empty"><span class="hp-tag-hint">添加性别、星座与 MBTI，自动生成专属身份标签</span><button type="button" class="hp-tag-edit-btn" data-action="profileEditOpen">编辑资料</button></div>';
 return '';
}
function ensureProfileInfoLoaded(m,reqSeq){
 if(!m||!m.profile||!m.profile.id)return;
 const uid=m.profile.id;
 if(m.isMe){profileInfoCache[uid]={profileInfo:sanitizeProfileInfoClient(d?.profileInfo||m.profileInfo),ts:Date.now()};return}
 const syncDom=pi=>{
  if(reqSeq===profileReqSeq&&page==='profile'&&profileData===m&&profileUid===uid){
   const box=$('hpTagBadges');if(box)box.innerHTML=profileTagAreaHtml(pi,false);
  }
 };
 if(m.profileInfo){const pi=sanitizeProfileInfoClient(m.profileInfo);profileInfoCache[uid]={profileInfo:pi,ts:Date.now()};syncDom(pi);return}
 const cached=profileInfoCache[uid];
 if(cached&&Date.now()-cached.ts<60000){syncDom(cached.profileInfo);return}
 const task=hubApi('hub/profile?uid='+encodeURIComponent(uid)).then(r=>{
  if(reqSeq!==profileReqSeq)return;
  const pi=sanitizeProfileInfoClient(r&&r.profileInfo);
  profileInfoCache[uid]={profileInfo:pi,ts:Date.now()};
  syncDom(pi);
 }).catch(()=>{});
}

/* ---------- 个人资料编辑弹窗 ---------- */
function ensureProfileEditDialog(){
 if(peDlg&&peDlg.isConnected)return peDlg;
 peDlg=document.createElement('dialog');
 peDlg.id='profileEditDialog';
 peDlg.className='pe-dialog';
 peDlg.innerHTML=`<form id="peForm" class="pe-form" novalidate>
  <div class="pe-head">
   <div><span class="eyebrow">PROFILE & IDENTITY TAGS</span><h3>编辑个人资料与标签</h3><p>完善以下信息即可自动生成专属身份徽章，展示在个人主页昵称下方。</p></div>
   <button type="button" class="pe-close" data-pe="close" aria-label="关闭编辑窗口">×</button>
  </div>
  <div class="pe-body">
   <div class="pe-grid-2">
    <label class="pe-field" for="peGender"><span class="pe-label">性别标签</span>
     <select id="peGender" class="pe-select">${PROFILE_GENDER_OPTS.map(g=>`<option value="${g}">${g==='保密'?'保密（不展示性别标签）':g}</option>`).join('')}</select>
    </label>
    <label class="pe-field" for="peMbti"><span class="pe-label">MBTI 人格</span>
     <select id="peMbti" class="pe-select"><option value="">未设置</option>${MBTI_LIST_UI.map(([c,t])=>`<option value="${c}">${c} · ${t}</option>`).join('')}</select>
    </label>
    <label class="pe-field" for="peBirthday"><span class="pe-label">出生日期 <small>（选填）</small></span>
     <input type="date" id="peBirthday" class="pe-input" min="1900-01-01">
    </label>
    <label class="pe-field" for="peZodiac"><span class="pe-label">星座标签</span>
     <select id="peZodiac" class="pe-select"><option value="">未设置</option>${ZODIAC_LIST_UI.map(z=>`<option value="${z}">${z}</option>`).join('')}</select>
     <small id="peZodiacHint" class="pe-hint">填写生日后将自动推算星座</small>
    </label>
    <label class="pe-field pe-span-2" for="peRegion"><span class="pe-label">所在地区 <small>（选填，12 字以内）</small></span>
     <input type="text" id="peRegion" class="pe-input" maxlength="12" placeholder="例如：北京、上海、杭州">
    </label>
   </div>
   <div class="pe-section">
    <div class="pe-sec-head"><b>个性标签</b><span id="peTagCount" class="pe-count">0 / 4</span></div>
    <p class="pe-hint">最多选择 4 个标签，每个标签不超过 8 个字；点击推荐标签可快速添加或移除。</p>
    <div id="peSelectedTags" class="pe-selected-tags"></div>
    <div id="pePresetTags" class="pe-preset-tags"></div>
    <div class="pe-custom-row">
     <input type="text" id="peCustomTag" class="pe-input" maxlength="16" placeholder="自定义标签（8 字以内）" aria-label="自定义标签内容">
     <button type="button" class="pe-btn pe-btn-soft" data-pe="addTag">添加标签</button>
    </div>
   </div>
   <div class="pe-section">
    <div class="pe-sec-head"><label for="peBio"><b>个性签名</b></label><span id="peBioCount" class="pe-count">0 / 60</span></div>
    <textarea id="peBio" class="pe-textarea" rows="2" maxlength="60" placeholder="写一句签名介绍自己，最多 60 字"></textarea>
   </div>
   <p id="peErr" class="pe-err" role="alert" hidden></p>
  </div>
  <div class="pe-foot">
   <span class="pe-foot-note">保存后立即生效，性别为「保密」时不展示性别标签</span>
   <div class="pe-foot-btns">
    <button type="button" class="pe-btn pe-btn-outline" data-pe="close">取消</button>
    <button type="submit" id="peSaveBtn" class="pe-btn pe-btn-primary">保存资料</button>
   </div>
  </div>
 </form>`;
 document.body.appendChild(peDlg);
 peDlg.addEventListener('click',e=>{
  const b=e.target.closest('[data-pe]');
  if(b){
   const a=b.dataset.pe;
   if(a==='close'){if(!peBusy)peDlg.close()}
   else if(a==='addTag')addProfileCustomTag();
   else if(a==='presetTag')toggleProfilePresetTag(b.dataset.tag||'');
   else if(a==='removeTag')removeProfileTag(Number(b.dataset.idx));
   return;
  }
  if(e.target===peDlg){const r=peDlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom){if(!peBusy)peDlg.close()}}
 });
 peDlg.addEventListener('submit',e=>{if(e.target.id==='peForm'){e.preventDefault();saveProfileEdit()}});
 peDlg.addEventListener('input',e=>{
  if(e.target.id==='peBirthday'){syncProfileEditZodiacUi();setPeError('')}
  else if(e.target.id==='peBio'){const c=$('peBioCount');if(c)c.textContent=Array.from(e.target.value).length+' / 60';setPeError('')}
  else if(e.target.id==='peCustomTag')setPeError('');
 });
 peDlg.addEventListener('keydown',e=>{
  if(e.target.id==='peCustomTag'&&e.key==='Enter'){e.preventDefault();addProfileCustomTag()}
 });
 peDlg.addEventListener('close',()=>{setPeError('')});
 return peDlg;
}
function setPeError(msg){
 const el=$('peErr');if(!el)return;
 el.textContent=msg||'';el.hidden=!msg;
 if(msg)el.scrollIntoView({block:'nearest',behavior:'smooth'});
}
function syncProfileEditZodiacUi(){
 const b=$('peBirthday')?.value||'',z=$('peZodiac'),hint=$('peZodiacHint');
 if(!z)return;
 if(b){
  const zc=zodiacFromBirthday(b);
  if(zc){z.value=zc;z.disabled=true;if(hint)hint.textContent='已根据出生日期自动匹配星座：'+zc}
  else{z.disabled=false;if(hint)hint.textContent='日期需介于 1900-01-01 与今日之间；也可清空生日后手动选择星座'}
 }else{
  z.disabled=false;if(hint)hint.textContent='未填写生日时可手动选择星座，填写生日后将自动更新';
 }
}
function syncProfileEditTagsUi(){
 const sel=$('peSelectedTags');
 if(sel)sel.innerHTML=peTags.length?peTags.map((t,i)=>`<span class="pe-chip pe-chip-on">#${esc(t)}<button type="button" class="pe-chip-x" data-pe="removeTag" data-idx="${i}" aria-label="移除标签 ${esc(t)}">×</button></span>`).join(''):'<span class="pe-selected-empty">暂未选择个性标签</span>';
 const pre=$('pePresetTags');
 if(pre)pre.innerHTML=PROFILE_TAG_PRESETS.map(t=>{const on=peTags.includes(t);return `<button type="button" class="pe-preset-chip ${on?'on':''}" data-pe="presetTag" data-tag="${esc(t)}" aria-pressed="${on}">${on?'✓ ':''}${esc(t)}</button>`}).join('');
 const cnt=$('peTagCount');if(cnt)cnt.textContent=peTags.length+' / 4';
}
function addProfileTagValue(raw){
 const t=peCleanText(raw).replace(/^#+/,'').trim();
 if(!t){setPeError('请输入标签内容后再添加');return false}
 if(Array.from(t).length>8){setPeError('每个个性标签请控制在 8 个字以内');return false}
 if(peTags.includes(t)){setPeError('该标签已在已选列表中');return false}
 if(peTags.length>=4){setPeError('个性标签最多选择 4 个，请先移除一个再添加');return false}
 peTags.push(t);syncProfileEditTagsUi();setPeError('');return true;
}
function addProfileCustomTag(){
 const inp=$('peCustomTag');if(!inp)return;
 if(addProfileTagValue(inp.value)){inp.value='';inp.focus()}
}
function toggleProfilePresetTag(tag){
 tag=String(tag||'');if(!tag)return;
 if(peTags.includes(tag)){peTags=peTags.filter(x=>x!==tag);syncProfileEditTagsUi();setPeError('')}
 else addProfileTagValue(tag);
}
function removeProfileTag(idx){
 if(!Number.isInteger(idx)||idx<0||idx>=peTags.length)return;
 peTags.splice(idx,1);syncProfileEditTagsUi();setPeError('');
}
function openProfileEditDialog(){
 if(!user||!d){toast('请先登录后再编辑个人资料');return}
 const dlg=ensureProfileEditDialog(),info=sanitizeProfileInfoClient(d.profileInfo);
 peTags=[...info.tags];peBusy=false;
 $('peGender').value=info.gender;
 $('peBirthday').value=info.birthday;$('peBirthday').max=isoDayKey();
 $('peZodiac').value=info.zodiac;
 $('peMbti').value=info.mbti;
 $('peRegion').value=info.region;
 $('peBio').value=typeof d.bio==='string'?d.bio:'';
 $('peBioCount').textContent=Array.from($('peBio').value).length+' / 60';
 const btn=$('peSaveBtn');if(btn){btn.disabled=false;btn.textContent='保存资料'}
 syncProfileEditZodiacUi();syncProfileEditTagsUi();setPeError('');
 if(!dlg.open)dlg.showModal();
 dlg.scrollTop=0;
}
function refreshProfileBadgesDom(){
 if(page==='profile'&&profileData&&profileData.isMe&&profileUid===user){
  const box=$('hpTagBadges');if(box)box.innerHTML=profileTagAreaHtml(d.profileInfo,true);
  const bioEl=document.querySelector('.hp-hero .hp-bio');
  if(bioEl)bioEl.textContent=(d.bio||'').trim()||'尚未填写个性签名，可点击「编辑资料」补充个人介绍。';
  const bi=$('bioInput');if(bi)bi.value=d.bio||'';
 }
}
async function saveProfileEdit(){
 if(peBusy||!user)return;
 const gender=$('peGender').value,birthday=($('peBirthday').value||'').trim();
 if(birthday&&!zodiacFromBirthday(birthday)){setPeError('请选择有效的出生日期（1900 年 1 月 1 日至今日之间）');return}
 const zodiac=birthday?zodiacFromBirthday(birthday):$('peZodiac').value;
 const mbti=$('peMbti').value,region=peCleanText($('peRegion').value),bio=peCleanText($('peBio').value),tags=[...peTags];
 if(Array.from(region).length>12){setPeError('地区信息请控制在 12 个字以内');return}
 if(Array.from(bio).length>60){setPeError('个性签名请控制在 60 字以内');return}
 if(tags.length>4){setPeError('个性标签最多选择 4 个');return}
 for(const t of tags)if(Array.from(t).length>8){setPeError('每个个性标签请控制在 8 个字以内');return}
 peBusy=true;const btn=$('peSaveBtn');if(btn){btn.disabled=true;btn.textContent='正在保存…'}
 setPeError('');
 try{
  const r=await hubApi('hub/profile',{gender,birthday,zodiac,mbti,region,tags,bio});
  try{const me=await api('me');if(me&&me.data){d=me.data;serverOffset=me.serverNow-Date.now()}}catch{}
  if(d){d.profileInfo=r.profileInfo;d.bio=r.bio}
  profileInfoCache[user]={profileInfo:sanitizeProfileInfoClient(r.profileInfo),ts:Date.now()};
  if(profileData&&profileData.isMe&&profileData.profile){profileData.profile.bio=r.bio}
  header();
  if(peDlg&&peDlg.open)peDlg.close();
  refreshProfileBadgesDom();
  toast(r.message||'个人资料与标签已保存');
 }catch(e){
  setPeError(e.message||'保存未能完成，请稍后再试');
 }finally{
  peBusy=false;if(btn){btn.disabled=false;btn.textContent='保存资料'}
 }
}

/* ---------- 管理者真实购买与装备（免金币、免等级、持久入库） ---------- */
async function managerRefreshMe(){
 const me=await api('me');
 if(me&&me.data){d=me.data;sanitizeClientData();serverOffset=me.serverNow-Date.now()}
 safeRun('applyBubbleSkin',()=>applyBubbleSkin());header();
}
async function managerShopRequest(payload,extraNote=''){
 if(!isAdmin()){toast('此功能仅供管理者本人使用');return null}
 if(mgShopBusy)return null;
 mgShopBusy=true;
 try{
  const r=await hubApi('hub/manager/shop',payload);
  await managerRefreshMe();
  toast((r.message||'操作已完成')+(extraNote?('（'+extraNote+'）'):''));
  if(page==='manage')syncMgCardStates();
  return r;
 }finally{mgShopBusy=false}
}
async function managerActBuyEquip(action,value,extra={}){
 const item=typeof extra.item==='string'?extra.item:'';
 const z=item?shopItems.find(x=>x.id===item):null;
 let payload=null,extraNote='';
 if(z&&z.kind==='seed'){
  payload={op:'seed',item:z.id,count:1};
 }else if((z&&z.kind==='bubble')||(!item&&extra.kind==='bubble')){
  payload=item?{op:'buyEquip',item:z.id,kind:'bubble'}:{op:'unequip',kind:'bubble'};
 }else if(!item){
  payload={op:'unequip',kind:extra.kind||'outfit'};
  if(typeof value==='string'&&value&&d.pets.some(p=>p.id===value&&!p.archived))payload.pet=value;
 }else{
  const fits=p=>p&&!p.archived&&(!z||!Number.isInteger(z.petType)||z.petType===p.type);
  let tp=(typeof value==='string'&&value)?mgRealPets().find(p=>p.id===value):null;
  if(!tp||!fits(tp)){
   const alt=mgRealPets().find(fits);
   if(alt){if(tp&&!fits(tp))extraNote='已切换至适用品种伙伴';tp=alt}
   else if(tp)tp=null;
  }
  payload={op:'buyEquip',item:z?z.id:item};
  if(tp)payload.pet=tp.id;
 }
 const r=await hubApi('hub/manager/shop',payload);
 await managerRefreshMe();
 if(payload.op==='buyEquip'&&z&&z.kind!=='bubble'&&z.kind!=='seed'){delete trial[z.kind];syncShopPreviewId();if(z.kind==='background')await setStageBgMode('shop');if(page==='shop')render()}else if(payload.op==='unequip'&&payload.kind&&payload.kind!=='bubble'){delete trial[payload.kind];syncShopPreviewId();if(payload.kind==='background')await setStageBgMode('shop');if(page==='shop')render()}
 const msg=(r.message||'操作已完成')+(extraNote?('（'+extraNote+'）'):'');
 toast(msg);
 broadcastLookChangeApp();
 if(page==='manage')syncMgCardStates();
 return {ok:true,action,item:payload.item||'',pet:payload.pet||'',data:d,message:msg,serverNow:Date.now()+serverOffset};
}
async function managerUseCardItem(id){
 if(mgShopBusy)return;
 const z=shopItems.find(x=>x.id===id);if(!z)return;
 if(z.archived){toast('旧版归档商品仅供陈列回顾，不支持实装使用');return}
 try{
  if(z.kind==='seed'){await managerShopRequest({op:'seed',item:id,count:1});return}
  if(z.kind==='bubble'){await managerShopRequest({op:'buyEquip',item:id,kind:'bubble'});return}
  let tp=mgTargetPet(),note='';
  if(!tp){toast('您当前尚未领养可装备的伙伴，仍可先使用预览搭配');return}
  if(Number.isInteger(z.petType)&&z.petType!==tp.type){
   const alt=mgRealPets().find(p=>p.type===z.petType);
   if(!alt){toast('此单品为「'+(species[z.petType]?.name||'特定品种')+'」专属款式，您的账号暂未领养该品种伙伴');return}
   tp=alt;mgEquipPetId=alt.id;
   const sel=$('mgEquipPetSel');if(sel)sel.value=alt.id;
   note='已切换至适用品种伙伴';
  }
  await managerShopRequest({op:'buyEquip',item:id,pet:tp.id},note);
 }catch(e){toast(e.message||'操作未能完成，请稍后再试')}
}
async function managerApplyTrialToPet(){
 if(mgShopBusy)return;
 const tp=mgTargetPet();if(!tp){toast('请选择一位实装目标伙伴');return}
 const ops=[],skipped=[];
 for(const k of ['outfit','head','background']){
  const id=mgTrial[k];if(!id)continue;
  const z=shopItems.find(x=>x.id===id&&!x.archived);if(!z||z.kind!==k)continue;
  if(Number.isInteger(z.petType)&&z.petType!==tp.type){skipped.push(z.name);continue}
  ops.push({op:'buyEquip',item:id,pet:tp.id});
 }
 if(mgTrial.bubble){
  const bz=shopItems.find(x=>x.id===mgTrial.bubble&&x.kind==='bubble'&&!x.archived);
  if(bz)ops.push({op:'buyEquip',item:bz.id,kind:'bubble'});
 }
 if(!ops.length){toast(skipped.length?'预览搭配中的单品均不适用于当前目标伙伴品种，请更换目标伙伴或重新预览':'预览台中暂无已选单品，请先点击「预览搭配」');return}
 mgShopBusy=true;
 let done=0,err=null;
 try{
  for(const p of ops){await hubApi('hub/manager/shop',p);done++}
 }catch(e){err=e}
 finally{
  try{await managerRefreshMe()}catch{}
  mgShopBusy=false;if(page==='manage')syncMgCardStates();
 }
 if(err)toast(done?('已完成 '+done+' 项实装，后续单品未能保存：'+err.message):(err.message||'实装未能完成，请稍后再试'));
 else toast(skipped.length?('已将 '+done+' 件搭配实装至目标伙伴（'+skipped.length+' 件品种专属单品不适用已跳过），未消耗金币'):('已将当前预览搭配实装至目标伙伴（共 '+done+' 件），未消耗金币'));
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-mgshop]');
 if(!b||b.disabled||!isAdmin()||mgShopBusy)return;
 e.preventDefault();
 const op=b.dataset.mgshop,id=b.dataset.value||'';
 let payload=null;
 if(op==='buyOnly')payload={op:'buyOnly',item:id};
 else if(op==='buyEquip'){
  const z=shopItems.find(x=>x.id===id);
  payload={op:'buyEquip',item:id};
  if(z&&z.kind==='bubble')payload.kind='bubble';
  else if(b.dataset.pet&&d.pets.some(p=>p.id===b.dataset.pet&&!p.archived))payload.pet=b.dataset.pet;
 }
 else if(op==='seed')payload={op:'seed',item:id,count:1};
 if(!payload)return;
 managerShopRequest(payload).then(async r=>{
  if(!r)return;
  if(payload.op==='buyEquip'){const z=shopItems.find(x=>x.id===payload.item);if(z&&z.kind!=='bubble'&&z.kind!=='seed'){delete trial[z.kind];syncShopPreviewId();if(z.kind==='background')await setStageBgMode('shop')}}
  if(page==='shop')render();
  if($('modal')?.open&&$('modal').classList.contains('bubble-studio-dialog'))showBubbleStudio();
 }).catch(err=>toast(err.message||'操作未能完成，请稍后再试'));
});

/* ---------- 管理者查阅单个注册用户详档 ---------- */
function ensureMgUserDialog(){
 if(mgUdDlg&&mgUdDlg.isConnected)return mgUdDlg;
 mgUdDlg=document.createElement('dialog');
 mgUdDlg.id='mgUserDialog';
 mgUdDlg.className='mg-u-dialog';
 document.body.appendChild(mgUdDlg);
 mgUdDlg.addEventListener('click',e=>{
  const b=e.target.closest('[data-mgud]');
  if(b){
   const a=b.dataset.mgud;
   if(a==='close')mgUdDlg.close();
   else if(a==='retry'&&mgUdUid)openManagerUserDetail(mgUdUid,true);
   else if(a==='copyFpid'&&b.dataset.fpid)copyPlainText(b.dataset.fpid,'专属 ID 已复制：'+b.dataset.fpid);
   else if(a==='grantUser'&&mgUdUid)mgGrantUid(mgUdUid,b);
   else if(a==='revokeUser'&&mgUdUid)mgRevokeUid(mgUdUid,b);
   else if(a==='toggleUser'&&mgUdUid)mgToggleUid(mgUdUid,b);
   return;
  }
  if(e.target===mgUdDlg){const r=mgUdDlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)mgUdDlg.close()}
 });
 mgUdDlg.addEventListener('close',()=>{mgUdSeq++});
 return mgUdDlg;
}
async function openManagerUserDetail(uid){
 if(!isAdmin()||!uid)return;
 uid=String(uid);mgUdUid=uid;
 const seq=++mgUdSeq,dlg=ensureMgUserDialog();
 dlg.innerHTML=`<div class="mg-ud-shell"><div class="mg-ud-head"><div><span class="eyebrow">ACCOUNT PROFILE</span><h3>注册用户详档</h3></div><button type="button" class="mg-ud-close" data-mgud="close" aria-label="关闭窗口">×</button></div><div class="mg-ud-loading"><b>正在读取该账号的详细资料…</b><p>正在汇总学习记录、衣橱库存、伙伴与意见反馈信息，请稍候。</p></div></div>`;
 if(!dlg.open)dlg.showModal();
 dlg.scrollTop=0;
 try{
  const r=await hubApi('hub/user-detail?id='+encodeURIComponent(uid));
  if(seq!==mgUdSeq||!dlg.open)return;
  renderManagerUserDetail(dlg,r);
 }catch(e){
  if(seq!==mgUdSeq||!dlg.open)return;
  dlg.innerHTML=`<div class="mg-ud-shell"><div class="mg-ud-head"><div><span class="eyebrow">ACCOUNT PROFILE</span><h3>注册用户详档</h3></div><button type="button" class="mg-ud-close" data-mgud="close" aria-label="关闭窗口">×</button></div><div class="mg-ud-error"><b>暂时无法读取该账号的详细资料</b><p>${esc(e.message||'请求未能完成，请稍后再试')}</p><div class="mg-ud-err-btns"><button type="button" class="mg-blue-btn" data-mgud="retry">重新加载</button><button type="button" class="mg-soft-btn" data-mgud="close">关闭窗口</button></div></div></div>`;
 }
}
function renderManagerUserDetail(dlg,r){
 const u=r.user||{},pi=u.profileInfo||{},pets=Array.isArray(r.pets)?r.pets:[],inv=Array.isArray(r.inventory)?r.inventory:[],fbs=Array.isArray(r.feedback)?r.feedback:[],jr=u.journal||{};
 const itemName=id=>{const z=shopItems.find(x=>x.id===id);return z?z.name:(id==='default'?'初始背景':id)};
 const chips=list=>list.map(x=>`<span class="mg-ud-chip">${esc(x)}</span>`).join('');
 const tagArea=profileTagAreaHtml(pi,false)||'<span class="mg-ud-no-tag">该账号尚未设置公开身份标签</span>';
 const statusKind=u.isSuperManager?'超级管理者':(u.isManager?'管理员':(u.isDemo?'试玩体验账号':'注册用户'));
 const invHtml=inv.length?(inv.length<=24
  ?`<div class="mg-ud-chips">${chips(inv.map(itemName))}</div>`
  :`<details class="mg-ud-details"><summary>展开查阅全部衣橱库存（共 ${inv.length} 件）</summary><div class="mg-ud-chips">${chips(inv.map(itemName))}</div></details>`):'<p class="mg-ud-empty">该账号衣橱库存中暂无已购单品。</p>';
 const seeds=Object.entries(u.seedBag||{}).map(([k,v])=>`${CROPS[k]?.name||k} 种子 ×${Number(v)||0}`);
 const petsHtml=pets.length?pets.map(p=>{
  const wear=[['outfit','服装'],['head','头饰'],['background','背景']].filter(([k])=>p[k]&&p[k]!=='default').map(([k,lab])=>`<span class="mg-ud-wear-chip">${lab} · ${esc(itemName(p[k]))}</span>`).join('');
  const spNm=p.speciesName||(species[p.type]?.name)||'伙伴';
  return `<div class="mg-ud-pet-card">${species[p.type]?`<img src="${FocusPet3D.portrait(p.type)}" alt="">`:'<div class="mg-ud-pet-ph">伙伴</div>'}<div class="mg-ud-pet-body"><b>${esc(spNm)}</b><small>Lv.${Number(p.level)||1} · 专注 ${mgFmtFocus(p.seconds)}</small><div class="mg-ud-wears">${wear||'<span class="mg-ud-wear-none">当前保持初始外观</span>'}</div></div></div>`;
 }).join(''):'<p class="mg-ud-empty">该账号尚未领养萌宠伙伴。</p>';
 const fbHtml=fbs.length?fbs.map(f=>{
  const refOk=f.ref&&/^https?:\/\/[^\s]+$/i.test(f.ref);
  return `<article class="mg-ud-fb-item"><div class="mg-ud-fb-top"><span class="mg-ud-kind">${esc(f.kindLabel||'建议')}</span><b>${esc(f.title)}</b><span class="mg-ud-fb-state ${f.read?'read':''}">${f.read?'已阅':'待查阅'}</span></div><p class="mg-ud-fb-content">${esc(f.content)}</p><div class="mg-ud-fb-meta"><span>${mgFmtTs(f.created)}</span>${refOk?`<a href="${esc(f.ref)}" target="_blank" rel="noopener noreferrer">查阅参考链接 ↗</a>`:''}</div></article>`;
 }).join(''):'<p class="mg-ud-empty">该账号尚未呈递过意见反馈。</p>';
 dlg.innerHTML=`<div class="mg-ud-shell">
  <div class="mg-ud-head">
   <div><span class="eyebrow">ACCOUNT PROFILE · 管理者专属查阅</span><h3>注册用户详档</h3></div>
   <button type="button" class="mg-ud-close" data-mgud="close" aria-label="关闭窗口">×</button>
  </div>
  <div class="mg-ud-hero">
   ${socialAvatarHtml({avatar:u.avatar,petType:u.petType},'mg-ud-ava')}
   <div class="mg-ud-hero-main">
    <div class="mg-ud-name-row"><h4>${esc(u.name)}</h4>${mgrBadgeFor(u)}<span class="mg-ud-pill ${u.disabled?'off':''}">${esc(statusKind)} · ${u.disabled?'已停用':'状态正常'}</span></div>
    <div class="mg-ud-tags">${tagArea}</div>
    <p class="mg-ud-bio">${u.bio?esc(u.bio):'该账号暂未填写个性签名。'}</p>
    <div class="mg-ud-id-row"><span>专属 ID：<b>${esc(u.fpid||'—')}</b></span>${u.fpid?`<button type="button" class="mg-soft-btn sm" data-mgud="copyFpid" data-fpid="${esc(u.fpid)}">复制 ID</button>`:''}</div>
   </div>
  </div>
  <section class="mg-ud-sec"><h5>基础资料</h5>
   <div class="mg-ud-kv-grid">
    <div><small>注册时间</small><b>${mgFmtTs(u.created)}</b></div>
    <div><small>最近活跃</small><b>${mgFmtAgo(u.lastSeen)}</b></div>
    <div><small>微信绑定</small><b>${u.wx?'已绑定微信':'未绑定微信'}</b></div>
    <div><small>出生日期（仅管理者可见）</small><b>${pi.birthday?esc(pi.birthday):'未填写'}</b></div>
    <div><small>所在地区</small><b>${pi.region?esc(pi.region):'未填写'}</b></div>
    <div><small>主页公开状态</small><b>${u.public?'公开':'仅自己可见'}</b></div>
   </div>
  </section>
  <section class="mg-ud-sec"><h5>学习与社区概况</h5>
   <div class="mg-ud-stat-grid">
    <div class="mg-ud-stat"><small>累计专注</small><b>${mgFmtFocus(u.seconds)}</b><span>专注 ${Number(u.count)||0} 次</span></div>
    <div class="mg-ud-stat"><small>学习金币</small><b>${Number(u.coins)||0}</b><span>能量 ${Number(u.energy)||0} · 食物 ${Number(u.food)||0}</span></div>
    <div class="mg-ud-stat"><small>累计签到</small><b>${Number(u.checkinTotal)||0} 天</b><span>连续 ${Number(u.checkinStreak)||0} 天 · 默写通关 ${Number(u.poemDictCount)||0} 次</span></div>
    <div class="mg-ud-stat"><small>心得记录</small><b>${Number(jr.postCount)||0} 篇</b><span>获赞 ${Number(jr.likeTotal)||0} · 评论 ${Number(jr.commentTotal)||0}</span></div>
    <div class="mg-ud-stat"><small>好友数量</small><b>${Number(u.friendsCount)||0} 位</b><span>领养伙伴 ${pets.length} 只</span></div>
    <div class="mg-ud-stat"><small>每日专注目标</small><b>${Number(u.goal)||60} 分钟</b><span>当前设定目标</span></div>
   </div>
  </section>
  <section class="mg-ud-sec"><h5>萌宠伙伴（仅展示品种名称）</h5><div class="mg-ud-pets">${petsHtml}</div></section>
  <section class="mg-ud-sec"><h5>衣橱库存与农场种子</h5>
   <p class="mg-ud-sec-sub">共收藏 <b>${Number(u.inventoryCount)||inv.length}</b> 件衣橱单品；当前使用气泡：<b>${esc(u.bubbleStyle?itemName(u.bubbleStyle):'经典默认气泡')}</b></p>
   ${invHtml}
   <div class="mg-ud-seeds">${seeds.length?chips(seeds):'<span class="mg-ud-no-tag">种子袋中暂无种子存货</span>'}</div>
  </section>
  <section class="mg-ud-sec"><h5>意见反馈记录（最近 ${Math.min(30,fbs.length)} 条）</h5><div class="mg-ud-fbs">${fbHtml}</div></section>
  <div class="mg-ud-foot" style="gap:8px;flex-wrap:wrap"><button type="button" class="mg-blue-btn" data-mgud="close">关闭窗口</button>${(()=>{
   const btns=[],isTargetSuper=!!u.isSuperManager||u.id===managerSuperId;
   if(isAdmin()&&u.systemRole==='user'&&!u.isDemo&&!isTargetSuper){
    if(isSuperManager()){
     if(u.isManager)btns.push('<button type="button" class="mg-soft-btn" data-mgud="revokeUser">撤销管理员</button>');
     else if(!u.disabled)btns.push('<button type="button" class="mg-soft-btn" data-mgud="grantUser">设为管理员</button>');
    }
    if(u.id!==user&&(!u.isManager||isSuperManager()))btns.push(`<button type="button" class="${u.disabled?'mg-blue-btn':'mg-soft-btn'}" data-mgud="toggleUser" data-toggle-next="${u.disabled?0:1}">${u.disabled?'恢复账号使用':'停用该账号'}</button>`);
   }
   return btns.join('');
  })()}</div>
 </div>`;
}

/* ==================== 商店「等级不足 / 金币不足」升级指引弹窗 ==================== */
let lgDlg=null,lgItemId='',lgPetId='',lgBusy=false,lgMsg='';

function lgItem(){return shopItems.find(x=>x.id===lgItemId)||null}
function lgEligiblePets(z){
 if(!z||!d)return [];
 return (d.pets||[]).filter(p=>!p.archived&&(z.petType===undefined||z.petType===p.type));
}
function ensureLevelGuideDialog(){
 if(lgDlg&&lgDlg.isConnected)return lgDlg;
 lgDlg=document.createElement('dialog');
 lgDlg.id='levelGuideDialog';lgDlg.className='lg-dialog';
 lgDlg.addEventListener('click',e=>{
  const b=e.target.closest('[data-lg]');
  if(b){
   e.stopPropagation();
   if(b.disabled)return;
   const k=b.dataset.lg;
   if(k==='close')lgDlg.close();
   else if(k==='feed1')lgDoSupply('feed',1);
   else if(k==='feedMax'){
    const p=d.pets.find(x=>x.id===lgPetId);if(!p)return;
    const gap=Math.max(0,60*(lgItem().level-1)**2-(p.xp||0));
    lgDoSupply('feed',Math.max(1,Math.min(100,d.food,Math.ceil(gap/15))));
   }else if(k==='train1')lgDoSupply('train',1);
   else if(k==='trainMax'){
    const p=d.pets.find(x=>x.id===lgPetId);if(!p)return;
    const gap=Math.max(0,60*(lgItem().level-1)**2-(p.xp||0));
    lgDoSupply('train',Math.max(1,Math.min(100,d.energy,Math.ceil(gap/3))));
   }else if(k==='buy')lgDoPurchase(false);
   else if(k==='equip')lgDoPurchase(true);
   else if(k==='goFocus'){
    const p=d.pets.find(x=>x.id===lgPetId);
    if(p)choice=p.id;
    lgDlg.close();page='focus';render();window.scrollTo(0,0);
   }
   return;
  }
  if(e.target===lgDlg){const r=lgDlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)lgDlg.close()}
 });
 lgDlg.addEventListener('change',e=>{
  if(e.target.id==='lgPetSel'){lgPetId=e.target.value;lgMsg='';renderLevelGuideDialog()}
 });
 document.body.appendChild(lgDlg);
 return lgDlg;
}
function openLevelGuide(itemId){
 if(!user||!d)return;
 if(isAdmin()){const z0=shopItems.find(x=>x.id===itemId&&!x.archived);if(z0&&z0.kind!=='seed'){managerActBuyEquip('buyEquip',shopPet,{item:itemId}).then(()=>render()).catch(e=>toast(e.message))}return}
 const z=shopItems.find(x=>x.id===itemId&&!x.archived);
 if(!z||z.kind==='bubble'||z.kind==='seed')return;
 lgItemId=itemId;lgMsg='';lgBusy=false;
 const pets=lgEligiblePets(z),ids=pets.map(p=>p.id);
 if(!ids.includes(lgPetId))lgPetId=ids.includes(shopPet)?shopPet:(ids[0]||'');
 renderLevelGuideDialog();
 const dlg=ensureLevelGuideDialog();
 if(!dlg.open){dlg.showModal();dlg.scrollTop=0}
 try{FocusPet3D.scan()}catch{}
}
function renderLevelGuideDialog(){
 const dlg=ensureLevelGuideDialog(),z=lgItem();
 if(!z||!d){if(dlg.open)dlg.close();return}
 const pets=lgEligiblePets(z),p=d.pets.find(x=>x.id===lgPetId)||pets[0]||null;
 if(p&&p.id!==lgPetId)lgPetId=p.id;
 const owned=d.inventory.includes(z.id),targetXp=60*(z.level-1)**2;
 const lv=p?level(p):0,xp=p?(p.xp||0):0,gap=p?Math.max(0,targetXp-xp):targetXp,ready=!!p&&lv>=z.level;
 const pct=Math.max(0,Math.min(100,Math.round(xp/(targetXp||1)*100)));
 const kindLabel={outfit:'服装',head:'头饰',background:'背景',accessory:'配饰'}[z.kind]||z.category||'商品';
 const selOpts=pets.map(pt=>`<option value="${esc(pt.id)}" ${pt.id===lgPetId?'selected':''}>${esc(pt.name)}（品种：${esc(species[pt.type]?.name||'伙伴')} · Lv.${level(pt)}）</option>`).join('');
 let actionBtn='';
 if(!p)actionBtn=`<button type="button" class="lg-btn" data-lg="goFocus">前往专注学习</button>`;
 else if(owned)actionBtn=`<button type="button" class="lg-btn" data-lg="equip" ${ready&&!lgBusy?'':'disabled'}>${ready?'立即装备':'等级达成后可装备'}</button>`;
 else actionBtn=`<button type="button" class="lg-btn" data-lg="buy" ${ready&&d.coins>=z.price&&!lgBusy?'':'disabled'}>${ready?(d.coins>=z.price?`立即购买并装备（${z.price} 金币）`:`金币不足（需 ${z.price} 金币）`):'等级达成后可购买'}</button>`;
 const feedWant=gap>0?Math.ceil(gap/15):0,feedK=Math.max(1,Math.min(100,d.food,feedWant||1));
 const trainWant=gap>0?Math.ceil(gap/3):0,trainK=Math.max(1,Math.min(100,d.energy,trainWant||1));
 dlg.innerHTML=`<div class="lg-head"><div><div class="eyebrow">LEVEL GUIDE · 伙伴成长指引</div><h3>${lockedTitle(ready,z,owned)}</h3><p>${esc(z.name)} · 兑换与装备需伙伴达到 Lv.${z.level}</p></div><button type="button" class="fb-close lg-close" data-lg="close" aria-label="关闭">×</button></div>
 <div class="lg-body">
  <div class="lg-target-box">
   <div class="lg-item-art">${garmentArt(z)}</div>
   <div><b>${esc(z.name)}</b><small>${esc(kindLabel)} · 要求 Lv.${z.level} · ${owned?'已收藏（达成等级即可装备，无需重复购买）':`价格 ${z.price} 金币`}${z.petType!==undefined?` · 限品种：${esc(species[z.petType]?.name||'')}`:''}</small></div>
  </div>
  ${pets.length?`<div class="lg-pet-row"><label for="lgPetSel">选择伙伴</label><select id="lgPetSel" ${lgBusy?'disabled':''}>${selOpts}</select></div>`:`<p class="lg-msg">当前还没有符合该商品品种要求的伙伴。完成专注学习解锁并领养对应伙伴后，即可为它兑换此商品。</p>`}
  <div class="lg-prog-card">
   <div class="lg-prog-top"><span>当前 Lv.${lv}（经验 ${xp}） → 目标 Lv.${z.level}（经验 ${targetXp}）</span><span>${ready?'已达标':`还差 ${gap} XP`}</span></div>
   <div class="lg-prog-bar"><i style="width:${pct}%"></i></div>
   <div class="lg-prog-sub">${ready?'该伙伴已达到等级要求，满足条件后即可兑换装备。':`距离 Lv.${z.level} 还需 ${gap} 点经验；等级随经验自动提升，升级后进度永久保留。`}</div>
  </div>
  ${ready?`<div class="lg-ready-banner">等级已达成（Lv.${lv} ≥ Lv.${z.level}）${owned?'，现在即可装备！':d.coins>=z.price?'，现在即可购买并装备！':`，还需准备 ${z.price-d.coins} 金币即可购买。`}</div>`:''}
  <div class="lg-methods">
   <div class="lg-method"><h4>方法一 · 喂食升级</h4><p>每份食物提供 <b>+15 XP</b> 并提升饱食度。当前拥有食物 <b>${d.food}</b> 份。</p><div class="btns"><button type="button" class="lg-btn soft" data-lg="feed1" ${!p||d.food<1||gap<=0||lgBusy?'disabled':''}>喂食 1 份（+15 XP）</button><button type="button" class="lg-btn" data-lg="feedMax" ${!p||d.food<1||gap<=0||lgBusy?'disabled':''}>${gap<=0?'经验已达标':d.food<1?'食物不足，先去学习赚取':`一键喂至目标（${feedK} 份）`}</button></div></div>
   <div class="lg-method"><h4>方法二 · 能量注入</h4><p>每点能量训练提供 <b>+3 XP</b>。当前拥有能量 <b>${d.energy}</b> 点。</p><div class="btns"><button type="button" class="lg-btn ice" data-lg="train1" ${!p||d.energy<1||gap<=0||lgBusy?'disabled':''}>注入能量 1 点（+3 XP）</button><button type="button" class="lg-btn ice" data-lg="trainMax" ${!p||d.energy<1||gap<=0||lgBusy?'disabled':''}>${gap<=0?'经验已达标':d.energy<1?'能量不足，先去学习恢复':`一键注能至目标（${trainK} 点）`}</button></div></div>
  </div>
  <div class="lg-study-box">
   <b>方法三 · 专注学习积攒成长资源</b>
   <ul><li>专注学习每分钟可赚取 1 枚金币（用于购买商品），并累计获得能量与食物补给。</li><li>获得的能量与食物可用于上方「喂食」与「能量注入」，直接转化为伙伴经验值。</li></ul>
   <button type="button" class="lg-btn soft" data-lg="goFocus">前往专注学习</button>
  </div>
  ${lgMsg?`<p class="lg-msg" id="lgMsg">${esc(lgMsg)}</p>`:''}
  <div class="lg-foot"><span class="lg-prog-sub">持有金币 ${d.coins} · 当前食物 ${d.food} · 当前能量 ${d.energy}</span><div class="lg-foot-btns">${actionBtn}<button type="button" class="lg-btn soft" data-lg="close">暂不升级</button></div></div>
 </div>`;
}
function lockedTitle(ready,z,owned){
 if(ready)return owned?'等级已达成 · 可以装备':'等级已达成 · 可以购买';
 return '等级尚未达标 · 升级方法指引';
}
async function lgDoSupply(kind,k){
 if(lgBusy||!d)return;
 const z=lgItem(),p=d.pets.find(x=>x.id===lgPetId);
 if(!z||!p||k<1)return;
 lgBusy=true;renderLevelGuideDialog();
 try{
  await act(kind==='feed'?'feed':'train',p.id,{amount:k});
  const np=d.pets.find(x=>x.id===p.id);
  lgMsg=`已${kind==='feed'?'喂食':'注入能量'} ${k} ${kind==='feed'?'份食物':'点能量'}，伙伴当前为 Lv.${np?level(np):''}。`;
 }catch(e){
  lgMsg=e.message||'操作未能完成，请稍后再试';
  toast(lgMsg);
 }finally{
  lgBusy=false;renderLevelGuideDialog();render();
 }
}
async function lgDoPurchase(forceEquip){
 if(lgBusy||!d)return;
 const z=lgItem(),p=d.pets.find(x=>x.id===lgPetId);
 if(!z||!p)return;
 const owned=d.inventory.includes(z.id),equipOnly=forceEquip||owned;
 if(level(p)<z.level)return;
 if(!equipOnly&&d.coins<z.price)return;
 lgBusy=true;renderLevelGuideDialog();
 try{
  await act(equipOnly?'equip':'buy',p.id,{item:z.id});
  shopPet=p.id;delete trial[z.kind];syncShopPreviewId();if(z.kind==='background')await setStageBgMode('shop');
  lgDlg.close();lgBusy=false;lgMsg='';render();
  toast(equipOnly?`已为伙伴装备「${z.name}」`:`已购买并装备「${z.name}」`);
 }catch(e){
  lgBusy=false;lgMsg=e.message||'操作未能完成';renderLevelGuideDialog();toast(lgMsg);
 }
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button[data-lg="guide"]');
 if(!b)return;
 e.stopPropagation();
 openLevelGuide(b.dataset.value);
});

/* ==================== 管理端「天幕与小诗」预定面板 ==================== */
const MG_WEATHER_CITIES=['北京','上海','杭州','成都','广州','深圳','武汉','西安'];
let mgDailyData=null,mgDailyLoading=false,mgDailyErr='',mgDailySeq=0,mgDailyDate='';
let mgDailyBgDraft='',mgDailyPoemDraft='',mgDailyBgFilter='all',mgPoemFilter='all',mgPoemQ='';
let mgPoemsCache=null,mgPoemsLoading=false,mgWeatherCity='北京',mgWeatherInfo=null,mgWeatherLoading=false,mgDailySaving=false;

function mgDailyReset(){
 mgDailyData=null;mgDailyLoading=false;mgDailyErr='';mgDailySeq++;
 mgDailyDate='';mgDailyBgDraft='';mgDailyPoemDraft='';
 mgDailyBgFilter='all';mgPoemFilter='all';mgPoemQ='';
 mgPoemsCache=null;mgPoemsLoading=false;mgWeatherCity='北京';mgWeatherInfo=null;mgWeatherLoading=false;mgDailySaving=false;
}
function mgDayShift(ds,n){
 const dt=new Date(ds+'T12:00:00');dt.setDate(dt.getDate()+n);
 const p=x=>String(x).padStart(2,'0');
 return `${dt.getFullYear()}-${p(dt.getMonth()+1)}-${p(dt.getDate())}`;
}
async function loadMgPoems(force=false){
 if(mgPoemsLoading)return;
 if(mgPoemsCache&&!force)return;
 mgPoemsLoading=true;
 try{
  const r=await hubApiFresh('hub/daily/poems');
  if(!Array.isArray(r.poems))throw Error('invalid poems');
  mgPoemsCache=r.poems;
 }catch{
  if(!mgPoemsCache){
   try{const r=await fetch('/poems.json',{cache:'no-store'});const arr=await r.json();mgPoemsCache=Array.isArray(arr)?arr:[]}catch{mgPoemsCache=mgPoemsCache||[]}
  }
 }
 mgPoemsLoading=false;
 if(mgTab==='daily'&&page==='manage'){mgRenderPoemList();mgSyncDraftUi()}
}
async function loadMgDaily(force=false){
 if(!isAdmin())return;
 if(mgDailyLoading&&!force)return;
 const seq=++mgDailySeq;mgDailyLoading=true;mgDailyErr='';
 renderMgDailyDynamic();
 try{
  const r=await hubApi('hub/daily'+(mgDailyDate?`?for=${encodeURIComponent(mgDailyDate)}`:''));
  if(seq!==mgDailySeq||!isAdmin())return;
  mgDailyLoading=false;mgDailyData=r;
  const tmr=r.tomorrowDate;
  if(!mgDailyDate||mgDailyDate<tmr){
   mgDailyDate=tmr;
   if(r.admin&&r.admin.forDate.date!==tmr){loadMgDaily(true);return}
  }
  const plan=(r.admin&&r.admin.forDate&&r.admin.forDate.plan)||null;
  mgDailyBgDraft=plan&&plan.bgId||'';
  mgDailyPoemDraft=(plan&&plan.poemId)||'';
  renderMgDailyDynamic();
 }catch(e){
  if(seq!==mgDailySeq)return;
  mgDailyLoading=false;mgDailyErr=e.message||'每日安排读取失败';
  renderMgDailyDynamic();
 }
}
function mgDailyTabHtml(){
 return `<div class="mg-db-wrap" id="mgDailyBody">${mgDailyInnerHtml()}</div>`;
}

function mgAddPoemCardHtml(){
 const d=mgAddPoemDraft||{title:'',author:'',kind:'modern',dynasty:'',lines:''};
 const msgHtml=mgAddPoemMsg?'<div id="mgAddPoemMsg" class="mg-add-poem-msg '+(mgAddPoemMsg.ok?'ok':'err')+'">'+esc(mgAddPoemMsg.text)+'</div>':'<div id="mgAddPoemMsg" class="mg-add-poem-msg"></div>';
 return `<section class="mg-db-panel mg-add-poem-panel">
  <div class="mg-db-panel-h"><h4>三、手动录入新小诗（系统自动查重）</h4></div>
  <div class="mg-db-panel-b">
   <p class="mg-add-poem-desc">直接输入诗题、作者与诗句正文，系统会与现有诗库及内置百首小诗自动比对全文与「诗题＋作者＋首句」，重复篇目将被拦截并提示。入库成功后小诗立即进入共享诗库（来源标记「管理者增补」），并自动设为上方当前草稿小诗，点击「保存预定」即可对所选日期生效。</p>
   <div class="mg-add-poem-grid">
    <label>诗题 <small>（必填，40 字以内）</small><input type="text" id="mgAddTitle" maxlength="40" placeholder="请输入诗题" value="${esc(d.title||'')}" autocomplete="off"></label>
    <label>作者 / 署名 <small>（选填，默认佚名）</small><input type="text" id="mgAddAuthor" maxlength="30" placeholder="如：冰心、舒婷，或您的署名" value="${esc(d.author||'')}" autocomplete="off"></label>
    <label>诗歌体裁<select id="mgAddKind"><option value="modern"${d.kind!=='classic'?' selected':''}>现代诗</option><option value="classic"${d.kind==='classic'?' selected':''}>古典诗词</option></select></label>
    <label>朝代 <small>（古典诗词选填）</small><input type="text" id="mgAddDynasty" maxlength="10" placeholder="如：唐、宋（现代诗留空）" value="${esc(d.dynasty||'')}" ${d.kind==='classic'?'':'disabled'} autocomplete="off"></label>
   </div>
   <label class="mg-add-lines-label">诗句正文 <small>（每行一句，共 2–40 句）</small><textarea id="mgAddLines" class="mg-add-lines-input" rows="5" maxlength="2000" placeholder="请逐行输入诗句正文，例如：&#10;第一行诗句写在这里&#10;第二行诗句写在这里">${esc(d.lines||'')}</textarea></label>
   <div class="mg-add-actions"><button type="button" class="mg-blue-btn" id="mgAddPoemBtn" data-mgd="addPoem" ${mgAddPoemBusy?'disabled':''}>${mgAddPoemBusy?'正在查重入库…':'查重并加入诗库'}</button><small>成功加入后将自动设为当前草稿小诗，无需重新载入页面。</small></div>
   ${msgHtml}
  </div>
 </section>`;
}
function syncMgAddPoemMsg(){
 const box=$('mgAddPoemMsg');
 if(box){
  if(mgAddPoemMsg){box.className='mg-add-poem-msg '+(mgAddPoemMsg.ok?'ok':'err');box.textContent=mgAddPoemMsg.text}
  else{box.className='mg-add-poem-msg';box.textContent=''}
 }
 const b=$('mgAddPoemBtn');
 if(b){b.disabled=!!mgAddPoemBusy;b.textContent=mgAddPoemBusy?'正在查重入库…':'查重并加入诗库'}
}
async function submitMgAddPoem(){
 if(mgAddPoemBusy||!isAdmin())return;
 if($('mgAddTitle'))mgAddPoemDraft.title=$('mgAddTitle').value;
 if($('mgAddAuthor'))mgAddPoemDraft.author=$('mgAddAuthor').value;
 if($('mgAddDynasty'))mgAddPoemDraft.dynasty=$('mgAddDynasty').value;
 if($('mgAddLines'))mgAddPoemDraft.lines=$('mgAddLines').value;
 const title=String(mgAddPoemDraft.title||'').trim(),author=String(mgAddPoemDraft.author||'').trim(),kind=mgAddPoemDraft.kind==='classic'?'classic':'modern',dynasty=String(mgAddPoemDraft.dynasty||'').trim();
 const rawLines=String(mgAddPoemDraft.lines||'').replace(/\r\n/g,'\n').split('\n'),linesArr=rawLines.map(l=>l.trim()).filter(Boolean);
 if(!title){mgAddPoemMsg={ok:false,text:'请填写诗题后再提交'};syncMgAddPoemMsg();return}
 if(title.length>40){mgAddPoemMsg={ok:false,text:'诗题请控制在 40 字以内'};syncMgAddPoemMsg();return}
 if(linesArr.length<2||linesArr.length>40){mgAddPoemMsg={ok:false,text:'诗句正文需逐行填写 2–40 句（当前非空行 '+linesArr.length+' 句）'};syncMgAddPoemMsg();return}
 if(linesArr.some(l=>l.length>80)){mgAddPoemMsg={ok:false,text:'诗句单行请控制在 80 字以内'};syncMgAddPoemMsg();return}
 mgAddPoemBusy=true;mgAddPoemMsg=null;syncMgAddPoemMsg();
 try{
  const r=await hubApiFresh('hub/daily/poems/add',{title,author,kind,dynasty:kind==='classic'?dynasty:'',lines:linesArr});
  mgAddPoemDraft.title='';mgAddPoemDraft.lines='';
  if($('mgAddTitle'))$('mgAddTitle').value='';
  if($('mgAddLines'))$('mgAddLines').value='';
  if(Array.isArray(r.poems))mgPoemsCache=r.poems;
  else{
   if(!Array.isArray(mgPoemsCache))mgPoemsCache=[];
   mgPoemsCache=mgPoemsCache.filter(x=>x.id!==r.poem.id).concat([r.poem]);
  }
  mgPoemFilter='all';mgPoemQ='';
  if($('mgPoemQ'))$('mgPoemQ').value='';
  document.querySelectorAll('#mgPoemFilters button').forEach(b=>b.classList.toggle('on',b.dataset.filter==='all'));
  mgDailyPoemDraft=r.poem.id;
  mgAddPoemMsg={ok:true,text:(r.message||'小诗已通过查重并收入诗库')+'，已设为当前草稿小诗'};
  await loadMgPoems(true);
  mgSyncDraftUi();mgRenderPoemList();
 }catch(err){
  mgAddPoemMsg={ok:false,text:err.message||'录入失败，请检查内容后重试'};
 }finally{
  mgAddPoemBusy=false;syncMgAddPoemMsg();
 }
}

const CI_LIB_FILTERS=[['all','全部'],['classic','经典古诗'],['modern','现代诗'],['adopted','诗友共创'],['manager','管理者增补']];
function ciLibFilteredList(){
 if(!ciLibPoems)return [];
 const q=String(ciLibQ||'').trim().toLowerCase();
 return ciLibPoems.filter(p=>{
  if(ciLibFilter==='adopted'&&p.source!=='adopted')return false;
  if(ciLibFilter==='manager'&&p.source!=='manager')return false;
  if(ciLibFilter==='classic'&&p.kind!=='classic')return false;
  if(ciLibFilter==='modern'&&p.kind!=='modern')return false;
  if(!q)return true;
  return String(p.title||'').toLowerCase().includes(q)||String(p.author||'').toLowerCase().includes(q)||String(p.dynasty||'').toLowerCase().includes(q)||(p.lines||[]).join('').toLowerCase().includes(q);
 });
}
function ciLibListHtml(){
 if(!ciLibPoems){
  return ciLibLoading?'<p class="ci-lib-empty">正在载入全站诗库，请稍候…</p>':'<div class="ci-lib-empty"><p>诗库暂未载入成功</p><button type="button" class="outline" data-ci-lib-retry="1">重新载入诗库</button></div>';
 }
 const list=ciLibFilteredList();
 if(!list.length)return '<p class="ci-lib-empty">未找到符合条件的小诗，可更换关键词或切换分类。</p>';
 const shown=list.slice(0,120);
 return shown.map(p=>{
  const srcBadge=p.source==='adopted'?'<em class="ci-poem-src-adopted">诗友共创</em>':p.source==='manager'?'<em class="ci-poem-src-manager">管理者增补</em>':'';
  const meta=[p.dynasty,p.author].filter(Boolean).join(' · ');
  return `<details class="ci-lib-item${p.source==='adopted'?' is-adopted':''}"><summary><span class="ci-lib-item-head"><b>《${esc(p.title)}》</b><small>${esc(meta||'佚名')} · ${p.kind==='classic'?'古诗':'现代诗'}</small></span>${srcBadge}</summary><div class="ci-lib-lines">${(p.lines||[]).map(l=>`<p>${esc(l)}</p>`).join('')}</div></details>`;
 }).join('')+(list.length>shown.length?'<p class="ci-lib-more">共匹配 '+list.length+' 首，仅展示前 '+shown.length+' 首；输入关键词可精准定位。</p>':'');
}
function ciLibraryHtml(){
 const totalTxt=ciLibPoems?'全站共 '+ciLibPoems.length+' 首小诗 · 管理者增补与诗友共创作品已同步收录':'管理者增补与诗友投稿采用的小诗都会收录于此，供所有用户共读';
 return `<div class="ci-lib-box">
  <div class="ci-lib-bar"><div><b>全站共享诗库</b><small id="ciLibTotalHint">${totalTxt}</small></div></div>
  <input type="search" id="ciLibQ" class="ci-lib-q" placeholder="搜索诗题、作者或诗句…" value="${esc(ciLibQ)}" autocomplete="off">
  <div class="ci-lib-filters">${CI_LIB_FILTERS.map(([f,l])=>`<button type="button" class="${ciLibFilter===f?'on':''}" data-ci-lib-filter="${f}">${l}</button>`).join('')}</div>
  <div id="ciLibList" class="ci-lib-list">${ciLibListHtml()}</div>
 </div>`;
}
function refreshCiLibDom(){
 if(ciMode!=='lib')return;
 const box=$('ciLibList');if(box)box.innerHTML=ciLibListHtml();
 const hint=$('ciLibTotalHint');
 if(hint)hint.textContent=ciLibPoems?'全站共 '+ciLibPoems.length+' 首小诗 · 当前筛选出 '+ciLibFilteredList().length+' 首':'管理者增补与诗友投稿采用的小诗都会收录于此，供所有用户共读';
 document.querySelectorAll('[data-ci-lib-filter]').forEach(b=>b.classList.toggle('on',b.dataset.ciLibFilter===ciLibFilter));
}
async function loadCiLibPoems(force=false){
 if(ciLibLoading)return;
 if(ciLibPoems&&!force&&Date.now()-ciLibFetchedAt<60000){refreshCiLibDom();return}
 ciLibLoading=true;
 if(!ciLibPoems)refreshCiLibDom();
 try{const r=await hubApiFresh('hub/daily/poems');ciLibPoems=Array.isArray(r.poems)?r.poems:[];ciLibFetchedAt=Date.now()}catch{ciLibPoems=ciLibPoems||null}
 ciLibLoading=false;refreshCiLibDom();
}
if(!window.__fpCiLibBound){
 window.__fpCiLibBound=true;
 document.addEventListener('input',e=>{
  if(e.target.id!=='ciLibQ')return;
  ciLibQ=e.target.value||'';
  const box=$('ciLibList');if(box)box.innerHTML=ciLibListHtml();
 });
 document.addEventListener('click',e=>{
  const b=e.target.closest('[data-ci-lib-filter]');
  if(b){e.preventDefault();ciLibFilter=b.dataset.ciLibFilter||'all';document.querySelectorAll('[data-ci-lib-filter]').forEach(x=>x.classList.toggle('on',x.dataset.ciLibFilter===ciLibFilter));const box=$('ciLibList');if(box)box.innerHTML=ciLibListHtml();refreshCiLibDom();return}
  const r=e.target.closest('[data-ci-lib-retry]');
  if(r){e.preventDefault();loadCiLibPoems(true)}
 });
}

function mgDailyInnerHtml(){
 if(!mgDailyData){
  if(mgDailyErr)return `<section class="mg-db-rule"><div class="mg-db-rule-head"><h3>每日安排暂未载入</h3><button type="button" class="mg-blue-btn" data-mgd="reload">重新载入</button></div><p>${esc(mgDailyErr)}</p></section>`;
  return `<section class="mg-db-rule"><h3>正在载入每日天幕与小诗安排…</h3><p>请稍候，系统正在读取当前天幕、明日预告与预定记录。</p></section>`;
 }
 const dt=mgDailyData,fd=dt.admin?.forDate||{},plan=fd.plan||{bgId:'',poemId:''};
 const tmr=dt.tomorrowDate,maxD=mgDayShift(dt.date,90),selDate=mgDailyDate||tmr;
 const autoBg=fd.autoBg||fd.bg||dt.bg,autoBgId=autoBg?autoBg.id:'';
 const cat=dailyBgCatalogList();
 const selBg=cat.find(x=>x.id===mgDailyBgDraft)||null;
 const bgs=cat.filter(x=>mgDailyBgFilter==='all'||x.group===mgDailyBgFilter);
 return `<section class="mg-db-rule">
  <div class="mg-db-rule-head">
   <div><h3>每日天幕与每日小诗 · 预定管理</h3></div>
   <div class="mg-db-date-row">
    <button type="button" class="mg-soft-btn" data-mgd="dateQuick" data-offset="1">明日</button>
    <button type="button" class="mg-soft-btn" data-mgd="dateQuick" data-offset="2">后日</button>
    <input type="date" id="mgDailyDate" value="${esc(selDate)}" min="${esc(tmr)}" max="${esc(maxD)}" aria-label="预定生效日期">
   </div>
  </div>
  <div class="mg-db-rule-grid"><div class="mg-db-rule-note"><b>天幕全站同步规则</b><span>天幕面向全站统一展示：您为某天指定的天幕保存生效后，当天所有使用「每日天幕」的用户舞台都会展示同一款天幕；未指定的日期仍按节日、节气与季节气象自动轮换。</span></div><div class="mg-db-rule-note"><b>小诗个人随机与全员指定</b><span>未指定时，每位用户每天随机分到的小诗<strong>可能各不相同</strong>（按个人诗囊去重分配）；您指定某天小诗后，该天<strong>所有用户签到领到的都是同一首小诗</strong>。若当天已指定小诗，已签到但未通过当日默写的用户会自动同步为指定篇目，已完成默写的用户保留原小诗与已得奖励。日期预定仅对明日或更晚日期开放。</span></div></div>
  <div class="mg-db-today-note">今日（${esc(dt.date)}）已生效天幕：${esc(dt.bg?.name||'—')}（${dt.bg?.source==='manager'?'管理者预定':'系统自动'}）· 今日小诗：${dt.poemManaged?'管理者指定 · 全员一致':'个人随机分配'}（明日及以后可预定）</div>
 </section>
 <div class="mg-db-main">
  <section class="mg-db-panel">
   <div class="mg-db-panel-h"><h4>一、选择每日天幕</h4><div class="mg-db-filters" id="mgBgFilterBar">${[['all','全部'],['weather','气象'],['festival','节日']].map(([k,l])=>`<button type="button" class="${mgDailyBgFilter===k?'on':''}" data-mgd="bgFilter" data-filter="${k}">${l}</button>`).join('')}</div></div>
   <div class="mg-db-panel-b">
    <div class="mg-db-sel-bar"><span>当前草稿天幕：<b id="mgDbSelName">${selBg?esc(selBg.name):`系统默认（${autoBg?esc(autoBg.name):'自动轮换'}）`}</b></span><button type="button" class="mg-soft-btn" data-mgd="bgClear">恢复系统默认背景</button></div>
    <div class="mg-db-bg-grid" id="mgDbBgGridBox">${bgs.map(it=>`<button type="button" class="mg-db-bg-card ${mgDailyBgDraft===it.id?'on':''}" data-mgd="bgPick" data-id="${esc(it.id)}"><canvas data-scene-thumb="${esc(it.id)}" width="252" height="144"></canvas><div class="mg-db-bg-meta"><b>${esc(it.name)}</b><small>${it.group==='weather'?'气象':'节日'} · ${esc(it.tag)}</small>${it.id===autoBgId?'<span class="mg-db-rec-tag">系统默认推荐</span>':''}</div></button>`).join('')}</div>
    <div class="mg-db-weather">
     <div class="mg-db-weather-row"><b style="font-size:12.5px;color:#1f2b5c">实时气象参考</b><select id="mgWeatherCitySel" aria-label="选择参考城市">${MG_WEATHER_CITIES.map(c=>`<option value="${esc(c)}" ${mgWeatherCity===c?'selected':''}>${esc(c)}</option>`).join('')}</select><button type="button" class="mg-soft-btn" data-mgd="weather" ${mgWeatherLoading?'disabled':''}>${mgWeatherLoading?'查询中…':'按实时气象推荐天幕'}</button></div>
     <div class="mg-db-weather-box" id="mgWeatherBox">${mgWeatherBoxHtml()}</div>
    </div>
   </div>
  </section>
  <section class="mg-db-panel">
   <div class="mg-db-panel-h"><h4>二、选择每日小诗（指定后全员一致）</h4><button type="button" class="mg-soft-btn" data-mgd="poemClear">恢复系统默认小诗</button></div>
   <div class="mg-db-panel-b">
    <div class="mg-poem-toolbar">
     <div class="mg-db-sel-bar" style="margin-bottom:0"><span>当前草稿小诗：<b id="mgPoemSelName">${mgDraftPoemLabel()}</b></span></div>
     <input type="text" id="mgPoemQ" placeholder="搜索诗题、作者或诗句…" value="${esc(mgPoemQ)}" autocomplete="off">
     <div class="mg-db-filters" id="mgPoemFilters">${[['all','全部'],['classic','经典古诗'],['modern','现代诗'],['adopted','诗友共创'],['manager','管理者增补']].map(([k,l])=>`<button type="button" class="${mgPoemFilter===k?'on':''}" data-mgd="poemFilter" data-filter="${k}">${l}</button>`).join('')}</div>
    </div>
    <div class="mg-poem-scroll" id="mgPoemListBox">${mgPoemListHtml()}</div>
    <div class="mg-poem-preview" id="mgPoemPreviewBox">${mgPoemPreviewHtml()}</div>
   </div>
  </section>
 </div>
 ${mgAddPoemCardHtml()}
 <div class="mg-db-save-bar">
  <div class="info" id="mgDailySaveHint">${mgDailySaveHintHtml()}</div>
  <div class="btns"><button type="button" class="mg-soft-btn" data-mgd="resetDraft">还原已保存</button><button type="button" class="mg-blue-btn" data-mgd="save" ${mgDailySaving?'disabled':''}>${mgDailySaving?'正在保存…':'保存预定'}</button></div>
 </div>
 <section class="mg-db-plans">
  <h4>即将生效的预定安排（仅明日及以后）</h4>
  <div class="mg-db-plan-list">${(dt.admin?.plans||[]).length?(dt.admin.plans.map(p=>`<div class="mg-db-plan-row ${p.date===selDate?'on':''}"><span><b>${esc(p.date)}</b> · 天幕：${p.bgId?`管理者指定「${esc(p.bgName)}」`:`系统默认（${esc(p.bgName)}）`} · 小诗：${p.poemId?`管理者指定《${esc(p.poemTitle)}》`:'系统默认小诗'}</span><button type="button" class="mg-soft-btn" data-mgd="editDate" data-date="${esc(p.date)}">编辑</button></div>`).join('')):'<p style="margin:0;font-size:12.5px;color:#5b6b8c">近期尚无管理者预定记录，系统每日均按默认规则自动更新。</p>'}</div>
 </section>`;
}
function mgWeatherBoxHtml(){
 if(mgWeatherLoading)return '正在查询所选城市的实时气象，请稍候…';
 if(!mgWeatherInfo)return '可查询各城市实时气象作为明日天幕的参考。点击「按实时气象推荐天幕」后仅填入草稿，须再点击「保存预定」才会正式生效。';
 if(mgWeatherInfo.error)return `实时气象暂未获取成功：${esc(mgWeatherInfo.error)}（不影响系统默认轮换与手动选择天幕）`;
 const w=mgWeatherInfo;
 return `参考城市 <b>${esc(w.city)}</b>：当前天气 <b>${esc(w.weatherLabel)}</b> · 气温 <b>${w.temp}°C</b> · 观测时间 ${esc(String(w.observedAt||'').replace('T',' '))}。已为您推荐天幕 <b>「${esc(w.bg?.name||'')}」</b> 并填入上方草稿，确认后请点击「保存预定」生效。`;
}
function mgDraftPoemLabel(){
 if(!mgDailyPoemDraft)return '系统默认（按每位用户诗囊自动分配）';
 const p=(mgPoemsCache||[]).find(x=>x.id===mgDailyPoemDraft)||(mgDailyData?.admin?.forDate?.poem?.id===mgDailyPoemDraft?mgDailyData.admin.forDate.poem:null);
 return p?`《${esc(p.title)}》 · ${esc([p.dynasty,p.author].filter(Boolean).join(' '))}`:'已指定小诗';
}
function mgPoemListHtml(){
 if(!mgPoemsCache)return `<p style="font-size:12.5px;color:#5b6b8c;margin:6px 0">${mgPoemsLoading?'正在载入共享诗库…':'诗库尚未载入'}</p>`;
 const q=mgPoemQ.trim().toLowerCase();
 const list=mgPoemsCache.filter(p=>{
  if(mgPoemFilter==='adopted'&&p.source!=='adopted')return false;
  if(mgPoemFilter==='manager'&&p.source!=='manager')return false;
  if(mgPoemFilter!=='all'&&mgPoemFilter!=='adopted'&&mgPoemFilter!=='manager'&&p.kind!==mgPoemFilter)return false;
  if(!q)return true;
  return p.title.toLowerCase().includes(q)||String(p.author||'').toLowerCase().includes(q)||(p.lines||[]).join('').toLowerCase().includes(q);
 });
 const sorted=list.slice().sort((a,b)=>{
  if(a.id===mgDailyPoemDraft&&b.id!==mgDailyPoemDraft)return -1;
  if(b.id===mgDailyPoemDraft&&a.id!==mgDailyPoemDraft)return 1;
  return 0;
 });
 if(!sorted.length)return '<p style="font-size:12.5px;color:#5b6b8c;margin:6px 0">未找到符合条件的诗篇，请更换关键词。</p>';
 const shown=sorted.slice(0,60);
 return shown.map(p=>{
  const srcBadge=p.source==='adopted'?'<em class="mg-poem-src src-adopted">诗友共创</em>':p.source==='manager'?'<em class="mg-poem-src src-manager">管理者增补</em>':'';
  return `<button type="button" class="mg-poem-row ${mgDailyPoemDraft===p.id?'on':''}" data-mgd="poemPick" data-id="${esc(p.id)}"><div class="mg-poem-row-top"><b>《${esc(p.title)}》</b>${srcBadge}</div><small>${esc([p.dynasty,p.author].filter(Boolean).join(' · '))} · ${p.kind==='classic'?'古诗':'现代诗'}</small><p>${esc((p.lines||[])[0]||'')}</p></button>`;
 }).join('')+(sorted.length>shown.length?`<p style="font-size:11px;color:#5b6b8c;margin:4px 2px">仅显示前 ${shown.length} 首（共匹配 ${sorted.length} 首），输入关键词或作者可快速定位。</p>`:'');
}
function mgPoemPreviewHtml(){
 if(!mgDailyPoemDraft){
  const ap=mgDailyData?.admin?.forDate?.autoPoem;
  return `<small><b>当前设置：系统默认分配。</b>每位用户签到时将按各自诗囊与历史记录独立抽取不重复的小诗，并非固定同一首。</small>${ap?`<p style="margin-top:6px">管理者本人账号在该日的系统默认参考：<b>《${esc(ap.title)}》</b>（${esc([ap.dynasty,ap.author].filter(Boolean).join(' · '))}）</p>`:''}`;
 }
 const p=(mgPoemsCache||[]).find(x=>x.id===mgDailyPoemDraft)||(mgDailyData?.admin?.forDate?.poem?.id===mgDailyPoemDraft?mgDailyData.admin.forDate.poem:null);
 if(!p)return `<small>已指定小诗编号 ${esc(mgDailyPoemDraft)}；诗库载入后显示全文。</small>`;
 return `<h5>《${esc(p.title)}》</h5><small style="display:block;margin-bottom:5px;color:#4a5b7c">${esc([p.dynasty,p.author].filter(Boolean).join(' · '))} · ${p.kind==='classic'?'经典古诗':'现代诗'}</small>${(p.lines||[]).map(l=>`<p>${esc(l)}</p>`).join('')}<small style="display:block;margin-top:5px">该日所有用户签到后均可获得此首小诗（签到后、完成默写前自动同步）。</small>`;
}
function mgDailySaveHintHtml(){
 const fd=mgDailyData?.admin?.forDate,plan=fd?.plan||{bgId:'',poemId:''};
 const dirty=(mgDailyBgDraft||'')!==(plan.bgId||'')||(mgDailyPoemDraft||'')!==(plan.poemId||'');
 const dTxt=mgDailyDate||mgDailyData?.tomorrowDate||'';
 return `预定生效日期：<b>${esc(dTxt)}</b> · ${dirty?'当前有未保存的修改，点击「保存预定」后生效':'与已保存安排一致'} · 当日安排不可修改`;
}
function renderMgDailyDynamic(){
 const box=$('mgDailyBody');
 if(!box){if(page==='manage'&&mgTab==='daily')render();return}
 box.innerHTML=mgDailyInnerHtml();
 drawStaticThumbs(box);
}
function drawStaticThumbs(scope){
 if(!window.FocusPet3D||!FocusPet3D.sceneThumb)return;
 (scope||document).querySelectorAll('canvas[data-scene-thumb]').forEach(c=>{
  if(c.dataset.sceneLive==='1')return;
  const id=c.dataset.sceneThumb||'default';
  try{FocusPet3D.sceneThumb(c,id,4.2,false);c.dataset.sceneDrawn=id}catch{}
 });
}
function mgRenderPoemList(){const el=$('mgPoemListBox');if(el)el.innerHTML=mgPoemListHtml()}
function mgRenderPoemPreview(){const el=$('mgPoemPreviewBox');if(el)el.innerHTML=mgPoemPreviewHtml()}
function mgSyncDraftUi(){
 const cat=dailyBgCatalogList(),selBg=cat.find(x=>x.id===mgDailyBgDraft);
 if($('mgDbSelName'))$('mgDbSelName').textContent=selBg?selBg.name:`系统默认（${mgDailyData?.admin?.forDate?.autoBg?.name||'自动轮换'}）`;
 document.querySelectorAll('#mgDbBgGridBox .mg-db-bg-card').forEach(c=>c.classList.toggle('on',!!mgDailyBgDraft&&c.dataset.id===mgDailyBgDraft));
 if($('mgPoemSelName'))$('mgPoemSelName').innerHTML=mgDraftPoemLabel();
 document.querySelectorAll('#mgPoemListBox .mg-poem-row').forEach(r=>r.classList.toggle('on',!!mgDailyPoemDraft&&r.dataset.id===mgDailyPoemDraft));
 mgRenderPoemPreview();
 if($('mgDailySaveHint'))$('mgDailySaveHint').innerHTML=mgDailySaveHintHtml();
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-mgd]');
 if(!b||!isAdmin())return;
 const k=b.dataset.mgd;
 if(k==='reload'){loadMgDaily(true);return}
 if(k==='addPoem'){submitMgAddPoem();return}
 if(k==='dateQuick'){
  if(!mgDailyData)return;
  mgDailyDate=mgDayShift(mgDailyData.date,Number(b.dataset.offset)||1);mgWeatherInfo=null;loadMgDaily(true);return;
 }
 if(k==='editDate'){
  if(!mgDailyData||!b.dataset.date)return;
  if(b.dataset.date<mgDailyData.tomorrowDate){toast('仅可查阅与修改明日或更晚日期的预定');return}
  mgDailyDate=b.dataset.date;mgWeatherInfo=null;loadMgDaily(true);return;
 }
 if(k==='bgFilter'){
  mgDailyBgFilter=b.dataset.filter||'all';
  document.querySelectorAll('#mgBgFilterBar button').forEach(x=>x.classList.toggle('on',x.dataset.filter===mgDailyBgFilter));
  const box=$('mgDbBgGridBox');
  if(box){const cat=dailyBgCatalogList(),autoBgId=mgDailyData?.admin?.forDate?.autoBg?.id||'',bgs=cat.filter(x=>mgDailyBgFilter==='all'||x.group===mgDailyBgFilter);
   box.innerHTML=bgs.map(it=>`<button type="button" class="mg-db-bg-card ${mgDailyBgDraft===it.id?'on':''}" data-mgd="bgPick" data-id="${esc(it.id)}"><canvas data-scene-thumb="${esc(it.id)}" width="252" height="144"></canvas><div class="mg-db-bg-meta"><b>${esc(it.name)}</b><small>${it.group==='weather'?'气象':'节日'} · ${esc(it.tag)}</small>${it.id===autoBgId?'<span class="mg-db-rec-tag">系统默认推荐</span>':''}</div></button>`).join('');
   drawStaticThumbs(box);
  }
  return;
 }
 if(k==='bgPick'){mgDailyBgDraft=b.dataset.id||'';mgSyncDraftUi();return}
 if(k==='bgClear'){mgDailyBgDraft='';mgSyncDraftUi();return}
 if(k==='poemFilter'){
  mgPoemFilter=b.dataset.filter||'all';
  document.querySelectorAll('#mgPoemFilters button').forEach(x=>x.classList.toggle('on',x.dataset.filter===mgPoemFilter));
  mgRenderPoemList();return;
 }
 if(k==='poemPick'){mgDailyPoemDraft=b.dataset.id||'';mgSyncDraftUi();return}
 if(k==='poemClear'){mgDailyPoemDraft='';mgSyncDraftUi();return}
 if(k==='resetDraft'){
  const plan=mgDailyData?.admin?.forDate?.plan||{bgId:'',poemId:''};
  mgDailyBgDraft=plan.bgId||'';mgDailyPoemDraft=plan.poemId||'';
  mgSyncDraftUi();toast('已还原为当前已保存的预定内容');return;
 }
 if(k==='weather'){
  if(mgWeatherLoading)return;
  mgWeatherLoading=true;mgWeatherInfo=null;
  if($('mgWeatherBox'))$('mgWeatherBox').textContent='正在查询所选城市的实时气象，请稍候…';
  hubApi('hub/daily/weather?city='+encodeURIComponent(mgWeatherCity)).then(r=>{
   mgWeatherInfo=r;mgDailyBgDraft=r.suggestedBgId||mgDailyBgDraft;mgSyncDraftUi();
  }).catch(err=>{
   mgWeatherInfo={error:err.message||'网络请求未连通'};
  }).finally(()=>{
   mgWeatherLoading=false;
   if($('mgWeatherBox'))$('mgWeatherBox').innerHTML=mgWeatherBoxHtml();
   document.querySelectorAll('[data-mgd="weather"]').forEach(x=>{x.disabled=false;x.textContent='按实时气象推荐天幕'});
  });
  return;
 }
 if(k==='save'){
  if(mgDailySaving||!mgDailyData)return;
  const date=mgDailyDate||mgDailyData.tomorrowDate;
  if(date<mgDailyData.tomorrowDate){toast('按规则须提前一天预定：仅可保存明日或更晚日期的安排');return}
  mgDailySaving=true;renderMgDailyDynamic();
  hubApi('hub/daily/plan',{date,bgId:mgDailyBgDraft||'',poemId:mgDailyPoemDraft||''}).then(r=>{
   toast(r.message||'预定安排已保存');
   mgDailySaving=false;
   loadDailyHub(true);
   loadMgDaily(true);
  }).catch(err=>{
   mgDailySaving=false;renderMgDailyDynamic();toast(err.message||'保存未能完成，请稍后再试');
  });
  return;
 }
});
document.addEventListener('input',e=>{
 if(e.target.id==='mgPoemQ'){mgPoemQ=e.target.value||'';mgRenderPoemList()}
 else if(e.target.id==='mgAddTitle')mgAddPoemDraft.title=e.target.value;
 else if(e.target.id==='mgAddAuthor')mgAddPoemDraft.author=e.target.value;
 else if(e.target.id==='mgAddDynasty')mgAddPoemDraft.dynasty=e.target.value;
 else if(e.target.id==='mgAddLines')mgAddPoemDraft.lines=e.target.value;
});
document.addEventListener('change',e=>{
 if(e.target.id==='mgWeatherCitySel'){mgWeatherCity=e.target.value||'北京';return}
 if(e.target.id==='mgAddKind'){mgAddPoemDraft.kind=e.target.value==='classic'?'classic':'modern';if($('mgAddDynasty'))$('mgAddDynasty').disabled=mgAddPoemDraft.kind!=='classic';return}
 if(e.target.id==='mgDailyDate'){
  if(!mgDailyData)return;
  const v=e.target.value,tmr=mgDailyData.tomorrowDate,maxD=mgDayShift(mgDailyData.date,90);
  if(!v||v<tmr||v>maxD){toast(`请选择明日（${tmr}）起 90 天以内的日期`);e.target.value=mgDailyDate||tmr;return}
  mgDailyDate=v;mgWeatherInfo=null;loadMgDaily(true);
 }
});

// 初始静态缩略图与非焦点页的即时绘制保障
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-mgd], [data-daily]');
 if(!b)return;
 requestAnimationFrame(()=>drawStaticThumbs(document));
});

/* ---------- Task 45/46 UI 模块：社交标签、农场学习生长时钟、系统提醒、周总结 ---------- */
const T46_NOTICE_KIND={update:{label:'功能更新',cls:'update'},adopt:{label:'采纳通知',cls:'adopt'},reward:{label:'奖励到账',cls:'reward'},weekly:{label:'每周总结',cls:'weekly'}};
let t46FarmClockRef=null,t46FarmClockAt=0;
let t46NoticePollUser=null,t46NoticePollTimer=0,t46NoticeFirstTimer=0,t46NoticeInFlight=false,t46NoticeBaseDone=false,t46NoticeMaxCreatedSeen=0;
const t46NoticePopped=new Set();
let t46NoticeToastTimer=0,t46PublishBusy=false,t46NoticeActionBusy=false;

function socialTagsHtml(r,cls){
 const z=String((r&&r.zodiac)||'').trim(),m=String((r&&r.mbti)||'').trim();
 if(!z&&!m)return '';
 return `<div class="t46-tag-row ${esc(cls||'')}">${z?`<span class="t46-chip t46-chip-z" title="星座：${esc(z)}">${esc(z)}</span>`:''}${m?`<span class="t46-chip t46-chip-m" title="MBTI：${esc(m)}">${esc(m)}</span>`:''}</div>`;
}

function farmClientClockTick(nowMs){
 if(!d||!Array.isArray(d.garden))return;
 if(d!==t46FarmClockRef||!t46FarmClockAt){t46FarmClockRef=d;t46FarmClockAt=nowMs;return}
 const dt=nowMs-t46FarmClockAt,last=t46FarmClockAt;
 t46FarmClockAt=nowMs;
 if(dt<=0||(d.active&&d.active.started))return;
 for(const g of d.garden){
  if(g&&Number(g.readyAt)>last){g.plantedAt=Number(g.plantedAt||0)+dt;g.readyAt=Number(g.readyAt)+dt}
 }
}

function syncFarmGrowPill(){
 const topBtn=$('noticeTopBtn');
 if(topBtn){const hide=!user||!d||!!($('app')&&$('app').hidden);if(topBtn.hidden!==hide)topBtn.hidden=hide}
 if(!d)return;
 const nowMs=Date.now()+serverOffset,growing=!!(d.active&&d.active.started);
 const pill=$('farmGrowPill');
 if(pill){
  const txt=growing?'专注进行中 · 作物正在生长':'未在专注学习 · 作物生长已暂停（进度保留）';
  pill.classList.toggle('on',growing);
  if(pill.textContent!==txt)pill.textContent=txt;
 }
 if(page==='farm'&&Array.isArray(d.garden)){
  const readyN=d.garden.filter(g=>g&&g.readyAt<=nowMs).length,emptyN=d.garden.filter(g=>!g).length;
  const hb=$('farmHarvestAllBtn');if(hb){const t=`一键收获（成熟 ${readyN}）`;if(hb.textContent!==t)hb.textContent=t}
  const pb=$('farmPlantAllBtn');if(pb){const t=`一键播种（空地 ${emptyN}）`;if(pb.textContent!==t)pb.textContent=t}
 }
 const pop=$('farmCropPop');
 if(pop&&page==='farm'&&Array.isArray(d.garden)){
  const idx=Number(pop.dataset.plot),g=d.garden[idx];
  if(g){
   const isReady=g.readyAt<=nowMs,prevReady=pop.dataset.ready==='1';
   if(isReady!==prevReady){
    pop.dataset.ready=isReady?'1':'0';
    pop.innerHTML=cropPopBodyHtml(idx);
   }else{
    const pct=Math.max(0,Math.min(100,Math.round((nowMs-g.plantedAt)/Math.max(1,g.readyAt-g.plantedAt)*100)));
    const bar=$('cropPopBarFill');if(bar)bar.style.width=pct+'%';
    const pt=$('cropPopPctTxt');if(pt){const t=pct+'%';if(pt.textContent!==t)pt.textContent=t}
    const st=$('cropPopGrowState');if(st){const t=growing?'专注中 · 正在生长':'未在学习 · 生长已暂停';if(st.textContent!==t)st.textContent=t;st.className=growing?'t46-grow-on':'t46-grow-paused'}
    const rm=$('cropPopRemMin');if(rm){const remMin=Math.max(1,Math.ceil((g.readyAt-nowMs)/60000)),t='约 '+remMin+' 分钟';if(rm.textContent!==t)rm.textContent=t}
    const stg=$('cropPopStageTxt');if(stg){const pct2=Math.max(0,Math.min(1,(nowMs-g.plantedAt)/Math.max(1,g.readyAt-g.plantedAt))),t='第 '+(idx+1)+' 块地 · '+(growing?(pct2<.2?'刚播种':pct2<.5?'发芽了':'专注生长中'):'生长已暂停');if(stg.textContent!==t)stg.textContent=t}
   }
  }
 }
}

function t46FmtHm(sec){
 const s=Math.max(0,Math.floor(Number(sec)||0));
 if(s<60)return '不足 1 分钟';
 const m=Math.floor(s/60),h=Math.floor(m/60);
 return h?(h+' 小时 '+(m%60)+' 分钟'):(m+' 分钟');
}
function t46FmtTs(ts){
 const dt=new Date(Number(ts)||0);if(isNaN(dt.getTime()))return '';
 const p=n=>String(n).padStart(2,'0');
 return dt.getFullYear()+'-'+p(dt.getMonth()+1)+'-'+p(dt.getDate())+' '+p(dt.getHours())+':'+p(dt.getMinutes());
}

function ensureT46Ui(){
 if(!$('t46Style')){
  const st=document.createElement('style');st.id='t46Style';
  st.textContent=`
.t46-tag-row{display:flex;flex-wrap:wrap;gap:4px;margin-top:5px;align-items:center}
.t46-tag-row.t46-left{justify-content:flex-start}
.t46-tag-row.t46-pod-tags{justify-content:center;margin:4px 0 2px}
.t46-chip{display:inline-flex;align-items:center;line-height:1.4;font-size:11px;font-weight:700;padding:1px 7px;border-radius:6px;border:1.5px solid #232848;white-space:nowrap}
.t46-chip-z{background:#e3f1fd;color:#1f4f9e;border-color:#9cc8f0}
.t46-chip-m{background:#3f7fd9;color:#ffffff;border-color:#232848}
html[data-ui-theme] .t46-chip-z{background:var(--ut-ice)!important;color:var(--ut-ink)!important;border-color:var(--ut-line)!important}
html[data-ui-theme] .t46-chip-m{background:var(--ut-accent)!important;color:var(--ut-on-accent)!important;border-color:var(--ut-frame)!important}

.t46-notice-btn{position:relative;width:38px;height:38px;padding:0;display:inline-flex;align-items:center;justify-content:center;background:#ffffff;color:#1f4f9e;border:2px solid #232848;border-radius:10px;box-shadow:2px 2px 0 #232848;cursor:pointer;flex:none}
.t46-notice-btn:hover{background:#eef6ff}
.t46-notice-btn:active{transform:translate(1px,1px);box-shadow:1px 1px 0 #232848}
.t46-notice-btn[hidden],.t46-notice-badge[hidden]{display:none!important}
.t46-notice-badge{position:absolute;top:-7px;right:-7px;min-width:18px;height:18px;padding:0 4px;border-radius:9px;background:#3f7fd9;color:#ffffff;border:2px solid #ffffff;font-size:10.5px;font-weight:800;line-height:14px;text-align:center;box-sizing:content-box;pointer-events:none}
html[data-ui-theme] .t46-notice-btn{border-color:var(--ut-frame)!important;box-shadow:2px 2px 0 var(--ut-frame)!important;color:var(--ut-ink)!important}
html[data-ui-theme] .t46-notice-btn:hover{background:var(--ut-ice)!important}
html[data-ui-theme] .t46-notice-badge{background:var(--ut-accent)!important;color:var(--ut-on-accent)!important}

.t46-farm-toolbar{margin:12px 0 14px;padding:12px 14px!important;background:#ffffff!important;background-image:none!important;border:2.5px solid #232848!important;border-radius:14px!important;box-shadow:4px 4px 0 #dbe9fb!important;display:flex;flex-direction:column;gap:10px}
html[data-ui-theme] .t46-farm-toolbar{border-color:var(--ut-frame)!important;box-shadow:4px 4px 0 var(--ut-line)!important;background:#ffffff!important}
.t46-farm-toolbar-top{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px}
.t46-farm-grow-pill{display:inline-flex;align-items:center;gap:7px;padding:5px 11px;border-radius:999px;background:#eef6ff;color:#1f4f9e;border:1.5px solid #b9d8f5;font-size:12px;font-weight:700}
.t46-farm-grow-pill::before{content:'';width:8px;height:8px;border-radius:2px;background:#7a88a8}
.t46-farm-grow-pill.on{background:#3f7fd9;color:#ffffff;border-color:#232848}
.t46-farm-grow-pill.on::before{background:#ffffff}
html[data-ui-theme] .t46-farm-grow-pill{background:var(--ut-ice)!important;color:var(--ut-ink)!important;border-color:var(--ut-line)!important}
html[data-ui-theme] .t46-farm-grow-pill.on{background:var(--ut-accent)!important;color:var(--ut-on-accent)!important;border-color:var(--ut-frame)!important}
.t46-farm-batch-btns{display:flex;flex-wrap:wrap;gap:8px}
.t46-batch-btn{font-size:13px!important;padding:7px 13px!important;border-radius:10px!important}
.t46-seed-stock{color:#5b6b8c;font-size:12px}
html[data-ui-theme] .t46-seed-stock{color:var(--ut-ink)!important;opacity:.85}

.t46-barn-head-btns{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.t46-sell-all-btn{font-size:12.5px!important;padding:6px 12px!important;border-radius:9px!important}
.barn-tip small{display:block;margin-top:4px;color:#5b6b8c;font-size:11.5px}
.t46-clear-row{margin-top:8px;padding-top:8px;border-top:1.5px dashed #cfe4fb;display:flex;flex-direction:column;gap:4px}
.t46-clear-btn{width:100%;padding:5px 8px;border-radius:8px;border:1.5px solid #b9d8f5;background:#eef6ff;color:#1f4f9e;font-size:11.5px;font-weight:700;cursor:pointer;box-shadow:none}
.t46-clear-btn:hover{background:#dbe9fb}
.t46-clear-row small{font-size:10.5px;color:#5b6b8c;line-height:1.4}
.t46-grow-on{color:#1f4f9e!important}
.t46-grow-paused{color:#5b6b8c!important}
html[data-ui-theme] .t46-clear-btn{background:var(--ut-ice)!important;color:var(--ut-ink)!important;border-color:var(--ut-line)!important}
html[data-ui-theme] .t46-clear-row{border-top-color:var(--ut-line)!important}

.t46-dialog{background:#ffffff!important;background-image:none!important;color:#232848!important;border:2.5px solid #232848;border-radius:16px;padding:0;width:min(680px,calc(100vw - 32px));max-height:86vh;overflow:auto;box-shadow:6px 6px 0 #232848;outline:none}
.t46-dialog::backdrop{background:rgba(25,36,72,.36)}
.t46-dialog.t46-np-dialog{width:min(540px,calc(100vw - 32px))}
html[data-ui-theme] .t46-dialog{border-color:var(--ut-frame)!important;box-shadow:6px 6px 0 var(--ut-frame)!important}
.t46-d-head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;padding:16px 18px 12px;border-bottom:2px solid #e3f1fd;background:#ffffff}
html[data-ui-theme] .t46-d-head{border-bottom-color:var(--ut-line)}
.t46-d-head h3{margin:0;font-size:18px;color:#232848}
.t46-d-head p{margin:4px 0 0;font-size:12.5px;color:#5b6b8c}
.t46-d-head-acts{display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:flex-end}
.t46-x-btn{width:30px;height:30px;padding:0;border-radius:8px;border:2px solid #232848;background:#ffffff;color:#232848;font-size:18px;line-height:1;cursor:pointer;box-shadow:2px 2px 0 #dbe9fb}
.t46-x-btn:hover{background:#eef6ff}
html[data-ui-theme] .t46-x-btn{border-color:var(--ut-frame)!important;box-shadow:2px 2px 0 var(--ut-line)!important}
.t46-sm-btn{padding:6px 11px;border-radius:9px;border:1.5px solid #3f7fd9;background:#ffffff;color:#1f4f9e;font-size:12px;font-weight:700;cursor:pointer;box-shadow:none}
.t46-sm-btn:hover{background:#eef6ff}
.t46-sm-btn.primary{background:#3f7fd9;color:#ffffff;border-color:#232848}
.t46-sm-btn.primary:hover{background:#2b5fb3}
.t46-sm-btn:disabled{opacity:.6;cursor:default}
html[data-ui-theme] .t46-sm-btn{border-color:var(--ut-accent)!important;color:var(--ut-ink)!important}
html[data-ui-theme] .t46-sm-btn:hover{background:var(--ut-ice)!important}
html[data-ui-theme] .t46-sm-btn.primary{background:var(--ut-accent)!important;color:var(--ut-on-accent)!important;border-color:var(--ut-frame)!important}
.t46-d-body{padding:14px 18px 16px;background:#ffffff}
.t46-fb-alert{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding:9px 12px;border-radius:10px;background:#eef6ff;border:1.5px solid #b9d8f5;margin-bottom:12px;font-size:12.5px;color:#1f4f9e;font-weight:700}
html[data-ui-theme] .t46-fb-alert{background:var(--ut-ice)!important;border-color:var(--ut-line)!important;color:var(--ut-ink)!important}
.t46-n-list{display:flex;flex-direction:column;gap:10px;max-height:52vh;overflow:auto;padding-right:2px}
.t46-n-row{display:flex;gap:10px;align-items:flex-start;padding:11px 12px;border-radius:12px;border:1.5px solid #dbe9fb;background:#ffffff}
.t46-n-row.unread{border-color:#3f7fd9}
html[data-ui-theme] .t46-n-row{border-color:var(--ut-line)!important;background:#ffffff!important}
html[data-ui-theme] .t46-n-row.unread{border-color:var(--ut-accent)!important}
.t46-n-dot{width:8px;height:8px;border-radius:50%;margin-top:7px;flex:none;background:transparent}
.t46-n-row.unread .t46-n-dot{background:#3f7fd9}
html[data-ui-theme] .t46-n-row.unread .t46-n-dot{background:var(--ut-accent)!important}
.t46-n-main{flex:1;min-width:0}
.t46-n-top{display:flex;flex-wrap:wrap;align-items:center;gap:7px}
.t46-n-top b{font-size:13.5px;color:#232848}
.t46-n-top time{font-size:11.5px;color:#7a88a8;margin-left:auto}
.t46-kind-chip{display:inline-block;padding:1px 7px;border-radius:6px;font-size:10.5px;font-weight:800;border:1.5px solid #3f7fd9;line-height:1.5}
.t46-kind-update{background:#3f7fd9;color:#ffffff;border-color:#232848}
.t46-kind-adopt{background:#e3f1fd;color:#1f4f9e;border-color:#9cc8f0}
.t46-kind-reward{background:#ffffff;color:#1f4f9e;border-color:#3f7fd9}
.t46-kind-weekly{background:#232848;color:#ffffff;border-color:#232848}
html[data-ui-theme] .t46-kind-update{background:var(--ut-accent)!important;color:var(--ut-on-accent)!important;border-color:var(--ut-frame)!important}
html[data-ui-theme] .t46-kind-adopt{background:var(--ut-ice)!important;color:var(--ut-ink)!important;border-color:var(--ut-line)!important}
html[data-ui-theme] .t46-kind-reward{background:#ffffff!important;color:var(--ut-ink)!important;border-color:var(--ut-accent)!important}
html[data-ui-theme] .t46-kind-weekly{background:var(--ut-navy,var(--ut-frame))!important;color:#ffffff!important;border-color:var(--ut-frame)!important}
.t46-n-text{margin:7px 0 0;font-size:12.5px;line-height:1.65;color:#333a5e;white-space:pre-line;word-break:break-word}
.t46-n-foot{margin-top:7px;display:flex;justify-content:flex-end}
.t46-text-btn{border:none;background:none;color:#3f7fd9;font-size:11.5px;font-weight:700;cursor:pointer;padding:2px 4px;text-decoration:underline}
.t46-n-empty{padding:28px 12px;text-align:center;color:#7a88a8;font-size:13px}
.t46-n-note{margin-top:12px;padding:10px 12px;border-radius:10px;background:#f6faff;border:1px solid #e3f1fd;font-size:11.5px;line-height:1.65;color:#5b6b8c}
html[data-ui-theme] .t46-n-note{background:#ffffff!important;border-color:var(--ut-line)!important;color:var(--ut-ink)!important}

.t46-np-form{display:flex;flex-direction:column;gap:12px;padding:14px 18px 16px}
.t46-np-form label{display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:700;color:#232848}
.t46-np-form input[type=text],.t46-np-form textarea{width:100%;box-sizing:border-box;border:1.5px solid #b9d8f5;border-radius:10px;padding:8px 10px;font:inherit;font-size:13px;font-weight:400;color:#232848;background:#ffffff}
.t46-np-form textarea{resize:vertical;line-height:1.6}
.t46-np-hint{font-size:12px;color:#5b6b8c;background:#eef6ff;border:1px solid #dbe9fb;padding:8px 10px;border-radius:9px;line-height:1.6}
.t46-np-err{color:#c43b4b;font-size:12px;min-height:16px;font-weight:700}
.t46-np-actions{display:flex;justify-content:flex-end;gap:8px}

#noticeToastCard{position:fixed;top:76px;right:18px;z-index:1200;width:min(340px,calc(100vw - 32px));background:#ffffff;border:2px solid #232848;border-radius:14px;box-shadow:4px 4px 0 #232848;padding:12px 13px;box-sizing:border-box}
#noticeToastCard[hidden]{display:none!important}
html[data-ui-theme] #noticeToastCard{border-color:var(--ut-frame)!important;box-shadow:4px 4px 0 var(--ut-frame)!important}
.t46-nt-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px}
.t46-nt-x{border:none;background:none;font-size:17px;line-height:1;color:#7a88a8;cursor:pointer;padding:0 2px}
.t46-nt-title{margin:7px 0 4px;font-size:14px;font-weight:800;color:#232848}
.t46-nt-sum{margin:0;font-size:12px;color:#5b6b8c;line-height:1.6;word-break:break-word}
.t46-nt-btns{display:flex;gap:8px;margin-top:10px;justify-content:flex-end}
.t46-dialog input:focus,.t46-dialog textarea:focus,.t46-dialog button:focus-visible{outline:2px solid #3f7fd9!important;outline-offset:1px}
.t46-dialog input:focus,.t46-dialog textarea:focus{border-color:#3f7fd9!important;background:#ffffff!important}
html[data-ui-theme] .t46-dialog input:focus,html[data-ui-theme] .t46-dialog textarea:focus{border-color:var(--ut-accent)!important}
html[data-ui-theme] .t46-dialog input:focus-visible,html[data-ui-theme] .t46-dialog textarea:focus-visible,html[data-ui-theme] .t46-dialog button:focus-visible{outline-color:var(--ut-accent)!important}

#weeklySummaryBox:empty{display:none}
#weeklySummaryBox{margin-bottom:14px}
.t46-week-card{margin-top:0!important;padding:16px 18px!important;background:#ffffff!important;background-image:none!important;border:2.5px solid #232848!important;border-radius:16px!important;box-shadow:4px 4px 0 #dbe9fb!important}
html[data-ui-theme] .t46-week-card{border-color:var(--ut-frame)!important;box-shadow:4px 4px 0 var(--ut-line)!important;background:#ffffff!important}
.t46-week-head{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-bottom:12px}
.t46-week-head h3{margin:0;font-size:16px;color:#232848;display:flex;align-items:center;gap:8px}
.t46-week-head h3::before{content:'';width:10px;height:10px;background:#3f7fd9;border:2px solid #232848;border-radius:3px;display:inline-block}
html[data-ui-theme] .t46-week-head h3::before{background:var(--ut-accent)!important;border-color:var(--ut-frame)!important}
.t46-week-rule{font-size:12px;color:#1f4f9e;font-weight:700;background:#eef6ff;border:1px solid #cfe4fb;padding:3px 10px;border-radius:999px}
html[data-ui-theme] .t46-week-rule{background:var(--ut-ice)!important;color:var(--ut-ink)!important;border-color:var(--ut-line)!important}
.t46-week-cols{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.t46-w-col{border:1.5px solid #dbe9fb;border-radius:12px;padding:11px 12px;background:#ffffff}
html[data-ui-theme] .t46-w-col{border-color:var(--ut-line)!important;background:#ffffff!important}
.t46-w-col-t{font-size:13px;font-weight:800;color:#1f4f9e;margin-bottom:7px}
html[data-ui-theme] .t46-w-col-t{color:var(--ut-ink)!important}
.t46-w-kv{display:flex;flex-wrap:wrap;justify-content:space-between;gap:4px 10px;font-size:12.5px;color:#333a5e;padding:3px 0}
.t46-w-kv b{color:#232848}
.t46-w-top{margin:7px 0 0;padding:7px 0 0;border-top:1px dashed #dbe9fb;list-style:none;font-size:12px;display:flex;flex-direction:column;gap:4px}
.t46-w-top li{display:flex;justify-content:space-between;gap:8px;color:#333a5e}
.t46-w-prize{display:inline-block;margin-top:5px;font-size:11px;font-weight:800;padding:2px 8px;border-radius:6px;background:#e3f1fd;color:#1f4f9e;border:1px solid #9cc8f0}
html[data-ui-theme] .t46-w-prize{background:var(--ut-ice)!important;color:var(--ut-ink)!important;border-color:var(--ut-line)!important}
.t46-w-foot{margin-top:10px;font-size:11.5px;color:#7a88a8}
@media(max-width:760px){.t46-week-cols{grid-template-columns:1fr}.t46-farm-toolbar-top{flex-direction:column;align-items:flex-start}.t46-d-head{flex-direction:column}}
.intro-cards.t46-odd-last>.intro-card:last-child:nth-child(odd){grid-column:1/-1}
a.intro-link-pill.t46-mail-link{text-decoration:none;display:inline-flex;align-items:center}

#farmCropPop{background:#ffffff!important;background-image:none!important;color:#232848}
#farmCropPop .crop-pop-head svg{background:#eef6ff;border-color:#b9d8f5}
#farmCropPop .crop-pop-head small{color:#5b6b8c}
#farmCropPop .crop-pop-bar{background:#eef6ff}
#farmCropPop .crop-pop-bar i{background:#9ec8f7}
#farmCropPop .crop-pop-bar span{color:#232848}
#farmCropPop .crop-pop-boost-label{color:#232848}
#farmCropPop .crop-boost-step{background:#eef6ff;color:#232848}
#farmCropPop .crop-boost-step b{color:#1f4f9e}
#farmCropPop .crop-boost-now{background:#1f4f9e;color:#ffffff}
#farmCropPop .crop-boost-now b{color:#ffffff}
#farmCropPop .crop-boost-step:hover{background:#dbe9fb}
#farmCropPop .crop-boost-now:hover{background:#173d7c}
.farm-seed-pop .farm-seed-close,#farmCropPop .farm-seed-close{background:#ffffff;color:#1f4f9e;border-color:#b9d8f5}
.farm-seed-pop .farm-seed-close:hover,#farmCropPop .farm-seed-close:hover{background:#e3f1fd;color:#1f4f9e}
body .farm-plot.crop-pop-open .soil{outline-color:#3f7fd9}
html[data-ui-theme] #farmCropPop .crop-pop-head svg{background:var(--ut-ice)!important;border-color:var(--ut-line)!important}
html[data-ui-theme] #farmCropPop .crop-pop-bar{background:var(--ut-ice)!important}
html[data-ui-theme] #farmCropPop .crop-pop-bar i{background:var(--ut-soft)!important}
html[data-ui-theme] #farmCropPop .crop-boost-step{background:var(--ut-ice)!important;color:var(--ut-ink)!important}
html[data-ui-theme] #farmCropPop .crop-boost-step b{color:var(--ut-ink)!important}
html[data-ui-theme] #farmCropPop .crop-boost-now{background:var(--ut-deep)!important;color:var(--ut-on-accent)!important}
html[data-ui-theme] #farmCropPop .crop-boost-now b{color:var(--ut-on-accent)!important}
html[data-ui-theme] .farm-seed-pop .farm-seed-close,html[data-ui-theme] #farmCropPop .farm-seed-close{background:var(--ut-ice)!important;color:var(--ut-ink)!important;border-color:var(--ut-line)!important}
html[data-ui-theme] .farm-seed-pop .farm-seed-close:hover,html[data-ui-theme] #farmCropPop .farm-seed-close:hover{background:var(--ut-ice2)!important}
html[data-ui-theme] #farmCropPop .crop-boost-step:hover{background:var(--ut-ice2)!important}
html[data-ui-theme] #farmCropPop .crop-boost-now:hover{background:var(--ut-deep)!important;color:var(--ut-on-accent)!important}
html[data-ui-theme] body .farm-plot.crop-pop-open .soil{outline-color:var(--ut-accent)!important}

.friends-page .fr-wx-card,.friends-page .fr-friend-card{background-color:#ffffff;background-image:none}
.friends-page .fr-wx-card.st-focus{background-color:#ffffff;background-image:linear-gradient(180deg,#eef6ff 0%,#ffffff 62%)}
.friends-page .fr-wx-card.st-focus::before{background:#3f7fd9}
.friends-page .fr-mini-stats{background:#f2f7fd}
.friends-page .fr-mini-stats i{background:#dbe9fb}
.friends-page .fr-mini-stats span{color:#5b6b8c}
.friends-page .fr-mini-stats small{color:#7a88a8}
.friends-page .fr-id-row .id-chip{background:#eef6ff;color:#4a5578}
.friends-page .fr-st-badge{background:#eef6ff;color:#5b6b8c}
.friends-page .fr-st-badge.focus{background:#e3f1fd;color:#1f4f9e}
.friends-page .fr-wx-card .wx-badge.focus{background:#e3f1fd;color:#1f4f9e}
.friends-page .fr-rel-tag.sent{background:#e3f1fd;color:#1f4f9e}
.friends-page .fr-hint-chip{background:#e3f1fd;border-color:#9cc8f0;color:#1f4f9e}
html[data-ui-theme] .friends-page .fr-wx-card.st-focus::before{background:var(--ut-accent)!important}
html[data-ui-theme] .friends-page .fr-wx-card .wx-badge.focus{background:var(--ut-ice)!important;color:var(--ut-ink)!important}
html[data-ui-theme] .friends-page .fr-st-badge.focus{background:var(--ut-ice)!important;color:var(--ut-ink)!important}
.friends-page .fr-fpid-bar{background:#f7fbff;border-color:#b9d8f5}
.friends-page .fr-fpid-bar .fpid-label{color:#4a5878}
.friends-page .fr-fpid-bar .fr-fpid-main b{background:#eef6ff;color:#1f4f9e;border-color:#b9d8f5}
.friends-page .fr-fpid-bar .fr-fpid-note{color:#5b6b8c}
.friends-page .fr-btn-reset{background-color:#ffffff;color:#1f4f9e;border-color:#3f7fd9}
.friends-page .fr-btn-ghost{background:#ffffff;color:#4a5878;border-color:#b9d8f5}
.friends-page .fr-btn-ghost:hover{background:#eef6ff;color:#1f4f9e;border-color:#3f7fd9}
html[data-ui-theme] .friends-page .fr-fpid-bar{background:var(--ut-ice)!important;border-color:var(--ut-line)!important}
html[data-ui-theme] .friends-page .fr-fpid-bar .fr-fpid-main b{background:var(--ut-ice2)!important;color:var(--ut-ink)!important;border-color:var(--ut-line)!important}
html[data-ui-theme] .friends-page .fr-btn-reset{background-color:var(--ut-ice)!important;color:var(--ut-ink)!important;border-color:var(--ut-line)!important}
`;
  document.head.appendChild(st);
 }
 if(!$('noticeToastCard')){
  const card=document.createElement('div');
  card.id='noticeToastCard';card.hidden=true;card.setAttribute('role','status');card.setAttribute('aria-live','polite');
  card.addEventListener('click',async e=>{
   const b=e.target.closest('[data-ntc]');if(!b)return;
   const act=b.dataset.ntc,id=b.dataset.id||'';
   if(act==='close'){hideNoticeToastCard();return}
   if(act==='detail'){hideNoticeToastCard();openNoticeCenter();return}
   if(act==='ok'){
    hideNoticeToastCard();
    try{if(id)await api('notices/read',{id});}catch(_){}
    pollNotices(true);
    if($('noticeDialog')&&$('noticeDialog').open)refreshNoticeCenter().catch(()=>{});
   }
  });
  document.body.appendChild(card);
 }
}

function ensureNoticeDialog(){
 let dlg=$('noticeDialog');if(dlg)return dlg;
 dlg=document.createElement('dialog');dlg.id='noticeDialog';dlg.className='t46-dialog t46-notice-dialog';
 document.body.appendChild(dlg);
 dlg.addEventListener('click',e=>{
  if(e.target===dlg){const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close();return}
  const b=e.target.closest('[data-tnotice]');if(!b)return;
  const a=b.dataset.tnotice,id=b.dataset.id||'';
  if(a==='close'){dlg.close();return}
  if(a==='publish'){openNoticePublishDialog({});return}
  if(a==='goFeedback'){
   dlg.close();openFeedbackDialog();
   const det=$('fbMineDetails');if(det){det.open=true;if(typeof loadFbMine==='function')loadFbMine(true)}
   return;
  }
  if(a==='readAll'||a==='readOne'){
   if(t46NoticeActionBusy)return;
   t46NoticeActionBusy=true;b.disabled=true;
   const body=a==='readAll'?{all:true}:{id};
   api('notices/read',body).then(()=>refreshNoticeCenter()).then(()=>pollNotices(true)).catch(e=>toast(e.message)).finally(()=>{t46NoticeActionBusy=false});
  }
 });
 return dlg;
}

function renderNoticeCenterBody(r){
 const rows=Array.isArray(r.rows)?r.rows:[],unread=Number(r.unread)||0,canPub=!!(r.isAdmin||isAdmin());
 const fbTip=Number(fbReplyUnread)>0?`<div class="t46-fb-alert"><span>你的意见反馈有 ${Number(fbReplyUnread)} 条未读回复</span><button type="button" class="t46-sm-btn" data-tnotice="goFeedback">查看反馈回复</button></div>`:'';
 const listHtml=rows.length?rows.map(x=>{
  const km=T46_NOTICE_KIND[x.kind]||{label:'系统消息',cls:'update'};
  return `<div class="t46-n-row ${x.read?'':'unread'}"><span class="t46-n-dot"></span><div class="t46-n-main"><div class="t46-n-top"><span class="t46-kind-chip t46-kind-${km.cls}">${km.label}</span><b>${esc(x.title||'')}</b><time>${t46FmtTs(x.created)}</time></div><p class="t46-n-text">${esc(x.body||'')}</p>${!x.read?`<div class="t46-n-foot"><button type="button" class="t46-text-btn" data-tnotice="readOne" data-id="${esc(x.id)}">标为已读</button></div>`:''}</div></div>`;
 }).join(''):'<div class="t46-n-empty">暂时没有系统提醒。版本更新、建议采纳、小诗收录与奖励到账都会在这里通知你。</div>';
 $('noticeDialog').innerHTML=`<div class="t46-d-head"><div><h3>系统提醒中心</h3><p>${unread?('当前有 '+unread+' 条未读提醒'):'全部提醒均已读'} · 最多保留显示最近 60 条</p></div><div class="t46-d-head-acts">${canPub?'<button type="button" class="t46-sm-btn" data-tnotice="publish">发布系统更新提醒</button>':''}${unread?'<button type="button" class="t46-sm-btn" data-tnotice="readAll">全部标为已读</button>':''}<button type="button" class="t46-x-btn" data-tnotice="close" aria-label="关闭">×</button></div></div><div class="t46-d-body">${fbTip}<div class="t46-n-list">${listHtml}</div><div class="t46-n-note">提醒规则：版本更新与新功能上线、建议被采纳落实、小诗被采用收入诗库、每周学习冠军奖励（+100 金币）与建议采纳奖励发放时都会推送提醒。全站广播向发布时已注册且在近 90 天内的伙伴展示；意见采纳、诗被采用与奖励到账等个人通知仅本人可见。</div></div>`;
}

async function refreshNoticeCenter(){
 const dlg=ensureNoticeDialog();
 const r=await api('notices');
 syncNoticeTopBadge(Number(r.unread)||0);
 renderNoticeCenterBody(r);
}

async function openNoticeCenter(){
 ensureT46Ui();
 const dlg=ensureNoticeDialog();
 if(!dlg.open){try{dlg.showModal()}catch(_){dlg.show()}}
 try{await refreshNoticeCenter();pollNotices(true)}catch(e){toast(e.message||'提醒加载失败，请稍后再试')}
}

function openNoticePublishDialog(opts={}){
 opts=opts||{};
 let dlg=$('noticePublishDialog');
 if(!dlg){dlg=document.createElement('dialog');dlg.id='noticePublishDialog';dlg.className='t46-dialog t46-np-dialog';document.body.appendChild(dlg)}
 const fid=String(opts.feedbackId||'');
 const titleVal=opts.title||'星屿伴读功能更新';
 dlg.innerHTML=`<div class="t46-d-head"><div><h3>发布系统更新提醒</h3><p>发布后全体伙伴的提醒中心都会收到本条更新说明</p></div><button type="button" class="t46-x-btn" id="npCloseX" aria-label="关闭">×</button></div><form id="npForm" class="t46-np-form"><label>提醒标题<input type="text" id="npTitle" maxlength="50" value="${esc(titleVal)}" placeholder="例如：农场一键播种上线 · 十二星座背景调整"></label><label>更新内容说明<textarea id="npContent" rows="8" maxlength="1200" placeholder="请具体写明本次更新了哪些功能、调整了哪些数值或规则……">${esc(opts.content||'')}</textarea></label>${fid?`<div class="t46-np-hint">已关联意见编号：<b>${esc(fid)}</b><br>发布后将向建议提出者额外发送「你的意见已被采纳并更新」定向通知。</div><label>附带给建议提出者的金币奖励（选填）<input type="number" id="npReward" min="0" max="10000" step="1" value="0"></label><div class="t46-np-hint">填 0 表示不发放金币；填入大于 0 的整数（最多 10000）会直接加到提出者账户，并向其发送奖励到账提醒。</div>`:''}<div class="t46-np-err" id="npErr"></div><div class="t46-np-actions"><button type="button" class="t46-sm-btn" id="npCancelBtn">取消</button><button type="submit" class="t46-sm-btn primary" id="npSubmitBtn">发布提醒</button></div></form>`;
 const closeIt=()=>{if(dlg.open)dlg.close()};
 $('npCloseX').onclick=closeIt;$('npCancelBtn').onclick=closeIt;
 dlg.onclick=e=>{if(e.target===dlg){const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeIt()}};
 $('npForm').onsubmit=async e=>{
  e.preventDefault();
  if(t46PublishBusy)return;
  const title=String($('npTitle').value||'').trim()||'星屿伴读功能更新',content=String($('npContent').value||'').trim();
  if(!content){$('npErr').textContent='请填写更新内容说明';return}
  const body={title:title.slice(0,50),content:content.slice(0,1200)};
  if(fid){
   body.feedbackId=fid;
   const rc=Math.max(0,Math.min(10000,Math.round(Number(($('npReward')||{}).value)||0)));
   body.rewardCoins=rc;
  }
  t46PublishBusy=true;$('npSubmitBtn').disabled=true;$('npSubmitBtn').textContent='发布中…';$('npErr').textContent='';
  try{
   const r=await api('notices/publish',body);
   closeIt();toast(r.message||'系统更新提醒已发布');
   pollNotices(true);
   if($('noticeDialog')&&$('noticeDialog').open)refreshNoticeCenter().catch(()=>{});
   if(page==='manage'&&typeof loadManagerFeedback==='function')loadManagerFeedback(true);
  }catch(err){
   $('npErr').textContent=err.message||'发布失败，请稍后再试';
  }finally{
   t46PublishBusy=false;
   if($('npSubmitBtn')){$('npSubmitBtn').disabled=false;$('npSubmitBtn').textContent='发布提醒'}
  }
 };
 if(!dlg.open){try{dlg.showModal()}catch(_){dlg.show()}}
}

function hideNoticeToastCard(){
 clearTimeout(t46NoticeToastTimer);t46NoticeToastTimer=0;
 const c=$('noticeToastCard');if(c)c.hidden=true;
}

function showNoticeToastCard(n){
 ensureT46Ui();
 const card=$('noticeToastCard');if(!card||!n)return;
 const km=T46_NOTICE_KIND[n.kind]||{label:'系统消息',cls:'update'};
 const body=String(n.body||''),short=body.length>110?body.slice(0,110)+'…':body;
 card.innerHTML=`<div class="t46-nt-top"><span class="t46-kind-chip t46-kind-${km.cls}">${km.label}</span><button type="button" class="t46-nt-x" data-ntc="close" aria-label="暂时收起">×</button></div><div class="t46-nt-title">${esc(n.title||'新系统提醒')}</div><p class="t46-nt-sum">${esc(short)}</p><div class="t46-nt-btns"><button type="button" class="t46-sm-btn primary" data-ntc="detail">查看详情</button><button type="button" class="t46-sm-btn" data-ntc="ok" data-id="${esc(n.id||'')}">知道了</button></div>`;
 card.hidden=false;
 clearTimeout(t46NoticeToastTimer);
 t46NoticeToastTimer=setTimeout(()=>{card.hidden=true},12000);
}

function syncNoticeTopBadge(unread){
 const badge=$('noticeTopBadge'),btn=$('noticeTopBtn');
 const u=Math.max(0,Number(unread)||0);
 if(badge){badge.hidden=u<=0;if(u>0){const t=u>99?'99+':String(u);if(badge.textContent!==t)badge.textContent=t}}
 if(btn)btn.setAttribute('aria-label',u>0?('系统提醒，'+u+' 条未读'):'系统提醒');
}

async function pollNotices(force){
 if(!user||!d||t46NoticeInFlight)return;
 t46NoticeInFlight=true;
 try{
  const r=await api('notices?light=1');
  if(!user||!d)return;
  syncNoticeTopBadge(Number(r.unread)||0);
  const latest=r.latest&&typeof r.latest==='object'?r.latest:null,lc=latest?(Number(latest.created)||0):0;
  if(!t46NoticeBaseDone){
   t46NoticeBaseDone=true;
   t46NoticeMaxCreatedSeen=lc||Date.now()+serverOffset;
  }else{
   if(latest&&lc>=t46NoticeMaxCreatedSeen&&!t46NoticePopped.has(String(latest.id))){
    t46NoticePopped.add(String(latest.id));
    if(t46NoticePopped.size>200){const f=t46NoticePopped.values().next().value;t46NoticePopped.delete(f)}
    if($('noticeDialog')&&$('noticeDialog').open)refreshNoticeCenter().catch(()=>{});
    else showNoticeToastCard(latest);
   }
   t46NoticeMaxCreatedSeen=Math.max(t46NoticeMaxCreatedSeen,lc);
  }
 }catch(_){}
 finally{t46NoticeInFlight=false}
}

function maybeKickNoticePoll(){
 syncFarmGrowPill();
 if(!user||!d){
  if(t46NoticePollUser!==null){
   clearInterval(t46NoticePollTimer);clearTimeout(t46NoticeFirstTimer);
   t46NoticePollTimer=0;t46NoticeFirstTimer=0;t46NoticePollUser=null;t46NoticeBaseDone=false;
   hideNoticeToastCard();
  }
  return;
 }
 if(t46NoticePollUser!==user){
  clearInterval(t46NoticePollTimer);clearTimeout(t46NoticeFirstTimer);
  t46NoticePollUser=user;t46NoticeBaseDone=false;t46NoticeMaxCreatedSeen=0;t46NoticePopped.clear();
  t46NoticeFirstTimer=setTimeout(()=>{pollNotices(true)},1500);
  t46NoticePollTimer=setInterval(()=>{pollNotices(false)},30000);
 }
}

async function loadWeeklySummaryCard(){
 const box=$('weeklySummaryBox');if(!box||page!=='rank'||!d)return;
 try{
  const r=await api('notices/weekly');
  if($('weeklySummaryBox')!==box||page!=='rank')return;
  const coins=r.rewardCoins||100,lw=r.lastWeek,tw=r.thisWeek||{};
  const topList=(arr,isMe)=>Array.isArray(arr)&&arr.length?`<ul class="t46-w-top">${arr.slice(0,3).map((x,i)=>`<li><span>第 ${i+1} 名 · ${esc(x.name||'伙伴')}${isMe&&x.isMe?'（我）':''}</span><b>${t46FmtHm(x.seconds)}</b></li>`).join('')}</ul>`:'';
  let lwHtml='';
  if(lw){
   const hasWin=Number(lw.winnerSeconds)>0,wName=lw.winnerName||'一位开启隐私保护的伙伴';
   lwHtml=`<div class="t46-w-kv"><span>统计周期</span><b>${esc(lw.range||lw.label||'')}</b></div><div class="t46-w-kv"><span>参与伙伴 / 全站总时长</span><b>${Number(lw.participants)||0} 人 · ${t46FmtHm(lw.totalSeconds)}</b></div><div class="t46-w-kv"><span>上周冠军</span><b>${hasWin?esc(wName):'上周暂无有效专注记录'}</b></div>${hasWin?`<div class="t46-w-kv"><span>冠军时长</span><b>${t46FmtHm(lw.winnerSeconds)}</b></div><span class="t46-w-prize">冠军额外 +${Number(lw.coins)||coins} 金币已发放到账户</span>`:''}${topList(lw.topPublic,false)}`;
  }else{
   lwHtml='<div class="t46-w-kv"><span>上一自然周暂无有效专注记录，本周继续加油。</span></div>';
  }
  const twTop=topList(tw.top,true);
  const html=`<div class="panel t46-week-card"><div class="t46-week-head"><h3>每周学习排名总结</h3><span class="t46-week-rule">每周一结算 · 周冠军额外 +${coins} 金币直入账户</span></div><div class="t46-week-cols"><div class="t46-w-col"><div class="t46-w-col-t">上周排名回顾</div>${lwHtml}</div><div class="t46-w-col"><div class="t46-w-col-t">本周实时进度${tw.label?(' · '+esc(tw.label)):''}</div><div class="t46-w-kv"><span>我的本周专注</span><b>${t46FmtHm(tw.mySeconds||0)}</b></div><div class="t46-w-kv"><span>我的本周名次</span><b>${tw.myRank?('第 '+Number(tw.myRank)+' 名'):'暂未上榜'}</b></div><div class="t46-w-kv"><span>本周参与伙伴</span><b>${Number(tw.learners)||0} 人</b></div>${twTop}</div></div><div class="t46-w-foot">按上一自然周（周一至周日）有效专注总时长结算冠军；开启隐私保护的伙伴昵称不作公开公示，其专注数据与奖励照常计算。</div></div>`;
  box.innerHTML=html;
 }catch(_){if($('weeklySummaryBox')===box)box.innerHTML=''}
}
ensureT46Ui();
