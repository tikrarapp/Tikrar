
/* ---------- Mushaf data (Madinah mushaf, 604 pages) ---------- */
const SURAHS=[["Al-Fatihah",1],["Al-Baqarah",2],["Al Imran",50],["An-Nisa",77],["Al-Ma'idah",106],["Al-An'am",128],["Al-A'raf",151],["Al-Anfal",177],["At-Tawbah",187],["Yunus",208],["Hud",221],["Yusuf",235],["Ar-Ra'd",249],["Ibrahim",255],["Al-Hijr",262],["An-Nahl",267],["Al-Isra",282],["Al-Kahf",293],["Maryam",305],["Taha",312],["Al-Anbiya",322],["Al-Hajj",332],["Al-Mu'minun",342],["An-Nur",350],["Al-Furqan",359],["Ash-Shu'ara",367],["An-Naml",377],["Al-Qasas",385],["Al-Ankabut",396],["Ar-Rum",404],["Luqman",411],["As-Sajdah",415],["Al-Ahzab",418],["Saba",428],["Fatir",434],["Ya-Sin",440],["As-Saffat",446],["Sad",453],["Az-Zumar",458],["Ghafir",467],["Fussilat",477],["Ash-Shura",483],["Az-Zukhruf",489],["Ad-Dukhan",496],["Al-Jathiyah",499],["Al-Ahqaf",502],["Muhammad",507],["Al-Fath",511],["Al-Hujurat",515],["Qaf",518],["Adh-Dhariyat",520],["At-Tur",523],["An-Najm",526],["Al-Qamar",528],["Ar-Rahman",531],["Al-Waqi'ah",534],["Al-Hadid",537],["Al-Mujadila",542],["Al-Hashr",545],["Al-Mumtahanah",549],["As-Saff",551],["Al-Jumu'ah",553],["Al-Munafiqun",554],["At-Taghabun",556],["At-Talaq",558],["At-Tahrim",560],["Al-Mulk",562],["Al-Qalam",564],["Al-Haqqah",566],["Al-Ma'arij",568],["Nuh",570],["Al-Jinn",572],["Al-Muzzammil",574],["Al-Muddaththir",575],["Al-Qiyamah",577],["Al-Insan",578],["Al-Mursalat",580],["An-Naba",582],["An-Nazi'at",583],["Abasa",585],["At-Takwir",586],["Al-Infitar",587],["Al-Mutaffifin",587],["Al-Inshiqaq",589],["Al-Buruj",590],["At-Tariq",591],["Al-A'la",591],["Al-Ghashiyah",592],["Al-Fajr",593],["Al-Balad",594],["Ash-Shams",595],["Al-Layl",595],["Ad-Duha",596],["Ash-Sharh",596],["At-Tin",597],["Al-Alaq",597],["Al-Qadr",598],["Al-Bayyinah",598],["Az-Zalzalah",599],["Al-Adiyat",599],["Al-Qari'ah",600],["At-Takathur",600],["Al-Asr",601],["Al-Humazah",601],["Al-Fil",601],["Quraysh",602],["Al-Ma'un",602],["Al-Kawthar",602],["Al-Kafirun",603],["An-Nasr",603],["Al-Masad",603],["Al-Ikhlas",604],["Al-Falaq",604],["An-Nas",604]];
const JUZ=[1,22,42,62,82,102,121,142,162,182,201,222,242,262,282,302,322,342,362,382,402,422,442,462,482,502,522,542,562,582];
const TOTAL=604;
const SURAH_END=[1, 49, 76, 106, 127, 150, 176, 186, 207, 221, 235, 248, 255, 261, 267, 281, 293, 304, 312, 321, 331, 341, 349, 359, 366, 376, 385, 396, 404, 410, 414, 417, 427, 434, 440, 445, 452, 458, 467, 476, 482, 489, 495, 498, 502, 506, 510, 515, 517, 520, 523, 525, 528, 531, 534, 537, 541, 545, 548, 551, 552, 554, 555, 557, 559, 561, 564, 566, 568, 570, 571, 573, 575, 577, 578, 580, 581, 583, 584, 585, 586, 587, 589, 589, 590, 591, 592, 592, 594, 594, 595, 596, 596, 596, 597, 597, 598, 599, 599, 600, 600, 600, 601, 601, 601, 602, 602, 602, 603, 603, 603, 604, 604, 604];
function onPage(p){const out=[];SURAHS.forEach(([n,st],i)=>{if(st<=p&&SURAH_END[i]>=p)out.push(i+1)});return out}
function PL(p){return p<=2?8:15}
function surahName(n){return SURAHS[n-1][0]}
let ITEMS=null,ITEM_BY_KEY=null,ITEMS_BY_PAGE=null;
function fwd(){return !!(S&&S.settings&&S.settings.seqDir==='baqarah')}
function seqItems(){if(ITEMS&&ITEMS.fwd===fwd())return ITEMS;const out=[];const F=fwd();
  for(let j=0;j<SURAHS.length;j++){const i=F?j:SURAHS.length-1-j;const n=i+1,st=SURAHS[i][1],en=SURAH_END[i];
    for(let p=st;p<=en;p++){const prev=out[out.length-1];const local=st===en;
      if(local&&prev&&prev.p===p&&prev.local){prev.ss.push(n);continue}
      out.push({p,ss:[n],local})}}
  out.forEach(it=>{it.k=it.p+'|'+it.ss.join(',')});
  out.fwd=F;ITEMS=out;ITEM_BY_KEY={};ITEMS_BY_PAGE={};out.forEach((it,i)=>{it.i=i;ITEM_BY_KEY[it.k]=it;(ITEMS_BY_PAGE[it.p]=ITEMS_BY_PAGE[it.p]||[]).push(it)});return out}
function itemOf(p,k){seqItems();return (k&&ITEM_BY_KEY[k])||(ITEMS_BY_PAGE[p]||[])[0]||null}
function itemShared(it){seqItems();return !!it&&(ITEMS_BY_PAGE[it.p]||[]).length>1}
function itemName(it){return it.ss.length>2?surahName(it.ss[0])+' – '+surahName(it.ss[it.ss.length-1]):it.ss.map(surahName).join(', ')}
function lessonItem(l){return itemOf(l.pages[0],l.keys&&l.keys[0])}
function surahOf(p){let s=SURAHS[0][0];for(const [n,st] of SURAHS){if(st<=p)s=n;else break}return s}
function juzOf(p){let j=1;JUZ.forEach((st,i)=>{if(st<=p)j=i+1});return j}
function pageMeta(p){const s=onPage(p).map(surahName);return (s.length>2?s[0]+' – '+s[s.length-1]:s.join(', '))+' · Juz '+juzOf(p)}
/* Page order. 'surah': An-Nas back to Al-Fatihah, each surah from its first page forward. */
function ownerSurah(p,k){const it=itemOf(p,k);return it?surahName(it.ss[0]):surahOf(p)}
function surahProgress(p,k){const it=itemOf(p,k);if(!it)return'';if(it.ss.length>1)return 'Surahs '+itemName(it)+' · whole surahs';const n=it.ss[0];const blk=seqItems().filter(x=>x.ss.includes(n));return 'Surah '+surahName(n)+' · page '+(blk.indexOf(it)+1)+' of '+blk.length+(itemShared(it)?' · '+surahName(n)+' part only':'')}
function range(pages){if(!pages.length)return'';const a=[...pages].sort((x,y)=>x-y);const out=[];let s=a[0],e=a[0];for(let i=1;i<=a.length;i++){if(a[i]===e+1){e=a[i]}else{out.push(s===e?''+s:s+'–'+e);s=e=a[i]}}return out.join(', ')}

/* ---------- State ---------- */
const STEP_DEF=[{id:"reps",on:true,req:true,count:20}];
const STEP_STD=[["listen","Listen to a reciter",3],["tafsir","Read the tafsir",1],["memo","Memorize the page",1],["rec","Record recitations",3],["reps","Repeat from memory",20]];
const STEP_SHORT={listen:"Listen",tafsir:"Tafsir",memo:"Memorize",rec:"Record",reps:"Repeat"};
const STEP_NAMES={listen:"Listen to a reciter",tafsir:"Read the tafsir",memo:"Memorize the page",rec:"Record recitations",reps:"Repeat from memory"};
const DEF={ladder:[10,5],partReps:10,partKeep:0,dayStart:3,joinReps:0,weakClear:20,weakL1:10,weakL2:20,weakL3:40,priorConn:0,steps:STEP_DEF.map(x=>({...x})),priorTo:0,priorPart:0,order:"surah",startPage:604,dir:-1,ppd:'half',listen:3,rec:3,reps:40,yreps:5,connTarget:10,cycle:6,revPpd:20,weakLad:[10,5],rest:[],prior:""};
const LS='tikrar-tracker-v1';
const CLIENT=Math.random().toString(36).slice(2);
function fresh(){return{v:1,setup:false,settings:{...DEF},lessons:[],logs:{},done:{},revCursor:0,weak:{},miss:{},cc:{},pp:{},wk:{},wkNo:{},recovered:[],revLog:{},revStack:[],revExtra:{},revNum:{},revTicks:{},round:null,rm:null,steps2:1,updated:0}}
function repairLessons(s){let n=0;const td=dk();
  s.lessons.sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:(a.n-b.n));
  const seen={};const before=s.lessons.length;s.lessons=s.lessons.filter(l=>{const k=((l.keys&&l.keys[0])||l.pages.join(','))+'@'+(l.lines?l.lines.join('-'):'all');if(seen[k]&&!(l.st>0))return false;seen[k]=1;return true});n+=before-s.lessons.length;
  const ends={};s.lessons.forEach(l=>{if(!l.lines)return;const key=(l.keys&&l.keys[0])||String(l.pages[0]);const prev=ends[key]||0;if(l.lines[0]<=prev&&prev<PL(l.pages[0])){const len=l.lines[1]-l.lines[0];const a=prev+1;l.lines=[a,Math.min(PL(l.pages[0]),a+len)];n++}ends[key]=Math.max(prev,l.lines[1])});
  let li=-1;s.lessons.forEach((l,i)=>{if(l.date<td&&l.st>0)li=i});s.lessons.forEach((l,i)=>{if(i<li&&!(l.st>0)){l.st=99;l.sd=l.date;n++}});
  if(n)s.updated=Date.now();return n}
function normalize(o){const f=fresh();if(!o||typeof o!=='object')return f;const s={...f,...o};if(o.settings&&!o.v51){o.settings.partKeep=0;o.settings.joinReps=0;if(!o.settings.revPpd)o.settings.revPpd=20;o.settings.lockLate=false;const W=o.wk||{};Object.keys(W).forEach(k=>{W[k]={since:W[k].since||dk(),k:0,c:0,cd:null,dn:null}})}s.v51=1;if(!s.ext)s.ext={};if(!o.v55){if(s.settings){if(s.settings.ppd!=null)s.settings.ppd=normAmt(s.settings.ppd);if(s.settings.ladder&&s.settings.ladder.length>2)s.settings.ladder=s.settings.ladder.slice(0,2)}if(s.rm&&s.rm.on)s.rm={...s.rm,on:false}}s.v55=1;if(!o.v58h){if(o.v55&&s.settings&&s.settings.ppd==='8L')s.settings.ppd='half'}s.v58h=1;if(o.lessons&&!o.fixJ4){s.fixJ4=1;if(o.settings&&o.settings.joinReps===30)o.settings.joinReps=20;const yd=fromKey(dk());yd.setDate(yd.getDate()-1);const ydk=dk(yd);(o.lessons||[]).forEach(l=>{if(l.lines&&!l.virtual&&!(l.lines[0]<=1&&l.lines[1]>=PL(l.pages[0]))&&!(l.lines[0]>1&&l.lines[1]>=PL(l.pages[0]))&&(l.st||0)>=1&&l.sd&&l.sd<ydk)l.st=99})}else s.fixJ4=1;s.rm=null;s.settings={...DEF,...(o.settings||{})};if(o.settings&&!o.settings.order)s.settings.order=o.settings.dir===-1?'backward':'forward';['logs','done','weak','miss','cc','pp','wk','wkNo','revExtra','revNum','revTicks'].forEach(k=>{if(!s[k]||typeof s[k]!=='object')s[k]={}});if(!Array.isArray(s.lessons))s.lessons=[];s.lessons.sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:(a.n-b.n));if(!s.fixLad){s.fixLad=1;const td=dk();s.lessons.forEach(l=>{if(l.st!=null)return;if(l.yDate){if(l.yDate===td){l.st=1;l.sd=td}else{l.st=99;l.sd=l.yDate}}else l.st=0})}if(!Array.isArray(s.settings.ladder)||!s.settings.ladder.length)s.settings.ladder=[10,5];if(!s.fixLad2){s.fixLad2=1;if(s.settings.joinReps===40)s.settings.joinReps=30;s.lessons.forEach(l=>{if(l.lines&&l.lines[0]>1&&l.lines[1]>=PL(l.pages[0])&&l.qt==null&&(l.st||0)>0){l.qt=1;l.qd=l.sd||l.date}})}repairLessons(s);
  if(!o.steps2){s.steps2=1;s.settings.steps=STEP_DEF.map(x=>({...x}));s.settings.priorConn=0}
  if(!s.fixYq){s.fixYq=1;const lim=fromKey(dk());lim.setDate(lim.getDate()-7);const lk=dk(lim);s.lessons.forEach(l=>{if(!l.yDate&&l.date<lk)l.yDate=l.date});const tg=s.logs[dk()];if(tg&&tg.y){const pr=s.lessons.filter(l=>l.date<dk()&&!l.yDate);if(pr.length){tg.yc=tg.yc||{};tg.yc[pr[pr.length-1].n]=tg.y}}}
  if(!s.fix3am&&s.lessons.length){s.fix3am=1;const last=s.lessons[s.lessons.length-1];const td=dk();if(last&&!last.at&&last.date===td){const y=fromKey(td);y.setDate(y.getDate()-1);const yk=dk(y);if(!s.lessons.some(l=>l.date===yk)){last.date=yk;s.updated=Date.now()}}}else if(!s.fix3am)s.fix3am=1;s.lessons.forEach(l=>{if(l.half){l.lines=l.half===1?[1,8]:[9,15];delete l.half}});Object.keys(s.pp||{}).forEach(k=>{const m=k.match(/^(\d+)h([12])$/);if(m){s.pp[m[1]+'L'+(m[2]==='1'?1:9)]=s.pp[k];delete s.pp[k]}});Object.values(s.logs||{}).forEach(g=>{if(g&&g.ppd!=null)g.ppd=normAmt(g.ppd)});if(!s.revLog||typeof s.revLog!=='object')s.revLog={};if(!s.revExtra||typeof s.revExtra!=='object')s.revExtra={};{const td=dk();Object.keys(s.revLog).filter(k=>k>td).sort().forEach(k=>{(s.revExtra[td]=s.revExtra[td]||[]).push(s.revLog[k]);delete s.revLog[k]});(s.revStack||[]).forEach(e=>{if(e.date>td){e.date=td;e.extra=true}})}if(!Array.isArray(s.revStack))s.revStack=[];{const tg=s.logs&&s.logs[dk()];if(tg&&tg.revDone&&tg.revPortion&&!s.revLog[dk()]){s.revLog[dk()]=tg.revPortion;s.revStack.push({date:dk(),prev:tg.revPrev||0})}}if(!Array.isArray(s.recovered))s.recovered=[];if(!o.wk20){s.settings.weakClear=20;s.wk20=1}if(!o.wkLv){s.wkLv=1;s.settings.weakL2=s.settings.weakClear||20;Object.keys(s.wk||{}).forEach(k=>{if(!s.wk[k].level)s.wk[k].level=2})}Object.keys(s.weak).forEach(k=>{if(s.weak[k]&&!s.wk[k])s.wk[k]={since:dk(),reviews:0,clean:0,mistakes:0,last:null,note:''}});s.weak={};Object.keys(s.wk).forEach(k=>s.weak[k]=1);if(!o.pp){const tl=s.logs[dk()];if(tl&&tl.pages)Object.keys(tl.pages).forEach(k=>{s.pp[k]=tl.pages[k]})}s.settings.order='surah';s.settings.startPage=TOTAL;if(!Array.isArray(s.settings.rest))s.settings.rest=[];if(!Array.isArray(s.settings.steps))s.settings.steps=STEP_DEF.map(x=>({...x}));s.settings.steps=s.settings.steps.filter(x=>x&&x.id&&(STEP_NAMES[x.id]||x.custom));STEP_DEF.forEach(d=>{if(!s.settings.steps.some(x=>x.id===d.id))s.settings.steps.push({...d,on:false})});s.settings.steps.forEach(z=>{if(!(z.count>=1))z.count=z.id==='listen'?(o.settings&&o.settings.listen)||3:z.id==='rec'?(o.settings&&o.settings.rec)||3:z.id==='reps'?(o.settings&&o.settings.reps)||40:1});s.settings.ppd=normAmt(s.settings.ppd);return s}
var TOFF=0,DEMO=false;
const AMTS=['1L','2L','3L','quarter','4L','5L','third','6L','7L','half','9L','10L','11L','12L','13L','14L','1','2','3'];
let S=fresh();let LOAD_FAIL=false;
(function(){let raw=null;try{raw=localStorage.getItem(LS)}catch(e){}
  if(!raw)return;
  try{const o=JSON.parse(raw);S=normalize(o);try{if((o.lessons||[]).length||(o.settings&&o.settings.priorTo))localStorage.setItem(LS+'-bak',raw)}catch(e){}}
  catch(e){LOAD_FAIL=true;try{localStorage.setItem(LS+'-rescue',raw)}catch(_){}}
  if(LOAD_FAIL){try{const b=localStorage.getItem(LS+'-bak');if(b)S=normalize(JSON.parse(b))}catch(e){}}
})();
const ui={openStep:{},tab:'today',confirmReset:false,confirmUndo:false,sync:'device'};

function dayStartH(){const v=S&&S.settings?S.settings.dayStart:3;return v>=0&&v<=6?v:3}
function appNow(){return new Date(Date.now()+TOFF-dayStartH()*3600e3)}
function dk(d=appNow()){const z=n=>String(n).padStart(2,'0');return d.getFullYear()+'-'+z(d.getMonth()+1)+'-'+z(d.getDate())}
const TODAY=()=>dk();
function fromKey(k){return new Date(k+'T12:00:00')}
function normAmt(v){if(v===0.5||v==='0.5'||v==='8L')return'half';v=String(v);if(v==='15L')return'1';return AMTS.includes(v)?v:'1'}
const PFRAC={half:2,third:3,quarter:4};
function amtList(cur){return AMTS.filter(k=>!['4L','5L'].includes(k)||k===cur)}
function amtOpt(k){return amtLabel(k)+({quarter:' (3–4 lines)',third:' (5 lines)',half:' (7–8 lines)','1':' (15 lines)'}[k]||'')}
function amtPages(k){return /L$/.test(k)?parseInt(k)/15:PFRAC[k]?1/PFRAC[k]:parseInt(k)}
function amtLabel(k){return /L$/.test(k)?(parseInt(k)===1?'1 line':parseInt(k)+' lines'):k==='half'?'½ page':k==='third'?'⅓ page':k==='quarter'?'¼ page':(k==='1'?'1 page':k+' pages')}
function linesTxt(ln){return ln[0]===ln[1]?'line '+ln[0]:'lines '+ln[0]+'–'+ln[1]}
function dayPpd(t=TODAY()){const lg=S.logs[t];return normAmt((lg&&lg.ppd)||S.settings.ppd)}
function log(day=TODAY()){return S.logs[day]||(S.logs[day]={pages:{},conn:{},revChk:{},y:0})}
function aheadMemDate(){let m=TODAY();S.lessons.forEach(l=>{if(l.date>m)m=l.date});const d=fromKey(m);d.setDate(d.getDate()+1);return dk(d)}
function workTarget(){const tp=todaysPages();if(tp.done&&ui.aheadMem){const d=aheadMemDate();return{...lessonFor(d),date:d,ahead:true}}return{...tp,date:TODAY()}}
function pkey(p){const tp=workTarget();const i=tp.pages.indexOf(p);const it=i>=0&&tp.keys?itemOf(p,tp.keys[i]):null;const sfx=it&&it!==itemOf(p)?'S'+it.ss[0]:'';return (tp.lines&&tp.pages[0]===p?p+'L'+tp.lines[0]:''+p)+sfx}
function pst(p){const k=pkey(p);return S.pp[k]||(S.pp[k]={n:{},recReset:0,miss:0})}
const fmt=(d,o)=>d.toLocaleDateString(undefined,o);
function hijri(){const d=appNow();
  try{const parts=new Intl.DateTimeFormat('en-u-ca-islamic-umalqura',{day:'numeric',month:'long',year:'numeric'}).formatToParts(d);const m=(parts.find(p=>p.type==='month')||{}).value||'';
    if(/^(Muharram|Safar|Rabi|Jumada|Rajab|Sha|Ramadan|Shaw|Dhu)/i.test(m)&&!parts.some(p=>p.type==='era'&&/BC/i.test(p.value))){const g=t=>(parts.find(p=>p.type===t)||{}).value||'';return g('day')+' '+m+' '+g('year').replace(/\D/g,'')}}catch(e){}
  const M=['Muharram','Safar','Rabi I','Rabi II','Jumada I','Jumada II','Rajab','Shaʿban','Ramadan','Shawwal','Dhuʻl-Qiʿdah','Dhuʻl-Hijjah'];
  const jd=Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)+2440588;let l=jd-1948440+10632;const n=Math.floor((l-1)/10631);l=l-10631*n+354;
  const j=Math.floor((10985-l)/5316)*Math.floor(50*l/17719)+Math.floor(l/5670)*Math.floor(43*l/15238);l=l-Math.floor((30-j)/15)*Math.floor(17719*j/50)-Math.floor(j/16)*Math.floor(15238*j/43)+29;
  const mo=Math.floor(24*l/709),day=l-Math.floor(709*mo/24),y=30*n+j-30;return M[mo-1]?`${day} ${M[mo-1]} ${y}`:''}
const BOOK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 5h6a4 4 0 0 1 4 4v11a3 3 0 0 0-3-3H2z"/><path d="M22 5h-6a4 4 0 0 0-4 4v11a3 3 0 0 1 3-3h7z"/></svg>';
function mvAttrs(p,ln,ctx){return `data-act="mv" data-p="${p}"${ln?` data-ln="${ln[0]}-${ln[1]}"`:''}${ctx?` data-ctx="${esc(ctx)}"`:''}`}
function mvBtn(p,ln,ctx,label,cls){return `<button class="btn mvb ${cls||''}" ${mvAttrs(p,ln,ctx)}>${BOOK}${label||'Open in mushaf'}</button>`}
function mvIcon(p,ln,ctx){return `<button class="mini mvi" ${mvAttrs(p,ln,ctx)} aria-label="Open page ${p} in the mushaf">${BOOK}</button>`}
function toast(msg,undo){let el=document.getElementById('toast');if(!el){el=document.createElement('div');el.id='toast';el.setAttribute('role','status');document.body.appendChild(el)}
  el.innerHTML=`<span>${esc(msg)}</span>${undo?`<button data-act="${undo}">Undo</button>`:''}`;el.className='show'+(ui.mv?' top':'');clearTimeout(toast.t);toast.t=setTimeout(()=>{el.className=''},7000)}
function hideToast(){const el=document.getElementById('toast');if(el)el.className=''}
function nextStep(tab){const s=status(),L=todaySteps(s),me=L.find(x=>x.tab===tab);if(!me)return '';const i=L.indexOf(me);
  if(me.st==='todo'){const nx=L.slice(i+1).find(x=>x.st!=='empty');return nx?`<button class="nxq" data-act="tab" data-v="${nx.tab}">Next: ${esc(nx.t)} ›</button>`:''}
  const nx=me.st==='empty'?L.slice(i+1).find(x=>x.st==='todo'):L.slice(i+1).concat(L.slice(0,i)).find(x=>x.st==='todo');
  if(!nx&&me.st==='empty')return `<button class="btn block nxt" data-act="tab" data-v="today">Back to Today</button>`;
  return nx?`<button class="btn pri block nxt" data-act="tab" data-v="${nx.tab}">Next: ${esc(nx.t)} →</button>`:`<button class="btn block nxt" data-act="tab" data-v="today">All done today · Back to Today ✓</button>`}
function ql(p,txt,ln,ctx){return `<button class="ql" data-act="mv" data-p="${p}"${ln?` data-ln="${ln[0]}-${ln[1]}"`:''}${ctx?` data-ctx="${esc(ctx)}"`:''} title="Open page ${p}">${txt}</button>`}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ---------- Schedule logic ---------- */
function surahBlock(n){return seqItems().filter(x=>x.ss.includes(n)).map(x=>x.p)}
function surahItems(n){return seqItems().filter(x=>x.ss.includes(n))}
function priorItems(){const out=new Set();const st=S.settings;
  if(st.priorTo>=1){const F=fwd();seqItems().forEach(x=>{if(F?Math.max(...x.ss)<=st.priorTo:Math.min(...x.ss)>=st.priorTo)out.add(x.k)});let n=st.priorTo+(F?1:-1);while(n>=1&&n<=114&&!surahItems(n).length)n+=F?1:-1;if(n>=1&&n<=114)surahItems(n).slice(0,st.priorPart||0).forEach(x=>out.add(x.k))}
  (S.settings.prior||'').split(/[,\s]+/).forEach(t=>{const m=t.match(/^(\d+)(?:[-–](\d+))?$/);if(!m)return;let a=+m[1],b=m[2]?+m[2]:a;if(a>b)[a,b]=[b,a];for(let p=Math.max(1,a);p<=Math.min(TOTAL,b);p++)(ITEMS_BY_PAGE[p]||[]).forEach(x=>out.add(x.k))});
  return out}
function priorSet(){seqItems();const s=new Set();priorItems().forEach(k=>s.add(ITEM_BY_KEY[k].p));return s}
function memItems(){const out=priorItems();S.lessons.forEach(l=>{if(l.lines&&l.lines[1]<PL(l.pages[0])&&!(l.keys&&itemShared(lessonItem(l))))return;if(l.keys)l.keys.forEach(k=>out.add(k));else l.pages.forEach(p=>(ITEMS_BY_PAGE[p]||[]).forEach(x=>out.add(x.k)))});return out}
function memorizedSet(){const mi=memItems(),s=new Set();Object.keys(ITEMS_BY_PAGE).forEach(p=>{if(ITEMS_BY_PAGE[p].every(x=>mi.has(x.k)))s.add(+p)});return s}
const INT={light:[10,5,3],standard:[20,10,5],strong:[30,15,7]};const INT_N={light:'Light',standard:'Standard',strong:'Strong',custom:'Custom'};
function intVals(){const st=S.settings,z=st.steps.find(q=>q.id==='reps');const l=st.ladder||[10,5];return[z?z.count|0:0].concat(l.map(x=>x|0))}
function intKey(){const v=intVals();return Object.keys(INT).find(k=>INT[k].join()===v.join()&&(S.settings.ladder||[]).length===2)||'custom'}
function setInt(v){const st=S.settings,z=st.steps.find(q=>q.id==='reps');if(z)z.count=Math.max(1,v[0]|0);st.ladder=v.slice(1).map(x=>Math.max(1,x|0))}
function weakLadder(){return (S.settings.weakLad||[10,5]).map(x=>Math.max(1,x|0))}
function pageLadder(){return (S.settings.ladder||[10,5]).map(x=>Math.max(1,x|0))}
function isPartial(l){return !!(l&&l.lines)&&!(l.lines[0]<=1&&l.lines[1]>=PL(l.pages[0]))&&!(l.keys&&itemShared(lessonItem(l)))}
function tracks(l){if(!l||l.virtual)return[];return[{id:'m',lad:pageLadder(),kind:isPartial(l)?'part':'page'}]}
function joinLines(l){return l.lines?[Math.max(1,l.lines[0]-1),l.lines[1]]:null}
function tSt(l,tr){return Math.min(l.st||0,tr.lad.length)}
function tSd(l,tr){return l.sd||null}
function tDone(l,tr){return tSt(l,tr)>=tr.lad.length}
function ladderComplete(l){return !!l.virtual||tracks(l).every(tr=>tDone(l,tr))}
function lastStep(l){let m=l.date;tracks(l).forEach(tr=>{const d=tSd(l,tr);if(d&&d>m)m=d});return m}
function inConn(l,t){return !!l.virtual||(ladderComplete(l)&&lastStep(l)<t)}
/* Whether a portion has finished Strengthen, and finished Seal, is otherwise worked out from the
   current settings, so adding a Strengthen day or raising the Seal days would pull every finished
   page back into those steps. freezeGraduates() records it on the lesson; call it before either
   setting changes. */
function sealOver(l,lg,tgt){return !!l.sealed||ccBefore(l.n,lg)>=tgt}
function freezeGraduates(){const t=TODAY(),lg=S.logs[t]||{},tgt=Math.max(1,S.settings.connTarget|0);
  S.lessons.forEach(l=>{if(!inConn(l,t))return;l.st=99;if(ccBefore(l.n,lg)>=tgt)l.sealed=1})}
function nextDay(k){const d=fromKey(k);d.setDate(d.getDate()+1);return dk(d)}
function recentItems(t,lg){const out=[];S.lessons.filter(l=>l.date<t).slice().reverse().forEach(l=>{const trs=tracks(l);trs.forEach(tr=>{const sd=tSd(l,tr),dt=sd===t;if(tDone(l,tr)&&!dt)return;
  const k=dt?Math.max(0,tSt(l,tr)-1):tSt(l,tr);const target=tr.lad[k]||1;const key=l.n+'';const prev=dt?(l.psd||l.date):(sd||l.date);
  out.push({l,tr,k,key,target,count:dt?target:Math.min(target,(lg.yc&&lg.yc[key])||0),doneToday:dt,late:!dt&&nextDay(prev)<t})})});return out}
