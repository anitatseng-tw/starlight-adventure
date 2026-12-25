(()=>{
const N=(answer)=>({type:'number',answer:String(answer)}),F=(n,d)=>({type:'fraction',answer:[String(n),String(d)]}),C=(answer,options)=>({type:'choice',answer,options}),S=(n)=>({type:'shade',answer:n}),G=(answer)=>({type:'diagram',answer,options:['A','B','C','D']});
const Q=(section,prompt,fields,points,visual)=>({section,prompt,fields,points,visual});
const A='一、選擇題',B='二、填填看',D='三、連連看',E='四、依指定分數塗色',H='五、看圖填填看',I='六、看圖回答問題',J='七、是非題';
const box=(item,total,count=total)=>({kind:'box',item,total,count});
const shape=(kind,total,count=0,color)=>({kind:'shape',shape:kind,total,count,color});
const ribbon={kind:'ribbon',total:15,groups:[['粉紅色',4,'#d896b3'],['藍色',5,'#88abd4'],['綠色',2,'#9dbd90'],['黃色',3,'#e4ce70'],['紅色',1,'#ce716b']]};
const cake=shape('cake',9,9);
const match=[shape('cross',5,4,'#a98cbd'),shape('circle',10,6,'#9bbd83'),shape('strip',7,1,'#8cbed5'),shape('grid',9,3,'#dfc46b')];
match[0].indices=[1,2,3,4];match[1].indices=[0,2,4,5,7,9];match[2].indices=[4];match[3].indices=[0,4,6];
const legacyExam=[
Q(A,'1 盒巧克力有 12 顆，1/12 盒和 1 顆哪一個比較多？',[C('一樣多',['1/12 盒','1 顆','一樣多','無法比較'])],2,box('chocolate',12)),
Q(A,'「7/18」的讀法是什麼？',[C('十八分之七',['十八分之七','八分之十七','七分之十八','七之十八'])],2),
Q(A,'1 條緞帶平分成 7 段，6/7 條緞帶的 7 表示什麼？',[C('1 條緞帶平分成 7 段',['7 條緞帶','1/7 段緞帶','1 條緞帶平分成 7 段','7 條緞帶平分成 1 段'])],2),
Q(A,'把 1 個蛋糕平分成 10 塊，小胖和 6 個同學，1 人吃 1 塊，共吃了幾分之幾個蛋糕？',[C('7/10 個',['6/10 個','7/10 個','10/6 個','10/7 個'])],2,{...shape('cake',10,3),caption:'空白位置表示已吃掉的蛋糕。'}),
Q(B,'圖中塗色部分是八分之{{0}}個圓，記作{{1}}個圓。',[N(5),F(5,8)],4,{...shape('circle',8,5,'#82aace'),indices:[0,1,4,5,7]}),
Q(B,'將 1 瓶紅茶平分倒成 9 杯，小乖喝了 5/9 瓶，是喝了{{0}}杯。',[N(5)],2),
Q(B,'9/9 是{{0}}個 1/9，1 是{{1}}個 1/9。',[N(9),N(9)],4),
Q(B,'依順序填完整：\n1/8 → 2/8 → {{0}} → 4/8 → 5/8 → {{1}} → 7/8 → {{2}}',[F(3,8),F(6,8),F(8,8)],6),
Q(B,'1 個月餅平分成 12 塊。6 塊是{{0}}個月餅，12 塊是{{1}}個月餅。',[F(6,12),{type:'fraction',answer:['12','12'],fixedD:true}],4,shape('circle',12)),
Q(B,'1 個月餅平分成 12 塊。8/12 個月餅是{{0}}個 1/12 個月餅，是{{1}}塊。',[N(8),N(8)],4,shape('circle',12)),
...[['九分之三','3/9','D'],['五分之四','4/5','A'],['十分之六','6/10','B'],['七分之一','1/7','C']].map(([word,f,letter])=>Q(D,word,[C(f,['6/10','1/7','3/9','4/5']),G(letter)],2)),
Q(E,'請將 4/9 的圖形塗上顏色。',[S(4)],3,shape('triangle',9)),
Q(E,'請將 2/8 的圖形塗上顏色。',[S(2)],3,shape('circle',8)),
Q(E,'請將 1/12 的圖形塗上顏色。',[S(1)],3,shape('grid',12)),
Q(E,'請將 5/10 的圖形塗上顏色。',[S(5)],3,shape('arch',10)),
Q(H,'1 盒蛋黃酥有 12 顆。圖中是{{0}}盒。',[F(5,12)],2,{...box('pastry',12,5),indices:[0,1,2,3,6]}),
Q(H,'1 盒蛋黃酥有 12 顆。圖中是{{0}}盒。',[F(9,12)],2,box('pastry',12,9)),
...ribbon.groups.map(([label,n])=>Q(H,'1 條彩帶平分成 15 段。'+label+'部分是{{0}}條彩帶。',[F(n,15)],2,ribbon)),
Q(H,'1 條彩帶平分成 15 段。13/15 條彩帶有{{0}}段。',[N(13)],2,ribbon),
Q(H,'1 條蛋糕平分成 9 塊。4 塊是{{0}}條蛋糕。',[F(4,9)],2,cake),
Q(H,'1 條蛋糕平分成 9 塊。3 塊是{{0}}個 1/9 條，是{{1}}條蛋糕。',[N(3),F(3,9)],4,cake),
Q(H,'8/9 條蛋糕是指 1 條蛋糕平分成{{0}}塊，取其中的{{1}}塊。',[N(9),N(8)],4,cake),
Q(H,'1 條蛋糕平分成 9 塊。9/9 條蛋糕有{{0}}塊。',[N(9)],2,cake),
Q(I,'下圖是 1 盒布丁。1 盒布丁有{{0}}個。',[N(15)],2,box('pudding',15)),
Q(I,'下圖是 1 盒布丁。家柔和 2 個弟弟各吃了 2 個布丁，是吃掉{{0}}盒。',[F(6,15)],2,box('pudding',15)),
Q(I,'下圖是 1 盒布丁。14/15 盒布丁有{{0}}個。',[N(14)],2,box('pudding',15)),
Q(I,'下圖是 1 盒布丁。1 盒布丁是十五分之{{0}}盒布丁。',[N(15)],2,box('pudding',15)),
Q(I,'下圖是 1 盒布丁。吃掉 8 個布丁後，還剩下十五分之{{0}}盒布丁。',[N(7)],2,box('pudding',15)),
...[['4/12 盒巧克力和 12 顆巧克力一樣多。','×'],['9/12 盒巧克力是 12 個 1/9 盒。','×'],['12 顆巧克力是 12/12 盒巧克力。','○'],['1 顆巧克力和 1/12 盒巧克力一樣多。','○'],['吃掉了 5 顆，還剩下 7/12 盒巧克力。','○']].map(([p,a])=>Q(J,'1 盒巧克力有 12 顆。\n'+p,[C(a,['○','×'])],2))
].map((q,i)=>({...q,id:'f8-e'+(i+1)}));
const makeGroup=(id,heading,from,to,strip)=>{
 const old=legacyExam.slice(from-1,to),fields=[],lines=[];
 old.forEach((q,i)=>{let offset=fields.length;lines.push('①②③④⑤⑥'[i]+' '+q.prompt.replace(strip,'').replace(/\{\{(\d+)\}\}/g,(_,j)=>'{{'+(offset+Number(j))+'}}'));fields.push(...q.fields)});
 return {...Q(old[0].section,heading+'\n'+lines.join('\n'),fields,old.reduce((sum,q)=>sum+q.points,0),old[0].visual),id,grouped:true,heading,lines,legacyIds:old.map(q=>q.id)};
};
const groups=[
 makeGroup('f8-g-ribbon','1 條彩帶平分成 15 段。',21,26,/^1 條彩帶平分成 15 段。/),
 makeGroup('f8-g-cake','1 條蛋糕平分成 9 塊。',27,30,/^1 條蛋糕平分成 9 塊。/),
 makeGroup('f8-g-pudding','下圖是 1 盒布丁。',31,35,/^下圖是 1 盒布丁。/)
];
const exam=[...legacyExam.slice(0,20),...groups,...legacyExam.slice(35)];
const P=(p,fields,v)=>Q('',p,fields,1,v);
const lessons=[
{title:'認識分數',lead:'先確定每一份一樣大，再看取了幾份。',body:'<h3>什麼是平分？</h3><div class="rule">每一份都必須一樣大！</div><div class="fr-equal-demo" data-fr-note="equal"></div><h3>認識分子、分母與讀法</h3><div data-fr-note="names"></div><p>分母表示完整的物品平均分成幾份，分子表示取了其中幾份。讀分數時，先讀分母，再讀分子。</p>',questions:[
P('下列哪個圖形是平分？',[C('A',['A','B'])],{kind:'equal'}),
P('5/8 的分母是{{0}}，分子是{{1}}。',[N(8),N(5)]),
P('3/7 要怎麼讀？',[C('七分之三',['三分之七','七分之三','七之三'])]),
P('色紙的塗色部分是{{0}}張。',[F(5,8)],shape('paper',8,5)),
P('請將 3/8 張色紙塗上顏色。',[S(3)],shape('paper',8))
]},
{title:'一盒也是一個整體',lead:'一盒、一盤或一瓶，可以當作完整的 1。',body:'<div class="rule">先看完整的一盒有幾顆，再看取了幾顆。</div><div data-fr-note="box"></div><p>1 盒有 10 顆巧克力，1 顆就是 1/10 盒；4 顆就是 4/10 盒。拿走幾顆後，原本完整的一盒仍然是 10 顆，分母不變。</p><div data-fr-note="milk"></div>',questions:[
P('1 盒有 10 顆雞蛋，圖中是{{0}}盒。',[F(7,10)],box('egg',10,7)),
P('1 盒有 12 顆巧克力，1 顆是{{0}}盒。',[F(1,12)],box('chocolate',12)),
P('1 盒有 9 個布丁，取其中 5 個，是{{0}}盒。',[F(5,9)],{...box('pudding',9,4),taken:5}),
P('1 瓶牛奶平均倒成 5 杯，喝了 2 杯，是{{0}}瓶。',[F(2,5)],{kind:'cups',total:5,count:3}),
P('1 盒有 12 顆蛋黃酥，吃掉 4 顆，還剩{{0}}盒。',[F(8,12)],{...box('pastry',12,8),caption:'空格表示已吃掉的蛋黃酥。'})
]},
{title:'單位分數的累加',lead:'從一小份開始，把每一份拼起來就能組成整體。',body:'<div data-fr-note="accumulate"></div><div class="rule">分母不變，一份一份地累加。全部取完時，分數就等於 1。</div><p>1 個披薩平分成 6 塊，每塊是 1/6 個。3 塊是 3 個 1/6，也就是 3/6 個；6 塊是 6/6 個，也就是 1 個披薩。</p>',questions:[
P('1 個披薩平分成 6 塊，2 塊是{{0}}個披薩。',[F(2,6)],shape('pizza',6,2)),
P('5/9 是{{0}}個 1/9。',[N(5)],shape('cake',9,5)),
P('依序填入分數：1/7 → 2/7 → {{0}} → 4/7',[F(3,7)]),
P('8/8 和哪一個數一樣大？',[C('1',['8','1','0'])]),
P('1 張色紙平均分成 8 片，全部 8 片是{{0}}張色紙，也就是 1 張。',[F(8,8)],shape('paper',8,8))
]}
].map((l,i)=>({...l,questions:l.questions.map((q,j)=>({...q,id:'f8-l'+i+'-'+j}))}));
window.FRACTIONS_DATA={lessons,exam,match,legacyExam,groups};
})();
