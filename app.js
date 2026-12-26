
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
/* The line each surah's first verse is on (Madinah mushaf), so a part of a page is named after the surahs in it. */
const SURAH_LINE=[2,3,3,2,8,3,3,3,2,2,9,11,3,5,3,9,3,12,3,7,3,2,2,2,13,2,2,10,10,12,3,2,2,3,10,6,2,2,6,5,3,3,7,3,2,9,2,3,9,3,14,10,2,11,7,9,13,3,9,2,9,3,9,2,2,3,3,8,11,11,7,3,3,10,8,11,9,3,10,2,1,2,13,4,1,2,10,5,3,6,2,11,6,13,3,9,3,8,5,12,4,12,3,7,13,3,8,14,3,8,13,3,7,12];
function pgSur(p,ln,k){const it=k?itemOf(p,k):null,on=onPage(p),c=(ln||!it?on:it.ss.slice().sort((a,b)=>a-b)).filter(n=>{const nx=n<114&&SURAHS[n][1]===p?SURAH_LINE[n]-(n===8?3:4)+1:15,a=SURAHS[n-1][1]===p?SURAH_LINE[n-1]:1;return ln?a<=ln[1]&&nx>=ln[0]&&nx>=a:nx>=a});return (c.length?c:[on[on.length-1]]).map(surahName)}
function pgName(p,ln,k){const a=pgSur(p,ln,k);return a.length>2?a[0]+' – '+a[a.length-1]:a.join(', ')}
function surahProgress(p,k){const it=itemOf(p,k);if(!it)return'';if(it.ss.length>1)return 'Surahs '+itemName(it)+' · whole surahs';const n=it.ss[0];const blk=seqItems().filter(x=>x.ss.includes(n));return 'Surah '+surahName(n)+' · page '+(blk.indexOf(it)+1)+' of '+blk.length+(itemShared(it)?' · '+surahName(n)+' part only':'')}
function range(pages){if(!pages.length)return'';const a=[...pages].sort((x,y)=>x-y);const out=[];let s=a[0],e=a[0];for(let i=1;i<=a.length;i++){if(a[i]===e+1){e=a[i]}else{out.push(s===e?''+s:s+'–'+e);s=e=a[i]}}return out.join(', ')}

/* ---------- State ---------- */
/* Method defaults: change them here only. */
const DEF_REPS=20,DEF_LADDER=[10,5],DEF_WEAK=[10,5],DEF_SEAL=10,DEF_REV=20;
const STEP_DEF=[{id:"reps",on:true,req:true,count:DEF_REPS}];
const STEP_STD=[["listen","Listen to a reciter",3],["tafsir","Read the tafsir",1],["memo","Memorize the page",1],["rec","Record recitations",3],["reps","Repeat from memory",DEF_REPS]];
const STEP_SHORT={listen:"Listen",tafsir:"Tafsir",memo:"Memorize",rec:"Record",reps:"Repeat"};
const STEP_NAMES=Object.fromEntries(STEP_STD.map(q=>[q[0],q[1]]));
const DEF={ladder:DEF_LADDER,dayStart:3,priorTo:0,priorPart:0,ppd:'half',connTarget:DEF_SEAL,revPpd:DEF_REV,weakLad:DEF_WEAK,prior:""};
/* Fresh copy of the default settings (arrays copied so edits never change DEF). */
function defSettings(){return{...DEF,ladder:DEF_LADDER.slice(),weakLad:DEF_WEAK.slice(),steps:STEP_DEF.map(x=>({...x})),rest:[]}}
const OLD_SETTINGS=['partReps','partKeep','joinReps','weakClear','weakL1','weakL2','weakL3','order','startPage','dir','listen','rec','reps','yreps','cycle','mode','priorConn'];
const LS='tikrar-tracker-v1';
const CLIENT=Math.random().toString(36).slice(2);
/* New data starts with every one-time upgrade already marked done. */
const MIGRATED={v51:1,v55:1,v58h:1,fixJ4:1,fixLad:1,fixLad2:1,steps2:1,fixYq:1,fix3am:1};
function fresh(){return{v:1,...MIGRATED,settings:defSettings(),lessons:[],logs:{},cc:{},pp:{},wk:{},revLog:{},revStack:[],revExtra:{},revNum:{},revTicks:{},round:null,updated:0}}
const OLD_STATE=['setup','done','revCursor','weak','miss','wkNo','recovered','rm','ext','wk20','wkLv'];
function repairLessons(s){let n=0;const td=dk();
  s.lessons.sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:(a.n-b.n));
  const seen={};const before=s.lessons.length;s.lessons=s.lessons.filter(l=>{const k=((l.keys&&l.keys[0])||l.pages.join(','))+'@'+(l.lines?l.lines.join('-'):'all');if(seen[k]&&!(l.st>0))return false;seen[k]=1;return true});n+=before-s.lessons.length;
  const ends={};s.lessons.forEach(l=>{if(!l.lines)return;const key=(l.keys&&l.keys[0])||String(l.pages[0]);const prev=ends[key]||0;if(l.lines[0]<=prev&&prev<PL(l.pages[0])){const len=l.lines[1]-l.lines[0];const a=prev+1;l.lines=[a,Math.min(PL(l.pages[0]),a+len)];n++}ends[key]=Math.max(prev,l.lines[1])});
  let li=-1;s.lessons.forEach((l,i)=>{if(l.date<td&&l.st>0)li=i});s.lessons.forEach((l,i)=>{if(i<li&&!(l.st>0)){l.st=99;l.sd=l.date;n++}});
  if(n)s.updated=Date.now();return n}
function normalize(o){const f=fresh();if(!o||typeof o!=='object')return f;const s={...f,...o};if(o.settings&&!o.v51){if(!o.settings.revPpd)o.settings.revPpd=DEF_REV;o.settings.lockLate=false;const W=o.wk||{};Object.keys(W).forEach(k=>{W[k]={since:W[k].since||dk(),k:0,c:0,cd:null,dn:null}})}s.v51=1;if(!o.v55){if(s.settings){if(s.settings.ppd!=null)s.settings.ppd=normAmt(s.settings.ppd);if(s.settings.ladder&&s.settings.ladder.length>2)s.settings.ladder=s.settings.ladder.slice(0,2)}}s.v55=1;if(!o.v58h){if(o.v55&&s.settings&&s.settings.ppd==='8L')s.settings.ppd='half'}s.v58h=1;if(o.lessons&&!o.fixJ4){s.fixJ4=1;const yd=fromKey(dk());yd.setDate(yd.getDate()-1);const ydk=dk(yd);(o.lessons||[]).forEach(l=>{if(l.lines&&!(l.lines[0]<=1&&l.lines[1]>=PL(l.pages[0]))&&!(l.lines[0]>1&&l.lines[1]>=PL(l.pages[0]))&&(l.st||0)>=1&&l.sd&&l.sd<ydk)l.st=99})}else s.fixJ4=1;s.settings={...defSettings(),...(o.settings||{})};['logs','cc','pp','wk','revExtra','revNum','revTicks'].forEach(k=>{if(!s[k]||typeof s[k]!=='object')s[k]={}});if(!Array.isArray(s.lessons))s.lessons=[];s.lessons.sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:(a.n-b.n));if(!s.fixLad){s.fixLad=1;const td=dk();s.lessons.forEach(l=>{if(l.st!=null)return;if(l.yDate){if(l.yDate===td){l.st=1;l.sd=td}else{l.st=99;l.sd=l.yDate}}else l.st=0})}if(!Array.isArray(s.settings.ladder)||!s.settings.ladder.length)s.settings.ladder=DEF_LADDER.slice();if(!s.fixLad2){s.fixLad2=1;s.lessons.forEach(l=>{if(l.lines&&l.lines[0]>1&&l.lines[1]>=PL(l.pages[0])&&l.qt==null&&(l.st||0)>0){l.qt=1;l.qd=l.sd||l.date}})}if(!o.v55)repairLessons(s);
  if(!o.gapv){s.gapv=1;const by={};(s.lessons||[]).forEach(l=>{if(l.lines&&l.pages)(by[l.pages[0]]=by[l.pages[0]]||[]).push(l)});Object.keys(by).forEach(p=>{const L=by[p],e=L.find(l=>l.lines[1]>=PL(+p));if(e&&gaps(1,PL(+p),L.map(l=>l.lines)).length)e.whole=1})}
  if(!o.steps2){s.steps2=1;s.settings.steps=STEP_DEF.map(x=>({...x}))}
  if(!s.fixYq){s.fixYq=1;const lim=fromKey(dk());lim.setDate(lim.getDate()-7);const lk=dk(lim);s.lessons.forEach(l=>{if(!l.yDate&&l.date<lk)l.yDate=l.date});const tg=s.logs[dk()];if(tg&&tg.y){const pr=s.lessons.filter(l=>l.date<dk()&&!l.yDate);if(pr.length){tg.yc=tg.yc||{};tg.yc[pr[pr.length-1].n]=tg.y}}}
  if(!s.fix3am&&s.lessons.length){s.fix3am=1;const last=s.lessons[s.lessons.length-1];const td=dk();if(last&&!last.at&&last.date===td){const y=fromKey(td);y.setDate(y.getDate()-1);const yk=dk(y);if(!s.lessons.some(l=>l.date===yk)){last.date=yk;s.updated=Date.now()}}}else if(!s.fix3am)s.fix3am=1;s.lessons.forEach(l=>{if(l.half){l.lines=l.half===1?[1,8]:[9,15];delete l.half}});Object.keys(s.pp||{}).forEach(k=>{const m=k.match(/^(\d+)h([12])$/);if(m){s.pp[m[1]+'L'+(m[2]==='1'?1:9)]=s.pp[k];delete s.pp[k]}});Object.values(s.logs||{}).forEach(g=>{if(g&&g.ppd!=null)g.ppd=normAmt(g.ppd)});if(!s.revLog||typeof s.revLog!=='object')s.revLog={};if(!s.revExtra||typeof s.revExtra!=='object')s.revExtra={};{const td=dk();Object.keys(s.revLog).filter(k=>k>td).sort().forEach(k=>{(s.revExtra[td]=s.revExtra[td]||[]).push(s.revLog[k]);delete s.revLog[k]});(s.revStack||[]).forEach(e=>{if(e.date>td){e.date=td;e.extra=true}})}if(!Array.isArray(s.revStack))s.revStack=[];{const tg=s.logs&&s.logs[dk()];if(tg&&tg.revDone&&tg.revPortion&&!s.revLog[dk()]){s.revLog[dk()]=tg.revPortion;s.revStack.push({date:dk(),prev:tg.revPrev||0})}}Object.keys(o.weak||{}).forEach(k=>{if(o.weak[k]&&!s.wk[k])s.wk[k]={since:dk(),k:0,c:0,cd:null,dn:null}});if(!o.pp){const tl=s.logs[dk()];if(tl&&tl.pages)Object.keys(tl.pages).forEach(k=>{s.pp[k]=tl.pages[k]})}if(!Array.isArray(s.settings.rest))s.settings.rest=[];if(!Array.isArray(s.settings.steps))s.settings.steps=STEP_DEF.map(x=>({...x}));s.settings.steps=s.settings.steps.filter(x=>x&&x.id&&(STEP_NAMES[x.id]||x.custom));STEP_DEF.forEach(d=>{if(!s.settings.steps.some(x=>x.id===d.id))s.settings.steps.push({...d,on:false})});s.settings.steps.forEach(z=>{if(!(z.count>=1)){const d=STEP_STD.find(q=>q[0]===z.id);z.count=d?d[2]:1}});s.settings.ppd=normAmt(s.settings.ppd);OLD_SETTINGS.forEach(k=>delete s.settings[k]);OLD_STATE.forEach(k=>delete s[k]);return s}
var TOFF=0,DEMO=false;
const AMTS=['1L','2L','3L','quarter','4L','5L','third','6L','7L','half','9L','10L','11L','12L','13L','14L','1','2','3'];
let S=fresh();let LOAD_FAIL=false,LOST=false;
(function(){let raw=null;try{raw=localStorage.getItem(LS)}catch(e){}
  if(!raw)return;
  try{const o=JSON.parse(raw);S=normalize(o);try{if((o.lessons||[]).length||(o.settings&&o.settings.priorTo))localStorage.setItem(LS+'-bak',raw)}catch(e){}}
  catch(e){LOAD_FAIL=true;try{if((localStorage.getItem(LS+'-rescue')||'').length<raw.length)localStorage.setItem(LS+'-rescue',raw)}catch(_){}}
  if(LOAD_FAIL){LOST=true;try{const b=localStorage.getItem(LS+'-bak');if(b){S=normalize(JSON.parse(b));LOST=false}}catch(e){}}
})();
const ui={openStep:{},tab:'today',confirmReset:false,sync:'device'};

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
function linesTxt(ln){return ln[0]===ln[1]?'Line '+ln[0]:'Lines '+ln[0]+'–'+ln[1]}
function dayPpd(t=TODAY()){const lg=S.logs[t];return normAmt((lg&&lg.ppd)||S.settings.ppd)}
function log(day=TODAY()){return S.logs[day]||(S.logs[day]={pages:{},conn:{},revChk:{},y:0})}
function workTarget(){return{...todaysPages(),date:TODAY()}}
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
function mvIcon(p,ln,ctx){return `<button class="mini mvi" ${mvAttrs(p,ln,ctx)} aria-label="Open page ${p} in the mushaf">${BOOK}</button>`}
function toast(msg,undo){if(Date.now()<(toast.hold||0))return;if(['memorize','recent','weak'].includes(ui.tab)&&!['addUndo','rgUndo','info'].includes(undo))return;let el=document.getElementById('toast');if(!el){el=document.createElement('div');el.id='toast';el.setAttribute('role','status');document.body.appendChild(el)}
  el.innerHTML=`<span>${esc(msg)}</span>${undo&&undo!=='info'?`<button data-act="${undo}">Undo</button>`:''}`;el.className='show'+(ui.mv||document.querySelector('#app .stay')?' top':'');clearTimeout(toast.t);toast.t=setTimeout(()=>{el.className=''},7000)}
/* One tap on a page's circle finishes every recitation, so it can be taken back until the next action. */
function rgOffer(before,msg){if(ui.sim)return;toast(msg,'rgUndo');ui.rgU=before;ui.rgT=ui.tab}
function hideToast(){const el=document.getElementById('toast');if(el)el.className=''}
function nextStep(tab){const s=status(),L=todaySteps(s),me=L.find(x=>x.tab===tab);if(!me)return '';const i=L.indexOf(me);
  if(me.st==='todo'){const nx=L.slice(i+1).find(x=>x.st!=='empty');return nx?`<button class="nxq" data-act="tab" data-v="${nx.tab}">Next · ${esc(nx.t)} ›</button>`:''}
  const nx=me.st==='empty'?L.slice(i+1).find(x=>x.st==='todo'):L.slice(i+1).concat(L.slice(0,i)).find(x=>x.st==='todo');
  if(!nx&&me.st==='empty')return `<button class="btn block nxt" data-act="tab" data-v="today">‹ Back to Today</button>`;
  return nx?`<button class="btn pri block nxt" data-act="tab" data-v="${nx.tab}">Next · ${esc(nx.t)} ›</button>`:`<button class="btn pri block nxt" data-act="tab" data-v="today">Done · Back to Today</button>`}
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
/* Parts of [a,b] that none of the ranges cover. */
function gaps(a,b,rs){const out=[];let x=a;rs.slice().sort((p,q)=>p[0]-q[0]).forEach(r=>{if(r[0]>x&&x<=b)out.push([x,Math.min(b,r[0]-1)]);x=Math.max(x,r[1]+1)});if(x<=b)out.push([x,b]);return out}
/* Line ranges memorized on each page so far (pages learned in parts). */
function partLines(){const m={};S.lessons.forEach(l=>{if(l.lines&&!(l.keys&&itemShared(lessonItem(l))))(m[l.pages[0]]=m[l.pages[0]]||[]).push(l.whole?[1,PL(l.pages[0])]:l.lines)});return m}
function memItems(){const out=priorItems(),pt=partLines();S.lessons.forEach(l=>{if(l.lines&&!(l.keys&&itemShared(lessonItem(l)))&&gaps(1,PL(l.pages[0]),pt[l.pages[0]]).length)return;if(l.keys)l.keys.forEach(k=>out.add(k));else l.pages.forEach(p=>(ITEMS_BY_PAGE[p]||[]).forEach(x=>out.add(x.k)))});return out}
function memorizedSet(){const mi=memItems(),s=new Set();Object.keys(ITEMS_BY_PAGE).forEach(p=>{if(ITEMS_BY_PAGE[p].every(x=>mi.has(x.k)))s.add(+p)});return s}
const INT={light:[10,5,3],standard:[DEF_REPS,...DEF_LADDER],strong:[30,15,7]};const INT_N={light:'Light',standard:'Standard',strong:'Strong',custom:'Custom'};
function intVals(){const st=S.settings,z=st.steps.find(q=>q.id==='reps');const l=pageLadder();return[z?z.count|0:0].concat(l.map(x=>x|0))}
function intKey(){const v=intVals();return Object.keys(INT).find(k=>INT[k].join()===v.join()&&(S.settings.ladder||[]).length===2)||'custom'}
function setInt(v){const st=S.settings,z=st.steps.find(q=>q.id==='reps');if(z)z.count=Math.max(1,v[0]|0);st.ladder=v.slice(1).map(x=>Math.max(1,x|0))}
function weakLadder(){return (S.settings.weakLad||DEF_WEAK).map(x=>Math.max(1,x|0))}
function pageLadder(){return (S.settings.ladder||DEF_LADDER).map(x=>Math.max(1,x|0))}
function isPartial(l){return !!(l&&l.lines)&&!(l.lines[0]<=1&&l.lines[1]>=PL(l.pages[0]))&&!(l.keys&&itemShared(lessonItem(l)))}
function tracks(l){if(!l)return[];return[{id:'m',lad:pageLadder(),kind:isPartial(l)?'part':'page'}]}
function joinLines(l){return l.lines?[Math.max(1,l.lines[0]-1),l.lines[1]]:null}
function tSt(l,tr){return Math.min(l.st||0,tr.lad.length)}
function tSd(l,tr){return l.sd||null}
function tDone(l,tr){return tSt(l,tr)>=tr.lad.length}
function ladderComplete(l){return tracks(l).every(tr=>tDone(l,tr))}
function lastStep(l){let m=l.date;tracks(l).forEach(tr=>{const d=tSd(l,tr);if(d&&d>m)m=d});return m}
function inConn(l,t){return ladderComplete(l)&&lastStep(l)<t}
/* Whether a portion has finished Strengthen, and finished Seal, is otherwise worked out from the
   current settings, so adding a Strengthen day or raising the Seal days would pull every finished
   page back into those steps. freezeGraduates() records it on the lesson; call it before either
   setting changes. */
function sealOver(l,lg,tgt){return !!l.sealed||ccBefore(l.n,lg)>=tgt}
function freezeGraduates(){const t=TODAY(),lg=S.logs[t]||{},tgt=sealDays();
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
  const q=t===TODAY()&&S.mx&&S.mx[0],ex=q&&{pages:q.pages,keys:q.keys||null,lines:q.lines||null,done:false,extra:true};
  if(ex&&(done||(S.pause&&S.pause.on)))return ex;
  if(done)return{pages:done.pages,keys:done.keys||null,lines:done.lines||null,done:true,lesson:done};
  const st=S.settings,mi=memItems(),amt=dayPpd(t),part=!!PFRAC[amt]||/L$/.test(amt);
  const span=(a,p)=>{const m=PL(p);return PFRAC[amt]?[a,Math.min(m,a+Math.ceil(m/PFRAC[amt])-1)]:/L$/.test(amt)?[a,Math.min(m,a+parseInt(amt)-1)]:[a,m]};
  const seq=seqItems();
  const first=seq.find(x=>!mi.has(x.k));
  if(first&&!itemShared(first)){const r=partLines()[first.p],g=r&&gaps(1,PL(first.p),r)[0];if(g){const w=span(g[0],first.p);return{pages:[first.p],keys:[first.k],lines:[w[0],Math.min(w[1],g[1])],done:false,cont:true}}}
  if(seq.every(x=>mi.has(x.k)))return ex||{pages:[],keys:[],lines:null,done:false,finished:true};
  const want=part?1:parseInt(amt),out=[];
  for(const x of seq){if(out.length>=want)break;if(!mi.has(x.k))out.push(x)}
  return{pages:out.map(x=>x.p),keys:out.map(x=>x.k),lines:part&&out.length&&!itemShared(out[0])?span(1,out[0].p):null,done:false};
}
function ccBefore(key,lg){return (S.cc[key]||0)-(lg&&lg.conn&&lg.conn[key]?1:0)}


/* ---------- Mushaf page viewer ---------- */
const SURAH_AR=["الفاتحة", "البقرة", "آل عمران", "النساء", "المائدة", "الأنعام", "الأعراف", "الأنفال", "التوبة", "يونس", "هود", "يوسف", "الرعد", "ابراهيم", "الحجر", "النحل", "الإسراء", "الكهف", "مريم", "طه", "الأنبياء", "الحج", "المؤمنون", "النور", "الفرقان", "الشعراء", "النمل", "القصص", "العنكبوت", "الروم", "لقمان", "السجدة", "الأحزاب", "سبإ", "فاطر", "يس", "الصافات", "ص", "الزمر", "غافر", "فصلت", "الشورى", "الزخرف", "الدخان", "الجاثية", "الأحقاف", "محمد", "الفتح", "الحجرات", "ق", "الذاريات", "الطور", "النجم", "القمر", "الرحمن", "الواقعة", "الحديد", "المجادلة", "الحشر", "الممتحنة", "الصف", "الجمعة", "المنافقون", "التغابن", "الطلاق", "التحريم", "الملك", "القلم", "الحاقة", "المعارج", "نوح", "الجن", "المزمل", "المدثر", "القيامة", "الانسان", "المرسلات", "النبإ", "النازعات", "عبس", "التكوير", "الإنفطار", "المطففين", "الإنشقاق", "البروج", "الطارق", "الأعلى", "الغاشية", "الفجر", "البلد", "الشمس", "الليل", "الضحى", "الشرح", "التين", "العلق", "القدر", "البينة", "الزلزلة", "العاديات", "القارعة", "التكاثر", "العصر", "الهمزة", "الفيل", "قريش", "الماعون", "الكوثر", "الكافرون", "النصر", "المسد", "الإخلاص", "الفلق", "الناس"];
const MBASE=(typeof location!=='undefined'&&/github\.io$|^localhost$|^127\./.test(location.hostname)?'':'https://tikrarapp.github.io/Tikrar/')+'mushaf/';
const mvFonts={};let mvLay=null,mvLayP=null;
const APPV=144;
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
  if(ty==='inc'&&ui.mv&&ui.mv.key&&pkey(+a)!==ui.mv.key){const L=mvMz(+a),z=S.settings.steps.find(q=>q.id===b);if(!L||!z)return null;return{step:1,n:z.count,t:z.count,done:true,plus:['mvNext',{}],minus:['mvMzBack',{n:L.n,p:a,id:b}]}}
  if(ty==='inc'){const z=stepState(+a,S.settings).find(q=>q.id===b);if(!z)return null;return{step:1,label:'Memorize · '+(z.label||STEP_SHORT[z.id]||'Repeat'),n:z.val,t:z.count,done:z.done,plus:['inc',{p:a,id:b}],minus:['dec',{p:a,id:b}]}}
  if(ty==='wk'){const x=wkItems().find(q=>q.p===+a);if(!x)return null;return{step:0,label:'Weak · p. '+a,n:x.count,t:x.target,done:x.doneToday,plus:['wkClean',{p:a}],minus:['wkUndo',{p:a}]}}
  const q=mvTicks(c);if(q){const i=q.findIndex(x=>x.ctx===c);if(i>=0)return{tick:1,n:q.filter(x=>x.done).length,t:q.length,done:q[i].done,plus:q[i].act,minus:q[i].act}}
  }catch(e){}return null}