function itemTitle(x){const l=x.l,p=l.pages[0];if(x.tr.kind==='part')return `Page ${p} · ${linesTxt(l.lines)}`;
  return 'Page '+lessonLabel(l)}
function dayOneReps(){const z=S.settings.steps.find(q=>q.id==='reps'&&q.on);return z?Math.max(1,z.count|0):0}

function lessonLabel(l){const it=l.pages.length===1?lessonItem(l):null;const part=it&&itemShared(it)?surahName(it.ss[0])+' part':'';const bits=[part,l.lines&&!part?linesTxt(l.lines):''].filter(Boolean);return range(l.pages)+(bits.length?' · '+bits.join(' · '):'')}
function todaysPages(){return lessonFor(TODAY())}
function lessonFor(t){
  const done=S.lessons.find(l=>l.date===t&&!l.manual);
  if(done)return{pages:done.pages,keys:done.keys||null,lines:done.lines||null,done:true,lesson:done};
  const st=S.settings,mi=memItems(),amt=dayPpd(t),part=!!PFRAC[amt]||/L$/.test(amt);
  const span=(a,p)=>{const m=PL(p);return PFRAC[amt]?[a,Math.min(m,a+Math.ceil(m/PFRAC[amt])-1)]:/L$/.test(amt)?[a,Math.min(m,a+parseInt(amt)-1)]:[a,m]};
  const seq=seqItems();
  const first=seq.find(x=>!mi.has(x.k));
  if(first&&!itemShared(first)){let end=0;S.lessons.forEach(l=>{if(l.lines&&lessonItem(l)===first)end=Math.max(end,l.lines[1])});if(end>0&&end<PL(first.p))return{pages:[first.p],keys:[first.k],lines:span(end+1,first.p),done:false,cont:true}}
  if(seq.every(x=>mi.has(x.k)))return{pages:[],keys:[],lines:null,done:false,finished:true};
  const want=part?1:parseInt(amt),out=[];
  for(const x of seq){if(out.length>=want)break;if(!mi.has(x.k))out.push(x)}
  return{pages:out.map(x=>x.p),keys:out.map(x=>x.k),lines:part&&out.length&&!itemShared(out[0])?span(1,out[0].p):null,done:false};
}
function recentPrior(){const st=S.settings,N=Math.max(0,st.priorConn|0);if(!N)return[];
  const pr=priorItems();const ps=[];seqItems().forEach(x=>{if(pr.has(x.k)&&!ps.includes(x.p))ps.push(x.p)});const lp=new Set();S.lessons.forEach(l=>l.pages.forEach(q=>lp.add(q)));return ps.slice(-N).filter(q=>!lp.has(q))}
function ccBefore(key,lg){return (S.cc[key]||0)-(lg&&lg.conn&&lg.conn[key]?1:0)}
function connLabel(l){return lessonLabel(l)}


/* ---------- Mushaf page viewer ---------- */
const SURAH_AR=["الفاتحة", "البقرة", "آل عمران", "النساء", "المائدة", "الأنعام", "الأعراف", "الأنفال", "التوبة", "يونس", "هود", "يوسف", "الرعد", "ابراهيم", "الحجر", "النحل", "الإسراء", "الكهف", "مريم", "طه", "الأنبياء", "الحج", "المؤمنون", "النور", "الفرقان", "الشعراء", "النمل", "القصص", "العنكبوت", "الروم", "لقمان", "السجدة", "الأحزاب", "سبإ", "فاطر", "يس", "الصافات", "ص", "الزمر", "غافر", "فصلت", "الشورى", "الزخرف", "الدخان", "الجاثية", "الأحقاف", "محمد", "الفتح", "الحجرات", "ق", "الذاريات", "الطور", "النجم", "القمر", "الرحمن", "الواقعة", "الحديد", "المجادلة", "الحشر", "الممتحنة", "الصف", "الجمعة", "المنافقون", "التغابن", "الطلاق", "التحريم", "الملك", "القلم", "الحاقة", "المعارج", "نوح", "الجن", "المزمل", "المدثر", "القيامة", "الانسان", "المرسلات", "النبإ", "النازعات", "عبس", "التكوير", "الإنفطار", "المطففين", "الإنشقاق", "البروج", "الطارق", "الأعلى", "الغاشية", "الفجر", "البلد", "الشمس", "الليل", "الضحى", "الشرح", "التين", "العلق", "القدر", "البينة", "الزلزلة", "العاديات", "القارعة", "التكاثر", "العصر", "الهمزة", "الفيل", "قريش", "الماعون", "الكوثر", "الكافرون", "النصر", "المسد", "الإخلاص", "الفلق", "الناس"];
const MBASE=(typeof location!=='undefined'&&/github\.io$|^localhost$|^127\./.test(location.hostname)?'':'https://tikrarapp.github.io/Tikrar/')+'mushaf/';
const mvFonts={};let mvLay=null,mvLayP=null;
const APPV=106;
function sysDark(){try{return matchMedia('(prefers-color-scheme: dark)').matches}catch(e){return false}}
function appDark(){const t=S.settings.theme;return t==='dark'?true:t==='light'?false:sysDark()}
function applyTheme(){try{const r=document.documentElement,t=S.settings.theme;if(t==='light'||t==='dark')r.dataset.theme=t;else delete r.dataset.theme;r.dataset.eff=appDark()?'dark':'light';const c=appDark()?'#0B1410':'#F4F1EA';document.querySelectorAll('meta[name="theme-color"]').forEach(m=>{m.setAttribute('content',c)});if(window.AndroidBridge&&AndroidBridge.setTheme)AndroidBridge.setTheme(appDark())}catch(e){}}
function mvDark(){const m=S.settings.mvTheme||'auto';if(m==='dark')return true;if(m==='light')return false;return appDark()}
async function mvCacheGet(url){try{if(window.caches){const c=await caches.open('tikrar-mushaf-v1');let r=await c.match(url);if(!r){r=await fetch(url);if(!r.ok)throw new Error('http');await c.put(url,r.clone())}return r}}catch(e){}const r=await fetch(url);if(!r.ok)throw new Error('http');return r}
function mvLayout0(){if(mvLay)return Promise.resolve(mvLay);if(!mvLayP)mvLayP=mvCacheGet(MBASE+'layout-v1.json').then(r=>r.json()).then(j=>{mvLay=j;return j}).catch(e=>{mvLayP=null;throw e});return mvLayP}
const MV_GEO={"1":[80.9,87.23,254],"2":[70.4,88.6,252],"3":[-44.5,106.95,32767],"4":[-42.8,106.82,32767],"5":[-46.5,107.37,32767],"6":[-31.0,107.09,32767],"7":[-37.4,107.06,32767],"8":[-43.8,106.83,32767],"9":[-48.9,106.91,32767],"10":[-39.5,106.68,32767],"11":[-44.7,107.2,32767],"12":[-45.1,106.94,32767],"13":[-38.1,106.62,32767],"14":[-43.8,106.89,32767],"15":[-42.8,107.05,32767],"16":[-31.9,106.9,32767],"17":[-27.2,106.84,32767],"18":[-48.5,106.71,32767],"19":[-33.8,107.01,32767],"20":[-45.8,106.93,32767],"21":[-31.8,106.67,32767],"22":[-42.1,106.91,32767],"23":[-38.5,107.12,32767],"24":[-31.4,106.88,32767],"25":[-37.7,106.61,32767],"26":[-40.3,106.96,32767],"27":[-39.4,106.79,32767],"28":[-40.2,107.04,32767],"29":[-44.0,107.05,32767],"30":[-37.1,107.03,32767],"31":[-35.3,107.16,32767],"32":[-44.7,106.98,32767],"33":[-39.6,107.05,32767],"34":[-36.6,107.12,32767],"35":[-43.1,107.09,32767],"36":[-36.5,106.84,32767],"37":[-44.4,106.97,32767],"38":[-43.8,106.83,32767],"39":[-43.2,106.98,32767],"40":[-46.7,106.96,32767],"41":[-45.4,106.86,32767],"42":[-29.4,106.74,32767],"43":[-35.2,106.8,32767],"44":[-29.8,106.96,32767],"45":[-40.2,106.69,32767],"46":[-46.4,107.25,32767],"47":[-38.9,107.13,32767],"48":[-43.4,106.66,32767],"49":[-29.8,106.86,32767],"50":[-44.1,106.83,32764],"51":[-45.5,107.12,32767],"52":[-46.7,107.02,32767],"53":[-40.4,106.74,32767],"54":[-39.5,106.86,32767],"55":[-32.0,107.33,32767],"56":[-45.0,106.93,32767],"57":[-46.5,107.17,32767],"58":[-33.5,107.19,32767],"59":[-47.2,107.06,32767],"60":[-42.6,106.78,32767],"61":[-36.1,106.87,32767],"62":[-43.7,107.07,32767],"63":[-44.9,106.95,32767],"64":[-41.3,107.21,32767],"65":[-42.8,107.0,32767],"66":[-33.3,106.86,32767],"67":[-47.4,106.81,32767],"68":[-40.3,106.96,32767],"69":[-37.1,106.87,32767],"70":[-42.1,107.13,32767],"71":[-43.5,107.18,32767],"72":[-47.6,107.25,32767],"73":[-40.5,106.77,32767],"74":[-42.3,107.03,32767],"75":[-42.1,106.97,32767],"76":[-36.2,106.78,16383],"77":[-56.9,106.97,32766],"78":[-45.9,106.63,32767],"79":[-44.7,107.19,32767],"80":[-46.6,106.81,32767],"81":[-42.9,107.02,32767],"82":[-37.4,107.16,32767],"83":[-39.4,107.01,32767],"84":[-47.0,107.07,32767],"85":[-42.9,106.91,32767],"86":[-33.6,106.97,32767],"87":[-34.6,106.99,32767],"88":[-36.4,106.94,32767],"89":[-43.5,106.95,32767],"90":[-43.8,106.73,32767],"91":[-36.9,106.93,32767],"92":[-38.6,107.17,32767],"93":[-36.7,107.08,32767],"94":[-41.2,107.04,32767],"95":[-41.9,106.8,32767],"96":[-41.2,106.99,32767],"97":[-42.6,106.92,32767],"98":[-43.2,107.12,32767],"99":[-45.1,107.11,32767],"100":[-41.4,107.23,32767],"101":[-42.9,106.85,32767],"102":[-34.7,106.93,32767],"103":[-37.5,106.92,32767],"104":[-44.6,106.92,32767],"105":[-49.1,107.54,32767],"106":[-37.2,107.04,32671],"107":[-42.7,106.87,32767],"108":[-39.3,106.65,32767],"109":[-41.3,106.91,32767],"110":[-38.7,106.79,32767],"111":[-36.1,107.37,32767],"112":[-38.2,107.05,32767],"113":[-47.1,107.02,32767],"114":[-33.0,106.75,32767],"115":[-46.4,107.05,32767],"116":[-45.4,106.89,32767],"117":[-38.6,107.01,32767],"118":[-38.2,106.72,32767],"119":[-39.2,106.94,32767],"120":[-44.9,106.87,32767],"121":[-43.8,106.75,32767],"122":[-41.7,106.66,32767],"123":[-43.7,106.69,32767],"124":[-36.1,107.08,32767],"125":[-45.0,107.04,32767],"126":[-36.1,107.35,32767],"127":[-45.0,107.1,32767],"128":[-42.6,107.1,32764],"129":[-44.1,106.91,32767],"130":[-33.8,107.26,32767],"131":[-33.5,106.96,32767],"132":[-33.7,107.19,32767],"133":[-34.8,107.13,32767],"134":[-45.4,107.2,32767],"135":[-40.7,107.01,32767],"136":[-40.3,106.63,32767],"137":[-32.8,106.89,32767],"138":[-40.8,106.91,32767],"139":[-46.9,107.2,32767],"140":[-40.1,106.92,32767],"141":[-37.7,107.39,32767],"142":[-38.3,107.01,32767],"143":[-41.1,106.91,32767],"144":[-42.5,107.08,32767],"145":[-36.1,106.97,32767],"146":[-40.9,106.95,32767],"147":[-43.2,107.13,32767],"148":[-40.6,106.84,32767],"149":[-36.5,107.29,32767],"150":[-42.6,107.12,32767],"151":[-41.6,107.06,32764],"152":[-29.5,106.74,32767],"153":[-41.5,106.9,32767],"154":[-42.7,106.89,32767],"155":[-41.1,106.86,32767],"156":[-44.5,107.16,32767],"157":[-47.1,106.93,32767],"158":[-38.1,107.07,32767],"159":[-37.6,106.68,32767],"160":[-43.9,106.94,32767],"161":[-43.3,107.04,32767],"162":[-39.2,107.11,32767],"163":[-42.6,107.07,32767],"164":[-28.6,106.92,32767],"165":[-45.6,106.97,32767],"166":[-40.7,107.08,32767],"167":[-45.2,106.79,32767],"168":[-45.7,106.87,32767],"169":[-48.8,106.73,32767],"170":[-44.4,107.1,32767],"171":[-37.8,107.44,32767],"172":[-33.7,106.91,32767],"173":[-39.7,106.92,32767],"174":[-47.0,106.89,32767],"175":[-34.5,106.9,32767],"176":[-33.5,107.11,32767],"177":[-45.5,107.41,32764],"178":[-43.3,106.92,32767],"179":[-36.1,106.91,32767],"180":[-44.5,106.9,32767],"181":[-40.8,106.91,32767],"182":[-43.1,106.99,32767],"183":[-31.2,107.09,32767],"184":[-43.7,107.14,32767],"185":[-38.4,106.97,32767],"186":[-42.3,106.75,32767],"187":[-46.0,106.87,32766],"188":[-45.1,107.02,32767],"189":[-42.8,106.87,32767],"190":[-36.6,106.8,32767],"191":[-39.5,106.7,32767],"192":[-39.4,106.58,32767],"193":[-35.8,106.94,32767],"194":[-42.5,106.97,32767],"195":[-38.9,107.12,32767],"196":[-34.5,106.7,32767],"197":[-40.3,106.79,32767],"198":[-38.8,106.87,32767],"199":[-44.3,107.26,32767],"200":[-47.7,107.07,32767],"201":[-41.3,106.95,32767],"202":[-38.6,106.97,32767],"203":[-43.6,106.93,32767],"204":[-38.4,106.93,32767],"205":[-48.1,106.89,32767],"206":[-40.5,107.09,32767],"207":[-39.4,107.04,16383],"208":[-58.7,107.12,32766],"209":[-39.9,106.79,32767],"210":[-40.7,107.19,32767],"211":[-45.5,106.93,32767],"212":[-32.0,106.99,32767],"213":[-31.6,107.12,32767],"214":[-42.0,106.95,32767],"215":[-45.7,107.34,32767],"216":[-46.6,106.95,32767],"217":[-40.5,106.95,32767],"218":[-45.1,107.01,32767],"219":[-42.8,107.1,32767],"220":[-39.0,106.97,32767],"221":[-31.8,107.02,32575],"222":[-40.5,106.79,32767],"223":[-30.3,106.97,32767],"224":[-43.9,107.15,32767],"225":[-32.1,107.21,32767],"226":[-36.0,107.06,32767],"227":[-36.2,107.06,32767],"228":[-38.6,106.98,32767],"229":[-42.9,106.73,32767],"230":[-32.7,106.88,32767],"231":[-43.5,106.84,32767],"232":[-43.9,106.95,32767],"233":[-30.7,106.89,32767],"234":[-36.4,107.2,32767],"235":[-33.5,107.38,31999],"236":[-28.5,106.91,32767],"237":[-36.8,106.99,32767],"238":[-43.9,107.06,32767],"239":[-45.5,106.94,32767],"240":[-41.1,107.2,32767],"241":[-37.2,106.91,32767],"242":[-43.1,107.15,32767],"243":[-41.2,107.1,32767],"244":[-42.0,106.49,32767],"245":[-45.3,107.13,32767],"246":[-45.0,106.91,32767],"247":[-31.5,107.14,32767],"248":[-38.6,106.74,32767],"249":[-48.9,107.1,32764],"250":[-48.5,107.26,32767],"251":[-34.3,106.8,32767],"252":[-34.2,106.85,32767],"253":[-42.5,106.84,32767],"254":[-34.4,107.14,32767],"255":[-32.5,107.1,32755],"256":[-46.3,106.88,32767],"257":[-42.3,107.15,32767],"258":[-39.2,107.09,32767],"259":[-34.8,106.96,32767],"260":[-33.6,107.05,32767],"261":[-32.5,107.03,32767],"262":[-42.8,107.17,32764],"263":[-42.9,106.96,32767],"264":[-38.5,107.08,32767],"265":[-43.1,107.01,32767],"266":[-42.3,106.71,32767],"267":[-41.8,106.91,32575],"268":[-42.6,107.2,32767],"269":[-43.5,107.19,32767],"270":[-49.9,108.97,32767],"271":[-41.0,106.89,32767],"272":[-39.2,106.89,32767],"273":[-34.1,107.23,32767],"274":[-34.7,107.02,32767],"275":[-48.7,107.05,32767],"276":[-42.7,106.8,32767],"277":[-39.4,106.59,32767],"278":[-39.9,107.19,32767],"279":[-31.0,107.09,32767],"280":[-35.0,106.89,32767],"281":[-40.4,107.02,32767],"282":[-45.1,106.87,32764],"283":[-33.1,107.09,32767],"284":[-43.1,107.0,32767],"285":[-41.6,106.97,32767],"286":[-36.4,106.92,32767],"287":[-47.1,107.18,32767],"288":[-36.2,107.29,32767],"289":[-29.8,107.01,32767],"290":[-39.4,107.15,32767],"291":[-42.7,107.0,32767],"292":[-45.2,107.13,32767],"293":[-32.3,106.96,31231],"294":[-40.2,106.94,32767],"295":[-39.5,107.03,32767],"296":[-41.5,107.0,32767],"297":[-39.0,107.06,32767],"298":[-40.0,106.98,32767],"299":[-37.5,107.21,32767],"300":[-44.9,107.03,32767],"301":[-47.9,107.1,32767],"302":[-41.1,106.97,32767],"303":[-37.9,106.76,32767],"304":[-27.8,106.94,32767],"305":[-42.4,106.71,32764],"306":[-31.9,107.01,32767],"307":[-30.5,107.03,32767],"308":[-45.2,106.86,32767],"309":[-34.2,106.73,32767],"310":[-44.0,106.89,32767],"311":[-39.4,107.23,32767],"312":[-40.2,106.68,32719],"313":[-43.3,107.06,32767],"314":[-38.3,106.87,32767],"315":[-39.5,107.06,32767],"316":[-44.5,107.09,32767],"317":[-41.2,106.81,32767],"318":[-37.2,106.77,32767],"319":[-38.3,106.88,32767],"320":[-32.9,106.91,32767],"321":[-33.5,106.89,32767],"322":[-38.9,106.69,32764],"323":[-39.3,106.56,32767],"324":[-38.0,106.75,32767],"325":[-35.7,106.67,32767],"326":[-34.9,106.97,32767],"327":[-33.8,106.97,32767],"328":[-39.4,106.87,32767],"329":[-43.9,106.83,32767],"330":[-38.6,106.97,32767],"331":[-44.3,107.15,16383],"332":[-57.4,107.07,32766],"333":[-39.6,106.97,32767],"334":[-40.0,107.19,32767],"335":[-38.7,106.84,32767],"336":[-38.2,106.41,32767],"337":[-31.1,107.04,32767],"338":[-31.0,107.11,32767],"339":[-33.1,106.97,32767],"340":[-41.3,106.83,32767],"341":[-39.4,107.12,16383],"342":[-53.0,106.59,32766],"343":[-38.6,106.85,32767],"344":[-42.9,106.92,32767],"345":[-33.4,107.44,32767],"346":[-37.6,107.13,32767],"347":[-40.0,106.67,32767],"348":[-39.7,107.12,32767],"349":[-36.9,106.96,16383],"350":[-56.7,107.02,32766],"351":[-31.9,107.21,32767],"352":[-43.4,107.09,32767],"353":[-32.6,107.23,32767],"354":[-35.6,107.02,32767],"355":[-37.1,106.99,32767],"356":[-34.1,106.8,32767],"357":[-31.0,106.93,32767],"358":[-43.3,106.89,32767],"359":[-43.4,106.98,29695],"360":[-41.1,106.96,32767],"361":[-43.5,106.96,32767],"362":[-37.2,106.7,32767],"363":[-43.4,106.77,32767],"364":[-40.5,107.12,32767],"365":[-40.3,106.97,32767],"366":[-40.6,106.91,16383],"367":[-53.7,106.81,32766],"368":[-45.5,107.22,32767],"369":[-44.7,107.16,32767],"370":[-41.6,107.32,32767],"371":[-38.6,106.77,32767],"372":[-33.7,107.03,32767],"373":[-41.7,107.02,32767],"374":[-37.3,107.04,32767],"375":[-40.7,107.2,32767],"376":[-37.0,106.73,16383],"377":[-53.4,106.81,32766],"378":[-36.3,107.4,32767],"379":[-37.6,106.81,32767],"380":[-42.2,106.72,32767],"381":[-42.4,106.99,32767],"382":[-42.8,106.96,32767],"383":[-45.1,107.32,32767],"384":[-42.9,106.95,32767],"385":[-46.7,107.26,32383],"386":[-44.3,107.03,32767],"387":[-40.1,106.97,32767],"388":[-46.4,106.67,32767],"389":[-37.7,106.7,32767],"390":[-38.5,106.8,32767],"391":[-41.1,106.87,32767],"392":[-35.0,106.53,32767],"393":[-38.9,106.78,32767],"394":[-41.1,106.49,32767],"395":[-36.1,106.88,32767],"396":[-42.0,107.01,32383],"397":[-42.8,106.88,32767],"398":[-47.9,107.17,32767],"399":[-44.3,107.03,32767],"400":[-46.4,107.41,32767],"401":[-41.6,106.72,32767],"402":[-39.2,107.06,32767],"403":[-38.7,106.59,32767],"404":[-32.2,107.08,31231],"405":[-33.3,107.34,32767],"406":[-33.9,106.94,32767],"407":[-39.5,107.01,32767],"408":[-37.2,107.02,32767],"409":[-37.3,107.06,32767],"410":[-38.0,106.92,32767],"411":[-46.0,106.99,32764],"412":[-33.3,107.12,32767],"413":[-41.2,106.9,32767],"414":[-38.7,106.69,16383],"415":[-55.4,106.96,32766],"416":[-41.3,106.77,32767],"417":[-39.1,107.12,16383],"418":[-57.2,106.99,32766],"419":[-40.1,106.88,32767],"420":[-42.6,106.78,32767],"421":[-42.3,107.05,32767],"422":[-35.9,107.2,32767],"423":[-42.3,107.02,32767],"424":[-28.7,106.88,32767],"425":[-34.7,107.08,32767],"426":[-41.7,106.99,32767],"427":[-30.8,106.95,32767],"428":[-44.1,107.33,32764],"429":[-30.0,106.84,32767],"430":[-30.0,107.13,32767],"431":[-33.1,107.29,32767],"432":[-39.0,107.42,32767],"433":[-40.3,106.89,32767],"434":[-34.2,106.62,32383],"435":[-35.3,107.25,32767],"436":[-45.2,106.87,32767],"437":[-35.0,107.08,32767],"438":[-39.6,107.03,32767],"439":[-30.9,107.04,32767],"440":[-44.5,106.95,32743],"441":[-43.7,107.17,32767],"442":[-40.9,106.81,32767],"443":[-30.8,106.81,32767],"444":[-43.3,106.8,32767],"445":[-42.1,106.86,16383],"446":[-55.9,107.12,32766],"447":[-41.1,107.09,32767],"448":[-43.3,107.12,32767],"449":[-41.2,106.73,32767],"450":[-43.1,107.01,32767],"451":[-43.1,107.06,32767],"452":[-36.4,107.21,16383],"453":[-55.1,106.9,32766],"454":[-39.6,107.21,32767],"455":[-31.5,107.15,32767],"456":[-43.4,106.96,32767],"457":[-38.1,107.09,32767],"458":[-40.0,106.53,32743],"459":[-42.8,106.88,32767],"460":[-40.7,106.94,32767],"461":[-42.5,106.97,32767],"462":[-39.2,106.91,32767],"463":[-38.2,107.28,32767],"464":[-43.4,106.92,32767],"465":[-43.4,107.0,32767],"466":[-36.9,106.57,32767],"467":[-46.6,107.03,32755],"468":[-39.4,106.89,32767],"469":[-34.0,107.02,32767],"470":[-36.2,106.97,32767],"471":[-45.4,107.07,32767],"472":[-44.6,106.81,32767],"473":[-41.2,106.98,32767],"474":[-40.3,107.12,32767],"475":[-40.0,107.04,32767],"476":[-43.9,107.0,32767],"477":[-45.0,106.91,32764],"478":[-33.0,107.19,32767],"479":[-32.4,107.05,32767],"480":[-40.0,107.02,32767],"481":[-45.2,107.03,32767],"482":[-37.5,107.06,32767],"483":[-44.7,106.95,32764],"484":[-42.6,106.68,32767],"485":[-40.1,106.96,32767],"486":[-39.9,107.37,32767],"487":[-39.9,106.9,32767],"488":[-33.2,106.76,32767],"489":[-34.5,107.17,32719],"490":[-40.5,107.18,32767],"491":[-39.2,106.98,32767],"492":[-30.5,107.16,32767],"493":[-36.5,106.8,32767],"494":[-39.5,107.2,32767],"495":[-39.5,106.84,32767],"496":[-46.6,107.01,32764],"497":[-32.6,107.05,32767],"498":[-42.2,106.85,16383],"499":[-52.4,106.7,32766],"500":[-42.3,106.92,32767],"501":[-40.3,106.92,32767],"502":[-44.2,107.09,32575],"503":[-45.2,107.0,32767],"504":[-33.3,107.39,32767],"505":[-40.6,106.98,32767],"506":[-46.0,106.66,16383],"507":[-53.6,106.81,32766],"508":[-42.0,106.85,32767],"509":[-31.7,107.24,32767],"510":[-39.3,106.97,32767],"511":[-44.7,106.88,32764],"512":[-40.7,106.86,32767],"513":[-39.1,106.9,32767],"514":[-39.5,107.01,32767],"515":[-37.4,107.18,32575],"516":[-37.4,106.87,32767],"517":[-36.2,107.15,32767],"518":[-46.6,107.08,32764],"519":[-32.7,107.12,32767],"520":[-40.5,106.74,26623],"521":[-36.2,106.66,32767],"522":[-36.5,106.86,32767],"523":[-40.3,107.15,32383],"524":[-41.2,107.1,32767],"525":[-31.5,107.18,16383],"526":[-56.1,106.99,32766],"527":[-39.2,106.95,32767],"528":[-36.1,106.89,31999],"529":[-42.4,107.14,32767],"530":[-32.0,107.21,32767],"531":[-40.0,106.93,32719],"532":[-43.4,106.85,32767],"533":[-40.8,106.87,32767],"534":[-40.2,106.94,32575],"535":[-37.7,107.0,32767],"536":[-38.3,106.84,32767],"537":[-36.8,106.65,29695],"538":[-40.3,106.83,32767],"539":[-42.4,106.59,32767],"540":[-35.0,107.04,32767],"541":[-42.5,107.0,32767],"542":[-46.6,106.95,32764],"543":[-42.8,106.92,32767],"544":[-43.2,106.92,32767],"545":[-44.6,106.92,32575],"546":[-33.7,107.14,32767],"547":[-41.2,106.78,32767],"548":[-39.7,106.96,16383],"549":[-54.4,106.84,32766],"550":[-39.8,106.93,32767],"551":[-39.2,106.84,32575],"552":[-44.0,106.67,32767],"553":[-42.7,106.75,32764],"554":[-39.5,106.53,32575],"555":[-41.8,106.93,16383],"556":[-59.3,107.2,32766],"557":[-36.4,107.12,16383],"558":[-59.2,107.07,32766],"559":[-45.6,107.08,32767],"560":[-47.4,107.19,32764],"561":[-40.7,107.2,32767],"562":[-47.1,107.06,32764],"563":[-44.4,106.87,32767],"564":[-40.1,107.01,32671],"565":[-43.9,106.96,32767],"566":[-29.8,107.24,31999],"567":[-44.9,107.04,32767],"568":[-40.8,107.13,31999],"569":[-38.3,107.04,32767],"570":[-41.2,107.0,32719],"571":[-41.1,107.02,32767],"572":[-46.4,106.87,32764],"573":[-33.4,107.2,32767],"574":[-43.1,106.73,32764],"575":[-46.8,107.28,32383],"576":[-42.0,107.1,32767],"577":[-46.2,107.23,32671],"578":[-38.5,107.06,31999],"579":[-43.0,106.95,32767],"580":[-41.5,107.19,32575],"581":[-34.6,106.95,32767],"582":[-43.2,106.93,32764],"583":[-44.2,107.15,32383],"584":[-44.3,107.16,16383],"585":[-57.8,107.26,32766],"586":[-35.8,106.92,16380],"587":[-55.6,107.03,29694],"588":[-43.7,107.0,32767],"589":[-41.3,107.09,32761],"590":[-45.7,107.1,16380],"591":[-53.3,106.79,32382],"592":[-42.8,107.04,32755],"593":[-38.6,106.23,32764],"594":[-40.2,106.97,16359],"595":[-55.8,106.97,31998],"596":[-42.3,107.14,29671],"597":[-39.9,106.95,32572],"598":[-43.4,106.75,32668],"599":[-46.1,107.11,31219],"600":[-39.4,106.84,31225],"601":[-47.5,107.2,29644],"602":[-35.5,106.86,26524],"603":[-47.6,107.22,29596],"604":[-47.3,107.33,31180]};
const MV_FIX={"145":{"1":{"0":144,"1":144,"2":144,"3":144,"4":144,"5":144,"6":144,"7":144,"8":144},"2":{"0":144,"1":144}},"155":{"7":{"4":154}},"378":{"8":{"3":377}},"586":{"1":{"0":585,"1":585,"2":585,"3":585,"4":585,"5":585,"6":585,"7":585}},"589":{"1":{"0":588,"1":588,"2":588,"3":588,"4":588,"5":588,"6":588}},"590":{"1":{"0":589,"1":589,"2":589,"3":589,"4":589,"5":589,"6":589,"7":589,"8":589,"9":589}},"592":{"2":{"0":591,"1":591,"2":591,"3":591,"4":591,"5":591,"6":591,"7":591,"8":591,"9":591,"10":591,"11":591,"12":591,"13":591}},"593":{"2":{"8":592}},"594":{"2":{"2":593}},"595":{"1":{"4":594,"5":594,"6":594,"7":594,"8":594,"9":594,"10":594}},"596":{"2":{"2":595,"3":595,"4":595,"5":595,"6":595,"7":595,"8":595,"9":595,"10":595}},"598":{"2":{"3":597,"4":597,"5":597,"6":597,"7":597,"8":597,"9":597},"3":{"0":597,"1":597,"2":597,"3":597,"4":597,"5":597,"6":597,"7":597,"8":597}},"599":{"2":{"9":598},"3":{"0":598,"1":598,"2":598,"3":598,"4":598,"5":598,"6":598}},"600":{"1":{"9":599,"10":599,"11":599},"2":{"0":599,"1":599,"2":599,"3":599,"4":599,"5":599,"6":599,"7":599,"8":599,"9":599,"10":599}}};
function mvFam(p){return 'kf'+p}
function mvFont(p){const fam=mvFam(p);if(mvFonts[fam])return mvFonts[fam];
  mvFonts[fam]=mvCacheGet(MBASE+'fonts/QCF_P'+String(p).padStart(3,'0')+'.woff2').then(r=>r.arrayBuffer()).then(buf=>new FontFace(fam,buf,{display:'block'}).load()).then(ff=>{document.fonts.add(ff);return ff}).catch(e=>{delete mvFonts[fam];throw e});return mvFonts[fam]}
