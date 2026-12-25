(()=>{
const {lessons,exam,match,legacyExam,groups}=FRACTIONS_DATA,V=FRACTIONS_VISUALS,KEY='wave.math.fractions.v1',app=document.getElementById('app');
const fresh=()=>({lessons:{},exam:null,best:null,attempts:0,wrong:{},last:null});
let state=fresh();try{let s=JSON.parse(localStorage.getItem(KEY));if(s)state={...fresh(),...s}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(state));window.WaveMathRewards?.reconcile()}catch(e){}};
function migrateAnswers(group,oldAnswers){
 let merged={},offset=0;
 group.legacyIds.forEach(id=>{
  const q=legacyExam.find(x=>x.id===id),a=oldAnswers[id]||{};
  q.fields.forEach((f,i)=>{for(const suffix of (f.type==='fraction'?['n','d']:[''])){const k='f'+i+suffix;if(a[k]!==undefined)merged['f'+(offset+i)+suffix]=a[k]}});
  offset+=q.fields.length;
 });
 return merged;
}
function migrateState(){
 if(state.exam&&state.exam.schema!==2){
  let old=state.exam.answers||{},oldIndex=state.exam.index||0,oldId=legacyExam[oldIndex]?.id;
  groups.forEach(g=>{if(g.legacyIds.some(id=>old[id]))old[g.id]=migrateAnswers(g,old);g.legacyIds.forEach(id=>delete old[id])});
  const next=exam.findIndex(q=>q.id===oldId||q.legacyIds?.includes(oldId));
  state.exam={...state.exam,index:Math.max(0,next),answers:old,schema:2};
 }
 groups.forEach(g=>{
  if(g.legacyIds.some(id=>state.wrong[id])){
   const old=Object.fromEntries(g.legacyIds.map(id=>[id,state.wrong[id]?.answer||{}]));
   state.wrong[g.id]={id:g.id,answer:{...migrateAnswers(g,old),...state.wrong[g.id]?.answer}};
   g.legacyIds.forEach(id=>delete state.wrong[id]);
  }
 });
 save();
}
migrateState();
const esc=V.esc,fmt=V.fmt,copy=o=>JSON.parse(JSON.stringify(o));
let mode='home',lesson=0,index=0,active='',practice=[],answers={},feedback=null,results=[];
let labPaper=[],labBox=Array.from({length:10},(_,i)=>i),labItem='chocolate',labKind='pizza',labN=6,labCount=0;
const get=k=>document.getElementById(k),on=(k,fn)=>{let e=get(k);if(e)e.onclick=fn},scroll=()=>window.scrollTo(0,0);
function keys(f,p){return f.type==='fraction'?[p+'n',...(f.fixedD?[]:[p+'d'])]:[p]}
function numberOK(v,n){return /^\d+$/.test(v??'')&&+v===+n}
function check(f,a,p){
 if(f.type==='fraction')return numberOK(a[p+'n'],f.answer[0])&&(f.fixedD||numberOK(a[p+'d'],f.answer[1]));
 if(f.type==='number')return numberOK(a[p],f.answer);
 if(f.type==='shade')return Array.isArray(a[p])&&new Set(a[p]).size===f.answer&&a[p].length===f.answer;
 return a[p]===f.answer;
}
function grade(q,a){let checks=q.fields.map((f,i)=>check(f,a,'f'+i));let ok=checks.every(Boolean);return {ok,pts:checks.filter(Boolean).length*q.points/checks.length}}
function complete(q,a){return q.fields.every((f,i)=>keys(f,'f'+i).every(k=>f.type==='shade'?Array.isArray(a[k]):a[k]!==undefined&&String(a[k]).length>0))}
function keypadKeys(q){return q.fields.flatMap((f,i)=>['number','fraction'].includes(f.type)?keys(f,'f'+i):[])}
function first(q){return keypadKeys(q)[0]||''}
function pad(q,a,k){if(!keypadKeys(q).includes(active))return;if(k==='清除')delete a[active];else if(k==='⌫')a[active]=(a[active]||'').slice(0,-1);else if(/^\d$/.test(k))a[active]=((a[active]||'')+k).slice(0,3)}
function inputButton(a,k,label){return '<button type="button" class="fr-answer '+(active===k?'active':'')+'" data-field="'+k+'" aria-label="'+label+'" aria-pressed="'+(active===k)+'">'+esc(a[k]||'□')+'</button>'}
function field(q,a,i){const f=q.fields[i],p='f'+i;if(f.type==='number')return '<span class="fr-inline">'+inputButton(a,p,'第 '+(i+1)+' 空')+'</span>';if(f.type==='fraction')return '<span class="fr-fraction fr-fill"><span>'+inputButton(a,p+'n','第 '+(i+1)+' 空分子')+'</span><span>'+(f.fixedD?'<span class="fixed">'+esc(f.answer[1])+'</span>':inputButton(a,p+'d','第 '+(i+1)+' 空分母'))+'</span></span>';return ''}
function prompt(q,a,interactive=true){return fmt(q.prompt).replace(/\{\{(\d+)\}\}/g,(_,i)=>interactive?field(q,a,+i):'（　）')}
function showAnswer(f,a,p,correct=false){if(f.type==='fraction'){let n=correct?f.answer[0]:a[p+'n'],d=correct||f.fixedD?f.answer[1]:a[p+'d'];return V.frac(n||'□',d||'□')}if(f.type==='shade')return correct?'塗 '+f.answer+' 份':'塗 '+(a[p]?.length||0)+' 份';if(f.type==='diagram')return correct?f.answer:(a[p]||'未作答');return fmt(correct?f.answer:(a[p]??'未作答'))}
function correctText(q,a={},correct=true){return q.fields.map((f,i)=>showAnswer(f,a,'f'+i,correct)).join('　、　')}
function renderQuestion(q,a){
 let shade=q.fields.findIndex(f=>f.type==='shade'),isMatch=q.fields.some(f=>f.type==='diagram'),kp=keypadKeys(q),promptHtml='<div class="question">'+prompt(q,a)+'</div>';
 let visual=q.visual?V.visual(q.visual,shade>=0?(a['f'+shade]||[]):null,shade>=0):'';
 let fields=q.fields.map((f,i)=>{let p='f'+i;if(f.type==='choice')return '<div class="field">'+(isMatch?'<span class="field-label">選擇正確寫法</span>':'')+'<div class="choices">'+f.options.map(x=>'<button type="button" class="choice '+(a[p]===x?'selected':'')+'" aria-pressed="'+(a[p]===x)+'" data-choice="'+esc(x)+'" data-key="'+p+'">'+fmt(x)+'</button>').join('')+'</div></div>';if(f.type==='diagram')return '<div class="field"><span class="field-label">選擇對應的圖形</span><div class="fr-match">'+match.map((v,j)=>{let x='ABCD'[j];return '<button class="choice '+(a[p]===x?'selected':'')+'" data-choice="'+x+'" data-key="'+p+'" aria-pressed="'+(a[p]===x)+'" aria-label="圖 '+x+'">'+x+V.diagram(v)+'</button>'}).join('')+'</div></div>';if(f.type==='shade')return '<div class="fr-shade-controls"><p class="notice">點選任意區塊上色，再點一次可取消。</p><button data-shade-clear="'+p+'">清除塗色</button></div>';return ''}).join('');
 let padHtml=kp.length?'<aside><p class="pad-caption">先點分子、分母或數字格，再按數字。</p><div class="pad">'+['1','2','3','4','5','6','7','8','9','0','⌫','清除'].map(k=>'<button data-keypad="'+k+'">'+k+'</button>').join('')+'</div></aside>':'';
 if(q.grouped){
 const lines=q.lines.map(line=>'<div class="fr-group-line">'+prompt({...q,prompt:line},a)+'</div>').join('');
 return '<div class="workarea fr-group-work"><div><div class="question fr-group-heading">'+fmt(q.heading)+'</div>'+visual+'<div class="fr-group-lines">'+lines+'</div></div>'+padHtml+'</div>';
}
return '<div class="workarea '+(!padHtml?'fr-no-pad':'')+'"><div>'+promptHtml+visual+fields+'</div>'+padHtml+'</div>';
}
function bind(q,a,render,change=()=>{}){
 app.querySelectorAll('[data-field]').forEach(b=>b.onclick=()=>{active=b.dataset.field;render()});
 app.querySelectorAll('[data-keypad]').forEach(b=>b.onclick=()=>{pad(q,a,b.dataset.keypad);change();render()});
 app.querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>{a[b.dataset.key]=b.dataset.choice;change();render()});
 const shade=q.fields.findIndex(f=>f.type==='shade');if(shade>=0){let p='f'+shade;app.querySelectorAll('[data-cell]').forEach(b=>{const click=()=>{let i=+b.dataset.cell,old=a[p]||[];a[p]=old.includes(i)?old.filter(x=>x!==i):[...old,i];change();render()};b.onclick=click;b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();click()}}});app.querySelectorAll('[data-shade-clear]').forEach(b=>b.onclick=()=>{a[p]=[];change();render()})}
}
function disableFields(){app.querySelectorAll('[data-field],[data-keypad],[data-choice],[data-shade-clear]').forEach(b=>b.disabled=true);app.querySelectorAll('[data-cell]').forEach(b=>{b.removeAttribute('tabindex');b.style.pointerEvents='none'})}
function home(){mode='home';let done=Object.values(state.lessons).filter(l=>l.completed).length;app.innerHTML='<section class="paper hero"><div><div class="sub">星辰智慧館 · 第 8 單元</div><h1>分數甜點櫃</h1><p>從公平切分到完整的 1，親手理解分數。</p><span class="status">講義練習 '+done+' / 3 完成</span><div class="bar"><i style="width:'+done/3*100+'%"></i></div></div><div class="fr-hero-art">'+V.art('pizza')+'</div></section><section class="paper"><h2>圖解講義與實作</h2><div class="grid">'+lessons.map((l,i)=>'<button class="lesson-card" data-lesson="'+i+'"><strong>'+l.title+'</strong><span class="status '+(state.lessons[i]?.completed?'done':'')+'">'+(state.lessons[i]?.completed?'已完成 · 最高 '+state.lessons[i].best+' 分':'圖解 · 5 題固定練習')+'</span></button>').join('')+'</div></section><section class="paper"><h2>單元實力評量</h2><p>'+exam.length+' 題 · 滿分 100 分 · 固定題目</p><div class="row"><button class="primary" id="exam-start">'+(state.exam?'繼續未完成評量':'開始作答')+'</button><span>作答 '+state.attempts+' 次｜歷史最高 '+(state.best??'—')+' 分</span>'+(state.last?'<button id="last">上次結果</button>':'')+'</div></section><section class="paper"><h2>錯題回顧</h2><p>目前收錄 '+Object.keys(state.wrong).length+' 題。</p><button id="wrong-start" '+(!Object.keys(state.wrong).length?'disabled':'')+'>進入練習</button></section>';
 app.querySelectorAll('[data-lesson]').forEach(b=>b.onclick=()=>showLesson(+b.dataset.lesson));on('exam-start',startExam);on('last',()=>showResults(state.last.items,state.last.score,'單元實力評量'));on('wrong-start',startWrong);scroll()}
