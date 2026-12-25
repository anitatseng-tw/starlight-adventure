(()=>{
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const frac=(n,d)=>'<span class="fr-fraction" aria-label="'+esc(d)+'分之'+esc(n)+'"><span>'+esc(n)+'</span><span>'+esc(d)+'</span></span>';
const fmt=s=>esc(s).replace(/(\d+)\/(\d+)/g,(_,n,d)=>frac(n,d)).replace(/\n/g,'<br>');
const specs={pizza:[0,0,'披薩'],cake:[1,0,'蛋糕'],chocolate:[2,0,'巧克力'],egg:[0,1,'雞蛋'],pudding:[1,1,'布丁'],pastry:[2,1,'蛋黃酥'],milk:[0,2,'牛奶杯'],cup:[1,2,'空杯'],tray:[2,2,'禮盒']};
let artAvailable=false;
const base=document.currentScript?.src?.replace(/[^/]+(?:\?.*)?$/,'')||'';
const sprite=base+'fraction-items.png';
const old={carton:[860,45,250,340,1983,793,'鮮乳盒','capacity-items.png'],juice:[1260,35,250,355,1983,793,'果汁盒','capacity-items.png'],candy:[870,535,470,255,1774,887,'糖果','share-items.png'],bread:[1330,65,444,350,1774,887,'麵包','share-items.png']};
function oldArt(item){let [x,y,w,h,W,H,label,src]=old[item];return '<span class="fr-old-art" role="img" aria-label="'+label+'" style="aspect-ratio:'+w+'/'+h+';background-image:url('+base+src+');background-size:'+W/w*100+'% '+H/h*100+'%;background-position:'+x/(W-w)*100+'% '+y/(H-h)*100+'%"></span>'}

function art(item){if(old[item])return oldArt(item);let [x,y,label]=specs[item]||specs.chocolate;return '<span class="fr-art fr-art-'+item+'" role="img" aria-label="'+label+'" style="--x:'+x*50+'%;--y:'+y*50+'%"><span class="fr-art-fallback">'+label+'</span></span>'}
function polygon(points,i,filled,interactive,color){return '<polygon points="'+points+'" fill="'+(filled?color:'#fffaf0')+'" stroke="#78694f" stroke-width="1.4" stroke-linejoin="round" '+(interactive?'data-cell="'+i+'" role="button" tabindex="0" aria-label="第 '+(i+1)+' 份" aria-pressed="'+filled+'"':'')+'/>'}
let diagramSerial=0;
function diagram(v,selected=null,interactive=false){
 const n=v.total,ids=selected??v.indices??Array.from({length:v.count||0},(_,i)=>i),color=v.color||'#9bbfb0',on=i=>ids.includes(i),cells=[];let w=240,h=240;
 if(v.shape==='circle'||v.shape==='pizza'){
  const r=105,c=120;let tex='fr-pizza-'+(++diagramSerial);if(v.shape==='pizza')cells.push('<defs><pattern id="'+tex+'" patternUnits="userSpaceOnUse" width="240" height="240"><image href="'+esc(sprite)+'" x="-5" y="-11" width="722" height="722"/></pattern></defs>');for(let i=0;i<n;i++){let a=i*2*Math.PI/n-Math.PI/2,b=(i+1)*2*Math.PI/n-Math.PI/2;let p='M '+c+' '+c+' L '+(c+r*Math.cos(a))+' '+(c+r*Math.sin(a))+' A '+r+' '+r+' 0 '+(n===1?1:0)+' 1 '+(c+r*Math.cos(b))+' '+(c+r*Math.sin(b))+' Z';cells.push('<path d="'+p+'" fill="'+(on(i)?(v.shape==='pizza'?'url(#'+tex+')':color):'#fffaf0')+'" stroke="#78694f" stroke-width="1.4" '+(interactive?'data-cell="'+i+'" role="button" tabindex="0" aria-label="第 '+(i+1)+' 份" aria-pressed="'+on(i)+'"':'')+'/>')}
 }else if(v.shape==='cake'){
 // Each equally wide slice uses its exact portion of the existing cake illustration.
 const serial=++diagramSerial, A=t=>[450+279*t,207-120*t], B=t=>[537+274*t,253-118*t], C=t=>[537+274*t,379-122*t], D=t=>[450+279*t,330-120*t];
 const pts=arr=>arr.map(p=>p.map(x=>x.toFixed(2)).join(',')).join(' ');
 let defs=[],parts=[];
 for(let i=0;i<n;i++){
  let a=i/n,b=(i+1)/n,top=pts([A(a),A(b),B(b),B(a)]),front=pts([B(a),B(b),C(b),C(a)]),side=pts([A(a),B(a),C(a),D(a)]),id='fr-cake-'+serial+'-'+i,filled=on(i);
  let polys=(i===0?[side]:[]).concat([top,front]);
  if(filled)defs.push('<clipPath id="'+id+'">'+polys.map(p=>'<polygon points="'+p+'"/>').join('')+'</clipPath>');
  parts.push('<g data-food-slice="'+i+'" data-filled="'+filled+'">'+polys.map((p,j)=>'<polygon points="'+p+'" fill="'+(filled?(j===polys.length-2?'#ad6d3b':'#efc875'):'#fffaf0')+'" stroke="none"/>').join('')+(filled?'<image href="'+esc(sprite)+'" width="1254" height="1254" clip-path="url(#'+id+')"/>':'')+polys.map(p=>'<polygon points="'+p+'" fill="none" stroke="'+(filled?'#805c3a':'#b6a387')+'" stroke-width="'+(filled?'2.1':'1.8')+'" '+(!filled?'stroke-dasharray="6 4"':'')+' stroke-linejoin="round"/>').join('')+'</g>');
 }
 return '<svg class="fr-diagram fr-cake-diagram" viewBox="431 70 400 325" role="img" aria-label="平分的蛋糕，實物與空白位置"><defs>'+defs.join('')+'</defs>'+parts.join('')+'</svg>';
}else if(v.shape==='paper'){

  const pts=[[12,12],[120,12],[228,12],[228,120],[228,228],[120,228],[12,228],[12,120]];
  for(let i=0;i<8;i++)cells.push(polygon('120,120 '+pts[i].join(',')+' '+pts[(i+1)%8].join(','),i,on(i),interactive,color));
 }else if(v.shape==='triangle'){
  let k=0;const p=(r,c)=>[120-r*34+c*68,15+r*59].join(',');
  for(let r=0;r<3;r++){for(let c=0;c<=r;c++){cells.push(polygon([p(r,c),p(r+1,c),p(r+1,c+1)].join(' '),k,on(k),interactive,color));k++;if(c<r){cells.push(polygon([p(r,c),p(r,c+1),p(r+1,c+1)].join(' '),k,on(k),interactive,color));k++}}}
  h=205;
 }else{
  let pos=[],size=42,cols=4;
  if(v.shape==='arch'){cols=6;pos=[[1,0],[2,0],[3,0],[4,0],[1,1],[4,1],[0,2],[1,2],[4,2],[5,2]];}
  else if(v.shape==='cross'){cols=3;pos=[[1,0],[0,1],[1,1],[2,1],[1,2]];}
  else if(v.shape==='strip'||v.shape==='cake'){cols=n;size=34;pos=Array.from({length:n},(_,i)=>[i,0]);}
  else{cols=n===9?3:4;pos=Array.from({length:n},(_,i)=>[i%cols,Math.floor(i/cols)]);}
  w=cols*size+16;h=(Math.max(...pos.map(p=>p[1]))+1)*size+16;
  if(v.shape==='cake')h=94;
  pos.forEach(([x,y],i)=>{let xx=x*size+8,yy=y*size+8,hh=v.shape==='cake'?78:size;cells.push(polygon([xx+','+yy,(xx+size)+','+yy,(xx+size)+','+(yy+hh),xx+','+(yy+hh)].join(' '),i,on(i)||(v.shape==='cake'&&selected===null),interactive,v.shape==='cake'?'#d5a374':color))});
 }
 const wide=['strip','cake'].includes(v.shape);
 return '<svg class="fr-diagram '+(wide?'fr-wide':'')+'" viewBox="0 0 '+w+' '+h+'" '+(interactive?'aria-label="點選圖形上色"':'role="img" aria-label="分數圖形"')+'>'+cells.join('')+'</svg>';
}
function equal(){return '<div class="fr-equal-pair">'+[true,false].map((v,i)=>'<div><svg viewBox="0 0 130 130" class="fr-diagram" role="img" aria-label="圖 '+(i?'B':'A')+'"><rect x="10" y="10" width="110" height="110" fill="#e8c990" stroke="#75674b" stroke-width="2"/><path d="M'+(v?65:45)+' 10V120 M10 '+(v?65:85)+'H120" stroke="#75674b" stroke-width="2"/></svg><b>'+ (i?'B':'A')+'</b></div>').join('')+'</div>'}
function box(v,selected=null,interactive=false){let cols=v.total===9?3:v.total===15?5:v.total===10?5:6;let ids=selected??v.indices??Array.from({length:v.count??v.total},(_,i)=>i);return '<div class="fr-box" style="--cols:'+cols+'">'+Array.from({length:v.total},(_,i)=>{let has=ids.includes(i),inside=has?art(v.item):'<span class="fr-empty"></span>';return interactive?'<button class="fr-slot" data-boxcell="'+i+'" aria-label="第 '+(i+1)+' 格'+(has?'有物品':'空格')+'" aria-pressed="'+has+'">'+inside+'</button>':'<div class="fr-slot" aria-label="'+(has?(specs[v.item]?.[2]||old[v.item]?.[6]||'物品'):'空格')+'">'+inside+'</div>'}).join('')+'</div>'}
function visual(v,selected=null,interactive=false){if(!v)return '';let x='';if(v.kind==='shape'){x=diagram(v,selected,interactive)}else if(v.kind==='box'){x=box(v,selected,interactive);if(v.taken)x='<div class="fr-food-caption">盒內剩下的布丁</div>'+x+'<div class="fr-food-caption">拿出的布丁</div><div class="fr-taken">'+Array.from({length:v.taken},()=>art(v.item)).join('')+'</div>';}else if(v.kind==='ribbon')x='<div class="fr-ribbon">'+v.groups.flatMap(([name,n,c])=>Array.from({length:n},()=>'<span style="background:'+c+'" aria-label="'+name+'"></span>')).join('')+'</div>';else if(v.kind==='equal')x=equal();else if(v.kind==='cups')x='<div class="fr-cups">'+art('carton')+Array.from({length:v.total},(_,i)=>art(i<(v.count??v.total)?'milk':'cup')).join('')+'</div>';return '<div class="fr-visual">'+x+(v.caption?'<div class="fr-food-caption">'+esc(v.caption)+'</div>':'')+'</div>'}
function decorate(root){
 root.querySelectorAll('[data-fr-note]').forEach(e=>{switch(e.dataset.frNote){case'equal':e.innerHTML=equal()+'<div class="fr-equal-pair fr-equal-label"><b>✓ 平分成 4 份，每一份一樣大</b><b>× 雖有 4 份，卻大小不一</b></div>';break;case'names':e.innerHTML='<div class="fr-name-demo">'+frac(3,8)+'<div><b>← 分子：取了其中 3 份</b><br><b>← 分母：平分成 8 份</b><p>讀作：八分之三</p></div></div>';break;case'box':e.innerHTML=visual({kind:'box',item:'chocolate',total:10,count:4})+'<p class="fr-center">圖中有 4 顆，是 '+frac(4,10)+' 盒。</p>';break;case'milk':e.innerHTML=visual({kind:'cups',total:5,count:5})+'<p class="fr-center">一瓶牛奶平均倒成 5 杯，每杯是 '+frac(1,5)+' 瓶。</p>';break;case'accumulate':e.innerHTML='<div class="fr-accum-notes">'+[1,3,6].map(n=>'<div>'+diagram({shape:'pizza',total:6,count:n})+'<p>'+frac(n,6)+(n===6?' = 1':'')+'</p></div>').join('')+'</div>';break}});
 // Format plain fraction labels inside note paragraphs, excluding generated components.
 root.querySelectorAll('p,.rule').forEach(e=>{if(!e.children.length&&/\d+\/\d+/.test(e.textContent))e.innerHTML=fmt(e.textContent)});
}
if(typeof Image!=='undefined'){let test=new Image();test.onload=()=>{artAvailable=true;document.documentElement.classList.add('fr-art-ready')};test.src=sprite;}
window.FRACTIONS_VISUALS={esc,fmt,frac,diagram,box,visual,art,decorate};
})();