async function mvData(p){const L=await mvLayout0();return L[p]}
function mvLayout(p,spec){return spec.map((x,k)=>{const i=k+1;if(Array.isArray(x))return{i,t:'w',g:x};if(x==='b')return{i,t:'b'};return{i,t:'h',sn:+x.slice(1)}})}
function mvCtxInfo(c){if(!c)return null;const [ty,a,b]=String(c).split(':');try{
  if(ty==='y'){const x=plan().recent.find(q=>q.key===a);if(!x)return null;return{step:2,label:'Strengthen · '+itemTitle(x).replace(/^Page /,'p. '),n:x.count,t:x.target,done:x.doneToday,plus:['y',{k:a}],minus:['yUndo',{k:a}]}}
  if(ty==='inc'){const z=stepState(+a,S.settings).find(q=>q.id===b);if(!z)return null;return{step:1,label:'Memorize · '+(z.label||STEP_SHORT[z.id]||'Repeat'),n:z.val,t:z.count,done:z.done,plus:['inc',{p:a,id:b}],minus:['dec',{p:a,id:b}]}}
  if(ty==='wk'){const x=wkItems().find(q=>q.p===+a);if(!x)return null;return{step:0,label:'Weak · p. '+a,n:x.count,t:x.target,done:x.doneToday,plus:['wkClean',{p:a}],minus:['wkUndo',{p:a}]}}
  }catch(e){}return null}
function mvCnt(){const el=document.getElementById('mv-cnt');if(!el||!ui.mv)return;const c=mvCtxInfo(ui.mv.ctx);if(!c){el.hidden=true;el.innerHTML='';return}el.hidden=false;
  const r=17,C=2*Math.PI*r,f=Math.min(1,c.n/Math.max(1,c.t));
  el.className='mv-cnt2';el.innerHTML=`<button class="mvu" data-act="mvMinus" ${c.n>0?'':'disabled'} aria-label="Undo">↶</button><button class="mvt ${c.done?'dn':''}" data-act="mvPlus" ${c.done?'disabled':''} aria-label="Add one, ${c.n} of ${c.t}"><span class="num"><b>${c.done?'✓ ':''}${c.n}</b> / ${c.t}</span><i style="width:${Math.round(f*100)}%"></i></button>`}
function mvOpen(p,ln,ctx){ui.mv={p,orig:p,ln:ln||null,focus:!!ln,test:false,shown:0,ctx:ctx||null};document.documentElement.style.overflow='hidden';mvRender()}
function mvClose(){ui.mv=null;document.documentElement.style.overflow='';const el=document.getElementById('mv');if(el){el.hidden=true;el.innerHTML=''}}
function mvRange(m){return m.p===m.orig&&m.ln&&m.focus?m.ln:null}
function mvEl(){let el=document.getElementById('mv');if(!el){el=document.createElement('div');el.id='mv';document.body.appendChild(el);
  let sx=0,sy=0;el.addEventListener('touchstart',e=>{const t=e.touches[0];sx=t.clientX;sy=t.clientY},{passive:true});
  el.addEventListener('touchend',e=>{if(!ui.mv||mvZ()>1)return;const t=e.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy;if(Math.abs(dx)>70&&Math.abs(dy)<50){mvGo(dx>0?1:-1)}},{passive:true});
  window.addEventListener('resize',()=>{if(ui.mv)mvFit()})}return el}
function mvGo(dir){const m=ui.mv;if(!m)return;const np=m.p+dir;if(np<1||np>TOTAL)return;m.p=np;m.test=false;m.shown=0;mvRender()}
async function mvRender(){const m=ui.mv;if(!m)return;const el=mvEl();el.hidden=false;const p=m.p,rg=mvRange(m);
  el.innerHTML=`<div class="mv-top"><button class="mv-x" data-act="mvClose" aria-label="Close">✕</button><div class="tt"><b>Page ${p}</b><span>${esc(pageMeta(p))}</span></div><button class="mv-z" data-act="mvZoom" aria-label="Text size">${mvZ()===1?'A+':Math.round(mvZ()*100)+'%'}</button></div>
   <div class="mv-body" data-act="mvTap"><div class="mv-page" id="mv-page"><div class="mv-msg">Loading page ${p}…</div></div></div>
   <div id="mv-cnt" hidden></div>
   <div class="mv-bar"><button class="btn" data-act="mvGo" data-dir="1" ${p>=TOTAL?'disabled':''} aria-label="Next page">‹ ${p<TOTAL?p+1:''}</button>
   ${m.p===m.orig&&m.ln?`<button class="btn ${m.focus?'pri':''}" data-act="mvFocus">${m.focus?linesTxt(m.ln).replace(/^l/,'L'):'Full page'}</button>`:''}
   <button class="btn ${m.test?'pri':''}" data-act="mvTest">${m.test?'Testing':'Test'}</button>
   ${m.test?`<button class="btn" data-act="mvReveal">Reveal line</button><button class="btn" data-act="mvHide">Hide all</button>`:''}
   <button class="btn" data-act="mvGo" data-dir="-1" ${p<=1?'disabled':''} aria-label="Previous page">${p>1?p-1:''} ›</button></div>`;
  if(MV_GEO[p]&&!m.font){try{await mvImgPage(p,m,rg);return}catch(e){if(!ui.mv||ui.mv.p!==p)return;m.font=1}}
  try{const fx=MV_FIX[p]||{},alts=[...new Set([].concat(...Object.values(fx).map(o=>Object.values(o))))];const [d]=await Promise.all([mvData(p),mvFont(p),...alts.map(mvFont)]);if(!ui.mv||ui.mv.p!==p)return;
    const rows=mvLayout(p,d);const box=document.getElementById('mv-page');const fam=mvFam(p),dk2=mvDark();box.className='mv-page '+(dk2?'pd':'pl');const pal='';
    const inR=i=>!rg||(i>=rg[0]&&i<=rg[1]);let rank=0;
    box.innerHTML=rows.map(r=>{const cls=['mv-ln'];if(!inR(r.i))cls.push('dim');
      if(inR(r.i)&&r.t==='w'){if(m.test&&rank>=m.shown){cls.push('hid');if(rank===m.shown)cls.push('nxt')}rank++}
      if(r.t==='w')return `<div class="${cls.join(' ')}" data-ln="${r.i}" style="font-family:${fam}${pal}">${r.g.map((g,w)=>{const a=fx[r.i]&&fx[r.i][w];return a?`<span style="font-family:${mvFam(a)}">${g}</span>`:`<span>${g}</span>`}).join('')}</div>`;
      if(r.t==='b')return `<div class="${cls.join(' ')} mv-sh" data-ln="${r.i}"><span class="mv-bs">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</span></div>`;
      return `<div class="${cls.join(' ')} mv-sh" data-ln="${r.i}"><span class="fr">سورة ${SURAH_AR[r.sn-1]||''}</span></div>`}).join('');
    m.total=rank;mvFit();mvCnt();
    [p-1,p+1].forEach(q=>{if(q>=1&&q<=TOTAL){mvData(q).catch(()=>{});mvFont(q).catch(()=>{})}});
  }catch(e){if(!ui.mv||ui.mv.p!==p)return;document.getElementById('mv-page').innerHTML=`<div class="mv-msg">Couldn’t load page ${p}. Check your internet connection.<div class="row" style="justify-content:center"><button class="btn" data-act="mvRetry">Try again</button></div></div>`}}
function mvImgSrc(p){return MBASE+'img/page'+String(p).padStart(3,'0')+'.png'}
function mvImgPage(p,m,rg){return new Promise((res,rej)=>{const g=MV_GEO[p],box=document.getElementById('mv-page');if(!box)return rej();
  const H=1656,n=p<=2?8:15;let rank=0,ov='';
  for(let i=1;i<=n;i++){const top=Math.max(0,(g[0]+g[1]*(i-.5))/H*100),h=g[1]/H*100,isT=(g[2]>>(i-1))&1,inr=!rg||(i>=rg[0]&&i<=rg[1]);let c='';
    if(!inr)c='dim';else if(isT){if(m.test&&rank>=m.shown)c='hid'+(rank===m.shown?' nxt':'');rank++}
    if(c)ov+=`<i class="mv-ov ${c}" style="top:${top.toFixed(2)}%;height:${h.toFixed(2)}%"></i>`}
  const img=new Image();img.alt='Page '+p;img.draggable=false;
  img.onload=()=>{if(!ui.mv||ui.mv.p!==p)return res();box.className='mv-page mv-imgp '+(mvDark()?'pd':'pl');box.innerHTML='';const w=document.createElement('div');w.className='mv-imgw';w.appendChild(img);w.insertAdjacentHTML('beforeend',ov);box.appendChild(w);
    m.total=rank;mvFit();mvCnt();[p-1,p+1].forEach(q=>{if(q>=1&&q<=TOTAL){const im=new Image();im.src=mvImgSrc(q)}});res()};
  img.onerror=()=>rej(new Error('img'));img.src=mvImgSrc(p)})}
function mvZ(){const z=+S.settings.mvZoom;return [1,1.25,1.5,1.75].includes(z)?z:1}
function mvFit(){const box=document.getElementById('mv-page');if(!box)return;
  const iw=box.querySelector('.mv-imgw');if(iw){const z=mvZ(),bd=box.parentElement,W=bd.clientWidth-16,Hh=bd.clientHeight-16,r=1024/1656;let w=z>1?W*z:Math.min(W,Hh*r);if(z===1&&w<W*0.6)w=W;iw.style.width=Math.round(w)+'px';box.style.width=z>1?Math.round(w+8)+'px':'';box.style.maxWidth='none';if(bd&&z>1&&!bd.dataset.z){bd.dataset.z=1;bd.scrollLeft=bd.scrollWidth}return}const z=mvZ();box.style.maxWidth=z>1?'none':'';box.style.width=z>1?(z*100)+'%':'';const W=box.clientWidth-8;if(W<=0)return;const ls=[...box.querySelectorAll('.mv-ln:not(.mv-sh)')];if(!ls.length)return;
  const base=40;box.style.fontSize=base+'px';let mx=0;const ws=ls.map(l=>{l.classList.remove('c');l.style.justifyContent='flex-start';const w=[...l.children].reduce((a,c)=>a+c.getBoundingClientRect().width,0)+(ui.mv&&ui.mv.p<=2?(l.children.length-1)*0.25*base:0);l.style.justifyContent='';if(w>mx)mx=w;return w});
  const bdy=box.parentElement,H=bdy?bdy.clientHeight-40:0,nl=box.querySelectorAll('.mv-ln').length||15;const center=ui.mv&&ui.mv.p<=2;
  const ref=mx;
  let fs=Math.max(12,Math.min(96,base*W*0.97/ref));if(z===1&&H>0)fs=Math.max(12,Math.min(fs,H/(nl*1.85)));box.style.fontSize=fs+'px';box.style.lineHeight=(fs*1.85)+'px';
  const lw=Math.min(W,ref*fs/base*1.01);
  box.querySelectorAll('.mv-ln').forEach(l=>{l.style.width=lw+'px';l.style.marginInline='auto'});
  ls.forEach((l,k)=>{const nat=ws[k]*fs/base;l.style.transform='';l.style.transformOrigin='';
    if(center||ws[k]<ref*0.45)l.classList.add('c')});
  box.querySelectorAll('.mv-ln').forEach(l=>l.style.height=(fs*1.85)+'px');const bd=box.parentElement;if(bd&&z>1&&!bd.dataset.z){bd.dataset.z=1;bd.scrollLeft=bd.scrollWidth}}

/* ---------- Strengthening Mode ---------- */
function revPpd(){return Math.max(1,S.settings.revPpd|0||20)}
function revCyc(n){return Math.max(1,Math.ceil(n/revPpd()))}
/* reviseReset(): the cycle must be cut into parts again (pages added, juz chosen, pages a day changed).
   A cycle that is already complete needs nothing: the next one is cut fresh when it starts. One in
   progress is cut again and carries on after the last page done (see plan()).
   reviseReplan(): the same when pages-a-day changes, then tidy today's ticks: ticks for pages outside
   the new part are dropped, and if the new part is already all ticked it is finished. */
function reviseReset(){if(S.round&&S.round.done>=S.round.parts.length)return;S.round=null}
function reviseReplan(){reviseReset();const P=plan();Object.keys(S.revTicks).forEach(q=>{if(!P.portion.includes(+q))delete S.revTicks[q]});
  if(!P.rDone&&P.portion.length&&P.portion.every(q=>S.revTicks[q]))act('revFinish',{})}
function plan(t=TODAY()){
  const st=S.settings,lg=S.logs[t]||{};
  const tgt=Math.max(1,st.connTarget|0);
  const prior=S.lessons.filter(l=>l.date<t);const D=prior.length;
  const virt=recentPrior().map(p=>({n:'v'+p,pages:[p],date:'',virtual:true}));
  const all=virt.concat(prior);
  const recent=recentItems(t,lg);
  const conn=all.filter(l=>inConn(l,t)&&!sealOver(l,lg,tgt)).reverse();
  const vset=new Set(virt.map(l=>l.pages[0]));
  const busy=new Set();S.lessons.forEach(l=>{if(l.manual&&!l.lines&&!(inConn(l,t)&&sealOver(l,lg,tgt)))l.pages.forEach(p=>busy.add(p))});const rj=Array.isArray(st.revJuz)?st.revJuz:null;
  const old=[...priorSet()].filter(p=>!vset.has(p)&&!busy.has(p)&&(!rj||rj.includes(juzOf(p))));const oln=new Map();const full=new Set(old);
  all.forEach(l=>{if(inConn(l,t)&&sealOver(l,lg,tgt)){l.pages.forEach(p=>{old.push(p);if(!l.lines||full.has(p)){full.add(p);oln.delete(p)}else{const r=oln.get(p);oln.set(p,r?[Math.min(r[0],l.lines[0]),Math.max(r[1],l.lines[1])]:l.lines.slice())}})}});
  oln.forEach((r,p)=>{if(r[0]<=1&&r[1]>=PL(p))oln.delete(p)});
  const oldU=[...new Set(old)].sort((a,b)=>a-b);
  const cyc=revCyc(oldU.length);
  const chunk=arr=>{const n=revCyc(arr.length),out=[];for(let i=0;i<n;i++){const c=arr.slice(Math.floor(i*arr.length/n),Math.floor((i+1)*arr.length/n));if(c.length)out.push(c)}return out};
  /* A cycle that is cut again part-way (pages a day, start page, chosen juz or added pages changed) carries on
     exactly after the last page done, S.revLast: the pages up to it are cut as done parts, the rest as the parts to come. */
  if(!S.round&&oldU.length){const ptr=S.revLast||0,dn=chunk(oldU.filter(p=>p<=ptr)),rest=chunk(oldU.filter(p=>p>ptr));S.round={pages:oldU.slice(),parts:dn.concat(rest),done:dn.length}}
  const live=S.round&&S.round.done<S.round.parts.length?S.round:null;
  const R=live||(oldU.length?{pages:oldU.slice(),parts:chunk(oldU),done:0,fresh:true}:{pages:[],parts:[],done:0,fresh:true});
  const nParts=R.parts.length||1;
  const rDone=oldU.length>0&&!!S.revLog[t];const owed=oldU.length&&!rDone?[t]:[];
  const portion=R.parts[R.done]||[];const partNo=Math.min(R.done+1,nParts);
  const ahead=rDone?portion:[];
  const roundDone=R.parts.slice(0,R.done).reduce((a,c)=>a+c.length,0);
  const graduating=conn.filter(l=>ccBefore(l.n,lg)+(lg.conn&&lg.conn[l.n]?1:0)>=tgt).length;
  return{D,tgt,recent,conn,old:oldU,oln,cyc,R,nParts,partNo,portion,owed,rDone,ahead,roundDone,roundPages:R.pages.length,partsLeft:nParts-R.done,graduating};
}
function getCount(x,id){if(x.n&&x.n[id]!=null)return x.n[id];
  if(id==='listen')return x.listen||0;if(id==='rec')return x.rec||0;if(id==='reps')return x.reps||0;if(id==='tafsir')return x.tafsir?1:0;if(id==='memo')return x.memo?1:0;return x.c&&x.c[id]?1:0}
function setCount(x,id,v){if(!x.n)x.n={};x.n[id]=Math.max(0,v)}
function overdue(s){return !!s.locked}
function lastRevPart(P,t){const ex=S.revExtra[t]||[];const e=ex.length?ex[ex.length-1]:null;const n=e&&e.no?e:S.revNum[t];return n?n.no+' of '+n.of:null}
function stepState(p,st){const x=S.pp[pkey(p)]||{};
  const list=st.steps.filter(z=>z.on);
  return list.map(z=>{const c=Math.max(1,z.count|0),v=Math.min(getCount(x,z.id),c);return{...z,count:c,val:v,frac:v/c,done:v>=c}})}
function pageReady(p){return stepState(p,S.settings).every(z=>z.done)}
function pageFrac(p){const ss=stepState(p,S.settings);if(!ss.length)return 0;return ss.reduce((a,z)=>a+z.frac*(z.id==='reps'?2:1),0)/ss.reduce((a,z)=>a+(z.id==='reps'?2:1),0)}
function status(t=TODAY()){
  const lg=t===TODAY()?log(t):(S.logs[t]||{pages:{},conn:{},revChk:{},y:0}),st=S.settings,P=plan(t),tp=lessonFor(t);
  const newState=tp.done||tp.finished?'done':'todo';
  const newFrac=tp.done?1:(t!==TODAY()?0:tp.pages.length?tp.pages.reduce((a,p)=>a+pageFrac(p),0)/tp.pages.length:1);
  const rp=P.recent;const locked=!!S.settings.lockLate&&rp.some(x=>x.late);
  const wkI=wkItems(t),Y=rp;const yNeed=Y.length>0;const yDone=Y.every(x=>x.doneToday);const yT=Y.reduce((a,x)=>a+x.target,0);const yCount=Y.reduce((a,x)=>a+x.count,0);
  let nS=newState,nF=newFrac;const paused=!!(S.pause&&S.pause.on)&&!tp.done&&!tp.finished;if(paused){nS='paused';nF=0}
  const cTotal=P.conn.length,cDone=P.conn.filter(l=>lg.conn[l.n]).length;
  const rNeed=P.old.length>0;const rDone=!rNeed||P.rDone;const rChk=rDone?P.portion.length:P.portion.filter(p=>S.revTicks[p]).length;
  const allDone=(nS!=='todo')&&yDone&&cDone===cTotal&&rDone;
  return{t,lg,st,P,tp,yT,rp,wkI,paused,locked,newState:nS,newFrac:nF,yNeed,yDone,yCount,cTotal,cDone,rNeed,rDone,rChk,allDone};
}
function refreshDone(){wkPrune()}
function projection(){
  const st=S.settings;let rem=TOTAL-memorizedSet().size;if(rem<=0)return'Complete';
  
  const d=appNow();if(todaysPages().done)d.setDate(d.getDate()+1);
  let g=0;while(g<6000){{rem-=amtPages(st.ppd);if(rem<=0)break}d.setDate(d.getDate()+1);g++}
  return fmt(d,{month:'short',year:'numeric'});
}

/* ---------- Storage: account (db) with device fallback ---------- */
let docRef=null,saving=false,pending=false,timer=null;
function save(){
  S.updated=Date.now();
  // keep only ~70 days of detailed logs
  const cut=appNow();cut.setDate(cut.getDate()-70);const ck=dk(cut);
  Object.keys(S.logs).forEach(k=>{if(k<ck)delete S.logs[k]});Object.keys(S.revLog).forEach(k=>{if(k<ck)delete S.revLog[k]});Object.keys(S.revExtra).forEach(k=>{if(k<ck)delete S.revExtra[k]});if(S.revStack.length>40)S.revStack=S.revStack.slice(-40);
  if(DEMO)return;
  if(LOAD_FAIL&&!S.lessons.length)return;
  try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){}
  if(!docRef)return;
  clearTimeout(timer);timer=setTimeout(flush,700);
}
async function flush(){
  timer=null;if(!docRef)return;
  if(saving){pending=true;return}
  saving=true;setSync('busy');
  try{await docRef.set({json:JSON.stringify(S),updated:S.updated,client:CLIENT});setSync('account')}
  catch(e){setSync('error')}
  saving=false;if(pending){pending=false;flush()}
}
function setSync(v){ui.sync=v;const el=document.getElementById('sync');if(el)el.outerHTML=syncHtml()}
function syncHtml(){const m={account:['ok','Saved to your account'],device:['','Saved on this device'],busy:['busy','Saving…'],error:['err','Not saved to account — kept on this device'],loading:['busy','Loading…']}[ui.sync]||['',''];return `<span id="sync" class="sync ${m[0]}"><i></i>${m[1]}</span>`}
async function initStore(){
  if(!window.claude||!window.claude.use)return;
  ui.sync='loading';render();
  const to=new Promise(r=>setTimeout(()=>r('timeout'),10000));
  try{
    const res=await Promise.race([(async()=>{
      const [db,user]=await Promise.all([claude.use('db'),claude.use('user')]);
      if(!db||!user)return null;
      const id=await user.id();if(!id)return null;
      const ref=db.collection('data/users/'+id).doc('tikrar');
      const snap=await ref.get();return{ref,snap};
    })(),to]);
    if(!res||res==='timeout'){ui.sync='device';render();return}
    docRef=res.ref;
    if(res.snap.exists){const d=res.snap.data()||{};try{const remote=normalize(JSON.parse(d.json));if((remote.updated||0)>=(S.updated||0))S=remote}catch(e){}}
    else if(S.updated){flush()}
    ui.sync='account';render();
    docRef.onSnapshot(snap=>{if(!snap.exists)return;const d=snap.data()||{};if(d.client===CLIENT||saving||timer)return;
      if((d.updated||0)>(S.updated||0)){try{S=normalize(JSON.parse(d.json));try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){}render()}catch(e){}}},()=>{});
  }catch(e){ui.sync='device';render()}
}

/* ---------- Icons ---------- */
const FLAGSVG='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 22V4"/><path d="M5 4h13l-2 4 2 4H5"/></svg>';
const HELPSVG='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5"/><path d="M9.6 9.4a2.5 2.5 0 0 1 4.9.7c0 1.7-2.5 2.2-2.5 3.7"/><path d="M12 17.3v.2" stroke-width="2.4" stroke-linecap="round"/></svg>';
const IC={
  sun:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  moon:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
  progress:'<svg viewBox="0 0 24 24"><rect x="4" y="4" width="4" height="4" rx="1"/><rect x="10" y="4" width="4" height="4" rx="1"/><rect x="16" y="4" width="4" height="4" rx="1"/><rect x="4" y="10" width="4" height="4" rx="1"/><rect x="10" y="10" width="4" height="4" rx="1"/><rect x="4" y="16" width="4" height="4" rx="1"/></svg>',
  gear:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/></svg>'
};

/* ---------- Rendering ---------- */
function header(){const h=hijri(),d=appDark(),nv=ui.vn||'steps';return `<header class="tb"><div class="dl"><b>${fmt(appNow(),{weekday:'short',month:'short',day:'numeric'})}</b>${h?`<span>${h}</span>`:''}</div>${nv==='steps'?`<button class="icon-btn" data-act="tab" data-v="progress" aria-label="Progress">${IC.progress}</button>`:''}<button class="icon-btn" data-act="themeTog" aria-label="${d?'Light':'Dark'} mode">${d?IC.sun:IC.moon}</button><button class="icon-btn" data-act="tab" data-v="settings" aria-label="Settings">${IC.gear}</button><button class="icon-btn" data-act="help" data-v="all" aria-label="How it works">${HELPSVG}</button></header>`}
function chipFor(state,text){return `<span class="chip ${state}">${text}</span>`}

