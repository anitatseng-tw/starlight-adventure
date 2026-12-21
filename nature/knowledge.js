(()=>{
 const titles={air:'第三單元｜奇妙的空氣',kitchen:'第四單元｜廚房裡的科學'};
 const pages=Object.entries(SCIENCE_NOTES).flatMap(([unit,ns])=>ns.map((title,i)=>({unit,title,src:'nature/assets/'+unit+'-'+(i+1)+'.png'})));
 let current=0,returnFocus;
 const d=document.createElement('dialog');d.id='knowledgeBook';d.setAttribute('aria-label','不可思議的知識之書');
 d.innerHTML='<div class="kb-frame"><div class="kb-tab">自然</div><button class="kb-close" aria-label="關閉知識之書">×</button><nav class="kb-contents" aria-label="講義目錄"></nav><section class="kb-reading"><img class="kb-image" alt=""><footer class="kb-nav"><button data-step="-1">〈 上一頁</button><span aria-live="polite"></span><button data-step="1">下一頁 〉</button></footer></section></div>';
 document.body.append(d);
 const menu=d.querySelector('.kb-contents'), img=d.querySelector('.kb-image'), footer=d.querySelector('.kb-nav');
 let idx=0;
 for(const [unit,ns] of Object.entries(SCIENCE_NOTES)){
  const h=document.createElement('h2');h.textContent=titles[unit];menu.append(h);
  for(const title of ns){const b=document.createElement('button');b.textContent=title;b.dataset.page=idx;const n=idx++;b.onclick=()=>select(n);menu.append(b)}
 }
 function select(n){current=Math.max(0,Math.min(pages.length-1,n));let p=pages[current];img.src=p.src;img.alt=p.title;for(const b of menu.querySelectorAll('button')){let active=Number(b.dataset.page)===current;b.setAttribute('aria-current',active?'page':'false')}footer.querySelector('span').textContent=(current+1)+' / '+pages.length;footer.querySelector('[data-step="-1"]').disabled=current===0;footer.querySelector('[data-step="1"]').disabled=current===pages.length-1}
 footer.querySelectorAll('button').forEach(b=>b.onclick=()=>select(current+Number(b.dataset.step)));
 d.querySelector('.kb-close').onclick=()=>d.close();
 d.addEventListener('close',()=>returnFocus?.focus({preventScroll:true}));
 d.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();select(current+(e.key==='ArrowRight'?1:-1))}});
 window.openKnowledgeBook=function(){returnFocus=document.activeElement;select(current);if(!d.open)d.showModal()};
})();