/* The portion opened in the viewer, once it is finished and Memorize has moved on to a waiting page. */
function mvMz(p){return mzToday().find(l=>l.pages.includes(p)&&ui.mv.key.replace(/S\d+$/,'')===(l.lines?p+'L'+l.lines[0]:''+p))}
/* The next page to count after this one, in the order on screen: Strengthen and Weak pages. */
function mvNextOf(c){const [ty,a]=String(c).split(':');let q=[];
  if(ty==='y')q=strOrder(plan().recent).map(x=>({ctx:'y:'+x.key,p:x.l.pages[0],ln:x.tr.kind==='part'?joinLines(x.l):null,own:x.tr.kind==='part'?x.l.lines:null,done:x.doneToday}));
  else if(ty==='wk')q=wkOrder(wkItems()).map(x=>({ctx:'wk:'+x.p,p:x.p,ln:null,done:x.doneToday}));
  const i=q.findIndex(x=>x.ctx===c);return q.slice(i+1).concat(q.slice(0,Math.max(0,i))).find(x=>!x.done)||null}
/* Every Seal or Revise page due today, in list order, for ticking in the mushaf view. */
function mvTicks(c){const ty=String(c).split(':')[0],P=plan();
  if(ty==='c'){const lg=log();return P.conn.slice().sort((a,b)=>Math.min(...a.pages)-Math.min(...b.pages)||((a.lines||[0])[0]-(b.lines||[0])[0])).map(l=>({ctx:'c:'+l.n,p:Math.min(...l.pages),ln:l.lines||null,done:!!lg.conn[l.n],act:['conn',{n:String(l.n)}]}))}
  if(ty==='r'&&(!P.rDone||ui.ahead))return P.portion.map(p=>({ctx:'r:'+p,p,ln:P.oln.get(p)||null,done:!!S.revTicks[p],act:['revChk',{p:String(p)}]}));
  return null}
/* Tick the page on screen, then open the next one still due; close when none is left. */
function mvTick(){const c=ui.mv.ctx;if(Date.now()-(ui.mv.at||0)<450)return;const q=mvTicks(c),i=q.findIndex(x=>x.ctx===c),nx=q.slice(i+1).concat(q.slice(0,i)).find(x=>!x.done);if(!nx)mvClose();act(...q[i].act);
  if(nx){mvOpen(nx.p,nx.ln&&!(nx.ln[0]<=1&&nx.ln[1]>=PL(nx.p))?nx.ln:null,nx.ctx);ui.mv.at=Date.now();ui.mv.prev=q[i];mvCnt()}}
function mvUntick(){const c=ui.mv.ctx,q=mvTicks(c),me=q.find(x=>x.ctx===c),b=me.done?me:q.find(x=>ui.mv.prev&&x.ctx===ui.mv.prev.ctx&&x.done);if(!b)return;act(...b.act);if(b!==me)mvOpen(b.p,b.ln&&!(b.ln[0]<=1&&b.ln[1]>=PL(b.p))?b.ln:null,b.ctx);mvCnt()}
function mvCnt(){const el=document.getElementById('mv-cnt');if(!el||!ui.mv)return;const c=mvCtxInfo(ui.mv.ctx);if(!c||(c.tick&&ui.mv.p!==ui.mv.orig)){el.hidden=true;el.innerHTML='';return}el.hidden=false;
  const f=Math.min(1,c.n/Math.max(1,c.t));
  el.className='mv-cnt2';if(c.tick){el.innerHTML=`<button class="mvu" data-act="mvMinus" ${c.done||ui.mv.prev?'':'disabled'} aria-label="Undo">↶</button><button class="mvt ${c.done?'dn':''}" data-act="mvPlus" ${c.done?'disabled':''}><span class="num">✓ Recited · ${c.n} of ${c.t}</span><i style="width:${Math.round(f*100)}%"></i></button>`;ckFix(el);return}
  if(c.done){const x=mvNextOf(ui.mv.ctx);el.innerHTML=`<button class="mvu" data-act="mvMinus" aria-label="Undo">↶</button><button class="mvt dn" data-act="mvNext"><span class="num">✓ Done · ${x?`Next: Page ${x.p}${x.own&&x.p===ui.mv.orig?', '+linesTxt(x.own):''} ›`:'Close'}</span></button>`;ckFix(el);return}
  el.innerHTML=`<button class="mvu" data-act="mvMinus" ${c.n>0?'':'disabled'} aria-label="Undo">↶</button><button class="mvt ${c.done?'dn':''}" data-act="mvPlus" aria-label="Add one, ${c.n} of ${c.t}"><span class="num"><b>${c.n}</b> / ${c.t}</span><i style="width:${Math.round(f*100)}%"></i></button>`}
function mvOpen(p,ln,ctx){const was=ui.mv;ui.mv={p,orig:p,ln:ln||null,focus:!!ln,test:false,shown:0,ctx:ctx||null,key:/^inc:/.test(ctx||'')?pkey(p):null};document.documentElement.style.overflow='hidden';mvRender();if(!was)fxMv('open');else if(was.p!==p)fxMv('page',p>was.p?-1:1)}
function mvClose(){if(ui.mv)fxMv('close');ui.mv=null;document.documentElement.style.overflow='';const el=document.getElementById('mv');if(el){el.hidden=true;el.innerHTML=''}}
function mvFlag(){const b=document.querySelector('#mv .mvf');if(!b||!ui.mv)return;const on=!!S.wk[ui.mv.p];b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',on?'Weak · tap to remove':'Mark weak')}
function mvRange(m){return m.p===m.orig&&m.ln&&m.focus?m.ln:null}
function mvEl(){let el=document.getElementById('mv');if(!el){el=document.createElement('div');el.id='mv';document.body.appendChild(el);
  let sx=0,sy=0;el.addEventListener('touchstart',e=>{const t=e.touches[0];sx=t.clientX;sy=t.clientY},{passive:true});
  el.addEventListener('touchend',e=>{if(!ui.mv||mvZ()>1)return;const t=e.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy;if(Math.abs(dx)>70&&Math.abs(dy)<50){mvGo(dx>0?1:-1)}},{passive:true});
  window.addEventListener('resize',()=>{if(ui.mv)mvFit()})}return el}
function mvGo(dir){const m=ui.mv;if(!m)return;const np=m.p+dir;if(np<1||np>TOTAL)return;m.p=np;m.test=false;m.shown=0;mvRender();fxMv('page',dir>0?-1:1)}
async function mvRender(){const m=ui.mv;if(!m)return;const el=mvEl();el.hidden=false;const p=m.p,rg=mvRange(m);
  el.innerHTML=`<div class="mv-top"><button class="mv-x" data-act="mvClose" aria-label="Close">✕</button><div class="tt"><b>Page ${p}</b><span>${esc(pageMeta(p))}</span></div>${ui.tab==='revision'&&memorizedSet().has(p)?misBtn([p]).replace('class="mis','class="mv-x mvf'):''}<button class="mv-z" data-act="mvZoom" aria-label="Text size">${mvZ()===1?'A+':Math.round(mvZ()*100)+'%'}</button></div>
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

/* ---------- Revise ---------- */
function sealDays(){return Math.max(1,S.settings.connTarget|0||DEF_SEAL)}
function revPpd(){return Math.max(1,S.settings.revPpd|0||DEF_REV)}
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
  const tgt=sealDays();
  const prior=S.lessons.filter(l=>l.date<t);const D=prior.length;
  const all=prior;
  const recent=recentItems(t,lg);
  const conn=all.filter(l=>inConn(l,t)&&!sealOver(l,lg,tgt)).reverse();
  const busy=new Set();S.lessons.forEach(l=>{if(l.manual&&!l.lines&&!(inConn(l,t)&&sealOver(l,lg,tgt)))l.pages.forEach(p=>busy.add(p))});const rj=Array.isArray(st.revJuz)?st.revJuz:null;
  const old=[...priorSet()].filter(p=>!busy.has(p)&&(!rj||rj.includes(juzOf(p))));const oln=new Map();const full=new Set(old);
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
/* The pages revised on a finished day: the latest extra part, or the day's own part. */
function revDoneToday(t){const e=(S.revExtra[t]||[]).slice(-1)[0];return e?(e.pages||e):(S.revLog[t]||[])}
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
  let nS=newState,nF=newFrac;const paused=!!(S.pause&&S.pause.on)&&!tp.done&&!tp.finished&&!tp.extra;if(paused){nS='paused';nF=0}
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
  if(LOST||(LOAD_FAIL&&!S.lessons.length))return;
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

const IC={
  progress:'<svg viewBox="0 0 24 24"><rect x="4" y="4" width="4" height="4" rx="1"/><rect x="10" y="4" width="4" height="4" rx="1"/><rect x="16" y="4" width="4" height="4" rx="1"/><rect x="4" y="10" width="4" height="4" rx="1"/><rect x="10" y="10" width="4" height="4" rx="1"/><rect x="4" y="16" width="4" height="4" rx="1"/></svg>',
  gear:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/></svg>'
};

/* ---------- Rendering ---------- */
function header(){const h=hijri();return `<header class="tb"><div class="dl"><b>${fmt(appNow(),{weekday:'short',month:'short',day:'numeric'})}</b>${h?`<span>${h}</span>`:''}</div><button class="icon-btn" data-act="tab" data-v="progress" aria-label="Progress">${IC.progress}</button><button class="icon-btn" data-act="tab" data-v="settings" aria-label="Settings">${IC.gear}</button></header>`}
function chipFor(state,text){return `<span class="chip ${state}">${text}</span>`}

function todaySteps(s){const P=s.P,tp=s.tp,t=s.t,out=[];
  const rl=Array.isArray(S.revLog[t])?S.revLog[t]:[];
  {
    const x=!tp.finished&&tp.pages.length?'p. '+range(tp.pages)+(tp.lines?' · '+linesTxt(tp.lines):'')+(dayOneReps()?' · '+dayOneReps()+'×':''):'';
    const mItems=!tp.finished&&!tp.done&&tp.pages.length?tp.pages.map(p=>{const z=stepState(p,S.settings),c=z.find(q=>!q.done)||z[z.length-1];return{gl:tp.lines||[1,PL(p)],pl:PL(p),t:'Page '+p+(tp.lines?' · '+linesTxt(tp.lines):''),r:c?c.val+' / '+c.count:'',dn:!!z.length&&z.every(q=>q.done)}}):[];
    out.push({n:1,c:1,tab:'memorize',t:'Memorize',d:x||(tp.lines?'Learn today’s portion':'Learn today’s page'),st:tp.finished||s.paused?'empty':s.newState==='done'?'done':'todo',f:s.newFrac,items:mItems,lock:s.locked&&!tp.done,emptyTxt:s.paused?'Paused':tp.finished?'All memorized':''});
    const lItems=s.rp.map(x=>{const l=x.l,p=l.pages[0],pt=x.tr.kind==='part',jl=pt?joinLines(l):null;return{gl:pt?jl:[1,PL(p)],g:pt&&jl[0]<l.lines[0]?jl[0]:0,pl:PL(p),t:'Page '+range(l.pages)+(pt?' · '+linesTxt(l.lines):''),r:x.doneToday?'✓ '+x.target+'×':x.count+' / '+x.target,dn:x.doneToday}});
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
  const st0=lad.length?'Strengthen':'Seal',a=2+lad.length,z=a+D.tgt-1,dl=n=>n+(n===1?' day':' days');
  if(k==='new')return{t:'Memorize',sk:'memorize',step:'Step 1',fl:0,why:'Learn a new portion.',
    steps:['Memorize your new portion for the day (e.g. one page).'].concat(reps?['Once memorized, recite it from memory '+tm(reps)+'.']:[]),
    next:'Tomorrow, the portion moves to '+st0+'.'};
  if(k==='recent')return{t:'Strengthen',sk:'recent',step:'Step 2',fl:1,why:'Reinforce recently memorized portions.',
    steps:lad.map((c,i)=>'<b>Day '+(i+2)+':</b> Recite the portion from memory '+tm(c)+'.'),
    next:'After '+dl(lad.length)+' in Strengthen, the portion moves to Seal.'};
  if(k==='short')return{t:'Seal',sk:'connection',step:'Step 3',fl:2,why:'Secure your memorization through daily recitation.',
    steps:['<b>'+(D.tgt===1?'Day '+a:'Days '+a+'–'+z)+':</b> Recite the portion from memory once every day.'],
    next:'After '+dl(D.tgt)+' in Seal, the portion moves to Revise.'};
  if(k==='long')return{t:'Revise',sk:'revision',step:'Step 4',fl:3,why:'Maintain everything you have memorized.',
    steps:[D.full==='daily'?'Review all your memorized pages every day.':'Review about '+revPpd()+' pages a day, so everything you’ve memorized is covered every '+D.cyc+' days.','Struggled with a page? Tap ⚑ to add it to Weak pages.'],
    next:'When you’ve covered every page, start again from the beginning. Pages stay in Revise.'};
  if(k==='weak')return{t:'Weak pages',sk:'weak',step:'Extra practice',
    why:'Give extra practice to pages you struggle with.',cy:{b:wl.length+'-day cycle',d:wl.map((c,i)=>['Day '+(i+1),c+'×'])},
    steps:['In Revise, tap the flag ⚑ on any page you struggle with.','Starting the next day, the page appears in Weak pages (up to 2 new pages a day).'].concat(wl.map((c,i)=>'<b>Day '+(i+1)+':</b> Recite the page from memory '+tm(c)+'.')),
    next:'After '+wl.length+(wl.length===1?' day':' days')+', the page leaves this list. It stays in Revise as usual.',
    notes:['Weak pages are extra practice. They don’t replace or change your four steps.']};
  return null}
/* ---------- How each page moves: stepped-label chart, laid out once it is on screen ---------- */
function flowChart(hl){const D=helpData(),L=D.lad.length,tg=D.tgt,r=dayOneReps(),tot=1+L+tg;
  const dd=(a,b)=>a===b?'Day '+a:'Days '+a+'–'+b;
  const det=[[['Day 1',(r||1)+'×']],D.lad.map((c,i)=>['Day '+(i+2),c+'×']),[[dd(2+L,tot),'1× a day']],[['Day '+(tot+1)+'+',''],['',D.full==='daily'?'every day':D.full]]];
  return `<div class="flw" data-g="${[1,L,tg,1].join(',')}" ${hl!=null?`data-hl="${hl}"`:''}>${['Memorize','Strengthen','Seal','Revise'].map((t,i)=>`<div class="flb ${hl!=null&&hl!==i?'off':''}" style="--c:var(--b-${['memorize','recent','connection','revision'][i]})"><span class="flt"><small>Step ${i+1}</small>${t}</span><span class="fld">${det[i].map(q=>`<span>${q[0]?`<b>${q[0]}</b>`:''}${q[0]&&q[1]?' · ':''}${q[1]}</span>`).join('')}</span></div>`).join('')}</div>`}
function layoutFlows(){document.querySelectorAll('.flw:not(.fdone)').forEach(ch=>{const W=ch.clientWidth;if(!W)return;ch.classList.add('fdone');
  const groups=ch.dataset.g.split(',').map(Number),cs=getComputedStyle(ch),C=['memorize','recent','connection','revision'].map(k=>cs.getPropertyValue('--b-'+k).trim()||'#556');
  const IN=Math.min(32,W*.1),gin=2,gstep=13,th=24,run=(a,n,cap)=>{const v=Array.from({length:n},(_,i)=>String(a+i));if(n<=cap)return v;const h=(cap-1)>>1;return v.slice(0,h).concat('⋯',v.slice(-h))};
  const mk=(c1,c2)=>[['1'],run(2,groups[1],c1),run(2+groups[1],groups[2],c2),['↻']],wd=t=>{const n=t.reduce((a,g)=>a+g.length,0);return (W-2*IN-(n-4)*gin-3*gstep)/n};
  const tl=[[9,10],[9,7],[5,7],[5,5],[3,5]].map(c=>mk(...c)).find(t=>wd(t)>=14)||mk(3,3),tw=Math.min(34,wd(tl));
  let x=(W-tl.reduce((a,g)=>a+g.length*tw+(g.length-1)*gin,3*gstep))/2;const gx=[];tl.forEach(a=>{const st=x;x+=a.length*tw+(a.length-1)*gin;gx.push([st,x]);x+=gstep});
  const lbs=[...ch.querySelectorAll('.flb')];if(W<300)ch.classList.add('fsm');
  const by=th+6,brk=8,H0=lbs.map(l=>l.offsetHeight);
  /* each line drops from the middle of its bracket, one step lower than the last, into the middle of its tag */
  const xs=gx.map(([a,b])=>(a+b)/2),gap=20;
  lbs.forEach((l,i)=>{const w=l.offsetWidth;l.style.left=Math.max(-8,Math.min(W-w+8,xs[i]-w/2))+'px'});
  const ty=[];let yy=by+brk+gap;for(let i=0;i<4;i++){ty.push(yy);lbs[i].style.top=yy+'px';yy+=H0[i]+gap}
  const H=ty[3]+H0[3]+2;ch.style.height=H+'px';
  const hl=ch.dataset.hl,op=i=>hl==null||+hl===i?'':' opacity=".25"';
  let s=`<svg width="${W}" height="${H}" aria-hidden="true">`;
  tl.forEach((a,gi)=>a.forEach((lab,i)=>{const xx=gx[gi][0]+i*(tw+gin),f=i===0,l=i===a.length-1,r=6,R=tw+xx;
    const d=f&&l?`M${xx+r} 0H${R-r}Q${R} 0 ${R} ${r}V${th-r}Q${R} ${th} ${R-r} ${th}H${xx+r}Q${xx} ${th} ${xx} ${th-r}V${r}Q${xx} 0 ${xx+r} 0Z`:f?`M${xx+r} 0H${R}V${th}H${xx+r}Q${xx} ${th} ${xx} ${th-r}V${r}Q${xx} 0 ${xx+r} 0Z`:l?`M${xx} 0H${R-r}Q${R} 0 ${R} ${r}V${th-r}Q${R} ${th} ${R-r} ${th}H${xx}Z`:`M${xx} 0H${R}V${th}H${xx}Z`;
    s+=`<path d="${d}" fill="${C[gi]}"${op(gi)}/><text x="${xx+tw/2}" y="16.5" text-anchor="middle" font-size="${lab==='↻'?13:11}" fill="#F4F1EA">${lab}</text>`}));
  gx.forEach(([a,b],i)=>{s+=`<path d="M${a-2} ${by-2}V${by+brk}H${b+2}V${by-2}" fill="none" stroke="${C[i]}" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"${op(i)}/><path d="M${xs[i]} ${by+brk}V${ty[i]}" stroke="${C[i]}" stroke-width="1.5"${op(i)}/>`});
  ch.insertAdjacentHTML('afterbegin',s+'</svg>')})}
function relayFlows(){document.querySelectorAll('.flw.fdone').forEach(e=>{e.classList.remove('fdone','fsm');const v=e.querySelector('svg');if(v)v.remove()});layoutFlows()}
try{new MutationObserver(()=>requestAnimationFrame(layoutFlows)).observe(document.documentElement,{childList:true,subtree:true});addEventListener('resize',relayFlows);if(document.fonts)document.fonts.ready.then(relayFlows)}catch(e){}
function helpAll(){const {L,tg}=jSegs(),r=dayOneReps(),lad=pageLadder(),wl=weakLadder(),tot=1+L+tg,D=helpData(),ex=604;
  const dr=(a,b)=>a===b?'Day '+a:'Days '+a+'–'+b,tx=n=>n===1?'once':n+' times';
  const s2=2+L,s3=1+L+tg,day=(d,t)=>`<li><b>Day ${d}</b><span>${t}</span></li>`;
  const seal=`<li><b>${dr(s2,s3)}</b><span>Recite page ${ex} from memory once ${s2===s3?'':'each day'}.</span></li>`.replace(' .','.');
  const tl=(a,b,lp)=>lp?['↻']:Array.from({length:b-a+1},(_,i)=>String(a+i));const KS=['memorize','recent','connection','revision'],GR=[tl(1,1),tl(2,1+L),tg>10?tl(s2,s2+2).concat(['⋯'],tl(s3-1,s3)):tl(s2,s3),['↻']];
  const strip=on=>`<div class="hxf" aria-hidden="true">${GR.map((a,gi)=>`<div class="g ${gi===on?'on':''} ${gi===3?'lp':''}" style="--n:${a.length};--tc:var(--b-${KS[gi]})">${a.map(x=>`<i>${x}</i>`).join('')}</div>`).join('')}</div>`;
  const blk=(k,t,d,body)=>`<div class="hx" style="--c:var(--s-${k})"><div class="hx-h"><b>${t}</b><span>${d}</span></div>${strip(KS.indexOf(k))}<ul>${body}</ul></div>`;
  const rev=D.full==='daily'?'every day':D.full;
  return `<div class="flwc">${flowChart()}</div><p class="flcap">Days in this chart count from the day you memorize.</p><p class="hs-note hs-lead">Every page you memorize goes through a ${tot}-day system before it counts as memorized.</p>
  <p class="hs-note">There are four steps: <b>Memorize</b> (${dr(1,1)}), <b>Strengthen</b> (${dr(2,1+L)}), <b>Seal</b> (${dr(s2,s3)}) and <b>Revise</b> (Day ${tot+1} onward).</p>
  <h3 class="hx-t">Example: Memorizing Page ${ex}</h3>
  <div class="hxs">
  ${blk('memorize','Memorize','Day 1',`<li><b>Day 1</b><span>Memorize page ${ex}, then recite it from memory ${r?tx(r):'until it is solid'}.</span></li>`,tl(1,1))}
  ${blk('recent','Strengthen',dr(2,1+L),lad.map((c,i)=>day(2+i,`Recite page ${ex} from memory ${tx(c)}.`)).join(''),tl(2,1+L))}
  ${blk('connection','Seal',dr(s2,s3),seal,tg>10?tl(s2,s2+2).concat(['⋯'],tl(s3-1,s3)):tl(s2,s3))}
  ${blk('revision','Revise','Day '+(tot+1)+' onward',`<li><b>Day ${tot+1}</b><span>Page ${ex} now counts as memorized and joins your revision cycle, where you review everything you have memorized ${rev}.</span></li>`,tl(0,0,1))}
  </div>
  <p class="hs-note">Each page moves along on its own. On any day you may be memorizing one page, strengthening another and sealing others. Today shows exactly what to do.</p>
  <p class="hs-note"><b>⚑ Weak pages</b> are extra practice on top of the four steps. In Revise, tap ⚑ on any page you struggle with. Starting the next day, recite it from memory ${wl.map((c,i)=>tx(c)+' on day '+(i+1)).join(' and ')}. Then it leaves the list.</p>
  <p class="tip jtip"><span aria-hidden="true">💡</span><span><b>Tip:</b> Count only recitations completed without mistakes.</span></p>`}