const ICONS4={1:'<path d="M2 5h6a4 4 0 0 1 4 4v11a3 3 0 0 0-3-3H2z"/><path d="M22 5h-6a4 4 0 0 0-4 4v11a3 3 0 0 1 3-3h7z"/>',2:'<path d="M17 2l4 4-4 4"/><path d="M3 11V9a3 3 0 0 1 3-3h15"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v2a3 3 0 0 1-3 3H3"/>',3:'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',4:'<path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 3v6h-6"/>'};
function sIcon(k){return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS4[k]}</svg>`}
function todaySteps(s){const P=s.P,tp=s.tp,t=s.t,out=[];
  const rl=Array.isArray(S.revLog[t])?S.revLog[t]:[];
  {
    const x=!tp.finished&&tp.pages.length?'p. '+range(tp.pages)+(tp.lines?' · '+linesTxt(tp.lines):'')+(dayOneReps()?' · '+dayOneReps()+'×':''):'';
    const mItems=!tp.finished&&!tp.done&&tp.pages.length?tp.pages.map(p=>{const z=stepState(p,S.settings),c=z.find(q=>!q.done)||z[z.length-1];return{gl:tp.lines||[1,PL(p)],pl:PL(p),t:'Page '+p+(tp.lines?' · '+linesTxt(tp.lines):''),r:c?c.val+' / '+c.count:'',dn:!!z.length&&z.every(q=>q.done)}}):[];
    out.push({n:1,c:1,tab:'memorize',t:'Memorize',d:x||(tp.lines?'Learn today’s portion':'Learn today’s page'),st:tp.finished||s.paused?'empty':s.newState==='done'?'done':'todo',f:s.newFrac,items:mItems,lock:s.locked&&!tp.done,emptyTxt:s.paused?'Paused':tp.finished?'All memorized':''});
    const lItems=s.rp.map(x=>{const l=x.l,p=l.pages[0],pt=x.tr.kind==='part',jl=pt?joinLines(l):null;return{gl:pt?jl:[1,PL(p)],g:pt&&jl[0]<l.lines[0]?jl[0]:0,pl:PL(p),t:'Page '+range(l.pages)+(pt?' · '+linesTxt(jl):''),r:x.doneToday?'✓ '+x.target+'×':x.count+' / '+x.target,dn:x.doneToday}});
    const ld=s.rp.filter(x=>x.doneToday).length;
    out.push({n:2,c:2,tab:'recent',t:'Strengthen',d:s.rp.length?'p. '+range([...new Set([].concat(...s.rp.map(x=>x.l.pages)))])+' · '+[...new Set(s.rp.map(x=>x.target))].sort((a,b)=>b-a).map(c=>c+'×').join(', '):'',st:!s.yNeed?'empty':s.yDone?'done':'todo',f:s.yT?s.yCount/s.yT:0,items:lItems.length<=4?lItems:[],prog:s.rp.length>1?ld+' of '+s.rp.length+' done':''});
    const cp=[...new Set([].concat(...P.conn.map(l=>l.pages)))];
    const cItems=P.conn.length<=3?P.conn.map(l=>{const p=Math.min(...l.pages),on=!!s.lg.conn[l.n];return{gl:l.lines||[1,PL(p)],pl:PL(p),t:'Page '+range(l.pages)+(l.lines?' · '+linesTxt(l.lines):''),r:on?'✓':'once',dn:on}}):[];
    out.push({n:3,c:3,tab:'connection',t:'Seal',d:cp.length?'p. '+range(cp)+' · once each':'',st:!s.cTotal?'empty':s.cDone===s.cTotal?'done':'todo',f:s.cTotal?s.cDone/s.cTotal:0,items:cItems,prog:s.cTotal>1&&s.cDone?s.cDone+' of '+s.cTotal+' done':''});
    out.push({n:4,c:4,tab:'revision',t:'Revise',d:s.rDone&&rl.length?'Pages '+range(rl):P.old.length&&!s.rDone?P.portion.length+' page'+(P.portion.length>1?'s':'')+' · '+range(P.portion):'~'+revPpd()+' pages a day',st:!s.rNeed?'empty':s.rDone?'done':'todo',f:P.portion.length?s.rChk/P.portion.length:0,items:[],prog:P.portion.length&&!s.rDone&&s.rChk?s.rChk+' of '+P.portion.length+' done':''});
  }
  const cur=out.find(x=>x.st==='todo'&&!x.lock)||out.find(x=>x.st==='todo');if(cur)cur.now=true;return out}
function isPartAmt(){const a=normAmt(S.settings.ppd);return /L$/.test(a)||!!PFRAC[a]}
function helpData(){const st=S.settings,lad=pageLadder(),P=plan(),tgt=P.tgt,N=P.old.length,cyc=revCyc(N),pa=isPartAmt();
  const ms=st.steps.filter(z=>z.on).map(z=>z.id==='reps'?'Recite '+z.count+'× from memory':esc(z.label||STEP_SHORT[z.id]||'Step')+(z.count>1?' '+z.count+'×':''));
  return{lad,tgt,N,cyc,pa,ms,full:N<=revPpd()?'daily':'every '+cyc+' days'}}
function helpContent(k){const D=helpData(),lad=D.lad,reps=dayOneReps(),wl=weakLadder();
  const tm=n=>n+(n===1?' time':' times');
  const dayN=i=>i===0?'The next day':i===1?'The day after':'Day '+(i+2);
  const count='Count only recitations completed without mistakes.';
  if(k==='all')return{t:'How it works',all:1};
  if(k==='new')return{t:'Memorize',step:'Step 1 of 4',badge:'Day 1',
    why:'Learn a new portion until you can recite it from memory.',
    steps:['Read or listen to the portion until you are comfortable with it.','Close the mushaf and recite the portion from memory.'].concat(reps?['Repeat it '+tm(reps)+'.']:[]).concat([count]),
    notes:['If you make a mistake, correct it and recite the portion again before counting it.'],
    tip:'If the portion feels difficult, memorize one line at a time. Once you know the lines individually, join them together and recite the full portion.'};
  if(k==='recent')return{t:'Strengthen',step:'Step 2 of 4',badge:lad.length+' days',
    why:'Reinforce recently memorized portions so they become firmly established.',
    lead:'Return to each portion you memorized on the previous '+(lad.length===1?'day':lad.length+' days')+':',
    list:lad.map((c,i)=>'<b>'+dayN(i)+':</b> recite it '+tm(c)+'.'),
    notes:['Recite each portion from memory. '+count].concat(D.pa?['Each part starts one line early, so it joins the part before. For example, “Lines 8–15” starts at line 8, the last line of the part before.']:[]),
    tip:'Take your time. The goal is to strengthen what you memorized, not simply to complete the repetitions.'};
  if(k==='short')return{t:'Seal',step:'Step 3 of 4',badge:D.tgt+' days',
    why:'Keep your new memorization fresh through daily repetition.',
    steps:['Recite each portion once from memory every day.','Mark it complete after reciting it.','Continue for '+D.tgt+' days.'],
    notes:['After its '+D.tgt+' days, the portion moves into Revise.','<b>Missed a day?</b> Nothing resets. The portion just finishes a day later.'].concat(D.pa?['When a page was learned in parts, each part has its own tick and its own '+D.tgt+' days.']:[]),
    tip:'<b>Made a mistake?</b> Tap the flag ⚑ to mark the page as weak. It will appear in Weak pages for extra practice.'};
  if(k==='long')return{t:'Revise',step:'Step 4 of 4',badge:D.full==='daily'?'Daily':'↻ '+D.full,
    why:'Maintain everything you have memorized over the long term.',
    steps:['Recite the pages scheduled for today from memory (about '+revPpd()+' a day).','Mark each page complete after reciting it, or tap Mark all when you finish.','Work through your memorized pages in mushaf order.','Once you reach the end, the revision cycle starts again'+(D.full==='daily'?'.':' (all '+D.N+' pages, '+D.full+').')],
    notes:['<b>Missed a day?</b> Your progress is not lost. Continue from the pages still scheduled for revision.'],
    tip:'<b>Made a mistake?</b> Tap the flag ⚑ to send the page to Weak pages for extra practice.'};
  if(k==='weak')return{t:'Weak pages',step:'Extra practice',badge:wl.length+' days',
    why:'Give extra attention to pages that need more practice.',
    steps:['Tap the flag ⚑ beside any page you struggle with.','From the next day, the page appears here (at most 2 new pages a day).'].concat(wl.map((c,i)=>(i===0?'Recite it ':'Then recite it ')+tm(c)+(i===0?' on the first day.':' on the next day.'))).concat(['Once its practice is complete, it leaves the list.']),
    notes:['To practise a whole surah, use Add a whole surah.'],
    tip:'Weak pages are extra practice. They do not replace or interrupt your regular 4 steps.'};
  return null}
function helpAll(){const {L,tg}=jSegs(),r=dayOneReps(),lad=pageLadder(),wl=weakLadder(),tot=1+L+tg;
  const col=(k,d,n,x)=>`<div style="--c:var(--s-${k})"><b>${d}</b><span>${n}</span><em>${x}</em></div>`;
  return `${jStep(-1)}<p class="hs-why">Each portion takes ${tot} days to settle, then joins your long-term revision.</p>
  <div class="jcard">${jBar()}<div class="jcols">${col('memorize','Day 1','Memorize',r?'('+r+'×)':'')}${col('recent',L===1?'Day 2':'Days 2–'+(1+L),'Strengthen','('+lad.map(c=>c+'×').join(', ')+')')}${col('connection',tg===1?'Day '+(2+L):'Days '+(2+L)+'–'+(1+L+tg),'Seal','(once a day)')}</div>
  <div class="jrev" style="--c:var(--s-revision)"><span class="jri">↻</span><div><b>Day ${tot+1} onward</b><span>Revise · about ${revPpd()} pages a day</span></div></div></div>
  <p class="hs-note">One box is one day. Each portion moves along on its own, so on any day you may be memorizing one portion, strengthening another and sealing others. Tap a page’s name to see where it is.</p>
  <p class="hs-note"><b>⚑ Weak pages</b> are extra practice. Tap ⚑ on any page: it gets ${wl.map(c=>c+'×').join(', then ')}, then leaves the list.</p>
  <p class="tip jtip"><span aria-hidden="true">💡</span><span><b>Tip:</b> Count only recitations completed without mistakes.</span></p>`}
function helpSheet(){const h=ui.help&&helpContent(ui.help);if(!h)return '';
  const cur=['Memorize','Strengthen','Seal','Revise'].indexOf(h.t);
  const body=h.all?helpAll():`${cur>=0?jStep(cur):''}<div class="hs-step">${h.step}</div><p class="hs-why">${h.why}</p><h4>What to do</h4>${h.lead?`<p>${h.lead}</p>`:''}${h.steps?`<ol class="hs-ol">${h.steps.map(x=>`<li>${x}</li>`).join('')}</ol>`:''}${h.list?`<ul class="hs-ul">${h.list.map(x=>`<li>${x}</li>`).join('')}</ul>`:''}${(h.notes||[]).map(x=>`<p class="hs-note">${x}</p>`).join('')}${h.tip?`<p class="tip">${/^<b>/.test(h.tip)?'':'<b>Tip:</b> '}${h.tip}</p>`:''}`;
  return `<div id="help" data-act="helpClose"><div class="sheet" role="dialog" aria-modal="true" aria-label="${esc(h.t)}" data-stop="1"><div class="sh-h"><h2>${h.t}</h2><button class="mini" data-act="helpClose" aria-label="Close">✕</button></div>${body}</div></div>`}
function P0(){return plan()}
/* First run: where to start, what is already known, how much a day. Then Today. */
function needsSetup(){return !DEMO&&!S.setupSeen&&!S.lessons.length&&(!!ui.ob||!(S.settings.priorTo>0))}
function amtTime(k){const m=Math.round(604/amtPages(k)/30.4);return m>=12?'about '+Math.floor(m/12)+' year'+(m>=24?'s':'')+(m%12?' '+(m%12)+' months':''):'about '+m+' months'}
function vSetup(){const st=S.settings,n=ui.ob||1,F=fwd(),amt=normAmt(st.ppd);
  const opt=(a,v,on,t,sub)=>`<button class="ob-o ${on?'on':''}" data-act="${a}" data-v="${v}" aria-pressed="${on}"><b>${t}</b><span>${sub}</span></button>`;
  const nav=(label,a)=>`<div class="ob-n">${n>1?`<button class="btn" data-act="obGo" data-v="${n-1}">Back</button>`:''}<button class="btn pri" data-act="${a}" data-v="${n+1}">${label}</button></div>`;
  const k=`<div class="ob-k">Question ${n} of 4</div>`;
  if(n===1)return `<section class="ob">${k}<h2>Where do you want to start?</h2><p>You memorize one surah after another from here. You can change this later in Settings.</p>${opt('obDir','nas',!F,'From An-Nas','The short surahs at the end of the mushaf first. Most people start here.')}${opt('obDir','baqarah',F,'From Al-Baqarah','From the beginning of the mushaf.')}${nav('Continue','obGo')}</section>`;
  if(n===2){const ns=SURAHS.map((x,i)=>i+1);const opts=[`<option value="0">${F?'Only Al-Fatihah':'Nothing yet'}</option>`].concat((F?ns.slice(1):ns.reverse()).map(q=>`<option value="${q}" ${st.priorTo===q?'selected':''}>${F?'Al-Fatihah':'An-Nas'} to ${esc(SURAHS[q-1][0])}</option>`)).join('');
    return `<section class="ob">${k}<h2>What have you already memorized?</h2><p>Choose the last surah you know, counting from ${F?'Al-Fatihah':'An-Nas'}. The app puts what you know into daily revision and starts you on the next surah.</p><select id="set-priorTo" data-set="priorTo" aria-label="Memorized so far">${opts}</select><p style="margin-top:4px">Know only part of the next surah? You can add those pages later in Settings → Starting point.</p>${nav('Continue','obGo')}</section>`}
  if(n===3)return `<section class="ob">${k}<h2>How much will you memorize each day?</h2><p>Start small. You can change it any day.</p><div class="ob-g">${[['quarter','¼ page (3–4 lines)'],['third','⅓ page (5 lines)'],['half','½ page (7–8 lines)'],['1','1 page (15 lines)']].map(([v,t])=>opt('obAmt',v,amt===v,t,'Whole Quran in '+amtTime(v))).join('')}</div><select id="set-ppd" data-set="ppd" aria-label="Another amount">${amtList(amt).map(v=>`<option value="${v}" ${amt===v?'selected':''}>${['quarter','third','half','1'].includes(v)?'':'Another amount: '}${amtOpt(v)} a day</option>`).join('')}</select>${nav('Continue','obGo')}</section>`;
  const g=gMode()==='guided';
  return `<section class="ob">${k}<h2>How much help do you want?</h2><p>You can switch any time in Settings.</p>${opt('obMode','guided',g,'Guided','Each step explains what to do and why, with the dates each portion comes back. Best if Tikrar is new to you.')}${opt('obMode','simple',!g,'Simple','Clean screens, fewer words. For when you know the method.')}${nav('Start','obDone')}</section>`}
function vToday(){
  const s=status();
  if(needsSetup())return vSetup();
  const L=todaySteps(s),K=['new','recent','short','long'],G=GD();let h='';
  const lockNow=s.locked&&!s.tp.done&&!s.paused;
  const on=L.filter(x=>x.st!=='empty'),nd=on.filter(x=>x.st==='done').length;
  if(s.paused)h+=`<div class="pz"><span class="pi" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M9 6v12M15 6v12"/></svg></span><div><b>Memorize is paused</b><span>Strengthen, Seal and Revise continue</span></div><button class="rs" data-act="pauseTog">Resume</button></div>`;
  const card=(x,title,ins,btn)=>`<section class="crd hD">${miniRing(72,4.5,x,28)}<div class="hd"><h2 class="${title.length>14?'sm':''}">${title}</h2></div><p class="ins">${ins}</p><button class="go" data-act="tab" data-v="${x.tab}">${btn}</button></section>`;
  const cur=lockNow?null:L.find(x=>x.now);
  if(lockNow)h+=card(L[1],'Finish Strengthen first','Yesterday’s portion still needs its repetitions. Memorize opens after.','Go to Strengthen');
  else if(!cur){const tm=fromKey(TODAY());tm.setDate(tm.getDate()+1);const T=todaySteps(status(dk(tm))).filter(x=>x.st!=='empty');
    h+=`<section class="crd fin"><span class="fck" aria-hidden="true">✓</span><h3>All done for today</h3><p>See you tomorrow, in sha Allah.</p>${T.length?`<div class="tmr2"><b>Tomorrow</b>${T.map(x=>`<div><span>${esc(x.t)}</span><span>${esc(stepDetail(x,status(dk(tm))))}</span></div>`).join('')}</div>`:''}</section>`}
  h+=`<div class="tdh"><h1>Today</h1><span>${nd} of ${on.length} steps done</span></div>`+(G&&cur?`<p class="tdi">Four steps. Go from top to bottom.</p>`:'');
  const cls=x=>{const off=x.st==='empty'||(x.n===1&&(s.paused||x.lock));return x.st==='done'?'dn':off?'off':x.now&&!lockNow||(lockNow&&x.n===2)?'now due':'due'};
  if(G){h+=`<div class="gl">${L.map(x=>{const c=stepCnt(x,s),cn=c&&x.st!=='done'?`<em>${c[0]} / ${c[1]}</em>`:'';
      if(x===cur)return `<section class="gx sc" style="--sc:var(--s-${x.tab});--sb:var(--b-${x.tab})">${miniRing(40,4,x,17)}<div class="gx-b"><div class="gx-h"><b>${x.t}</b><span class="nowp">Now</span></div><p>${gSent(x,s)}</p>${c?`<div class="gx-p"><div class="bar"><i style="width:${Math.round(100*c[0]/Math.max(1,c[1]))}%"></i></div><em>${c[0]} / ${c[1]}</em></div>`:''}<button class="go" data-act="tab" data-v="${x.tab}">${x.f>0?'Continue':'Start'}</button></div></section>`;
      return `<button class="gr sc ${cls(x)}" style="--sc:var(--s-${x.tab});--sb:var(--b-${x.tab})" data-act="tab" data-v="${x.tab}">${miniRing(40,4,x,17)}<span class="tx"><b>${x.t}</b><span>${gSent(x,s)}</span></span>${cn}<span class="chev" aria-hidden="true">›</span></button>`}).join('')}</div>`}
  else h+=todaySimple(L,s,cur,cls);
  {const W=wkItems(TODAY(),true);if(W.length){const due=W.filter(x=>!x.pending&&!x.doneToday);const txt=due.length===1?'p. '+due[0].p+' · '+due[0].target+'×':due.length?due.length+' today':W.some(x=>!x.pending)?'Done':'From tomorrow';
    h+=`<button class="wkq ${due.length?'due':''}" data-act="tab" data-v="weak">${FLAGSVG}<b>Weak pages${G?' <small>Optional</small>':''}</b><span>${txt} ›</span></button>`}}
  if(!G&&cur&&!['next','accn'].includes(ui.vt||'acc'))h+=`<button class="go tgo" data-act="tab" data-v="${cur.tab}">${cur.f>0?'Continue':'Start'} · ${cur.t}</button>`;
  if(G)h+=`<button class="lnk hw" data-act="help" data-v="all">How the 4 steps work ›</button>`;
  return h;
}
function vMemorize(){
  const s=status(),st=s.st,t=s.t,pz=!!(S.pause&&S.pause.on);let h='';
  const ttl=topCard('Memorize','new','',0,0,'','','',1);
  if(s.paused)return ttl+`<section class="card"><div class="card-h"><h2>Paused</h2>${chipFor('rest','Paused')}</div><p class="muted" style="margin:0">Your next page is p. ${lessonLabel({pages:s.tp.pages,lines:s.tp.lines,keys:s.tp.keys})} · ${esc(pageMeta(s.tp.pages[0]))}. It will be waiting when you resume.</p><div class="row"><button class="btn pri" data-act="pauseTog">Resume Memorize</button></div></section>`;
  if(s.tp.done){const l=s.tp.lesson;
    h+=mzHead({pages:l.pages,lines:l.lines,keys:l.keys,date:t,dn:1},st,false)+`<section class="card mzd"><div class="mzd-h"><span class="gck">✓</span><div><b>Memorized</b><span>Strengthen starts tomorrow, in sha Allah.</span></div></div>${GD()?portionPlan(l.date,true):''}${ui.confirmUndo?`<div class="confirm" style="margin-top:10px">Undo this? These lines become today’s memorization again.<div class="row"><button class="btn warn" data-act="undoYes">Yes, undo</button><button class="btn" data-act="undoNo">Keep it</button></div></div>`:`<button class="lnk" data-act="undoLesson">Undo · not memorized yet</button>`}</section>`;
    const ahead=S.lessons.filter(x=>x.date>t);
    if(ahead.length)h+=`<p class="small muted" style="margin:0">Done ahead: ${ahead.map(x=>esc(dayName(x.date))+' (p. '+lessonLabel(x)+')').join(', ')}.</p>`;
    const ad=aheadMemDate(),nx=lessonFor(ad);
    if(!nx.finished&&nx.pages.length&&s.yDone&&!pz){
      if(ui.aheadMem)h+=`<div class="card-h" style="margin:4px 0 -4px"><div><div class="label">Ahead</div><h2>${esc(cap(dayName(ad)))}’s page</h2></div><button class="btn" data-act="aheadMemClose">Cancel</button></div>`+workBlock({...nx,date:ad,ahead:true},st);
      else h+=`<button class="lnk" data-act="aheadMemOpen">Want to get ahead? Memorize ${esc(dayName(ad))}’s page now ›</button>`;
    }
  }else if(s.tp.finished){
    h+=ttl+`<section class="card"><h2>All 604 pages memorized</h2><p class="muted">Keep up Seal and Revise. The program’s mastery course (3–4 pages a day) is the next step.</p></section>`;
  }else if(s.locked){
    h+=ttl+`<section class="card"><div class="card-h"><h2>Today’s portion</h2>${chipFor('rest','Waiting')}</div><p class="muted" style="margin:0">Next: p. ${lessonLabel({pages:s.tp.pages,lines:s.tp.lines,keys:s.tp.keys})}. You missed a day, so finish the late repetitions in Strengthen first. You can turn this off in Settings → Daily plan.</p><div class="row"><button class="btn pri" data-act="tab" data-v="recent">Go to Strengthen</button></div></section>`;
  }else{
    h+=workBlock({...s.tp,date:t},st);
  }
  return h;
}
function pgGlyph(ln,n,g){n=n||15;let r='';for(let i=1;i<=n;i++){const on=ln&&i>=ln[0]&&i<=ln[1];r+=`<rect x="3" y="${2+i*1.6}" width="12" height="0.9" rx=".45" class="${g===i?'g':on?'on':''}"/>`}return `<svg class="pgl" viewBox="0 0 18 ${n*1.6+5}" aria-hidden="true"><rect x=".6" y=".6" width="16.8" height="${n*1.6+3.8}" rx="2" class="fr"/>${r}</svg>`}
function topCard(t,k,what,done,total,act,right,extra,cmp){const N={new:1,recent:2,short:3,long:4}[k];const f=total?Math.min(1,done/total):0,G=GD();
  const btn=act!=null&&act!==''?act:total?`<button class="all" data-act="${k}All">${done>=total?'Clear all':'Mark all ✓'}</button>`:'';
  const sk={new:'memorize',recent:'recent',short:'connection',long:'revision'}[k];
  const ctl=(k==='short'||k==='long')&&total>0,btn2=(k==='recent'&&!(act!=null&&act!=='')?`<button class="all" data-act="recentAll">${done>=total?'Clear all':'Mark all'}</button>`:k==='weak'&&!(act!=null&&act!=='')?`<button class="all" data-act="weakAll">${done>=total?'Clear all':'Mark all'}</button>`:btn).replace('Mark all ✓','Mark all');
  return `<section class="xh ${cmp?'cmp':''} ${G?'hv-'+(ui.hv||'D'):'thin hv-'+(ui.hv||'D')} ${f>=1?'full':''}" ${sk?`data-s="${sk}"`:''} style="--f:${f}${sk?`;--band:var(--b-${sk})`:''}">${heroRing(N||FLAGSVG,f)}<div class="hd"><h2 data-n="${N?N+'  ·  ':''}">${t}</h2>${ctl?`<span class="hct" aria-label="${done} of ${total} done">${done}/${total}</span>${btn2}`:''}<button class="qbtn" data-act="help" data-v="${k}" aria-label="How ${esc(t)} works">?</button></div>${G?`<p class="ins">${stepIns(k)}</p>${whyTxt(k)?`<p class="why">${whyTxt(k)}</p>`:''}`:''}</section>${extra||right?`<div class="xsub">${extra||''}${right?`<p class="xr">${right}</p>`:''}</div>`:''}`}
function pgsTxt(ps){return (ps.length>1?'Pages ':'Page ')+nwRange(ps)}
function nwRange(ps){return range(ps).split(', ').map(x=>`<span class="nw">${x}</span>`).join(', ')}
function vRecent(){const s=status(),G=GD();
  let h=topCard('Strengthen','recent','',s.rp.filter(x=>x.doneToday).length,s.rp.length,'','','',1);
  if(!s.rp.length)return h+`<section class="card"><div class="empty">Nothing to recite today.</div></section>`+addLink('lock');
  const R=s.rp.slice().sort((a,b)=>b.target-a.target||Math.min(...a.l.pages)-Math.min(...b.l.pages)||((a.l.lines||[0])[0]-(b.l.lines||[0])[0]));
  const sur=x=>ownerSurah(x.l.pages[0],x.l.keys&&x.l.keys[0]);
  const lnOf=x=>x.tr.kind==='part'?joinLines(x.l):null;
  const when=x=>{const n=x.k+1;return 'Memorized '+(n===1?'yesterday':n+' days ago')+(x.k>=x.tr.lad.length-1&&x.tr.lad.length>1?' · last time':'')+(x.late?' · late':'')};
  const pgT=x=>PT(x.l.pages,lnOf(x));
  if(G){h+=R.map(x=>{const at=`data-k="${x.key}"`,p=x.l.pages[0];return `<section class="card gs ${x.doneToday?'dn':''}">${pRow({gl:lnOf(x)||[1,PL(p)],pl:PL(p),pj:p+'|'+x.l.n,t:pgT(x),sub:SN(sur(x)),mb:{n:x.tr.lad.length,cur:x.k+1,done:x.doneToday},end:mvIcon(p,lnOf(x),'y:'+x.key)+misBtn(x.l.pages)})}${gCounter(x.doneToday?x.target:x.count,x.target,`data-act="y" ${at}`,`data-act="yUndo" ${at}`,'')}</section>`}).join('');
    return h+`<p class="gnote">Tap +1 each time you finish one recitation. Each page has its own count.</p>`+addLink('lock')}
  const cur=R.find(x=>x.key===ui.strOpen)||R.find(x=>!x.doneToday)||R[0];
  const l=cur.l,p=l.pages[0],ln=lnOf(cur),at=`data-k="${cur.key}"`,sn=SURAHS.findIndex(q=>q[0]===sur(cur))+1;
  if(ui.rows!==0)h+=`<div class="prl">${R.map(x=>{const xl=x.l,xp=xl.pages[0],xln=lnOf(x);return pRow({gl:xln||[1,PL(xp)],pl:PL(xp),pj:xp+'|'+xl.n,t:pgT(x),sub:SN(sur(x)),mb:{n:x.tr.lad.length,cur:x.k+1,done:x.doneToday},sel:R.length>1?`data-act="strOpen" data-k="${x.key}" aria-pressed="${x===cur}"`:'',on:R.length>1&&x===cur,end:mvIcon(xp,xln,'y:'+x.key)+misBtn(xl.pages),right:tkBtn(x.doneToday,`data-act="yFill" data-k="${x.key}"`,(x.doneToday?'Undo page ':'Mark page ')+range(xl.pages)+' done'),dn:x.doneToday})}).join('')}</div>`;
  else{  if(R.length>1)h+=`<div class="sg4">${R.map(x=>`<button class="${x===cur?'on':''} ${x.doneToday?'dn':''}" data-act="strOpen" data-k="${x.key}" aria-pressed="${x===cur}"><b>${x.target}×</b><span>${x.doneToday?'✓ Done':x.count+' / '+x.target}</span></button>`).join('')}</div>`;
  h+=infoBlock({s:sur(cur),sn,pages:l.pages,ln:ln||(l.pages.length===1?[1,PL(p)]:null),juz:[...new Set(l.pages.map(juzOf))].join('–'),mv:mvIcon(p,ln,'y:'+cur.key),x:misBtn(l.pages)});}
  h+=`<div class="mz-c">${bigRing(cur.doneToday?cur.target:cur.count,cur.target,`data-act="y" ${at}`)}<p class="tapl">${R.length>1?`Tap the ring to count <b>${(l.pages.length>1?'Pages ':'Page ')+range(l.pages)+(ln?' · lines '+ln[0]+'–'+ln[1]:'')}</b>`:'Tap the ring to count'}</p><div class="mz-pm"><button class="pm mn" data-act="yUndo" ${at} ${cur.count?'':'disabled'} aria-label="One less">−</button></div></div>
  ${cur.doneToday?'':`<button class="go mzd" data-act="yFill" ${at}>Done ✓</button>`}`;
  return h+addLink('lock')}
function workBlock(w,st){
  let h=mzHead(w,st,true);const G=GD();
  const allFull=w.pages.length&&w.pages.every(p=>stepState(p,st).every(z=>z.done));
  w.pages.forEach(p=>{h+=mzCounter(p,st,w.pages.length>1,allFull)});
  if(G)return h+(w.pages.length&&!allFull?`<button class="lnk gmd" data-act="mzDone">Recited it 20 times already? Mark done ✓</button>`.replace('20',dayOneReps()||20):'')+(w.ahead?'':portionPlan(w.date));
  return h+(w.pages.length?`<button class="go mzd" data-act="mzDone">${w.ahead?'Done for '+esc(dayName(w.date))+' ✓':'Done ✓'}</button>`:'');
}
function stepSummary(){const st=S.settings;return st.steps.filter(z=>z.on).map(z=>(z.label||STEP_SHORT[z.id]||'Step')+(z.count>1?' '+z.count+'×':'')).join(' · ')||'No steps yet'}