function showLesson(i){mode='lesson';lesson=i;let l=lessons[i];app.innerHTML='<section class="paper reading-note"><button id="back">← 講義目錄</button><h1 style="margin-top:16px">'+l.title+'</h1><p>'+l.lead+'</p>'+l.body+'<div id="lab"></div><div class="navline"><button id="prev" '+(!i?'disabled':'')+'>上一張講義</button><button class="primary" id="practice">開始固定練習（5 題）</button><button id="next" '+(i===lessons.length-1?'disabled':'')+'>下一張講義</button></div></section>';V.decorate(app);renderLab();on('back',home);on('prev',()=>showLesson(i-1));on('next',()=>showLesson(i+1));on('practice',()=>startPractice(l.questions,'practice'));scroll()}
function renderLab(){let root=get('lab');if(!root)return;let h='';if(lesson===0){let n=labPaper.length;h='<h2>動手塗色：一張色紙平分成 8 片</h2><p>點選三角形塗上顏色，看看分子如何改變，而分母仍是 8。</p>'+V.visual({kind:'shape',shape:'paper',total:8},labPaper,true)+'<div class="fr-lab-result">塗色 '+n+' 片：'+V.frac(n,8)+'　未塗色 '+(8-n)+' 片：'+V.frac(8-n,8)+'</div><div class="fr-action-row"><button id="lab-reset">清除塗色</button></div>'}else if(lesson===1){let n=labBox.length;h='<h2>自己取出盒中的甜點</h2><p>一盒原本有 10 個，點物品取出，再點空格放回。</p><div class="fr-action-row">'+[['chocolate','巧克力'],['egg','雞蛋'],['pudding','布丁'],['pastry','蛋黃酥'],['candy','糖果'],['bread','麵包']].map(([k,l])=>'<button data-item="'+k+'" aria-pressed="'+(labItem===k)+'">'+l+'</button>').join('')+'</div>'+V.visual({kind:'box',item:labItem,total:10},labBox,true)+'<div class="fr-lab-result">取出 '+(10-n)+' 個：'+V.frac(10-n,10)+' 盒　剩下 '+n+' 個：'+V.frac(n,10)+' 盒</div><div class="fr-action-row"><button id="lab-reset">放回全部</button></div>'}else{h='<h2>一份一份拼回完整的 1</h2><div class="fr-action-row"><button data-kind="pizza" aria-pressed="'+(labKind==='pizza')+'">披薩（6 份）</button><button data-kind="cake" aria-pressed="'+(labKind==='cake')+'">蛋糕（9 份）</button></div>'+V.visual({kind:'shape',shape:labKind,total:labN},Array.from({length:labCount},(_,i)=>i),false)+'<div class="fr-lab-result">'+labCount+' 個 '+V.frac(1,labN)+' = '+V.frac(labCount,labN)+(labCount===labN?' = 1（完整一個）':'')+'</div><div class="fr-action-row"><button id="lab-minus" '+(!labCount?'disabled':'')+'>拿走一份</button><button id="lab-plus" '+(labCount===labN?'disabled':'')+'>加上一份</button><button id="lab-reset">重新開始</button></div>'}
 root.innerHTML='<div class="fr-lab">'+h+'</div>';
 root.querySelectorAll('[data-cell]').forEach(b=>{const fn=()=>{let i=+b.dataset.cell;labPaper=labPaper.includes(i)?labPaper.filter(x=>x!==i):[...labPaper,i];renderLab()};b.onclick=fn;b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();fn()}}});
 root.querySelectorAll('[data-boxcell]').forEach(b=>b.onclick=()=>{let i=+b.dataset.boxcell;labBox=labBox.includes(i)?labBox.filter(x=>x!==i):[...labBox,i];renderLab()});
 root.querySelectorAll('[data-item]').forEach(b=>b.onclick=()=>{labItem=b.dataset.item;labBox=Array.from({length:10},(_,i)=>i);renderLab()});
 root.querySelectorAll('[data-kind]').forEach(b=>b.onclick=()=>{labKind=b.dataset.kind;labN=labKind==='pizza'?6:9;labCount=0;renderLab()});
 on('lab-minus',()=>{labCount=Math.max(0,labCount-1);renderLab()});on('lab-plus',()=>{labCount=Math.min(labN,labCount+1);renderLab()});on('lab-reset',()=>{if(lesson===0)labPaper=[];else if(lesson===1)labBox=Array.from({length:10},(_,i)=>i);else labCount=0;renderLab()});
}
const all=[...exam,...lessons.flatMap(l=>l.questions)];
function mark(q,a,g){if(g.ok&&mode!=='wrong')window.WaveMathRewards?.first('fractions',q.id);if(g.ok){if(mode==='wrong'){if(!window.WaveMathRewards||window.WaveMathRewards.repair('fractions',q.id)>=2)delete state.wrong[q.id]}else if(!state.wrong[q.id]||window.WaveMathRewards?.count('fractions',q.id)>=2)delete state.wrong[q.id]}else state.wrong[q.id]={id:q.id,answer:copy(a)};save()}
function startWrong(){let list=Object.keys(state.wrong).map(id=>all.find(q=>q.id===id)).filter(Boolean);if(list.length)startPractice(list,'wrong')}
function startPractice(list,m){mode=m;practice=list;index=0;answers={};active='';feedback=null;results=[];renderPractice();scroll()}
function renderPractice(){let q=practice[index],n=practice.length;if(!active)active=first(q);app.innerHTML='<section class="paper"><div class="row between"><h2>'+(mode==='wrong'?'錯題回顧':lessons[lesson].title)+'</h2><span>'+(index+1)+' / '+n+' 題</span></div><div class="bar"><i style="width:'+(index+(feedback?1:0))/n*100+'%"></i></div>'+renderQuestion(q,answers)+(feedback?'<div class="feedback '+(feedback.ok?'correct':'')+'">'+(feedback.ok?'答對了！':'正確答案：'+correctText(q))+'</div>':'')+'<div class="navline"><button id="exit">返回目錄</button><button class="primary" id="check" '+(!feedback&&!complete(q,answers)?'disabled':'')+'>'+(feedback?(index===n-1?'查看練習結果':'下一題'):'確認答案')+'</button></div></section>';
 if(!feedback)bind(q,answers,renderPractice);else disableFields();
 on('exit',()=>{if(confirm('離開這組練習？'))home()});on('check',()=>{if(!feedback){feedback=grade(q,answers);results.push({q,a:copy(answers),...feedback});mark(q,answers,feedback);renderPractice()}else if(index+1<n){index++;answers={};active='';feedback=null;renderPractice();scroll()}else{let s=Math.round((mode==='wrong'?results.reduce((sum,x)=>sum+x.pts/x.q.points,0):results.filter(x=>x.ok).length)/n*100);if(mode==='practice'){let old=state.lessons[lesson]||{};state.lessons[lesson]={completed:true,best:Math.max(old.best||0,s)};save()}showResults(results,s,mode==='wrong'?'錯題回顧':lessons[lesson].title+' · 固定練習')}})}
