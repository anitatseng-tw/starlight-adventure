(()=> {
const items={cookie:{name:'餅乾',unit:'塊',crop:[0,0,430,455]},apple:{name:'蘋果',unit:'顆',crop:[40,475,360,365]},bread:{name:'麵包',unit:'個',crop:[1330,65,444,350]},candy:{name:'糖果',unit:'顆',crop:[870,535,470,255]},strawberry:{name:'草莓',unit:'顆',crop:[504,473,330,367]},plate:{name:'盤子',crop:[435,0,454,460]},bag:{name:'紙袋',crop:[910,0,410,453]}};
function icon(key,cls='food-icon'){let [x,y,w,h]=items[key].crop;return '<span class="sprite-icon '+cls+'" aria-hidden="true" style="aspect-ratio:'+w+'/'+h+';background-size:'+1774/w*100+'% '+887/h*100+'%;background-position:'+x/(1774-w)*100+'% '+y/(887-h)*100+'%"></span>'}
function pile(key,n){return icon(key).repeat(Math.max(0,n))}
function group(key,count,mode,missing=0){let unit=items[key].unit;return '<div class="food-group"><div class="food-container">'+icon(mode==='pack'?'bag':'plate','container-icon')+'<span>'+count+' '+unit+'</span></div><div class="food-pile">'+pile(key,count)+(missing?'<b class="food-missing">缺 '+missing+' '+unit+'</b>':'')+'</div></div>'}
function draw(n,d,mode='share',trial,key='cookie'){if(!items[key]||!items[key].unit)key='cookie';let unit=items[key].unit,q=Math.floor(n/d),r=n%d,groups=mode==='share'?d:q,per=mode==='share'?q:d;if(trial!==undefined){groups=trial;per=d;r=n-groups*per}
let left=n,html='<div class="food-groups" aria-label="'+groups+' 份">';
for(let i=0;i<groups;i++){let count=Math.min(per,left);left-=count;html+=group(key,count,mode,per-count)}
return html+'</div><div class="leftovers">'+(r<0?'還缺 '+(-r)+' '+unit:'剩 '+r+' '+unit+' '+pile(key,r))+'</div>'
}
function cells(n,d){let q=Math.floor(n/d),p=q*d,r=n%d;return {q:String(q),n:String(n),p:String(p),r:String(r)}}
function vertical(n,d,mask='',values={},prefix='v',active=''){
const c=cells(n,d),rows=[['q',1,'商'],['n',2,'被除數'],['p',3,'乘積'],['r',4,'餘數']];let out='<div class="vertical" aria-label="除法直式"><span class="digit divisor" style="grid-row:2;grid-column:1">'+d+'</span><svg class="bracket" viewBox="0 0 100 50" preserveAspectRatio="none" aria-hidden="true"><path d="M 2 2 H 99 M 2 2 Q 15 25 2 48" fill="none" stroke="currentColor" stroke-width="2.7" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round"/></svg><div class="subtract"></div>';
for(const [k,row,label] of rows){const digits=c[k].split('');for(let i=0;i<digits.length;i++){let col=4-digits.length+i,id=prefix+'-'+k+i,s='grid-column:'+col+';grid-row:'+row;out+=mask.includes(k)?'<button type="button" class="digit '+(active===id?'active':'')+'" data-field="'+id+'" aria-label="'+label+' '+(digits.length-i===1?'個位':'十位')+'" style="'+s+'">'+(values[id]??'□')+'</button>':'<span class="digit" style="'+s+'">'+digits[i]+'</span>'}if(k!=='n')out+='<span class="label" style="grid-column:4;grid-row:'+row+'">'+label+'</span>'}
return out+'</div>'
}
function decorate(root){root.querySelectorAll('[data-draw]').forEach(e=>{let [n,d,m,t,key]=e.dataset.draw.split(',');e.innerHTML=draw(+n,+d,m,t===undefined||t===''?undefined:+t,key)});root.querySelectorAll('[data-example]').forEach(e=>{let [n,d]=e.dataset.example.split(',').map(Number);e.innerHTML=vertical(n,d)})}
window.DIVISION_VISUALS={draw,vertical,cells,decorate,items,icon,pile,group};
})();