function vConnection(){
  const s=status(),P=s.P,lg=s.lg,t=s.t,G=GD();
  const cp=[...new Set([].concat(...P.conn.map(l=>l.pages)))];
  let h=topCard('Seal','short',cp.length?pgsTxt(cp):'',s.cDone,s.cTotal,P.conn.length?`<button class="all" data-act="connAll">${s.cDone===s.cTotal?'Clear all':'Mark all ✓'}</button>`:'');
  if(!P.conn.length){h+=`<section class="card"><div class="empty">Nothing to recite today.</div></section>`+addLink('recent');return h}
  const sorted=P.conn.slice().sort((a,b)=>Math.min(...a.pages)-Math.min(...b.pages)||((a.lines||[0])[0]-(b.lines||[0])[0]));
  const sn=l=>ownerSurah(Math.min(...l.pages),l.keys&&l.keys[0]);
  const dayTag=l=>{const tg=P.tgt,dn=Math.min(tg-1,ccBefore(l.n,lg));return `<span class="dyw"><em>${dn+1>=tg?'Last day':'Day '+(dn+1)+' of '+tg}</em>${G||!ui.sx?dayBoxes(dn,tg,!!lg.conn[l.n]):''}</span>`};
  const one=l=>{const on=!!lg.conn[l.n],p=Math.min(...l.pages);return `<div class="rw ${on?'dn':''}"><button class="cb ${on?'on':''}" data-act="conn" data-n="${l.n}" aria-label="Mark page ${range(l.pages)} recited">✓</button><span class="rw-t"><b>${ql(p,'Page '+range(l.pages),l.lines||null)}</b><span>${esc(sn(l))}${l.lines?' · '+linesTxt(l.lines):''}</span></span>${dayTag(l)}<span class="rowend">${mvIcon(p,l.lines||null)}${misBtn(l.pages)}</span></div>`};
  const units=ls=>{const U=[];ls.forEach(l=>{const p=Math.min(...l.pages);if(l.lines){let u=U.find(q=>q.p===p&&q.part);if(!u)U.push(u={p,part:true,ls:[]});u.ls.push(l)}else U.push({p,ls:[l]})});
    return U.map(u=>{if(!u.part||u.ls.length===1)return one(u.ls[0]);const all=u.ls.every(l=>lg.conn[l.n]);
      return `<div class="rw-h"><b>${ql(u.p,'Page '+u.p)}</b><span class="sn">${esc(sn(u.ls[0]))}</span>${all?'<span class="ok">✓ Done</span>':''}<span class="rowend">${mvIcon(u.p,null)}${misBtn([u.p])}</span></div>${u.ls.map(l=>{const on=!!lg.conn[l.n];return `<div class="rw sub ${on?'dn':''}"><button class="cb ${on?'on':''}" data-act="conn" data-n="${l.n}" aria-label="Mark page ${u.p} ${linesTxt(l.lines)} recited">✓</button><span class="rw-t"><span>${cap(linesTxt(l.lines))}</span></span>${dayTag(l)}</div>`}).join('')}`}).join('')};
  if(ui.rows!==0)h+=sealRows(sorted,P,lg);
  else if(G)h+=`<div class="rws">${units(sorted)}</div>`;
  else{const todo=sorted.filter(l=>!lg.conn[l.n]),dn=sorted.filter(l=>lg.conn[l.n]);
    if(todo.length)h+=`<div class="rws">${units(todo)}</div>`;
    if(dn.length)h+=`<div class="dnl"><span class="dnl-t">Done today · ${dn.length}</span>${dn.map(l=>`<button class="dchip" data-act="conn" data-n="${l.n}" aria-label="Untick page ${range(l.pages)}">✓ p. ${range(l.pages)}${l.lines?' · '+linesTxt(l.lines):''}</button>`).join('')}</div>`}
  if(G){const y=fromKey(t);y.setDate(y.getDate()-1);const yk=dk(y),gone=plan(yk).conn.filter(l=>!P.conn.some(q=>q.n===l.n)&&S.lessons.some(q=>q.n===l.n));
    if(gone.length)h+=`<p class="gnote">${gone.map(l=>'p. '+connLabel(l)).join(', ')} finished ${gone.length>1?'their':'its'} ${P.tgt} days yesterday and moved to Revise.</p>`}
  h+=addLink('recent');
  if(s.cDone===s.cTotal&&!overdue(s)){
    let ad=null,AP=null;const d0=fromKey(t);for(let k=0;k<14;k++){d0.setDate(d0.getDate()+1);const key=dk(d0),pp=plan(key),lg2=S.logs[key]||{conn:{}};if(pp.conn.length&&!pp.conn.every(l=>lg2.conn&&lg2.conn[l.n])){ad=key;AP=pp;break}}
    const doneAhead=Object.keys(S.logs).filter(k=>k>t&&S.logs[k].conn&&Object.keys(S.logs[k].conn).length&&plan(k).conn.every(l=>S.logs[k].conn[l.n])).sort();
    if(!ui.aheadConn&&ad)h+=`<button class="lnk" data-act="connAheadOpen">Want to get ahead? Do ${esc(dayName(ad))}’s Seal now ›</button>${doneAhead.length?`<p class="small muted" style="margin:0 4px">Already done ahead: ${doneAhead.map(k=>esc(dayName(k))).join(', ')}.</p>`:''}`;
    else if(ad||doneAhead.length){h+=`<section class="card"><div class="card-h"><div><div class="label">Optional · get ahead</div><h2>${ad?esc(cap(dayName(ad)))+'’s Seal':'Seal ahead'}</h2></div>${doneAhead.length?chipFor('done',doneAhead.length+' day'+(doneAhead.length>1?'s':'')+' ahead'):''}</div>`;
      if(doneAhead.length)h+=`<p class="small muted" style="margin:-4px 0 8px">Already done: ${doneAhead.map(k=>esc(dayName(k))).join(', ')}.</p>`;
      if(ad){const lg2=log(ad);h+=ui.aheadConn?`<p class="small muted" style="margin:0 0 4px">Each tick counts as ${esc(dayName(ad))}’s recitation of that page.</p><div class="list">${AP.conn.slice().sort((a,b)=>Math.min(...a.pages)-Math.min(...b.pages)).map(l=>{const on=!!lg2.conn[l.n];return `<div class="li"><button class="cb ${on?'on':''}" data-act="connA" data-d="${ad}" data-n="${l.n}" aria-label="Mark page ${range(l.pages)} recited">✓</button><div class="m"><b>${ql(Math.min(...l.pages),'Page '+connLabel(l))}</b><div>${esc(ownerSurah(Math.min(...l.pages),l.keys&&l.keys[0]))} · <span class="num">${Math.min(P.tgt,ccBefore(l.n,lg2)+(on?1:0))}/${P.tgt}</span></div></div><span></span></div>`}).join('')}</div><div class="row"><button class="btn pri" data-act="connAllA" data-d="${ad}">Mark all done</button><button class="btn" data-act="connAheadClose">Close</button></div>`
        :`<div class="row" style="margin-top:0"><button class="btn" data-act="connAheadOpen">Do ${esc(dayName(ad))}’s Seal now · ${AP.conn.length} page${AP.conn.length>1?'s':''}</button></div>`}
      h+='</section>'}
  }
  return h;
}
function wkK(w,t){return (w.k|0)+(w.dn&&w.dn<t?1:0)}
function wkItems(t=TODAY(),all){const lad=weakLadder();return Object.keys(S.wk).map(Number).sort((a,b)=>a-b).map(p=>{const w=S.wk[p],k=wkK(w,t);if(k>=lad.length)return null;if(w.since&&w.since>=t)return all?{p,k:0,target:lad[0],count:0,doneToday:false,pending:true}:null;const dn=w.dn===t,target=lad[k];return{p,k,target,doneToday:dn,count:dn?target:(w.cd===t?Math.min(w.c|0,target):0)}}).filter(Boolean)}
function wkPrune(){const t=TODAY(),n=weakLadder().length;Object.keys(S.wk).forEach(p=>{if(wkK(S.wk[p],t)>=n){delete S.wk[p];delete S.weak[p]}})}
function misBtn(ps){const on=ps.some(q=>S.wk[q]);return `<button class="mis ${on?'on':''}" data-act="mis" data-ps="${ps.join(',')}" aria-pressed="${on}" aria-label="${on?'Weak · tap to remove':'Mark weak'}" title="${on?'Weak':'Mark weak'}">${FLAGSVG}</button>`}
function dayName(k){const tm=fromKey(TODAY());tm.setDate(tm.getDate()+1);return k===dk(tm)?'tomorrow':fmt(fromKey(k),{weekday:'long'})}
function cap(x){return x.charAt(0).toUpperCase()+x.slice(1)}
function vRevision(){
  const s=status(),P=s.P,t=s.t;
  const dayTxt=P.nParts>1?'Day '+(s.rDone?Math.max(1,P.partNo-1):P.partNo)+' of '+P.nParts:'';
  let h='';
  if(!P.old.length){h+=topCard('Revise','long','',0,0)+`<section class="card"><div class="empty">Nothing here yet.</div><div class="row" style="justify-content:center"><button class="btn" data-act="addOpen" data-v="full">Add pages you already know</button></div></section>`;return h}
  const top=S.revStack[S.revStack.length-1];const canUndo=top&&(top.date>=t||top.doneOn===t);
  const row=(p,on,act)=>{const ol=P.oln.get(p)||null;return `<div class="rw ${on?'dn':''}"><button class="cb ${on?'on':''}" data-act="${act}" data-p="${p}" aria-label="Mark page ${p} recited">✓</button><span class="rw-t"><b>${ql(p,'Page '+p,ol)}</b>${ol?`<span>${linesTxt(ol)}</span>`:''}</span><span class="rowend">${mvIcon(p,ol)}${misBtn([p])}</span></div>`};
  const grouped=(ps,act,tk)=>{const G=[];ps.forEach(p=>{const sn=surahOf(p),g=G[G.length-1];if(g&&g.s===sn)g.ps.push(p);else G.push({s:sn,ps:[p]})});return G.map(g=>{const dn=g.ps.filter(p=>tk[p]).length,all=dn===g.ps.length,key=act+':'+g.ps[0],open=!all||(ui.gOpen||{})[key];return `<button class="glabel gtog ${all?'all':''}" data-act="gTog" data-v="${key}" aria-expanded="${open}"><span>${esc(g.s)}</span><span class="num">${dn}/${g.ps.length}${all?' ✓':''}${all?`<i aria-hidden="true">${open?'▴':'▾'}</i>`:''}</span></button>${open?`<div class="rws">${g.ps.map(p=>row(p,!!tk[p],act)).join('')}</div>`:''}`}).join('')};
  if(s.rDone){const ex=S.revExtra[t]||[];const lastEx=ex.length?ex[ex.length-1]:null;const lp=lastEx?(lastEx.pages||lastEx):(S.revLog[t]||[]);
    h+=topCard('Revise','long',pgsTxt(lp),lp.length,lp.length,canUndo?`<button class="all" data-act="revUndo">Undo</button>`:'',dayTxt,revCard(P,true));
  }else{
    const all=P.portion.every(p=>S.revTicks[p]);
    h+=topCard('Revise','long',pgsTxt(P.portion),s.rChk,P.portion.length,`<button class="all" data-act="revAll">${all?'Clear all':'Mark all ✓'}</button>`,dayTxt,revCard(P,false,P.portion.length?s.rChk/P.portion.length:0))+`${(ui.rows!==0)?revRows(P.portion,P):ui.sx&&!GD()?revFlat(P.portion,P):grouped(P.portion,'revChk',S.revTicks)}`;
  }
  if(s.rDone&&P.ahead.length&&!overdue(s)){
    const nm='part '+P.partNo+' of '+P.nParts;
    if(!ui.ahead)h+=`<button class="lnk" data-act="revAheadOpen">Want to get ahead? Do ${esc(nm)} now ›</button>`;
    else h+=`<section class="card"><div class="card-h"><div><div class="label">Optional · get ahead</div><h2>${cap(nm)}</h2></div></div><p class="small muted" style="margin:0 0 4px">Pages ${range(P.ahead)}. Tomorrow you still do a part as usual.</p>${grouped(P.ahead,'revChk',S.revTicks)}<div class="row"><button class="btn pri" data-act="revAheadFinish">Finish ${esc(nm)}</button><button class="btn" data-act="revAheadClose">Cancel</button></div></section>`;
  }
  return h+addLink('full');
}
function revFlat(ps,P){const tk=S.revTicks,todo=ps.filter(p=>!tk[p]),dn=ps.filter(p=>tk[p]);const row=p=>{const ol=P.oln.get(p)||null;return `<div class="rw"><button class="cb" data-act="revChk" data-p="${p}" aria-label="Mark page ${p} recited">✓</button><span class="rw-t"><b>${ql(p,'Page '+p,ol)}</b><span>${esc(surahOf(p))}${ol?' · '+linesTxt(ol):''}</span></span><span class="rowend">${mvIcon(p,ol)}${misBtn([p])}</span></div>`};
  return (todo.length?`<div class="rws">${todo.map(row).join('')}</div>`:'')+(dn.length?`<div class="dnl"><span class="dnl-t">Done today · ${dn.length}</span>${dn.map(p=>`<button class="dchip" data-act="revChk" data-p="${p}" aria-label="Untick page ${p}">✓ p. ${p}</button>`).join('')}</div>`:'')}
function mBar(o){let h='';for(let i=1;i<=o.n;i++)h+=`<i class="${i<o.cur?'p':i===o.cur?'t':'f'}"></i>`;const lb=o.cur>=o.n&&o.n>1?'Last day':'Day '+o.cur+'/'+o.n;return `<span class="mbw"><span class="mb ${o.done?'on':''}" aria-hidden="true">${h}</span><small class="${o.cur>=o.n&&o.n>1?'last':''}">${lb}</small></span>`}
function stSub(x){const L=x.tr.lad.length,k=x.k+1;return ' · '+(k>=L&&L>1?'<b class="dy last">Last day</b>':'<b class="dy">Day '+k+' of '+L+'</b>')}
function chevT(t,c){if(!c)return t;const ch='<span class="chev" aria-hidden="true">›</span>',m=t.match(/<span class="lnc">[^<]*<\/span>/);return m?t.replace(m[0],'<span class="lw">'+m[0]+ch+'</span>'):t+ch}
function pRow(o){const T=o.sel||o.pj?'button':'span';let end=o.end||'',g=pgGlyph(o.gl,o.pl);const m=end.match(/<button class="mini mvi" ([^>]*?) aria-label="([^"]*)">[\s\S]*?<\/button>/);if(m){end=end.replace(m[0],'');g=`<button class="mvg" ${m[1]} aria-label="${m[2]}">${g}</button>`}
  const ta=o.sel?o.sel+(o.pj?` data-pj="${o.pj}" data-cur="${o.on?1:0}"`:''):o.pj?`data-act="pj" data-v="${o.pj}"`:'';
  return `<div class="pr2 ${o.dn?'dn':''} ${o.on?'on':''} ${o.big?'big':''} ${o.sel?'sel':''}" ${o.sel&&!o.on?o.sel.replace(/aria-pressed="[^"]*"/,''):''}>${o.sel?`<span class="rdo" aria-hidden="true"></span>`:''}${g}<${T} class="pr2-t" ${ta}><b>${chevT(o.t,o.pj&&(!o.sel||o.on))}</b><em>${o.dn?'<span class="dnw">Done</span> · ':''}${o.sub}</em>${o.mb?mBar(o.mb):''}</${T}><span class="pr2-e">${end}</span>${o.right||''}${o.bar!=null?`<i class="dbar" aria-hidden="true"><b style="width:${Math.round(o.bar*100)}%"></b></i><em class="dbt">Day ${o.barT} of 10</em>`:''}</div>`}
function tkBtn(on,act,lbl){return `<button class="tk2 ${on?'on':''}" ${act} aria-label="${lbl}">✓</button>`}
function sealRows(sorted,P,lg){const v=ui.sd||'A',tg=P.tgt;
  const row=l=>{const p=Math.min(...l.pages),on=!!lg.conn[l.n],d=Math.min(tg-1,ccBefore(l.n,lg))+1,act=`data-act="conn" data-n="${l.n}"`,lbl='Mark page '+range(l.pages)+' recited';
    const tk=v==='A'?tkBtn(on,act,lbl):v==='C'?`<button class="tk2 tkr ${on?'on':''}" ${act} aria-label="${lbl}" style="--d:${(d-(on?0:1))/tg}"><span>${on?'✓':d}</span></button>`:tkBtn(on,act,lbl);
    const dl='';
    return pRow({gl:l.lines||[1,PL(p)],pl:PL(p),pj:p+'|'+l.n,t:PT(l.pages,l.lines),sub:(on&&d>=tg?'<b class="dy grad">joins Revise tomorrow ↻</b>':SN(ownerSurah(p,l.keys&&l.keys[0]))),mb:{n:tg,cur:d,done:on},end:misBtn(l.pages)+mvIcon(p,l.lines||null)+dl,right:tk,dn:on,bar:v==='B'?(d-(on?0:1))/tg:null,barT:v==='B'?d:0})};
  if(v==='D'){const G={};sorted.forEach(l=>{const d=Math.min(tg-1,ccBefore(l.n,lg))+1;(G[d]=G[d]||[]).push(l)});return Object.keys(G).map(Number).sort((a,b)=>b-a).map(d=>`<div class="glabel dgl"><span>${d>=tg?'Last day':'Day '+d+' of '+tg}</span></div><div class="prl">${G[d].map(row).join('')}</div>`).join('')}
  return `<div class="prl">${sorted.map(row).join('')}</div>`}
function revRows(ps,P){return `<div class="prl">${ps.map(p=>{const ol=P.oln.get(p)||null,on=!!S.revTicks[p];return pRow({gl:ol||[1,PL(p)],pl:PL(p),pj:p+'|',t:PT([p],ol),sub:SN(surahOf(p)),end:mvIcon(p,ol)+misBtn([p]),right:tkBtn(on,`data-act="revChk" data-p="${p}"`,'Mark page '+p+' recited'),dn:on})}).join('')}</div>`}
function vProgress(){
  const P=plan(),mem=memorizedSet(),tp=todaysPages();
  const fresh=new Set([...[].concat(...P.recent.map(x=>x.l.pages)),...(tp.done?tp.pages:[])]);
  const JZ=[];for(let j=0;j<30;j++){const a=JUZ[j],b=j<29?JUZ[j+1]-1:TOTAL;let m=0;for(let p=a;p<=b;p++)if(mem.has(p))m++;const n=b-a+1;if(m>0)JZ.push(`<div class="jzr ${m===n?'full':''}"><span>Juz ${j+1}</span><div class="bar"><i style="width:${(100*m/n).toFixed(1)}%"></i></div><em>${m===n?'✓':m+'/'+n}</em></div>`)}
  if(!fwd())JZ.reverse();const jz=JZ.join('');
  let h=`<h2 class="pt">Progress</h2><section class="card pc1"><div class="big"><b class="num">${mem.size}</b><span>of ${TOTAL} pages memorized</span></div><div class="bar"><i style="width:${(100*mem.size/TOTAL).toFixed(1)}%"></i></div><div class="meta"><span>${Math.round(100*mem.size/TOTAL)}%</span><span>Finish by <b>${projection()}</b></span></div></section>`;
  h+=`<section class="card"><div class="card-h"><h2>By juz</h2><button class="lnk" data-act="gridTog">${ui.grid?'Hide pages':'See all pages'}</button></div>${jz?`<div class="jzl">${jz}</div>`:'<div class="empty">Nothing memorized yet.</div>'}</section>`;
  if(ui.grid){let rows='';for(let j=0;j<30;j++){const a=JUZ[j],b=j<29?JUZ[j+1]-1:TOTAL;let c='';for(let p=a;p<=b;p++){const cls=fresh.has(p)?'new':mem.has(p)?'conn':'';c+=`<span class="cell ${cls} ${S.wk[p]?'weak w3':''}" title="p. ${p} · ${esc(surahOf(p))}"></span>`}rows+=`<div class="juz"><span class="jl num">Juz ${j+1}</span><div class="cells">${c}</div></div>`}
    h+=`<section class="card"><div class="card-h"><h2>Every page</h2></div><div style="overflow-x:auto">${rows}</div><div class="legend"><span><i style="background:var(--c-conn)"></i>Memorized</span><span><i style="background:var(--c-new)"></i>Learning</span><span><i style="background:var(--c-none)"></i>Not yet</span><span><i class="cell weak w3" style="display:inline-block"></i>Weak</span></div></section>`}
  const recent=S.lessons.slice(-8).reverse();
  h+=`<section class="card"><div class="card-h"><h2>Recent</h2></div>${recent.length?recent.map(l=>`<div class="li2"><div><b>${ql(Math.min(...l.pages),'Page '+connLabel(l))}</b><span>${esc(pageMeta(l.pages[0]))}</span></div><span>${fmt(fromKey(l.date),{month:'short',day:'numeric'})}</span></div>`).join(''):'<div class="empty">Pages you memorize appear here.</div>'}</section>`;
  return h;
}
function priorFields(st){
  const F=fwd(),ns=SURAHS.map((x,i)=>i+1);const opts=['<option value="0">Nothing yet</option>'].concat((F?ns:ns.reverse()).map(n=>`<option value="${n}" ${st.priorTo===n?'selected':''}>${F?'Al-Fatiha':'An-Nas'} → ${esc(SURAHS[n-1][0])}</option>`)).join('');
  let nx=st.priorTo+(F?1:-1);while(nx>=1&&nx<=114&&!surahBlock(nx).length)nx+=F?1:-1;
  const blk=st.priorTo>=1&&nx>=1&&nx<=114?surahBlock(nx):[];
  const part=blk.length>1?`<div class="field"><div class="fl"><b>Plus pages of ${esc(SURAHS[nx-1][0])}</b><span>Counted from its start · ${blk.length} pages</span></div><input type="number" id="set-priorPart" data-set="priorPart" min="0" max="${blk.length-1}" value="${st.priorPart||0}" inputmode="numeric"></div>`:'';
  const tp=todaysPages();const np=tp.done?null:tp.pages[0];const nk=tp.keys&&tp.keys[0];
  return `<div class="field"><div class="fl"><b>Order</b><span>Where you start</span></div><select id="set-seqDir" data-set="seqDir"><option value="nas" ${F?'':'selected'}>An-Nas → Al-Baqarah</option><option value="baqarah" ${F?'selected':''}>Al-Baqarah → An-Nas</option></select></div><div class="field full"><div class="fl"><b>Memorized so far</b><span>Counting from ${F?'Al-Fatiha':'An-Nas'}</span></div><select id="set-priorTo" data-set="priorTo" style="width:100%">${opts}</select></div>
   ${part}
   ${np?`<p class="small muted" style="margin:2px 0 4px">Next new page: p. ${np} · ${esc(surahProgress(np,nk))}</p>`:''}`;
}
function vSettings(){
  const st=S.settings;let sec=ui.sset;
  const num=(k,label,hint,min,max,suf)=>`<div class="field"><div class="fl"><b>${label}</b>${hint?`<span>${hint}</span>`:''}</div><label class="cnt"><input type="number" id="set-${k}" data-set="${k}" min="${min}" max="${max}" value="${st[k]}" inputmode="numeric">${suf||''}</label></div>`;
  const head=(t,intro,k)=>{const N={new:1,recent:2,short:3,long:4}[k];return `<div class="sbar2"><button class="back" data-act="sset" data-v="">‹ Settings</button></div>${k?`<section class="xh">${heroRing(N||FLAGSVG,0)}<div class="hd"><h2>${t}</h2></div><p class="ins">${stepIns(k)}</p></section>`:`<h2 class="pt">${t}</h2>`}${intro?`<p class="pi">${intro}</p>`:''}`};
  const card=(t,body)=>`<section class="card">${t?`<div class="card-h"><h2>${t}</h2></div>`:''}${body}</section>`;
  const reps=(st.steps.find(z=>z.id==='reps'&&z.on)||{}).count||0,lad=st.ladder||[10,5];
  const ladTxt=a=>a.map(c=>c+'×').join(', ');
  if(sec==='start')return head('Starting point','Surahs you knew before using the app. They go straight into Revise, and memorization continues after them.')+card('',priorFields(st));
  if(sec==='reps'||sec==='conn')ui.sset=sec=sec==='reps'?'plan':'recent';
  if(sec==='plan'){const pz=!!(S.pause&&S.pause.on),k=intKey();
   const opt=(key,t)=>`<button class="intopt ${k===key?'on':''}" data-act="intSet" data-v="${key}" aria-pressed="${k===key}"><b>${t}</b><span class="num">${key==='custom'?(k==='custom'?intVals().join(' · '):'Your own'):INT[key].join(' · ')}</span></button>`;
   return head('Daily plan')+card('',`<div class="field"><div class="fl"><b>Amount a day</b><span>${(m=>m>=12?'About '+Math.floor(m/12)+' yr'+(m%12?' '+(m%12)+' mo':''):'About '+m+' months')(Math.round(604/amtPages(st.ppd)/30.4))} for the whole Quran</span></div><select id="set-ppd" data-set="ppd">${amtList(normAmt(st.ppd)).map(k=>`<option value="${k}" ${normAmt(st.ppd)===k?'selected':''}>${amtOpt(k)}</option>`).join('')}</select></div>
   <div class="field"><div class="fl"><b>New day starts at</b><span>Before this counts as the day before</span></div><select id="set-dayStart" data-set="dayStart">${[0,1,2,3,4,5,6].map(h=>`<option value="${h}" ${dayStartH()===h?'selected':''}>${h===0?'Midnight':h+':00 am'}</option>`).join('')}</select></div>`)
   +card('Repetitions',`<p class="small muted" style="margin:-4px 0 10px">Memorize · Strengthen days</p><div class="ints">${opt('light','Light')}${opt('standard','Standard')}${opt('strong','Strong')}${opt('custom','Custom')}</div>${ui.intHint||k==='custom'?`<p class="small muted" style="margin:10px 0 0">Set your own counts in <button class="lnk" data-act="sset" data-v="steps">Memorize</button> and <button class="lnk" data-act="sset" data-v="lock">Strengthen</button>.</p>`:''}`)
   +`<section class="card" style="display:flex;align-items:center;gap:12px"><div style="flex:1"><b>Pause Memorize</b><div class="small muted">${pz?'Paused since '+fmt(fromKey(S.pause.since||TODAY()),{month:'short',day:'numeric'})+' · revision continues':'Stop new portions for a while. Strengthen, Seal and Revise continue.'}</div></div><button class="sw ${pz?'on':''}" data-act="pauseTog" aria-pressed="${pz}" aria-label="Pause Memorize"></button></section><section class="card" style="display:flex;align-items:center;gap:12px"><div style="flex:1"><b>Catch up first</b><div class="small muted">Missed a day? Memorize waits until Strengthen is caught up.</div></div><button class="sw ${st.lockLate?'on':''}" data-act="lockTog" aria-pressed="${!!st.lockLate}" aria-label="Catch up first"></button></section>`}
  if(sec==='steps'){const add=STEP_STD.filter(q=>!st.steps.some(z=>z.id===q[0]));
    return head('Memorize','What you do to memorize a portion, in order. A step set to 1 shows as a tick. More than 1 shows as a counter.','new')+card('',`<div class="slist">${st.steps.length?st.steps.map((z,k)=>`<div class="srow v2"><input type="text" id="step-${z.id}" data-step-label="${z.id}" value="${esc(z.label||STEP_NAMES[z.id]||'')}" aria-label="Step name"><div class="sbtns"><label class="cnt">×<input type="number" id="cnt-${z.id}" data-stepcount="${z.id}" min="1" max="500" value="${z.count}" inputmode="numeric" aria-label="How many times"></label><button class="mini" data-act="stepMove" data-id="${z.id}" data-dir="-1" ${k?'':'disabled'} aria-label="Move up">↑</button><button class="mini" data-act="stepMove" data-id="${z.id}" data-dir="1" ${k<st.steps.length-1?'':'disabled'} aria-label="Move down">↓</button><button class="mini" data-act="stepDel" data-id="${z.id}" aria-label="Remove step" ${st.steps.length<=1?'disabled':''}>✕</button></div></div>`).join(''):'<div class="empty">No steps. Add one below.</div>'}</div>`)
    +card('Add a step',`${add.length?`<div class="qadd">${add.map(q=>`<button class="flag" data-act="stepAddStd" data-id="${q[0]}">+ ${q[1]}${q[2]>1?' '+q[2]+'×':''}</button>`).join('')}</div>`:''}<div class="row" style="margin-top:0"><input type="text" id="new-step" placeholder="Your own, e.g. Recite to my teacher" class="txt"><button class="btn" data-act="stepAdd">Add</button></div>`)}
  if(sec==='lock'){const l=pageLadder();return head('Strengthen','How many times you recite a new portion on each of the days after you memorize it.','recent')+card('',l.map((c,i)=>`<div class="field"><div class="fl"><b>Day ${i+1}</b></div><label class="cnt"><input type="number" data-lad="${i}" min="1" max="500" value="${c}" inputmode="numeric">×</label></div>`).join('')+`<div class="row"><button class="btn" data-act="ladAdd" ${l.length>=7?'disabled':''}>+ Add a day</button><button class="btn" data-act="ladDel" ${l.length<=1?'disabled':''}>Remove last day</button></div>`)}
  if(sec==='weakset'){const l=weakLadder();return head('Weak pages','How many times you recite a weak page on each day.','weak')+card('',l.map((c,i)=>`<div class="field"><div class="fl"><b>Day ${i+1}</b></div><label class="cnt"><input type="number" data-wlad="${i}" min="1" max="500" value="${c}" inputmode="numeric">×</label></div>`).join('')+`<div class="row"><button class="btn" data-act="wladAdd" ${l.length>=7?'disabled':''}>+ Add a day</button><button class="btn" data-act="wladDel" ${l.length<=1?'disabled':''}>Remove last day</button></div>`)+`<button class="btn block" data-act="tab" data-v="weak">Open Weak pages</button>`}
  if(sec==='recent')return head('Seal','How many days a new portion stays in Seal before it moves to Revise.','short')+card('',num('connTarget','Days','Once a day for this many days',1,60,'days'));
  if(sec==='full')return head('Revise','Choose how many pages to revise a day, or how many days a full round takes. Changing one sets the other.','long')+card('',`${(()=>{const N=plan().old.length,pp=revPpd(),d=revCyc(N);return `<div class="calc" data-n="${N}"><label><input type="number" id="calc-ppd" data-calc="ppd" min="1" max="604" value="${pp}" inputmode="numeric"><span>pages a day</span></label><span class="calc-x" aria-hidden="true">⇄</span><label><input type="number" id="calc-days" data-calc="days" min="1" max="604" value="${d}" inputmode="numeric"><span>days for all ${N} pages</span></label></div>`})()}`)+card('',revRange(st));
  if(sec==='look'||sec==='mushaf')return head('Appearance')+card('',`<div class="field"><div class="fl"><b>App theme</b><span>Or tap the sun and moon at the top</span></div><select id="set-theme" data-set="theme"><option value="auto" ${(st.theme||'auto')==='auto'?'selected':''}>Match my phone</option><option value="light" ${st.theme==='light'?'selected':''}>Light</option><option value="dark" ${st.theme==='dark'?'selected':''}>Dark</option></select></div><div class="field"><div class="fl"><b>Mushaf pages</b><span>Madinah mushaf · page images from the quran.com images project, as used by Quran for Android</span></div><select id="set-mvTheme" data-set="mvTheme"><option value="auto" ${(st.mvTheme||'auto')==='auto'?'selected':''}>Match the app</option><option value="light" ${st.mvTheme==='light'?'selected':''}>Light</option><option value="dark" ${st.mvTheme==='dark'?'selected':''}>Dark</option></select></div>`);
  if(sec==='demo')return head('Try a demo','Fills the app with about 2–3 weeks of sample pages so you can see how every step looks. Your own progress isn’t touched, and nothing is saved.')+card('',`<div class="row" style="margin-top:0;flex-direction:column;align-items:stretch"><button class="btn pri" data-act="demo" data-v="half">½ page a day</button><button class="btn" data-act="demo" data-v="3L">3 lines a day</button><button class="btn" data-act="demo" data-v="1">1 page a day</button></div>`);
  if(sec==='data')return head('Backup and data','Your progress is saved on this device. Save a backup now and then so you never lose it.')+(rescueInfo()?card('Earlier progress found',`<p class="small muted" style="margin:-4px 0 10px">A copy with ${rescueInfo().pages} pages memorized was kept on this device when an update could not load it.</p><div class="row" style="margin-top:0"><button class="btn pri" data-act="rescueUse">Restore it</button></div>`):'')+card('Backup',`
   <div class="row" style="margin-top:0"><button class="btn pri" data-act="exportBk">Save a backup</button><button class="btn" data-act="importPick">Restore from backup</button><input type="file" id="importFile" accept=".json,application/json" hidden></div>
   ${ui.pendingImport?`<div class="confirm" style="margin-top:10px">Replace everything here with the backup from ${esc(ui.pendingImport.when)} (${ui.pendingImport.pages} pages memorized)?<div class="row"><button class="btn warn" data-act="importYes">Replace with backup</button><button class="btn" data-act="importNo">Cancel</button></div></div>`:''}
   ${ui.msg?`<p class="small" style="margin:10px 0 0">${esc(ui.msg)}</p>`:''}`)
   +card('Reset',`${ui.confirmReset?`<div class="confirm">Choose what to reset. Neither can be undone.<div class="row"><button class="btn" data-act="defaults">Settings only</button><button class="btn warn" data-act="resetYes">Erase everything</button><button class="btn" data-act="resetNo">Cancel</button></div><p class="small" style="margin:8px 0 0">Settings only restores the default counts and checklist and keeps your pages. Erase everything removes all progress.</p></div>`:`<div class="row" style="margin-top:0"><button class="btn warn" data-act="reset">Reset…</button></div>`}`);
  // menu
  const item=(k,t,sub,act)=>`<button class="mrow" data-act="${act||'sset'}" data-v="${k==='weakadd'?'weak':k}"><span><b>${t}</b><span>${sub}</span></span><span class="chev">›</span></button>`;
  const grp=(t,rows)=>`<div class="mgrp">${t?`<div class="mgt">${t}</div>`:''}<div class="mlist">${rows}</div></div>`;
  const prior=(fwd()?'Al-Baqarah first':'An-Nas first')+' · '+(st.priorTo>0?'knew '+(fwd()?'Al-Fatiha':'An-Nas')+' → '+surahName(st.priorTo):(st.prior?'some pages known':'nothing known yet'));
  const thName={light:'Light',dark:'Dark'}[st.theme]||'Match my phone';
  const sitem=(n,k,t,sub,act)=>`<button class="mrow" data-act="${act||'sset'}" data-v="${k}"><span class="mnum">${n}</span><span><b>${t}</b><span>${sub}</span></span><span class="chev">›</span></button>`;
  const P=plan(),pz=!!(S.pause&&S.pause.on);
  const sw=(t,sub,on,a)=>`<button class="mrow" data-act="${a}" aria-pressed="${on}"><span><b>${t}</b><span>${sub}</span></span><span class="sw ${on?'on':''}" aria-hidden="true"></span></button>`;
  const G=GD(),lay=`<div class="mgrp"><div class="mgt">Layout</div><div class="lay"><button class="${G?'':'on'}" data-act="modeSet" data-v="simple" aria-pressed="${!G}"><b>Simple</b><span>Clean screens, fewer words</span></button><button class="${G?'on':''}" data-act="modeSet" data-v="guided" aria-pressed="${G}"><b>Guided</b><span>Explains each step and why</span></button></div></div>`;
  return `<h2 class="pt">Settings</h2>`+lay
   +grp('',
      item('start','Starting point',esc(prior))
     +item('plan','Daily amount',amtLabel(normAmt(st.ppd))+' a day')
     +item('plan','Repetitions',INT_N[intKey()]+' · '+intVals().map(c=>c+'×').join(' · '))
     +sw('Pause Memorize',pz?'Paused · the other steps continue':'Keep the other steps going',pz,'pauseTog')
     +item('look','Appearance',thName)
     +item('data','Backup','Save or restore your progress'))
   +`<div class="mgrp"><div class="mlist"><button class="mrow adv" data-act="advTog" aria-expanded="${!!ui.adv}"><span><b>Advanced method</b>${ui.adv?'':'<span>Fine-tune each step</span>'}</span><span class="chev ${ui.adv?'dw':''}">›</span></button>${ui.adv?
      sitem(1,'steps','Memorize',esc(stepSummary()))
     +sitem(2,'lock','Strengthen',pageLadder().length+' days · '+pageLadder().map(c=>c+'×').join(' → '))
     +sitem(3,'recent','Seal','Once a day · '+(st.connTarget|0)+' days')
     +sitem(4,'full','Revise','~'+revPpd()+' pages a day · all every '+revCyc(P.old.length)+' days'+(Array.isArray(st.revJuz)?' · chosen juz':''))
     +sitem('⚑','weakset','Weak pages',weakLadder().map(c=>c+'×').join(' → ')+' → off')
     +item('demo','Try a demo','Sample pages · nothing is saved'):''}</div></div>`
   +(typeof navigator!=='undefined'&&/Android/i.test(navigator.userAgent||'')&&!window.AndroidBridge?`<a class="btn block" href="https://tikrarapp.github.io/Tikrar/Tikrar.apk" style="text-align:center;text-decoration:none">Get the Android app (with home-screen widget)</a>`:'')+`<p class="small muted" style="text-align:center;margin:4px 0 0">Tikrar${APPV?' · version '+APPV:''}</p>`;
}
function widgetDays(){
  const out=[],d=fromKey(TODAY()),wk=Object.keys(S.wk).length;
  const fin=rows=>{rows.forEach((r,i)=>{r.n=i+1;if(r.empty)r.done=false});const nw=rows.find(r=>!r.done&&!r.empty);if(nw)nw.now=true;return rows};
  const longRow=(s,P,k)=>({tab:'revision',label:'Revise',empty:!s.rNeed,done:s.rDone,f:P.portion.length?s.rChk/P.portion.length:0,detail:!s.rNeed?'Nothing today':s.rDone?(lastRevPart(P,k)?'Part '+lastRevPart(P,k).replace(' of ','/'):'Done'):s.rChk+'/'+P.portion.length});
  const recRow=(s,label)=>({tab:'recent',label,empty:!s.yNeed,done:s.yDone,f:s.yT?s.yCount/s.yT:0,detail:!s.yNeed?'Nothing today':s.yDone?'Done':s.yCount+'/'+s.yT+'×'});
  for(let i=0;i<7;i++){const k=dk(d),s=status(k),tp=s.tp,P=s.P;
    const p=tp.pages[0];
    const page=tp.finished?'All memorized':p?'p. '+range(tp.pages):'—';
    const sub=s.paused?'Paused · resumes here':p?(tp.lines?(tp.lines[0]===tp.lines[1]?'Line ':'Lines ')+tp.lines[0]+(tp.lines[0]===tp.lines[1]?'':'–'+tp.lines[1])+' · ':'')+ownerSurah(p,tp.keys&&tp.keys[0]):'';
    const amt=tp.lines?(tp.lines[1]-tp.lines[0]+1)+' lines':tp.pages.length+' page'+(tp.pages.length>1?'s':'');
    const np=[...new Set([].concat(...P.conn.map(l=>l.pages)))].length;
    out.push({date:k,page,sub,allDone:s.allDone,weak:wk,rows:fin([
      {tab:'memorize',label:'Memorize',empty:tp.finished||s.paused,done:s.newState==='done',f:s.newFrac,detail:s.paused?'Paused':tp.finished?'All memorized':tp.done?'Done':i===0&&s.newFrac>0?Math.round(s.newFrac*100)+'%':amt},
      recRow(s,'Strengthen'),
      {tab:'connection',label:'Seal',empty:!s.cTotal,done:s.cTotal>0&&s.cDone===s.cTotal,f:s.cTotal?s.cDone/s.cTotal:0,detail:!s.cTotal?'Nothing today':s.cDone===s.cTotal?'Done':s.cDone+'/'+np},
      longRow(s,P,k)])});d.setDate(d.getDate()+1)}
  return out;
}
let lastWidget='';
function pushWidget(){if(DEMO||!window.AndroidBridge||!AndroidBridge.updateWidget)return;try{const j=JSON.stringify({v:2,dayStart:dayStartH(),dark:appDark(),days:widgetDays()});if(j!==lastWidget){lastWidget=j;AndroidBridge.updateWidget(j)}}catch(e){}}
function weakAddCard(){const mem=memorizedSet();const ss=[];SURAHS.forEach((x,i)=>{const n=i+1,ps=surahBlock(n).filter(p=>mem.has(p));if(ps.length)ss.push([n,x[0],ps.length])});if(!ss.length)return '';
  return `<section class="card"><div class="card-h"><h2>Add a whole surah</h2></div><div class="wadd"><select id="wk-s" aria-label="Surah">${ss.reverse().map(([n,nm,c])=>`<option value="${n}">${esc(nm)} · ${c} page${c>1?'s':''}</option>`).join('')}</select><select id="wk-n" aria-label="Pages a day">${[1,2,3,4,5].map(n=>`<option value="${n}" ${n===2?'selected':''}>${n} a day</option>`).join('')}</select><button class="btn" data-act="wkRange">Add</button></div></section>`}