function startExam(){mode='exam';if(!state.exam)state.exam={index:0,answers:{},schema:2};index=Math.min(exam.length-1,state.exam.index||0);active='';save();renderExam();scroll()}
function renderExam(){let q=exam[index],a=state.exam.answers[q.id]||(state.exam.answers[q.id]={});if(!active)active=first(q);let done=exam.filter(x=>complete(x,state.exam.answers[x.id]||{})).length;app.innerHTML='<section class="paper"><div class="row between"><h2>單元實力評量</h2><span>已完成 '+done+' / '+exam.length+' 題</span></div><div class="bar"><i style="width:'+done/exam.length*100+'%"></i></div><div class="qnav">'+exam.map((x,i)=>'<button data-jump="'+i+'" class="'+(i===index?'current ':'')+(complete(x,state.exam.answers[x.id]||{})?'filled':'')+'">'+(i+1)+'</button>').join('')+'</div><div class="exam-section">'+q.section+' · 第 '+(index+1)+' 題 · '+q.points+' 分</div>'+renderQuestion(q,a)+'<div class="navline"><button id="pause">暫停並返回</button><div class="row"><button id="prev-q" '+(!index?'disabled':'')+'>上一題</button><button id="next-q" '+(index===exam.length-1?'disabled':'')+'>下一題</button><button class="primary" id="submit">交卷</button></div></div></section>';
 bind(q,a,renderExam,save);app.querySelectorAll('[data-jump]').forEach(b=>b.onclick=()=>jump(+b.dataset.jump));on('prev-q',()=>jump(index-1));on('next-q',()=>jump(index+1));on('pause',()=>{save();home()});on('submit',()=>{if(!confirm(done<exam.length?'還有 '+(exam.length-done)+' 題尚未完成，確定要交卷？':'確定交卷並計算分數？'))return;let items=exam.map(q=>{let a=copy(state.exam.answers[q.id]||{}),g=grade(q,a);mark(q,a,g);return{q,a,...g}}),score=items.reduce((sum,x)=>sum+x.pts,0);state.best=Math.max(state.best??0,score);state.attempts++;state.last={items,score};state.exam=null;save();showResults(items,score,'單元實力評量')})}