function helpSheet(){const h=ui.help&&helpContent(ui.help);if(!h)return '';
  const cur=['Memorize','Strengthen','Seal','Revise'].indexOf(h.t);
  const cyH=h.cy?`<div class="hcy"><span class="hcb">${h.cy.b}</span><div class="hcr ${h.cy.d.length>4?'sm':''}">${h.cy.d.map(q=>`<div><small>${q[0]}</small>${q[1]?`<b>${q[1]}</b>`:''}</div>`).join('')}${h.cy.loop?'<div class="lp"><b>↻</b></div>':''}</div>${h.cy.cap?`<p class="hcc">${h.cy.cap}</p>`:''}</div>`:'';
  const body=h.all?helpAll():`<p class="hs-why">${h.why}</p>${h.fl!=null?`<div class="flwc">${flowChart(h.fl)}</div><p class="flcap">Days in this chart count from the day you memorize.</p>`:cyH}${h.lead?`<p>${h.lead}</p>`:''}${h.steps?`<ol class="hs-ol">${h.steps.map(x=>`<li>${x}</li>`).join('')}</ol>`:''}${h.list?`<ul class="hs-ul">${h.list.map(x=>`<li>${x}</li>`).join('')}</ul>`:''}${h.next?`<p class="hs-next"><b>Next:</b> ${h.next}</p>`:''}${(h.notes||[]).map(x=>`<p class="hs-note">${x}</p>`).join('')}${h.tip?`<p class="tip">${/^<b>/.test(h.tip)?'':'<b>Tip:</b> '}${h.tip}</p>`:''}`;
  return `<div id="help" data-act="helpClose"><div class="sheet ${h.sk?'hsc':''}" ${h.sk?`style="--hc:var(--s-${h.sk});--hb:var(--b-${h.sk})"`:''} role="dialog" aria-modal="true" aria-label="${esc(h.t)}" data-stop="1"><div class="sh-h"><h2>${h.sk?`<span class="hs-n">${h.step}</span>`:''}${h.t}</h2><button class="mini" data-act="helpClose" aria-label="Close">✕</button></div>${body}</div></div>`}
function P0(){return plan()}
/* First run: where to start, what is already known, how much a day. Then Today. */
function needsSetup(){return !DEMO&&!LOST&&!S.setupSeen&&!S.lessons.length&&(!!ui.ob||!(S.settings.priorTo>0))}
function amtTime(k){const m=Math.round(604/amtPages(k)/30.4);return m>=12?'about '+Math.floor(m/12)+' year'+(m>=24?'s':'')+(m%12?' '+(m%12)+' months':''):'about '+m+' months'}
function vSetup(){const st=S.settings,n=Math.min(3,ui.ob||1),F=fwd(),amt=normAmt(st.ppd);
  const opt=(a,v,on,t,sub)=>`<button class="ob-o ${on?'on':''}" data-act="${a}" data-v="${v}" aria-pressed="${on}"><b>${t}</b><span>${sub}</span></button>`;
  const nav=(label,a)=>`<div class="ob-n">${n>1?`<button class="btn" data-act="obGo" data-v="${n-1}">Back</button>`:''}<button class="btn pri" data-act="${a}" data-v="${n+1}">${label}</button></div>`;
  const k=`<div class="ob-k">Question ${n} of 3</div>`;
  if(n===1)return `<section class="ob">${k}<h2>Where do you want to start?</h2><p>You memorize one surah after another from here. You can change this later in Settings.</p>${opt('obDir','nas',!F,'From An-Nas','The short surahs at the end of the mushaf first. Most people start here.')}${opt('obDir','baqarah',F,'From Al-Baqarah','From the beginning of the mushaf.')}${nav('Continue','obGo')}</section>`;
  if(n===2){const ns=SURAHS.map((x,i)=>i+1);const opts=[`<option value="0">${F?'Only Al-Fatihah':'Nothing yet'}</option>`].concat((F?ns.slice(1):ns.reverse()).map(q=>`<option value="${q}" ${st.priorTo===q?'selected':''}>${F?'Al-Fatihah':'An-Nas'} to ${esc(SURAHS[q-1][0])}</option>`)).join('');
    return `<section class="ob">${k}<h2>What have you already memorized?</h2><p>Choose the last surah you know, counting from ${F?'Al-Fatihah':'An-Nas'}. The app puts what you know into daily revision and starts you on the next surah.</p><select id="set-priorTo" data-set="priorTo" aria-label="Memorized so far">${opts}</select><p style="margin-top:4px">Know only part of the next surah? You can add those pages later in Settings → Already memorized.</p>${nav('Continue','obGo')}</section>`}
  if(n===3)return `<section class="ob">${k}<h2>How much will you memorize each day?</h2><p>Start small. You can change it any day.</p><div class="ob-g">${[['quarter','¼ page (3–4 lines)'],['third','⅓ page (5 lines)'],['half','½ page (7–8 lines)'],['1','1 page (15 lines)']].map(([v,t])=>opt('obAmt',v,amt===v,t,'Whole Quran in '+amtTime(v))).join('')}</div><select id="set-ppd" data-set="ppd" aria-label="Another amount">${amtList(amt).map(v=>`<option value="${v}" ${amt===v?'selected':''}>${['quarter','third','half','1'].includes(v)?'':'Another amount: '}${amtOpt(v)} a day</option>`).join('')}</select>${nav('Start','obDone')}</section>`;
  return ''}
function vToday(){
  const s=status();
  if(needsSetup())return vSetup();
  const L=todaySteps(s);let h=hiwCard();
  const lockNow=s.locked&&!s.tp.done&&!s.paused;
  const on=L.filter(x=>x.st!=='empty'),nd=on.filter(x=>x.st==='done').length;
  if(s.paused)h+=`<div class="pz"><div><b>Memorize is paused</b><span>Strengthen, Seal and Revise continue</span></div><button class="rs" data-act="pauseTog">Resume</button></div>`;
  const cur=lockNow?L[1]:L.find(x=>x.now),wkDue=!cur?wkItems().filter(x=>!x.doneToday):[];
  if(lockNow)h+=`<div class="pz"><div><b>Memorize is waiting</b><span>Finish yesterday’s Strengthen first</span></div></div>`;
  else if(!cur&&!wkDue.length){const tm=fromKey(TODAY());tm.setDate(tm.getDate()+1);const T=todaySteps(status(dk(tm))).filter(x=>x.st!=='empty');
    h+=`<section class="crd fin"><span class="fck" aria-hidden="true">✓</span><h3>All done for today</h3><p>See you tomorrow, in sha Allah.</p>${T.length?`<div class="tmr2"><b>Tomorrow</b>${T.map(x=>`<div><span>${esc(x.t)}</span><span>${stepDetail(x,status(dk(tm)))}</span></div>`).join('')}</div>`:''}</section>`}
    const cls=x=>{const off=x.st==='empty'||(x.n===1&&(s.paused||x.lock));return x.st==='done'?'dn':off?'off':x.now&&!lockNow||(lockNow&&x.n===2)?'now due':'due'};
  h+=todaySimple(L,s,cls);
  {const W=wkItems(TODAY(),true);if(W.length){const due=W.filter(x=>!x.pending&&!x.doneToday);const txt=due.length===1?'Page '+due[0].p+' · '+due[0].target+' times':due.length?due.length+' pages today':W.some(x=>!x.pending)?'Done':'From tomorrow';
    var wkH=`<button class="wkq ${due.length?'due':''}" data-act="tab" data-v="weak"><span class="av">${FLAGSVG}</span><span class="tx"><b>Weak pages</b><em>${txt}</em></span><span class="chev" aria-hidden="true">›</span></button>`}}
  if(typeof wkH!=='undefined')h+=wkH;
  {const dk=(cur?`<button class="go tgo" data-act="tab" data-v="${cur.tab}">${cur.f>0?'Continue':'Start'} · ${cur.t} ›</button>`:wkDue.length?`<button class="go tgo" data-act="tab" data-v="weak">${wkDue.some(x=>x.count)?'Continue':'Start'} · Weak pages ›</button>`:'');if(dk)h+=`<div class="tdock">${dk}</div>`}
  return h;
}

/* v120: "How it works" — the four steps at the top of Today; "?" opens what you do on which days. */
function hiwCard(){return `<button class="hiw hmin" data-act="help" data-v="all"><span class="hh"><h2>How it works</h2><span class="hq" aria-hidden="true"><span class="qm">?</span></span></span></button>`}
/* Shown when a step is finished: what was done and where those pages go next. */
function doneCard(t,p){return `<section class="fincard"><span class="fck" aria-hidden="true">✓</span><h2>${t}</h2><p>${p}</p></section>`}
function movesTo(L,to,when){const tx=l=>PT(l.pages,l.lines).replace(/<[^>]+>/g,'').replace(' Line',' · Line');
  return L.length<3?L.map(l=>`${tx(l)} moves to <b>${to}</b>${when}`).join('<br>'):`${L.length} ${L.some(l=>l.lines)?'portions':'pages'} move to <b>${to}</b>${when}`}
function vMemorize(){
  const s=status(),st=s.st,t=s.t,pz=!!(S.pause&&S.pause.on);let h='';
  const ttl=topCard('Memorize','new',0,0,'','','',1);
  if(s.paused)return ttl+`<section class="card"><div class="card-h"><h2>Paused</h2>${chipFor('rest','Paused')}</div><p class="muted" style="margin:0">Your next page is p. ${lessonLabel({pages:s.tp.pages,lines:s.tp.lines,keys:s.tp.keys})} · ${esc(pageMeta(s.tp.pages[0]))}. It will be waiting when you resume.</p><div class="row"><button class="btn pri" data-act="pauseTog">Resume Memorize</button></div></section>`;
  if(s.tp.done){const l=s.tp.lesson,dl=mzToday();
    h+=mzHead({pages:l.pages,lines:l.lines,keys:l.keys,date:t,dn:1},st,false)+((ui.fold||{}).mz&&dl.length<2?l.pages.map(q=>mzCounter(q,st,l.pages.length>1)).join(''):dl.length>1?doneCard(dl.length+' portions memorized',`They move to <b>${(st.ladder||[]).length?'Strengthen':'Seal'}</b> tomorrow`):doneCard((l.pages.length>1?'Pages ':'Page ')+range(l.pages)+' memorized',(l.lines&&l.pages.length===1&&!(l.lines[0]<=1&&l.lines[1]>=PL(l.pages[0]))?`Lines ${l.lines[0]}–${l.lines[1]} move`:l.pages.length>1?'Move':'Moves')+` to <b>${(st.ladder||[]).length?'Strengthen':'Seal'}</b> tomorrow`));
    const ahead=S.lessons.filter(x=>x.date>t);
    if(ahead.length)h+=`<p class="small muted" style="margin:0">Done ahead: ${ahead.map(x=>esc(dayName(x.date))+' (p. '+lessonLabel(x)+')').join(', ')}.</p>`;
  }else if(s.tp.finished){
    h+=ttl+`<section class="card"><h2>All 604 pages memorized</h2><p class="muted">Keep up Seal and Revise. The program’s mastery course (3–4 pages a day) is the next step.</p></section>`;
  }else if(s.locked){
    h+=ttl+`<section class="card"><div class="card-h"><h2>Today’s portion</h2>${chipFor('rest','Waiting')}</div><p class="muted" style="margin:0">Next: p. ${lessonLabel({pages:s.tp.pages,lines:s.tp.lines,keys:s.tp.keys})}. You missed a day, so finish the late repetitions in Strengthen first. You can turn this off in Settings → Catch up first.</p><div class="row"><button class="btn pri" data-act="tab" data-v="recent">Go to Strengthen</button></div></section>`;
  }else{
    h+=workBlock({...s.tp,date:t},st);
  }
  return h;
}
function pgGlyph(ln,n,g){n=n||15;let r='';for(let i=1;i<=n;i++){const on=ln&&i>=ln[0]&&i<=ln[1];r+=`<rect x="3" y="${2+i*1.6}" width="12" height="0.9" rx=".45" class="${g===i?'g':on?'on':''}"/>`}return `<svg class="pgl" viewBox="0 0 18 ${n*1.6+5}" aria-hidden="true"><rect x=".6" y=".6" width="16.8" height="${n*1.6+3.8}" rx="2" class="fr"/>${r}</svg>`}
/* One plain line under each step's name. Numbers come from Settings. */
function stepSub(k){const r=dayOneReps(),tm=n=>n+(n===1?' time':' times');
  const days=a=>a.map((c,i)=>`${tm(c)} on day ${i+1}`).join(', then ');
  if(k==='new')return r?`Memorize a new portion, then recite it from memory ${tm(r)}.`:'Memorize a new portion, then recite it from memory.';
  if(k==='recent')return (`Recite from memory ${pageLadder().map((c,i)=>`${tm(c)} on day ${i+1}`).join(', then ')}.`);
  if(k==='short')return (sealDays()===1?'Recite each portion from memory once.':`Recite each portion from memory once a day for ${sealDays()} days.`);
  if(k==='long'){const c=plan().cyc;return (c>1?`Review all your memorized pages every ${c} days.`:'Review all your memorized pages every day.')}
  if(k==='weak')return (`Recite from memory ${days(weakLadder())}.`);
  return ''}
function topCard(t,k,done,total,act,right,extra,cmp){const N={new:1,recent:2,short:3,long:4}[k];
  const sk={new:'memorize',recent:'recent',short:'connection',long:'revision',weak:'weak'}[k],sub=stepSub(k);
  const ttl=k==='new'&&total<2?'Today’s portion':'Today’s '+(k==='new'?'portion':unit(sk,status()))+'s',cnt=total>0?` · <b>${done} of ${total}</b>`:'';
  const add=(k==='new'?addLink('new'):k==='recent'?addLink('lock'):k==='short'?addLink('recent'):k==='long'&&total>0?addLink('full'):k==='weak'?weakAddLink():'').replace('>+ Add pages<','>+ Add<');
  const a=total>0?(act||'').replace('>Mark all<','>✓ Mark all done<'):'';
  return `<section class="bnd" ${sk?`data-s="${sk}"`:''} style="${sk?`--band:var(--b-${sk})`:''}"><span class="bn">${N||FLAGSVG}</span><div class="bt"><h1>${t}</h1>${sub?`<p>${sub}</p>`:''}</div><button class="qbtn" data-act="help" data-v="${k}" aria-label="How ${esc(t)} works">?</button></section>${extra||right?`<div class="xsub">${extra||''}${right?`<p class="xr">${right}</p>`:''}</div>`:''}<div class="ash"><h2>${ttl}${cnt}</h2><div class="acts">${add}${a}</div></div>`}
function strOrder(R){return R.slice().sort((a,b)=>b.target-a.target||Math.min(...a.l.pages)-Math.min(...b.l.pages)||((a.l.lines||[0])[0]-(b.l.lines||[0])[0]))}
function wkOrder(W){return W.slice().sort((a,b)=>b.target-a.target||a.p-b.p)}
function vRecent(){const s=status();
  let h=topCard('Strengthen','recent',s.rp.filter(x=>x.doneToday).length,s.rp.length,s.rp.length?`<button class="all" data-act="recentAll">${s.rp.every(x=>x.doneToday)?'Clear all':'Mark all'}</button>`:'','','',1);
  if(!s.rp.length)return h+`<section class="card"><div class="empty">Nothing to strengthen today.</div></section>`;
  const R=strOrder(s.rp);
  const sur=x=>pgName(x.l.pages[0],lnOf(x),x.l.keys&&x.l.keys[0]);
  const lnOf=x=>x.tr.kind==='part'?x.l.lines||null:null,jnOf=x=>x.tr.kind==='part'?joinLines(x.l):null;
  const when=x=>{const n=x.k+1;return 'Memorized '+(n===1?'yesterday':n+' days ago')+(x.k>=x.tr.lad.length-1&&x.tr.lad.length>1?' · last time':'')+(x.late?' · late':'')};
  const pgT=x=>PT(x.l.pages,lnOf(x));
  const sv=(ui.fold||{}).str?R:R.filter(x=>!x.doneToday),cur=sv.find(x=>x.key===ui.strOpen)||sv.find(x=>!x.doneToday)||sv[0];
  h+=foldList('str',R,x=>x.doneToday,x=>{const xl=x.l,xp=xl.pages[0],xln=lnOf(x);return pRow({gl:xln||[1,PL(xp)],pl:PL(xp),t:pgT(x),sub:x.doneToday&&x.k+1>=x.tr.lad.length?'<b class="dy grad">Moves to Seal tomorrow</b>':SN(sur(x)),j:{g:1,i:x.k+1,done:x.doneToday,k:'s'+x.key,from:jnOf(x)&&jnOf(x)[0]<x.l.lines[0]?jnOf(x)[0]:0},sel:R.length>1&&x!==cur?`data-act="strOpen" data-k="${x.key}" aria-pressed="false"`:`data-act="jTog" data-k="s${x.key}" aria-expanded="${ui.jOpen==='s'+x.key}"`,on:R.length>1&&x===cur,end:mvIcon(xp,jnOf(x),'y:'+x.key)+misBtn(xl.pages),right:rgBtn(x.count,x.target,x.doneToday,`data-act="yFill" data-k="${x.key}"`,(x.doneToday?'Undo page ':'Mark page ')+range(xl.pages)+' done'),dn:x.doneToday})});
  if(!(ui.fold||{}).str&&R.every(x=>x.doneToday)){const mv=R.filter(x=>x.k+1>=x.tr.lad.length).map(x=>({pages:x.l.pages,lines:lnOf(x)||x.l.lines}));
    h+=doneCard('Strengthen done for today',mv.length?movesTo(mv,'Seal',' tomorrow'):(R.length>1?'These '+unit('recent',s)+'s stay':'This '+unit('recent',s)+' stays')+' in Strengthen tomorrow')}
  else if(cur){const at=`data-k="${cur.key}"`;h+=`<div class="mz-c">${bigRing(cur.doneToday?cur.target:cur.count,cur.target,`data-act="y" ${at}`)}${pmPair(`data-act="yUndo" ${at}`,`data-act="y" ${at}`,cur.count>0||cur.doneToday,!cur.doneToday)}<p class="cntg">Counting <b>${pgT(cur).replace(/<[^>]+>/g,'').replace(' Line',' · Line')}</b></p></div>`}
  return h}
function workBlock(w,st){
  let h=mzHead(w,st,true);
  const allFull=w.pages.length&&w.pages.every(p=>stepState(p,st).every(z=>z.done));
  if(!w.dn||(ui.fold||{}).mz)w.pages.forEach(p=>{h+=mzCounter(p,st,w.pages.length>1,allFull)});
  return h;
}

function vConnection(){
  const s=status(),P=s.P,lg=s.lg,t=s.t;
  const cp=[...new Set([].concat(...P.conn.map(l=>l.pages)))];
  let h=topCard('Seal','short',s.cDone,s.cTotal,P.conn.length?`<button class="all" data-act="connAll">${s.cDone===s.cTotal?'Clear all':'Mark all'}</button>`:'');
  if(!P.conn.length){h+=`<section class="card"><div class="empty">Nothing to seal today.</div></section>`;return h}
  const sorted=P.conn.slice().sort((a,b)=>Math.min(...a.pages)-Math.min(...b.pages)||((a.lines||[0])[0]-(b.lines||[0])[0]));
  h+=sealRows(sorted,P,lg);
  if(s.cDone===s.cTotal&&!(ui.fold||{}).seal){const mv=sorted.filter(l=>Math.min(P.tgt-1,ccBefore(l.n,lg))+1>=P.tgt);
    h+=doneCard('Seal done for today',mv.length?movesTo(mv,'Revise',''):(sorted.length>1?'These '+unit('connection',s)+'s stay':'This '+unit('connection',s)+' stays')+' in Seal tomorrow')}
  if(s.cDone===s.cTotal){const doneAhead=Object.keys(S.logs).filter(k=>k>t&&S.logs[k].conn&&Object.keys(S.logs[k].conn).length&&plan(k).conn.every(l=>S.logs[k].conn[l.n])).sort();
    if(doneAhead.length)h+=`<p class="small muted" style="margin:0 4px">Already done ahead: ${doneAhead.map(k=>esc(dayName(k))).join(', ')}.</p>`}
  return h;
}
function wkK(w,t){return (w.k|0)+(w.dn&&w.dn<t?1:0)}
function wkItems(t=TODAY(),all){const lad=weakLadder();return Object.keys(S.wk).map(Number).sort((a,b)=>a-b).map(p=>{const w=S.wk[p],k=wkK(w,t);if(k>=lad.length)return null;if(w.since&&w.since>=t)return all?{p,k:0,target:lad[0],count:0,doneToday:false,pending:true}:null;const dn=w.dn===t,target=lad[k];return{p,k,target,doneToday:dn,count:dn?target:(w.cd===t?Math.min(w.c|0,target):0)}}).filter(Boolean)}
function wkPrune(){const t=TODAY(),n=weakLadder().length;Object.keys(S.wk).forEach(p=>{if(wkK(S.wk[p],t)>=n){delete S.wk[p]}})}
function misBtn(ps){const on=ps.some(q=>S.wk[q]);return `<button class="mis ${on?'on':''}" data-act="mis" data-ps="${ps.join(',')}" aria-pressed="${on}" aria-label="${on?'Weak · tap to remove':'Mark weak'}" title="${on?'Weak':'Mark weak'}">${FLAGSVG}</button>`}
function dayName(k){const tm=fromKey(TODAY());tm.setDate(tm.getDate()+1);return k===dk(tm)?'tomorrow':fmt(fromKey(k),{weekday:'long'})}
function cap(x){return x.charAt(0).toUpperCase()+x.slice(1)}
function vRevision(){
  const s=status(),P=s.P,t=s.t;
  const dayTxt=P.nParts>1?'Day '+(s.rDone?Math.max(1,P.partNo-1):P.partNo)+' of '+P.nParts:'';
  let h='';
  if(!P.old.length){h+=topCard('Revise','long',0,0)+`<section class="card"><div class="empty">No pages to revise yet.</div><div class="row" style="justify-content:center"><button class="btn" data-act="addOpen" data-v="full">Add pages you already know</button></div></section>`;return h}
  const top=S.revStack[S.revStack.length-1];const canUndo=top&&(top.date>=t||top.doneOn===t);
  if(s.rDone){const lp=revDoneToday(t);
    h+=topCard('Revise','long',lp.length,lp.length,canUndo?`<button class="all" data-act="revClear">Clear all</button>`:'',dayTxt,cycleBar(P,true))+(lp.length?foldList('revD',lp,()=>true,q=>{const ol=P.oln.get(q)||null;return pRow({gl:ol||[1,PL(q)],pl:PL(q),t:PT([q],ol),sub:SN(pgName(q,ol)),end:mvIcon(q,ol)+misBtn([q]),right:canUndo?tkBtn(true,`data-act="revClear" data-p="${q}"`,'Undo page '+q):'',dn:true})}):'');
    if(lp.length&&!(ui.fold||{}).revD&&!ui.ahead)h+=doneCard('Revise done for today',P.nParts>1?(P.partNo===1?'You’ve revised every page. ':'')+`<b>Day ${P.partNo} of ${P.nParts}</b> is tomorrow`:'Every page comes back tomorrow');
  }else{
    const all=P.portion.every(p=>S.revTicks[p]);
    h+=topCard('Revise','long',s.rChk,P.portion.length,`<button class="all" data-act="revAll">${all?'Clear all':'Mark all'}</button>`,dayTxt,cycleBar(P,false,P.portion.length?s.rChk/P.portion.length:0))+revRows(P.portion,P);
  }
  if(s.rDone&&P.ahead.length&&!overdue(s)){
    const nm='part '+P.partNo+' of '+P.nParts;
    if(!ui.ahead)h+=`<button class="lnk" data-act="revAheadOpen">Want to get ahead? Do ${esc(nm)} now ›</button>`;
    else h+=`<section class="card"><div class="card-h"><div><div class="label">Optional · get ahead</div><h2>${cap(nm)}</h2></div></div><p class="small muted" style="margin:0 0 4px">Pages ${range(P.ahead)}. Tomorrow you still do a part as usual.</p>${revRows(P.ahead,P,'revA')}<div class="row"><button class="btn pri" data-act="revAheadFinish">Finish ${esc(nm)}</button><button class="btn" data-act="revAheadClose">Cancel</button></div></section>`;
  }
  return h;
}
/* ---------- Where a page is on its way: Memorize, Strengthen, Seal, Revise ----------
   j = {g: step 0-2, i: day within that step (from 1), done: today's recitation finished, k: id for opening the details} */
