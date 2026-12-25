(()=>{
const choice=(options,answer,label='答案')=>({type:'choice',options,answer,label}),num=(answer,label='答案')=>({type:'number',answer:String(answer),label}),level=(answer,max=1000,count=1)=>({type:'level',answer,max,count}),expr=(a,b,op)=>({type:'expr',a,b,op,label:'列式'}),vert=(a,b,op)=>({type:'vertical',a,b,op,label:'直式計算'}),multi=(options,answer)=>({type:'multi',options,answer,label:'勾選所有可能的答案'});
const q=(prompt,fields,visual)=>({prompt,fields,visual});
const lessons=[
{title:'認識容量與刻度',lead:'容量是容器最多能裝多少；液量是現在裝了多少。',body:`<div class="cap-rule">公升（L）與毫升（ml）都是容量單位。</div><div data-cap="objects"></div><h3>先看刻度，再看水面！</h3><div data-cap="gauges"></div><p>1 公升量杯每一小格是 100 ml；50 ml 量筒每一小格是 5 ml。量水時，視線要和水面一樣高。</p>`,questions:[
q('保溫杯大約裝 600（　）的水。',[choice(['L','ml'],'ml')],'thermos'),q('水桶大約裝 5（　）的水。',[choice(['L','ml'],'L')],'bucket'),q('看量杯，現在有多少毫升？',[num(600,'ml')],'read600'),q('看量筒，現在有多少毫升？',[num(35,'ml')],'read35'),q('將水位調至 800 ml。',[level(800)])]},
{title:'容量換算',lead:'每滿 1000 毫升，就可以換成 1 公升。',body:`<div class="cap-rule">1 L = 1000 ml</div><div data-cap="exchange"></div><section class="cap-conversion-example"><h3>例題：4 公升 75 毫升是幾毫升？</h3><p><strong>先換算公升：</strong>4 L = 4000 ml。</p><p><strong>再填入定位板：</strong>毫升有三格，75 ml 的百位補 0，寫成 075。</p><div data-cap="board"></div><p class="cap-conversion-caption">4000 ml ＋ 75 ml = 4075 ml</p><p>所以 4 公升 75 毫升 = 4075 毫升，不是 475 毫升。</p></section><section class="cap-conversion-example"><h3>反過來換算：8075 毫升是幾公升幾毫升？</h3><p>8075 ml 可以分成 8000 ml 和 75 ml。8000 ml = 8 L。</p><p class="cap-conversion-caption">8075 ml = 8 L 75 ml</p></section><h3>看清楚 9、90、900 的不同位置</h3><div class="cap-rule">9 L 9 ml = 9009 ml<br>9 L 90 ml = 9090 ml<br>9 L 900 ml = 9900 ml</div>`,questions:[
q('3 L = 幾 ml？',[num(3000,'ml')]),q('4 L 75 ml = 幾 ml？',[num(4075,'ml')]),q('7 L 9 ml = 幾 ml？',[num(7009,'ml')]),q('8075 ml = 幾 L 幾 ml？',[num(8,'L'),num(75,'ml')]),q('2500 ml = 幾 L 幾 ml？',[num(2,'L'),num(500,'ml')])]},
{title:'容量大小比較',lead:'不要只看數字大小，也不要只看瓶子的外形。',body:`<div class="cap-rule">先換成相同單位，再比較！</div><div data-cap="compare"></div><p>2 L 700 ml = 2700 ml，所以比 1900 ml 多。</p><p>同樣都是公升和毫升時，先比公升；公升相同再比毫升。</p><div class="cap-rule">3 L 400 ml ＜ 3 L 600 ml</div>`,questions:[
q('4 L　□　5 L',[choice(['＞','＜','＝'],'＜')]),q('6 L　□　4 L 80 ml',[choice(['＞','＜','＝'],'＞')]),q('3 L 50 ml　□　3005 ml',[choice(['＞','＜','＝'],'＞')]),q('7000 ml　□　7 L',[choice(['＞','＜','＝'],'＝')]),q('4 L 400 ml　□　4 L 700 ml',[choice(['＞','＜','＝'],'＜')])]},
{title:'容量加減法',lead:'先統一單位，再計算。公升和毫升各自對齊。',body:`<div class="cap-rule">滿 1000 ml 就進 1 L；不夠減時，借 1 L 換成 1000 ml。</div><div data-cap="arithmetic"></div><p>也可以先換成毫升，做完一般加減法，再把答案換成公升和毫升。</p><div class="cap-rule">2800 + 750 = 3550 ml = 3 L 550 ml<br>3200 − 750 = 2450 ml = 2 L 450 ml</div>`,questions:[
q('1 L 450 ml + 2 L 350 ml',[vert(1450,2350,'+')]),q('2 L 800 ml + 750 ml',[vert(2800,750,'+')]),q('3 L 500 ml − 1 L 45 ml',[vert(3500,1045,'-')]),q('3 L 200 ml − 750 ml',[vert(3200,750,'-')]),q('9 L − 460 ml',[vert(9000,460,'-')])]}
];
const exam=[];function add(section,points,prompt,fields,visual){exam.push({...q(prompt,fields,visual),section,points,id:'c7-e'+(exam.length+1)})}
let s='一、選擇題';
add(s,2,'1 公升等於幾毫升？',[choice(['1000 毫升','100 毫升','10 毫升','1 毫升'],'1000 毫升')]);
add(s,2,'下面哪一個不是容量的單位？',[choice(['公升','毫升','L','cm'],'cm')]);
add(s,2,'5 公升減掉 400 毫升等於幾公升幾毫升？',[choice(['3 公升 300 毫升','3 公升 600 毫升','4 公升 600 毫升','4 公升 300 毫升'],'4 公升 600 毫升')]);
add(s,2,'下面哪一個不是「2 公升 700 毫升＋1 公升 20 毫升」的答案？',[choice(['3 公升 720 毫升','3072 毫升','3720 毫升','3 L 720 ml'],'3072 毫升')]);
add(s,2,'下面哪一個選項是正確的？',[choice(['6 L＝60000 ml','1500 ml＝15 L','7000 ml＝7 L','900 ml＝9 L'],'7000 ml＝7 L')]);
s='二、選擇容量單位';
[['1 個保溫杯大約可以裝 600（　）的水。','ml','thermos'],['5 個水桶共有 15（　）的水。','L','bucket'],['沖一次馬桶用掉約 7（　）的水。','L'],['弟弟喝了一杯約 450（　）的牛奶。','ml','milk'],['媽媽買了一瓶大約 2（　）的洗衣精。','L']].forEach(([p,a,v])=>add(s,2,p,[choice(['L','ml'],a)],v));
s='三、調整指定水量';
add(s,4,'28 毫升',[level(28,100)]);add(s,4,'700 ml',[level(700)]);add(s,4,'1200 毫升（兩杯合計）',[level(1200,1000,2)]);
s='四、看圖做做看';let vessels=['水壺','茶壺','水桶','寶特瓶'];
add(s,2,'容量最大的是？',[choice(vessels,'水桶')],'examvessels');
add(s,2,'容量最小的是？',[choice(vessels,'寶特瓶')],'examvessels');
add(s,2,'一個水桶的容量比一個茶壺多多少毫升？',[num(1470,'ml')],'examvessels');
add(s,2,'寶特瓶的容量和水壺的容量相差多少毫升？',[num(1300,'ml')],'examvessels');
s='五、算算看';
add(s,6,'5 公升 700 毫升＋2300 毫升',[num(5700,'第一個容量（ml）'),num(8000,'相加結果（ml）'),num(8,'換算成 L')]);
add(s,2,'9 公升－460 毫升',[num(8540,'ml')]);
add(s,6,'2 公升 150 毫升－1 公升 650 毫升',[num(2150,'被減數（ml）'),num(1650,'減數（ml）'),num(500,'相減結果（ml）')]);
add(s,8,'3 公升 875 毫升＋2 公升 125 毫升',[num(3875,'第一個容量（ml）'),num(2125,'第二個容量（ml）'),num(6000,'相加結果（ml）'),num(6,'換算成 L')]);
s='六、把做法用算式記下來（不必寫答案）';
add(s,4,'水缸內原有 6 公升 850 毫升的水，倒出 5 公升 385 毫升後，水缸內還剩下幾公升幾毫升的水？',[expr(6850,5385,'-')],'tank');
add(s,4,'阿花昨天收了 3 公升 496 毫升的雨水，今天收了 5 公升 484 毫升的雨水，兩天共收了幾公升幾毫升的雨水？',[expr(3496,5484,'+')],'bucket');
s='七、點選相同容量配對';let match=['9 公升 9 毫升','9 公升 90 毫升','9 公升','9 公升 900 毫升'];
[[9000,2],[9009,0],[9090,1],[9900,3]].forEach(([n,j])=>add(s,2,n+' 毫升',[choice(match,match[j],'相同容量')]));
s='八、回答下面問題';
add(s,4,'1 杯水是 500 ml。爸爸今天喝了 5 杯水，是幾公升幾毫升？',[num(2,'L'),num(500,'ml')],'cup500');
add(s,4,'1 杯水是 500 ml。爸爸喝了 5 杯水，媽媽比爸爸少喝了 1 杯，是幾公升幾毫升？',[num(2,'L'),num(0,'ml')],'cup500');
add(s,4,'1 杯水是 500 ml。爸爸喝了 5 杯水，哥哥比爸爸多喝了 2 杯，是幾公升幾毫升？',[num(3,'L'),num(500,'ml')],'cup500');
add(s,2,'小毅買了 6 罐汽水，共有多少毫升？',[num(1800,'ml')],'drinkcups');
add(s,2,'4 罐汽水比 4 罐果汁少多少毫升？',[num(800,'ml')],'drinkcups');
s='九、想一想（複選）';
add(s,3,'媽媽用一個容量是 3 公升的容器裝葡萄汁，容器裡已經裝了 1500 毫升，若要使葡萄汁不溢出，可以再裝幾毫升的葡萄汁？',[multi(['1500 毫升','2100 毫升','1200 毫升'],['1500 毫升','1200 毫升'])],'jug');
add(s,3,'魚缸的容量是 5 公升，魚缸裡原有 4 公升 300 毫升的水，再倒入一些水後，水沒有溢出，可能是加幾毫升的水？',[multi(['900 毫升','750 毫升','500 毫升'],['500 毫升'])],'tank');
const calc=[
{op:'+',operands:[{field:0},{fixed:2300}],result:1,units:2},
{op:'-',operands:[{field:'_conversion',label:'9 公升（ml）'},{fixed:460}],result:0},
{op:'-',operands:[{field:0},{field:1}],result:2},
{op:'+',operands:[{field:0},{field:1}],result:2,units:3}
];calc.forEach((c,i)=>exam[17+i].calc=c);
window.CAPACITY_DATA={lessons,exam};
})();