function vWeakP(){const W=wkItems(TODAY(),true),t=TODAY(),now=W.filter(x=>!x.pending);
  let h=topCard('Weak pages','weak','',now.filter(x=>x.doneToday).length,now.length);
  if(!W.length)return h+`<section class="card"><div class="empty">No weak pages. When you make mistakes on a page in Seal or Revise, tap its flag ⚑ and it will appear here.</div></section>`+weakAddCard();
  const tm=W.filter(x=>x.pending&&S.wk[x.p].since<=t),later=W.filter(x=>x.pending&&S.wk[x.p].since>t);
  const L=now.slice().sort((a,b)=>b.target-a.target||a.p-b.p),cur=L.find(x=>x.p===ui.wkOpen)||L.find(x=>!x.doneToday)||L[0];
  if(L.length){h+=`<div class="prl">${L.map(x=>pRow({gl:[1,PL(x.p)],pl:PL(x.p),pj:x.p+'|',t:PT([x.p]),sub:SN(surahOf(x.p)),sel:L.length>1?`data-act="wkOpen" data-p="${x.p}" aria-pressed="${x===cur}"`:'',on:L.length>1&&x===cur,end:mvIcon(x.p,null,'wk:'+x.p)+misBtn([x.p]),right:tkBtn(x.doneToday,`data-act="wkFill" data-p="${x.p}"`,(x.doneToday?'Undo page ':'Mark page ')+x.p+' done'),dn:x.doneToday})).join('')}</div>`;
    const at=`data-p="${cur.p}"`;
    h+=GD()?gCounter(cur.doneToday?cur.target:cur.count,cur.target,`data-act="wkClean" ${at}`,`data-act="wkUndo" ${at}`,'')
      :`<div class="mz-c">${bigRing(cur.doneToday?cur.target:cur.count,cur.target,`data-act="wkClean" ${at}`)}<p class="tapl">${L.length>1?`Tap the ring to count <b>Page ${cur.p}</b>`:'Tap the ring to count'}</p><div class="mz-pm"><button class="pm mn" data-act="wkUndo" ${at} ${cur.count||cur.doneToday?'':'disabled'} aria-label="One less">−</button></div></div>${cur.doneToday?'':`<button class="go mzd" data-act="wkFill" ${at}>Done ✓</button>`}`}
  if(tm.length)h+=`<div class="glabel"><span>Tomorrow</span></div><div class="prl">${tm.map(x=>pRow({gl:[1,PL(x.p)],pl:PL(x.p),t:PT([x.p]),sub:SN(surahOf(x.p))+' · starts tomorrow',end:misBtn([x.p])})).join('')}</div>`;
  if(later.length)h+=`<p class="small muted" style="margin:0 4px">${later.length} more page${later.length>1?'s':''} queued for the next days.</p>`;
  return h+weakAddCard()}
function stepBar(tab){const L=todaySteps(status()),me=L.find(x=>x.tab===tab);
  if(me&&ui.vn==='chips')return `<div class="sbar2"><button class="back" data-act="tab" data-v="today">‹ Today</button><div class="sjump">${L.map(x=>`<button class="${x===me?'on':''} ${x.st==='done'?'dn':''}" data-act="tab" data-v="${x.tab}" aria-label="${x.t}">${x.st==='done'?'✓':x.n}<span>${x.t}</span></button>`).join('')}</div></div>`;
  return `<div class="sbar2"><button class="back" data-act="tab" data-v="today">‹ Today</button></div>`}
function demoRun(amt){DEMO=true;ui.sim=1;try{const pm=gMode();S=normalize({settings:{priorTo:34,ppd:amt,mode:pm}});S.setupSeen=1;ITEMS=null;const D=amt==='1'?14:18;TOFF=-D*864e5;
  const fin=()=>{const w=workTarget();if(!w.pages.length)return;for(const p of w.pages)for(const z of stepState(p,S.settings))setCount(pst(p),z.id,z.count);act('complete',{})};
  for(let d=0;d<D;d++){const s=status();s.rp.forEach(x=>{for(let i=0;i<x.target;i++)act('y',{k:x.key})});s.P.conn.forEach(l=>{if(!log().conn[l.n])act('conn',{n:String(l.n)})});if(s.rNeed&&!status().rDone)act('revFinish',{});
    if(d===D-3){const q=status().P.old[0];if(q){S.wk[q]={since:TODAY(),k:0,c:0,cd:null,dn:null};S.weak[q]=1}}fin();TOFF+=864e5}
  TOFF=0;refreshDone()}finally{ui.sim=0}ui.demo=amt;ui.tab='today';ui.sset=null;render();window.scrollTo(0,0)}
function mzHead(w,st,amt){const p0=w.pages[0];const names=[...new Set(w.pages.map((p,i)=>ownerSurah(p,w.keys&&w.keys[i])))];const sn=SURAHS.findIndex(x=>x[0]===names[0])+1;
  const ln=w.pages.length===1?(w.lines?(w.lines[0]===w.lines[1]?'line '+w.lines[0]:'lines '+w.lines[0]+'–'+w.lines[1]):'lines 1–'+PL(p0)):'';
  const it=w.pages.length===1?itemOf(p0,w.keys&&w.keys[0]):null;const per=amt?dayPpd(w.date):null;
  const z0=w.pages.map(p=>stepState(p,st)).flat(),zc=z0.reduce((a,z)=>a+Math.min(z.val,z.count),0),zt=z0.reduce((a,z)=>a+z.count,0);
  const mv=mvIcon(p0,w.lines,'inc:'+p0+':reps'),chg=amt?`<button class="lnk chg" data-act="amtTog" aria-expanded="${!!ui.amtOpen}">change</button>`:'';
  const info=GD()&&ui.rows===0?`<div class="mz-h2"><h2>${esc(names.join(' – '))}</h2>${names.length===1&&SURAH_AR[sn-1]?`<span class="ar" lang="ar" dir="rtl">${SURAH_AR[sn-1]}</span>`:''}</div>
  <div class="pl1"><span><b>${w.pages.length>1?'Pages':'Page'} ${range(w.pages)}</b>${ln?' · '+ln:''} · Juz ${[...new Set(w.pages.map(juzOf))].join('–')}</span>${mv}${chg}</div>`
   :(ui.rows!==0)?pRow({big:1,pj:p0+'|T',gl:w.pages.length===1?(w.lines||[1,PL(p0)]):[1,PL(p0)],pl:PL(p0),t:PT(w.pages,w.pages.length===1?w.lines:null),sub:esc(names.join(' – ')),mb:{n:1,cur:1,done:!!w.dn},end:mv,dn:!!w.dn,right:w.ahead&&!w.dn?'':tkBtn(!!w.dn,w.dn?'data-act="undoLesson"':'data-act="mzDone"',w.dn?'Undo memorized':'Mark memorized')})+(amt?`<div class="amtl"><span>Today’s amount</span><label class="amtc2"><select id="day-amt" aria-label="Amount for ${w.ahead?esc(dayName(w.date)):'today'}">${amtList(per).map(k=>`<option value="${k}" ${per===k?'selected':''}>${amtOpt(k)}${k===normAmt(st.ppd)?' · usual':''}</option>`).join('')}</select><i aria-hidden="true">▾</i></label></div>`:'')
   :infoBlock({s:names.join(' – '),sn:names.length===1?sn:0,pages:w.pages,ln:w.pages.length===1?(w.lines||[1,PL(p0)]):null,juz:[...new Set(w.pages.map(juzOf))].join('–'),mv,x:chg});
  return topCard('Memorize','new','',amt?zc:zt,zt,'','','',1)+info+`${it&&itemShared(it)&&!w.lines?`<p class="mz-note">Only the ${esc(itemName(it))} part of this page.</p>`:''}
  ${amt&&ui.amtOpen?`<div class="amtrow"><span>Today’s amount</span><label class="amtc"><select id="day-amt" aria-label="Amount for ${w.ahead?esc(dayName(w.date)):'today'}">${amtList(per).map(k=>`<option value="${k}" ${per===k?'selected':''}>${amtOpt(k)}${k===normAmt(st.ppd)?' · usual':''}</option>`).join('')}</select><i aria-hidden="true">▾</i></label></div>`:''}`}
function bigRing(v,c,plus,sm){const r=54,C=2*Math.PI*r,f=Math.min(1,v/Math.max(1,c)),dn=v>=c;
  return `<button class="bring ${dn?'dn':''} ${sm?'sm':''}" ${plus} ${dn?'disabled':''} aria-label="Add one, ${v} of ${c}"><svg viewBox="0 0 120 120" aria-hidden="true"><circle class="bg" cx="60" cy="60" r="${r}"/><circle class="fg" cx="60" cy="60" r="${r}" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${(C*(1-f)).toFixed(1)}"/></svg><span class="c"><b class="num">${v}</b><span>${dn?'Done ✓':'of '+c}</span></span></button>`}
function mzCounter(p,st,multi,allFull){const ss=stepState(p,st);if(!ss.length)return '<div class="empty">No steps yet. Add some in Settings → Advanced method → Memorize.</div>';
  const cur=ss.findIndex(z=>!z.done);const open=ui.openStep[p]!=null?Math.min(ui.openStep[p],ss.length)-1:(cur<0?ss.length-1:cur);const z=ss[open];const at=`data-p="${p}" data-id="${z.id}"`;
  let h=multi?`<div class="mz-pl">Page ${p}</div>`:'';
  if(ss.length>1)h+=`<div class="mz-steps">${ss.map((q,i)=>`<button class="${q.done?'dn':''} ${i===open?'on':''}" data-act="openStep" data-p="${p}" data-i="${i+1}">${q.done?'✓ ':''}${esc(q.label||STEP_SHORT[q.id]||'Step')}${q.count>1?' '+q.count+'×':''}</button>`).join('')}</div>`;
  if(z.count===1)h+=`<div class="mz-one"><button class="check ${z.val?'on':''}" data-act="tog" ${at}><span class="box">✓</span>${z.id==='memo'?'I’ve memorized it':esc(z.label||STEP_NAMES[z.id]||'Done')}</button></div>`;
  else if(GD())h+=gCounter(z.val,z.count,`data-act="inc" ${at}`,`data-act="dec" ${at}`,allFull?'data-act="mzDone"':'');
  else{h+=bigRing(z.val,z.count,`data-act="inc" ${at}`,multi)+`<p class="tapl">Tap the ring to count</p><div class="mz-pm"><button class="pm mn" data-act="dec" ${at} ${z.val>0?'':'disabled'} aria-label="One less">−</button></div>`;
    if(z.id==='rec'&&z.val&&!z.done)h+=`<button class="lnk mz-u" data-act="recBad" ${at}>Start over</button>`}
  return `<div class="mz-c">${h}</div>`}
function wkSlot(t){let s=t;while(Object.values(S.wk).filter(w=>w.since===s).length>=2)s=nextDay(s);return s}
/* called by the Android app for the back button */
function goBack(){if(ui.mv){mvClose();return'stay'}if(ui.help){act('helpClose',{});return'stay'}if(ui.pj){act('pjClose',{});return'stay'}if(ui.add){act('addClose',{});return'stay'}if(ui.tab==='settings'&&ui.sset){act('sset',{v:''});return'stay'}if(ui.tab!=='today'){act('tab',{v:'today'});return'stay'}return'exit'}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&(ui.help||ui.pj||ui.mv))goBack()});
function addUnits(a){const U=[];
  if(a.by==='surah'){const n=+a.s;if(!(n>=1&&n<=114))return U;seqItems().filter(x=>x.ss.includes(n)).forEach(x=>U.push({pages:[x.p],keys:itemShared(x)?[x.k]:null}))}
  else if(a.by==='pages'){let p=parseInt(a.a,10),q=parseInt(a.b,10);if(!(p>=1&&p<=TOTAL))return U;if(!(q>=1))q=p;if(p>q)[p,q]=[q,p];q=Math.min(q,TOTAL,p+199);for(let i=p;i<=q;i++)U.push({pages:[i]})}
  else{const p=parseInt(a.p,10);if(!(p>=1&&p<=TOTAL))return U;const m=PL(p);let x=parseInt(a.la,10),y=parseInt(a.lb,10);if(!(x>=1))return U;if(!(y>=1))y=x;if(x>y)[x,y]=[y,x];x=Math.min(x,m);y=Math.min(y,m);U.push({pages:[p],lines:x<=1&&y>=m?null:[x,y]})}
  U.sort((x,y)=>x.pages[0]-y.pages[0]);return U}
function lockFlow(k){const lad=pageLadder(),rest=lad.slice(Math.max(0,k-1)),nm=k===0?['Tomorrow','Day after']:['Today','Tomorrow'];return rest.map((c,i)=>`<span>${nm[i]||'Then'} ${c}×</span>`).join('<i>→</i>')+'<i>→</i><span>Seal</span>'}
function addSheet(){const a=ui.add;if(!a)return '';const lad=pageLadder(),tgt=Math.max(1,S.settings.connTarget|0);
  if(a.by==='lines'&&a.to==='full')a.to='recent';
  const U=addUnits(a),ps=[...new Set(U.map(u=>u.pages[0]))];
  const seg=(k,l)=>`<button class="${a.by===k?'on':''}" data-act="addSet" data-k="by" data-v="${k}" aria-pressed="${a.by===k}">${l}</button>`;
  const num=(k,lbl,max,ph)=>`<label><span>${lbl}</span><input type="number" data-add="${k}" min="1" max="${max}" value="${a[k]||''}" ${ph?`placeholder="${ph}"`:''} inputmode="numeric"></label>`;
  let pick;
  if(a.by==='surah')pick=`<select data-add="s" aria-label="Surah"><option value="">Choose a surah</option>${SURAHS.map((x,i)=>`<option value="${i+1}" ${+a.s===i+1?'selected':''}>${i+1} · ${esc(x[0])}</option>`).join('')}</select>`;
  else if(a.by==='pages')pick=`<div class="ad-in">${num('a','From page',TOTAL)}<i>–</i>${num('b','To page',TOTAL,a.a||'')}</div>`;
  else pick=`<div class="ad-in">${num('p','Page',TOTAL)}${num('la','From line',15)}<i>–</i>${num('lb','To line',15,a.la||'')}</div>`;
  let pv='<span class="muted">Choose what to add</span>';
  if(U.length){const nm=[...new Set(U.map(u=>ownerSurah(u.pages[0],u.keys&&u.keys[0])))],jz=[...new Set(ps.map(juzOf))];const u0=U[0];
    pv=`<span class="ad-gl">${ps.slice(0,3).map(p=>pgGlyph(u0.lines&&U.length===1?u0.lines:[1,PL(p)],PL(p))).join('')}</span><span><b>${esc(nm.length>2?nm[0]+' – '+nm[nm.length-1]:nm.join(', '))}</b><span>${U.length===1&&u0.lines?'p. '+u0.pages[0]+' · '+linesTxt(u0.lines):ps.length+' page'+(ps.length>1?'s':'')+' · '+range(ps)} · Juz ${jz.length>1?jz[0]+'–'+jz[jz.length-1]:jz[0]}</span></span>`}
  const k=+a.k||0,d=Math.max(1,Math.min(tgt,+a.day||1));
  const when=`<div class="seg3 sm">${Array.from({length:lad.length+1},(_,i)=>`<button class="${k===i?'on':''}" data-act="addSet" data-k="k" data-v="${i}">${i===0?'Today':i===1?'Yesterday':i+' days ago'}</button>`).join('')}</div><div class="ad-f">${lockFlow(k)}</div>`;
  const day=`<div class="ad-st"><span>Start at</span><button class="pm mn" data-act="addSet" data-k="day" data-v="${d-1}" ${d<=1?'disabled':''} aria-label="Earlier day">−</button><b>Day ${d}</b><button class="pm mn" data-act="addSet" data-k="day" data-v="${d+1}" ${d>=tgt?'disabled':''} aria-label="Later day">+</button><span>of ${tgt}</span></div>`;
  const opt=(key,n,t,sub,extra,dis)=>`<div class="ad-o ${a.to===key?'on':''} ${dis?'dis':''}"><button class="ad-r" data-act="addSet" data-k="to" data-v="${key}" ${dis?'disabled':''} aria-pressed="${a.to===key}"><span class="n">${n}</span><span class="tx"><b>${t}</b><span>${sub}</span></span><span class="rd" aria-hidden="true"></span></button>${a.to===key&&extra?`<div class="ad-x">${extra}</div>`:''}</div>`;
  const what=U.length===1&&U[0].lines?linesTxt(U[0].lines):ps.length?ps.length+' page'+(ps.length>1?'s':''):'';
  const hint=a.to==='lock'&&ps.length>2?`<p class="ad-h">That’s a lot of repetition each day. Seal may suit ${ps.length} pages better.</p>`:'';
  return `<div id="addsh" data-act="addClose"><div class="sheet2" role="dialog" aria-modal="true" aria-label="Add pages" data-stop="1"><div class="sh-h"><h2>Add pages</h2><button class="mini" data-act="addClose" aria-label="Close">✕</button></div>
  <div class="seg3">${seg('surah','Surah')}${seg('pages','Pages')}${seg('lines','Lines')}</div>${pick}<div class="ad-pv">${pv}</div>
  <div class="label">Put in</div>${opt('lock',2,'Strengthen','Memorized in the last '+lad.length+' days',when)}${opt('recent',3,'Seal','In the last '+tgt+' days',day)}${opt('full',4,'Revise',a.by==='lines'?'Whole pages only':'Known well · joins the cycle','',a.by==='lines')}${hint}
  <button class="btn pri block" data-act="addGo" ${U.length?'':'disabled'}>${U.length?'Add '+what:'Add'}</button></div></div>`}
function addLink(to){return `<button class="addl" data-act="addOpen" data-v="${to}">+ Add pages</button>`}
function revRange(st){const P=plan(),rj=st.revJuz,on=!!(rj&&rj.length>=0&&Array.isArray(rj));const mem=memorizedSet();
  let h=`<div class="field full"><div class="fl"><b>Pages included</b><span>${P.old.length} pages in revision</span></div><div class="seg3 sm"><button class="${on?'':'on'}" data-act="revJuzMode" data-v="all">All</button><button class="${on?'on':''}" data-act="revJuzMode" data-v="pick">Choose juz</button></div></div>`;
  if(on)h+=`<div class="jz">${JUZ.map((_,i)=>{const j=i+1,has=[...mem].some(p=>juzOf(p)===j);return `<button class="${rj.includes(j)?'on':''} ${has?'':'no'}" data-act="revJuzTog" data-v="${j}" aria-pressed="${rj.includes(j)}">${j}</button>`}).join('')}</div><p class="small muted" style="margin:6px 0 0">Pages you memorize in the app always join.</p>`;
  const sp=P.portion[0]||'';
  h+=`<div class="field"><div class="fl"><b>Next part starts at page</b><span>${sp?esc(surahOf(sp))+' · Juz '+juzOf(sp):''}</span></div><label class="cnt"><input type="number" id="rev-start" min="1" max="${TOTAL}" value="${sp}" inputmode="numeric"></label></div>`;
  return h}
function stepIns(k){const lad=pageLadder(),tg=Math.max(1,S.settings.connTarget|0);
  if(k==='new')return `Learn it, then recite it ${dayOneReps()||20} times from memory.`;
  if(k==='recent')return lad.length===2?`Yesterday’s portion ${lad[0]}×, the day before’s ${lad[1]}×.`:`Recite each recent portion: ${lad.map(c=>c+'×').join(', then ')}.`;
  if(k==='short')return `Recite each once today, from memory. Each stays for ${tg} days.`;
  if(k==='long'){const N=plan().old.length,c=revCyc(N);return N?(c>1?`Recite today’s pages from memory. All ${N} pages every ${c} days.`:`Recite all ${N} page${N>1?'s':''} from memory every day.`):'Pages you finish sealing come here, a few each day.'}
  if(k==='weak'){const w=weakLadder(),d=['today','tomorrow'];return `Extra practice: ${w.map((c,i)=>c+'× '+(d[i]||'the day after')).join(', ')}. Then it leaves the list.`}
  return ''}
function heroRing(n,f,sm){const r=33,C=2*Math.PI*r;return `<span class="rg"><svg class="r" viewBox="0 0 72 72" aria-hidden="true"><circle cx="36" cy="36" r="${r}" fill="none" stroke="var(--track)" stroke-width="4"/>${f>0?`<circle cx="36" cy="36" r="${r}" fill="none" stroke="var(--ring)" stroke-width="4" stroke-linecap="round" stroke-dasharray="${(C*Math.min(1,f)).toFixed(1)} ${C.toFixed(1)}"/>`:''}</svg><b>${n}</b></span>`}
function miniRing(sz,sw,x,fs){const r=(sz-sw)/2-1,C=2*Math.PI*r,f=x.st==='done'?1:x.st==='empty'?0:Math.min(1,x.f||0);const cls=x.st==='done'?'dn':x.st==='empty'?'em':'';
  const inner=x.st==='done'?`<svg width="${Math.round(fs*.8)}" height="${Math.round(fs*.8)}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`:x.n;
  return `<span class="rgx ${cls}" style="width:${sz}px;height:${sz}px"><svg class="r" viewBox="0 0 ${sz} ${sz}" aria-hidden="true"><circle cx="${sz/2}" cy="${sz/2}" r="${r}" fill="${x.st==='done'?'var(--surface)':'none'}" stroke="var(--track)" stroke-width="${sw}" ${x.st==='empty'?'stroke-dasharray="2 4"':''}/>${f>0?`<circle cx="${sz/2}" cy="${sz/2}" r="${r}" fill="none" stroke="var(--ring)" stroke-width="${sw}" stroke-linecap="round" stroke-dasharray="${(C*f).toFixed(1)} ${C.toFixed(1)}"/>`:''}</svg><b style="font-size:${fs}px">${inner}</b></span>`}
function splPill(count,target,done,minus,plus){return `<span class="spl ${done?'on':''}"><button ${minus} ${count?'':'disabled'} aria-label="One less">−</button><b class="num">${count}<small>/${target}</small></b>${done?'<span class="ok" aria-label="Done">✓</span>':`<button class="pl" ${plus} aria-label="One more">+</button>`}</span>`}
function stepStatus(x,s){const tp=s.tp,P=s.P;
  if(x.st==='done')return 'Done';
  if(x.n===1&&s.paused)return 'Paused';
  if(x.n===1&&x.lock)return 'Waiting';
  if(x.st==='empty')return x.emptyTxt||(!S.lessons.length&&x.n>1?'Not yet':'Nothing today');
  if(x.n===1)return 'p. '+range(tp.pages)+(tp.lines?' · '+linesTxt(tp.lines):'');
  if(x.n===2)return 'p. '+range([...new Set([].concat(...s.rp.map(q=>q.l.pages)))])+' · '+[...new Set(s.rp.filter(q=>!q.doneToday).map(q=>q.target))].sort((a,b)=>b-a).map(c=>c+'×').join(', ');
  if(x.n===3)return (s.cTotal-s.cDone)+' due';
  return (P.portion.length-s.rChk)+' page'+(P.portion.length-s.rChk===1?'':'s')}