/* "Day 1 of 2": the day within the step, worded the same on every row, in the details and in the Add sheet. */
function dayOf(i,n){return 'Day '+i+' of '+n}
function jDay(j){return dayOf(j.i,j.g===0?1:j.g===1?pageLadder().length:sealDays())}
function jStrip(j){const n=[1,pageLadder().length,sealDays(),1],cap=[1,6,10,1],K=['memorize','recent','connection','revision'];
  return `<span class="jst" aria-hidden="true">${n.map((len,g)=>{const c=Math.min(len,cap[g]);if(!c)return '';const at=j.g===g?Math.ceil(j.i/len*c):j.g>g?c+1:0;
    return `<span style="flex:${c};--c:var(--b-${K[g]})">${Array.from({length:c},(_,i)=>`<i class="${i+1<at?'p':i+1===at?(j.done?'t dn':'t'):''}"></i>`).join('')}</span>`}).join('')}</span>`}
function jMore(j){if(ui.jOpen!==j.k)return '';const L=pageLadder(),tg=sealDays(),dl=n=>n+(n===1?' day':' days'),tm=n=>n+(n===1?' time':' times');
  const nx=j.g===0?(L.length?`Strengthen tomorrow, ${tm(L[0])}.`:'Seal tomorrow, once a day.'):j.g===1?(j.i<L.length?`${tm(L[j.i])} tomorrow${j.i+1===L.length?', then Seal':''}.`:'Seal from tomorrow, once a day.'):j.i<tg?`${tg-j.i} more ${tg-j.i===1?'day':'days'} in Seal, then Revise.`:'Moves to Revise.';
  const bx=[['memorize','Memorize',jDay({g:0,i:1})],['recent','Strengthen',j.g===1?jDay(j):dl(L.length)],['connection','Seal',j.g===2?jDay(j):dl(tg)],['revision','Revise','Ongoing']].filter((q,i)=>i!==1||L.length||j.g===1);
  const G={memorize:0,recent:1,connection:2,revision:3};
  return `<div class="jd">${jStrip(j)}<div class="jbs">${bx.map(q=>{const g=G[q[0]];return `<div class="${g>j.g?'off':g===j.g?'cur':''}" style="--c:var(--b-${q[0]})"><b>${q[1]}</b><span>${g<j.g?'✓ Done':q[2]}</span></div>`}).join('')}</div>${j.from?`<p><b>Tip:</b> Start from line ${j.from} so it joins the part before it.</p>`:''}<p><b>Next:</b> ${nx}</p></div>`}
function pRow(o){const T=o.sel?'button':'span';let mv='';const end=(o.end||'').replace(/<button class="mini mvi" ([^>]*)>[\s\S]*?<\/button>/,(m,a)=>{mv=a;return ''}),g=mv?`<button class="mvg mvv" ${mv}>${pgGlyph(o.gl,o.pl)}<small>View</small></button>`:`<span class="mvg">${pgGlyph(o.gl,o.pl)}</span>`;
  const ta=o.sel||'';
  return `<div class="pr2 ${o.dn?'dn':''} ${o.on?'on':''} ${o.big?'big':''} ${o.sel?'sel':''}" ${o.sel&&!o.on?o.sel.replace(/aria-pressed="[^"]*"/,''):''}>${g}<${T} class="pr2-t" ${ta}><b>${o.t}</b><em>${o.dn?'<span class="dnw">Done</span> · ':''}${o.sub}</em>${o.j||o.dy?`<span class="dyl">${o.dy||jDay(o.j)}${/jTog/.test(o.sel||'')?` <i aria-hidden="true">${ui.jOpen===o.j.k?'▴':'▾'}</i>`:''}</span>`:''}</${T}><span class="pr2-e">${end}</span>${o.right||''}</div>${o.j?jMore(o.j):''}`}
