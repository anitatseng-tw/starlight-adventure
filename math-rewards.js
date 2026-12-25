/* Shared math rewards: separate, durable ledger; no score or clothing resets. */
(()=>{
const STORE='wave.math.rewards.v1',OWN='wave-v5-owned-items-v1',COINS='wave-ch1-v1';
const units=[
{id:'geometry',n:5,title:'幾何建築工坊',badge:'幾何建築師',outfit:'geometry-workwear',name:'暖棕工作服',lessons:9},
{id:'division',n:6,title:'公平分享屋',badge:'公平分配員',outfit:'sage',name:'公平分配員洋裝',lessons:5},
{id:'capacity',n:7,title:'容量量測桌',badge:'魔法調配師',outfit:'mixing-atelier',name:'魔法調配師洋裝',lessons:4},
{id:'fractions',n:8,title:'分數甜點櫃',badge:'星光甜點師',outfit:'fraction-dessert',name:'分數甜點坊洋裝',lessons:3},
{id:'circles',n:9,title:'圓形探索',badge:'星軌探索家',outfit:'red',name:'草莓粉洋裝',lessons:2}
];
// Confirmed family rules: lessons unlock clothing; 90+ assessment unlocks portrait and S.
const policy={enabled:true,minScore:90,finalOutfit:'both',firstCorrect:false};
function read(k,f={}){try{return JSON.parse(localStorage.getItem(k))??f}catch{return f}}
function put(k,o){localStorage.setItem(k,JSON.stringify(o))}
function ledger(){let r=read(STORE);r.repaired??={};r.earned??={};r.first??={};return r}
function progress(u){if(u.id==='geometry'){let d=read('weifei.math.mn3.unit5.learning'),g=read('wave.math.geometry.result.v1'),counts=[2,5,2];let done=counts.reduce((n,c,i)=>n+Array.from({length:c},(_,j)=>d.steps?.[i+'-'+j]===true?1:0).reduce((a,b)=>a+b,0),0);return {...u,done,attempts:g.attempts||0,best:g.best??null,clothingEligible:done===9,eligible:!!g.attempts&&(g.best??0)>=policy.minScore}}
let d=read('wave.math.'+u.id+'.v1'),done=Object.values(d.lessons||{}).filter(l=>l.completed).length;
if(u.id==='division'&&d.lessonVersion!==2){let l=d.lessons||{};done=([0,1,2].every(i=>l[i]?.completed)?1:0)+[3,4,5,6].filter(i=>l[i]?.completed).length}
return {...u,done:Math.min(done,u.lessons),attempts:d.attempts||0,best:d.best??null,clothingEligible:done>=u.lessons,eligible:!!d.attempts&&(d.best??0)>=policy.minScore}}
function snapshot(){let r=ledger(),items=units.map(u=>({...progress(u),earned:!!r.earned[u.id],clothing:!!r.earned['clothing-'+u.id]})),ex=read('wave.math.exams.v1'),a=ex.A||{},b=ex.B||{},both=!!(a.attempts&&b.attempts),perfect=a.best===100&&b.best===100;return {items,a,b,both,perfect,all:items.every(u=>u.earned),earned:r.earned,stars:Object.values(r.repaired).reduce((n,v)=>n+v,0)+Object.keys(r.first).length,percent:Math.floor(items.reduce((n,u)=>n+(u.done/u.lessons+Number(u.attempts>0))/2,0)/5*100)}}
function showNotice(messages){if(!messages.length||typeof document==='undefined')return;const display=()=>{let box=document.createElement('div');box.setAttribute('role','status');box.style.cssText='position:fixed;bottom:20px;right:20px;max-width:min(360px,90vw);padding:15px 18px;border:2px solid #ba9c67;background:#fff7e3;color:#584736;border-radius:12px;box-shadow:0 4px 16px #0003;z-index:10000;font:16px system-ui';let title=document.createElement('strong');title.textContent='獲得新獎勵';box.append(title);for(let m of messages){let p=document.createElement('p');p.textContent=m;box.append(p)}let b=document.createElement('button');b.textContent='收下';b.onclick=()=>box.remove();box.append(b);document.body.append(box)};if(document.body)display();else document.addEventListener('DOMContentLoaded',display,{once:true})}
function reconcile(){let r=ledger(),s=snapshot(),messages=[];if(policy.enabled){let own=read(OWN,[]);if(!Array.isArray(own))own=[];let mark=(key,title)=>{if(!r.earned[key]){r.earned[key]=true;messages.push(title)}};s.items.forEach(u=>{if(u.clothingEligible||r.earned['clothing-'+u.id]){mark('clothing-'+u.id,u.name);own.push(u.outfit)}if(u.eligible){mark(u.id,'S 級・'+u.badge+' ＋ 第 '+u.n+' 單元專屬頭像資格')}});if(s.both){mark('comprehensive','綜合評量雙卷完成・黃色小鳥布偶裝');own.push('yellow-bird')}if(s.perfect)mark('ss','SS 級・星律之書・真理的解讀者');put(OWN,[...new Set(own)]);put(STORE,r);showNotice(messages)}return snapshot()}
function addStar(){let s=read(COINS,{level:1,xp:0,coins:0});s.coins=Math.max(0,Number(s.coins)||0)+1;s.level=Math.max(1,Number(s.level)||1);s.xp=Math.max(0,Number(s.xp)||0);put(COINS,s)}
function first(unit,id){if(!policy.firstCorrect)return false;let r=ledger(),key=unit+':'+id;if(r.first[key])return false;r.first[key]=true;addStar();put(STORE,r);return true}
function repair(unit,id){let r=ledger(),key=unit+':'+id,count=r.repaired[key]||0;if(count>=2)return count;r.repaired[key]=count+1;addStar();put(STORE,r);return count+1}
function count(unit,id){return ledger().repaired[unit+':'+id]||0}
function geometryResult(score){let k='wave.math.geometry.result.v1',r=read(k);r.attempts=Math.max(1,r.attempts||0);if((r.best??-1)<score)r.best=score;put(k,r);reconcile()}
window.WaveMathRewards={units,policy,snapshot,reconcile,repair,first,count,geometryResult};
reconcile();
})();