function jump(i){index=Math.max(0,Math.min(exam.length-1,i));state.exam.index=index;active='';save();renderExam();scroll()}
function showResults(items,s,title){mode='result';let correct=items.filter(x=>x.ok).length;app.innerHTML='<section class="paper"><h2 class="fr-center">'+(title==='單元實力評量'?'評量完成！':'練習完成！')+'</h2><p class="score-detail">'+esc(title)+'</p><div class="score">'+s+' 分</div><div class="summary-items"><div><strong>'+items.filter(x=>complete(x.q,x.a)).length+' / '+items.length+'</strong>完成題數</div><div><strong>'+correct+' 題</strong>完全正確</div><div><strong>'+(items.length-correct)+' 題</strong>待訂正</div></div><p class="notice">'+(items.length===correct?'全部答對了！':'錯題已自動收錄，可稍後訂正。')+'</p><div class="row"><button class="primary" id="finish">返回分數甜點櫃</button><button id="review" '+(!Object.keys(state.wrong).length?'disabled':'')+'>錯題回顧</button></div></section>'+(items.some(x=>!x.ok)?'<section class="paper"><h2>答題回顧</h2>'+items.filter(x=>!x.ok).map(x=>'<div class="result-entry fr-math-result"><strong>'+prompt(x.q,{},false)+'</strong><p>你的答案：'+correctText(x.q,x.a,false)+'</p><p class="fr-result-answer">正確答案：'+correctText(x.q)+'</p></div>').join('')+'</section>':'');on('finish',home);on('review',startWrong);scroll()}
on('home',()=>{if((mode==='practice'||mode==='wrong')&&!confirm('離開這組練習？'))return;if(mode==='exam')save();home()});
home();if(location.hash==='#wrong')startWrong();
window.FRACTIONS_TEST={grade,complete,keys,pad,renderQuestion,prompt,correctText,setActive:k=>active=k};
})();