function dayBoxes(done,tg,tick){if(tg>14)return `<span class="dy">${done+1>=tg?'Last day':'Day '+(done+1)+' of '+tg}</span>`;let b='';for(let i=1;i<=tg;i++)b+=`<i class="${i<=done||(i===done+1&&tick)?'f':i===done+1?'c':''}"></i>`;return `<span class="dbx" role="img" aria-label="Day ${done+1} of ${tg}">${b}</span>`}
function cycleBar(P,doneToday,f){const n=P.nParts;if(!(n>1)||n>40)return '';const cur=doneToday?Math.max(1,P.partNo-1):P.partNo;let b='';for(let k=1;k<=n;k++)b+=`<i class="${k<cur||(doneToday&&k===cur)?'f':k===cur?'c':''}">${k===cur&&!doneToday?`<b style="width:${Math.round((f||0)*100)}%"></b>`:''}</i>`;return `<div class="cyb" role="img" aria-label="Day ${cur} of ${n} in this round">${b}</div>`}
function gMode(){const m=S.settings.mode;return m==='guided'||m==='simple'?m:(S.lessons.length||S.setupSeen?'simple':'guided')}
function GD(){return gMode()==='guided'}
function whyTxt(k){const lad=pageLadder(),tg=Math.max(1,S.settings.connTarget|0);
  if(k==='new')return 'Saying it many times on day one plants it firmly.';
  if(k==='recent')return 'Coming back over the next '+(lad.length===2?'two':lad.length)+' days makes new lines stick.';
  if(k==='short')return 'A new portion fades fast. Once a day for '+tg+' days keeps it, then it joins Revise.';
  if(k==='long')return 'Going round everything you know keeps old pages from fading.';
  if(k==='weak')return 'Extra practice for pages where you slipped. It never blocks your 4 steps.';
  return ''}
function beads(v,c){if(c>40)return `<div class="bar gbar"><i style="width:${Math.round(100*Math.min(1,v/c))}%"></i></div>`;let b='';for(let i=0;i<c;i++)b+=`<i class="${i<v?'f':''}"></i>`;return `<div class="bds ${c>10?'two':''}" role="img" aria-label="${v} of ${c}">${b}</div>`}
function stepCnt(x,s){if(x.st==='empty')return null;
  if(x.n===1){const tp=s.tp;if(!tp.pages||!tp.pages.length)return null;const z=tp.pages.map(p=>stepState(p,S.settings)).flat(),T=z.reduce((a,q)=>a+q.count,0);return [x.st==='done'?T:z.reduce((a,q)=>a+Math.min(q.val,q.count),0),T]}
  if(x.n===2)return s.yT?[s.yCount,s.yT]:null;
  if(x.n===3)return s.cTotal?[s.cDone,s.cTotal]:null;
  return s.P.portion.length?[s.rChk,s.P.portion.length]:null}
function rpLab(q){const ln=q.tr&&q.tr.kind==='part'?joinLines(q.l):null;return 'p. '+range(q.l.pages)+(ln?' ('+ln[0]+'–'+ln[1]+')':'')}
function stepDetail(x,s){const P=s.P;if(x.st==='empty')return stepStatus(x,s);
  if(x.n===1){const tp=s.tp;return 'p. '+range(tp.pages)+(tp.lines?' · '+linesTxt(tp.lines):'')}
  if(x.n===2)return s.rp.slice().sort((a,b)=>b.target-a.target).map(q=>rpLab(q)+' '+q.target+'×').join(' · ');
  if(x.n===3)return s.cTotal+' portion'+(s.cTotal>1?'s':'')+' · once each';
  return x.d}
function gSent(x,s){const P=s.P,B=t=>`<b>${t}</b>`;if(x.st==='empty')return esc(stepStatus(x,s));
  if(x.st==='done'&&x.n!==1)return 'Done for today.';
  if(x.n===1){const tp=s.tp;if(x.st==='done')return 'Done. Strengthen starts tomorrow.';return `Learn ${B('p. '+range(tp.pages)+(tp.lines?', '+linesTxt(tp.lines):''))}, then recite it ${dayOneReps()||20} times from memory.`}
  if(x.n===2){const R=s.rp.slice().sort((a,b)=>b.target-a.target);return `Recite ${R.length>1?'your last '+R.length+' portions':'yesterday’s portion'}: `+R.map(q=>B(rpLab(q))+' '+q.target+'×').join(' and ')+'.'}
  if(x.n===3)return `Recite ${B(s.cTotal+' recent portion'+(s.cTotal>1?'s':''))} once each.`;
  return `Recite ${B(P.portion.length+' older page'+(P.portion.length>1?'s':''))} once each (p. ${range(P.portion)}).`}
function gCounter(v,c,plus,minus,full,unit){const dn=v>=c;return `<div class="gc"><div class="gc-n"><b class="num">${v}</b><span>of ${c} ${unit||'times'}</span></div>${beads(v,c)}<div class="gc-b"><button class="pm mn" ${minus} ${v>0?'':'disabled'} aria-label="One less">−</button><button class="go gplus ${dn?'dn':''}" ${dn?full:plus}>${dn?full?'Done ✓':'✓ Done':'+1 <span>I recited it</span>'}</button></div></div>`}
function portionPlan(t,done){const lad=pageLadder(),tg=Math.max(1,S.settings.connTarget|0),d0=fromKey(t);const at=n=>{const d=new Date(d0);d.setDate(d.getDate()+n);return d};
  const sd=d=>fmt(d,{weekday:'short'})+' '+d.getDate(),md=d=>fmt(d,{month:'short',day:'numeric'});
  const L=lad.length,sT=L===1?sd(at(1)):L===2?sd(at(1))+' & '+sd(at(2)):sd(at(1))+' – '+sd(at(L)),seal=md(at(L+1))+' – '+md(at(L+tg)),rev=md(at(L+tg+1));
  if(done)return `<p class="pp1">Next: Strengthen ${sT} · Seal ${seal} · Revise from ${rev}.</p>`;
  const r=(n,b,sub,when,on)=>`<div class="${on?'on':''}"><span class="hf-k">${n}</span><span><b>${b}</b> · ${sub}</span><em>${when}</em></div>`;
  return `<div class="ppl"><div class="label">What happens to this portion</div>${jBar({now:0,keep:1})}${r(1,'Memorize',(dayOneReps()||20)+'×','Today',1)}${r(2,'Strengthen',lad.map(c=>c+'×').join(', then '),sT)}${r(3,'Seal','once a day, '+tg+' days',seal)}${r(4,'Revise','in the rotation','From '+rev)}</div>`}
function revCard(P,doneToday,f){const N=P.old.length,n=P.nParts;if(!GD())return cycleBar(P,doneToday,f);
  if(!(n>1))return `<div class="cyc"><p>You recite all <b>${N} memorized page${N>1?'s':''}</b> every day.</p></div>`;
  const cur=doneToday?Math.max(1,P.partNo-1):P.partNo,d=fromKey(TODAY());d.setDate(d.getDate()+n);const p0=(doneToday?(S.revLog[TODAY()]||[])[0]:P.portion[0]);
  return `<div class="cyc"><p>All <b>${N} memorized pages</b> come round every <b>${n} days</b>. Today is day ${cur}.</p>${cycleBar(P,doneToday,f)}${p0?`<p class="sub">Next time p. ${p0} comes back: <b>${fmt(d,{weekday:'short',month:'short',day:'numeric'})}</b></p>`:''}</div>`}
function infoBlock(o){const v=ui.vh||'card',ar=SURAH_AR[o.sn-1]||'',ln=o.ln?linesTxt(o.ln):'',pg=(o.pages.length>1?'Page':'Page')+(o.pages.length>1?'s ':' ')+range(o.pages),jz='Juz '+o.juz;
  if(v==='one')return `<div class="ib1"><b>${esc(o.s)}</b><span>${pg.replace('Page ','p. ').replace('Pages ','p. ')}${ln?' · '+ln:''} · ${jz}</span>${o.mv}${o.x||''}</div>`;
  if(v==='chips')return `<div class="mz-h2"><h2>${esc(o.s)}</h2>${ar?`<span class="ar" lang="ar" dir="rtl">${ar}</span>`:''}</div><div class="ibc"><span>${pg}</span>${ln?`<span>${cap(ln)}</span>`:''}<span>${jz}</span>${o.mv}${o.x||''}</div>`;
  if(v==='card')return `<div class="ibk">${pgGlyph(o.ln||[1,PL(o.pages[0])],PL(o.pages[0]))}<div class="ibk-t"><b>${esc(o.s)}${ar?` <span class="ar" lang="ar" dir="rtl">${ar}</span>`:''}</b><span>${pg} · ${jz}</span>${ln?`<span class="gd">${cap(ln)}</span>`:''}</div><span class="ibk-e">${o.mv}${o.x||''}</span></div>`;
  if(v==='arabic')return `<div class="iba">${ar?`<span class="ar" lang="ar" dir="rtl">${ar}</span>`:''}<b>${esc(o.s)}</b><span>${pg}${ln?' · '+ln:''} · ${jz}${o.mv}${o.x||''}</span></div>`;
  return `<div class="mz-h2"><h2>${esc(o.s)}</h2>${ar?`<span class="ar" lang="ar" dir="rtl">${ar}</span>`:''}</div><div class="pl1"><span><b>${pg}</b>${ln?' · '+ln:''} · ${jz}</span>${o.mv}${o.x||''}</div>`}
function todaySimple(L,s,cur,cls){const v=ui.vt||'acc';
  const cnt=x=>{const c=stepCnt(x,s);return c&&x.st!=='done'?c[0]+'/'+c[1]:''};
  const st=x=>x.st==='done'?'Done':cnt(x)||esc(stepStatus(x,s));
    if(v==='acc')return accList(L,s,cls,st);
  if(v==='accn')return (cur?`<section class="nx1">${miniRing(76,6,cur,28)}<div class="nx1-t"><span class="lab2">Next step</span><b>${cur.t}</b><span>${st(cur)}</span></div><button class="go" data-act="tab" data-v="${cur.tab}">${cur.f>0?'Continue':'Start'}</button></section>`:'')+accList(L.filter(x=>x!==cur),s,cls,st);
  if(v==='tiles')return `<div class="tl4">${L.map(x=>`<button class="tl ${cls(x)}" data-act="tab" data-v="${x.tab}">${miniRing(60,5,x,22)}<b>${x.t}</b><span>${st(x)}</span></button>`).join('')}</div>`;
  if(v==='next'){const rest=L.filter(x=>x!==cur);return (cur?`<section class="nx1">${miniRing(76,6,cur,28)}<div class="nx1-t"><span class="lab2">Next step</span><b>${cur.t}</b><span>${st(cur)}</span></div><button class="go" data-act="tab" data-v="${cur.tab}">${cur.f>0?'Continue':'Start'}</button></section>`:'')+`<div class="sl sl1">${rest.map(x=>`<button class="sr ${cls(x)}" data-act="tab" data-v="${x.tab}">${miniRing(34,3.5,x,15)}<b class="nm">${x.t}</b><span class="ct">${st(x)}</span><span class="chev">›</span></button>`).join('')}</div>`}
  if(v==='ring'){const on=L.filter(x=>x.st!=='empty'),nd=on.filter(x=>x.st==='done').length;return `<div class="dring">${miniRing(150,9,{n:`${nd}<small>/${on.length}</small>`,st:nd===on.length&&on.length?'done':'todo',f:on.length?nd/on.length:0},44)}<span>steps done today</span></div><div class="ch4">${L.map(x=>`<button class="c4 ${cls(x)}" data-act="tab" data-v="${x.tab}">${miniRing(30,3,x,13)}<b>${x.t}</b><em>${st(x)}</em></button>`).join('')}</div>`}
  return `<div class="sl sl1">${L.map(x=>`<button class="sr ${cls(x)}" data-act="tab" data-v="${x.tab}">${miniRing(40,4,x,17)}<b class="nm">${x.t}</b><span class="ct">${st(x)}</span><span class="chev" aria-hidden="true">›</span></button>`).join('')}</div>`}
function navHtml(){const T0=[['today','Today','<svg viewBox="0 0 24 24"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/></svg>']];
  if((ui.vn||'steps')==='steps'&&!needsSetup()){const L=todaySteps(status()),cur=ui.tab;
    return `<div class="in nv5" style="grid-template-columns:repeat(5,1fr)"><button class="${cur==='today'||cur==='weak'?'on':''}" data-act="tab" data-v="today"><span class="ico">${T0[0][2]}</span>Today</button>${L.map(x=>`<button class="sc ${cur===x.tab?'on':''}" style="--sc:var(--s-${x.tab})" data-act="tab" data-v="${x.tab}"><span class="ico">${miniRing(26,2.6,x,12)}</span>${x.t}</button>`).join('')}</div>`}
  const cur=['progress','settings'].includes(ui.tab)?ui.tab:'today',T=T0.concat([['progress','Progress',IC.progress],['settings','Settings',IC.gear]]);
  return `<div class="in" style="grid-template-columns:repeat(3,1fr)">${T.map(([k,l,ic])=>`<button class="${cur===k?'on':''}" data-act="tab" data-v="${k}" aria-current="${cur===k?'page':'false'}"><span class="ico">${ic}</span>${l}</button>`).join('')}</div>`}
function dueRows(x,s){const P=s.P,tp=s.tp,R=[];
  const add=(gl,pl,t,sub,r,dn)=>R.push(`<div class="dr ${dn?'dn':''}">${pgGlyph(gl,pl)}<span class="dr-t"><b>${t}</b><em>${dn?'<span class="dnw">Done</span> · ':''}${sub}</em></span>${dn?'<i class="tk on">✓</i>':r?`<i class="cn">${r}</i>`:''}</div>`);
  if(x.st==='empty')return `<p class="ac-e">${esc(stepStatus(x,s))}</p>`;
  if(x.n===1){const c=stepCnt(x,s);tp.pages.forEach(p=>add(tp.lines||[1,PL(p)],PL(p),PT([p],tp.lines),SN(ownerSurah(p,tp.keys&&tp.keys[0])),c?c[0]+'/'+c[1]:'',x.st==='done'))}
  else if(x.n===2)s.rp.slice().sort((a,b)=>b.target-a.target).forEach(q=>{const l=q.l,p=l.pages[0],ln=q.tr.kind==='part'?joinLines(l):null;add(ln||[1,PL(p)],PL(p),PT(l.pages,ln),SN(ownerSurah(p,l.keys&&l.keys[0])),q.count+'/'+q.target,q.doneToday)});
  else if(x.n===3)P.conn.slice().sort((a,b)=>Math.min(...a.pages)-Math.min(...b.pages)||((a.lines||[0])[0]-(b.lines||[0])[0])).forEach(l=>{const p=Math.min(...l.pages),on=!!s.lg.conn[l.n],d=Math.min(P.tgt,ccBefore(l.n,s.lg)+1);add(l.lines||[1,PL(p)],PL(p),PT(l.pages,l.lines),SN(ownerSurah(p,l.keys&&l.keys[0])),'',on)});
  else P.portion.forEach(p=>{const ol=P.oln.get(p)||null;add(ol||[1,PL(p)],PL(p),PT([p],ol),SN(surahOf(p)),'',!!(S.revTicks[p]||s.rDone))});
  const max=6;return R.length>max?R.slice(0,max-1).join('')+`<p class="ac-m">+ ${R.length-max+1} more</p>`:R.join('')}
function accList(list,s,cls,st){const O=ui.tOpen||{};return `<div class="acc">${list.map(x=>{const o=!!O[x.tab];return `<div class="ac sc ${cls(x)} ${o?'open':''}" style="--sc:var(--s-${x.tab});--sb:var(--b-${x.tab})"><button class="ac-h" data-act="tOpen" data-v="${x.tab}" aria-expanded="${o}">${miniRing(40,4,x,17)}<b class="nm">${x.t}</b><span class="ct">${st(x)}</span><span class="chev" aria-hidden="true">›</span></button>${o?`<div class="ac-b">${dueRows(x,s)}${x.st==='empty'?'':`<button class="ac-go" data-act="tab" data-v="${x.tab}">${x.st==='done'?'Open':'Go to'} ${x.t} ›</button>`}</div>`:''}</div>`}).join('')}</div>`}
function ckFix(root){if(!root||!document.createTreeWalker)return;const w=document.createTreeWalker(root,4),L=[];while(w.nextNode()){const n=w.currentNode;if(n.nodeValue.indexOf('✓')>=0&&!(n.parentNode&&/^(SCRIPT|STYLE|TEXTAREA|OPTION)$/.test(n.parentNode.nodeName)))L.push(n)}
  L.forEach(n=>{const f=document.createDocumentFragment();n.nodeValue.split('✓').forEach((t,i)=>{if(i){const sv=document.createElementNS('http://www.w3.org/2000/svg','svg');sv.setAttribute('viewBox','0 0 24 24');sv.setAttribute('class','ck');sv.setAttribute('aria-hidden','true');sv.innerHTML='<path d="M4.5 12.5l5 5L19.5 7"/>';f.appendChild(sv)}if(t)f.appendChild(document.createTextNode(t))});n.parentNode.replaceChild(f,n)})}
function PT(pages,ln){return (pages.length>1?'Pages ':'Page ')+range(pages)+(ln?` <span class="lnc">${ln[0]===ln[1]?'Line '+ln[0]:'Lines '+ln[0]+'–'+ln[1]}</span>`:'')}
function SN(n){return esc(n)}
function dayTxt(d,tg){return d>=tg?'Last day':'Day '+d+' of '+tg}
function jSegs(){return{L:pageLadder().length,tg:Math.max(1,S.settings.connTarget|0)}}
function jDays(a,b){return a===b?'day '+a:'days '+a+'–'+b}
function jBar(o={}){const {L,tg}=jSegs(),k=['M'].concat(Array(L).fill('S'),Array(tg).fill('L')),N=k.length;
  const c=k.map((c,i)=>{let cl=c;if(o.now!=null&&!o.keep&&i>o.now)cl+=' off';if(i===o.now)cl+=' now';if(o.hl&&c!==o.hl)cl+=' dim';return `<i class="${cl}"></i>`}).join('')
   +`<i class="R loop${o.now!=null&&!o.keep&&o.now<N?' off':''}${o.now===N?' now':''}${o.hl&&o.hl!=='R'?' dim':''}">↻</i>`;
  const lb=[['M',1,'1'],['S',L,L===1?'2':'2–'+(1+L)],['L',tg,tg===1?String(2+L):(2+L)+' – '+(1+L+tg)],['R',1.8,'then']];
  return `<div class="jb" role="img" aria-label="Memorize 1 day, Strengthen ${L} days, Seal ${tg} days, then Revise"><div class="lc ${N>20?'tight':''}">${c}</div><div class="lcl">${lb.map(([id,f,t])=>`<span style="flex:${f}"${o.hl===id?' class="on"':''}>${t}</span>`).join('')}</div></div>`}
function jLeg(){const {L,tg}=jSegs(),r=dayOneReps(),lad=pageLadder();
  const row=(id,n,t)=>`<b class="${id}"></b>${n}<span>${t}</span>`;
  return `<div class="jlg">${row('M','Memorize','day 1'+(r?' · '+r+'×':''))}${row('S','Strengthen',jDays(2,1+L)+' · '+lad.map(c=>c+'×').join(', then '))}${row('L','Seal',jDays(2+L,1+L+tg)+' · once a day')}${row('R','Revise','then for good · ~'+revPpd()+' pages a day')}</div>`}
function jAdd(k,n){const d=fromKey(k);d.setDate(d.getDate()+n);return dk(d)}
function jFd(k,w){return fmt(fromKey(k),w?{weekday:'short',month:'short',day:'numeric'}:{month:'short',day:'numeric'})}
function pjInfo(v){const [ps,n]=String(v).split('|');const p=+ps,t=TODAY(),lg=log(t),P=plan(t),{L,tg}=jSegs();
  let l=null,st,pos,ln=null,pages=[p];
  if(n==='T'){const tp=lessonFor(t);st='M';pos=0;l=tp.lesson||null;pages=tp.pages&&tp.pages.length?tp.pages:[p];ln=pages.length===1&&tp.lines?tp.lines:null}
  else{l=n?(S.lessons.find(x=>x.n+''===n)||P.conn.find(x=>x.n+''===n)||null):null;
    if(!l&&!n){const c=S.lessons.filter(x=>x.pages.includes(p)&&!x.manual);l=c.length?c[c.length-1]:null}
    const r=l&&P.recent.find(x=>x.l===l||x.l.n===l.n),cn=l&&P.conn.find(x=>x.n===l.n);
    if(l&&l.date===t&&!l.manual){st='M';pos=0}
    else if(r){st='S';pos=1+r.k}
    else if(cn){st='L';pos=L+Math.min(tg,ccBefore(cn.n,lg)+1)}
    else{st='R';pos=L+tg+1}
    if(l&&n){pages=l.pages;ln=l.lines||null}}
  return{p,l,st,pos,ln,pages,P,L,tg,t,lg}}
function pjNext(I){const R=I.P.R,i=R.parts.findIndex(c=>c.includes(I.p));if(i<0)return '';
  const d=i>=R.done?i-R.done+(I.P.rDone?1:0):(R.parts.length-R.done)+(I.P.rDone?1:0)+i;
  return d===0?(S.revTicks[I.p]?'Done for today.':'Due today.'):d===1?'Next: tomorrow.':'Next: about '+jFd(jAdd(I.t,d),1)+'.'}
function pjSheet(){if(!ui.pj)return '';const I=pjInfo(ui.pj),{p,l,st,pos,ln,pages,P,L,tg,t}=I;
  const pl=(n,w)=>n+' '+w+(n===1?'':'s');
  const ttl=(pages.length>1?'Pages ':'Page ')+range(pages)+(ln?' · '+(ln[0]===ln[1]?'line '+ln[0]:'lines '+ln[0]+'–'+ln[1]):'');
  const sur=esc(ownerSurah(p,l&&l.keys&&l.keys[0]));
  const when=st==='M'?'memorizing today':l&&!l.virtual&&l.date?'memorized '+jFd(l.date,1):'memorized before you started';
  const d=pos-L,cyc=P.cyc;
  const head=st==='M'?['Memorize · today','Strengthen starts tomorrow.']
   :st==='S'?['Strengthen · day '+pos+' of '+L,pos>=L?'Last day. Seal starts tomorrow.':pl(L-pos,'more day')+' of Strengthen, then Seal.']
   :st==='L'?['Seal · day '+d+' of '+tg,tg-d>0?pl(tg-d,'more day')+', then it joins Revise.':'Last day. It joins Revise tomorrow.']
   :['Revise',('In your revision cycle. '+pjNext(I)).trim()];
  const SK={M:'memorize',S:'recent',L:'connection',R:'revision'};
  const starts={M:0,S:1,L:L+1,R:L+tg+1},ord='MSLR',ci=ord.indexOf(st);
  const fut=k=>{const n=starts[k]-pos;return n<=1?'tomorrow':'about '+jFd(jAdd(t,n),1)};
  const past=k=>{if(!l||l.virtual)return '✓';if(k==='M')return jFd(l.date)+' ✓';if(k==='S'&&l.sd){const a=nextDay(l.date),b=l.sd;return (L>1&&a!==b?jFd(a)+'–'+(a.slice(0,7)===b.slice(0,7)?+b.slice(8):jFd(b)):jFd(b))+' ✓'}return '✓'};
  const cur={M:'today',S:'now',L:'now',R:cyc<=1?'every day':'every '+cyc+' days'}[st];
  const nm={M:'Memorize',S:'Strengthen',L:'Seal',R:'Revise'};
  const rows=[...ord].map((k,i)=>`<li class="${i<ci?'pst':i===ci?'cur':'fut'}"><b class="${k}"></b>${nm[k]}<span>${i<ci?past(k):i===ci?cur:fut(k)}</span></li>`).join('');
  const wk=pages.some(q=>S.wk[q]);
  return `<div id="help" class="pjs" data-act="pjClose"><div class="sheet" role="dialog" aria-modal="true" aria-label="${esc(ttl)}" data-stop="1"><div class="sh-h"><h2>${ttl}</h2><button class="mini" data-act="pjClose" aria-label="Close">✕</button></div>
  <p class="pj-sub">${sur} · ${when}</p><div class="pj-band" style="--band:var(--b-${SK[st]})"><b>${head[0]}</b><span>${head[1]}</span></div>${jBar({now:pos})}<ul class="pj-tl">${rows}</ul>${wk?`<p class="pj-wk">⚑ On your weak pages list for extra practice.</p>`:''}
  <div class="pj-btns"><button ${mvAttrs(p,ln)}>Open in mushaf</button><button class="${wk?'on':''}" data-act="mis" data-ps="${pages.join(',')}" aria-pressed="${wk}">${FLAGSVG}<span>${wk?'Remove weak':'Weak page'}</span></button></div></div></div>`}
function jStep(cur){const N=['Memorize','Strengthen','Seal','Revise'],K=['memorize','recent','connection','revision'];
  const node=i=>{const c=`var(--s-${K[i]})`;
    if(cur<0)return `<span class="jn" style="background:${c};color:#fff">${i===3?'↻':i+1}</span>`;
    if(i<cur)return `<span class="jn dn">✓</span>`;
    if(i===cur)return `<span class="jn cur" style="background:${c};color:#fff">${i===3?'↻':i+1}</span>`;
    return `<span class="jn fut" style="border-color:${c};color:${c}">${i===3?'↻':i+1}</span>`};
  const link=i=>`<i class="jk ${cur>=0&&i<cur?'dn':cur<0?'jka':''}"></i>`;
  let h='';N.forEach((n,i)=>{h+=node(i);if(i<3)h+=link(i)});
  return `<div class="jst" role="img" aria-label="${cur<0?'Four steps: Memorize, Strengthen, Seal, Revise':'Step '+(cur+1)+' of 4: '+N[cur]}"><div class="jsr">${h}</div><div class="jsl">${N.map((n,i)=>`<span class="${i===cur?'on':''}" style="--c:var(--s-${K[i]})">${n}</span>`).join('')}</div></div>`}
function render(){if(ui.sim)return;try{document.documentElement.dataset.eff=appDark()?'dark':'light'}catch(e){}
  const isStep=['memorize','recent','connection','revision'].includes(ui.tab);
  const v={weak:vWeakP,today:vToday,memorize:vMemorize,recent:vRecent,connection:vConnection,revision:vRevision,progress:vProgress,settings:vSettings}[ui.tab]||vToday;
  let nx='';if(isStep){if(ui.vn==='arrows'){const L=todaySteps(status()),i=L.findIndex(x=>x.tab===ui.tab),a=L[i-1],b=L[i+1];nx=`<div class="arw">${a?`<button class="btn" data-act="tab" data-v="${a.tab}">‹ ${a.t}</button>`:'<span></span>'}${b?`<button class="btn" data-act="tab" data-v="${b.tab}">${b.t} ›</button>`:`<button class="btn" data-act="tab" data-v="today">Today ›</button>`}</div>`}else nx=nextStep(ui.tab)}
  document.getElementById('app').innerHTML=(DEMO?`<div class="demo-bar"><span><b>Demo</b> · ${esc(amtLabel(ui.demo))} a day · nothing is saved</span><button data-act="demoExit">Exit demo</button></div>`:'')+(ui.tab==='today'?(needsSetup()?'':header()):isStep||ui.tab==='weak'?stepBar(ui.tab):'')+`<main class="stack">${v()}</main>`+(isStep?`<div class="nxbar">${nx}</div>`:'')+helpSheet()+pjSheet()+addSheet();
  {const nv=document.getElementById('nav');nv.hidden=ui.tab==='today'&&needsSetup();nv.innerHTML=navHtml();ckFix(nv)}{const ap=document.getElementById('app');ap.classList.remove('dnU','dnU2','dnU3','dnU4','dnM','dnB','dnC','dnD','dnE','dnG1','dnG2','dnG3','dnG4','dnG5','dnG6');{const dv=ui.dnv||'U';if(dv!=='A')ap.classList.add('dn'+dv)}document.body.dataset.tab=ui.tab;ap.classList.remove('dk1','dk2','dk3','dk4','dk5','dk6','dk7','dk8','dk9','dk10','dk11','dk12','dk13','dk14','dk15','dk16','dk17','dk18','dk19');ap.classList.add('dk'+(ui.dkv||'19'));ckFix(ap)}
  pushWidget();
}

