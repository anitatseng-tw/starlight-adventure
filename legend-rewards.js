/* Permanent four-hall completion and one-time celebration. */
(()=>{
const KEY='wave-v5-legend-v1',NAME='萬象星典・永恆的知識賢者';
const root=new URL('.',document.currentScript.src).href;
const read=k=>{try{return JSON.parse(localStorage.getItem(k))||{}}catch{return {}}};
const save=s=>localStorage.setItem(KEY,JSON.stringify(s));
function snapshot(){
 const chinese=read('wave-v5-chinese-achievements-v1'),math=read('wave.math.rewards.v1'),ex=read('wave.math.exams.v1'),nature=read('wave-v5-nature-v1'),social=read('wave-v5-social-v1');
 const items=[
 {name:'花語圖書館・國語',badge:'ss.png',earned:!!chinese.earned?.ss},
 {name:'星辰智慧館・數學',badge:'math-ss.png',earned:!!math.earned?.ss||(ex.A?.best===100&&ex.B?.best===100)},
 {name:'翡翠鍊金工房・自然',badge:'nature-ss.png',earned:!!nature.earned?.ss||(nature.results?.advanced?.best===100&&nature.results?.master?.best===100)},
 {name:'時光探索館・社會',badge:'social-ss.png',earned:!!social.earned?.ss||(social.exams?.[1]?.best===100&&social.exams?.[2]?.best===100)}
 ];
 let data=read(KEY);return {items,count:items.filter(x=>x.earned).length,earned:!!data.earned,seen:!!data.seen}
}
let showing=false;
function reconcile(){let s=snapshot(),d=read(KEY);if(s.count===4&&!d.earned){d={earned:true,seen:false,unlockedAt:new Date().toISOString()};save(d)}return snapshot()}
function celebrate(replay=false){
 if(showing||!document.body||document.querySelector('dialog[open]'))return false;
 const s=reconcile();if(!s.earned||s.seen&&!replay)return false;
 showing=true;
 const dialog=document.createElement('dialog');dialog.className='wave-legend-celebration';dialog.setAttribute('aria-labelledby','waveLegendTitle');
 dialog.innerHTML='<style>.wave-legend-celebration{position:fixed;inset:0;height:100dvh;max-height:100dvh;width:100vw;max-width:100vw;margin:0;padding:clamp(18px,4vw,55px);border:0;box-sizing:border-box;overflow:auto;color:#ffedc7;background:radial-gradient(ellipse at 50% 28%,#674c82 0,#2a2146 38%,#15132a 80%);text-align:center;z-index:2147483647;font-family:"PingFang TC","Microsoft JhengHei",serif}.wave-legend-celebration::backdrop{background:#0d0b1d}.wave-legend-stars{position:fixed;inset:0;pointer-events:none;opacity:.7}.wave-legend-stars i{position:absolute;background:#fff0ca;width:4px;height:4px;border-radius:50%;box-shadow:0 0 12px #fff3bf;animation:waveLegendGlow 2.2s infinite alternate}.wave-legend-content{position:relative;max-width:850px;margin:auto}.wave-legend-halls{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}.wave-legend-hall{width:clamp(73px,15vw,125px);animation:waveLegendAppear .6s both}.wave-legend-hall img{width:100%;height:clamp(64px,12vw,100px);object-fit:contain}.wave-legend-hall small{display:block;font-size:clamp(11px,1.6vw,16px)}.wave-legend-main{animation:waveLegendAppear 1.1s 1.45s both}.wave-legend-title{font-size:clamp(38px,7vw,78px);margin:10px 0;color:#fff2b5;text-shadow:0 0 24px #e6be67}.wave-legend-medal{display:block;width:min(45vw,270px);max-height:28vh;object-fit:contain;margin:0 auto;filter:drop-shadow(0 0 24px #e8c57588)}.wave-legend-fallback{font-size:clamp(56px,12vw,110px);font-weight:900;color:#ffd684}.wave-legend-name{font-size:clamp(23px,4.3vw,44px);margin:10px 0}.wave-legend-quote{font-size:clamp(17px,2.5vw,24px);line-height:1.65;margin:12px auto}.wave-legend-close{font:700 20px system-ui;background:#f5dfab;color:#392849;border:1px solid #e9bd64;border-radius:12px;padding:12px 29px;margin:14px}@keyframes waveLegendGlow{to{opacity:.15;transform:scale(.4)}}@keyframes waveLegendAppear{from{opacity:0;transform:scale(.9)}to{opacity:1;transform:scale(1)}}@media(prefers-reduced-motion:reduce){.wave-legend-celebration *{animation:none!important}}</style><div class="wave-legend-stars" aria-hidden="true"></div><div class="wave-legend-content"><div class="wave-legend-halls"></div><div class="wave-legend-main"><p>SSS・傳說成就解鎖</p><h1 class="wave-legend-title" id="waveLegendTitle">恭喜妳，唯非！</h1><img class="wave-legend-medal" alt="SSS 級傳說徽章"><div class="wave-legend-fallback" hidden>SSS</div><h2 class="wave-legend-name">'+NAME+'</h2><p class="wave-legend-quote">群星已見證妳的智慧，四座知識殿堂皆已回應妳的召喚。<br>自此刻起，妳將不再只是知識的探索者，而是星光之島的傳承者。</p><button class="wave-legend-close">收下傳說徽章</button></div></div>';
 for(let i=0;i<45;i++){let el=document.createElement('i');el.style.cssText='left:'+((i*73+8)%100)+'%;top:'+((i*41+7)%100)+'%;animation-delay:'+(i%9/5)+'s';dialog.querySelector('.wave-legend-stars').append(el)}
 s.items.forEach((item,i)=>{let b=document.createElement('div');b.className='wave-legend-hall';b.style.animationDelay=i*.28+'s';let img=document.createElement('img');img.src=root+'badge-assets/'+item.badge;img.alt='SS';img.onerror=()=>{img.hidden=true};let label=document.createElement('small');label.textContent=item.name;b.append(img,label);dialog.querySelector('.wave-legend-halls').append(b)});
 let medal=dialog.querySelector('.wave-legend-medal');medal.onerror=()=>{medal.hidden=true;dialog.querySelector('.wave-legend-fallback').hidden=false};medal.src=root+'badge-assets/all-sss.png';
 const close=()=>{let d=read(KEY);d.seen=true;save(d);dialog.close();dialog.remove();showing=false};
 dialog.addEventListener('cancel',e=>e.preventDefault());dialog.querySelector('.wave-legend-close').onclick=close;document.body.append(dialog);dialog.showModal();return true
}
function check(){try{let s=reconcile();if(s.earned&&!s.seen)celebrate()}catch(e){console.warn('傳說成就同步',e)}}
window.WaveLegend={snapshot,reconcile,celebrate,check,NAME};
document.addEventListener('DOMContentLoaded',()=>setTimeout(check,1000));window.addEventListener('pageshow',check);window.addEventListener('storage',check);setInterval(()=>{if(!document.hidden)check()},1200);
})();
