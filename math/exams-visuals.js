(()=>{
const F=FRACTIONS_VISUALS,V=CAPACITY_VISUALS,svg=(w,h,s)=>'<svg class="exam-svg" viewBox="0 0 '+w+' '+h+'" role="img" aria-label="題目圖示">'+s+'</svg>',line=(x,y,a,b,c='#645c51',w=2)=>'<line x1="'+x+'" y1="'+y+'" x2="'+a+'" y2="'+b+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round"/>',circle=(x,y,r,fill='none',stroke='#6c857d')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="2"/>',label=(x,y,s)=>'<text x="'+x+'" y="'+y+'" font-size="15" text-anchor="middle" fill="#514c43">'+s+'</text>',rect=(x,y,w,h,f='none')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+f+'" stroke="#75694e" stroke-width="2"/>',shape=(shape,total,indices)=>F.diagram({shape,total,indices,color:'#709c9f'}),box=(item,total)=>F.visual({kind:'box',item,total,count:total});
function angle(x,y,deg,l=64,name='',rot=0){let t=rot*Math.PI/180,a=(rot+deg)*Math.PI/180,pt=(q,r)=>[x+r*Math.cos(q),y-r*Math.sin(q)],p=pt(t,l),b=pt(a,l),c=pt(t,17),d=pt(a,17);let m=line(x,y,...p)+line(x,y,...b);if(deg===90){let e=[c[0]+d[0]-x,c[1]+d[1]-y];m+=line(...c,...e)+line(...e,...d)}else m+='<path d="M'+c.join(' ')+' A17 17 0 0 0 '+d.join(' ')+'" fill="none" stroke="#a5835c" stroke-width="2"/>';return m+(name?label(x,y+27,name):'')}
function clock(x,y,a,b){let h=circle(x,y,49,'#fff8e5');for(let n=1;n<=12;n++){let t=n*Math.PI/6;h+=label(x+37*Math.sin(t),y-37*Math.cos(t)+5,n)}[a,b].forEach((n,i)=>{let t=n*Math.PI/6;h+=line(x,y,x+28*Math.sin(t),y-28*Math.cos(t),i?'#526c85':'#9d6a56',3)});return h+circle(x,y,2,'#554c40')}
function visual(k){
if(!k)return '';
switch(k){
case'pie12':return shape('circle',12,[5,6,7,8,9,10,11]);
case'grid10':return svg(244,102,Array.from({length:10},(_,i)=>rect(12+i%5*44,7+Math.floor(i/5)*44,44,44,[1,2,5,6,7].includes(i)?'#709c9f':'#fffaf0')).join(''));
case'strip14':return shape('strip',14,[0,1,2,3,4,5,6,7,8]);
case'square8':return shape('paper',8,[0,1,2,3,4]);
case'dots12':return svg(220,160,Array.from({length:12},(_,i)=>circle(30+i%4*52,30+Math.floor(i/4)*50,15,[0,1,4,5,8].includes(i)?'#709c9f':'#fffcf2','#75694e')).join(''));
case'triangle9':return '<div style="transform:rotate(180deg)">'+shape('triangle',9,[4,6,8])+'</div>';
case'eggs':return box('egg',12);
case'candies':return '<div class="exam-items">'+Array.from({length:20},()=>F.art('candy')).join('')+'</div>';
case'marbles':return svg(280,148,Array.from({length:32},(_,i)=>circle(18+i%8*34,19+Math.floor(i/8)*35,13,'#96b8ba','#567d83')).join(''));
case'pizzas':return '<div class="exam-pizzas">'+Array.from({length:3},()=>shape('pizza',6,[0,1,2,3,4,5])).join('')+'</div>';
case'water23':case'water17':case'water0':return '<div class="exam-gauges">'+({water23:[1000,1000,300],water17:[1000,700],water0:[0]}[k]).map(n=>V.gauge(1000,n)).join('')+'</div>';
case'drinks':return '<div class="exam-drinks">'+[['juice','果汁','580 ml × 6 瓶'],['teapot','紅茶','300 ml × 8 瓶'],['bucket','豆漿','9 L × 1 桶']].map(([k,n,t])=>'<figure>'+V.icon(k)+'<figcaption>'+n+'<br>'+t+'</figcaption></figure>').join('')+'</div>';
case'clocks':return svg(310,145,clock(80,62,9,12)+clock(230,62,11,4)+label(80,135,'左')+label(230,135,'右'));
case'angle1':case'angle3':case'angle4':{let ds={angle1:[58,17],angle3:[42,115],angle4:[81,43]}[k];return svg(330,135,angle(85,90,ds[0])+angle(240,90,ds[1])+label(105,125,'左')+label(260,125,'右'))}
case'sixangles':return svg(445,265,[40,30,90,130,90,117].map((d,i)=>angle(60+i%3*148,82+Math.floor(i/3)*130,d,64,'ABCDEF'[i])).join(''));
case'nested':return svg(330,235,circle(155,116,96,'#dfe9df')+circle(203,116,48,'#fff9e8')+line(59,116,251,116)+[59,155,203,251].map((x,i)=>circle(x,116,2.8,'#554c40')+label(x,102,labels[i])).join('')+label(155,143,'16 cm'));
case'quad':return svg(260,210,'<polygon points="67,57 169,15 232,168 21,177" fill="#e0e9da" stroke="#6d7863" stroke-width="2"/>'+label(80,78,'ㄅ')+label(158,45,'ㄆ')+label(204,143,'ㄇ')+label(45,158,'ㄈ'));
case'xrect':return svg(300,170,rect(25,20,250,125,'#fff9e8')+line(25,20,275,145)+line(25,145,275,20));
case'twoCircles':return svg(300,230,circle(150,115,100,'#edf2e4')+circle(100,115,50,'#fff9ee')+circle(200,115,50,'#fff9ee')+line(50,115,250,115)+circle(100,115,2,'#564c40')+label(75,102,'5 cm'));
case'fourCircles':return svg(260,260,rect(30,30,200,200)+[80,180].flatMap(x=>[80,180].map(y=>circle(x,y,50,'#dee9df'))).join('')+label(130,20,'60 cm')+label(16,133,'60'));
case'scraps':return svg(340,240,[30,105,65,140].map((d,i)=>{let x=75+i%2*160,y=100+Math.floor(i/2)*110,t=d*Math.PI/180,b=[x+70*Math.cos(t),y-70*Math.sin(t)];return '<polygon points="'+x+','+y+' '+(x+65)+','+y+' '+(x+53)+','+(y-20)+' '+b.join(',')+'" fill="#e8cba5" stroke="#846a4b" stroke-width="2"/>'+angle(x,y,d,65,'ㄅㄆㄇㄈ'[i])}).join(''));
default:return '';
}}
const labels=['ㄅ','ㄆ','ㄇ','ㄈ'];window.MATH_EXAM_VISUAL=visual;
})();