/* ---------- Actions ---------- */
let wake=null;
function keepAwake(){if(wake||!navigator.wakeLock)return;navigator.wakeLock.request('screen').then(w=>{wake=w;w.addEventListener('release',()=>{wake=null})}).catch(()=>{})}
function buzz(){try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}}
function act(a,d){
  const t=TODAY(),st=S.settings,p=d.p?+d.p:null;let changed=true;
  switch(a){
    case 'lockTog':S.settings.lockLate=!S.settings.lockLate;refreshDone();save();render();return;
case 'themeTog':S.settings.theme=appDark()?'light':'dark';applyTheme();save();render();return;
case 'sset':ui.sset=d.v||null;ui.confirmReset=false;ui.msg='';render();window.scrollTo(0,0);return;
    case 'tab':hideToast();ui.help=null;ui.sset=null;ui.tab=d.v;ui.menu=null;ui.aheadMem=ui.aheadConn=ui.ahead=false;ui.confirmReset=ui.confirmUndo=false;ui.msg='';ui.pendingImport=null;changed=false;render();window.scrollTo(0,0);return;
    case 'openStep':ui.openStep[p]=+d.i;render();return;
    case 'dayPpd':{const wd=workTarget().date,lg=log(wd),v=normAmt(d.v),b=workTarget(),p0=b.pages[0],k0=p0?pkey(p0):null;if(v===st.ppd)delete lg.ppd;else lg.ppd=v;const a2=workTarget();if(p0&&a2.pages[0]===p0){const k1=pkey(p0);if(k1!==k0&&S.pp[k0]&&!S.pp[k1]){S.pp[k1]=S.pp[k0];delete S.pp[k0]}}ui.openStep={};break}
    case 'exportBk':exportBackup();return;
    case 'importPick':{const f=document.getElementById('importFile');if(f){f.value='';f.click()}return}
    case 'importNo':ui.pendingImport=null;render();return;
    case 'rescueUse':{const r=rescueInfo();if(!r)return;ui.pendingImport={state:r.state,when:'before the failed update',pages:r.pages,rescue:1};ui.msg='';render();return}
    case 'importYes':{if(!ui.pendingImport)return;S=normalize(ui.pendingImport.state);if(ui.pendingImport.rescue){try{localStorage.removeItem(LS+'-rescue')}catch(e){}ui.rescue=null}ui.pendingImport=null;ui.msg='Backup restored.';ui.openStep={};break}
    case 'inc':{const x=pst(p),z=st.steps.find(q=>q.id===d.id);if(!z)return;setCount(x,d.id,Math.min(z.count,getCount(x,d.id)+1));buzz();if(z.count>10)keepAwake();break}
    case 'dec':{const x=pst(p);setCount(x,d.id,getCount(x,d.id)-1);break}
    case 'tog':{const x=pst(p);setCount(x,d.id,getCount(x,d.id)?0:1);break}
    case 'recBad':{const x=pst(p);setCount(x,'rec',0);break}
    case 'stepMove':{const k=st.steps.findIndex(q=>q.id===d.id),m=k+(+d.dir);if(k<0||m<0||m>=st.steps.length)return;const t2=st.steps[k];st.steps[k]=st.steps[m];st.steps[m]=t2;break}
    case 'stepDel':st.steps=st.steps.filter(q=>q.id!==d.id);break;
    case 'stepAddStd':{const sd=STEP_STD.find(q=>q[0]===d.id);if(!sd||st.steps.some(z=>z.id===d.id))return;const z={id:d.id,on:true,req:true,count:sd[2]},ord=STEP_STD.map(q=>q[0]),oi=ord.indexOf(d.id),at=st.steps.findIndex(q=>ord.indexOf(q.id)>oi);if(at>=0)st.steps.splice(at,0,z);else st.steps.push(z);break}
case 'stepAdd':{const inp=document.getElementById('new-step');const v=(inp&&inp.value||'').trim();if(!v)return;st.steps.push({id:'c'+Date.now().toString(36),custom:true,label:v.slice(0,80),on:true,req:true,count:1});break}
    case 'aheadMemOpen':ui.aheadMem=true;ui.openStep={};render();return;
    case 'aheadMemClose':ui.aheadMem=false;ui.openStep={};render();return;
    case 'complete':{const tp=workTarget();if(tp.done||!tp.pages.length)return;{const sx=status();if(sx.locked||(tp.ahead&&!sx.yDone))return}ui.aheadMem=false;const L={n:Math.max(0,...S.lessons.map(l=>+l.n||0))+1,pages:tp.pages.slice(),date:tp.date,at:Date.now()};if(tp.keys&&tp.keys.length)L.keys=tp.keys.slice();if(tp.lines)L.lines=tp.lines.slice();S.lessons.push(L);S.lessons.sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:(a.n-b.n));break}
    case 'strOpen':if(d.cur==='1'&&d.pj){ui.pj=d.pj;render();return}ui.strOpen=d.k;render();return;
    case 'amtTog':ui.amtOpen=!ui.amtOpen;render();return;
    case 'gridTog':ui.grid=!ui.grid;render();return;
    case 'wkOpen':if(d.cur==='1'&&d.pj){ui.pj=d.pj;render();return}ui.wkOpen=+d.p;render();return;
    case 'tOpen':ui.tOpen=ui.tOpen||{};ui.tOpen[d.v]=!ui.tOpen[d.v];render();return;
    case 'advTog':ui.adv=!ui.adv;render();return;
    case 'mzDone':{const w=workTarget();if(w.done||!w.pages.length)return;{const sx=status();if(sx.locked||(w.ahead&&!sx.yDone))return}w.pages.forEach(p=>stepState(p,st).forEach(q=>setCount(pst(p),q.id,q.count)));act('complete',{});return}
    case 'y':{const x=plan().recent.find(q=>q.key===d.k);if(!x||x.doneToday)return;const lg=log();if(!lg.yc)lg.yc={};lg.yc[x.key]=Math.min(x.target,(lg.yc[x.key]||0)+1);
      if(lg.yc[x.key]>=x.target){const l=x.l;l.psd=l.sd||null;l.st=tSt(l,x.tr)+1;l.sd=t;ui.strOpen=null}buzz();keepAwake();break}
    case 'yUndo':{const x=plan().recent.find(q=>q.key===d.k);if(!x)return;const lg=log();if(!lg.yc)lg.yc={};const l=x.l;
      if(x.doneToday){if(l.ccAdded){S.cc[l.n]=Math.max(0,(S.cc[l.n]||0)-1);delete l.ccAdded}l.st=Math.max(0,tSt(l,x.tr)-1);l.sd=l.psd||null;delete l.psd;lg.yc[x.key]=x.target-1;break}
      lg.yc[x.key]=Math.max(0,(lg.yc[x.key]||0)-1);break}
    case 'ladAdd':{freezeGraduates();const a=st.ladder||(st.ladder=[10,5]);if(a.length<7)a.push(Math.max(1,Math.ceil(a[a.length-1]/2)));break}
    case 'ladDel':{if(st.ladder&&st.ladder.length>1)st.ladder.pop();break}
    case 'wladAdd':{const a=st.weakLad||(st.weakLad=[10,5]);if(a.length<7)a.push(Math.max(1,Math.ceil(a[a.length-1]/2)));break}
    case 'wladDel':{if(st.weakLad&&st.weakLad.length>1)st.weakLad.pop();break}
    case 'connA':{const lg=log(d.d),n=d.n;if(lg.conn[n]){delete lg.conn[n];S.cc[n]=Math.max(0,(S.cc[n]||0)-1)}else{lg.conn[n]=1;S.cc[n]=(S.cc[n]||0)+1}break}
    case 'connAllA':{const lg=log(d.d),P=plan(d.d);const all=P.conn.every(l=>lg.conn[l.n]);P.conn.forEach(l=>{const n=l.n;if(all){if(lg.conn[n]){delete lg.conn[n];S.cc[n]=Math.max(0,(S.cc[n]||0)-1)}}else if(!lg.conn[n]){lg.conn[n]=1;S.cc[n]=(S.cc[n]||0)+1}});break}
    case 'connAheadOpen':ui.aheadConn=true;render();return;
    case 'connAheadClose':ui.aheadConn=false;render();return;
    case 'conn':{const lg=log();const n=d.n;if(lg.conn[n]){delete lg.conn[n];S.cc[n]=Math.max(0,(S.cc[n]||0)-1)}else{const P0=plan(),l0=P0.conn.find(x=>String(x.n)===String(n));if(l0&&Math.min(P0.tgt-1,ccBefore(l0.n,lg))+1>=P0.tgt)setTimeout(()=>toast((l0.pages.length>1?'Pages ':'Page ')+range(l0.pages)+' joins Revise tomorrow ↻'),30);lg.conn[n]=1;S.cc[n]=(S.cc[n]||0)+1}break}
    case 'connAll':{const lg=log(),P=plan();const all=P.conn.every(l=>lg.conn[l.n]);P.conn.forEach(l=>{const n=l.n;if(all){if(lg.conn[n]){delete lg.conn[n];S.cc[n]=Math.max(0,(S.cc[n]||0)-1)}}else if(!lg.conn[n]){lg.conn[n]=1;S.cc[n]=(S.cc[n]||0)+1}});break}
case 'help':ui.help=d.v;render();return;
case 'helpClose':ui.help=null;render();return;
case 'pj':ui.pj=d.v;render();return;
case 'pjClose':ui.pj=null;render();return;
    case 'yFill':{const x=plan().recent.find(q=>q.key===d.k);if(!x)return;if(x.doneToday){for(let i=0;i<x.target&&(plan().recent.find(q=>q.key===d.k)||{}).count>0;i++)act('yUndo',{k:d.k})}else{for(let i=x.count;i<x.target;i++)act('y',{k:d.k})}return}
    case 'recentAll':{const R=plan().recent,all=R.length&&R.every(x=>x.doneToday);R.forEach(x=>{if(all||!x.doneToday)act('yFill',{k:x.key})});return}
    case 'wkFill':{const x=wkItems().find(q=>q.p===+d.p);if(!x)return;if(x.doneToday){for(let i=0;i<x.target&&(wkItems().find(q=>q.p===+d.p)||{}).count>0;i++)act('wkUndo',{p:d.p})}else{for(let i=x.count;i<x.target;i++)act('wkClean',{p:d.p})}return}
    case 'weakAll':{const W=wkItems(),all=W.length&&W.every(x=>x.doneToday);W.forEach(x=>{if(all||!x.doneToday)act('wkFill',{p:String(x.p)})});return}
    case 'newAll':{const w=workTarget();if(!w.pages.length)return;const z=w.pages.map(p=>stepState(p,st)).flat(),all=z.every(q=>q.done);w.pages.forEach(p=>stepState(p,st).forEach(q=>setCount(pst(p),q.id,all?0:q.count)));save();render();return}
    case 'gTog':ui.gOpen=ui.gOpen||{};ui.gOpen[d.v]=!ui.gOpen[d.v];render();return;
    case 'addOpen':ui.add={to:d.v||'recent',by:'pages',k:1,day:1};render();return;
    case 'addClose':ui.add=null;render();return;
    case 'addSet':if(ui.add){ui.add[d.k]=d.v;render()}return;
    case 'addGo':{const ad=ui.add;if(!ad)return;const U=addUnits(ad);if(!U.length)return;const lad=pageLadder(),tgt=Math.max(1,st.connTarget|0);const back=k=>{const x=fromKey(t);x.setDate(x.getDate()-k);return dk(x)};
      const rec={ns:[],prior:st.prior||''};let nx=Math.max(0,...S.lessons.map(l=>+l.n||0))+1;const ps=[...new Set(U.map(u=>u.pages[0]))].sort((x,y)=>x-y);
      if(ad.to==='full')st.prior=[(st.prior||'').trim(),range(ps)].filter(Boolean).join(', ');
      else U.forEach(u=>{const L={n:nx++,pages:u.pages.slice(),manual:1,at:Date.now()};if(u.keys)L.keys=u.keys.slice();if(u.lines)L.lines=u.lines.slice();
        if(ad.to==='lock'){const k=Math.max(0,Math.min(lad.length,+ad.k||0));L.date=back(k);if(k>=2){L.st=k-1;L.sd=back(1)}}
        else{const dd=Math.max(1,Math.min(tgt,+ad.day||1));L.date=back(lad.length+dd);L.st=lad.length;L.sd=back(dd);S.cc[L.n]=dd-1}
        S.lessons.push(L);rec.ns.push(L.n)});
      S.lessons.sort((x,y)=>x.date<y.date?-1:x.date>y.date?1:(x.n-y.n));
      ui.lastAdd=rec;ui.add=null;reviseReset();refreshDone();save();render();
      toast((U.length===1&&U[0].lines?cap(linesTxt(U[0].lines))+' of p. '+U[0].pages[0]:ps.length+' page'+(ps.length>1?'s':''))+' added to '+({lock:'Strengthen',recent:'Seal',full:'Revise'})[ad.to],'addUndo');return}
    case 'addUndo':{const r=ui.lastAdd;if(!r)return;S.lessons=S.lessons.filter(l=>!r.ns.includes(l.n));r.ns.forEach(n=>delete S.cc[n]);st.prior=r.prior;ui.lastAdd=null;reviseReset();hideToast();refreshDone();save();render();return}
    case 'revJuzMode':{if(d.v==='all')delete st.revJuz;else if(!Array.isArray(st.revJuz)){const mem=memorizedSet();st.revJuz=JUZ.map((_,i)=>i+1).filter(j=>[...mem].some(p=>juzOf(p)===j))}reviseReset();refreshDone();save();render();return}
    case 'revJuzTog':{const j=+d.v;if(!Array.isArray(st.revJuz))return;st.revJuz=st.revJuz.includes(j)?st.revJuz.filter(x=>x!==j):st.revJuz.concat(j).sort((x,y)=>x-y);reviseReset();refreshDone();save();render();return}
case 'goSet':ui.tab='settings';ui.sset=d.v||null;ui.menu=null;render();window.scrollTo(0,0);return;
    case 'mv':{const ln=d.ln?d.ln.split('-').map(Number):null;mvOpen(p,ln&&ln.length===2&&!(ln[0]<=1&&ln[1]>=PL(p))?ln:null,d.ctx||null);return}
    case 'mvPlus':case 'mvMinus':{const c=ui.mv&&mvCtxInfo(ui.mv.ctx);if(!c)return;const [aa,dd]=a==='mvPlus'?c.plus:c.minus;if(a==='mvPlus'&&c.done)return;act(aa,dd);mvCnt();return}
    case 'mvClose':mvClose();return;
    case 'mvZoom':{const zs=[1,1.25,1.5,1.75];st.mvZoom=zs[(zs.indexOf(mvZ())+1)%zs.length];save();mvRender();return}
    case 'mvGo':mvGo(+d.dir);return;
    case 'mvRetry':mvRender();return;
    case 'mvFocus':if(ui.mv){ui.mv.focus=!ui.mv.focus;ui.mv.shown=0;mvRender()}return;
    case 'mvTest':if(ui.mv){ui.mv.test=!ui.mv.test;ui.mv.shown=0;mvRender()}return;
    case 'mvReveal':case 'mvTap':if(ui.mv&&ui.mv.test&&ui.mv.shown<(ui.mv.total||0)){ui.mv.shown++;mvRender()}return;
    case 'mvHide':if(ui.mv){ui.mv.shown=0;mvRender()}return;
    case 'obGo':ui.ob=Math.max(1,Math.min(4,+d.v||1));render();window.scrollTo(0,0);return;
    case 'obDir':{const v=d.v==='baqarah'?'baqarah':'nas';if(v!==(st.seqDir||'nas')){st.seqDir=v;st.priorTo=0;st.priorPart=0;ITEMS=null}ui.ob=ui.ob||1;break}
    case 'obAmt':st.ppd=normAmt(d.v);ui.ob=3;break;
    case 'obMode':st.mode=d.v==='simple'?'simple':'guided';break;
    case 'modeSet':st.mode=d.v==='simple'?'simple':'guided';break;
    case 'obDone':if(st.mode!=='simple')st.mode='guided';S.setupSeen=1;if(fwd()&&!(st.priorTo>0))st.priorTo=1;ui.ob=0;S.round=null;window.scrollTo(0,0);break;
    case 'intSet':{const k=d.v;if(k==='custom'){ui.intHint=1}else{ui.intHint=0;freezeGraduates();setInt(INT[k])}break}
    case 'demo':demoRun(d.v);return;
    case 'demoExit':DEMO=false;location.reload();return;
    case 'pauseTog':{if(S.pause&&S.pause.on)S.pause={on:false};else S.pause={on:true,since:t};ui.aheadMem=false;break}
    case 'wkClean':{const w=S.wk[p];if(!w)return;const x=wkItems().find(q=>q.p===p);if(!x||x.doneToday)return;if(w.dn&&w.dn<t){w.k=(w.k|0)+1;w.dn=null}if(w.cd!==t){w.cd=t;w.c=0}w.c++;buzz();if(w.c>=x.target)w.dn=t;break}
    case 'wkUndo':{const w=S.wk[p];if(!w)return;if(w.dn===t){w.dn=null;w.cd=t;w.c=Math.max(0,(wkItems().find(q=>q.p===p)||{target:1}).target-1);break}if(w.cd===t&&w.c>0){w.c--;break}return}
    case 'wkRange':{const n=+document.getElementById('wk-s').value,per=Math.max(1,+document.getElementById('wk-n').value||2),mem=memorizedSet();const ps=surahBlock(n).filter(p=>mem.has(p)&&!S.wk[p]);ps.forEach((q,i)=>{const d=fromKey(t);d.setDate(d.getDate()+Math.floor(i/per));S.wk[q]={since:dk(d),k:0,c:0,cd:null,dn:null};S.weak[q]=1});save();render();toast(ps.length?ps.length+' page'+(ps.length>1?'s':'')+' added · '+per+' a day':'Already on the list');return}
    case 'mis':{const ps=String(d.ps).split(',').map(Number);const on=ps.some(q=>S.wk[q]);ps.forEach(q=>{if(on){delete S.wk[q];delete S.weak[q]}else{S.wk[q]={since:wkSlot(t),k:0,c:0,cd:null,dn:null};S.weak[q]=1}});
      if(!on){if(ui.tab==='connection'){const lg=log();P0().conn.filter(l=>l.pages.some(q=>ps.includes(q))).forEach(l=>{if(!lg.conn[l.n]){lg.conn[l.n]=1;S.cc[l.n]=(S.cc[l.n]||0)+1}})}else if(ui.tab==='revision')ps.forEach(q=>{S.revTicks[q]=1});refreshDone();save();render();toast('Marked weak');return}break}
    case 'revAll':{const P=plan();const all=P.portion.every(q=>S.revTicks[q]);P.portion.forEach(q=>{if(all)delete S.revTicks[q];else S.revTicks[q]=1});break}
    case 'revChk':{if(S.revTicks[p])delete S.revTicks[p];else S.revTicks[p]=1;break}
    case 'revFinish':case 'revAheadFinish':{const P=plan();const extra=a==='revAheadFinish';
      if(extra?!P.rDone:P.rDone)return;if(!P.portion.length)return;
      const date=extra?t:P.owed[0];const label=P.partNo+' of '+P.nParts;
      S.revStack.push({date,doneOn:t,extra,label,round:JSON.stringify(S.round),ticks:P.portion.filter(q=>S.revTicks[q])});
      if(P.R.fresh)S.round={pages:P.R.pages,parts:P.R.parts,done:0};
      S.round.done++;P.portion.forEach(q=>delete S.revTicks[q]);
      if(extra)(S.revExtra[t]=S.revExtra[t]||[]).push({pages:P.portion.slice(),no:P.partNo,of:P.nParts});
      else{S.revLog[date]=P.portion.slice();S.revNum[date]={no:P.partNo,of:P.nParts}}
      S.revLast=P.portion[P.portion.length-1];ui.ahead=false;break}
    case 'revAheadOpen':ui.ahead=true;render();return;
    case 'revAheadClose':ui.ahead=false;render();return;
    case 'revUndo':{const top=S.revStack[S.revStack.length-1];if(!top||!top.round||!(top.date>=t||top.doneOn===t))return;S.revStack.pop();
      S.round=JSON.parse(top.round);if(top.extra){const ex=S.revExtra[t]||[];ex.pop();if(!ex.length)delete S.revExtra[t]}else{delete S.revLog[top.date];delete S.revNum[top.date]}
      (top.ticks||[]).forEach(q=>S.revTicks[q]=1);ui.ahead=false;break}
    case 'defaults':{ui.confirmReset=false;freezeGraduates();const keep={priorConn:st.priorConn,priorTo:st.priorTo,priorPart:st.priorPart,ppd:st.ppd,prior:st.prior,rest:st.rest};S.settings={...DEF,...keep,steps:STEP_DEF.map(q=>({...q}))};break}
    case 'undoLesson':ui.confirmUndo=true;changed=false;break;
    case 'undoNo':ui.confirmUndo=false;changed=false;break;
    case 'undoDone':{const L=ui.lastDone;if(!L)return;const i=S.lessons.indexOf(L);if(i<0)return;S.lessons.splice(i,1);delete S.cc[L.n];ui.lastDone=null;break}
case 'undoYes':{const i=S.lessons.map(l=>!l.manual).lastIndexOf(true);if(i>=0){const L=S.lessons.splice(i,1)[0];delete S.cc[L.n]}}ui.confirmUndo=false;break;
    case 'reset':ui.confirmReset=true;changed=false;break;
    case 'resetNo':ui.confirmReset=false;changed=false;break;
    case 'resetYes':S=fresh();ui.confirmReset=false;ui.tab='today';break;
    default:return;
  }
  if(p!=null&&['inc','dec','tog','recBad'].includes(a))delete ui.openStep[p];
  if(['undoDone','revUndo','undoYes'].includes(a))hideToast();
  if(changed){refreshDone();save()}
  // finishing the last step saves the page; ticking the last page finishes the part
  if(['inc','tog'].includes(a)){const w=workTarget();if(!w.done&&w.pages.length&&w.pages.every(pageReady)){const sx=status();if(!(sx.locked||(w.ahead&&!sx.yDone))){const what=w.lines?linesTxt(w.lines).replace(/^l/,'L')+' of p. '+w.pages[0]:'Page '+range(w.pages);act('complete',{});ui.lastDone=S.lessons.reduce((m,l)=>l.at&&(!m||l.at>m.at)?l:m,null);toast(what+' memorized','undoDone');return}}}
  if(a==='revChk'||a==='revAll'){const P=plan();if(!P.rDone&&P.portion.length&&P.portion.every(q=>S.revTicks[q])){const lb='Part '+P.partNo+' of '+P.nParts;act('revFinish',{});toast(lb+' done','revUndo');return}
    if(P.rDone&&ui.ahead&&P.ahead.length&&P.ahead.every(q=>S.revTicks[q])){const lb='Part '+P.partNo+' of '+P.nParts;act('revAheadFinish',{});toast(lb+' done','revUndo');return}}
  render();
}
document.addEventListener('click',e=>{const r=e.target.closest&&e.target.closest('.pg-r,div.rw');if(r&&!e.target.closest('button,a,input,select,label')){const b=r.querySelector('.spl .pl')||(!r.querySelector('.spl')&&r.querySelector('.cb'));if(b){e.preventDefault();e.stopPropagation();b.click()}}},true);
document.addEventListener('click',e=>{if(e.target.closest('[data-stop]')&&!e.target.closest('[data-act]:not([data-stop]):not(#help):not(#addsh)'))return;const b=e.target.closest('[data-act]');if(!b||b.disabled)return;act(b.dataset.act,b.dataset)});
/* A saved state that could not be loaded is kept under LS+'-rescue'. Offer it back when it holds
   more memorized pages than what is here now. */
function rescueInfo(){if(DEMO)return null;if(ui.rescue!==undefined)return ui.rescue;ui.rescue=null;
  try{const raw=localStorage.getItem(LS+'-rescue');if(raw){const here=memorizedSet().size,prev=S;let pages=0;try{S=normalize(JSON.parse(raw));pages=memorizedSet().size}finally{S=prev}if(pages>here)ui.rescue={state:JSON.parse(raw),pages}}}catch(e){}
  return ui.rescue}
async function exportBackup(){
  const data=JSON.stringify({app:'tikrar-tracker',version:1,exported:new Date().toISOString(),state:S});
  const name='tikrar-backup-'+TODAY()+'.json';ui.msg='';
  if(window.AndroidBridge&&AndroidBridge.saveFile){try{AndroidBridge.saveFile(name,data);ui.msg='Choose where to save the backup.'}catch(e){ui.msg='Couldn’t save a backup here.'}render();return}
  try{if(window.claude&&window.claude.use){const dl=await claude.use('downloads');if(dl){await dl.save({filename:name,data});ui.msg='Backup saved.';render();return}}}
  catch(e){if(e&&e.code==='declined'){ui.msg='Backup not saved.';render();return}}
  try{const u=URL.createObjectURL(new Blob([data],{type:'application/json'}));const a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),3000);ui.msg='Backup saved as '+name+'.'}
  catch(e){ui.msg='Couldn’t save a backup here.'}
  render();
}
document.addEventListener('input',e=>{const c=e.target.closest&&e.target.closest('[data-calc]');if(!c)return;const box=c.closest('.calc'),N=Math.max(1,+box.dataset.n||1),v=parseInt(c.value,10);if(!(v>0))return;
  if(c.dataset.calc==='ppd')box.querySelector('[data-calc=days]').value=Math.ceil(N/v);else box.querySelector('[data-calc=ppd]').value=Math.ceil(N/v)});
document.addEventListener('change',e=>{
  if(e.target.id==='day-amt'){act('dayPpd',{v:e.target.value});return}
  if(e.target.dataset&&e.target.dataset.add&&ui.add){ui.add[e.target.dataset.add]=e.target.value;render();return}
  if(e.target.id==='rev-start'){let v=parseInt(e.target.value,10);if(v>=1&&v<=TOTAL){S.revLast=v-1;S.round=null;refreshDone();save()}setTimeout(render,0);return}
  {const t=e.target,lk=t.dataset&&(t.dataset.lad!=null?'ladder':t.dataset.wlad!=null?'weakLad':null);if(lk){const i=+(t.dataset.lad!=null?t.dataset.lad:t.dataset.wlad);let v=parseInt(t.value,10);v=isNaN(v)?1:Math.max(1,Math.min(500,v));const a=S.settings[lk]||(S.settings[lk]=[10,5]);a[i]=v;refreshDone();save();setTimeout(render,0);return}}
  const cc=e.target.closest&&e.target.closest('[data-calc]');if(cc){const box=cc.closest('.calc'),N=Math.max(1,+box.dataset.n||1);let v=parseInt(cc.value,10);if(!(v>0))v=1;const nv=Math.max(1,Math.min(604,cc.dataset.calc==='ppd'?v:Math.ceil(N/v)));if(nv!==S.settings.revPpd){S.settings.revPpd=nv;reviseReplan();refreshDone();save()}setTimeout(render,0);return}
  if(e.target&&e.target.id==='importFile'){const f=e.target.files&&e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const o=JSON.parse(r.result);const st=o&&o.app==='tikrar-tracker'?o.state:(o&&o.settings&&o.lessons?o:null);if(!st)throw 0;const n=normalize(st),prev=S;S=n;const pages=memorizedSet().size;S=prev;ui.pendingImport={state:st,when:o.exported?new Date(o.exported).toLocaleDateString(undefined,{month:'short',day:'numeric',year:'numeric'}):'this file',pages,lessons:n.lessons.length};ui.msg=''}catch(err){ui.pendingImport=null;ui.msg='That file isn’t a Tikrar backup.'}render()};r.readAsText(f);return}
  const lb=e.target.closest('[data-step-label]');if(lb){const z=S.settings.steps.find(q=>q.id===lb.dataset.stepLabel);if(z){const v=lb.value.trim().slice(0,80);if(z.custom){if(v)z.label=v}else{if(v&&v!==STEP_NAMES[z.id])z.label=v;else delete z.label}}refreshDone();save();render();return}
  const sc=e.target.closest('[data-stepcount]');if(sc){const z=S.settings.steps.find(q=>q.id===sc.dataset.stepcount);if(z){let v=parseInt(sc.value,10);z.count=isNaN(v)?1:Math.max(1,Math.min(500,v));}refreshDone();save();render();return}
  const el=e.target.closest('[data-set]');if(!el)return;
  if(el.dataset.set==='ppd'){S.settings.ppd=normAmt(el.value);refreshDone();save();render();return}const k=el.dataset.set,st=S.settings;
  if(k==='mvTheme')st.mvTheme=['light','dark'].includes(el.value)?el.value:'auto';
  else if(k==='theme'){st.theme=['light','dark'].includes(el.value)?el.value:'auto';applyTheme()}
  else if(k==='seqDir'){const nv=el.value==='baqarah'?'baqarah':'nas';if(nv!==(st.seqDir||'nas')){const ps=[...priorSet()].sort((x,y)=>x-y),rg=[];ps.forEach(q=>{const r=rg[rg.length-1];if(r&&r[1]===q-1)r[1]=q;else rg.push([q,q])});st.prior=rg.map(r=>r[0]===r[1]?''+r[0]:r[0]+'-'+r[1]).join(', ');st.priorTo=0;st.priorPart=0;st.seqDir=nv;ITEMS=null;if(nv==='baqarah'&&!priorSet().has(1)&&!S.lessons.length)st.priorTo=1}}
  else{if(k==='priorTo')st.priorPart=0;
  const lim={dayStart:[0,6],priorTo:[0,114],priorPart:[0,300],connTarget:[1,60]}[k];if(!lim)return;let v=parseInt(el.value,10);if(isNaN(v))v=DEF[k];v=Math.max(lim[0],Math.min(lim[1],v));if(k==='connTarget')freezeGraduates();st[k]=v}
  refreshDone();save();render();
});
const TABS=['today','memorize','recent','connection','revision','progress'];
function fromHash(){try{const h=(location.hash||'').slice(1);if(TABS.includes(h))ui.tab=h}catch(e){}}
fromHash();window.addEventListener('hashchange',()=>{fromHash();render()});
applyTheme();try{matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>{applyTheme();render()})}catch(e){}
render();
initStore();
let lastDay=TODAY();
function wake2(){if(document.visibilityState==='visible'||!document.visibilityState){if(TODAY()!==lastDay){lastDay=TODAY();ui.openStep={}}render()}}
document.addEventListener('visibilitychange',wake2);window.addEventListener('focus',wake2);setInterval(()=>{if(TODAY()!==lastDay){lastDay=TODAY();ui.openStep={};render()}},60000);

if('serviceWorker' in navigator){const hadSW=!!navigator.serviceWorker.controller;let reloaded=false;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(hadSW&&!reloaded){reloaded=true;location.reload()}});window.addEventListener('load',()=>{navigator.serviceWorker.register('sw.js').then(r=>{const chk=()=>{try{r.update()}catch(e){}};document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')chk()});setInterval(chk,3600e3)}).catch(()=>{})})}
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
