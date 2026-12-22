(()=>{const W=window.WaveChinese;
const css=document.createElement('style');css.textContent=`
body.shelf{display:block!important;overflow-y:auto}
body.shelf #shelf{margin:0 auto;width:min(100vw,177.586vh);container-type:inline-size}
#shelf .shelf-book{overflow:visible;gap:1%;justify-content:flex-end}
#shelf .shelf-book .ch-cover{position:relative;flex:0 1 auto;display:block;width:85%;height:83%;min-height:0;container-type:inline-size}
#shelf .shelf-book .ch-cover img{display:block;margin:0 auto;width:auto;height:100%;max-width:100%;object-fit:contain}
#shelf .shelf-book .ch-cover .ch-book-title{position:absolute;top:5%;left:5%;right:0;height:21%;display:grid;place-items:center;padding:0;background:none;color:#f9df96;text-shadow:0 1px 2px #38220d,0 0 1px #4f341c;font-family:"Songti TC","Noto Serif TC","PMingLiU","Microsoft JhengHei",serif;font-size:clamp(10px,13.2cqw,34px);font-variant-numeric:tabular-nums;font-weight:700;line-height:1.1;letter-spacing:0;white-space:nowrap;pointer-events:none}
#shelf .shelf-book .ch-book-percent{display:block;flex:0 1 auto;font-family:inherit;font-size:clamp(8px,1.2vw,19px);font-weight:700;color:#58331c;background:#fff0d4e8;border:0;border-radius:6px;padding:0 5px;line-height:1.3;white-space:nowrap;letter-spacing:normal}@media(max-width:600px){#shelf .shelf-book .ch-book-percent{font-size:9px}}
.ch-progress{margin-top:12px;display:grid;gap:5px;font-size:14px;color:#765772}.ch-progress i{display:block;background:#dfd1bd;border-radius:8px;height:9px;overflow:hidden}.ch-progress b{display:block;background:linear-gradient(90deg,#9673a8,#69497f);height:100%}
.ch-extension{display:block;box-sizing:border-box;width:min(calc(100% - 32px),1250px)!important;max-width:none;margin:18px auto 86px!important;color:#64495c;min-width:0;font-size:16px}
.ch-extension *{box-sizing:border-box}.ch-extension[hidden],#shelf[hidden]{display:none!important}
.ch-extension h2,.ch-extension h3{font-family:"Songti TC","Noto Serif TC","PMingLiU",serif;margin:0 0 10px;line-height:1.35;color:#65465b;font-weight:700}
.ch-extension h2{font-size:clamp(21px,2.3vw,28px)}.ch-extension h3{font-size:clamp(18px,2vw,23px)}
.ch-exam-grid,.ch-lower{display:grid;gap:16px;align-items:stretch;min-width:0}
.ch-exam-grid{grid-template-columns:repeat(2,minmax(0,1fr));margin-bottom:16px}
.ch-lower{grid-template-columns:minmax(0,1fr) minmax(0,1.25fr)}
.ch-panel{min-width:0;background:#fff9ec;border:1px solid #cfb784;border-radius:20px;padding:clamp(15px,2.1vw,25px);box-shadow:0 8px 24px #25180e24}
.ch-exam-card{overflow:hidden;position:relative;padding-top:25px}.ch-exam-card:before{content:"";position:absolute;top:0;left:0;right:0;height:6px;background:linear-gradient(90deg,#a286ae,#d8bd84,#9874a1)}
.ch-exam-card p,.ch-wrong p{margin:4px 0 14px;color:#8b7668;font-size:15px}
.ch-exam-card .ch-exam-status{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;margin:14px 0}
.ch-exam-status div{padding:10px 5px;background:#f2e8d4;border-radius:10px;text-align:center;font-size:14px;color:#80674f}.ch-exam-status strong{display:block;color:#80674f;font-size:20px}
.ch-extension button{font-family:inherit;font-size:16px;line-height:1.3}
.ch-exam-card button{width:100%;background:#ece3d6;color:#978c7f;border:1px solid #d4c8b2;cursor:not-allowed;padding:12px}
.ch-wrong{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap}
.ch-wrong-main{display:flex;align-items:center;gap:14px;flex:1;min-width:160px}
.ch-wrong-icon{flex:none;width:58px;height:58px;display:grid;place-items:center;border-radius:14px;background:#eadfed;color:#795c85}
.ch-wrong-icon svg{width:31px;height:31px;stroke:currentColor;fill:none;stroke-width:1.8}
.ch-wrong p{margin-bottom:0}.ch-wrong button{white-space:nowrap;padding:10px 15px;background:#fbf2df}
.ch-badges{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,118px),1fr));gap:10px}
.ch-badges article{border:1px solid #d6c195;background:#f4ead7;padding:10px 7px;border-radius:12px;text-align:center;font-size:13px;line-height:1.5;min-width:0}
.ch-badges img{width:min(100%,84px);aspect-ratio:1;object-fit:contain;display:block;margin:0 auto 6px}
.ch-badges article strong{display:block;font-size:14px}.ch-badges .locked{color:#998e80;background:#f3eee5;border-color:#dcd3c2}.ch-badges .locked img{filter:grayscale(1);opacity:.45}
@media(max-width:900px){.ch-lower{grid-template-columns:minmax(0,1fr)}}
@media(max-width:520px){.ch-extension{width:calc(100% - 20px)!important;margin-top:12px!important}.ch-exam-grid{grid-template-columns:minmax(0,1fr)}.ch-badges{grid-template-columns:repeat(2,minmax(0,1fr))}.ch-panel{border-radius:15px}.ch-wrong-icon{width:46px;height:46px}}
`;document.head.append(css);
const ext=document.createElement('section');ext.className='ch-extension';shelf.after(ext);
function bar(p,label,cls='ch-progress'){return '<div class="'+cls+'"><i role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+p+'"><b style="width:'+p+'%"></b></i><span>'+label+'</span></div>'}
function examCard(n){return '<article class="ch-panel ch-exam-card"><h3>進階考卷 '+n+'</h3><div class="ch-exam-status"><div><strong>尚未開放</strong>狀態</div><div><strong>—</strong>歷史最高</div></div><button disabled>尚未開放</button></article>'}
function refresh(){W.reconcile();let rows=W.calculate(),a=W.get('wave-v5-chinese-achievements-v1').earned||{};
shelf.querySelectorAll('.shelf-book').forEach((b,i)=>{let r=rows[i];if(!r)return;let cover=b.querySelector('.ch-cover');if(!cover){let image=b.querySelector('img');cover=document.createElement('div');cover.className='ch-cover';if(image)cover.append(image);let title=document.createElement('span');title.className='ch-book-title';title.textContent=r.title;cover.append(title);b.replaceChildren(cover);let pct=document.createElement('span');pct.className='ch-book-percent';b.append(pct)}b.querySelector('.ch-cover .ch-book-title').textContent=r.percent+'%';b.querySelector('.ch-book-percent').textContent=r.title;b.setAttribute('aria-label',r.title+'，完成率 '+r.percent+'%')});
ext.hidden=shelf.hidden;if(!shelf.hidden){let errors=Object.keys(W.get('wave-v5-learning').errors||{}).length;
ext.innerHTML='<h2 style="color:#f8e8c8;margin:0 0 13px">進階考試區</h2><div class="ch-exam-grid">'+examCard('1')+examCard('2')+'</div><div class="ch-lower"><article class="ch-panel ch-wrong"><div class="ch-wrong-main"><div class="ch-wrong-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6"/></svg></div><div><h2>錯題練習區</h2><p>'+ (errors?'已收錄 '+errors+' 題，可再次練習。':'目前沒有錯題。答錯的題目會自動收錄到這裡。')+'</p></div></div><button id="chWrong">進入練習</button></article><article class="ch-panel"><h2>徽章成就收藏</h2><div class="ch-badges">'+rows.map(r=>'<article class="'+(a[r.n]?'':'locked')+'"><img alt="" src="badge-assets/s'+String(r.n).padStart(2,'0')+'.png"><strong>第'+r.n+'課・S</strong><div>'+(a[r.n]?'已解鎖':'題型練習滿分')+'</div></article>').join('')+'<article class="'+(a.ss?'':'locked')+'"><img alt="" src="badge-assets/ss.png"><strong>SS・花語知識大師</strong><div>兩份進階考卷皆100分<br>尚未開放</div></article></div></article></div>';ext.querySelector('#chWrong').onclick=()=>errorsRoom()}}
const origHome=home;home=function(){origHome();refresh();W.notice()};
const origShow=show;show=function(html){origShow(html);ext.hidden=true};
const origLesson=lesson;lesson=function(i){origLesson(i);let r=W.calculate()[i];page.querySelector('.lessonhead')?.insertAdjacentHTML('afterend',bar(r.percent,'本課完成率 '+r.percent+'%'));for(const b of page.querySelectorAll('.menu button')){let t=b.textContent,k=t.includes('生字')?'word':t.includes('句子')?'sentence':t.includes('成語')?'idiom':t.includes('閱讀')?'reading':t.includes('題型')?'exam':t.includes('標點')?'punctuation':null;if(k&&r.items[k]){let a=r.items[k],p=Math.floor(a.done/a.total*100);b.insertAdjacentHTML('beforeend',bar(p,a.done+' / '+a.total+' 已完成・'+p+'%'))}}W.notice()};
refresh();
})();
