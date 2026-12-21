// 以講義原圖的水彩筆觸搭配精確的程式繪圖。答案相關的數量、位置、刻度由程式控制。
const scienceArt={};
function art(name){if(!scienceArt[name]){let im=new Image();im.src='assets/'+name+'.png';scienceArt[name]=im}return scienceArt[name]}
function drawFigure(canvas,kind){
 const c=canvas.getContext('2d'),W=920,H=kind==='concentration'?350:kind==='indicator'?260:320;canvas.width=W*2;canvas.height=H*2;c.scale(2,2);c.lineJoin='round';c.lineCap='round';
 const ink='#605547',rim='#6f91a1',gold='#9d7649',cream='#fffcf3';c.textAlign='center';c.textBaseline='middle';c.font='20px "Songti TC", "PingFang TC", serif';
 const bg=c.createLinearGradient(0,0,W,H);bg.addColorStop(0,'#fffdf7');bg.addColorStop(.6,'#faf3df');bg.addColorStop(1,'#fffaf1');c.fillStyle=bg;c.fillRect(0,0,W,H);
 function path(fn,fill,stroke=ink,width=1.8){c.beginPath();fn(c);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}}
 function line(x,y,X,Y,color=ink,width=1.8){path(p=>{p.moveTo(x,y);p.lineTo(X,Y)},null,color,width)}
 function rect(x,y,w,h,fill,stroke=ink,width=1.5){path(p=>p.rect(x,y,w,h),fill,stroke,width)}
 function ellipse(x,y,rx,ry,fill,stroke=ink,width=1.5){path(p=>p.ellipse(x,y,rx,ry,0,0,Math.PI*2),fill,stroke,width)}
 function txt(s,x,y,size=20,color=ink){c.font='600 '+size+'px "Songti TC","PingFang TC",serif';c.fillStyle=color;c.fillText(s,x,y)}
 function gradient(x,y,X,Y,stops){let g=c.createLinearGradient(x,y,X,Y);stops.forEach(([a,b])=>g.addColorStop(a,b));return g}
 function shade(x,y,rx,ry){c.save();c.globalAlpha=.16;ellipse(x,y,rx,ry,'#856c4c',null);c.restore()}
 const water=(x,y,w)=>gradient(x,y,x+w,y,[[0,'#93c5d8bb'],[.1,'#d4f0f5cc'],[.26,'#85bfdcaa'],[.61,'#b9e3efa0'],[.9,'#6caecaaa'],[1,'#b8e1eed0']]);
 const glass=(x,y,w)=>gradient(x,y,x+w,y,[[0,'#a6c9d5aa'],[.09,'#f7fcffdf'],[.18,'#c3e5ef5a'],[.56,'#ffffff17'],[.84,'#fbffffad'],[.94,'#85b0c8aa'],[1,'#e4f5f9b0']]);
 function arrow(x,y,X,Y,color='#4d7758'){line(x,y,X,Y,color,3.5);let a=Math.atan2(Y-y,X-x);path(p=>{p.moveTo(X,Y);p.lineTo(X-14*Math.cos(a-.55),Y-14*Math.sin(a-.55));p.lineTo(X-14*Math.cos(a+.55),Y-14*Math.sin(a+.55));p.closePath()},color,null)}
 function beaker(x,y,w,h,level=.66,n=0){let cy=y+h-level*h;shade(x+w/2,y+h+7,w*.58,9);
  path(p=>{p.moveTo(x,y);p.lineTo(x+5,y+h-9);p.quadraticCurveTo(x+w/2,y+h+9,x+w-5,y+h-9);p.lineTo(x+w,y);p.closePath()},glass(x,y,w),rim,2);
  path(p=>{p.moveTo(x+4,cy);p.lineTo(x+7,y+h-10);p.quadraticCurveTo(x+w/2,y+h+3,x+w-7,y+h-10);p.lineTo(x+w-4,cy);p.closePath()},water(x,y,w),null);
  ellipse(x+w/2,cy,w/2-4,7,'#9dccdf80','#72b4c8',1);
  for(let i=0;i<n;i++){let xx=x+17+(i%4)*(w-34)/3,yy=y+h-14-Math.floor(i/4)*17;
    path(p=>{p.moveTo(xx-6,yy-5);p.lineTo(xx+4,yy-7);p.lineTo(xx+7,yy+3);p.lineTo(xx-2,yy+6);p.closePath()},'#e0ba78','#a97d40',1);line(xx-3,yy-3,xx+2,yy-4,'#fff1c7',1.4)}
  ellipse(x+w/2,y,w/2,9,'#f3fcff50',rim,2);line(x+13,y+14,x+17,y+h-23,'#ffffffc9',4);line(x+w-12,y+16,x+w-15,y+h-20,'#517e9940',2)
 }
 function basin(x,y,w,h){shade(x+w/2,y+h+7,w*.52,10);rect(x,y,w,h,glass(x,y,w),rim,2);rect(x+4,y+h*.24,w-8,h*.76-4,water(x,y,w),null);ellipse(x+w/2,y+h*.24,w/2-7,6,'#a9d4df50','#72a6ba',1);line(x+8,y+8,x+8,y+h-8,'#fff',4);line(x+w-8,y+8,x+w-8,y+h-8,'#b5d9dd',3)}
 function cup(x,y,w,h,paper=false){path(p=>{p.moveTo(x,y+h);p.lineTo(x+w*.16,y+5);p.quadraticCurveTo(x+w*.5,y-7,x+w*.84,y+5);p.lineTo(x+w,y+h);p.closePath()},glass(x,y,w),rim,2.4);ellipse(x+w*.5,y+h,w*.5,7,'#ffffff20',rim,1.5);ellipse(x+w*.5,y+5,w*.34,6,'#e8f6fa84',rim,1.5);line(x+w*.19,y+16,x+w*.09,y+h-12,'#fff',4);if(paper){path(p=>{p.moveTo(x+w*.29,y+13);p.lineTo(x+w*.38,y+7);p.lineTo(x+w*.51,y+13);p.lineTo(x+w*.68,y+10);p.lineTo(x+w*.74,y+29);p.lineTo(x+w*.62,y+37);p.lineTo(x+w*.48,y+29);p.lineTo(x+w*.36,y+36);p.closePath()},'#fff8e7','#b3a68e',1.6);line(x+w*.4,y+13,x+w*.48,y+29,'#c9bca7');line(x+w*.51,y+13,x+w*.62,y+37,'#c9bca7')}}
 function syringe(x,y,w,volume,vertical=false,liquid=false,plug=false){c.save();c.translate(x,y);if(vertical)c.rotate(Math.PI/2);let p=w-volume;shade(w*.5,31,w*.58,6);rect(-12,-26,w+15,52,glass(0,-26,w),rim,2);
  if(liquid)rect(p+4,-22,volume-5,44,water(p,-22,volume),null);
  else rect(p+4,-22,volume-5,44,'#f7fcff48',null);
  rect(p-7,-24,13,48,gradient(p-7,0,p+6,0,[[0,'#2d3334'],[.45,'#828581'],[1,'#3d4448']]),'#3b464c',1);
  rect(p-73,-6,66,12,glass(p-73,-6,66),rim,1.4);rect(p-79,-21,8,42,'#d4e3e7',rim,1.6);
  rect(-12,-33,8,66,'#d5e7ed',rim,1.4);rect(w,-9,25,18,'#e6f1f3',rim,1.6);
  for(let i=14;i<w-7;i+=14)line(i,-24,i,-(i%28===0?10:16),'#566b72',1.5);
  line(2,19,w-6,19,'#ffffffd0',3);
  if(plug)rect(w+25,-18,27,36,gradient(w+25,0,w+52,0,[[0,'#c88f62'],[.5,'#edbf8a'],[1,'#9b684a']]),'#9d704c',1.8);
  c.restore()
 }
 function source(name,src,dest){if(typeof Image==='undefined')return false;let im=art(name);if(!im.complete||!im.naturalWidth){im.addEventListener('load',()=>{if(canvas.isConnected)drawFigure(canvas,kind)},{once:true});return false}const k=im.naturalWidth/800;c.drawImage(im,src[0]*k,src[1]*k,src[2]*k,src[3]*k,...dest);return true}
 if(kind==='concentration'||kind==='sediment'){
  let ns=kind==='concentration'?[4,2,5,3]:[4,8,6,0];
  ns.forEach((n,i)=>{let x=68+i*220;let label=(kind==='concentration'?['①','②','③','④']:['ㄅ','ㄆ','ㄇ','ㄈ'])[i];
   if(kind==='concentration'){// 已溶解的砂糖不能畫成杯底沉澱；以杯外加入量作比較。
    if(!source('exam-watercolor',[620,44,162,187],[x,101,150,174]))beaker(x,115,150,130,.66);
    for(let j=0;j<n;j++){let xx=x+75+(j-(n-1)/2)*24;ellipse(xx,54,9,5,'#e5bf79','#a77a45',1.2);ellipse(xx,52,6,2,'#f3d49f',null)}
    txt('加入 '+n+' 平匙',x+75,79,18);txt(label,x+75,289,25);
   }else{if(source('exam-watercolor',[620,44,162,187],[x,43,150,210])){for(let j=0;j<n;j++){let xx=x+34+(j%4)*27,yy=231-Math.floor(j/4)*18;path(p=>{p.moveTo(xx-6,yy-5);p.lineTo(xx+4,yy-7);p.lineTo(xx+7,yy+3);p.lineTo(xx-2,yy+6);p.closePath()},'#d7ac6b','#9e763c',1.3);line(xx-3,yy-3,xx+2,yy-4,'#fff1c7',1.4)}}else beaker(x,65,150,182,.67,n);txt(label,x+75,281,25)}
  });
 }else if(kind==='cylinder'){
  let x=380,y=24,w=96,h=256;shade(x+w/2,292,70,9);ellipse(x+w/2,285,63,9,'#c6dfe6','#7297a6');
  rect(x,y,w,h,glass(x,y,w),rim,2);let mid=148;path(p=>{p.moveTo(x+3,mid-11);p.quadraticCurveTo(x+w/2,mid+11,x+w-3,mid-11);p.lineTo(x+w-3,y+h-3);p.lineTo(x+3,y+h-3);p.closePath()},water(x,y,w),null);
  path(p=>{p.moveTo(x+3,mid-11);p.quadraticCurveTo(x+w/2,mid+11,x+w-3,mid-11)},null,'#629bad',2.4);
  ellipse(x+w/2,y,w/2,7,'#f4fbfc80',rim);for(let i=0;i<=10;i++){let yy=28+i*24;line(x+2,yy,x+2+(i%2===0?30:14),yy,'#415d66');if(i%2===0)txt(50-i*5,x-25,yy,17)}txt('mL',x-24,13,15);
  [75,148,226].forEach((yy,i)=>{c.setLineDash([5,6]);line(610,yy,x+w/2,148,'#8d806a',1.5);c.setLineDash([]);path(p=>{p.moveTo(610,yy);p.quadraticCurveTo(631,yy-14,652,yy);p.quadraticCurveTo(631,yy+13,610,yy)},'#fffdf7','#6d5846',1.6);ellipse(629,yy,6,7,'#705440','#58483e');txt(['A','B','C'][i],684,yy,23)})
 }else if(kind==='flags'){
  const drawn=source('air-2',[425,150,77,98],[165,40,190,230])&source('air-2',[592,150,110,99],[535,40,235,230]);
  if(!drawn){[200,570].forEach((x,i)=>{shade(x,254,60,8);line(x,50,x,250,gold,5);ellipse(x,47,8,8,'#dfb46d',gold);path(p=>{p.moveTo(x,66);if(!i){p.bezierCurveTo(x+55,70,x+100,100,x+150,150);p.quadraticCurveTo(x+90,150,x,123)}else{p.bezierCurveTo(x+50,49,x+98,75,x+150,58);p.lineTo(x+150,115);p.bezierCurveTo(x+100,135,x+50,106,x,123)}p.closePath()},gradient(x,65,x+150,130,[[0,'#ba5854'],[.45,'#de8c7b'],[1,'#a84747']]),'#98564c',2)})}
  txt('A',260,289,25);txt('B',640,289,25)
 }else if(kind==='force'){[100,125,72,40].forEach((v,i)=>{let x=130+i*220;syringe(x,58,174,v,true,false,true);txt(['①','②','③','④'][i],x,292,24)})}
 else if(kind==='syringe'){syringe(330,145,315,184,false,false,true);arrow(142,145,245,145);txt('空氣',565,218);txt('堵住出口',681,218)}
 else if(kind==='paper'){[88,232].forEach((y,i)=>{syringe(230,y,252,139,false,i===1);txt(i?'水':'空氣',435,y+43,18);shade(697,y+46,59,9);path(p=>{p.moveTo(665,y-43);p.lineTo(745,y-43);p.lineTo(745,y+42);p.lineTo(665,y+42);p.closePath()},gradient(665,y,745,y,[[0,'#eadbbd'],[.35,'#fff9e7'],[1,'#e4d0a9']]),'#99856d',2);path(p=>{p.moveTo(665,y+42);p.lineTo(745,y+42);p.lineTo(764,y+51);p.lineTo(684,y+51);p.closePath()},'#ded0b2','#a79578');txt(['A','B'][i],705,y,24)})}
 else if(kind==='cup'){if(!source('exam-watercolor',[293,70,288,151],[213,168,494,140]))basin(213,186,494,116);if(!source('air-1',[24,337,85,130],[395,16,130,155]))cup(395,18,130,148,true);arrow(558,78,558,166)}
 else if(kind==='float'){basin(115,47,570,235);let x=300,y=105,w=202,h=151;
  // 杯內空氣區需與杯外水區分，四條線為候選位置而非真實球體。
  path(p=>{p.moveTo(x,y+h);p.lineTo(x+w*.16,y+3);p.lineTo(x+w*.84,y+3);p.lineTo(x+w,y+h);p.closePath()},'#fffcf0',null);
  cup(x,y,w,h);ellipse(x+w/2,y+3,6,4,'#564e42',null);txt('杯底小孔',x+w/2,29,18);
  [103,126,194,252].forEach((yy,i)=>{line(510,yy,718,yy,'#846f58',1.6);txt(['ㄅ','ㄆ','ㄇ','ㄈ'][i],750,yy,22);if(i)ellipse(x+w/2,yy,8,8,'#fefefa','#937e60',1.5)})
 }else if(kind==='bag'){if(!source('exam-watercolor',[293,70,288,151],[175,125,570,177]))basin(175,130,570,165);let x=460;
  path(p=>{p.moveTo(x-17,193);p.bezierCurveTo(x-85,160,x-147,131,x-141,69);p.bezierCurveTo(x-132,6,x+120,-6,x+137,71);p.bezierCurveTo(x+150,126,x+73,160,x+12,193);p.closePath()},glass(310,30,300),'#7f9dad',2);
  path(p=>{p.moveTo(x-17,193);p.lineTo(x-12,210);p.lineTo(x+12,210);p.lineTo(x+12,193)},'#dcebf0a0','#7f9dad',1.5);
  line(x-107,66,x-75,109,'#fff',4);line(x+112,55,x+77,127,'#fff',4);line(x-55,145,x-17,193,'#99b4c0',1.6);line(x+70,142,x+12,193,'#99b4c0',1.6);
  // 箭頭只表示擠壓方向，不標示各選項答案。
  arrow(263,75,321,75);arrow(657,75,600,75);[0,1,2,3].forEach(i=>{let xx=482+i*16,yy=222-i*6;ellipse(xx,yy,6+i*2,6+i*2,'#def4f980','#8abaca',1.5);ellipse(xx-2,yy-2,2,2,'#fff',null)});
 }else if(kind==='indicator'){if(source('kitchen-5',[602,82,174,94],[253,16,414,224]))return;beaker(169,100,150,130,.6);txt('待測水溶液',244,258,21);c.save();c.translate(285,46);c.rotate(.50);rect(-13,-83,26,105,glass(-13,-83,26),rim,1.8);ellipse(0,-85,19,28,'#8c689e','#76567f');path(p=>{p.moveTo(-8,22);p.lineTo(0,49);p.lineTo(8,22);p.closePath()},'#a67aaf',rim,1.2);c.restore();ellipse(261,107,5,8,'#9771b1',null);txt('紫色高麗菜汁',440,48,20)}
}