function rgBtn(v,of,on,act,lbl){if(on)return tkBtn(on,act,lbl);const r=17,C=2*Math.PI*r,f=on?1:Math.min(1,v/Math.max(1,of));return `<button class="tk2 rgb ${on?'on':''}" ${act} aria-label="${lbl}"><svg viewBox="0 0 36 36" aria-hidden="true"><circle class="bg" cx="18" cy="18" r="${r}"/>${f>0?`<circle class="fg" cx="18" cy="18" r="${r}" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${(C*(1-f)).toFixed(1)}" transform="rotate(-90 18 18)"/>`:''}</svg><b>${on?'✓':v}</b></button>`}
function tkBtn(on,act,lbl){return `<button class="tk2 ${on?'on':''}" ${act} aria-label="${lbl}">✓</button>`}
function sealRows(sorted,P,lg){const tg=P.tgt;
  const row=l=>{const p=Math.min(...l.pages),on=!!lg.conn[l.n],d=Math.min(tg-1,ccBefore(l.n,lg))+1;
    return pRow({gl:l.lines||[1,PL(p)],pl:PL(p),t:PT(l.pages,l.lines),sub:(on&&d>=tg?'<b class="dy grad">Seal complete · Moves to Revise</b>':SN(pgName(p,l.lines,l.keys&&l.keys[0]))),j:{g:2,i:d,done:on,k:'c'+l.n},sel:`data-act="jTog" data-k="c${l.n}" aria-expanded="${ui.jOpen==='c'+l.n}"`,end:misBtn(l.pages)+mvIcon(p,l.lines||null,'c:'+l.n),right:tkBtn(on,`data-act="conn" data-n="${l.n}"`,'Mark page '+range(l.pages)+' recited'),dn:on})};
  return foldList('seal',sorted,l=>!!lg.conn[l.n],row)}
/* Page list where finished pages fold into one "✓ N done" line at the top (tap to show/hide). */
function foldList(key,items,isDone,row){const done=items.filter(isDone),open=items.filter(x=>!isDone(x)),O=ui.fold||{},show=!!O[key];
  const head=done.length?`<button class="fold" data-act="foldTog" data-v="${key}" aria-expanded="${show}"><b class="gk">✓</b><span>${done.length} done</span><i>${show?'Hide ▴':'Show ▾'}</i></button>`:'';
  return `<div class="prl">${head}${show?done.map(row).join(''):''}${open.map(row).join('')}</div>`}
function revRows(ps,P,key='rev'){return foldList(key,ps,p=>!!S.revTicks[p],p=>{const ol=P.oln.get(p)||null,on=!!S.revTicks[p];return pRow({gl:ol||[1,PL(p)],pl:PL(p),t:PT([p],ol),sub:SN(pgName(p,ol)),end:mvIcon(p,ol,'r:'+p)+misBtn([p]),right:tkBtn(on,`data-act="revChk" data-p="${p}"`,'Mark page '+p+' recited'),dn:on})})}
function vProgress(){
  const P=plan(),mem=memorizedSet(),tp=todaysPages();
  const fresh=new Set([...[].concat(...P.recent.map(x=>x.l.pages)),...(tp.done?tp.pages:[])]);
  const half=x=>{const w=Math.floor(x+1e-9),f=x-w;return f>=.75?String(w+1):f>=.25?(w?w:'')+'½':String(w)};
  const amt=l=>l.lines?(l.lines[1]-l.lines[0]+1)/PL(l.pages[0]):l.pages.length;
  const mo=TODAY().slice(0,7),month=S.lessons.filter(l=>!l.manual&&l.date&&l.date.slice(0,7)===mo).reduce((a,l)=>a+amt(l),0);
  /* when each juz comes up in the current revision cycle */
  const R=P.R,partOf=new Map();(R.parts||[]).forEach((c,i)=>c.forEach(q=>{if(!partOf.has(q))partOf.set(q,i)}));
  const revTxt=(a,b)=>{let mn=1e9,any=false,allDone=true;for(let q=a;q<=b;q++){if(!partOf.has(q))continue;any=true;const i=partOf.get(q);if(i>=R.done){allDone=false;mn=Math.min(mn,i-R.done)}}if(!any)return null;if(allDone)return['Revised this cycle',''];if(mn===0)return[P.rDone?'Revised today':'Revise today',P.rDone?'':'due'];return[mn===1?'Revise tomorrow':'Revise in '+mn+' days','']};
  let full=0;const JZ=[];for(let j=0;j<30;j++){const a=JUZ[j],b=j<29?JUZ[j+1]-1:TOTAL;let m=0;for(let q=a;q<=b;q++)if(mem.has(q))m++;const n=b-a+1;if(m===n)full++;if(m>0){const rv=m<n?['Memorizing · '+m+'/'+n,'']:(revTxt(a,b)||['✓','']);JZ.push(`<div class="jzr ${m===n?'full':''}"><span>Juz ${j+1}</span><div class="bar"><i style="width:${(100*m/n).toFixed(1)}%"></i></div><em class="${rv[1]}">${rv[0]}</em></div>`)}}
  if(!fwd())JZ.reverse();const jz=JZ.join('');
  const pct=mem.size/TOTAL,r=32,C=2*Math.PI*r;
  let h=`<section class="bnd pgb" style="--band:#144234"><span class="bn">★</span><div class="bt"><h1>Progress</h1><p>Your hifz so far</p></div></section>`;
  h+=`<section class="card pg1"><div class="pgr"><svg viewBox="0 0 76 76" aria-hidden="true"><circle class="bg" cx="38" cy="38" r="${r}"/>${pct>0?`<circle class="fg" cx="38" cy="38" r="${r}" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${(C*(1-pct)).toFixed(1)}" transform="rotate(-90 38 38)"/>`:''}<text x="38" y="44" text-anchor="middle">${Math.round(100*pct)}%</text></svg><div><b class="num">${mem.size}</b> <span>of ${TOTAL} pages</span><br><span>${projection()==='Complete'?'<b>All pages memorized</b>':'Finish around <b>'+projection()+'</b>'}</span></div></div>
  <div class="pgs"><div><b>${full}</b>juz complete</div><div><b>${TOTAL-mem.size}</b>pages to go</div><div class="mo"><b>${half(month)} page${month>0&&month<=1?'':'s'}</b>this month</div></div></section>`;
  const at=new Map();P.old.forEach(q=>at.set(q,'R'));P.conn.forEach(l=>l.pages.forEach(q=>at.set(q,'C')));P.recent.forEach(x=>x.l.pages.forEach(q=>at.set(q,'S')));const nIn=k=>[...at.values()].filter(v=>v===k).length,nM=tp.pages&&!tp.done?tp.pages.filter(q=>!at.has(q)).length:0,nS=nIn('S'),nC=nIn('C'),nR=nIn('R');
  if(nM+nS+nC+nR)h+=`<div class="ash"><h2>Where your pages are today</h2></div><section class="card pgw"><div class="stk">${[[nM,'memorize'],[nS,'recent'],[nC,'connection'],[nR,'revision']].filter(x=>x[0]).map(x=>`<i style="flex:${x[0]};background:var(--b-${x[1]})"></i>`).join('')}</div><div class="lg">${[[nM,'memorize','Memorize'],[nS,'recent','Strengthen'],[nC,'connection','Seal'],[nR,'revision','Revise']].filter(x=>x[0]).map(x=>`<span><i style="background:var(--b-${x[1]})"></i>${x[2]} ${x[0]}</span>`).join('')}</div></section>`;
  h+=`<div class="ash"><h2>By juz</h2><div class="acts"><button data-act="gridTog">${ui.grid?'Hide pages':'All pages'}</button></div></div><section class="card">${jz?`<div class="jzl">${jz}</div>`:'<div class="empty">Nothing memorized yet.</div>'}</section>`;
  if(ui.grid){let rows='';for(let j=0;j<30;j++){const a=JUZ[j],b=j<29?JUZ[j+1]-1:TOTAL;let c='';for(let q=a;q<=b;q++){const cls=fresh.has(q)?'new':mem.has(q)?'conn':'';c+=`<span class="cell ${cls} ${S.wk[q]?'weak w3':''}" title="p. ${q} · ${esc(surahOf(q))}"></span>`}rows+=`<div class="juz"><span class="jl num">Juz ${j+1}</span><div class="cells">${c}</div></div>`}
    h+=`<section class="card"><div class="card-h"><h2>Every page</h2></div><div style="overflow-x:auto">${rows}</div><div class="legend"><span><i style="background:var(--c-conn)"></i>Memorized</span><span><i style="background:var(--c-new)"></i>Learning</span><span><i style="background:var(--c-none)"></i>Not yet</span><span><i class="cell weak w3" style="display:inline-block"></i>Weak</span></div></section>`}
  /* portions still on their way to Revise */
  const tag=l=>`<span>${Math.min(...l.pages)}${l.lines?' · L'+l.lines[0]+'–'+l.lines[1]:''}</span>`;
  const lanes=[['memorize','Memorize',tp.pages&&tp.pages.length&&!tp.done?[tp]:[]],['recent','Strengthen',P.recent.map(x=>x.l)],['connection','Seal',P.conn]].filter(x=>x[2].length);
  if(lanes.length)h+=`<div class="ash"><h2>On their way · <b>${lanes.reduce((a,x)=>a+x[2].length,0)}</b></h2></div><section class="card pgln">${lanes.map(x=>`<div class="pln" style="--k:var(--b-${x[0]})"><b>${x[1]}</b><div class="pp">${x[2].slice(0,6).map(tag).join('')}${x[2].length>6?`<span>+${x[2].length-6}</span>`:''}</div></div>`).join('')}${P.graduating?`<p class="pgn">${P.graduating} move${P.graduating===1?'s':''} to Revise tomorrow</p>`:''}</section>`;
  const recent=S.lessons.filter(l=>!l.manual).slice(-6).reverse();
  h+=`<div class="ash"><h2>Recently memorized</h2></div>${recent.length?`<div class="prl">${recent.map(l=>{const q=Math.min(...l.pages);return pRow({gl:l.lines||[1,PL(q)],pl:PL(q),t:PT(l.pages,l.lines),sub:SN(pgName(q,l.lines,l.keys&&l.keys[0]))+' · Juz '+juzOf(q),end:mvIcon(q,l.lines)+`<span class="rdt">${fmt(fromKey(l.date),{month:'short',day:'numeric'})}</span>`})}).join('')}</div>`:'<section class="card"><div class="empty">Pages you memorize appear here.</div></section>'}`;
  const nw=Object.keys(S.wk||{}).length;
  if(nw)h+=`<button class="wkq ${nw?'due':''}" data-act="tab" data-v="weak"><span class="av">${FLAGSVG}</span><span class="tx"><b>Weak pages</b><em>${nw} active</em></span><span class="chev" aria-hidden="true">›</span></button>`;
  return h;
}
function priorFields(st){
  const F=fwd(),ns=SURAHS.map((x,i)=>i+1);const opts=['<option value="0">Nothing yet</option>'].concat((F?ns:ns.reverse()).map(n=>`<option value="${n}" ${st.priorTo===n?'selected':''}>${F?'Al-Fatiha':'An-Nas'} → ${esc(SURAHS[n-1][0])}</option>`)).join('');
  let nx=st.priorTo+(F?1:-1);while(nx>=1&&nx<=114&&!surahBlock(nx).length)nx+=F?1:-1;
  const blk=st.priorTo>=1&&nx>=1&&nx<=114?surahBlock(nx):[];
  const part=blk.length>1?`<div class="field"><div class="fl"><b>Plus pages of ${esc(SURAHS[nx-1][0])}</b><span>Counted from its start · ${blk.length} pages</span></div><span class="nctl"><button class="nb" data-act="nudge" data-for="set-priorPart" data-d="-1" aria-label="One less">−</button><label><input type="number" id="set-priorPart" data-set="priorPart" min="0" max="${blk.length-1}" value="${st.priorPart||0}" inputmode="numeric"></label><button class="nb" data-act="nudge" data-for="set-priorPart" data-d="1" aria-label="One more">+</button></span></div>`:'';
  const tp=todaysPages();const np=tp.done?null:tp.pages[0];const nk=tp.keys&&tp.keys[0];
  return `<div class="field full"><div class="fl"><b>Surahs memorized</b><span>Counting from ${F?'Al-Fatiha':'An-Nas'}</span></div><select id="set-priorTo" data-set="priorTo" style="width:100%">${opts}</select></div>
   ${part}
   ${(()=>{const toks=(st.prior||'').split(/[,\s]+/).filter(t=>/^\d+([-–]\d+)?$/.test(t));return toks.length?`<div class="field full"><div class="fl"><b>Also added</b><span>Pages added on their own, e.g. with + Add in Revise. They count as memorized.</span></div><div class="xtra">${toks.map(t=>`<span class="xchip">p. ${t.replace('-','–')}<button data-act="priorRm" data-v="${t}" aria-label="Remove page ${t}">×</button></span>`).join('')}</div></div>`:''})()}
   ${(()=>{if(!np||!blk.length)return '';const pf=new Set(blk.slice(0,st.priorPart||0)),ix=blk.indexOf(np),sk=(ix<0?blk:blk.slice(0,ix)).filter(q=>!pf.has(q));const L=S.lessons.filter(l=>l.pages.some(q=>sk.includes(q)));if(!L.length)return '';
     const M=L.filter(l=>l.manual),ps=[...new Set([].concat(...L.map(l=>l.pages)))];
     return `<div class="field full"><div class="fl"><b>Already in the app</b><span>${ps.length>1?'Pages':'Page'} ${range(ps)} ${ps.length>1?'are':'is'} already being tracked, so new memorization skips ${ps.length>1?'them':'it'}.</span></div>${M.length?`<div class="xtra">${M.map(l=>`<span class="xchip">p. ${esc(range(l.pages))}${l.lines?' · L'+l.lines[0]+'–'+l.lines[1]:''} · added with + Add<button data-act="lessonRm" data-n="${l.n}" aria-label="Remove">×</button></span>`).join('')}</div>`:''}</div>`})()}
   ${np?`<p class="small muted" style="margin:2px 0 4px">Next new page: p. ${np} · ${esc(surahProgress(np,nk))}</p>`:''}`;
}
function vSettings(){
  const st=S.settings;let sec=ui.sset;
  const head=(t,intro,k)=>{const N={new:1,recent:2,short:3,long:4}[k],bk={new:'memorize',recent:'recent',short:'connection',long:'revision',weak:'weak'}[k];const up=k&&k!=='weak'?'rep':'';return `<div class="sbar2"><button class="back" data-act="sset" data-v="${up}">‹ ${up?'Repetitions':'Settings'}</button></div><section class="bnd sgb" style="--band:${bk?'var(--b-'+bk+')':'#4a4f4c'}"><span class="bn">${N||(k==='weak'?FLAGSVG:'⚙')}</span><div class="bt"><h1>${t}</h1>${intro?`<p>${intro}</p>`:''}</div></section>`};
  const card=(t,body)=>`<section class="card">${t?`<div class="card-h"><h2>${t}</h2></div>`:''}${body}</section>`;
    if(sec==='start')return head('Already memorized','What you knew before using the app. It goes straight into Revise, and new memorization continues after it.')+card('',priorFields(st));
  if(sec==='steps'){const add=STEP_STD.filter(q=>!st.steps.some(z=>z.id===q[0]));
    return head('Memorize','What you do to memorize a portion, in order. A step set to 1 shows as a tick. More than 1 shows as a counter.','new')+card('',`<div class="slist">${st.steps.length?st.steps.map((z,k)=>`<div class="srow v2"><input type="text" id="step-${z.id}" data-step-label="${z.id}" value="${esc(z.label||STEP_NAMES[z.id]||'')}" aria-label="Step name"><div class="sbtns"><label class="cnt">×<input type="number" id="cnt-${z.id}" data-stepcount="${z.id}" min="1" max="500" value="${z.count}" inputmode="numeric" aria-label="How many times"></label><button class="mini" data-act="stepMove" data-id="${z.id}" data-dir="-1" ${k?'':'disabled'} aria-label="Move up">↑</button><button class="mini" data-act="stepMove" data-id="${z.id}" data-dir="1" ${k<st.steps.length-1?'':'disabled'} aria-label="Move down">↓</button><button class="mini" data-act="stepDel" data-id="${z.id}" aria-label="Remove step" ${st.steps.length<=1?'disabled':''}>✕</button></div></div>`).join(''):'<div class="empty">No steps. Add one below.</div>'}</div>`)
    +card('Add a step',`${add.length?`<div class="qadd">${add.map(q=>`<button class="flag" data-act="stepAddStd" data-id="${q[0]}">+ ${q[1]}${q[2]>1?' '+q[2]+'×':''}</button>`).join('')}</div>`:''}<div class="row" style="margin-top:0"><input type="text" id="new-step" placeholder="Your own, e.g. Recite to my teacher" class="txt"><button class="btn" data-act="stepAdd">Add</button></div>`)}
  if(sec==='full')return head('Revise','Choose which juz to revise, and where the next part starts.','long')+card('',revRange(st));
  if(sec==='look')return head('Appearance')+card('',`<div class="field"><div class="fl"><b>App theme</b></div><select id="set-theme" data-set="theme"><option value="auto" ${(st.theme||'auto')==='auto'?'selected':''}>Match my phone</option><option value="light" ${st.theme==='light'?'selected':''}>Light</option><option value="dark" ${st.theme==='dark'?'selected':''}>Dark</option></select></div><div class="field"><div class="fl"><b>Mushaf pages</b><span>Madinah mushaf · page images from the quran.com images project, as used by Quran for Android</span></div><select id="set-mvTheme" data-set="mvTheme"><option value="auto" ${(st.mvTheme||'auto')==='auto'?'selected':''}>Match the app</option><option value="light" ${st.mvTheme==='light'?'selected':''}>Light</option><option value="dark" ${st.mvTheme==='dark'?'selected':''}>Dark</option></select></div>`);
  if(sec==='demo')return head('Try a demo','Fills the app with about 2–3 weeks of sample pages so you can see how every step looks. Your own progress isn’t touched, and nothing is saved.')+card('',`<div class="row" style="margin-top:0;flex-direction:column;align-items:stretch"><button class="btn pri" data-act="demo" data-v="half">½ page a day</button><button class="btn" data-act="demo" data-v="3L">3 lines a day</button><button class="btn" data-act="demo" data-v="1">1 page a day</button></div>`);
  if(sec==='data')return head('Backup and reset','Your progress is saved on this device. Save a backup now and then so you never lose it.')+(rescueInfo()?card('Earlier progress found',`<p class="small muted" style="margin:-4px 0 10px">A copy with ${rescueInfo().pages} pages memorized was kept on this device when an update could not load it.</p><div class="row" style="margin-top:0"><button class="btn pri" data-act="rescueUse">Restore it</button></div>`):'')+card('Backup',`
   <div class="row" style="margin-top:0"><button class="btn pri" data-act="exportBk">Save a backup</button><button class="btn" data-act="importPick">Restore from backup</button><input type="file" id="importFile" accept=".json,application/json" hidden></div>
   ${ui.pendingImport?`<div class="confirm" style="margin-top:10px">Replace everything here with the backup from ${esc(ui.pendingImport.when)} (${ui.pendingImport.pages} pages memorized)?<div class="row"><button class="btn warn" data-act="importYes">Replace with backup</button><button class="btn" data-act="importNo">Cancel</button></div></div>`:''}
   ${ui.msg?`<p class="small" style="margin:10px 0 0">${esc(ui.msg)}</p>`:''}`)
   +card('Reset',`${ui.confirmReset?`<div class="confirm">Choose what to reset. Neither can be undone.<div class="row"><button class="btn" data-act="defaults">Settings only</button><button class="btn warn" data-act="resetYes">Erase everything</button><button class="btn" data-act="resetNo">Cancel</button></div><p class="small" style="margin:8px 0 0">Settings only restores the default counts and checklist and keeps your pages. Erase everything removes all progress.</p></div>`:`<div class="row" style="margin-top:0"><button class="btn warn" data-act="reset">Reset…</button></div>`}`);
  // main page: plan, then one Repetitions row (its own page), then app settings
  const item=(k,t,sub,act)=>`<button class="mrow" data-act="${act||'sset'}" data-v="${k}"><span><b>${t}</b><span>${sub}</span></span><span class="chev">›</span></button>`;
  const sw=(t,sub,on,a)=>`<button class="mrow" data-act="${a}" aria-pressed="${on}"><span><b>${t}</b><span>${sub}</span></span><span class="sw ${on?'on':''}" aria-hidden="true"></span></button>`;
  const ctl=(id,attr,val,min,max,suf)=>`<span class="nctl"><button class="nb" data-act="nudge" data-for="${id}" data-d="-1" aria-label="One less">−</button><label><input type="number" id="${id}" ${attr} min="${min}" max="${max}" value="${val}" inputmode="numeric">${suf||''}</label><button class="nb" data-act="nudge" data-for="${id}" data-d="1" aria-label="One more">+</button></span>`;
  const P=plan(),pz=!!(S.pause&&S.pause.on),cur=normAmt(st.ppd),ik=intKey(),F=fwd();
  const lad=pageLadder(),wl=weakLadder(),N=P.old.length,pp=revPpd();
  const band=(t,sub,ic)=>`<section class="bnd sgb" style="--band:#4a4f4c"><span class="bn">${ic}</span><div class="bt"><h1>${t}</h1><p>${sub}</p></div></section>`;
  if(sec==='rep'){const O=ui.repOpen||'';
    const dayRows=(arr,attr,rm,add,max)=>arr.map((c,i)=>`<div class="str"><span>Day ${i+1}</span><span class="strc">${ctl(attr+'-'+i,`data-${attr}="${i}"`,c,1,500,'×')}<button class="rmb" data-act="${rm}" data-i="${i}" ${arr.length<=1?'disabled':''} aria-label="Remove day ${i+1}">×</button></span></div>`).join('')+`<button class="addd" data-act="${add}" ${arr.length>=max?'disabled':''}>+ Add a day</button>`;
    const row=(k,key,n,t,sum,body)=>{const o=O===k;return `<div class="rpi ${o?'open':''}" style="--k:var(--b-${key})"><button class="rph" data-act="repOpen" data-v="${k}" aria-expanded="${o}"><span class="dot">${n}</span><span class="rpt"><b>${t}</b><span>${sum}</span></span><span class="chev ${o?'dw':''}">›</span></button>${o?`<div class="rpb">${body}</div>`:''}</div>`};
    const memRows=st.steps.filter(z=>z.on!==false).map(z=>`<div class="str"><span>${esc(z.label||STEP_NAMES[z.id]||'Step')}</span>${ctl('cnt-'+z.id,`data-stepcount="${z.id}"`,z.count,1,500,'×')}</div>`).join('')+`<button class="lnk stl" data-act="sset" data-v="steps">Edit memorize steps ›</button>`;
    return `<div class="sbar2"><button class="back" data-act="sset" data-v="">‹ Settings</button></div>`+band('Repetitions','Pick a level, or fine-tune a step','↻')
     +`<div class="ash"><h2>Level</h2></div><div class="seg seg2">${['light','standard','strong'].concat(ik==='custom'?['custom']:[]).map(k=>`<button class="${ik===k?'on':''}" data-act="intSet" data-v="${k}" aria-pressed="${ik===k}">${INT_N[k]}</button>`).join('')}</div>`
     +`<div class="ash"><h2>Each step</h2></div><section class="rpl">`
     +row('m','memorize','1','Memorize',dayOneReps()+'× · 1 day',memRows)
     +row('s','recent','2','Strengthen',lad.map(c=>c+'×').join(' then ')+' · '+lad.length+' day'+(lad.length===1?'':'s'),dayRows(lad,'lad','ladRm','ladAdd',7))
     +row('c','connection','3','Seal','Once a day · '+sealDays()+(sealDays()===1?' day':' days'),`<div class="str"><span>Days</span>${ctl('set-connTarget','data-set="connTarget"',st.connTarget,1,60)}</div>`)
     +row('r','revision','4','Revise',pp+' pages a day · all '+N+(revCyc(N)===1?' every day':' every '+revCyc(N)+' days'),`<div class="calc rcalc" data-n="${N}"><label><span>Pages to revise each day</span><input type="number" id="calc-ppd" data-calc="ppd" min="1" max="604" value="${pp}" inputmode="numeric"></label><span class="calc-x" aria-hidden="true">or</span><label><span>Days to revise everything</span><input type="number" id="calc-days" data-calc="days" min="1" max="604" value="${revCyc(N)}" inputmode="numeric"></label></div><p class="stn">Type either one and the other updates.</p><button class="lnk stl" data-act="sset" data-v="full">Choose which juz to revise ›</button>`)
     +row('w','weak','⚑','Weak pages',wl.map(c=>c+'×').join(' then '),dayRows(wl,'wlad','wladRm','wladAdd',7))
     +`</section>`
     +`<div class="ash"><h2>How each page moves</h2></div><section class="card flwc">${flowChart()}</section><p class="flcap">Days in this chart count from the day you memorize.</p>`}
  const AM=['3L','quarter','half','1','2'];if(!AM.includes(cur)){const at=AM.findIndex(a=>AMTS.indexOf(a)>AMTS.indexOf(cur));AM.splice(at<0?AM.length:at,0,cur)}
  const aS=k=>({'3L':'3 lines',quarter:'¼',half:'½ page','1':'1 page','2':'2 pages'})[k]||amtLabel(k);
  const known=st.priorTo>0?(F?'Al-Fatiha':'An-Nas')+' → '+surahName(st.priorTo):(st.prior?'Some pages':'Nothing yet');
  const kn=priorSet().size;
  return band('Settings','Your plan and the app','⚙')
   +`<div class="sgt">Your plan</div>`
   +`<section class="card sgc"><div class="sgl">Memorization order</div><div class="seg">${[['nas','An-Nas → Al-Baqarah'],['baqarah','Al-Baqarah → An-Nas']].map(q=>`<button class="${(F?'baqarah':'nas')===q[0]?'on':''}" data-act="seqAsk" data-v="${q[0]}" aria-pressed="${(F?'baqarah':'nas')===q[0]}">${q[1]}</button>`).join('')}</div><select id="set-seqDir" data-set="seqDir" hidden><option value="nas" ${F?'':'selected'}>nas</option><option value="baqarah" ${F?'selected':''}>baqarah</option></select>${ui.seqAsk?`<div class="confirm" style="margin-top:12px">Change to ${ui.seqAsk==='baqarah'?'Al-Baqarah → An-Nas':'An-Nas → Al-Baqarah'}? Your next page to memorize will change.<div class="row"><button class="btn warn" data-act="seqYes">Change order</button><button class="btn" data-act="seqNo">Cancel</button></div></div>`:''}</section>`
   +`<section class="card sgc"><div class="sgl">Daily memorization amount</div><div class="seg">${AM.map(k=>`<button class="${k===cur?'on':''}" data-act="ppdSet" data-v="${k}" aria-pressed="${k===cur}">${aS(k)}</button>`).join('')}</div><div class="efin"><span>Estimated finish</span><b>${projection()}</b></div></section>`
   +`<div class="mgrp"><div class="mlist">`+item('start','Already memorized',esc(known)+(kn?' · '+kn+' page'+(kn===1?'':'s'):''))
     +item('rep','Repetitions',INT_N[ik]+' · '+[dayOneReps()].concat(lad).map(c=>c+'×').join(' · ')+' · Seal '+sealDays()+(sealDays()===1?' day':' days'))+`</div></div>`
   +`<div class="sgt">App</div><div class="mgrp"><div class="mlist">`+sw('Pause Memorize',pz?'Paused · the other steps continue':'Keep the other steps going',pz,'pauseTog')
     +sw('Catch up first','Memorize waits for Strengthen',!!st.lockLate,'lockTog')
     +sw('Open the next step by itself','When every page in a step is done',!!st.autoNext,'autoTog')
     +`<div class="mrow dsr"><label for="set-dayStart"><b>Day starts at</b><span>Before this counts as yesterday</span></label><select id="set-dayStart" data-set="dayStart">${[0,1,2,3,4,5,6].map(h=>`<option value="${h}" ${dayStartH()===h?'selected':''}>${h===0?'Midnight':h+':00 am'}</option>`).join('')}</select></div>`
     +item('look','Appearance',{light:'Light',dark:'Dark'}[st.theme]||'Match my phone')
     +item('data','Backup and reset','Save, restore or start again')
     +item('demo','Try a demo','Sample pages · nothing is saved')+`</div></div>`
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
    const sub=s.paused?'Paused · resumes here':p?(tp.lines?(tp.lines[0]===tp.lines[1]?'Line ':'Lines ')+tp.lines[0]+(tp.lines[0]===tp.lines[1]?'':'–'+tp.lines[1])+' · ':'')+pgName(p,tp.lines,tp.keys&&tp.keys[0]):'';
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
function weakAddLink(){return memorizedSet().size?`<button class="addl" data-act="wkAddOpen">+ Add pages</button>`:''}
function wkAddSheet(){if(!ui.wkAdd)return '';const mem=memorizedSet();const ss=[];SURAHS.forEach((x,i)=>{const n=i+1,ps=surahBlock(n).filter(p=>mem.has(p));if(ps.length)ss.push([n,x[0],ps.length])});
  return `<div id="addsh" data-act="wkAddClose"><div class="sheet2" role="dialog" aria-modal="true" aria-label="Add a whole surah" data-stop="1"><div class="sh-h"><h2>Add a whole surah</h2><button class="mini" data-act="wkAddClose" aria-label="Close">✕</button></div>
  <p class="muted" style="margin:0">Every page of the surah gets extra practice, a few new pages each day.</p>
  <label class="wkf"><span>Surah</span><select id="wk-s">${ss.reverse().map(([n,nm,c])=>`<option value="${n}">${esc(nm)} · ${c} page${c>1?'s':''}</option>`).join('')}</select></label>
  <label class="wkf"><span>New pages each day</span><select id="wk-n">${[1,2,3,4,5].map(n=>`<option value="${n}" ${n===2?'selected':''}>${n}</option>`).join('')}</select></label>
  <button class="btn pri block" data-act="wkRange">Add surah</button></div></div>`}
function vWeakP(){const W=wkItems(TODAY(),true),t=TODAY(),now=W.filter(x=>!x.pending);
  let h=topCard('Weak pages','weak',now.filter(x=>x.doneToday).length,now.length,now.length?`<button class="all" data-act="weakAll">${now.every(x=>x.doneToday)?'Clear all':'Mark all'}</button>`:'');
  if(!W.length)return h+`<section class="card"><div class="empty">No weak pages. Tap ⚑ on a page in Revise to add it.</div></section>`;
  const tm=W.filter(x=>x.pending&&S.wk[x.p].since<=t),later=W.filter(x=>x.pending&&S.wk[x.p].since>t);
  const L=wkOrder(now),wv=(ui.fold||{}).wk?L:L.filter(x=>!x.doneToday),cur=wv.find(x=>x.p===ui.wkOpen)||wv.find(x=>!x.doneToday)||wv[0];
  if(L.length){h+=foldList('wk',L,x=>x.doneToday,x=>pRow({gl:[1,PL(x.p)],pl:PL(x.p),t:PT([x.p]),sub:SN(pgName(x.p)),dy:dayOf(x.k+1,weakLadder().length),sel:L.length>1?`data-act="wkOpen" data-p="${x.p}" aria-pressed="${x===cur}"`:'',on:L.length>1&&x===cur,end:mvIcon(x.p,null,'wk:'+x.p)+misBtn([x.p]),right:rgBtn(x.count,x.target,x.doneToday,`data-act="wkFill" data-p="${x.p}"`,(x.doneToday?'Undo page ':'Mark page ')+x.p+' done'),dn:x.doneToday}));
    if(cur){const at=`data-p="${cur.p}"`;
    h+=`<div class="mz-c">${bigRing(cur.doneToday?cur.target:cur.count,cur.target,`data-act="wkClean" ${at}`)}${pmPair(`data-act="wkUndo" ${at}`,`data-act="wkClean" ${at}`,cur.count>0||cur.doneToday,!cur.doneToday)}<p class="cntg">Counting <b>Page ${cur.p}</b></p></div>`}}
  if(tm.length)h+=`<div class="ash"><h2>Tomorrow · <b>${tm.length}</b></h2></div><div class="prl">${tm.map(x=>pRow({gl:[1,PL(x.p)],pl:PL(x.p),t:PT([x.p]),sub:SN(pgName(x.p))+' · starts tomorrow',end:mvIcon(x.p,null,'wk:'+x.p)+misBtn([x.p])})).join('')}</div>`;
  if(later.length)h+=`<p class="small muted" style="margin:0 4px">${later.length} more page${later.length>1?'s':''} queued for the next days.</p>`;
  return h}
function stepBar(){let m='';try{const L=todaySteps(status()).filter(x=>x.st!=='empty'),nd=L.filter(x=>x.st==='done').length;
  m=L.length?`<span class="mtr"><span><b>${nd} of ${L.length}</b> done</span><span class="sg">${L.map(x=>`<i style="--p:${x.st==='done'?100:Math.round(Math.min(1,x.f||0)*100)}%"></i>`).join('')}</span></span>`:''}catch(e){}
  return `<div class="sbar2"><button class="back" data-act="tab" data-v="today">‹ Today</button>${m}</div>`}
function demoRun(amt){DEMO=true;ui.sim=1;try{S=normalize({settings:{priorTo:34,ppd:amt}});S.setupSeen=1;ITEMS=null;const D=amt==='1'?14:18;TOFF=-D*864e5;
  const fin=()=>{const w=workTarget();if(!w.pages.length)return;for(const p of w.pages)for(const z of stepState(p,S.settings))setCount(pst(p),z.id,z.count);act('complete',{})};
  for(let d=0;d<D;d++){const s=status();s.rp.forEach(x=>{for(let i=0;i<x.target;i++)act('y',{k:x.key})});s.P.conn.forEach(l=>{if(!log().conn[l.n])act('conn',{n:String(l.n)})});if(s.rNeed&&!status().rDone)act('revFinish',{});
    if(d===D-3){const q=status().P.old[0];if(q){S.wk[q]={since:TODAY(),k:0,c:0,cd:null,dn:null}}}fin();TOFF+=864e5}
  TOFF=0;refreshDone()}finally{ui.sim=0}ui.demo=amt;toast.hold=Date.now()+300;ui.tab='today';ui.sset=null;render();window.scrollTo(0,0)}
function mzHead(w,st,amt){const p0=w.pages[0];const names=[...new Set(w.pages.flatMap((p,i)=>pgSur(p,w.pages.length===1?w.lines:null,w.keys&&w.keys[i])))];const sn=SURAHS.findIndex(x=>x[0]===names[0])+1;
  const ln=w.pages.length===1?(w.lines?linesTxt(w.lines):'Lines 1–'+PL(p0)):'';
  const it=w.pages.length===1?itemOf(p0,w.keys&&w.keys[0]):null;const per=amt?dayPpd(w.date):null;
  const z0=w.pages.map(p=>stepState(p,st)).flat(),zc=z0.reduce((a,z)=>a+Math.min(z.val,z.count),0),zt=z0.reduce((a,z)=>a+z.count,0);
  const mv=mvIcon(p0,w.lines,'inc:'+p0+':reps');
  const dl=mzToday(),many=dl.length+(S.mx||[]).length>1||(dl.length>0&&!w.dn)||(S.mx||[]).length>(w.extra?1:0),rest=(S.mx||[]).slice(w.extra?1:0);
  const items=many?[...dl.map(l=>({l})),...(w.dn?[]:[{w:1}]),...rest.map((q,i)=>({q,i:i+(w.extra?1:0)}))]:[{w:1}];
  const oth=x=>{const l=x.l||x.q,p=l.pages[0];return pRow({gl:l.lines||[1,PL(p)],pl:PL(p),t:PT(l.pages,l.lines),sub:SN(pgName(p,l.lines,l.keys&&l.keys[0])),j:{g:0,i:1,done:!!x.l,k:'m'+mxKey(l)},sel:`data-act="jTog" data-k="m${mxKey(l)}" aria-expanded="${ui.jOpen==='m'+mxKey(l)}"`,end:mvIcon(p,l.lines||null),dn:!!x.l,right:x.l?tkBtn(true,`data-act="mzUn" data-n="${l.n}"`,'Undo page '+p):`<button class="rmb" data-act="mxRm" data-i="${x.i}" aria-label="Remove page ${p}">✕</button>`})};
  amt=amt&&!w.extra;
  const info=foldList('mz',items,x=>!!x.l||(!!x.w&&!!w.dn),x=>!x.w?oth(x):pRow({gl:w.pages.length===1?(w.lines||[1,PL(p0)]):[1,PL(p0)],pl:PL(p0),t:PT(w.pages,w.pages.length===1?w.lines:null),sub:esc(names.length>2?names[0]+' – '+names[names.length-1]:names.join(', ')),j:{g:0,i:1,done:!!w.dn,k:'m0'},sel:`data-act="jTog" data-k="m0" aria-expanded="${ui.jOpen==='m0'}"`,end:mv,dn:!!w.dn,on:!w.dn,right:rgBtn(zc,zt,!!w.dn,w.dn?'data-act="mzClear"':'data-act="mzDone"',w.dn?'Undo memorized':'Mark memorized')}))+(amt?`<div class="amtl"><span>Today only · <b>${amtOpt(per)}</b></span><button class="lnk amtch" data-act="amtTog" aria-expanded="${!!ui.amtOpen}">${ui.amtOpen?'Cancel':'Change'}</button></div>${ui.amtOpen?`<label class="amtc2"><select id="day-amt" aria-label="Amount for today">${amtList(per).map(k=>`<option value="${k}" ${per===k?'selected':''}>${amtOpt(k)}${k===normAmt(st.ppd)?' · usual':''}</option>`).join('')}</select><i aria-hidden="true">▾</i></label>`:''}`:'')
;
  return topCard('Memorize','new',dl.length,Math.max(1,dl.length+(w.dn?0:1)+rest.length),w.dn?`<button class="all" data-act="mzClear">Clear all</button>`:w.done||!w.pages.length?'':`<button class="all" data-act="mzAll">Mark all</button>`,'','',1)+info+`${it&&itemShared(it)&&!w.lines?`<p class="mz-note">Only the ${esc(itemName(it))} part of this page.</p>`:''}
`}
/* Line above a counter: what to do and how many times. */
/* Matching − and + buttons under a counter. */
function pmPair(minus,plus,canMinus,canPlus){return `<div class="mz-pm"><button class="pm mn ${canMinus?'':'hid'}" ${minus} ${canMinus?'':'disabled aria-hidden="true" tabindex="-1"'} aria-label="One less">−</button><button class="pm mn" ${plus} ${canPlus?'':'disabled'} aria-label="One more">+</button></div>`}
function bigRing(v,c,plus,sm){const r=54,C=2*Math.PI*r,f=Math.min(1,v/Math.max(1,c)),dn=v>=c;
  return `<button class="bring ${dn?'dn':''} ${sm?'sm':''}" ${plus} ${dn?'disabled':''} aria-label="Add one, ${v} of ${c}"><svg viewBox="0 0 120 120" aria-hidden="true"><circle class="bg" cx="60" cy="60" r="${r}"/><circle class="fg" cx="60" cy="60" r="${r}" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${(C*(1-f)).toFixed(1)}"/></svg><span class="c"><b class="num">${v}</b><span>${dn?'Done ✓':'of '+c}</span></span></button>`}
function mzCounter(p,st,multi,allFull){const ss=stepState(p,st);if(!ss.length)return '<div class="empty">No steps yet. Add some in Settings → Repetitions.</div>';
  const cur=ss.findIndex(z=>!z.done);const open=ui.openStep[p]!=null?Math.min(ui.openStep[p],ss.length)-1:(cur<0?ss.length-1:cur);const z=ss[open];const at=`data-p="${p}" data-id="${z.id}"`;
  let h=multi?`<div class="mz-pl">Page ${p}</div>`:'';
  if(ss.length>1)h+=`<div class="mz-steps">${ss.map((q,i)=>`<button class="${q.done?'dn':''} ${i===open?'on':''}" data-act="openStep" data-p="${p}" data-i="${i+1}">${q.done?'✓ ':''}${esc(q.label||STEP_SHORT[q.id]||'Step')}${q.count>1?' '+q.count+'×':''}</button>`).join('')}</div>`;
  if(z.count===1)h+=`<div class="mz-one"><button class="check ${z.val?'on':''}" data-act="tog" ${at}><span class="box">✓</span>${z.id==='memo'?'I’ve memorized it':esc(z.label||STEP_NAMES[z.id]||'Done')}</button></div>`;
  else{h+=bigRing(z.val,z.count,`data-act="inc" ${at}`,multi)+pmPair(`data-act="dec" ${at}`,`data-act="inc" ${at}`,z.val>0,z.val<z.count);
    if(z.id==='rec'&&z.val&&!z.done)h+=`<button class="lnk mz-u" data-act="recBad" ${at}>Start over</button>`}
  return `<div class="mz-c">${h}</div>`}
/* Portions memorized today: the usual one plus any extra pages added with + Add. */
function mzToday(){const t=TODAY();return S.lessons.filter(l=>l.date===t&&(!l.manual||l.mx)).sort((a,b)=>(a.at||0)-(b.at||0))}
function mxOf(L){return{pages:L.pages.slice(),...(L.keys?{keys:L.keys.slice()}:{}),...(L.lines?{lines:L.lines.slice()}:{})}}
/* Extra pages waiting in Memorize drop whatever the day's own portion, or a finished one, already covers. */
function mxSync(){const Q=S.mx||[];if(!Q.length)return;S.mx=[];const b=todaysPages(),live=!b.done&&!b.finished&&!(S.pause&&S.pause.on),mi=memItems(),pt=partLines(),out=[];
  Q.forEach(q=>{const p=q.pages[0];if(q.keys){if(q.keys.every(k=>mi.has(k)||(live&&(b.keys||[]).includes(k)))||out.some(x=>mxKey(x).join()===mxKey(q).join()&&(x.keys||[]).join()===q.keys.join()))return;out.push(q);return}
    if((ITEMS_BY_PAGE[p]||[]).every(x=>mi.has(x.k)))return;const r=q.lines||[1,PL(p)],g=gaps(r[0],r[1],[...(pt[p]||[]),...(live&&b.pages.includes(p)?[b.lines||[1,PL(p)]]:[]),...out.filter(x=>x.pages[0]===p&&!x.keys).map(x=>x.lines||[1,PL(p)])]);
    g.forEach(n=>out.push(n[0]<=1&&n[1]>=PL(p)?{...q,lines:undefined}:{...q,lines:n}))});
  out.forEach(q=>{if(!q.lines)delete q.lines});S.mx=out}
/* Leave out pages, or lines of them, that are already in Strengthen or Seal. */
function notActive(U){const t=TODAY(),lg=S.logs[t]||{},tg=sealDays(),A=S.lessons.filter(l=>!(inConn(l,t)&&sealOver(l,lg,tg))),out=[];
  U.forEach(u=>{const p=u.pages[0],on=A.filter(l=>l.pages.includes(p));if(u.keys){if(!on.some(l=>l.keys?l.keys.some(k=>u.keys.includes(k)):!l.lines))out.push(u);return}
    const r=u.lines||[1,PL(p)];gaps(r[0],r[1],on.map(l=>l.lines||[1,PL(p)])).forEach(n=>out.push({pages:u.pages.slice(),lines:n[0]<=1&&n[1]>=PL(p)?null:n}))});return out}
function mxKey(q){return q.pages.map(p=>q.lines?p+'L'+q.lines[0]:''+p)}
/* Counting down on a finished day reopens the last portion; its count stays. */
function mzUndo(){if(!todaysPages().done)return null;const L=mzToday().pop();if(!L)return null;S.lessons.splice(S.lessons.indexOf(L),1);delete S.cc[L.n];if(L.mx)(S.mx=S.mx||[]).unshift(mxOf(L));return L}
/* Take a finished portion back to "not memorized", with its count at zero. */
function mzBack(L){const i=S.lessons.indexOf(L);if(i<0)return;S.lessons.splice(i,1);delete S.cc[L.n];if(L.mx)(S.mx=S.mx||[]).unshift(mxOf(L));Object.keys(S.pp).forEach(k=>{if(mxKey(L).some(x=>k===x||k.startsWith(x+'S')))delete S.pp[k]})}
function wkSlot(t){let s=t;while(Object.values(S.wk).filter(w=>w.since===s).length>=2)s=nextDay(s);return s}
/* called by the Android app for the back button */
function goBack(){if(ui.mv){mvClose();return'stay'}if(ui.help){act('helpClose',{});return'stay'}if(ui.wkAdd){act('wkAddClose',{});return'stay'}if(ui.add){act('addClose',{});return'stay'}if(ui.tab==='settings'&&ui.sset){act('sset',{v:''});return'stay'}if(ui.tab!=='today'){act('tab',{v:'today'});return'stay'}return'exit'}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&(ui.help||ui.mv||ui.wkAdd))goBack()});
function addUnits(a){const U=[];
  if(a.by==='surah'){const n=+a.s;if(!(n>=1&&n<=114))return U;seqItems().filter(x=>x.ss.includes(n)).forEach(x=>U.push({pages:[x.p],keys:itemShared(x)?[x.k]:null}))}
  else if(a.by==='pages'){let p=parseInt(a.a,10),q=parseInt(a.b,10);if(!(p>=1&&p<=TOTAL))return U;if(!(q>=1))q=p;if(p>q)[p,q]=[q,p];q=Math.min(q,TOTAL,p+199);for(let i=p;i<=q;i++)U.push({pages:[i]})}
  else{const p=parseInt(a.p,10);if(!(p>=1&&p<=TOTAL))return U;const m=PL(p);let x=parseInt(a.la,10),y=parseInt(a.lb,10);if(!(x>=1))return U;if(!(y>=1))y=x;if(x>y)[x,y]=[y,x];x=Math.min(x,m);y=Math.min(y,m);U.push({pages:[p],lines:x<=1&&y>=m?null:[x,y]})}
  U.sort((x,y)=>x.pages[0]-y.pages[0]);return U}
