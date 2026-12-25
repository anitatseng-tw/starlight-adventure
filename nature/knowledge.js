(()=>{
 const titles={air:'第三單元｜奇妙的空氣',kitchen:'第四單元｜廚房裡的科學',division:'第六單元｜除法',capacity:'第七單元｜公升和毫升',fractions:'第八單元｜分數',circles:'第九單元｜圓'};
 const science=Object.entries(SCIENCE_NOTES).flatMap(([unit,ns])=>ns.map((title,i)=>({unit,title,src:'nature/assets/'+unit+'-'+(i+1)+'.png'})));
 const math=[...(window.DIVISION_DATA?.lessons||[]).map(l=>({...l,unit:'division'})),...(window.CAPACITY_DATA?.lessons||[]).map(l=>({...l,unit:'capacity'})),...(window.FRACTIONS_DATA?.lessons||[]).map(l=>({...l,unit:'fractions'})),...(window.CIRCLES_DATA?.lessons||[]).map(l=>({...l,unit:'circles'}))];
 let subject='science',current={science:0,math:0},returnFocus;
 const d=document.createElement('dialog');d.id='knowledgeBook';d.setAttribute('aria-label','不可思議的知識之書');
 d.innerHTML='<div class="kb-frame"><div class="kb-tabs" role="tablist"><button data-subject="science" role="tab">自然</button><button data-subject="math" role="tab">數學</button></div><button class="kb-close" aria-label="關閉知識之書">×</button><nav class="kb-contents" aria-label="講義目錄"></nav><section class="kb-reading"><img class="kb-image" alt=""><div class="kb-math" hidden></div><footer class="kb-nav"><button data-step="-1">〈 上一頁</button><span aria-live="polite"></span><button data-step="1">下一頁 〉</button></footer></section></div>';
 document.body.append(d);
 const menu=d.querySelector('.kb-contents'), img=d.querySelector('.kb-image'), reading=d.querySelector('.kb-math'), footer=d.querySelector('.kb-nav');
 function pages(){return subject==='science'?science:math}
 function build(){menu.replaceChildren();let unit='';pages().forEach((p,i)=>{if(p.unit!==unit){unit=p.unit;const h=document.createElement('h2');h.textContent=titles[unit];menu.append(h)}let b=document.createElement('button');b.textContent=p.title;b.dataset.page=i;b.onclick=()=>select(i);menu.append(b)});d.querySelectorAll('[data-subject]').forEach(b=>b.setAttribute('aria-selected',b.dataset.subject===subject?'true':'false'));select(current[subject])}
 function select(n){const list=pages();current[subject]=Math.max(0,Math.min(list.length-1,n));const p=list[current[subject]];img.hidden=subject!=='science';reading.hidden=subject!=='math';if(p&&subject==='science'){img.src=p.src;img.alt=p.title}else if(p){reading.innerHTML='<h2>'+p.title+'</h2><p>'+p.lead+'</p>'+p.body;window.DIVISION_VISUALS?.decorate(reading);window.CAPACITY_VISUALS?.decorate(reading);window.FRACTIONS_VISUALS?.decorate(reading);window.CIRCLES_VISUALS?.decorate(reading);reading.scrollTop=0}else reading.textContent='教材尚未加入。';for(const b of menu.querySelectorAll('button'))b.setAttribute('aria-current',Number(b.dataset.page)===current[subject]?'page':'false');footer.querySelector('span').textContent=(list.length?current[subject]+1:0)+' / '+list.length;footer.querySelector('[data-step="-1"]').disabled=current[subject]===0;footer.querySelector('[data-step="1"]').disabled=current[subject]>=list.length-1}
 d.querySelectorAll('[data-subject]').forEach(b=>b.onclick=()=>{subject=b.dataset.subject;build()});
 footer.querySelectorAll('button').forEach(b=>b.onclick=()=>select(current[subject]+Number(b.dataset.step)));
 d.querySelector('.kb-close').onclick=()=>d.close();
 d.addEventListener('close',()=>returnFocus?.focus({preventScroll:true}));
 d.addEventListener('keydown',e=>{if(!e.target.matches('input,select,textarea,button')&&(e.key==='ArrowRight'||e.key==='ArrowLeft')){e.preventDefault();select(current[subject]+(e.key==='ArrowRight'?1:-1))}});
 window.openKnowledgeBook=function(){returnFocus=document.activeElement;build();if(!d.open)d.showModal()};
})();
