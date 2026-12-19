// 教材：原始講義 IMG_7346,7347,7349,7351,7352,7354,7356；每組依原順序。
// 每列：字|注音|辨別部件或用法|例詞
const comparisonSource=[
[
'統|ㄊㄨㄥˇ|糸（絲線、連結）|傳統、血統;流|ㄌㄧㄡˊ|氵（水流）|流動、流失',
'蒼|ㄘㄤ|艹（草字頭）|蒼老、蒼天;倉|ㄘㄤ|沒有草字頭|倉庫、倉促;滄|ㄘㄤ|氵（水）|滄桑、滄海',
'坡|ㄆㄛ|土（地面）|山坡、斜坡;披|ㄆㄧ|扌（手的動作）|披掛、披風;波|ㄅㄛ|氵（水）|波浪、波動;破|ㄆㄛˋ|石（破裂）|破壞、破舊;彼|ㄅㄧˇ|彳（彼方）|彼此、彼岸',
'憶|ㄧˋ|忄（心裡記得）|回憶、記憶;億|ㄧˋ|亻（左邊是人）|億萬富翁;意|ㄧˋ|心（心裡的想法）|心意、意思;易|ㄧˋ|日字在上（容易）|容易',
'夕|ㄒㄧˋ|一個夕|夕陽、朝夕;多|ㄉㄨㄛ|兩個夕|許多、多數;歹|ㄉㄞˇ|夕上多一橫|歹徒、好歹',
'盪|ㄉㄤˋ|皿（下方有皿）|搖盪、動盪;蕩|ㄉㄤˋ|艹（草字頭）|遊蕩、坦蕩蕩',
'網|ㄨㄤˇ|糸（網線）|魚網、蜘蛛網;綱|ㄍㄤ|糸＋岡（提綱）|大綱、綱目;剛|ㄍㄤ|刂（立刀旁）|剛剛、剛好',
'嚼|ㄐㄧㄠˊ|用牙齒磨碎食物|細嚼慢嚥、咬文嚼字;嚼|ㄐㄩㄝˊ|咀嚼一詞|咀嚼、嚼蠟'
],[
'博|ㄅㄛˊ|十（左邊是十）|博物館、博學;搏|ㄅㄛˊ|扌（手的動作）|搏鬥、脈搏',
'史|ㄕˇ|沒有亻|史料、歷史;使|ㄕˇ|亻（人）|使用、大使;吏|ㄌㄧˋ|上方多一橫|官吏、貪官汙吏',
'型|ㄒㄧㄥˊ|土（底部）|模型、典型;形|ㄒㄧㄥˊ|彡（三撇）|形狀、形容',
'護|ㄏㄨˋ|言（言字旁）|守護、維護;穫|ㄏㄨㄛˋ|禾（收成）|收穫;獲|ㄏㄨㄛˋ|犭（反犬旁）|獲得、獲勝',
'附|ㄈㄨˋ|阝（左耳旁）|附近、附設;付|ㄈㄨˋ|亻（單人旁）|付出、付款',
'頂|ㄉㄧㄥˇ|丁＋頁（上方）|屋頂、頂天立地;項|ㄒㄧㄤˋ|工＋頁（項目）|項目、事項',
'標|ㄅㄧㄠ|木（木字旁）|地標、商標;鏢|ㄅㄧㄠ|金（金字旁）|飛鏢、保鏢',
'荷|ㄏㄜˊ|植物或國名|荷蘭、荷花;荷|ㄏㄜˋ|承擔、背負|負荷、荷槍實彈',
'炮|ㄆㄠˋ|火炮、爆竹|古炮、鞭炮;炮|ㄆㄠˊ|加熱處理|炮烙、如法炮製',
'瞭|ㄌㄧㄠˋ|遠望|瞭望、瞭望臺;瞭|ㄌㄧㄠˇ|清楚明白|明瞭、瞭若指掌'
],[
'蓮|ㄌㄧㄢˊ|艹（植物）|花蓮、蓮藕;連|ㄌㄧㄢˊ|沒有草字頭|連假、連續',
'族|ㄗㄨˊ|沒有竹字頭|阿美族、家族;簇|ㄘㄨˋ|竹（竹字頭）|簇擁、花團錦簇',
'式|ㄕˋ|工（方式）|方式、樣式;武|ㄨˇ|止（武術）|武功、武術',
'語|ㄩˇ|言（說話）|語言、詞語;悟|ㄨˋ|忄（心裡明白）|恍然大悟、領悟',
'層|ㄘㄥˊ|尸（上方）|三層樓房、大氣層;曾|ㄘㄥˊ|沒有尸字頭|曾經、曾幾何時',
'植|ㄓˊ|木（植物）|植物、種植;直|ㄓˊ|沒有左旁|筆直、一直;值|ㄓˊ|亻（人）|價值、值日生;殖|ㄓˊ|歹（歹字旁）|繁殖、殖民地',
'或|ㄏㄨㄛˋ|沒有外框|或者、或是;國|ㄍㄨㄛˊ|囗（大框）|國家、王國;域|ㄩˋ|土（土地）|西域、地域',
'釣|ㄉㄧㄠˋ|勺（內有一點）|釣魚、釣餌;鉤|ㄍㄡ|句（內有口）|上鉤、鉤心鬥角',
'態|ㄊㄞˋ|心（底部）|生態、態度;能|ㄋㄥˊ|沒有心或四點底|能力、能量;熊|ㄒㄩㄥˊ|灬（四點底）|貓熊、虎背熊腰'
],[
'狐|ㄏㄨˊ|犭（動物）|狐狸;孤|ㄍㄨ|子（子字旁）|孤單、孤獨;抓|ㄓㄨㄚ|扌＋爪（手）|抓癢、抓頭',
'密|ㄇㄧˋ|山（底部）|祕密、保密;蜜|ㄇㄧˋ|虫（底部）|蜂蜜、甜蜜',
'鴉|ㄧㄚ|牙＋鳥|烏鴉、鴉雀無聲;鴨|ㄧㄚ|甲＋鳥|鴨子、雞同鴨講',
'計|ㄐㄧˋ|言（言字旁）|妙計、計算;針|ㄓㄣ|金（金字旁）|針線、別針',
'壯|ㄓㄨㄤˋ|士（右邊）|強壯、年輕力壯;狀|ㄓㄨㄤˋ|犬（右邊）|形狀、狀態',
'泥|ㄋㄧˊ|泥土|泥巴、泥土;泥|ㄋㄧˋ|固執、不變通|拘泥'
],[
'悅|ㄩㄝˋ|忄（心情）|愉悅、和悅;說|ㄕㄨㄛ|言（說話）|說話、聽說',
'訪|ㄈㄤˇ|言（詢問）|拜訪、訪問;防|ㄈㄤˊ|阝（左耳旁）|預防、防止;仿|ㄈㄤˇ|亻（人）|模仿、仿效;紡|ㄈㄤˇ|糸（絲線）|紡織、紡紗',
'免|ㄇㄧㄢˇ|沒有尾巴的一點|免得、免疫;兔|ㄊㄨˋ|多一點（兔尾）|兔子、兔毛',
'漫|ㄇㄢˋ|氵（水字旁）|漫長、漫畫;慢|ㄇㄢˋ|忄（心字旁）|緩慢、慢跑',
'盼|ㄆㄢˋ|目（眼睛）|盼望、期盼;扮|ㄅㄢˋ|扌（手）|打扮、扮演',
'枯|ㄎㄨ|木（樹木）|乾枯、枯木;估|ㄍㄨ|亻（人）|估價、評估',
'鑽|ㄗㄨㄢ|金（金字旁）|鑽洞、鑽孔;讚|ㄗㄢˋ|言（稱讚）|讚美、讚賞',
'悟|ㄨˋ|忄（心裡明白）|恍然大悟、領悟;語|ㄩˇ|言（說話）|語言、詞語',
'拆|ㄔㄞ|斥（多一點）|拆除、拆掉;折|ㄓㄜˊ|斤（沒有點）|打折、折扣',
'曲|ㄑㄩˇ|歌曲、樂曲|歌曲、舞曲;曲|ㄑㄩ|彎曲、不直|彎曲、曲折',
'鑽|ㄗㄨㄢ|穿過、打孔|鑽洞、鑽孔;鑽|ㄗㄨㄢˋ|工具或寶石|鑽石、電鑽',
'盛|ㄕㄥˋ|興旺、繁盛|盛開、盛大;盛|ㄔㄥˊ|把東西裝進容器|盛飯、盛湯'
],[
'農|ㄋㄨㄥˊ|沒有水字旁|農場、農夫;濃|ㄋㄨㄥˊ|氵（水字旁）|濃厚、濃密',
'慕|ㄇㄨˋ|㣺（心，底部）|羨慕、仰慕;幕|ㄇㄨˋ|巾（布）|布幕、螢幕;募|ㄇㄨˋ|力（底部）|勸募、招募;墓|ㄇㄨˋ|土（底部）|墳墓、墓碑',
'仿|ㄈㄤˇ|亻（人）|模仿、仿冒;訪|ㄈㄤˇ|言（詢問）|拜訪、訪問;彷|ㄈㄤˇ|彳（雙人旁）|彷彿;紡|ㄈㄤˇ|糸（絲線）|紡織、紡紗',
'優|ㄧㄡ|亻（人）|優雅、優秀;憂|ㄧㄡ|沒有單人旁|憂心、憂愁',
'淚|ㄌㄟˋ|氵（水）|眼淚、流淚;捩|ㄌㄧㄝˋ|扌（手）|轉捩點;戾|ㄌㄧˋ|沒有左旁|暴戾、戾氣',
'咬|ㄧㄠˇ|口（嘴巴）|咬牙、咬緊;佼|ㄐㄧㄠˇ|亻（人）|佼佼',
'揮|ㄏㄨㄟ|扌（手的動作）|發揮、揮舞;輝|ㄏㄨㄟ|光（光亮）|輝煌、光輝',
'冠|ㄍㄨㄢ|帽子、頭上的東西|雞冠、皇冠;冠|ㄍㄨㄢˋ|第一名|冠軍、奪冠'
]];
const comparisonGroups=comparisonSource.map(g=>g.map(s=>s.split(';').map(x=>x.split('|'))));
const comparisonStyle=document.createElement('style');comparisonStyle.textContent=`.compare-section{border:1px solid #d8c6dc;border-radius:18px;padding:18px;margin:18px 0;background:#fffdf8}.compare-section h3{color:#76518e;margin:0 0 12px;font-size:24px}.compare-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px}.compare-tile{text-align:center;background:#f5eef8;border:1px solid #e4d6ec;border-radius:13px;padding:12px 8px;display:flex;flex-direction:column;gap:5px}.compare-glyph{font: bold clamp(46px,7vw,78px)/1.2 'Kaiti TC','BiauKai',serif;color:#52336c}.compare-part{color:#a44943;font-weight:bold;font-size:18px}.compare-sound{font-size:23px}.compare-words{font-size:20px;font-weight:bold}.compare-hint{font-size:17px;color:#6d5c6d}.compare-section .muted{margin-bottom:0}@media(max-width:540px){.compare-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.compare-tile{padding:8px 4px}}`;document.head.append(comparisonStyle);
function comparisonRoom(){let gs=comparisonGroups[current];show(back()+`<button onclick="wordRoom()">← 生字與詞語</button><h1>字型字音比一比</h1><p>第${current+7}課・${lessons[current]}｜${gs.length}組</p><p>先看字的部件，再讀讀例詞，想想它們的意思有什麼不同。</p>${gs.map((g,i)=>{let multi=g.every(x=>x[0]===g[0][0]);let same=g.every(x=>x[1]===g[0][1]);return `<section class="compare-section"><h3>${i+1}. ${multi?'多音字｜同一個字，不同讀音':same?'同音字｜讀音相同，寫法不同':'形近字｜長得相像，讀音或意思不同'}</h3><div class="compare-grid">${g.map(([c,z,p,w])=>`<article class="compare-tile"><div class="compare-glyph">${c}</div><div class="compare-sound">${z}</div><div class="compare-part">${p}</div><div class="compare-words">${w}</div></article>`).join('')}</div></section>`}).join('')}<button onclick="comparisonQuiz()">開始練習 →</button>`)}
function comparisonQuiz(){let qs=[];comparisonGroups[current].forEach((g,i)=>{let multi=g.every(x=>x[0]===g[0][0]);g.forEach(([c,z,p,w],j)=>{let word=w.split('、')[0];let options=[...new Set(g.map(x=>multi?x[1]:x[0]))];qs.push({id:`cmp-${current}-${i}-${j}`,prompt:multi?`${word}中的「${c}」怎麼讀？`:word.replace(c,'□'),options,answer:multi?z:c,why:`${word}：${p}。`})})});quiz('字型字音・練習',qs,false,'<button onclick="comparisonRoom()">← 回到比較卡</button>')}
const wordRoomWithCards=wordRoom;wordRoom=function(){wordRoomWithCards();let old=[...page.querySelectorAll('.card')].find(x=>x.querySelector('h2')?.textContent==='字形比一比');if(old){old.innerHTML=`<h2>字型字音比一比</h2><p>${comparisonGroups[current].length}組形近字、同音字與多音字，並排比較部件、注音和造詞。</p><button onclick="comparisonRoom()">打開比較卡 →</button>`}};