function addSheet(){const a=ui.add;if(!a)return '';const lad=pageLadder(),tgt=sealDays();
  if(a.by==='lines'&&a.to==='full')a.to='recent';
  const U=addUnits(a),ps=[...new Set(U.map(u=>u.pages[0]))];
  const seg=(k,l)=>`<button class="${a.by===k?'on':''}" data-act="addSet" data-k="by" data-v="${k}" aria-pressed="${a.by===k}">${l}</button>`;
  const num=(k,lbl,max,ph)=>`<label><span>${lbl}</span><input type="number" data-add="${k}" min="1" max="${max}" value="${a[k]||''}" ${ph?`placeholder="${ph}"`:''} inputmode="numeric"></label>`;
  let pick;
  if(a.by==='surah')pick=`<select data-add="s" aria-label="Surah"><option value="">Choose a surah</option>${SURAHS.map((x,i)=>`<option value="${i+1}" ${+a.s===i+1?'selected':''}>${i+1} · ${esc(x[0])}</option>`).join('')}</select>`;
  else if(a.by==='pages')pick=`<div class="ad-in">${num('a','From page',TOTAL)}<i>–</i>${num('b','To page',TOTAL,a.a||'')}</div>`;
  else pick=`<div class="ad-in">${num('p','Page',TOTAL)}${num('la','From line',15)}<i>–</i>${num('lb','To line',15,a.la||'')}</div>`;
  let pv='<span class="muted">Choose what to add</span>';
  if(U.length){const nm=[...new Set(U.flatMap(u=>pgSur(u.pages[0],u.lines,u.keys&&u.keys[0])))],jz=[...new Set(ps.map(juzOf))];const u0=U[0];
    pv=`<span class="ad-gl">${ps.slice(0,3).map(p=>pgGlyph(u0.lines&&U.length===1?u0.lines:[1,PL(p)],PL(p))).join('')}</span><span><b>${esc(nm.length>2?nm[0]+' – '+nm[nm.length-1]:nm.join(', '))}</b><span>${U.length===1&&u0.lines?'p. '+u0.pages[0]+' · '+linesTxt(u0.lines):ps.length+' page'+(ps.length>1?'s':'')+' · '+range(ps)} · Juz ${jz.length>1?jz[0]+'–'+jz[jz.length-1]:jz[0]}</span></span>`}
  const k=Math.max(1,Math.min(lad.length,+a.k||1)),d=Math.max(1,Math.min(tgt,+a.day||1)),N={new:'Memorize',lock:'Strengthen',recent:'Seal',full:'Revise'}[a.to];
  const dl=n=>n+(n===1?' day':' days'),tm=n=>n+(n===1?' time':' times');
  let q='',tx='';
  if(a.to==='new'){tx=`Memorize ${ps.length>1?'these pages':'this page'} today: recite ${tm(dayOneReps()||DEF_REPS)}. Strengthen starts tomorrow.`}
  else if(a.to==='lock'){const r=lad.slice(k-1);tx=`Recite ${tm(r[0])} today${r[1]?', '+tm(r[1])+' tomorrow':''}${r.length>2?', and so on for '+dl(r.length):''}. Then it moves to Seal.`;
    q=`<div class="label">Which day is it on?</div><div class="seg3">${lad.map((c,i)=>`<button class="${k===i+1?'on':''}" data-act="addSet" data-k="k" data-v="${i+1}" aria-pressed="${k===i+1}">Day ${i+1} · ${c}×</button>`).join('')}</div>`}
  else if(a.to==='recent'){tx=`Recite once a day for ${dl(tgt-d+1)}, starting today. Then it moves to Revise.`;
    q=`<div class="label">Which day is it on?</div><div class="ad-st"><button class="pm mn" data-act="addSet" data-k="day" data-v="${d-1}" ${d<=1?'disabled':''} aria-label="Earlier day">−</button><b>Day ${d}</b><button class="pm mn" data-act="addSet" data-k="day" data-v="${d+1}" ${d>=tgt?'disabled':''} aria-label="Later day">+</button><span>of ${tgt}</span></div>`}
  else tx='For pages you already know well. They join your Revise cycle.';
  const what=U.length===1&&U[0].lines?linesTxt(U[0].lines):ps.length?ps.length+' page'+(ps.length>1?'s':''):'';
  const big=a.to==='new'&&U.length>10;
  const hint=big?'<p class="ad-h">Add up to 10 pages at a time here.</p>':a.to==='lock'&&ps.length>2?`<p class="ad-h">That’s a lot of repetition each day. Seal may suit ${ps.length} pages better.</p>`:'';
  return `<div id="addsh" data-act="addClose"><div class="sheet2" role="dialog" aria-modal="true" aria-label="Add to ${N}" data-stop="1"><div class="sh-h"><h2>Add to ${N}</h2><button class="mini" data-act="addClose" aria-label="Close">✕</button></div>
  <div class="seg3">${seg('surah','Surah')}${seg('pages','Pages')}${a.to==='full'?'':seg('lines','Lines')}</div>${pick}${q}<p class="ad-tx">${tx}</p><div class="ad-live">${U.length?`<div class="ad-pv">${pv}</div>`:''}${hint}</div>
  <button class="btn pri block" data-act="addGo" ${U.length&&!big?'':'disabled'}>${U.length?'Add '+what:'Add'}</button></div></div>`}
/* Typing only refreshes the preview and the button, so the keyboard and cursor stay put. */
function addLive(){const o=document.getElementById('addsh');if(!o)return;const t=document.createElement('div');t.innerHTML=addSheet();for(const q of ['.ad-live','.ad-tx','.btn.block']){const x=o.querySelector(q),y=t.querySelector(q);if(x&&y)x.replaceWith(y)}}
function addLink(to){return `<button class="addl" data-act="addOpen" data-v="${to}">+ Add pages</button>`}
function revRange(st){const P=plan(),rj=st.revJuz,on=!!(rj&&rj.length>=0&&Array.isArray(rj));const mem=memorizedSet();
  let h=`<div class="field full"><div class="fl"><b>Pages included</b><span>${P.old.length} pages in revision</span></div><div class="seg3 sm"><button class="${on?'':'on'}" data-act="revJuzMode" data-v="all">All</button><button class="${on?'on':''}" data-act="revJuzMode" data-v="pick">Choose juz</button></div></div>`;
  if(on)h+=`<div class="jz">${JUZ.map((_,i)=>{const j=i+1,has=[...mem].some(p=>juzOf(p)===j);return `<button class="${rj.includes(j)?'on':''} ${has?'':'no'}" data-act="revJuzTog" data-v="${j}" aria-pressed="${rj.includes(j)}">${j}</button>`}).join('')}</div><p class="small muted" style="margin:6px 0 0">Pages you memorize in the app always join.</p>`;
  const sp=P.portion[0]||'';
  h+=`<div class="field"><div class="fl"><b>Next part starts at page</b><span>${sp?esc(surahOf(sp))+' · Juz '+juzOf(sp):''}</span></div><label class="cnt"><input type="number" id="rev-start" min="1" max="${TOTAL}" value="${sp}" inputmode="numeric"></label></div>`;
  return h}
function miniRing(sz,sw,x,fs){const r=(sz-sw)/2-1,C=2*Math.PI*r,f=x.st==='done'?1:x.st==='empty'?0:Math.min(1,x.f||0);const cls=x.st==='done'?'dn':x.st==='empty'?'em':'';
  const inner=x.st==='done'?`<svg width="${Math.round(fs*.8)}" height="${Math.round(fs*.8)}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`:x.n;
  return `<span class="rgx ${cls}" style="width:${sz}px;height:${sz}px"><svg class="r" viewBox="0 0 ${sz} ${sz}" aria-hidden="true"><circle cx="${sz/2}" cy="${sz/2}" r="${r}" fill="${x.st==='done'?'var(--surface)':'none'}" stroke="var(--track)" stroke-width="${sw}" ${x.st==='empty'?'stroke-dasharray="2 4"':''}/>${f>0?`<circle cx="${sz/2}" cy="${sz/2}" r="${r}" fill="none" stroke="var(--ring)" stroke-width="${sw}" stroke-linecap="round" stroke-dasharray="${(C*f).toFixed(1)} ${C.toFixed(1)}"/>`:''}</svg><b style="font-size:${fs}px">${inner}</b></span>`}
function stepStatus(x,s){const tp=s.tp,P=s.P;
  if(x.st==='done')return 'Done';
  if(x.n===1&&s.paused)return 'Paused';
  if(x.n===1&&x.lock)return 'Waiting';
  if(x.st==='empty')return x.emptyTxt||(!S.lessons.length&&x.n>1&&memorizedSet().size<TOTAL?'Not yet':'Nothing today');
  if(x.n===1)return 'p. '+range(tp.pages)+(tp.lines?' · '+linesTxt(tp.lines):'');
  if(x.n===2)return 'p. '+range([...new Set([].concat(...s.rp.map(q=>q.l.pages)))])+' · '+[...new Set(s.rp.filter(q=>!q.doneToday).map(q=>q.target))].sort((a,b)=>b-a).map(c=>c+'×').join(', ');
  if(x.n===3)return (s.cTotal-s.cDone)+' due';
  return (P.portion.length-s.rChk)+' page'+(P.portion.length-s.rChk===1?'':'s')}
function cycleBar(P,doneToday,f){const n=P.nParts;if(!(n>1)||n>40)return '';const cur=doneToday?Math.max(1,P.partNo-1):P.partNo;let b='';for(let k=1;k<=n;k++)b+=`<i class="${k<cur||(doneToday&&k===cur)?'f':k===cur?'c':''}">${k===cur&&!doneToday?`<b style="width:${Math.round((f||0)*100)}%"></b>`:''}</i>`;return `<div class="cyb" role="img" aria-label="Day ${cur} of ${n} in this round">${b}</div>`}
function stepCnt(x,s){if(x.st==='empty')return null;
  if(x.n===1){const tp=s.tp;if(!tp.pages||!tp.pages.length)return null;const z=tp.pages.map(p=>stepState(p,S.settings)).flat(),T=z.reduce((a,q)=>a+q.count,0);return [x.st==='done'?T:z.reduce((a,q)=>a+Math.min(q.val,q.count),0),T]}
  if(x.n===2)return s.rp.length?[s.rp.filter(q=>q.doneToday).length,s.rp.length]:null;
  if(x.n===3)return s.cTotal?[s.cDone,s.cTotal]:null;
  if(s.rDone){const n=revDoneToday(s.t).length;if(n)return [n,n]}
  return s.P.portion.length?[s.rChk,s.P.portion.length]:null}
function rpLab(q){const ln=q.tr&&q.tr.kind==='part'?q.l.lines:null;return 'p. '+range(q.l.pages)+(ln?' ('+ln[0]+'–'+ln[1]+')':'')}
function stepDetail(x,s){if(x.st==='empty')return esc(stepStatus(x,s));
  const pg=t=>t.replace(/p\. ([\d–]+) \((\d+)–(\d+)\)/,'Page $1 · Lines $2–$3').replace(/^p\. /,'Page ');
  if(x.n===1){const tp=s.tp;return esc('Page '+range(tp.pages)+(tp.lines?' · '+linesTxt(tp.lines).replace(/^l/,'L'):''))}
  if(x.n===2)return s.rp.slice().sort((a,b)=>b.target-a.target).map(q=>esc(pg(rpLab(q))+' · '+q.target+' times')).join('<br>');
  if(x.n===3)return esc(nUnit(s.cTotal,'connection',s)+' · once each');
  return esc(x.d)}
function todaySimple(L,s,cls){const st=x=>{if(x.st==='done')return 'Done';if(x.n===1&&x.lock)return 'Waiting';const c=stepCnt(x,s);return c?cntTxt(x,c,s):esc(stepStatus(x,s))};return tileList(L,s,cls,st)}
function tileList(L,s,cls,st){const on=L.filter(x=>x.st!=='empty'),r=29,C=2*Math.PI*r;
  const pc=x=>{if(x.n===1){const n=mzToday().length;return [n,Math.max(1,n+(x.st==='done'?0:(S.mx||[]).length+(s.tp.extra?0:1)))]}const c=stepCnt(x,s);return c||[0,0]};
  const T=on.reduce((a,x)=>{const c=pc(x);return [a[0]+c[0],a[1]+c[1]]},[0,0]),f=T[1]?T[0]/T[1]:0,left=T[1]-T[0];
  const so=!!ui.sumOpen,bd=on.map(x=>{const c=pc(x);return `<li><i style="background:var(--b-${x.tab})"></i><span>${x.t}</span><em>${c[0]>=c[1]&&c[1]?'✓ Done':c[0]?c[0]+' done':''}</em><b>${nUnit(c[1],x.tab,s)}</b></li>`}).join('');
  const sum=T[1]&&left?`<button class="tsum ${so?'open':''}" data-act="sumTog" aria-expanded="${so}"><svg viewBox="0 0 70 70" aria-hidden="true"><circle class="bg" cx="35" cy="35" r="${r}"/>${f>0?`<circle class="fg" cx="35" cy="35" r="${r}" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${(C*(1-f)).toFixed(1)}" transform="rotate(-90 35 35)"/>`:''}<text x="35" y="41" text-anchor="middle">${T[0]}/${T[1]}</text></svg><div><b>${T[1]}${on.some(x=>unit(x.tab,s)==='portion')?'':' page'+(T[1]===1?'':'s')} to recite today</b><span>${T[0]} done · ${left} to go</span></div><i class="scv" aria-hidden="true">${so?'▴':'▾'}</i>${so?`<ul class="tbd">${bd}</ul>`:''}</button>`:'';
  const O=ui.tOpen||{},op=L.find(x=>O[x.tab]&&x.st!=='empty');
  const tile=(x,big)=>{const c=cls(x),dn=x.st==='done',pc=dn?100:x.st==='empty'?0:Math.round(Math.min(1,x.f||0)*100),now=/\bnow\b/.test(c);
    return `<div class="tile ${c} ${big?'big':''}" style="--k:var(--b-${x.tab})"><button class="th" data-act="tOpen" data-v="${x.tab}" aria-expanded="${!!big}"><span class="tn">${'Step '+x.n+(now?' · now':'')}<i class="tcv" aria-hidden="true">${big?'▴':'▾'}</i></span><b>${x.t}</b><span class="tc">${dn?'<b class="ok">✓ Done</b>':String(st(x)).replace(/^(\d+)( of )/,'<b>$1</b>$2')}</span><span class="tpb"><i style="width:${pc}%"></i></span></button>${big?`<div class="tls">${dueRows(x,s)}</div><button class="tgo2" data-act="tab" data-v="${x.tab}">${dn?'Open':'Go to'} ${x.t} ›</button>`:''}</div>`};
  return sum+(op?tile(op,1):'')+`<div class="tiles">${L.filter(x=>x!==op).map(x=>tile(x,0)).join('')}</div>`}
/* "7 of 20 times" for Memorize; the other steps count pages, or portions when the day's work is part pages. */
function unit(k,s){const L={memorize:()=>[s.tp],recent:()=>s.rp.map(x=>x.tr.kind==='part'?x.l:{}),connection:()=>s.P.conn}[k];return L&&L().some(l=>l&&l.lines)?'portion':'page'}
function nUnit(n,k,s){return n+' '+unit(k,s)+(n===1?'':'s')}
function cntTxt(x,c,s){const u=x.n===1?'times':unit(x.tab,s)+'s';return `${c[0]} of ${c[1]} ${c[1]===1?u.replace(/s$/,''):u}`}
function navHtml(){const T0=[['today','Today','<svg viewBox="0 0 24 24"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/></svg>']];
  if(!needsSetup()){const L=todaySteps(status()),cur=ui.tab;
    return `<div class="in nv5" style="grid-template-columns:repeat(5,1fr)"><button class="${cur==='today'?'on':''}" data-act="tab" data-v="today"><span class="ico">${T0[0][2]}</span>Today</button>${L.map(x=>`<button class="sc ${cur===x.tab?'on':''}" style="--sc:var(--s-${x.tab})" data-act="tab" data-v="${x.tab}"><span class="ico">${miniRing(26,2.6,x,13)}</span>${x.t}</button>`).join('')}</div>`}
  const cur=['progress','settings'].includes(ui.tab)?ui.tab:'today',T=T0.concat([['progress','Progress',IC.progress],['settings','Settings',IC.gear]]);
  return `<div class="in" style="grid-template-columns:repeat(3,1fr)">${T.map(([k,l,ic])=>`<button class="${cur===k?'on':''}" data-act="tab" data-v="${k}" aria-current="${cur===k?'page':'false'}"><span class="ico">${ic}</span>${l}</button>`).join('')}</div>`}
function dueRows(x,s){const P=s.P,tp=s.tp,R=[];
  const add=(gl,pl,t,sub,r,dn)=>R.push(`<div class="dr ${dn?'dn':''}">${pgGlyph(gl,pl)}<span class="dr-t"><b>${t}</b><em>${dn?'<span class="dnw">Done</span> · ':''}${sub}</em></span>${dn?'<i class="tk on">✓</i>':r?`<i class="cn">${r}</i>`:''}</div>`);
  if(x.st==='empty')return `<p class="ac-e">${esc(stepStatus(x,s))}</p>`;
  if(x.n===1){const c=stepCnt(x,s);tp.pages.forEach(p=>add(tp.lines||[1,PL(p)],PL(p),PT([p],tp.lines),SN(pgName(p,tp.lines,tp.keys&&tp.keys[0])),c?c[0]+'/'+c[1]:'',x.st==='done'))}
  else if(x.n===2)s.rp.slice().sort((a,b)=>b.target-a.target).forEach(q=>{const l=q.l,p=l.pages[0],ln=q.tr.kind==='part'?l.lines:null;add(ln||[1,PL(p)],PL(p),PT(l.pages,ln),SN(pgName(p,ln,l.keys&&l.keys[0])),q.count+'/'+q.target,q.doneToday)});
  else if(x.n===3)P.conn.slice().sort((a,b)=>Math.min(...a.pages)-Math.min(...b.pages)||((a.lines||[0])[0]-(b.lines||[0])[0])).forEach(l=>{const p=Math.min(...l.pages),on=!!s.lg.conn[l.n],d=Math.min(P.tgt,ccBefore(l.n,s.lg)+1);add(l.lines||[1,PL(p)],PL(p),PT(l.pages,l.lines),SN(pgName(p,l.lines,l.keys&&l.keys[0])),'',on)});
  else (s.rDone?revDoneToday(s.t):P.portion).forEach(p=>{const ol=P.oln.get(p)||null;add(ol||[1,PL(p)],PL(p),PT([p],ol),SN(pgName(p,ol)),'',!!(S.revTicks[p]||s.rDone))});
  const max=6;return R.length>max?R.slice(0,max-1).join('')+`<p class="ac-m">+ ${R.length-max+1} more</p>`:R.join('')}
function ckFix(root){if(!root||!document.createTreeWalker)return;const w=document.createTreeWalker(root,4),L=[];while(w.nextNode()){const n=w.currentNode;if(n.nodeValue.indexOf('✓')>=0&&!(n.parentNode&&/^(SCRIPT|STYLE|TEXTAREA|OPTION)$/.test(n.parentNode.nodeName)))L.push(n)}
  L.forEach(n=>{const f=document.createDocumentFragment();n.nodeValue.split('✓').forEach((t,i)=>{if(i){const sv=document.createElementNS('http://www.w3.org/2000/svg','svg');sv.setAttribute('viewBox','0 0 24 24');sv.setAttribute('class','ck');sv.setAttribute('aria-hidden','true');sv.innerHTML='<path d="M4.5 12.5l5 5L19.5 7"/>';f.appendChild(sv)}if(t)f.appendChild(document.createTextNode(t))});n.parentNode.replaceChild(f,n)})}
function PT(pages,ln){return (pages.length>1?'Pages ':'Page ')+range(pages)+(ln?` <span class="lnc">${ln[0]===ln[1]?'Line '+ln[0]:'Lines '+ln[0]+'–'+ln[1]}</span>`:'')}
function SN(n){return esc(n)}
function jSegs(){return{L:pageLadder().length,tg:sealDays()}}
/* ---------- Motion ----------
   render() swaps the whole screen at once. fxBefore notes where things were, fxAfter moves them from there.
   Nothing here changes data, and any failure or "reduce motion" simply leaves the finished screen as is. */
const FX_E='cubic-bezier(.22,.8,.24,1)',FX_ORD=['today','memorize','recent','connection','revision','weak','progress','settings'];
let fxFirst=true,fxTicked=null;
function fxOff(){try{return ui.sim||!Element.prototype.animate||matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return true}}
function fxGo(el,fr,ms,o){return el&&el.animate(fr,{duration:ms,easing:FX_E,...o})}
function fxKeys(){const m=new Map(),ap=document.getElementById('app'),main=ap&&ap.querySelector('main');if(!main)return m;const c={};
  const add=(k,e)=>{c[k]=(c[k]||0)+1;m.set(k+'#'+c[k],e)};
  main.querySelectorAll('.tile').forEach(e=>{const h=e.querySelector('.th');add('tile:'+(h&&h.dataset.v),e)});
  main.querySelectorAll('.pr2').forEach(e=>{const b=e.querySelector('.pr2-t b');add('row:'+(b?b.textContent:''),e)});
  main.querySelectorAll('.rpi,.fold').forEach(e=>add(e.classList[0],e));
  [...main.children].forEach(e=>{if(!e.matches('.prl,.tiles,.rpl,.tile,.pr2,.fold'))add('box:'+e.tagName+(e.classList[0]||''),e)});
  const n=ap.querySelector('.nxbar');if(n&&n.childElementCount)add('next',n);return m}
const FX_IN='.jd,.rpb,.tbd,.amtc2,.confirm,.gridp';
function fxBefore(){if(fxOff())return null;try{const ap=document.getElementById('app');const rects=new Map();fxKeys().forEach((e,k)=>rects.set(k,{r:e.getBoundingClientRect(),e,big:e.classList.contains('big')}));
  const ring=e=>e?getComputedStyle(e).strokeDashoffset:null,on=document.querySelector('#nav button.on');
  return {scr:fxScr.at,rects,sw:[...ap.querySelectorAll('.sw')].map(e=>e.classList.contains('on')),seg:[...ap.querySelectorAll('.seg')].map(e=>{const o=e.querySelector('.on');return o?o.textContent:null}),sheet:ap.querySelector('#help,#addsh'),bring:ring(ap.querySelector('.bring .fg')),sum:ring(ap.querySelector('.tsum .fg')),ins:ap.querySelectorAll(FX_IN).length,nav:on&&on.getBoundingClientRect().left,y:scrollY}}catch(e){return null}}
function fxScr(){return ui.tab+'|'+(ui.sset||'')+(needsSetup()?'|ob'+(ui.ob||1):'')}
function fxGhost(node,host){node.removeAttribute('data-act');node.querySelectorAll('[data-act]').forEach(e=>e.removeAttribute('data-act'));node.setAttribute('aria-hidden','true');node.inert=true;node.style.pointerEvents='none';host.appendChild(node);return node}
function fxAfter(b){const scr=fxScr(),was=fxScr.at;fxScr.at=scr;if(fxFirst){fxFirst=false;return}if(!b||fxOff())return;try{
  const ap=document.getElementById('app'),main=ap.querySelector('main'),sh=ap.querySelector('#help,#addsh');
  // sheets: up when opened, back down when closed
  if(sh&&!b.sheet){fxGo(sh,[{backgroundColor:'rgba(0,0,0,0)'},{}],240);fxGo(sh.firstElementChild,[{transform:'translateY(100%)'},{transform:'none'}],340)}
  else if(!sh&&b.sheet){const g=fxGhost(b.sheet,ap);const st=b.sheet.firstElementChild;fxGo(st,[{transform:'none'},{transform:'translateY(100%)'}],240,{fill:'forwards',easing:'cubic-bezier(.4,0,.8,.4)'});const a=fxGo(g,[{},{backgroundColor:'rgba(0,0,0,0)'}],240,{fill:'forwards'});a.onfinish=()=>g.remove()}
  // the gold line in the bottom bar slides to the new tab
  const on=document.querySelector('#nav button.on');if(on&&b.nav!=null){const dx=b.nav-on.getBoundingClientRect().left;if(Math.abs(dx)>4)on.animate([{transform:`translateX(${dx}px)`},{transform:'none'}],{duration:280,easing:FX_E,pseudoElement:'::before'})}
  if(was!==scr){ // another screen: slide in from the side it lives on
    const [t0,s0]=String(was).split('|'),[t1,s1]=scr.split('|');let d=1;if(t0===t1)d=s0&&(!s1||(s1==='rep'&&s0!=='rep'))?-1:1;else d=FX_ORD.indexOf(t1)>=FX_ORD.indexOf(t0)?1:-1;
    [main,ap.querySelector('.nxbar')].forEach(e=>fxGo(e,[{transform:`translateX(${28*d}px)`,opacity:0},{transform:'none',opacity:1}],260));
    if((t0==='today')!==(t1==='today'))fxGo(ap.firstElementChild,[{opacity:0},{opacity:1}],220);return}
  // same screen: slide what moved, fade in what is new
  const H=innerHeight,seen=r=>r.bottom>-40&&r.top<H+40;
  fxKeys().forEach((e,k)=>{const o=b.rects.get(k),r=e.getBoundingClientRect();if(!seen(r)&&!(o&&seen(o.r)))return;
    if(!o){if(b.rects.size)fxGo(e,[{opacity:0},{opacity:1}],220);return}
    const dx=o.r.left-r.left,dy=o.r.top-r.top,big=e.classList.contains('big');
    if(e.matches('.tile')&&big&&!o.big){ // a Today step grows from its square to full width
      e.style.zIndex=2;const a=fxGo(e,[{transform:`translate(${dx}px,${dy}px)`,clipPath:`inset(0 ${Math.max(0,r.width-o.r.width)}px ${Math.max(0,r.height-o.r.height)}px 0 round 14px)`},{transform:'none',clipPath:'inset(0 0 0 0 round 14px)'}],340);a.onfinish=()=>{e.style.zIndex=''};
      e.querySelectorAll('.tls,.tgo2').forEach(x=>fxGo(x,[{opacity:0},{opacity:0,offset:.3},{opacity:1}],340));return}
    if(e.matches('.tile')&&!big&&o.big){ // and shrinks back into it
      const g=fxGhost(o.e,ap),q=o.r;Object.assign(g.style,{position:'fixed',left:q.left+'px',top:q.top+'px',width:q.width+'px',height:q.height+'px',margin:0,zIndex:3});
      const a=fxGo(g,[{transform:'none',clipPath:'inset(0 0 0 0 round 14px)',opacity:1},{opacity:1,offset:.9},{transform:`translate(${-dx}px,${-dy}px)`,clipPath:`inset(0 ${Math.max(0,q.width-r.width)}px ${Math.max(0,q.height-r.height)}px 0 round 14px)`,opacity:0}],300,{fill:'forwards'});a.onfinish=()=>g.remove();g.querySelectorAll('.tls,.tgo2').forEach(x=>fxGo(x,[{opacity:1},{opacity:0}],140,{fill:'forwards'}));return}
    if(Math.abs(dx)>1||Math.abs(dy)>1)fxGo(e,[{transform:`translate(${dx}px,${dy}px)`},{transform:'none'}],e.matches('.tile,.box')?320:e.matches('.pr2,.fold')?200:300)});
  const now=fxKeys();b.rects.forEach((o,k)=>{if(!k.startsWith('row:')||now.has(k)||!fxTicked||!o.e.contains(fxTicked)||!seen(o.r))return;
    const t=o.e.querySelector('.tk2');if(t){t.classList.add('on');if(!t.textContent.trim())t.textContent='✓'}const g=fxGhost(o.e,ap),q=o.r;g.classList.add('dn','fxr');Object.assign(g.style,{position:'fixed',left:q.left+'px',top:q.top+'px',width:q.width+'px',height:q.height+'px',margin:0,zIndex:3,boxSizing:'border-box'});
    const a=fxGo(g,[{opacity:1},{opacity:1,offset:.5},{opacity:0}],300,{easing:'linear'});a.onfinish=()=>g.remove()});fxTicked=null;
  document.querySelectorAll('#app .sw').forEach((e,i)=>{const o=b.sw[i];if(o!=null&&b.sw.length===document.querySelectorAll('#app .sw').length&&o!==e.classList.contains('on'))e.animate([{left:o?'21px':'3px'},{left:o?'3px':'21px'}],{duration:180,easing:FX_E,pseudoElement:'::after'})});
  document.querySelectorAll('#app .seg').forEach((e,i)=>{const on=e.querySelector('.on'),o=b.seg[i];if(on&&o!=null&&o!==on.textContent)fxGo(on,[{backgroundColor:'rgba(0,0,0,0)'},{}],180)});
  if(ap.querySelectorAll(FX_IN).length>b.ins)ap.querySelectorAll(FX_IN).forEach(e=>fxGo(e,[{opacity:0,transform:'translateY(-6px)'},{opacity:1,transform:'none'}],260));
  [['.bring .fg',b.bring],['.tsum .fg',b.sum]].forEach(([q,v])=>{const e=ap.querySelector(q);if(e&&v!=null){const n=getComputedStyle(e).strokeDashoffset;if(n!==v)fxGo(e,[{strokeDashoffset:v},{strokeDashoffset:n}],260)}});
  }catch(e){}}
function fxMv(kind,dir){if(fxOff())return;try{const el=document.getElementById('mv');if(!el)return;
  if(kind==='open')fxGo(el,[{transform:'translateY(100%)'},{transform:'none'}],340);
  else if(kind==='close'){const g=fxGhost(el.cloneNode(true),document.body);const a=fxGo(g,[{transform:'none'},{transform:'translateY(100%)'}],240,{fill:'forwards',easing:'cubic-bezier(.4,0,.8,.4)'});a.onfinish=()=>g.remove()}
  else fxGo(document.getElementById('mv-page'),[{transform:`translateX(${28*dir}px)`,opacity:0},{transform:'none',opacity:1}],260)}catch(e){}}
let fxHoldT=0,tapLock=0,autoT=0,autoWas=null;
/* Settings → Open the next step by itself: starts only when a step goes from unfinished to finished on screen.
   Any other tap or redraw cancels it. */
function autoNext(){clearTimeout(autoT);autoT=0;if(ui.sim||needsSetup())return;const me=todaySteps(status()).find(x=>x.tab===ui.tab),was=autoWas;autoWas=me?{tab:ui.tab,st:me.st}:null;
  if(!S.settings.autoNext||!me||!was||was.tab!==ui.tab||was.st!=='todo'||me.st!=='done'||ui.mv||ui.help||ui.add)return;
  const b=document.querySelector('#app .nxbar .nxt');if(!b)return;const to=b.dataset.v,tb=b.textContent.replace(/^Next · | ›$/g,'');
  b.classList.add('cd');b.innerHTML='<i></i><span>'+(to==='today'?'Back to Today…':'Opening '+esc(tb)+'…')+'</span>';b.insertAdjacentHTML('beforebegin','<button class="lnk stay" data-act="autoStay">Stay here</button>');
  autoT=setTimeout(()=>{autoT=0;if(!document.hidden&&!ui.mv)act('tab',{v:to,auto:1})},3000)}
function fxFlush(){if(!fxHoldT)return;clearTimeout(fxHoldT);fxHoldT=0;render(true)}
/* The last count of a page: fill the ring where it is, show it for a moment, then draw the next screen.
   The count itself is saved straight away; only the drawing waits. Extra taps are ignored so they can't land on the next page. */
function fxFinish(b){const r=document.querySelector('#app .bring'),n=r&&r.querySelector('.num'),of=r&&+((r.getAttribute('aria-label')||'').match(/of (\d+)/)||[])[1];if(!n||+n.textContent+1<of)return false;
  tapLock=Date.now()+480;if(fxOff())return false;n.textContent=of;const l=r.querySelector('.c>span'),f=r.querySelector('.fg');if(l)l.textContent='Done';if(f){f.getAnimations().forEach(x=>x.cancel());f.setAttribute('stroke-dashoffset','0')}fxHoldT=setTimeout(fxFlush,320);return true}
function render(held){if(fxHoldT)return;const b=fxBefore();if(b&&held===true)b.bring=null;render0();
  if(ui.tTop){ui.tTop=0;const t=document.querySelector('#app .tile.big');if(t){const y=t.getBoundingClientRect().top;if(y<0)scrollTo(0,Math.max(0,scrollY+y-16))}}
  if(!ui.sim)fxAfter(b);autoNext()}
function render0(){if(ui.sim)return;mxSync();try{document.documentElement.dataset.eff=appDark()?'dark':'light'}catch(e){}
  const isStep=['memorize','recent','connection','revision'].includes(ui.tab);
  const v={weak:vWeakP,today:vToday,memorize:vMemorize,recent:vRecent,connection:vConnection,revision:vRevision,progress:vProgress,settings:vSettings}[ui.tab]||vToday,lost=LOST&&!DEMO&&ui.tab!=='settings';
  const nx=isStep&&!lost?nextStep(ui.tab):'';
  document.getElementById('app').innerHTML=(DEMO?`<div class="demo-bar"><span><b>Demo</b> · ${esc(amtLabel(ui.demo))} a day · nothing is saved</span><button data-act="demoExit">Exit demo</button></div>`:'')+(ui.tab==='today'?(needsSetup()?'':header()):isStep||ui.tab==='weak'?stepBar(ui.tab):ui.sset?'':`<div class="sbar2"><button class="back" data-act="tab" data-v="today">‹ Today</button></div>`)+`<main class="stack">${lost?`<section class="card"><div class="card-h"><h2>Your progress couldn’t be opened</h2></div><p class="muted">It’s still saved on this phone, and nothing has been erased. Close the app and open it again later, or restore a backup.</p><div class="row"><button class="btn pri" data-act="tab" data-v="settings">Open Settings</button></div></section>`:v()}</main>`+(isStep?`<div class="nxbar">${nx}</div>`:ui.tab==='weak'?`<div class="nxbar"><button class="btn pri block nxt" data-act="tab" data-v="today">‹ Back to Today</button></div>`:'')+helpSheet()+addSheet()+wkAddSheet();
  {const nv=document.getElementById('nav');nv.hidden=ui.tab==='today'&&needsSetup();nv.innerHTML=navHtml();ckFix(nv)}{const ap=document.getElementById('app');ap.classList.add('dnU','dk19');document.body.dataset.tab=ui.tab;ckFix(ap)}
  pushWidget();
}

/* ---------- Actions ---------- */
let wake=null;
function keepAwake(){if(wake||!navigator.wakeLock)return;navigator.wakeLock.request('screen').then(w=>{wake=w;w.addEventListener('release',()=>{wake=null})}).catch(()=>{})}
function buzz(){if(ui.sim)return;try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}}
/* Finishes the part once every page in it is ticked. `before` = the ticks to go back to on Undo. */
function revDoneCheck(before){const P=plan(),lb='Part '+P.partNo+' of '+P.nParts,all=P.portion.length&&P.portion.every(q=>S.revTicks[q]);
  if(!all||(P.rDone&&!ui.ahead))return '';act(P.rDone?'revAheadFinish':'revFinish',{});const top=S.revStack[S.revStack.length-1];if(top){top.before=before;save()}return lb}
const BULK=['recentAll','connAll','weakAll','revAll','revClear','mzClear','mzAll'];
function bulkLeft(a){const s=status();return a==='recentAll'?!s.yDone:a==='connAll'?s.cDone<s.cTotal:a==='mzAll'?false:a==='weakAll'?wkItems().some(x=>!x.doneToday):!s.rDone}
function act(a,d){const rBefore=a==='revChk'||a==='revAll'?plan().portion.filter(q=>S.revTicks[q]):null;

  if(BULK.includes(a)&&!ui.bulk&&!d.p&&!ui.sim){const b0=JSON.stringify(S);ui.bulk=1;try{act(a,d)}finally{ui.bulk=0}
    if(JSON.stringify(S)!==b0)rgOffer(b0,/Clear$/.test(a)||bulkLeft(a)?'All cleared':'All marked done');return}
  if(ui.rgU&&a!=='rgUndo'&&a!=='autoStay'&&!d.auto){ui.rgU=null;hideToast()}
  const t=TODAY(),st=S.settings,p=d.p?+d.p:null;let changed=true;
  switch(a){
    case 'rgUndo':if(ui.rgU){S=JSON.parse(ui.rgU);ui.tab=ui.rgT}ui.rgU=null;hideToast();refreshDone();save();render();return;
    case 'autoTog':S.settings.autoNext=!S.settings.autoNext;save();render();return;
    case 'autoStay':render();return;
    case 'lockTog':S.settings.lockLate=!S.settings.lockLate;refreshDone();save();render();return;

case 'sset':ui.seqAsk=null;ui.sset=d.v||null;ui.confirmReset=false;ui.msg='';render();window.scrollTo(0,0);return;
    case 'tab':if(!d.auto||!ui.rgU)hideToast();ui.help=null;ui.jOpen=null;ui.seqAsk=null;ui.sset=null;ui.tab=d.v;ui.ahead=ui.amtOpen=ui.wkAdd=false;ui.confirmReset=false;ui.msg='';ui.pendingImport=null;changed=false;render();window.scrollTo(0,0);return;
    case 'openStep':ui.openStep[p]=+d.i;render();return;
    case 'foldTog':ui.fold={...(ui.fold||{}),[d.v]:!(ui.fold||{})[d.v]};render();return;
    case 'amtTog':ui.amtOpen=!ui.amtOpen;render();return;
    case 'dayPpd':{ui.amtOpen=false;const wd=workTarget().date,lg=log(wd),v=normAmt(d.v),b=workTarget(),p0=b.pages[0],k0=p0?pkey(p0):null;if(v===st.ppd)delete lg.ppd;else lg.ppd=v;const a2=workTarget();if(p0&&a2.pages[0]===p0){const k1=pkey(p0);if(k1!==k0&&S.pp[k0]&&!S.pp[k1]){S.pp[k1]=S.pp[k0];delete S.pp[k0]}}ui.openStep={};break}
    case 'exportBk':exportBackup();return;
    case 'importPick':{const f=document.getElementById('importFile');if(f){f.value='';f.click()}return}
    case 'importNo':ui.pendingImport=null;render();return;
    case 'rescueUse':{const r=rescueInfo();if(!r)return;ui.pendingImport={state:r.state,when:'before the failed update',pages:r.pages,rescue:1};ui.msg='';render();return}
    case 'importYes':{if(!ui.pendingImport)return;S=normalize(ui.pendingImport.state);LOST=false;if(ui.pendingImport.rescue){try{localStorage.removeItem(LS+'-rescue')}catch(e){}ui.rescue=null}ui.pendingImport=null;ui.msg='Backup restored.';ui.openStep={};break}
    case 'inc':{const x=pst(p),z=st.steps.find(q=>q.id===d.id);if(!z)return;setCount(x,d.id,Math.min(z.count,getCount(x,d.id)+1));buzz();if(z.count>10)keepAwake();break}
    case 'dec':{mzUndo();const x=pst(p);setCount(x,d.id,getCount(x,d.id)-1);break}
    case 'tog':{const x=pst(p);if(getCount(x,d.id))mzUndo();setCount(x,d.id,getCount(x,d.id)?0:1);break}
    case 'recBad':{const x=pst(p);setCount(x,'rec',0);break}
    case 'stepMove':{const k=st.steps.findIndex(q=>q.id===d.id),m=k+(+d.dir);if(k<0||m<0||m>=st.steps.length)return;const t2=st.steps[k];st.steps[k]=st.steps[m];st.steps[m]=t2;break}
    case 'stepDel':st.steps=st.steps.filter(q=>q.id!==d.id);break;
    case 'stepAddStd':{const sd=STEP_STD.find(q=>q[0]===d.id);if(!sd||st.steps.some(z=>z.id===d.id))return;const z={id:d.id,on:true,req:true,count:sd[2]},ord=STEP_STD.map(q=>q[0]),oi=ord.indexOf(d.id),at=st.steps.findIndex(q=>ord.indexOf(q.id)>oi);if(at>=0)st.steps.splice(at,0,z);else st.steps.push(z);break}
case 'stepAdd':{const inp=document.getElementById('new-step');const v=(inp&&inp.value||'').trim();if(!v)return;st.steps.push({id:'c'+Date.now().toString(36),custom:true,label:v.slice(0,80),on:true,req:true,count:1});break}
    case 'complete':{const tp=workTarget();if(tp.done||!tp.pages.length)return;{if(status().locked)return}const L={n:Math.max(0,...S.lessons.map(l=>+l.n||0))+1,pages:tp.pages.slice(),date:tp.date,at:Date.now()};if(tp.keys&&tp.keys.length)L.keys=tp.keys.slice();if(tp.lines)L.lines=tp.lines.slice();if(tp.extra){L.manual=1;L.mx=1;S.mx.shift()}S.lessons.push(L);S.lessons.sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:(a.n-b.n));break}
    case 'strOpen':ui.strOpen=d.k;ui.jOpen=null;render();return;
    case 'jTog':ui.jOpen=ui.jOpen===d.k?null:d.k;render();return;
    case 'gridTog':ui.grid=!ui.grid;render();return;
    case 'wkOpen':ui.wkOpen=+d.p;render();return;
    case 'lessonRm':{const n=+d.n;S.lessons=S.lessons.filter(l=>+l.n!==n||!l.manual);delete S.cc[n];ITEMS=null;reviseReset();refreshDone();save();render();return;}
    case 'priorRm':{const st=S.settings;st.prior=(st.prior||'').split(/[,\s]+/).filter(t=>t&&t!==d.v).join(', ');ITEMS=null;reviseReset();refreshDone();save();render();return;}
    case 'repOpen':ui.repOpen=ui.repOpen===d.v?'':d.v;render();return;
    case 'seqAsk':ui.seqAsk=d.v===(st.seqDir||'nas')?null:d.v;render();return;
    case 'seqNo':ui.seqAsk=null;render();return;
    case 'seqYes':{const v=ui.seqAsk;ui.seqAsk=null;if(v)act('selSet',{for:'set-seqDir',v});return}
    case 'selSet':{const el=document.getElementById(d.for);if(el){el.value=d.v;el.dispatchEvent(new Event('change',{bubbles:true}))}return;}
    case 'ppdSet':S.settings.ppd=normAmt(d.v);refreshDone();save();render();return;
    case 'nudge':{const el=document.getElementById(d.for);if(el){const v=(parseInt(el.value,10)||0)+(+d.d);el.value=Math.max(+el.min||1,Math.min(+el.max||999,v));el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}))}return;}
    case 'sumTog':ui.sumOpen=!ui.sumOpen;render();return;
    case 'tOpen':ui.tOpen={[d.v]:!(ui.tOpen||{})[d.v]};ui.tTop=1;render();return;
    case 'mzAll':{if(status().locked)return;for(let i=0;i<40;i++){const w=workTarget();if(w.done||!w.pages.length)break;w.pages.forEach(p=>stepState(p,st).forEach(q=>setCount(pst(p),q.id,q.count)));act('complete',{})}return}
    case 'mzDone':{const b0=JSON.stringify(S),w=workTarget();if(w.done||!w.pages.length)return;{if(status().locked)return}w.pages.forEach(p=>stepState(p,st).forEach(q=>setCount(pst(p),q.id,q.count)));act('complete',{});rgOffer(b0,'Page '+range(w.pages)+' memorized');return}
    case 'y':{const x=plan().recent.find(q=>q.key===d.k);if(!x||x.doneToday)return;const lg=log();if(!lg.yc)lg.yc={};lg.yc[x.key]=Math.min(x.target,(lg.yc[x.key]||0)+1);
      if(lg.yc[x.key]>=x.target){const l=x.l;l.psd=l.sd||null;l.st=tSt(l,x.tr)+1;l.sd=t;ui.strOpen=null;if(x.k+1>=x.tr.lad.length)setTimeout(()=>toast((l.pages.length>1?'Pages ':'Page ')+range(l.pages)+' · Moves to Seal tomorrow'),30)}buzz();keepAwake();break}
    case 'yUndo':{const x=plan().recent.find(q=>q.key===d.k);if(!x)return;const lg=log();if(!lg.yc)lg.yc={};const l=x.l;
      if(x.doneToday){if(l.ccAdded){S.cc[l.n]=Math.max(0,(S.cc[l.n]||0)-1);delete l.ccAdded}l.st=Math.max(0,tSt(l,x.tr)-1);l.sd=l.psd||null;delete l.psd;lg.yc[x.key]=x.target-1;break}
      lg.yc[x.key]=Math.max(0,(lg.yc[x.key]||0)-1);break}
    case 'ladAdd':{freezeGraduates();const a=st.ladder||(st.ladder=DEF_LADDER.slice());if(a.length<7)a.push(Math.max(1,Math.ceil(a[a.length-1]/2)));break}
    case 'ladRm':{const a=st.ladder||(st.ladder=DEF_LADDER.slice());if(a.length>1){freezeGraduates();a.splice(+d.i,1)}break}
    case 'wladRm':{const a=st.weakLad||(st.weakLad=DEF_WEAK.slice());if(a.length>1)a.splice(+d.i,1);break}
    case 'wladAdd':{const a=st.weakLad||(st.weakLad=DEF_WEAK.slice());if(a.length<7)a.push(Math.max(1,Math.ceil(a[a.length-1]/2)));break}
    case 'conn':{const lg=log();const n=d.n;if(lg.conn[n]){delete lg.conn[n];S.cc[n]=Math.max(0,(S.cc[n]||0)-1)}else{const P0=plan(),l0=P0.conn.find(x=>String(x.n)===String(n));if(l0&&Math.min(P0.tgt-1,ccBefore(l0.n,lg))+1>=P0.tgt)setTimeout(()=>toast((l0.pages.length>1?'Pages ':'Page ')+range(l0.pages)+' · Seal complete · Moves to Revise'),30);lg.conn[n]=1;S.cc[n]=(S.cc[n]||0)+1;buzz()}break}
    case 'connAll':{const lg=log(),P=plan();const all=P.conn.every(l=>lg.conn[l.n]);P.conn.forEach(l=>{const n=l.n;if(all){if(lg.conn[n]){delete lg.conn[n];S.cc[n]=Math.max(0,(S.cc[n]||0)-1)}}else if(!lg.conn[n]){lg.conn[n]=1;S.cc[n]=(S.cc[n]||0)+1}});break}
case 'help':ui.help=d.v;render();return;
case 'helpClose':ui.help=null;render();return;
    case 'recentAll':{const R=plan().recent,all=R.length&&R.every(x=>x.doneToday);R.filter(x=>x.doneToday===all).forEach(x=>act('yFill',{k:x.key}));return}
    case 'weakAll':{const W=wkItems(),all=W.length&&W.every(x=>x.doneToday);W.filter(x=>x.doneToday===all).forEach(x=>act('wkFill',{p:String(x.p)}));return}
    case 'yFill':{const x=plan().recent.find(q=>q.key===d.k);if(!x)return;if(x.doneToday){for(let i=0;i<x.target&&(plan().recent.find(q=>q.key===d.k)||{}).count>0;i++)act('yUndo',{k:d.k})}else{const b0=JSON.stringify(S);for(let i=x.count;i<x.target;i++)act('y',{k:d.k});rgOffer(b0,'Page '+range(x.l.pages)+' done')}return}
    case 'wkFill':{const x=wkItems().find(q=>q.p===+d.p);if(!x)return;if(x.doneToday){for(let i=0;i<x.target&&(wkItems().find(q=>q.p===+d.p)||{}).count>0;i++)act('wkUndo',{p:d.p})}else{const b0=JSON.stringify(S);for(let i=x.count;i<x.target;i++)act('wkClean',{p:d.p});rgOffer(b0,'Page '+d.p+' done')}return}
    case 'addOpen':ui.add={to:d.v||'recent',by:(ui.add0||'pages')==='lines'&&d.v==='full'?'pages':ui.add0||'pages',k:1,day:1};render();return;
    case 'addClose':ui.add=null;render();return;
    case 'addSet':if(ui.add){ui.add[d.k]=d.v;if(d.k==='by')ui.add0=d.v;render()}return;
    case 'addGo':{const ad=ui.add;if(!ad)return;const U=addUnits(ad);if(!U.length)return;const lad=pageLadder(),tgt=sealDays();const back=k=>{const x=fromKey(t);x.setDate(x.getDate()-k);return dk(x)};
      const rec={ns:[],prior:st.prior||''};
      if(ad.to==='new'){if(U.length>10)return;const mem=memorizedSet(),mxs=S.mx||[],b=(()=>{const m=S.mx;S.mx=[];const r=todaysPages();S.mx=m;return r})(),out=[];
        U.forEach(u=>{const p=u.pages[0];let ln=u.lines?u.lines.slice():null;const has=[...S.lessons.filter(l=>l.lines&&l.pages[0]===p).map(l=>l.lines),...(!b.finished&&b.pages.includes(p)?[b.lines||[1,PL(p)]]:[]),...mxs.filter(q=>q.pages[0]===p).map(q=>q.lines||[1,PL(p)])];
          if(mem.has(p))return;(has.length?gaps(ln?ln[0]:1,ln?ln[1]:PL(p),has):[ln]).forEach(g=>{const q={pages:u.pages.slice()};if(u.keys)q.keys=u.keys.slice();if(g)q.lines=g;mxKey(q).forEach(k=>{delete S.pp[k]});out.push(q)})});
        ui.add=null;if(!out.length){render();toast('Already memorized or in today’s list','info');return}
        S.mx=mxs.concat(out);rec.mx=out;ui.lastAdd=rec;save();render();toast(out.length+' page'+(out.length>1?'s':'')+' added to Memorize'+(out.length<U.length?' · '+(U.length-out.length)+' already there':''),'addUndo');return}let nx=Math.max(0,...S.lessons.map(l=>+l.n||0))+1;const known=ad.to==='full'?priorSet():null,V=known?U.filter(u=>!known.has(u.pages[0])):notActive(U);
      if(!V.length){ui.add=null;render();toast(known?'Already in Revise':'Already in Strengthen or Seal','info');return}const ps=[...new Set(V.map(u=>u.pages[0]))].sort((x,y)=>x-y);
      if(ad.to==='full')st.prior=[(st.prior||'').trim(),range(ps)].filter(Boolean).join(', ');
      else V.forEach(u=>{const L={n:nx++,pages:u.pages.slice(),manual:1,at:Date.now()};if(u.keys)L.keys=u.keys.slice();if(u.lines)L.lines=u.lines.slice();
        if(ad.to==='lock'){const k=Math.max(1,Math.min(lad.length,+ad.k||1));L.date=back(k);if(k>=2){L.st=k-1;L.sd=back(1)}}
        else{const dd=Math.max(1,Math.min(tgt,+ad.day||1));L.date=back(lad.length+dd);L.st=lad.length;L.sd=back(dd);S.cc[L.n]=dd-1}
        S.lessons.push(L);rec.ns.push(L.n)});
      S.lessons.sort((x,y)=>x.date<y.date?-1:x.date>y.date?1:(x.n-y.n));
      ui.lastAdd=rec;ui.add=null;reviseReset();refreshDone();save();render();
      toast((V.length===1&&V[0].lines?cap(linesTxt(V[0].lines))+' of p. '+V[0].pages[0]:ps.length+' page'+(ps.length>1?'s':''))+' added to '+({lock:'Strengthen',recent:'Seal',full:'Revise'})[ad.to],'addUndo');return}
    case 'addUndo':{const r=ui.lastAdd;if(!r)return;if(r.mx){S.mx=(S.mx||[]).filter(q=>!r.mx.includes(q));ui.lastAdd=null;hideToast();save();render();return}S.lessons=S.lessons.filter(l=>!r.ns.includes(l.n));r.ns.forEach(n=>delete S.cc[n]);st.prior=r.prior;ui.lastAdd=null;reviseReset();hideToast();refreshDone();save();render();return}
    case 'revJuzMode':{if(d.v==='all')delete st.revJuz;else if(!Array.isArray(st.revJuz)){const mem=memorizedSet();st.revJuz=JUZ.map((_,i)=>i+1).filter(j=>[...mem].some(p=>juzOf(p)===j))}reviseReset();refreshDone();save();render();return}
    case 'revJuzTog':{const j=+d.v;if(!Array.isArray(st.revJuz))return;st.revJuz=st.revJuz.includes(j)?st.revJuz.filter(x=>x!==j):st.revJuz.concat(j).sort((x,y)=>x-y);reviseReset();refreshDone();save();render();return}
    case 'mv':{const ln=d.ln?d.ln.split('-').map(Number):null;mvOpen(p,ln&&ln.length===2&&!(ln[0]<=1&&ln[1]>=PL(p))?ln:null,d.ctx||null);return}
    case 'mvPlus':case 'mvMinus':{const c=ui.mv&&mvCtxInfo(ui.mv.ctx);if(!c)return;if(c.tick){if(a==='mvPlus'){if(!c.done)mvTick()}else mvUntick();return}const [aa,dd]=a==='mvPlus'?c.plus:c.minus;if(a==='mvPlus'&&c.done)return;act(aa,dd);mvCnt();if(a==='mvPlus'&&(mvCtxInfo(ui.mv.ctx)||{}).done)ui.mv.at=Date.now();return}
    case 'mvNext':{if(!ui.mv||Date.now()-(ui.mv.at||0)<700)return;const x=mvNextOf(ui.mv.ctx);if(!x){mvClose();return}hideToast();if(x.ctx[0]==='y')ui.strOpen=x.ctx.slice(2);else ui.wkOpen=x.p;render();mvOpen(x.p,x.ln&&!(x.ln[0]<=1&&x.ln[1]>=PL(x.p))?x.ln:null,x.ctx);mvCnt();return}
    case 'mvMzBack':{const L=S.lessons.find(l=>l.n===d.n);if(!L)return;S.lessons.splice(S.lessons.indexOf(L),1);delete S.cc[L.n];if(L.mx)(S.mx=S.mx||[]).unshift(mxOf(L));const x=pst(p);setCount(x,d.id,getCount(x,d.id)-1);break}
    case 'mvClose':mvClose();return;
    case 'mvZoom':{const zs=[1,1.25,1.5,1.75];st.mvZoom=zs[(zs.indexOf(mvZ())+1)%zs.length];save();mvRender();return}
    case 'mvGo':mvGo(+d.dir);return;
    case 'mvRetry':mvRender();return;
    case 'mvFocus':if(ui.mv){ui.mv.focus=!ui.mv.focus;ui.mv.shown=0;mvRender()}return;
    case 'mvTest':if(ui.mv){ui.mv.test=!ui.mv.test;ui.mv.shown=0;mvRender()}return;
    case 'mvReveal':case 'mvTap':if(ui.mv&&ui.mv.test&&ui.mv.shown<(ui.mv.total||0)){ui.mv.shown++;mvRender()}return;
    case 'mvHide':if(ui.mv){ui.mv.shown=0;mvRender()}return;
    case 'obGo':ui.ob=Math.max(1,Math.min(3,+d.v||1));render();window.scrollTo(0,0);return;
    case 'obDir':{const v=d.v==='baqarah'?'baqarah':'nas';if(v!==(st.seqDir||'nas')){st.seqDir=v;st.priorTo=0;st.priorPart=0;ITEMS=null}ui.ob=ui.ob||1;break}
    case 'obAmt':st.ppd=normAmt(d.v);ui.ob=3;break;
    case 'obDone':S.setupSeen=1;if(fwd()&&!(st.priorTo>0))st.priorTo=1;ui.ob=0;S.round=null;window.scrollTo(0,0);break;
    case 'intSet':{const k=d.v;if(k!=='custom'){freezeGraduates();setInt(INT[k])}else{ui.repOpen=ui.repOpen||'m';setTimeout(()=>{const e=document.querySelector('.rpl');if(e)e.scrollIntoView({behavior:'smooth',block:'start'})},30)}break}
    case 'demo':demoRun(d.v);return;
    case 'demoExit':DEMO=false;location.reload();return;
    case 'pauseTog':{if(S.pause&&S.pause.on)S.pause={on:false};else S.pause={on:true,since:t};break}
    case 'wkClean':{const w=S.wk[p];if(!w)return;const x=wkItems().find(q=>q.p===p);if(!x||x.doneToday)return;if(w.dn&&w.dn<t){w.k=(w.k|0)+1;w.dn=null}if(w.cd!==t){w.cd=t;w.c=0}w.c++;buzz();if(w.c>=x.target)w.dn=t;break}
    case 'wkUndo':{const w=S.wk[p];if(!w)return;if(w.dn===t){w.dn=null;w.cd=t;w.c=Math.max(0,(wkItems().find(q=>q.p===p)||{target:1}).target-1);break}if(w.cd===t&&w.c>0){w.c--;break}return}
    case 'wkAddOpen':ui.wkAdd=true;render();return;
    case 'wkAddClose':ui.wkAdd=false;render();return;
    case 'wkRange':{const n=+document.getElementById('wk-s').value,per=Math.max(1,+document.getElementById('wk-n').value||2),mem=memorizedSet();const ps=surahBlock(n).filter(p=>mem.has(p)&&!S.wk[p]);ps.forEach((q,i)=>{const d=fromKey(t);d.setDate(d.getDate()+Math.floor(i/per));S.wk[q]={since:dk(d),k:0,c:0,cd:null,dn:null}});ui.wkAdd=false;save();render();toast(ps.length?ps.length+' page'+(ps.length>1?'s':'')+' added · '+per+' a day':'Already on the list');return}
    case 'mis':{const ps=String(d.ps).split(',').map(Number);const on=ps.some(q=>S.wk[q]);ps.forEach(q=>{if(on){delete S.wk[q]}else{S.wk[q]={since:wkSlot(t),k:0,c:0,cd:null,dn:null}}});
      if(!on){refreshDone();save();render();mvFlag();toast('Marked weak · extra practice starts tomorrow');return}refreshDone();save();render();mvFlag();return}
    case 'revAll':{const P=plan();const all=P.portion.every(q=>S.revTicks[q]);P.portion.forEach(q=>{if(all)delete S.revTicks[q];else S.revTicks[q]=1});break}
    case 'revChk':{if(S.revTicks[p])delete S.revTicks[p];else{S.revTicks[p]=1;buzz()}break}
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
      S.round=JSON.parse(top.round);const tk0=d.all?(top.ticks||[]):top.before||(top.ticks||[]).slice(0,-1);if(top.extra){const ex=S.revExtra[t]||[];ex.pop();if(!ex.length)delete S.revExtra[t]}else{delete S.revLog[top.date];delete S.revNum[top.date]}
      tk0.forEach(q=>S.revTicks[q]=1);ui.ahead=false;break}
    case 'defaults':{ui.confirmReset=false;freezeGraduates();const keep={seqDir:st.seqDir,priorTo:st.priorTo,priorPart:st.priorPart,ppd:st.ppd,prior:st.prior,rest:st.rest,theme:st.theme,mvTheme:st.mvTheme,dayStart:st.dayStart};S.settings={...defSettings(),...keep};reviseReset();break}
    case 'revClear':{const top=S.revStack[S.revStack.length-1];if(!top||!(top.date>=t||top.doneOn===t))return;const tk=(top.ticks||[]).slice();act('revUndo',{all:1});if(d.p)delete S.revTicks[d.p];else tk.forEach(q=>delete S.revTicks[q]);break}
    case 'mzClear':{const L=mzToday();L.slice().reverse().forEach(mzBack);if(L.length)S.pp={...S.pp};break}
    case 'mzUn':{const L=mzToday().find(l=>l.n===+d.n);if(L)mzBack(L);break}
    case 'mxRm':{if(S.mx)S.mx.splice(+d.i,1);break}
    case 'undoDone':{const L=ui.lastDone;if(!L)return;const i=S.lessons.indexOf(L);if(i<0)return;S.lessons.splice(i,1);delete S.cc[L.n];if(L.mx)(S.mx=S.mx||[]).unshift(mxOf(L));ui.lastDone=null;break}
    case 'reset':ui.confirmReset=true;changed=false;break;
    case 'resetNo':ui.confirmReset=false;changed=false;break;
    case 'resetYes':LOAD_FAIL=LOST=false;S=fresh();ui.confirmReset=false;ui.tab='today';break;
    default:return;
  }
  if(p!=null&&['inc','dec','tog','recBad'].includes(a))delete ui.openStep[p];
  if(['undoDone','revUndo'].includes(a))hideToast();
  if(changed){refreshDone();save()}
  // finishing the last step saves the page; ticking the last page finishes the part
  if(['inc','tog'].includes(a)){const w=workTarget();if(!w.done&&w.pages.length&&w.pages.every(pageReady)){if(!status().locked){const what=w.lines?linesTxt(w.lines).replace(/^l/,'L')+' of p. '+w.pages[0]:'Page '+range(w.pages);act('complete',{});ui.lastDone=S.lessons.reduce((m,l)=>l.at&&(!m||l.at>m.at)?l:m,null);toast(what+' memorized','undoDone');return}}}
  if(a==='revChk'||a==='revAll'){const m=revDoneCheck(rBefore);if(m){toast(m+' done','revUndo');return}}
  render();
}
document.addEventListener('click',e=>{const r=e.target.closest&&e.target.closest('.pg-r,div.rw');if(r&&!e.target.closest('button,a,input,select,label')){const b=r.querySelector('.spl .pl')||(!r.querySelector('.spl')&&r.querySelector('.cb'));if(b){e.preventDefault();e.stopPropagation();b.click()}}},true);
document.addEventListener('click',e=>{if(e.target.closest('[data-stop]')&&!e.target.closest('[data-act]:not([data-stop]):not(#help):not(#addsh)'))return;const b=e.target.closest('[data-act]');if(!b||b.disabled)return;
  const cnt=b.matches('.bring,.pm.mn')&&['inc','y','wkClean'].includes(b.dataset.act);if(cnt&&Date.now()<tapLock)return;
  if(!cnt||!fxFinish(b)){fxFlush();if(!b.isConnected&&b.closest('main'))return}
  fxTicked=b.matches('.pr2 .tk2')&&['conn','revChk'].includes(b.dataset.act)?b:null;act(b.dataset.act,b.dataset);fxTicked=null});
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
document.addEventListener('input',e=>{if(e.target.dataset&&e.target.dataset.add&&ui.add){ui.add[e.target.dataset.add]=e.target.value;addLive();return}
  const c=e.target.closest&&e.target.closest('[data-calc]');if(!c)return;const box=c.closest('.calc'),N=Math.max(1,+box.dataset.n||1),v=parseInt(c.value,10);if(!(v>0))return;
  if(c.dataset.calc==='ppd')box.querySelector('[data-calc=days]').value=Math.ceil(N/v);else box.querySelector('[data-calc=ppd]').value=Math.ceil(N/v)});
document.addEventListener('change',e=>{
  if(e.target.id==='day-amt'){act('dayPpd',{v:e.target.value});return}
  if(e.target.dataset&&e.target.dataset.add&&ui.add){ui.add[e.target.dataset.add]=e.target.value;if(e.target.tagName==='SELECT')addLive();return}
  if(e.target.id==='rev-start'){let v=parseInt(e.target.value,10);if(v>=1&&v<=TOTAL){S.revLast=v-1;S.round=null;refreshDone();save()}setTimeout(render,0);return}
  {const t=e.target,lk=t.dataset&&(t.dataset.lad!=null?'ladder':t.dataset.wlad!=null?'weakLad':null);if(lk){const i=+(t.dataset.lad!=null?t.dataset.lad:t.dataset.wlad);let v=parseInt(t.value,10);v=isNaN(v)?1:Math.max(1,Math.min(500,v));const a=S.settings[lk]||(S.settings[lk]=(lk==='ladder'?DEF_LADDER:DEF_WEAK).slice());a[i]=v;refreshDone();save();setTimeout(render,0);return}}
  const cc=e.target.closest&&e.target.closest('[data-calc]');if(cc){const box=cc.closest('.calc'),N=Math.max(1,+box.dataset.n||1);let v=parseInt(cc.value,10);if(!(v>0))v=1;const nv=Math.max(1,Math.min(604,cc.dataset.calc==='ppd'?v:Math.ceil(N/v)));if(nv!==S.settings.revPpd){S.settings.revPpd=nv;reviseReplan();refreshDone();save()}setTimeout(render,0);return}
  if(e.target&&e.target.id==='importFile'){const f=e.target.files&&e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const o=JSON.parse(r.result);const st=o&&o.app==='tikrar-tracker'?o.state:(o&&o.settings&&o.lessons?o:null);if(!st)throw 0;const n=normalize(st),prev=S;S=n;const pages=memorizedSet().size;S=prev;ui.pendingImport={state:st,when:o.exported?new Date(o.exported).toLocaleDateString(undefined,{month:'short',day:'numeric',year:'numeric'}):'this file',pages,lessons:n.lessons.length};ui.msg=''}catch(err){ui.pendingImport=null;ui.msg='That file isn’t a Tikrar backup.'}render()};r.readAsText(f);return}
  const lb=e.target.closest('[data-step-label]');if(lb){const z=S.settings.steps.find(q=>q.id===lb.dataset.stepLabel);if(z){const v=lb.value.trim().slice(0,80);if(z.custom){if(v)z.label=v}else{if(v&&v!==STEP_NAMES[z.id])z.label=v;else delete z.label}}refreshDone();save();render();return}
  const sc=e.target.closest('[data-stepcount]');if(sc){const z=S.settings.steps.find(q=>q.id===sc.dataset.stepcount);if(z){let v=parseInt(sc.value,10);z.count=isNaN(v)?1:Math.max(1,Math.min(500,v));}refreshDone();save();render();return}
  const el=e.target.closest('[data-set]');if(!el)return;
  if(el.dataset.set==='ppd'){S.settings.ppd=normAmt(el.value);refreshDone();save();render();return}const k=el.dataset.set,st=S.settings;
  if(k==='mvTheme')st.mvTheme=['light','dark'].includes(el.value)?el.value:'auto';
  else if(k==='theme'){st.theme=['light','dark'].includes(el.value)?el.value:'auto';applyTheme()}
  else if(k==='seqDir'){const nv=el.value==='baqarah'?'baqarah':'nas';const bk=S.seqBack;if(nv!==(st.seqDir||'nas')&&bk&&bk.dir===nv&&bk.a===(st.prior||'')+'|'+(st.priorTo||0)+'|'+(st.priorPart||0)){Object.assign(st,{seqDir:nv,prior:bk.prior,priorTo:bk.priorTo,priorPart:bk.priorPart});delete S.seqBack;ITEMS=null}else if(nv!==(st.seqDir||'nas')){const was={dir:st.seqDir||'nas',prior:st.prior||'',priorTo:st.priorTo||0,priorPart:st.priorPart||0};const ps=[...priorSet()].sort((x,y)=>x-y),rg=[];ps.forEach(q=>{const r=rg[rg.length-1];if(r&&r[1]===q-1)r[1]=q;else rg.push([q,q])});st.prior=rg.map(r=>r[0]===r[1]?''+r[0]:r[0]+'-'+r[1]).join(', ');st.priorTo=0;st.priorPart=0;st.seqDir=nv;ITEMS=null;if(nv==='baqarah'&&!priorSet().has(1)&&!S.lessons.length)st.priorTo=1;S.seqBack={...was,a:(st.prior||'')+'|'+(st.priorTo||0)+'|'+(st.priorPart||0)}}}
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
