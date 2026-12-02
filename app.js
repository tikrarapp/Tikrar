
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
function surahsOn(p){const on=SURAHS.filter(([,st])=>st===p).map(([n])=>n);return on.length?on:[surahOf(p)]}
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
const DEF={ladder:[10,5],partReps:10,partKeep:0,dayStart:3,joinReps:0,weakClear:20,weakL1:10,weakL2:20,weakL3:40,priorConn:0,steps:STEP_DEF.map(x=>({...x})),priorTo:0,priorPart:0,order:"surah",startPage:604,dir:-1,ppd:'half',listen:3,rec:3,reps:40,yreps:5,connTarget:10,cycle:6,revPpd:20,rest:[],prior:""};
const LS='tikrar-tracker-v1';
const CLIENT=Math.random().toString(36).slice(2);
function fresh(){return{v:1,setup:false,settings:{...DEF},lessons:[],logs:{},done:{},revCursor:0,weak:{},miss:{},cc:{},pp:{},wk:{},wkNo:{},recovered:[],revLog:{},revStack:[],revExtra:{},revNum:{},revTicks:{},round:null,rm:null,steps2:1,updated:0}}
function repairLessons(s){let n=0;const td=dk();
  s.lessons.sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:(a.n-b.n));
  const seen={};const before=s.lessons.length;s.lessons=s.lessons.filter(l=>{const k=((l.keys&&l.keys[0])||l.pages.join(','))+'@'+(l.lines?l.lines.join('-'):'all');if(seen[k]&&!(l.st>0))return false;seen[k]=1;return true});n+=before-s.lessons.length;
  const ends={};s.lessons.forEach(l=>{if(!l.lines)return;const key=(l.keys&&l.keys[0])||String(l.pages[0]);const prev=ends[key]||0;if(l.lines[0]<=prev&&prev<PL(l.pages[0])){const len=l.lines[1]-l.lines[0];const a=prev+1;l.lines=[a,Math.min(PL(l.pages[0]),a+len)];n++}ends[key]=Math.max(prev,l.lines[1])});
  let li=-1;s.lessons.forEach((l,i)=>{if(l.date<td&&l.st>0)li=i});s.lessons.forEach((l,i)=>{if(i<li&&!(l.st>0)){l.st=99;l.sd=l.date;n++}});
  if(n)s.updated=Date.now();return n}
function normalize(o){const f=fresh();if(!o||typeof o!=='object')return f;const s={...f,...o};if(o.settings&&!o.v51){o.settings.partKeep=0;o.settings.joinReps=0;if(!o.settings.revPpd)o.settings.revPpd=20;o.settings.lockLate=false;const W=o.wk||{};Object.keys(W).forEach(k=>{W[k]={since:W[k].since||dk(),k:0,c:0,cd:null,dn:null}})}s.v51=1;if(!s.ext)s.ext={};if(!o.v55){if(s.settings){s.settings.ppd=normAmt(s.settings.ppd);if(s.settings.ladder&&s.settings.ladder.length>2)s.settings.ladder=s.settings.ladder.slice(0,2)}if(s.rm&&s.rm.on)s.rm={...s.rm,on:false}}s.v55=1;if(!o.v58h){if(o.v55&&s.settings&&s.settings.ppd==='8L')s.settings.ppd='half'}s.v58h=1;if(o.lessons&&!o.fixJ4){s.fixJ4=1;if(o.settings&&o.settings.joinReps===30)o.settings.joinReps=20;const yd=fromKey(dk());yd.setDate(yd.getDate()-1);const ydk=dk(yd);(o.lessons||[]).forEach(l=>{if(l.lines&&!l.virtual&&!(l.lines[0]<=1&&l.lines[1]>=PL(l.pages[0]))&&!(l.lines[0]>1&&l.lines[1]>=PL(l.pages[0]))&&(l.st||0)>=1&&l.sd&&l.sd<ydk)l.st=99})}else s.fixJ4=1;s.rm=o.rm&&typeof o.rm==='object'?{...rmFresh(),...o.rm}:null;s.settings={...DEF,...(o.settings||{})};if(o.settings&&!o.settings.order)s.settings.order=o.settings.dir===-1?'backward':'forward';['logs','done','weak','miss','cc','pp','wk','wkNo','revExtra','revNum','revTicks'].forEach(k=>{if(!s[k]||typeof s[k]!=='object')s[k]={}});if(!Array.isArray(s.lessons))s.lessons=[];s.lessons.sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:(a.n-b.n));if(!s.fixLad){s.fixLad=1;const td=dk();s.lessons.forEach(l=>{if(l.st!=null)return;if(l.yDate){if(l.yDate===td){l.st=1;l.sd=td}else{l.st=99;l.sd=l.yDate}}else l.st=0})}if(!Array.isArray(s.settings.ladder)||!s.settings.ladder.length)s.settings.ladder=[10,5];if(!s.fixLad2){s.fixLad2=1;if(s.settings.joinReps===40)s.settings.joinReps=30;s.lessons.forEach(l=>{if(l.lines&&l.lines[0]>1&&l.lines[1]>=PL(l.pages[0])&&l.qt==null&&(l.st||0)>0){l.qt=1;l.qd=l.sd||l.date}})}repairLessons(s);
  if(!o.steps2){s.steps2=1;s.settings.steps=STEP_DEF.map(x=>({...x}));s.settings.priorConn=0}
  if(!s.fixYq){s.fixYq=1;const lim=fromKey(dk());lim.setDate(lim.getDate()-7);const lk=dk(lim);s.lessons.forEach(l=>{if(!l.yDate&&l.date<lk)l.yDate=l.date});const tg=s.logs[dk()];if(tg&&tg.y){const pr=s.lessons.filter(l=>l.date<dk()&&!l.yDate);if(pr.length){tg.yc=tg.yc||{};tg.yc[pr[pr.length-1].n]=tg.y}}}
  if(!s.fix3am&&s.lessons.length){s.fix3am=1;const last=s.lessons[s.lessons.length-1];const td=dk();if(last&&!last.at&&last.date===td){const y=fromKey(td);y.setDate(y.getDate()-1);const yk=dk(y);if(!s.lessons.some(l=>l.date===yk)){last.date=yk;s.updated=Date.now()}}}else if(!s.fix3am)s.fix3am=1;s.lessons.forEach(l=>{if(l.half){l.lines=l.half===1?[1,8]:[9,15];delete l.half}});Object.keys(s.pp||{}).forEach(k=>{const m=k.match(/^(\d+)h([12])$/);if(m){s.pp[m[1]+'L'+(m[2]==='1'?1:9)]=s.pp[k];delete s.pp[k]}});Object.values(s.logs||{}).forEach(g=>{if(g&&g.ppd!=null)g.ppd=normAmt(g.ppd)});if(!s.revLog||typeof s.revLog!=='object')s.revLog={};if(!s.revExtra||typeof s.revExtra!=='object')s.revExtra={};{const td=dk();Object.keys(s.revLog).filter(k=>k>td).sort().forEach(k=>{(s.revExtra[td]=s.revExtra[td]||[]).push(s.revLog[k]);delete s.revLog[k]});(s.revStack||[]).forEach(e=>{if(e.date>td){e.date=td;e.extra=true}})}if(!Array.isArray(s.revStack))s.revStack=[];{const tg=s.logs&&s.logs[dk()];if(tg&&tg.revDone&&tg.revPortion&&!s.revLog[dk()]){s.revLog[dk()]=tg.revPortion;s.revStack.push({date:dk(),prev:tg.revPrev||0})}}if(!Array.isArray(s.recovered))s.recovered=[];if(!o.wk20){s.settings.weakClear=20;s.wk20=1}if(!o.wkLv){s.wkLv=1;s.settings.weakL2=s.settings.weakClear||20;Object.keys(s.wk||{}).forEach(k=>{if(!s.wk[k].level)s.wk[k].level=2})}Object.keys(s.weak).forEach(k=>{if(s.weak[k]&&!s.wk[k])s.wk[k]={since:dk(),reviews:0,clean:0,mistakes:0,last:null,note:''}});s.weak={};Object.keys(s.wk).forEach(k=>s.weak[k]=1);if(!o.pp){const tl=s.logs[dk()];if(tl&&tl.pages)Object.keys(tl.pages).forEach(k=>{s.pp[k]=tl.pages[k]})}s.settings.order='surah';s.settings.startPage=TOTAL;if(!Array.isArray(s.settings.rest))s.settings.rest=[];if(!Array.isArray(s.settings.steps))s.settings.steps=STEP_DEF.map(x=>({...x}));s.settings.steps=s.settings.steps.filter(x=>x&&x.id&&(STEP_NAMES[x.id]||x.custom));STEP_DEF.forEach(d=>{if(!s.settings.steps.some(x=>x.id===d.id))s.settings.steps.push({...d,on:false})});s.settings.steps.forEach(z=>{if(!(z.count>=1))z.count=z.id==='listen'?(o.settings&&o.settings.listen)||3:z.id==='rec'?(o.settings&&o.settings.rec)||3:z.id==='reps'?(o.settings&&o.settings.reps)||40:1});s.settings.ppd=normAmt(s.settings.ppd);return s}
const AMTS=['1L','2L','3L','4L','5L','6L','7L','half','8L','9L','10L','11L','12L','13L','14L','1','2','3'];
let S=fresh();let LOAD_FAIL=false;
(function(){let raw=null;try{raw=localStorage.getItem(LS)}catch(e){}
  if(!raw)return;
  try{const o=JSON.parse(raw);S=normalize(o);try{if((o.lessons||[]).length||(o.settings&&o.settings.priorTo))localStorage.setItem(LS+'-bak',raw)}catch(e){}}
  catch(e){LOAD_FAIL=true;try{localStorage.setItem(LS+'-rescue',raw)}catch(_){}}
  if(LOAD_FAIL){try{const b=localStorage.getItem(LS+'-bak');if(b)S=normalize(JSON.parse(b))}catch(e){}}
})();
const ui={info:{},openStep:{},tab:'today',confirmReset:false,confirmUndo:false,sync:'device'};

function dayStartH(){const v=S&&S.settings?S.settings.dayStart:3;return v>=0&&v<=6?v:3}
function appNow(){return new Date(Date.now()-dayStartH()*3600e3)}
function dk(d=appNow()){const z=n=>String(n).padStart(2,'0');return d.getFullYear()+'-'+z(d.getMonth()+1)+'-'+z(d.getDate())}
const TODAY=()=>dk();
function fromKey(k){return new Date(k+'T12:00:00')}
function isRest(k){return false}
function normAmt(v){if(v===0.5||v==='0.5')return'half';v=String(v);if(v==='15L')return'1';return AMTS.includes(v)?v:'1'}
function amtPages(k){return /L$/.test(k)?parseInt(k)/15:k==='half'?0.5:parseInt(k)}
function amtLabel(k){return /L$/.test(k)?(parseInt(k)===1?'1 line':parseInt(k)+' lines'):k==='half'?'½ page':(k==='1'?'1 page':k+' pages')}
function linesTxt(ln){return ln[0]===ln[1]?'line '+ln[0]:'lines '+ln[0]+'–'+ln[1]}
function dayPpd(t=TODAY()){const lg=S.logs[t];return normAmt((lg&&lg.ppd)||S.settings.ppd)}
function log(day=TODAY()){return S.logs[day]||(S.logs[day]={pages:{},conn:{},revChk:{},y:0})}
function aheadMemDate(){let m=TODAY();S.lessons.forEach(l=>{if(l.date>m)m=l.date});const d=fromKey(m);for(let i=0;i<30;i++){d.setDate(d.getDate()+1);const k=dk(d);if(!isRest(k))return k}return dk(d)}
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
function infoOpen(k){if(ui.info[k]==null){const seen=S.seenInfo||(S.seenInfo={});ui.info[k]=!seen[k];if(!seen[k]){seen[k]=1;setTimeout(save,0)}}return ui.info[k]}
function infoBox(k,html){return infoOpen(k)?`<div class="info">${html}</div>`:''}
function nextStep(tab){const s=status(),L=todaySteps(s),me=L.find(x=>x.tab===tab);if(!me)return '';const i=L.indexOf(me);
  if(me.st==='todo'){const nx=L.slice(i+1).find(x=>x.st!=='empty');return nx?`<button class="nxq" data-act="tab" data-v="${nx.tab}">Next: ${esc(nx.t)} ›</button>`:''}
  const nx=L.slice(i+1).concat(L.slice(0,i)).find(x=>x.st==='todo');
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
function intVals(){const st=S.settings,z=st.steps.find(q=>q.id==='reps');const l=st.ladder||[10,5];return[z?z.count|0:0,l[0]|0,l[1]|0]}
function intKey(){if(S.settings.intensity==='custom')return 'custom';const v=intVals();return Object.keys(INT).find(k=>INT[k].join()===v.join()&&(S.settings.ladder||[]).length===2)||'custom'}
function setInt(v){const st=S.settings,z=st.steps.find(q=>q.id==='reps');if(z)z.count=Math.max(1,v[0]|0);st.ladder=[Math.max(1,v[1]|0),Math.max(1,v[2]|0)]}
function pageLadder(){return (S.settings.ladder||[10,5]).map(x=>Math.max(1,x|0))}
function isPartial(l){return !!(l&&l.lines)&&!(l.lines[0]<=1&&l.lines[1]>=PL(l.pages[0]))&&!(l.keys&&itemShared(lessonItem(l)))}
function tracks(l){if(!l||l.virtual)return[];return[{id:'m',lad:pageLadder(),kind:isPartial(l)?'part':'page'}]}
function partOpen(l){return !!l&&!l.virtual&&isPartial(l)&&!completesPage(l)}
function joinLines(l){return l.lines?[Math.max(1,l.lines[0]-1),l.lines[1]]:null}
function tSt(l,tr){return Math.min((tr.id==='q'?l.qt:l.st)||0,tr.lad.length)}
function tSd(l,tr){return (tr.id==='q'?l.qd:l.sd)||null}
function tDone(l,tr){return tSt(l,tr)>=tr.lad.length}
function ladderComplete(l){return !!l.virtual||tracks(l).every(tr=>tDone(l,tr))}
function lastStep(l){let m=l.date;tracks(l).forEach(tr=>{const d=tSd(l,tr);if(d&&d>m)m=d});return m}
function inConn(l,t){return !!l.virtual||(ladderComplete(l)&&lastStep(l)<t)}
function hiddenPart(l,t){if(!l.lines||l.virtual)return false;const it=lessonItem(l);return S.lessons.some(j=>j!==l&&j.date>l.date&&lessonItem(j)===it&&inConn(j,t))}
function nextDay(k){const d=fromKey(k);d.setDate(d.getDate()+1);return dk(d)}
function recentItems(t,lg){const out=[];S.lessons.filter(l=>l.date<t).slice().reverse().forEach(l=>{const trs=tracks(l);trs.forEach(tr=>{const sd=tSd(l,tr),dt=sd===t;if(tDone(l,tr)&&!dt)return;
  let wait=null;if(tr.kind==='join'&&tSt(l,tr)===0&&!dt){const q=trs[0];if(!tDone(l,q)||!l.qd||!(l.qd<t))return;wait=l.qd}
  const k=dt?Math.max(0,tSt(l,tr)-1):tSt(l,tr);const target=tr.lad[k]||1;const key=l.n+(tr.id==='q'?'q':'');const prev=dt?((tr.id==='q'?l.qpd:l.psd)||l.date):(wait||sd||l.date);
  out.push({l,tr,k,key,target,count:dt?target:Math.min(target,(lg.yc&&lg.yc[key])||0),doneToday:dt,late:!dt&&nextDay(prev)<t})})});return out}
function itemTitle(x){const l=x.l,p=l.pages[0];if(x.tr.kind==='part')return `Page ${p} · ${linesTxt(l.lines)}`;
  if(x.tr.kind==='join')return joinSplit(l)?`Page ${p} · ${surahName(lessonItem(l).ss[0])} part`:`Page ${p} · whole page`;
  return 'Page '+lessonLabel(l)}
function itemSub(x){const l=x.l;if(x.tr.kind==='part')return x.tr.id==='q'?'Last part of the page':l.lines[0]<=1?'First part of the page':'Part of the page';
  if(x.tr.kind==='join')return x.k===0?'All parts joined together':'';return ''}
function flow(a,end,cur){return `<div class="lad flow">${a.map((x,i)=>`<span class="${i===cur?'now':''}">${x}${i===cur?' · today':''}</span>`).join('<i>→</i>')}<i>→</i><span class="end">${end}</span></div>`}
function dayOneReps(){const z=S.settings.steps.find(q=>q.id==='reps'&&q.on);return z?Math.max(1,z.count|0):0}
function ladChain(a,cur,doneToday,end){return `<div class="lad">${a.map((c,i)=>{const dn=i<cur||(i===cur&&doneToday),now=i===cur&&!doneToday;return `<span class="${dn?'dn':now?'now':''}">${dn?'✓ ':''}${c}×${now?' today':''}</span>`}).join('<i>→</i>')}<i>→</i><span class="end">${end}</span></div>`}
function recentChain(x){return ladChain(x.tr.lad,x.k,x.doneToday,x.tr.kind==='part'?'Whole page':'Recent revision')}
function isJoinLesson(l){return !!(l&&isPartial(l)&&completesPage(l)&&S.settings.joinReps>0)}

function joinSplit(l){return l.split!=null?l.split:itemShared(lessonItem(l))}

function lessonLabel(l){const it=l.pages.length===1?lessonItem(l):null;const part=it&&itemShared(it)?surahName(it.ss[0])+' part':'';const bits=[part,l.lines&&!part?linesTxt(l.lines):''].filter(Boolean);return range(l.pages)+(bits.length?` (${bits.join(', ')})`:'')}
function todaysPages(){return lessonFor(TODAY())}
function lessonFor(t){
  const done=S.lessons.find(l=>l.date===t);
  if(done)return{pages:done.pages,keys:done.keys||null,lines:done.lines||null,done:true,lesson:done};
  const st=S.settings,mi=memItems(),amt=dayPpd(t),part=amt==='half'||/L$/.test(amt);
  const span=(a,p)=>{const m=PL(p);return amt==='half'?[a,Math.min(m,a+Math.ceil(m/2)-1)]:/L$/.test(amt)?[a,Math.min(m,a+parseInt(amt)-1)]:[a,m]};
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
function appStart(){let m=null;S.lessons.forEach(l=>{if(!m||l.date<m)m=l.date});Object.keys(S.logs).forEach(k=>{if(!m||k<m)m=k});return m||TODAY()}
function completesPage(l){return !!(l.lines&&l.lines[0]>1&&l.lines[1]>=PL(l.pages[0]))}
function supersededPart(l){if(!l.lines||l.lines[1]>=PL(l.pages[0])||l.virtual)return false;const it=lessonItem(l);return S.lessons.some(j=>j!==l&&completesPage(j)&&lessonItem(j)===it&&j.date>=l.date)}
function connLabel(l){if(!completesPage(l))return lessonLabel(l);const it=lessonItem(l);return range(l.pages)+(it&&itemShared(it)?` (${surahName(it.ss[0])} part)`:'')}


/* ---------- Mushaf page viewer ---------- */
const SURAH_AR=["الفاتحة", "البقرة", "آل عمران", "النساء", "المائدة", "الأنعام", "الأعراف", "الأنفال", "التوبة", "يونس", "هود", "يوسف", "الرعد", "ابراهيم", "الحجر", "النحل", "الإسراء", "الكهف", "مريم", "طه", "الأنبياء", "الحج", "المؤمنون", "النور", "الفرقان", "الشعراء", "النمل", "القصص", "العنكبوت", "الروم", "لقمان", "السجدة", "الأحزاب", "سبإ", "فاطر", "يس", "الصافات", "ص", "الزمر", "غافر", "فصلت", "الشورى", "الزخرف", "الدخان", "الجاثية", "الأحقاف", "محمد", "الفتح", "الحجرات", "ق", "الذاريات", "الطور", "النجم", "القمر", "الرحمن", "الواقعة", "الحديد", "المجادلة", "الحشر", "الممتحنة", "الصف", "الجمعة", "المنافقون", "التغابن", "الطلاق", "التحريم", "الملك", "القلم", "الحاقة", "المعارج", "نوح", "الجن", "المزمل", "المدثر", "القيامة", "الانسان", "المرسلات", "النبإ", "النازعات", "عبس", "التكوير", "الإنفطار", "المطففين", "الإنشقاق", "البروج", "الطارق", "الأعلى", "الغاشية", "الفجر", "البلد", "الشمس", "الليل", "الضحى", "الشرح", "التين", "العلق", "القدر", "البينة", "الزلزلة", "العاديات", "القارعة", "التكاثر", "العصر", "الهمزة", "الفيل", "قريش", "الماعون", "الكوثر", "الكافرون", "النصر", "المسد", "الإخلاص", "الفلق", "الناس"];
const MBASE=(typeof location!=='undefined'&&/github\.io$|^localhost$|^127\./.test(location.hostname)?'':'https://tikrarapp.github.io/Tikrar/')+'mushaf/';
const mvFonts={};let mvLay=null,mvLayP=null;
const APPV=60;
function sysDark(){try{return matchMedia('(prefers-color-scheme: dark)').matches}catch(e){return false}}
function appDark(){const t=S.settings.theme;return t==='dark'?true:t==='light'?false:sysDark()}
function applyTheme(){try{const r=document.documentElement,t=S.settings.theme;if(t==='light'||t==='dark')r.dataset.theme=t;else delete r.dataset.theme;const c=appDark()?'#0B1410':'#F4F1EA';document.querySelectorAll('meta[name="theme-color"]').forEach(m=>{m.setAttribute('content',c)});if(window.AndroidBridge&&AndroidBridge.setTheme)AndroidBridge.setTheme(appDark())}catch(e){}}
function mvDark(){const m=S.settings.mvTheme||'auto';if(m==='dark')return true;if(m==='light')return false;return appDark()}
async function mvCacheGet(url){try{if(window.caches){const c=await caches.open('tikrar-mushaf-v1');let r=await c.match(url);if(!r){r=await fetch(url);if(!r.ok)throw new Error('http');await c.put(url,r.clone())}return r}}catch(e){}const r=await fetch(url);if(!r.ok)throw new Error('http');return r}
function mvLayout0(){if(mvLay)return Promise.resolve(mvLay);if(!mvLayP)mvLayP=mvCacheGet(MBASE+'layout-v1.json').then(r=>r.json()).then(j=>{mvLay=j;return j}).catch(e=>{mvLayP=null;throw e});return mvLayP}
const MV_FIX={"145":{"1":{"0":144,"1":144,"2":144,"3":144,"4":144,"5":144,"6":144,"7":144,"8":144},"2":{"0":144,"1":144}},"155":{"7":{"4":154}},"378":{"8":{"3":377}},"586":{"1":{"0":585,"1":585,"2":585,"3":585,"4":585,"5":585,"6":585,"7":585}},"589":{"1":{"0":588,"1":588,"2":588,"3":588,"4":588,"5":588,"6":588}},"590":{"1":{"0":589,"1":589,"2":589,"3":589,"4":589,"5":589,"6":589,"7":589,"8":589,"9":589}},"592":{"2":{"0":591,"1":591,"2":591,"3":591,"4":591,"5":591,"6":591,"7":591,"8":591,"9":591,"10":591,"11":591,"12":591,"13":591}},"593":{"2":{"8":592}},"594":{"2":{"2":593}},"595":{"1":{"4":594,"5":594,"6":594,"7":594,"8":594,"9":594,"10":594}},"596":{"2":{"2":595,"3":595,"4":595,"5":595,"6":595,"7":595,"8":595,"9":595,"10":595}},"598":{"2":{"3":597,"4":597,"5":597,"6":597,"7":597,"8":597,"9":597},"3":{"0":597,"1":597,"2":597,"3":597,"4":597,"5":597,"6":597,"7":597,"8":597}},"599":{"2":{"9":598},"3":{"0":598,"1":598,"2":598,"3":598,"4":598,"5":598,"6":598}},"600":{"1":{"9":599,"10":599,"11":599},"2":{"0":599,"1":599,"2":599,"3":599,"4":599,"5":599,"6":599,"7":599,"8":599,"9":599,"10":599}}};
function mvFam(p){return 'kf'+p}
function mvFont(p){const fam=mvFam(p);if(mvFonts[fam])return mvFonts[fam];
  mvFonts[fam]=mvCacheGet(MBASE+'fonts/QCF_P'+String(p).padStart(3,'0')+'.woff2').then(r=>r.arrayBuffer()).then(buf=>new FontFace(fam,buf,{display:'block'}).load()).then(ff=>{document.fonts.add(ff);return ff}).catch(e=>{delete mvFonts[fam];throw e});return mvFonts[fam]}
async function mvData(p){const L=await mvLayout0();return L[p]}
function mvLayout(p,spec){return spec.map((x,k)=>{const i=k+1;if(Array.isArray(x))return{i,t:'w',g:x};if(x==='b')return{i,t:'b'};return{i,t:'h',sn:+x.slice(1)}})}
function mvCtxInfo(c){if(!c)return null;const [ty,a,b]=String(c).split(':');try{
  if(ty==='y'){const x=plan().recent.find(q=>q.key===a);if(!x)return null;return{step:2,label:'Lock in · '+itemTitle(x).replace(/^Page /,'p. '),n:x.count,t:x.target,done:x.doneToday,plus:['y',{k:a}],minus:['yUndo',{k:a}]}}
  if(ty==='inc'){const z=stepState(+a,S.settings).find(q=>q.id===b);if(!z)return null;return{step:1,label:'Memorize · '+(z.label||STEP_SHORT[z.id]||'Repeat'),n:z.val,t:z.count,done:z.done,plus:['inc',{p:a,id:b}],minus:['dec',{p:a,id:b}]}}
  if(ty==='nc'){const x=status().near.find(q=>String(q.p)===a);if(!x)return null;return{step:2,label:'Lock in · p. '+a,n:x.count,t:x.target,done:x.doneToday,plus:['nc',{p:a}],minus:['ncUndo',{p:a}]}}
  if(ty==='pInc'){const r=RM(),t=rmReps(),dn=!!r.pass[a];return{step:1,label:'Strengthening · p. '+a,n:dn?t:Math.min(t,r.cnt[a]||0),t,done:dn,plus:['pInc',{p:a}],minus:['pUndo',{p:a}]}}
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
function mvZ(){const z=+S.settings.mvZoom;return [1,1.25,1.5,1.75].includes(z)?z:1}
function mvFit(){const box=document.getElementById('mv-page');if(!box)return;const z=mvZ();box.style.maxWidth=z>1?'none':'';box.style.width=z>1?(z*100)+'%':'';const W=box.clientWidth-8;if(W<=0)return;const ls=[...box.querySelectorAll('.mv-ln:not(.mv-sh)')];if(!ls.length)return;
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
function rmFresh(){return{on:false,from:0,to:0,ppd:2,reps:20,ladder:[10,5],cycle:0,cur:null,items:{},cnt:{},pass:{},since:null,saveRound:null,round:null}}
function RM(){return S.rm||(S.rm=rmFresh())}
function rmOn(){return false}
function rmLad(){return ((S.rm&&S.rm.ladder)||[10,5]).map(x=>Math.max(1,x|0))}
function rmReps(){return Math.max(1,(RM().reps|0)||20)}
function revPpd(){return Math.max(1,S.settings.revPpd|0||20)}
function revCyc(n){return Math.max(1,Math.ceil(n/revPpd()))}
function rmCycle(){return revCyc(memorizedSet().size)}
function rmRange(){const r=RM(),mem=[...memorizedSet()].sort((a,b)=>a-b);if(!mem.length)return{from:0,to:0,pages:[],all:true};let a=r.from||mem[0],b=r.to||mem[mem.length-1];if(a>b){const x=a;a=b;b=x}return{from:a,to:b,pages:mem.filter(p=>p>=a&&p<=b),all:!r.from&&!r.to}}
function rmQueue(){const r=RM();return rmRange().pages.filter(p=>!r.pass[p])}
function perfectToday(t=TODAY()){const r=RM(),n=Math.max(1,r.ppd|0);
  if(r.cur&&r.cur.pages.length&&(r.cur.date===t||(r.cur.date<t&&!r.cur.pages.every(p=>r.pass[p]))))return{pages:r.cur.pages.slice(),date:r.cur.date,kept:r.cur.date<t};
  return{pages:rmQueue().slice(0,n),date:t,fresh:true}}
function nearItems(t,lg){const r=S.rm;if(!r||!r.items)return[];const lad=rmLad(),out=[];
  Object.keys(r.items).map(Number).sort((a,b)=>a-b).forEach(p=>{const it=r.items[p];if(!it||!(it.date<t))return;const dt=it.sd===t,s0=Math.min(it.st||0,lad.length);if(s0>=lad.length&&!dt)return;
    const k=dt?Math.max(0,s0-1):s0,target=lad[k]||1,prev=dt?(it.psd||it.date):(it.sd||it.date);
    out.push({p,it,k,target,count:dt?target:Math.min(target,(lg&&lg.nc&&lg.nc[p])||0),doneToday:dt,late:!dt&&nextDay(prev)<t,rest:lad.slice(k+1)})});return out}
function rmSet(k,v){const r=RM(),n=parseInt(v,10);
  if(k==='surah'){const sn=+v;if(!sn){r.from=0;r.to=0}else{const ps=[...memorizedSet()].filter(p=>onPage(p).includes(sn)).sort((a,b)=>a-b);if(ps.length){r.from=ps[0];r.to=ps[ps.length-1]}}}
  else if(k==='from'||k==='to')r[k]=isNaN(n)?0:Math.max(1,Math.min(TOTAL,n));
  else if(k==='ppd'){r.ppd=Math.max(1,Math.min(10,n||2));if(r.cur&&!r.cur.pages.every(q=>r.pass[q])){const keep=r.cur.pages.filter(q=>r.pass[q]);r.cur.pages=keep.concat(rmQueue().filter(q=>!keep.includes(q))).slice(0,Math.max(r.ppd,keep.length))}}
  else if(k==='reps')r.reps=Math.max(1,Math.min(200,n||20));
  else if(k==='cycle'){r.cycle=Math.max(1,Math.min(60,n||1));if(rmOn())S.round=null;else r.round=null}
  if(r.cur&&!r.cur.pages.some(q=>r.pass[q]))r.cur=null;
  refreshDone();save();render()}
function rmSurahs(){const mem=[...memorizedSet()].sort((a,b)=>a-b),by={};mem.forEach(p=>onPage(p).forEach(n=>{(by[n]=by[n]||[]).push(p)}));return Object.keys(by).map(Number).sort((a,b)=>b-a).map(n=>({n,from:by[n][0],to:by[n][by[n].length-1]}))}
function rmRangeInfo(){const r=RM(),rg=rmRange(),su=rmSurahs(),selS=su.find(x=>!rg.all&&x.from===rg.from&&x.to===rg.to);return{r,rg,su,selS,done:rg.pages.filter(p=>r.pass[p]).length,name:rg.all?'All memorized pages':selS?surahName(selS.n):'Pages '+rg.from+'–'+rg.to}}
function rmRangeFields(){const {rg,su,selS}=rmRangeInfo();
  return `<div class="field"><div class="fl"><b>Surah</b><span>All the memorized pages of one surah</span></div><select id="rm-surah" data-rm="surah"><option value="0" ${rg.all?'selected':''}>All memorized pages</option>${su.map(x=>`<option value="${x.n}" ${selS&&selS.n===x.n?'selected':''}>${esc(surahName(x.n))}</option>`).join('')}${!rg.all&&!selS?'<option selected disabled>Custom pages</option>':''}</select></div>
   <div class="field"><div class="fl"><b>Or choose pages</b><span>From page – to page</span></div><span class="pair"><input type="number" id="rm-from" data-rm="from" min="1" max="604" value="${rg.from||''}" inputmode="numeric" aria-label="From page"><span>–</span><input type="number" id="rm-to" data-rm="to" min="1" max="604" value="${rg.to||''}" inputmode="numeric" aria-label="To page"></span></div>`}
function rmPpdField(id){const r=RM();return `<div class="field"><div class="fl"><b>Pages to strengthen a day</b></div><select id="${id}" data-rm="ppd">${[1,2,3,4,5,6,7,8,9,10].map(n=>`<option value="${n}" ${(r.ppd|0)===n?'selected':''}>${n} page${n>1?'s':''}</option>`).join('')}</select></div>`}
function rangeCard(){const {rg,done,name,selS}=rmRangeInfo();const n=Math.max(1,RM().ppd|0);
  return `<section class="card"><div class="card-h"><div><div class="label">Pages to strengthen</div><h2>${esc(name)}</h2><div class="small muted">${rg.pages.length&&(rg.all||selS)?'pp. '+rg.from+'–'+rg.to+' · ':''}${done} of ${rg.pages.length} done · ${n} page${n>1?'s':''} a day</div></div><button class="btn" data-act="goRm">Change</button></div></section>`}
function rmToggleRow(){const r=RM();if(!rmOn())return '';
  return `<div class="rmrow"><b>Strengthening Mode</b><span class="small muted">Day ${daysBetween(r.since||TODAY(),TODAY())+1}</span><button class="lnk" data-act="rmToggle">Turn off</button></div>`}
function vPerfect(){const s=status(),r=RM(),pf=s.pf,reps=rmReps(),rg=rmRange();
  let h=stepHead(1,1,'Strengthening','','strength');
  h+=rangeCard();
  if(!rg.pages.length)return h+`<div class="empty">No memorized pages in this range. Change the range above.</div>`;
  if(!pf.pages.length)return h+`<section class="card"><div class="card-h"><h2>Range strengthened</h2>${chipFor('done','Done')}</div><p class="muted" style="margin:0">Every page in this range has been strengthened. Pick another range, or go through this one again.</p><div class="row"><button class="btn pri" data-act="rmRestart">Start this range again</button></div></section>`;
  if(pf.fresh&&s.locked)return h+`<section class="card"><div class="card-h"><h2>Next pages</h2>${chipFor('rest','Waiting')}</div><p class="muted" style="margin:0">Next: p. ${pf.pages.join(', ')}. You missed a day, so finish the late repetitions in step 2 first. You can turn this off in Settings → Daily plan.</p><div class="row"><button class="btn pri" data-act="tab" data-v="recent">Go to Lock in</button></div></section>`;
  pf.pages.forEach(p=>{const c=r.pass[p]?reps:Math.min(reps,r.cnt[p]||0),dn=!!r.pass[p];
    h+=`<section class="card"><div class="card-h"><div><div class="label">${pf.kept?'Still to finish':'Today'}</div><h2>${ql(p,'Page '+p,null,'pInc:'+p)}</h2><div class="small muted">${esc(pageMeta(p))}</div></div>${dn?chipFor('done','Strengthened'):chipFor(c?'prog':'',c+'/'+reps)}</div>
     ${bigTap(c,reps,`data-act="pInc" data-p="${p}"`,`data-act="pUndo" data-p="${p}"`)}<div class="row" style="justify-content:space-between;margin-top:4px">${mvBtn(p,null,'pInc:'+p,'Mushaf','sm')}${weakBtn(p)}</div></section>`});
  if(pf.pages.every(p=>r.pass[p]))h+=`<div class="card" style="text-align:center"><b>Today’s pages are strengthened</b><div class="small muted">They come back tomorrow in step 2.</div></div>`;
  return h}
function tgtOf(l,tgt){return tgt+((S.ext&&S.ext[l.n])|0)}
function plan(t=TODAY()){
  const st=S.settings,lg=S.logs[t]||{};
  const tgt=Math.max(1,st.connTarget|0);
  const prior=S.lessons.filter(l=>l.date<t);const D=prior.length;
  const virt=recentPrior().map(p=>({n:'v'+p,pages:[p],date:'',virtual:true}));
  const all=virt.concat(prior);
  const recent=recentItems(t,lg);
  const conn=all.filter(l=>inConn(l,t)&&!hiddenPart(l,t)&&(partOpen(l)||ccBefore(l.n,lg)<tgt)).reverse();
  const vset=new Set(virt.map(l=>l.pages[0]));
  const old=[...priorSet()].filter(p=>!vset.has(p));all.forEach(l=>{if(inConn(l,t)&&!partOpen(l)&&ccBefore(l.n,lg)>=tgt)old.push(...l.pages)});
  const oldU=rmOn()?[...memorizedSet()].sort((a,b)=>a-b):[...new Set(old)].sort((a,b)=>a-b);
  const cyc=rmOn()?rmCycle():revCyc(oldU.length);
  const chunk=arr=>{const out=[];for(let i=0;i<cyc;i++){const c=arr.slice(Math.floor(i*arr.length/cyc),Math.floor((i+1)*arr.length/cyc));if(c.length)out.push(c)}return out};
  if(!S.round&&oldU.length){const parts=chunk(oldU),ptr=S.revLast||0;S.round={pages:oldU.slice(),parts,done:ptr?parts.filter(c=>c[c.length-1]<=ptr).length:0}}
  const live=S.round&&S.round.done<S.round.parts.length?S.round:null;
  const R=live||(oldU.length?{pages:oldU.slice(),parts:chunk(oldU),done:0,fresh:true}:{pages:[],parts:[],done:0,fresh:true});
  const nParts=R.parts.length||1;
  const rDone=oldU.length>0&&!!S.revLog[t];const owed=oldU.length&&!rDone?[t]:[];
  const portion=R.parts[R.done]||[];const partNo=Math.min(R.done+1,nParts);
  const ahead=rDone?portion:[];
  const roundDone=R.parts.slice(0,R.done).reduce((a,c)=>a+c.length,0);
  const graduating=conn.filter(l=>!partOpen(l)&&ccBefore(l.n,lg)+(lg.conn&&lg.conn[l.n]?1:0)>=tgt).length;
  return{D,tgt,recent,conn,old:oldU,cyc,R,nParts,partNo,portion,owed,rDone,ahead,roundDone,roundPages:R.pages.length,partsLeft:nParts-R.done,graduating};
}
function getCount(x,id){if(x.n&&x.n[id]!=null)return x.n[id];
  if(id==='listen')return x.listen||0;if(id==='rec')return x.rec||0;if(id==='reps')return x.reps||0;if(id==='tafsir')return x.tafsir?1:0;if(id==='memo')return x.memo?1:0;return x.c&&x.c[id]?1:0}
function setCount(x,id,v){if(!x.n)x.n={};x.n[id]=Math.max(0,v)}
function daysBetween(a,b){return Math.round((fromKey(b)-fromKey(a))/864e5)}
function lateStages(s){return s.rp.filter(x=>x.late).length}
function overdue(s){return !!s.locked}
function lastRevPart(P,t){const ex=S.revExtra[t]||[];const e=ex.length?ex[ex.length-1]:null;const n=e&&e.no?e:S.revNum[t];return n?n.no+' of '+n.of:null}
function stepState(p,st){const x=S.pp[pkey(p)]||{};const tp=workTarget();
  const list=st.steps.filter(z=>z.on);
  return list.map(z=>{const c=Math.max(1,z.count|0),v=Math.min(getCount(x,z.id),c);return{...z,count:c,val:v,frac:v/c,done:v>=c}})}
function pageReady(p){return stepState(p,S.settings).every(z=>z.done)}
function pageFrac(p){const ss=stepState(p,S.settings);if(!ss.length)return 0;return ss.reduce((a,z)=>a+z.frac*(z.id==='reps'?2:1),0)/ss.reduce((a,z)=>a+(z.id==='reps'?2:1),0)}
function status(t=TODAY()){
  const lg=t===TODAY()?log(t):(S.logs[t]||{pages:{},conn:{},revChk:{},y:0}),st=S.settings,P=plan(t),tp=lessonFor(t),rest=isRest(t);
  const newState=tp.done?'done':(rest?'rest':(tp.finished?'done':'todo'));
  const newFrac=tp.done?1:(t!==TODAY()?0:tp.pages.length?tp.pages.reduce((a,p)=>a+pageFrac(p),0)/tp.pages.length:1);
  const RMO=rmOn(),rp=RMO?[]:P.recent,near=RMO?nearItems(t,lg):[];const locked=!!S.settings.lockLate&&(rp.some(x=>x.late)||near.some(x=>x.late));
  const wkI=wkItems(t),Y=rp.concat(near);const yNeed=Y.length>0;const yDone=Y.every(x=>x.doneToday);const yT=Y.reduce((a,x)=>a+x.target,0);const yCount=Y.reduce((a,x)=>a+x.count,0);
  const pf=RMO?perfectToday(t):null;let nS=newState,nF=newFrac;const paused=!RMO&&!!(S.pause&&S.pause.on)&&!tp.done&&!tp.finished;if(paused){nS='paused';nF=0}if(pf){const r=S.rm,reps=rmReps();nS=!pf.pages.length||pf.pages.every(p=>r.pass[p])?'done':'todo';nF=pf.pages.length?pf.pages.reduce((a,p)=>a+(r.pass[p]?1:Math.min(1,(r.cnt[p]||0)/reps)),0)/pf.pages.length:1}
  const cov=new Set([...(pf?pf.pages:[]),...near.map(x=>x.p)]);
  const cMiss=[],cOwed=0;
  const cTotal=RMO?0:P.conn.length+cOwed,cDone=RMO?0:P.conn.filter(l=>lg.conn[l.n]).length;
  const rNeed=P.old.length>0;const rDone=!rNeed||P.rDone;const rChk=rDone?P.portion.length:P.portion.filter(p=>S.revTicks[p]||cov.has(p)).length;
  const allDone=(nS!=='todo')&&yDone&&cDone===cTotal&&rDone;
  return{t,lg,st,P,tp,rest,yT,rp,near,wkI,pf,cov,paused,locked,cMiss,cOwed,newState:nS,newFrac:nF,yNeed,yDone,yCount,cTotal,cDone,rNeed,rDone,rChk,allDone};
}
function refreshDone(){wkPrune();const d=fromKey(TODAY());for(let i=0;i<10;i++){const k=dk(d);const s=status(k);if(s.allDone)S.done[k]=1;else delete S.done[k];d.setDate(d.getDate()+1)}}
function streak(){
  const first=S.lessons[0]?.date;if(!first)return 0;
  const d=appNow();if(!S.done[dk(d)]&&!status().allDone)d.setDate(d.getDate()-1);
  let n=0;for(let i=0;i<3000;i++){const k=dk(d);if(k<first)break;if(S.done[k]||(k===TODAY()&&status().allDone))n++;else if(!isRest(k))break;d.setDate(d.getDate()-1)}
  return n;
}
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
const LOGO='<svg viewBox="0 0 160 160" aria-hidden="true"><rect width="160" height="160" rx="36" fill="#144234"/><circle cx="80" cy="80" r="52" fill="none" stroke="rgba(244,241,234,0.18)" stroke-width="7"/><circle cx="80" cy="80" r="52" fill="none" stroke="#C5A059" stroke-width="7" stroke-linecap="round" stroke-dasharray="228 327" transform="rotate(-90 80 80)"/><path fill="#F4F1EA" transform="translate(46.000 97.920) scale(0.08 -0.08)" d="M25 0 109 140H685V0ZM605 0V140H685V309L825 340V23Q825 11 815.0 6.0Q805 1 795.0 0.5Q785 0 785 0ZM496 332Q472 332 455.0 349.0Q438 366 438 390Q438 414 455.0 431.0Q472 448 496 448Q520 448 537.0 431.0Q554 414 554 390Q554 366 537.0 349.0Q520 332 496 332ZM323 332Q299 332 282.0 349.0Q265 366 265 390Q265 414 282.0 431.0Q299 448 323 448Q347 448 364.0 431.0Q381 414 381 390Q381 366 364.0 349.0Q347 332 323 332Z"/></svg>';
const IC={
  sun:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  moon:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
  today:'<svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
  recent:'<svg viewBox="0 0 24 24"><path d="M4 7h11M4 12h11M4 17h7"/><path d="M17 14l3 3-3 3"/><path d="M20 17h-6"/></svg>',
  memorize:'<svg viewBox="0 0 24 24"><path d="M12 6.5C10 5 7 4.5 4 5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V5c-3-.5-6 0-8 1.5Z"/><path d="M12 6.5v13"/></svg>',
  connection:'<svg viewBox="0 0 24 24"><path d="M9.5 14.5l5-5"/><path d="M11 6.5l1.5-1.5a4 4 0 0 1 5.7 5.7L16.5 12.5"/><path d="M13 17.5l-1.5 1.5a4 4 0 0 1-5.7-5.7L7.5 11.5"/></svg>',
  revision:'<svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 4v4.5h-4.5"/></svg>',
  progress:'<svg viewBox="0 0 24 24"><rect x="4" y="4" width="4" height="4" rx="1"/><rect x="10" y="4" width="4" height="4" rx="1"/><rect x="16" y="4" width="4" height="4" rx="1"/><rect x="4" y="10" width="4" height="4" rx="1"/><rect x="10" y="10" width="4" height="4" rx="1"/><rect x="4" y="16" width="4" height="4" rx="1"/></svg>',
  gear:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/></svg>'
};

/* ---------- Rendering ---------- */
function bigTap(v,c,plus,minus){const dn=v>=c;return `<button class="tap ${dn?'dn':''}" ${plus} ${dn?'disabled':''} aria-label="Add one, ${v} of ${c}"><span class="tap-n"><b class="num">${v}</b><span class="num"> / ${c}</span></span><span class="tap-h">${dn?'Done ✓':'Tap after each recitation'}</span><span class="tap-bar"><i style="width:${Math.round(Math.min(1,v/Math.max(1,c))*100)}%"></i></span></button><div class="tap-u"><button class="lnk" ${minus} ${v>0?'':'disabled'}>Undo</button></div>`}
function ring(count,target,act,data){
  const r=46,c=2*Math.PI*r,f=Math.min(1,count/Math.max(1,target));
  return `<button class="ring" data-act="${act}" ${data} aria-label="Add one"><svg viewBox="0 0 112 112"><circle class="bg" cx="56" cy="56" r="${r}"/><circle class="fg" cx="56" cy="56" r="${r}" stroke-dasharray="${c}" stroke-dashoffset="${c*(1-f)}"/></svg><span class="c"><b class="num">${count}</b><span class="num">of ${target}</span></span></button>`;
}
function header(){
  const today=fmt(appNow(),{weekday:'long',month:'long',day:'numeric'});const h=hijri();
  return `<header class="top"><div class="mark">${LOGO}</div><div class="top-txt"><h1>Tikrar</h1><div class="d">${today}</div>${h?`<div class="d h">${h}</div>`:''}</div><button class="icon-btn" data-act="tab" data-v="progress" aria-label="Progress">${IC.progress}</button><button class="icon-btn theme-btn" data-act="themeTog" aria-label="${appDark()?'Switch to light mode':'Switch to dark mode'}">${appDark()?IC.sun:IC.moon}</button><button class="icon-btn" data-act="tab" data-v="settings" aria-label="Settings">${IC.gear}</button></header>`;
}
function taskRow(tab,title,sub,state,frac,chip){
  const tk=state==='done'?'<span class="tick done">✓</span>':(frac>0?'<span class="tick part">•</span>':'<span class="tick"></span>');
  return `<button class="task" data-act="tab" data-v="${tab}">${tk}<span><span class="t">${title}</span><span class="s" style="display:block">${sub}</span>${state!=='done'&&state!=='rest'&&state!=='paused'?`<span class="bar"><b style="width:${Math.round(frac*100)}%"></b></span>`:''}</span>${chip}</button>`;
}
function chipFor(state,text){return `<span class="chip ${state}">${text}</span>`}

const ICONS4={1:'<path d="M2 5h6a4 4 0 0 1 4 4v11a3 3 0 0 0-3-3H2z"/><path d="M22 5h-6a4 4 0 0 0-4 4v11a3 3 0 0 1 3-3h7z"/>',2:'<path d="M17 2l4 4-4 4"/><path d="M3 11V9a3 3 0 0 1 3-3h15"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v2a3 3 0 0 1-3 3H3"/>',3:'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',4:'<path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 3v6h-6"/>'};
function sIcon(k){return `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS4[k]}</svg>`}
function partsOf(st){const on=st.steps.filter(z=>z.on);const mi=on.findIndex(z=>z.id==='memo');if(mi<0)return[{key:'',name:'Steps',steps:on}];
  return [{name:'Learn',steps:on.slice(0,mi)},{name:'Memorize',steps:[on[mi]]},{name:'Lock it in',steps:on.slice(mi+1)}].filter(x=>x.steps.length).map((x,i)=>({...x,key:'ABC'[i]}))}
function todaySteps(s){const P=s.P,pf=s.pf,tp=s.tp,out=[];
  const lr={n:0,c:4,tab:'revision',t:'Full revision',d:P.old.length&&!s.rDone?P.portion.length+' page'+(P.portion.length>1?'s':'')+' · '+range(P.portion):'~'+revPpd()+' pages a day',amt:P.old.length?P.portion.length+' page'+(P.portion.length>1?'s':''):'',st:!s.rNeed?'empty':s.rDone?'done':'todo',f:P.portion.length?s.rChk/P.portion.length:0,x:P.portion.length&&!s.rDone?'Part '+P.partNo+' of '+P.nParts+' · pages '+range(P.portion):''};
  if(pf){out.push({n:1,c:1,tab:'memorize',t:'Strengthening',d:pf.pages.length?pf.pages.length+' page'+(pf.pages.length>1?'s':'')+' · '+rmReps()+'×':rmReps()+'× each',amt:pf.pages.length?(pf.pages.length+' page'+(pf.pages.length>1?'s':'')):'',st:!pf.pages.length?'empty':s.newState==='done'?'done':'todo',f:s.newFrac,x:pf.pages.length?'p. '+range(pf.pages)+' · '+ownerSurah(pf.pages[0]):'',lock:pf.fresh&&s.locked,emptyTxt:pf.pages.length?'':'Range finished'});
    out.push({n:2,c:2,tab:'recent',t:'Lock in',d:(n=>n?n+' page'+(n>1?'s':'')+' · '+[...new Set(s.near.map(x=>x.target))].sort((a,b)=>b-a).map(c=>c+'×').join(', '):'')(s.near.length),amt:s.yT?s.yCount+'/'+s.yT+'×':'',st:!s.yNeed?'empty':s.yDone?'done':'todo',f:s.yT?s.yCount/s.yT:0,x:s.near.map(x=>'p. '+x.p+' '+x.target+'×').join(' · ')});
    out.push({...lr,n:3});
  }else{
    const amt=tp.lines?(tp.lines[1]-tp.lines[0]+1)+' lines':tp.pages.length?(tp.pages.length+' page'+(tp.pages.length>1?'s':'')):'';
    const x=!tp.finished&&tp.pages.length?'p. '+range(tp.pages)+(tp.lines?' · '+linesTxt(tp.lines):'')+(dayOneReps()?' · '+dayOneReps()+'×':''):'';
    out.push({n:1,c:1,tab:'memorize',t:'Memorize',d:x||(tp.lines?'Learn today’s lines':'Learn today’s page'),amt:s.paused?'Paused':amt,st:tp.finished||s.paused?'empty':s.newState==='done'?'done':'todo',f:s.newFrac,x,lock:s.locked&&!tp.done,emptyTxt:s.paused?'Paused':tp.finished?'All memorized':''});
    out.push({n:2,c:2,tab:'recent',t:'Lock in',d:(n=>n?n+' page'+(n>1?'s':'')+' · '+[...new Set(s.rp.map(x=>x.target))].sort((a,b)=>b-a).map(c=>c+'×').join(', '):'')(new Set(s.rp.map(x=>x.l.pages[0])).size),amt:s.yT?s.yCount+'/'+s.yT+'×':'',st:!s.yNeed?'empty':s.yDone?'done':'todo',f:s.yT?s.yCount/s.yT:0,x:s.rp.map(x=>(x.tr.kind==='part'?'p. '+x.l.pages[0]+' '+linesTxt(x.l.lines).replace('lines ','l. ').replace('line ','l. '):'p. '+x.l.pages[0])+' '+x.target+'×').join(' · ')});
    const np=[...new Set([].concat(...P.conn.map(l=>l.pages)))].length;
    out.push({n:3,c:3,tab:'connection',t:'Recent revision',d:np+' page'+(np>1?'s':'')+' · once',amt:s.cTotal?np+' page'+(np>1?'s':''):'',st:!s.cTotal?'empty':s.cDone===s.cTotal?'done':'todo',f:s.cTotal?s.cDone/s.cTotal:0,x:s.cDone&&s.cDone<s.cTotal?s.cDone+' of '+s.cTotal+' done':''});
    out.push({...lr,n:4});
  }
  const cur=out.find(x=>x.st==='todo'&&!x.lock)||out.find(x=>x.st==='todo');if(cur)cur.now=true;return out}
function stepHead(n,c,t,d,k){return `<div class="hero2"><span class="hic">${sIcon(c)}</span><h2>${t}</h2>${d?`<p>${esc(d)}</p>`:''}${k?`<button class="qbtn" data-act="help" data-v="${k}" aria-label="How ${esc(t)} works">?</button>`:''}</div>`}
function miniRing(n,t){const r=22,C=2*Math.PI*r,f=Math.min(1,n/Math.max(1,t));return `<span class="rr" aria-label="${n} of ${t}"><svg viewBox="0 0 52 52" aria-hidden="true"><circle class="bg" cx="26" cy="26" r="${r}"/><circle class="fg" cx="26" cy="26" r="${r}" stroke-dasharray="${C}" stroke-dashoffset="${C*(1-f)}"/></svg><span class="num"><b>${n}</b>/${t}</span></span>`}
function flowBox(here,ro){const st=S.settings,rm=rmOn(),P=plan(),lad=rm?rmLad():pageLadder(),ld=lad.map((c,i)=>'Day '+(i+1)+' · '+c+'×');
  const fr={t:'Full revision',tab:'revision',sum:'~'+revPpd()+' pages a day',sub:['~'+revPpd()+' pages a day, in order','All '+P.old.length+' pages in '+P.cyc+' day'+(P.cyc>1?'s':''),'Then start again']};
  const L=rm?[{t:'Strengthening',tab:'memorize',sum:rmReps()+'×',sub:['Recite each page '+rmReps()+'×','Tomorrow: Lock in']},{t:'Lock in',tab:'recent',sum:lad.map(c=>c+'×').join(' → '),sub:ld.concat(['Then Full revision'])},fr]
   :[{t:'Memorize',tab:'memorize',sum:st.steps.filter(z=>z.on).map(z=>z.label||(STEP_SHORT[z.id]||'Step')+(z.count>1?' '+z.count+'×':'')).join(' · '),sub:st.steps.filter(z=>z.on).map(z=>z.label||(STEP_SHORT[z.id]||'Step')+(z.count>1?' '+z.count+'×':'')).concat(['Saved when done','Tomorrow: Lock in'])},
     {t:'Lock in',tab:'recent',sum:lad.map(c=>c+'×').join(' → '),sub:ld.concat((/L$/.test(normAmt(st.ppd))||normAmt(st.ppd)==="half")?['Start from the line before, to join it on']:[]).concat(['Then Recent revision'])},
     {t:'Recent revision',tab:'connection',sum:'Once a day · '+P.tgt+' days',sub:['Once a day for '+P.tgt+' days'].concat((/L$/.test(normAmt(st.ppd))||normAmt(st.ppd)==="half")?['Part pages: from line 1, until the page is done']:[]).concat(['Mistakes? Flag it for Weak pages','Then Full revision'])},fr];
  return `<div class="flow"><b class="fl-t">How it works</b>${L.map((x,i)=>x.tab===here?`<div class="fl-i on"><span class="fl-n">${i+1}</span><div class="fl-b"><b>${x.t}</b><ul>${x.sub.map((y,k)=>`<li class="${k===x.sub.length-1?'end':''}">${y}</li>`).join('')}</ul></div></div>`
    :ro?`<div class="fl-i"><span class="fl-n">${i+1}</span><span class="fl-m"><b>${x.t}</b><span>${esc(x.sum)}</span></span></div>`:`<button class="fl-i" data-act="tab" data-v="${x.tab}"><span class="fl-n">${i+1}</span><span class="fl-m"><b>${x.t}</b><span>${esc(x.sum)}</span></span></button>`).join('')}</div>`}
function planList(title,items,line){return `<div class="plan"><b>${title}</b>${line?`<p>${line}</p>`:''}<ul class="pl">${items.map((x,i)=>`<li class="${i===items.length-1?'end':''}">${x}</li>`).join('')}</ul></div>`}
function fd(nodes,cyc){return `<div class="fd ${cyc?'cyc':''}">${nodes.map(n=>`<div class="nd ${n.c||''}"><div class="r"><b>${n.t}</b>${n.s?`<span>${n.s}</span>`:''}</div>${n.d?`<i>${n.d}</i>`:''}</div>`).join('<div class="ar" aria-hidden="true">↓</div>')}${cyc?`<div class="back">↻ then back to Part 1</div>`:''}</div>`}
function helpContent(k){const st=S.settings,d1=dayOneReps(),lad=pageLadder(),tgt=Math.max(1,st.connTarget|0),cyc=Math.max(1,st.cycle|0);
  const HOW={listen:'Listen while following along in the mushaf.',tafsir:'Read what the verses mean, so you understand what you memorize.',memo:'Learn the lines until you can recite them without looking.',rec:'Record yourself from memory, then check it against the mushaf.',reps:'Recite from memory. Tap the counter only when it was without mistakes.'};
  const steps=st.steps.filter(z=>z.on).map(z=>({t:z.label||STEP_NAMES[z.id]||'Step',s:z.count>1?z.count+'×':'',d:HOW[z.id]||''}));
  if(!steps.some(x=>x.d)&&steps.length)steps[0].d='Learn the lines, then recite them from memory. Tap the counter only when it was without mistakes.';
  if(k==='new')return{t:'Memorize',b:`<p>This is where you learn something new each day: a page, or a few lines of one. Today’s portion is shown at the top of the tab.</p><h4>How to do it</h4><p>Work through your steps in order. Tap the book button to open the page in the mushaf, where the same counter works too.</p>`+fd(steps.concat([{t:'Saved',s:'automatically',d:'When the last step is done, it’s saved. You can undo it right away.',c:'hl'},{t:'Tomorrow',d:'It comes back in Lock in.',c:'end'}])),tip:'Change your steps in Settings → Steps for a new page. Change how much you memorize in Settings → Daily plan.'};
  if(k==='recent')return{t:'Lock in',b:`<p>A new page fades quickly, so it comes back on the next days, a little less each day.</p><h4>How to do it</h4><p>Recite from memory. Tap the counter after each recitation without mistakes.</p>`+fd(lad.map((c,i)=>({t:'Day '+(i+1),s:c+'×',c:i===0?'hl':''})).concat([{t:'Recent revision',c:'end'}])),tip:''};
  if(k==='short')return{t:'Recent revision',b:`<p>After its repetitions, a page moves here. For ${tgt} days you recite it once a day. This keeps it fresh while it settles, and links it to the pages around it.</p><h4>How to do it</h4><p>Recite each page once from memory, then tick it. If you’ve recited them all, tap Mark all done.</p>`+fd([{t:'Finished Lock in'},{t:'Recite once a day',s:'for '+tgt+' days',c:'hl'},{t:'Full revision',d:'The page moves on by itself.',c:'end'}]),tip:'Made mistakes on a page? Tap the flag. It goes to Weak pages for 2 extra days.'};
  if(k==='long'){const n=rmOn()?rmCycle():revCyc(plan().old.length);
    return{t:'Full revision',b:`<p>${rmOn()?'All your memorized pages':'Everything that finished Recent revision'}, about ${revPpd()} pages a day in mushaf order. You go over all of it every ${n} day${n>1?'s':''}, then start again.</p><h4>How to do it</h4><p>Recite each page and tick ✓. Made mistakes? Tap the flag to mark it weak.</p>`+fd([{t:'Today’s part',s:'~'+revPpd()+' pages',c:'hl'},{t:'Next part',s:'tomorrow'},{t:'All done',s:'every '+n+' days',c:'end'}]),tip:'Missed a day? Just carry on with the same part. Change pages a day in Settings.'}}
  if(k==='weak'){const lad=pageLadder();return{t:'Weak pages',b:`<p>Pages you flagged in revision. Each one gets extra repetitions for a few days, then comes off the list.</p>`+fd(lad.map((c,i)=>({t:'Day '+(i+1),s:c+'×',c:i===0?'hl':''})).concat([{t:'Off the list',c:'end'}])),tip:'Weak pages are extra. They never hold up your four steps. To strengthen a whole surah, add it at the bottom of Weak pages, and pause new pages in Settings → Daily plan if you want a break.'}}
  if(k==='strength')return{t:'Strengthening',b:`<p>A break from new pages to make what you already know stronger. Each day you take a few memorized pages and recite them ${rmReps()}× from memory, like a new page.</p><h4>How to do it</h4><p>Recite each page and tap the counter after every recitation without mistakes. On the next days the pages come back in step 2.</p>`+fd([{t:'Recite each page',s:rmReps()+'×',c:'hl'}].concat(rmLad().map((c,i)=>({t:i===0?'Next day':i===1?'Day after':'Day '+(i+1),s:c+'×',d:i===0?'In step 2, Lock in.':''}))).concat([{t:'Back to Full revision',c:'end'}])),tip:''};
  if(k==='recentRm')return{t:'Lock in',b:`<p>Pages you strengthened come back for a few days, a little less each day.</p><h4>How to do it</h4><p>Recite each page from memory and tap the counter after every recitation without mistakes.</p>`+fd([].concat(rmLad().map((c,i)=>({t:i===0?'Next day':i===1?'Day after':'Day '+(i+1),s:c+'×',c:i===0?'hl':''}))).concat([{t:'Full revision',c:'end'}]))};
  return null}
function helpSheet(){const h=ui.help&&helpContent(ui.help);if(!h)return '';return `<div id="help" data-act="helpClose"><div class="sheet" role="dialog" aria-modal="true" aria-label="${esc(h.t)}" data-stop="1"><div class="sh-h"><h2>${h.t}</h2><button class="mini" data-act="helpClose" aria-label="Close">✕</button></div>${(t=>t?flowBox(t,1)+h.b.replace(/<div class="fd[\s\S]*$/,''):h.b)({new:'memorize',strength:'memorize',recent:'recent',recentRm:'recent',short:'connection',long:'revision'}[ui.help])}${h.tip?`<p class="tip">${h.tip}</p>`:''}</div></div>`}
function stepCards(s){const all=todaySteps(s),fresh0=!S.lessons.length,hid=[],L=all;if(fresh0)L.forEach(x=>{if(x.st==='empty'&&!x.emptyTxt)x.emptyTxt=x.tab==='recent'?'Starts the day after you memorize':x.tab==='connection'?'Starts after Lock in':x.tab==='revision'?'Starts after Recent revision':''});
  const li=(x,i,card)=>`<li class="${x.st==='done'?'done':x.now?'now':x.st} ${i&&L[i-1].st==='done'?'pd':''}"><span class="nd" aria-hidden="true">${x.st==='done'?'✓':x.n}</span>${card}</li>`;
  let h='<ol class="tl4">'+L.map((x,i)=>li(x,i,(()=>{
    if(x.st==='done'||x.st==='empty')return `<button class="pcard ${x.st}" data-act="tab" data-v="${x.tab}"><span class="pic">${sIcon(x.c)}</span><span class="pb"><b>${x.t}</b><span>${x.st==='done'?'Done':esc(x.emptyTxt||'Nothing today')}</span></span><span class="pgo" aria-hidden="true">›</span></button>`;
    return `<button class="pcard ${x.now?'now':''}" data-act="tab" data-v="${x.tab}"><span class="pic">${sIcon(x.c)}</span><span class="pb"><b>${x.t}</b><span>${esc(x.lock?'Waiting · catch up on step 2 first':x.d)}</span>${x.now&&x.f>0?`<span class="sbar"><b style="width:${Math.round(Math.min(1,x.f)*100)}%"></b></span>`:''}</span>${x.now?'<span class="go">Start</span>':'<span class="pgo" aria-hidden="true">›</span>'}</button>`})())).join('')+'</ol>';
  if(hid.length){const fresh=!memorizedSet().size&&hid.length===all.length-1;h+=`<p class="later">${fresh?`Step${hid.length>1?'s':''} ${hid[0].n}${hid.length>1?'–'+hid[hid.length-1].n:''} start on their own as you memorize.`:'Nothing today for '+hid.map(x=>x.t).join(' and ')+'.'}</p>`}
  return h}
function heroCtx(s){const tp=s.tp;if(!tp.done&&!s.paused&&tp.pages.length&&s.st.steps.some(z=>z.id==='reps'&&z.on))return 'inc:'+tp.pages[0]+':reps';const x=s.rp.find(q=>!q.doneToday);return x?'y:'+x.key:''}
function P0(){return plan()}
function stepsLeft(s){return todaySteps(s).filter(x=>x.st==='todo').length}
function vToday(){
  const s=status(),st=s.st,pf=s.pf;
  let h='';
  if(!S.lessons.length&&!S.setupSeen&&!(st.priorTo>0)&&!pf)h+=`<section class="card"><h2>Welcome</h2><p class="muted" style="margin:6px 0 0">Where would you like to start? If you already know some surahs, tell the app first so they go into revision.</p><div class="row"><button class="btn pri" data-act="setupSkip" data-v="nas">Start from An-Nas</button><button class="btn pri" data-act="setupSkip" data-v="baqarah">Start from Al-Baqarah</button><button class="btn" data-act="setupGo">I’ve memorized some already</button></div></section>`;
  const waitCard=t=>`<div class="card" style="border-color:var(--gold);background:var(--gold-soft)"><b>${t}</b><div class="small" style="color:var(--ink)">You missed a day, so finish the late repetitions in step 2 first. You can turn this off in Settings → Daily plan → Catch up before new pages.</div></div>`;
  if(pf){if(s.locked&&pf.fresh&&pf.pages.length)h+=waitCard('New pages are waiting')}
  else if(s.locked&&!s.tp.done&&!s.paused)h+=waitCard('Today’s memorization is waiting');
  h+=rmToggleRow();
  h+=stepCards(s);
  {const W=wkItems(TODAY(),true);if(W.length){const due=W.filter(x=>!x.pending&&!x.doneToday).length;h+=`<button class="xrow" data-act="tab" data-v="weak"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="color:var(--muted)"><path d="M4 22V4"/><path d="M4 4h13l-2 4 2 4H4"/></svg><b style="flex:1">Weak pages</b><span class="small muted">${due?due+' today':W.length+' page'+(W.length>1?'s':'')} ›</span></button>`}}
  if(s.allDone){const tm=fromKey(TODAY());tm.setDate(tm.getDate()+1);const T=todaySteps(status(dk(tm))).filter(x=>x.st!=='empty');
    h+=`<div class="card tmr"><h2>Everything for today is done</h2><p class="muted small" style="margin:2px 0 0">See you tomorrow, in sha Allah.</p>${T.length?`<div class="tmr-l"><b>Tomorrow</b>${T.map(x=>`<div><span>${esc(x.t)}</span><span class="muted">${esc(x.d)}</span></div>`).join('')}</div>`:''}</div>`}
  return h;
}
function vMemorize(){
  const s=status(),st=s.st,P=s.P,t=s.t,pz=!!(S.pause&&S.pause.on);let h=stepHead(1,1,'Memorize','','new');
  if(s.paused){h+=`<section class="card"><div class="card-h"><h2>Paused</h2>${chipFor('rest','Paused')}</div><p class="muted" style="margin:0">Your next page is p. ${lessonLabel({pages:s.tp.pages,lines:s.tp.lines,keys:s.tp.keys})} · ${esc(pageMeta(s.tp.pages[0]))}. It will be waiting when you resume. To resume, go to Settings → Daily plan.</p><div class="row"><button class="btn pri" data-act="goSet" data-v="plan">Open Daily plan</button></div></section>`;return h}
  // New page
  if(s.tp.done){
    h+=`<section class="card"><div class="card-h"><h2>Today’s memorization</h2>${chipFor('done','Memorized')}</div><p style="margin:0">Page ${lessonLabel(s.tp.lesson)} · ${esc(pageMeta(s.tp.pages[0]))}. Its repetitions continue tomorrow in Lock in.</p>${ui.confirmUndo?`<div class="confirm" style="margin-top:10px">Undo this? These lines become today’s memorization again.<div class="row"><button class="btn warn" data-act="undoYes">Yes, undo</button><button class="btn" data-act="undoNo">Keep it</button></div></div>`:`<div class="row"><button class="btn" data-act="undoLesson">Undo · not memorized yet</button></div>`}</section>`;
    const ahead=S.lessons.filter(l=>l.date>t);
    if(ahead.length)h+=`<p class="small muted" style="margin:0">Done ahead: ${ahead.map(l=>esc(dayName(l.date))+' (p. '+lessonLabel(l)+')').join(', ')}.</p>`;
    const ad=aheadMemDate(),nx=lessonFor(ad);
    if(!nx.finished&&nx.pages.length&&s.yDone&&!pz){
      if(ui.aheadMem)h+=`<div class="card-h" style="margin:4px 0 -4px"><div><div class="label">Ahead</div><h2>${esc(cap(dayName(ad)))}’s page</h2></div><button class="btn" data-act="aheadMemClose">Cancel</button></div>`+workBlock({...nx,date:ad,ahead:true},st);
      else h+=`<button class="lnk" data-act="aheadMemOpen">Want to get ahead? Memorize ${esc(dayName(ad))}’s page now ›</button>`;
    }
  }else if(s.tp.finished){
    h+=`<section class="card"><h2>All 604 pages memorized</h2><p class="muted">Keep up short and full revision. The program’s mastery course (3–4 pages a day) is the next step.</p></section>`;
  }else if(s.locked){
    h+=`<section class="card"><div class="card-h"><h2>Today’s memorization</h2>${chipFor('rest','Waiting')}</div><p class="muted" style="margin:0">Next: p. ${lessonLabel({pages:s.tp.pages,lines:s.tp.lines,keys:s.tp.keys})}. You missed a day, so finish the late repetitions in Lock in first. You can turn this off in Settings → Daily plan.</p><div class="row"><button class="btn pri" data-act="tab" data-v="recent">Go to Lock in</button></div></section>`;
  }else{
    h+=workBlock({...s.tp,date:t},st);
  }
  return h;
}
function pgGlyph(ln,n){n=n||15;let r='';for(let i=1;i<=n;i++){const on=ln&&i>=ln[0]&&i<=ln[1];r+=`<rect x="3" y="${2+i*1.6}" width="12" height="0.9" rx=".45" class="${on?'on':''}"/>`}return `<svg class="pgl" viewBox="0 0 18 ${n*1.6+5}" aria-hidden="true"><rect x=".6" y=".6" width="16.8" height="${n*1.6+3.8}" rx="2" class="fr"/>${r}</svg>`}
function rpItem(o){return `<div class="lk ${o.done?'dn':''}">${o.gl?pgGlyph(o.gl,o.pl):''}<div class="m"><b>${o.title}</b><span class="rsub">${o.sub?o.sub+' · ':''}${o.target}×</span>${o.count&&!o.done?`<button class="lnk lk-u" ${o.minus}>Undo</button>`:''}${o.extra||''}</div>${o.mv||''}<button class="lk-c" ${o.plus} ${o.done?'disabled':''} aria-label="Add one">${o.done?'✓':`<b class="num">${o.count}</b><span class="num">/${o.target}</span>`}</button></div>`}
function vRecent(){
  const s=status(),on=rmOn();
  const lad=on?rmLad():pageLadder(),days=lad.map((c,i)=>'Day '+(i+1)+' · '+c+'×');
  let h=on?stepHead(2,2,'Lock in','','recentRm'):stepHead(2,2,'Lock in','','recent');
  const list=on?s.near.map(x=>rpItem({title:ql(x.p,'Page '+x.p,null,'nc:'+x.p),sub:esc(surahOf(x.p)),gl:null,count:x.count,target:x.target,done:x.doneToday,chain:ladChain(rmLad(),x.k,x.doneToday,'Full revision'),plus:`data-act="nc" data-p="${x.p}"`,minus:`data-act="ncUndo" data-p="${x.p}"`,mv:mvIcon(x.p,null,'nc:'+x.p)}))
    :null;
  if(on){if(!list.length)return h+`<section class="card"><div class="empty">Nothing to repeat today.</div></section>`;return h+`<div class="lks">${list.join('')}</div>`}
  const card=x=>{const l=x.l,pt=x.tr.kind==='part',jl=pt?joinLines(l):null;return rpItem({title:ql(l.pages[0],'Page '+(x.tr.kind==='page'?lessonLabel(l):l.pages[0]),jl,'y:'+x.key),sub:pt?linesTxt(jl).replace(/^l/,'L'):esc(surahOf(l.pages[0])),gl:pt?jl:[1,PL(l.pages[0])],pl:PL(l.pages[0]),count:x.count,target:x.target,done:x.doneToday,chain:recentChain(x),
      extra:x.tr.kind==='join'&&x.k===0&&S.settings.joinReps>0&&!x.doneToday&&itemShared(lessonItem(l))?`<button class="flag ${joinSplit(l)?'on':''}" data-act="ySplitTog" data-n="${l.n}" style="margin-top:8px">${joinSplit(l)?'Page has two surahs ✓':'Page has two surahs?'}</button>`:'',
      plus:`data-act="y" data-k="${x.key}"`,minus:`data-act="yUndo" data-k="${x.key}"`,mv:mvIcon(l.pages[0],jl,'y:'+x.key)})};
  if(!s.rp.length)return h+`<section class="card"><div class="empty">Nothing to repeat today.</div></section>`;
  const L=s.rp.filter(x=>!x.doneToday).concat(s.rp.filter(x=>x.doneToday));
  h+=`<div class="lks">${L.map(card).join('')}</div>`;
  return h;
}
function workBlock(w,st){
  const per=dayPpd(w.date);const ab=k=>`<button class="${per===k?'on':''}" data-act="dayPpd" data-v="${k}" aria-pressed="${per===k}">${k==='half'?'½':parseInt(k)}</button>`;
  let h=`<div class="seg-wrap"><span class="small muted">${w.ahead?esc(cap(dayName(w.date)))+' · ':''}${w.cont?`Continuing p. ${w.pages[0]} from line ${w.lines[0]}`:'Today'}</span><select id="day-amt" data-dayamt="1" aria-label="Amount for today">${AMTS.map(k=>`<option value="${k}" ${per===k?'selected':''}>${amtLabel(k)}${k===normAmt(st.ppd)?' (usual)':''}</option>`).join('')}</select></div>`;
  w.pages.forEach(p=>{h+=pageCard(p,st,w.lines)});
  const ready=w.pages.length&&w.pages.every(pageReady);const what=w.lines?`${linesTxt(w.lines)} of p. ${w.pages[0]}`:'page '+range(w.pages);
  return h+(ready?`<button class="btn pri block" data-act="complete">Mark ${what} as memorized${w.ahead?' for '+esc(dayName(w.date)):''}</button>`:'');
}
function flagChoices(p){const cur=S.wk[p]?wkLevel(S.wk[p]):0;return [1,2,3].map(l=>`<button class="flag ${cur===l?'on':''}" data-act="weakSet" data-p="${p}" data-l="${l}">${WK_NAMES[l]}</button>`).join('')+(cur?`<button class="flag" data-act="weakSet" data-p="${p}" data-l="0">Remove</button>`:'')}
function menuRow(ps){const p=ps.find(q=>ui.menu===q);return p?`<div class="wkmenu">${flagChoices(p)}</div>`:''}
function flagMenu(p){return `${S.wk[p]?wkTag(wkLevel(S.wk[p])):''}<button class="mini" data-act="menu" data-p="${p}" aria-label="Mark page ${p} as weak">⋯</button>`}
function weakBtn(p){return ''}
function pageCard(p,st,ln){
  const x=pst(p);const next=p<TOTAL?p+1:null;
  const wt=workTarget();const wi=wt.pages.indexOf(p);const it=itemOf(p,wt.keys&&wi>=0?wt.keys[wi]:null);const blk=it?surahItems(it.ss[0]):[];
  const endOfSurah=blk.length>0&&blk[blk.length-1]===it;it.s=it?surahName(it.ss[0]):'';
  const nextDone=!!next&&memorizedSet().has(next);
  const ss=stepState(p,st);
  const cur=ss.findIndex(z=>!z.done)+1;const open=ui.openStep[p]!=null?ui.openStep[p]:cur;
  let blocked=false;
  const body=ss.map((z,k)=>{
    const i=k+1,locked=false,ok=z.done,c=z.count,v=z.val,dis=locked||ok?'disabled':'';
    if(!z.done)blocked=true;
    const col=i===open?'':`collapsed" data-act="openStep" data-p="${p}" data-i="${i}`;
    const at=`data-p="${p}" data-id="${z.id}"`;
    let title,note='';
    if(z.id==='listen'){title=`Listen to a reciter ${c}×`;note='Follow along in the mushaf.'}
    else if(z.id==='tafsir'){title='Read the tafsir'}
    else if(z.id==='memo'){
      if(ln&&ln[1]<PL(p)){title=`Memorize ${linesTxt(ln)}`;note=`Carry on into line ${ln[1]+1} so the parts join.`}
      else{const pre=ln&&ln[0]>1?`Memorize ${linesTxt(ln)}`:'Memorize the page';
        title=endOfSurah?pre:`${pre}${next?' + first line of p. '+next:''}`;
        note=endOfSurah?'This completes the surah.':'Join the last verse to the next page.'}}
    else if(z.id==='rec'){title=`Record ${c} recitation${c>1?'s':''} from memory`;note='Listen back while following the mushaf. A mistake? Start over.'}
    else if(z.id==='reps'){title=st.steps.some(q=>q.on&&q.id==='memo')?`Repeat ${c}×`:`Repeat ${c}×`}
    else if(z.id==='join'){const split=x.split!=null?x.split:itemShared(it);const own=it?it.s:surahOf(p);
      title=split?`Repeat the ${esc(own)} part of p. ${p} ${c}×`:`Repeat the whole page ${c}×`;
      note=(split?`Join both halves, but only the ${esc(own)} part. The other surah on this page is recited with its own surah.`:'Recite both halves joined as one page, from memory.')+` <button class="flag ${split?'on':''}" data-act="splitTog" data-p="${p}" style="margin-top:6px">${split?'Page has two surahs ✓':'Page has two surahs?'}</button>`}
    else title=esc(z.label||'Custom step')+(c>1?` ${c}×`:'');
    if(z.label&&STEP_NAMES[z.id])title=esc(z.label)+(c>1?` · ${c}×`:'');
    let ctl;
    if(z.id==='rec')ctl=`<div class="row"><span class="chip ${ok?'done':v?'prog':''} num">${v} / ${c}</span><button class="btn pri" data-act="inc" ${at} ${dis}>+1</button><button class="btn" data-act="dec" ${at} ${v>0?'':'disabled'}>Undo</button><button class="btn" data-act="recBad" ${at} ${locked||ok||!v?'disabled':''}>Start over</button></div>`;
    else if(c===1)ctl=`<div class="row"><button class="check ${v?'on':''}" data-act="tog" ${at} ${locked?'disabled':''}><span class="box">✓</span>${z.id==='memo'?'I’ve memorized it':'Done'}</button></div>`;
    else if(c<=10&&z.id!=='reps')ctl=`<div class="row"><div class="dots">${Array.from({length:c},(_,q)=>`<button class="dot ${q<v?'on':''}" data-act="dot" ${at} data-i="${q+1}" ${locked?'disabled':''} aria-label="${q+1}">${q+1}</button>`).join('')}</div></div>`;
    else ctl=bigTap(v,c,`data-act="inc" ${at}`,`data-act="dec" ${at}`);
    return {id:z.id,ok,html:(lbl)=>`<div class="step ${ok?'ok':''} ${locked?'locked':''} ${col}"><span class="n lbl">${ok?'✓':lbl}</span><div><div class="h">${title}</div>${note?`<div class="note">${note}</div>`:''}${ctl}</div></div>`};
  });
  const byId={};body.forEach(b=>byId[b.id]=b);
  const parts=partsOf(st).map(pp=>({...pp,items:pp.steps.map(z=>byId[z.id]).filter(Boolean)})).filter(pp=>pp.items.length);
  const curPart=parts.find(pp=>pp.items.some(b=>!b.ok));
  const bodyHtml=parts.length>1?`<div style="display:flex;flex-direction:column;gap:10px">${parts.map(pp=>{const dn=pp.items.every(b=>b.ok),on=pp===curPart;return `<section class="part st1 ${on?'on':''}"><div class="part-h"><b>Part ${pp.key} · ${pp.name}</b><span>${dn?'Done ✓':on?'NOW':'Next'}</span></div><div class="steps">${pp.items.map((b,k)=>b.html(pp.key+(k+1))).join('')}</div></section>`}).join('')}</div>`
    :`<div class="steps">${body.map((b,k)=>b.html(k+1)).join('')}</div>`;
  return `<section class="card"><div class="card-h"><div><h2>${ql(p,'Page '+p,ln,'inc:'+p+':reps')}${ln?` <span class="small muted" style="font-family:var(--f-body);font-weight:500">· ${linesTxt(ln)}</span>`:''}</h2><div class="small muted">${esc(it?surahName(it.ss[0]):surahOf(p))}</div></div></div><div class="row" style="margin:-2px 0 10px">${mvBtn(p,ln,'inc:'+p+':reps')}</div>${itemShared(it)?`<p class="small muted" style="margin:-4px 0 8px">Only the ${esc(itemName(it))} part of this page.</p>`:''}
  ${body.length?bodyHtml:'<div class="empty">No steps yet. Add some in Settings → Steps for a new page.</div>'}</section>`;
}
function stepSummary(){const st=S.settings;return st.steps.filter(z=>z.on).map(z=>(z.label||STEP_SHORT[z.id]||'Step')+(z.count>1?' '+z.count+'×':'')).join(' · ')||'No steps yet'}

function vConnection(){
  const s=status(),P=s.P,st=s.st,lg=s.lg,t=s.t;
  let h=stepHead(3,3,'Recent revision','','short');
  if(!P.conn.length){h+=`<section class="card"><div class="empty">Nothing today.</div></section>`;return h}
  const sorted=P.conn.slice().sort((a,b)=>Math.min(...a.pages)-Math.min(...b.pages));
  const groups=[];sorted.forEach(l=>{const sn=ownerSurah(Math.min(...l.pages),l.keys&&l.keys[0]);const g=groups[groups.length-1];if(g&&g.s===sn)g.ls.push(l);else groups.push({s:sn,ls:[l]})});
  const row=l=>{const on=!!lg.conn[l.n],po=partOpen(l),tg=P.tgt,day=Math.min(tg,ccBefore(l.n,lg)+1);return `<div class="li"><button class="cb ${on?'on':''}" data-act="conn" data-n="${l.n}" aria-label="Mark page ${range(l.pages)} recited">✓</button><div class="m"><b>${ql(Math.min(...l.pages),'Page '+(po?l.pages[0]:connLabel(l)),po?[1,l.lines[1]]:null)}</b><div>${po?'Lines 1–'+l.lines[1]+' · page not finished yet':`Day <span class="num">${day}</span> of ${tg}`}</div></div><span class="rowend">${mvIcon(Math.min(...l.pages),po?[1,l.lines[1]]:null)}${misBtn(l.pages)}</span></div>`};
  h+=`<div class="sec"><h3>Today <span class="small" style="font-family:var(--f-body);font-weight:500">· ${s.cDone} of ${P.conn.length} done</span></h3><button class="btn" data-act="connAll">${s.cDone===s.cTotal?'Clear all':'Mark all done'}</button></div>${groups.map(g=>{const dn=g.ls.filter(l=>lg.conn[l.n]).length;return `<div class="glabel"><span>${esc(g.s)}</span><span class="num">${dn}/${g.ls.length}</span></div><div class="tiles">${g.ls.map(row).join('')}</div>`}).join('')}`;
  if(s.cDone===s.cTotal&&!overdue(s)){
    let ad=null,AP=null;const d0=fromKey(t);for(let k=0;k<14;k++){d0.setDate(d0.getDate()+1);const key=dk(d0),pp=plan(key),lg2=S.logs[key]||{conn:{}};if(pp.conn.length&&!pp.conn.every(l=>lg2.conn&&lg2.conn[l.n])){ad=key;AP=pp;break}}
    const doneAhead=Object.keys(S.logs).filter(k=>k>t&&S.logs[k].conn&&Object.keys(S.logs[k].conn).length&&plan(k).conn.every(l=>S.logs[k].conn[l.n])).sort();
    if(!ui.aheadConn&&ad)h+=`<button class="lnk" data-act="connAheadOpen">Want to get ahead? Do ${esc(dayName(ad))}’s recent revision now ›</button>${doneAhead.length?`<p class="small muted" style="margin:0 4px">Already done ahead: ${doneAhead.map(k=>esc(dayName(k))).join(', ')}.</p>`:''}`;
    else if(ad||doneAhead.length){h+=`<section class="card"><div class="card-h"><div><div class="label">Optional · get ahead</div><h2>${ad?esc(cap(dayName(ad)))+'’s recent revision':'Recent revision ahead'}</h2></div>${doneAhead.length?chipFor('done',doneAhead.length+' day'+(doneAhead.length>1?'s':'')+' ahead'):''}</div>`;
      if(doneAhead.length)h+=`<p class="small muted" style="margin:-4px 0 8px">Already done: ${doneAhead.map(k=>esc(dayName(k))).join(', ')}.</p>`;
      if(ad){const lg2=log(ad);h+=ui.aheadConn?`<p class="small muted" style="margin:0 0 4px">Each tick counts as ${esc(dayName(ad))}’s recitation of that page.</p><div class="list">${AP.conn.slice().sort((a,b)=>Math.min(...a.pages)-Math.min(...b.pages)).map(l=>{const on=!!lg2.conn[l.n];return `<div class="li"><button class="cb ${on?'on':''}" data-act="connA" data-d="${ad}" data-n="${l.n}" aria-label="Mark page ${range(l.pages)} recited">✓</button><div class="m"><b>${ql(Math.min(...l.pages),'Page '+connLabel(l))}</b><div>${esc(ownerSurah(Math.min(...l.pages),l.keys&&l.keys[0]))} · <span class="num">${Math.min(P.tgt,ccBefore(l.n,lg2)+(on?1:0))}/${P.tgt}</span></div></div><span></span></div>`}).join('')}</div><div class="row"><button class="btn pri" data-act="connAllA" data-d="${ad}">Mark all done</button><button class="btn" data-act="connAheadClose">Close</button></div>`
        :`<div class="row" style="margin-top:0"><button class="btn" data-act="connAheadOpen">Do ${esc(dayName(ad))}’s recent revision now · ${AP.conn.length} page${AP.conn.length>1?'s':''}</button></div>`}
      h+='</section>'}
  }
  return h;
}
function daysAgo(k){if(!k)return'never';const d=Math.round((fromKey(TODAY())-fromKey(k))/864e5);return d<=0?'today':d===1?'yesterday':d+' days ago'}
const WK_NAMES=['','Shaky','Weak','Very weak'];
function wkLevel(w){return w&&w.level>=1&&w.level<=3?w.level:2}
function wkNeed(l){const st=S.settings;return Math.max(1,(l===1?st.weakL1:l===3?st.weakL3:st.weakL2)|0)}
function wkK(w,t){return (w.k|0)+(w.dn&&w.dn<t?1:0)}
function wkItems(t=TODAY(),all){const lad=pageLadder();return Object.keys(S.wk).map(Number).sort((a,b)=>a-b).map(p=>{const w=S.wk[p],k=wkK(w,t);if(k>=lad.length)return null;if(w.since&&w.since>=t)return all?{p,k:0,target:lad[0],count:0,doneToday:false,pending:true}:null;const dn=w.dn===t,target=lad[k];return{p,k,target,doneToday:dn,count:dn?target:(w.cd===t?Math.min(w.c|0,target):0)}}).filter(Boolean)}
function wkPrune(){const t=TODAY(),n=pageLadder().length;Object.keys(S.wk).forEach(p=>{if(wkK(S.wk[p],t)>=n){delete S.wk[p];delete S.weak[p]}})}
function misBtn(ps){const on=ps.some(q=>S.wk[q]);return `<button class="mis ${on?'on':''}" data-act="mis" data-ps="${ps.join(',')}" aria-pressed="${on}" aria-label="Mark weak" title="Mark weak"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 22V4"/><path d="M5 4h13l-2 4 2 4H5"/></svg></button>`}
function wkTag(l){return `<span class="wtag w${l}">${WK_NAMES[l]}</span>`}
function weakList(){return Object.keys(S.wk).map(Number).map(p=>({p,...S.wk[p],level:wkLevel(S.wk[p])})).sort((a,b)=>(b.level-a.level)||((a.last||'')<(b.last||'')?-1:(a.last||'')>(b.last||'')?1:0)||(a.p-b.p))}
function vWeak(){
  const list=weakList();
  let h=`<section class="card" id="weak"><div class="card-h"><div><div class="label">Extra · any time</div><h2>Weak pages</h2></div><span class="small muted num">${list.length} page${list.length===1?'':'s'}</span></div>`;
  if(!list.length)return h+`<div class="empty">No weak pages. Tap ⋯ on any page to add it.</div></section>`;
  h+=`<p class="small muted" style="margin:-4px 0 6px">Extra practice. Tap the counter after each recitation without mistakes.</p><div class="list">${list.map(w=>{const p=w.p,need=wkNeed(w.level),c=Math.min(w.clean||0,need);
    return `<div class="li wkrow"><div class="m"><b>${ql(p,'Page '+p,null,'wk:'+p)}</b> ${wkTag(w.level)}<div>${esc(surahOf(p))} <span class="wkbar" aria-hidden="true"><b style="width:${Math.round(c/need*100)}%"></b></span><span class="num">${c}/${need}</span></div></div><div class="wkb">${mvIcon(p,null,'wk:'+p)}<button class="btn pri" data-act="wkClean" data-p="${p}">+1</button><button class="btn" data-act="wkUndo" data-p="${p}" ${(w.clean||0)>0||w.prevLevel?'':'disabled'}>Undo</button><button class="mini" data-act="menu" data-p="${p}" aria-label="Change level">⋯</button></div>${ui.menu===p?`<div class="wkmenu">${flagChoices(p)}</div>`:''}</div>`}).join('')}</div>`;
  return h+'</section>';
}
function dayName(k){const tm=fromKey(TODAY());tm.setDate(tm.getDate()+1);return k===dk(tm)?'tomorrow':fmt(fromKey(k),{weekday:'long'})}
function cap(x){return x.charAt(0).toUpperCase()+x.slice(1)}
function vRevision(){
  const s=status(),P=s.P,st=s.st,lg=s.lg,t=s.t;
  const parts=P.cyc<=6?Array.from({length:P.cyc},(_,i)=>'Part '+(i+1)):['Part 1','Part 2','…','Part '+P.cyc];
  let h=stepHead(rmOn()?3:4,4,'Full revision','','long');
  if(!P.old.length){h+=`<section class="card"><div class="empty">Nothing here yet.</div><div class="row" style="justify-content:center"><button class="btn" data-act="goSet" data-v="start">Add surahs you already know</button></div></section>`;return h}
  const top=S.revStack[S.revStack.length-1];const canUndo=top&&(top.date>=t||top.doneOn===t)&&!!top.rm===rmOn();
  const row=(p,on,act,dis)=>{const cv=s.cov.has(p);on=on||cv;dis=dis||cv;return `<div class="li"><button class="cb ${on?'on':''}" data-act="${act}" data-p="${p}" ${dis?'disabled':''} aria-label="Mark page ${p} recited">✓</button><div class="m"><b>${ql(p,'Page '+p)}</b><div>${cv?'Done in '+(s.pf&&s.pf.pages.includes(p)?'Strengthening':'step 2')+' · ':''}${esc(surahOf(p))}</div></div><span class="rowend">${mvIcon(p)}${misBtn([p])}</span></div>`};
  if(s.rDone){const ex=S.revExtra[t]||[];const lastEx=ex.length?ex[ex.length-1]:null;const lp=lastEx?(lastEx.pages||lastEx):(S.revLog[t]||[]);
    h+=`<section class="card"><div class="card-h"><div><div class="label">Today</div><h2>Pages ${range(lp)}</h2></div>${chipFor('done','Done')}</div>${roundBar(P,1,true)}`;
  }else{
    const late=P.owed.length>1;
    h+=`<section class="card"><div class="card-h"><div><div class="label">Today</div><h2>Pages ${range(P.portion)}</h2></div><span class="small muted num">${s.rChk}/${P.portion.length}</span></div>${roundBar(P,s.rChk/Math.max(1,P.portion.length))}`;
    if(late)h+=`<p class="small muted" style="margin:-4px 0 8px">Missed a day? Just carry on with this part.</p>`;
    h+=`<div class="row" style="margin:6px 0 0"><button class="btn" data-act="revAll">${P.portion.every(p=>S.revTicks[p])?'Clear all':'Mark all done'}</button></div></section><div class="tiles">${P.portion.map(p=>row(p,!!S.revTicks[p],'revChk',false)).join('')}</div>`;
  }
  if(s.rDone)h+=`<div class="row">${canUndo?`<button class="btn" data-act="revUndo">Undo part ${esc(top.label||'')}</button>`:''}</div></section>`;
  if(s.rDone&&P.ahead.length&&!overdue(s)){
    const ac=S.revTicks;const nm='part '+P.partNo+' of '+P.nParts;
    if(!ui.ahead)h+=`<button class="lnk" data-act="revAheadOpen">Want to get ahead? Do ${esc(nm)} now ›</button>`;
    else{h+=`<section class="card"><div class="card-h"><div><div class="label">Optional · get ahead</div><h2>${cap(nm)}</h2></div></div>`;
    h+=ui.ahead?`<p class="small muted" style="margin:0 0 4px">Pages ${range(P.ahead)}. Tomorrow you still do a part as usual.</p><div class="list">${P.ahead.map(p=>row(p,!!ac[p],'revChk',false)).join('')}</div><div class="row"><button class="btn pri" data-act="revAheadFinish">Finish ${esc(nm)}</button><button class="btn" data-act="revAheadClose">Cancel</button></div>`
      :'';
    h+='</section>'}
  }
  return h;
}
function roundBar(P,f,done){const n=P.nParts,cur=done?Math.max(1,P.partNo-1):P.partNo;let segs='';
  for(let k=1;k<=n;k++){const st=k<cur||(done&&k===cur)?'dn':k===cur?'cur':'';segs+=`<span class="${st}">${st==='cur'?`<b style="width:${Math.round(f*100)}%"></b>`:''}</span>`}
  return `<div class="rbar" aria-label="Day ${cur} of ${n}">${segs}</div><div class="rbar-l"><span>Day ${cur} of ${n}</span><span>${P.old.length} pages</span></div>`}
function vProgress(){
  const P=plan(),mem=memorizedSet(),tp=todaysPages();
  const conn=new Set();P.conn.forEach(l=>l.pages.forEach(p=>conn.add(p)));
  const fresh=new Set([...[].concat(...P.recent.map(x=>x.l.pages)),...(tp.done?tp.pages:[])]);
  let rows='';
  for(let j=0;j<30;j++){const a=JUZ[j],b=j<29?JUZ[j+1]-1:TOTAL;let c='';for(let p=a;p<=b;p++){const cls=fresh.has(p)?'new':mem.has(p)?'conn':'';c+=`<span class="cell ${cls} ${S.wk[p]?'weak w3':''}" title="p. ${p} · ${esc(surahOf(p))}"></span>`}rows+=`<div class="juz"><span class="jl num">Juz ${j+1}</span><div class="cells">${c}</div></div>`}
  let h=`<div class="row" style="margin:0 0 -4px"><button class="btn" data-act="tab" data-v="today">‹ Back</button></div><h2 style="font-size:22px">Progress</h2><div class="stats"><div class="stat"><b class="num">${mem.size}</b><span>of ${TOTAL} pages</span></div><div class="stat"><b>${projection()}</b><span>projected finish</span></div></div>`;
  h+=`<section class="card"><div class="card-h"><h2>The mushaf</h2><span class="small muted">one square per page</span></div><div style="overflow-x:auto">${rows}</div><div class="legend"><span><i style="background:var(--c-conn)"></i>Memorized</span><span><i style="background:var(--c-new)"></i>Learning</span><span><i style="background:var(--c-none)"></i>Not yet</span><span><i class="cell weak w3" style="display:inline-block"></i>Weak</span></div></section>`;
  const recent=S.lessons.slice(-10).reverse();
  h+=`<section class="card"><div class="card-h"><h2>Recently memorized</h2>${S.lessons.length?`<button class="btn" data-act="undoLesson">Undo the last one</button>`:''}</div>${ui.confirmUndo?`<div class="confirm">Undo page ${lessonLabel(S.lessons[S.lessons.length-1])}? It becomes today’s memorization again.<div class="row"><button class="btn warn" data-act="undoYes">Yes, undo</button><button class="btn" data-act="undoNo">Keep it</button></div></div>`:''}${recent.length?`<div class="list">${recent.map(l=>`<div class="li" style="grid-template-columns:1fr auto"><div class="m"><b>${ql(Math.min(...l.pages),'Page '+connLabel(l))}</b><div>${esc(pageMeta(l.pages[0]))}</div></div><span class="small muted">${fmt(fromKey(l.date),{month:'short',day:'numeric'})}</span></div>`).join('')}</div>`:'<div class="empty">Pages you memorize appear here.</div>'}</section>`;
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
  const st=S.settings,sec=ui.sset;
  const num=(k,label,hint,min,max,suf)=>`<div class="field"><div class="fl"><b>${label}</b>${hint?`<span>${hint}</span>`:''}</div><label class="cnt"><input type="number" id="set-${k}" data-set="${k}" min="${min}" max="${max}" value="${st[k]}" inputmode="numeric">${suf||''}</label></div>`;
  const rmNum=(k,label,hint,min,max,val,suf)=>`<div class="field"><div class="fl"><b>${label}</b>${hint?`<span>${hint}</span>`:''}</div><label class="cnt"><input type="number" id="rm-${k}" data-rm="${k}" min="${min}" max="${max}" value="${val}" inputmode="numeric">${suf||''}</label></div>`;
  const head=(t,intro)=>`<div class="row" style="margin:0 0 -4px"><button class="btn" data-act="sset" data-v="">‹ Settings</button></div><h2 style="font-size:22px">${t}</h2>${intro?`<p class="muted" style="margin:-6px 0 0">${intro}</p>`:''}`;
  const card=(t,body)=>`<section class="card">${t?`<div class="card-h"><h2>${t}</h2></div>`:''}${body}</section>`;
  const reps=(st.steps.find(z=>z.id==='reps'&&z.on)||{}).count||0,lad=st.ladder||[10,5];
  const ladTxt=a=>a.map(c=>c+'×').join(', ');
  if(sec==='start')return head('Starting point','Surahs you knew before using the app. They go straight into Full revision, and memorization continues after them.')+card('',priorFields(st));
  if(sec==='plan'){const pz=!!(S.pause&&S.pause.on);return head('Daily plan')+card('',`
   <div class="field"><div class="fl"><b>How much to memorize a day</b><span>${(m=>m>=12?'About '+Math.floor(m/12)+' yr'+(m%12?' '+(m%12)+' mo':''):'About '+m+' months')(Math.round(604/amtPages(st.ppd)/30.4))} for the whole Quran</span></div><select id="set-ppd" data-set="ppd">${AMTS.map(k=>`<option value="${k}" ${normAmt(st.ppd)===k?'selected':''}>${amtLabel(k)}${k==='1'?' (15 lines)':''}</option>`).join('')}</select></div>
   <div class="field"><div class="fl"><b>New day starts at</b><span>Anything you do before this counts for the day before</span></div><select id="set-dayStart" data-set="dayStart">${[0,1,2,3,4,5,6].map(h=>`<option value="${h}" ${dayStartH()===h?'selected':''}>${h===0?'Midnight':h+':00 am'}</option>`).join('')}</select></div>`)
   +`<section class="card" style="display:flex;align-items:center;gap:12px"><div style="flex:1"><b>Pause new pages</b><div class="small muted">${pz?'Paused since '+fmt(fromKey(S.pause.since||TODAY()),{month:'short',day:'numeric'})+' · recent memorization and revision continue':'Take a break from new pages. Everything else continues.'}</div></div><button class="sw ${pz?'on':''}" data-act="pauseTog" aria-pressed="${pz}" aria-label="Pause new pages"></button></section><section class="card" style="display:flex;align-items:center;gap:12px"><div style="flex:1"><b>Catch up before new pages</b><div class="small muted">If you miss a day, wait to memorize new pages until the late repetitions in Lock in are done.</div></div><button class="sw ${st.lockLate?'on':''}" data-act="lockTog" aria-pressed="${!!st.lockLate}" aria-label="Catch up before new pages"></button></section>`}
  if(sec==='steps'){const add=STEP_STD.filter(q=>!st.steps.some(z=>z.id===q[0]));
    return head('Steps for a new page','What you do each day to memorize your new lines. A count of 1 is a tick box; more than 1 is a counter.')+card('Your steps',`<div class="slist">${st.steps.length?st.steps.map((z,k)=>`<div class="srow v2"><input type="text" id="step-${z.id}" data-step-label="${z.id}" value="${esc(z.label||STEP_NAMES[z.id]||'')}" aria-label="Step name"><div class="sbtns"><label class="cnt">×<input type="number" id="cnt-${z.id}" data-stepcount="${z.id}" min="1" max="500" value="${z.count}" inputmode="numeric" aria-label="How many times"></label><button class="mini" data-act="stepMove" data-id="${z.id}" data-dir="-1" ${k?'':'disabled'} aria-label="Move up">↑</button><button class="mini" data-act="stepMove" data-id="${z.id}" data-dir="1" ${k<st.steps.length-1?'':'disabled'} aria-label="Move down">↓</button><button class="mini" data-act="stepDel" data-id="${z.id}" aria-label="Remove step" ${st.steps.length<=1?'disabled':''}>✕</button></div></div>`).join(''):'<div class="empty">No steps. Add one below.</div>'}</div>`)
    +card('Add a step',`${add.length?`<div class="qadd">${add.map(q=>`<button class="flag" data-act="stepAddStd" data-id="${q[0]}">+ ${q[1]}${q[2]>1?' '+q[2]+'×':''}</button>`).join('')}</div>`:''}<div class="row" style="margin-top:0"><input type="text" id="new-step" placeholder="Your own, e.g. Recite to my teacher" class="txt"><button class="btn" data-act="stepAdd">Add</button></div>`)
    +`<p class="small muted" style="margin:0">With “Memorize the page” in your list, the steps are grouped into parts on the New tab: A Learn (before it), B Memorize, C Lock it in (after it).</p>`}
  if(sec==='reps'){const k=intKey(),v=intVals();
    const opt=(key,t)=>`<button class="intopt ${k===key?'on':''}" data-act="intSet" data-v="${key}" aria-pressed="${k===key}"><b>${t}</b><span class="num">${key==='custom'?'Your own':INT[key].join(' · ')}</span></button>`;
    return head('Repetitions','Memorize · Lock in day 1 · day 2')+card('',`<div class="ints">${opt('light','Light')}${opt('standard','Standard')}${opt('strong','Strong')}${opt('custom','Custom')}</div>`
      +(k==='custom'?`<div class="intc">${['Memorize','Lock in · day 1','Lock in · day 2'].map((t,i)=>`<label><span>${t}</span><span class="cnt"><input type="number" data-int="${i}" min="1" max="500" value="${v[i]||1}" inputmode="numeric">×</span></label>`).join('')}</div>`:''))
      +`<p class="small muted" style="margin:0">Weak pages use the Lock in numbers too.</p>`}
  if(sec==='conn')return head('Recent and full revision')+card('Recent revision',`<p class="small muted" style="margin:0 0 4px">Each page, once a day.</p>${num('connTarget','Days of recent revision','Then the page moves to Full revision',1,60,'days')}`)+card('Full revision',`<p class="small muted" style="margin:0 0 4px">Set one, the other follows.</p>${(()=>{const N=plan().old.length,pp=revPpd(),d=revCyc(N);return `<div class="calc" data-n="${N}"><label><input type="number" id="calc-ppd" data-calc="ppd" min="1" max="604" value="${pp}" inputmode="numeric"><span>pages a day</span></label><span class="calc-x" aria-hidden="true">⇄</span><label><input type="number" id="calc-days" data-calc="days" min="1" max="604" value="${d}" inputmode="numeric"><span>days for all ${N} pages</span></label></div>`})()}`);
  if(sec==='weak')return head('Weak pages','Mark any page Shaky, Weak or Very weak with the ⋯ button. Then tap the counter each time you recite it from memory without mistakes. At this number it moves down a level, and after Shaky it comes off the list.')+card('',`${num('weakL3','Very weak','',1,200,'×')}${num('weakL2','Weak','',1,200,'×')}${num('weakL1','Shaky','',1,200,'×')}`);
  if(sec==='look'||sec==='mushaf')return head('Appearance')+card('',`<div class="field"><div class="fl"><b>App theme</b><span>Or tap the sun and moon at the top</span></div><select id="set-theme" data-set="theme"><option value="auto" ${(st.theme||'auto')==='auto'?'selected':''}>Match my phone</option><option value="light" ${st.theme==='light'?'selected':''}>Light</option><option value="dark" ${st.theme==='dark'?'selected':''}>Dark</option></select></div><div class="field"><div class="fl"><b>Mushaf pages</b><span>Madinah mushaf, King Fahd Complex</span></div><select id="set-mvTheme" data-set="mvTheme"><option value="auto" ${(st.mvTheme||'auto')==='auto'?'selected':''}>Match the app</option><option value="light" ${st.mvTheme==='light'?'selected':''}>Light</option><option value="dark" ${st.mvTheme==='dark'?'selected':''}>Dark</option></select></div>`);
  if(sec==='rm'){const rl=rmLad(),on=rmOn(),{rg,done,name}=rmRangeInfo();
    return head('Strengthening Mode','Take a break from new pages and make the pages you already know stronger. Memorize, Lock in and Recent revision wait exactly where you left them until you turn it off.')
    +`<section class="card" style="display:flex;align-items:center;gap:12px"><div style="flex:1"><b>Strengthening Mode</b><div class="small muted">${on?'On · day '+(daysBetween(RM().since||TODAY(),TODAY())+1):'Off'}</div></div><button class="sw ${on?'on':''}" data-act="rmToggle" aria-pressed="${on}" aria-label="Strengthening Mode"></button></section>`
    +card('Which pages',`<p class="small muted" style="margin:0 0 4px">${esc(name)} · ${done} of ${rg.pages.length} pages done</p>${rmRangeFields()}${rmPpdField('rm-ppd')}`)
    +card('Repetitions',`<div class="lad" style="margin:0 0 6px">${[rmReps()].concat(rl).map(c=>`<span>${c}×</span>`).join('<i>→</i>')}<i>→</i><span class="end">Full revision</span></div>${rmNum('reps','Day 1','The day you strengthen a page (step 1)',1,200,rmReps(),'×')}${rl.map((c,i)=>`<div class="field"><div class="fl"><b>Day ${i+2}</b></div><label class="cnt"><input type="number" id="rmlad-${i}" data-rmlad="${i}" min="1" max="200" value="${c}" inputmode="numeric">×</label></div>`).join('')}<div class="row"><button class="btn" data-act="rmLadAdd" ${rl.length>=7?'disabled':''}>Add a day</button><button class="btn" data-act="rmLadDel" ${rl.length<=1?'disabled':''}>Remove last day</button></div>`)
    }
  if(sec==='data')return head('Backup and data','Your progress is saved on this device. Save a backup now and then so you never lose it.')+card('Backup',`
   <div class="row" style="margin-top:0"><button class="btn pri" data-act="exportBk">Save a backup</button><button class="btn" data-act="importPick">Restore from backup</button><input type="file" id="importFile" accept=".json,application/json" hidden></div>
   ${ui.pendingImport?`<div class="confirm" style="margin-top:10px">Replace everything here with the backup from ${esc(ui.pendingImport.when)} (${ui.pendingImport.pages} pages memorized)?<div class="row"><button class="btn warn" data-act="importYes">Replace with backup</button><button class="btn" data-act="importNo">Cancel</button></div></div>`:''}
   ${ui.msg?`<p class="small" style="margin:10px 0 0">${esc(ui.msg)}</p>`:''}`)
   +card('Reset',`${ui.confirmReset?`<div class="confirm">Choose what to reset. Neither can be undone.<div class="row"><button class="btn" data-act="defaults">Settings only</button><button class="btn warn" data-act="resetYes">Erase everything</button><button class="btn" data-act="resetNo">Cancel</button></div><p class="small" style="margin:8px 0 0">Settings only restores the default counts and checklist and keeps your pages. Erase everything removes all progress.</p></div>`:`<div class="row" style="margin-top:0"><button class="btn warn" data-act="reset">Reset…</button></div>`}`);
  // menu
  const item=(k,t,sub,act)=>`<button class="mrow" data-act="${act||'sset'}" data-v="${k==='weakadd'?'weak':k}"><span><b>${t}</b><span>${sub}</span></span><span class="chev">›</span></button>`;
  const grp=(t,rows)=>`<div class="mgrp">${t?`<div class="mgt">${t}</div>`:''}<div class="mlist">${rows}</div></div>`;
  const prior=(fwd()?'From Al-Baqarah · ':'From An-Nas · ')+(st.priorTo>0?(fwd()?'Al-Fatiha':'An-Nas')+' → '+surahName(st.priorTo):'nothing memorized yet');
  const thName={light:'Light',dark:'Dark'}[st.theme]||'Match my phone';
  return `<h2 style="font-size:22px">Settings</h2>`
   +grp('Memorization',
      item('plan','Daily plan',(S.pause&&S.pause.on?'Paused · ':'')+amtLabel(st.ppd)+' a day')
     +item('steps','Steps for a new page',esc(stepSummary()))
     +item('reps','Repetitions',INT_N[intKey()]+' · '+intVals().join(' · '))
     +item('start','Starting point',esc(prior)))
   +grp('Revision',
      item('conn','Recent and full revision','Recent '+(st.connTarget|0)+' days · full '+revPpd()+' pages a day')
     +item('weakadd','Weak pages','Flag pages or a whole surah','tab'))
   +grp('App',
      item('look','Appearance',thName)
     +item('data','Backup and data','Save or restore your progress')
     +item('progress','Progress',memorizedSet().size+' of '+TOTAL+' pages memorized','tab'))
   +(typeof navigator!=='undefined'&&/Android/i.test(navigator.userAgent||'')&&!window.AndroidBridge?`<a class="btn block" href="https://tikrarapp.github.io/Tikrar/Tikrar.apk" style="text-align:center;text-decoration:none">Get the Android app (with home-screen widget)</a>`:'')+`<p class="small muted" style="text-align:center;margin:4px 0 0">Tikrar${APPV?' · version '+APPV:''}</p>`;
}
function widgetDays(){
  const out=[],d=fromKey(TODAY()),wk=Object.keys(S.wk).length;
  const fin=rows=>{rows.forEach((r,i)=>{r.n=i+1;if(r.empty)r.done=false});const nw=rows.find(r=>!r.done&&!r.empty);if(nw)nw.now=true;return rows};
  const longRow=(s,P,k)=>({tab:'revision',label:'Full',empty:!s.rNeed,done:s.rDone,f:P.portion.length?s.rChk/P.portion.length:0,detail:!s.rNeed?'Nothing today':s.rDone?(lastRevPart(P,k)?'Part '+lastRevPart(P,k).replace(' of ','/'):'Done'):s.rChk+'/'+P.portion.length});
  const recRow=(s,label)=>({tab:'recent',label,empty:!s.yNeed,done:s.yDone,f:s.yT?s.yCount/s.yT:0,detail:!s.yNeed?'Nothing today':s.yDone?'Done':s.yCount+'/'+s.yT+'×'});
  for(let i=0;i<7;i++){const k=dk(d),s=status(k),tp=s.tp,P=s.P;
    const p=tp.pages[0];
    if(s.pf){const pg2=s.pf.pages;out.push({date:k,page:pg2.length?'p. '+range(pg2):'Range done',sub:'Strengthening Mode'+(pg2.length?' · '+ownerSurah(pg2[0]):''),rows:fin([
      {tab:'memorize',label:'Strengthening',empty:!pg2.length,done:s.newState!=='todo',f:s.newFrac,detail:!pg2.length?'Range done':s.newState!=='todo'?'Done':i===0&&s.newFrac>0?Math.round(s.newFrac*100)+'%':pg2.length+' page'+(pg2.length>1?'s':'')},
      recRow(s,'Lock in'),longRow(s,P,k)]),allDone:s.allDone,weak:wk});d.setDate(d.getDate()+1);continue}
    const page=tp.finished?'All memorized':p?'p. '+range(tp.pages):'—';
    const sub=s.paused?'Paused · resumes here':p?(tp.lines?(tp.lines[0]===tp.lines[1]?'Line ':'Lines ')+tp.lines[0]+(tp.lines[0]===tp.lines[1]?'':'–'+tp.lines[1])+' · ':'')+ownerSurah(p,tp.keys&&tp.keys[0]):'';
    const amt=tp.lines?(tp.lines[1]-tp.lines[0]+1)+' lines':tp.pages.length+' page'+(tp.pages.length>1?'s':'');
    const np=[...new Set([].concat(...P.conn.map(l=>l.pages)))].length;
    out.push({date:k,page,sub,allDone:s.allDone,weak:wk,rows:fin([
      {tab:'memorize',label:'Memorize',empty:tp.finished||s.paused,done:s.newState==='done',f:s.newFrac,detail:s.paused?'Paused':tp.finished?'All memorized':tp.done?'Done':i===0&&s.newFrac>0?Math.round(s.newFrac*100)+'%':amt},
      recRow(s,'Lock in'),
      {tab:'connection',label:'Recent',empty:!s.cTotal,done:s.cTotal>0&&s.cDone===s.cTotal,f:s.cTotal?s.cDone/s.cTotal:0,detail:!s.cTotal?'Nothing today':s.cDone===s.cTotal?'Done':s.cDone+'/'+np},
      longRow(s,P,k)])});d.setDate(d.getDate()+1)}
  return out;
}
let lastWidget='';
function pushWidget(){if(!window.AndroidBridge||!AndroidBridge.updateWidget)return;try{const j=JSON.stringify({v:2,dayStart:dayStartH(),dark:appDark(),days:widgetDays()});if(j!==lastWidget){lastWidget=j;AndroidBridge.updateWidget(j)}}catch(e){}}
function goBack(){if(ui.mv){mvClose();return'stay'}if(ui.tab==='settings'&&ui.sset){act('sset',{v:''});return'stay'}if(ui.tab!=='today'){act('tab',{v:'today'});return'stay'}return'exit'}
function weakAddCard(){const mem=memorizedSet();const ss=[];SURAHS.forEach((x,i)=>{const n=i+1,ps=surahBlock(n).filter(p=>mem.has(p));if(ps.length)ss.push([n,x[0],ps.length])});if(!ss.length)return '';
  return `<section class="card"><div class="card-h"><h2>Add a whole surah</h2></div><div class="wadd"><select id="wk-s" aria-label="Surah">${ss.reverse().map(([n,nm,c])=>`<option value="${n}">${esc(nm)} · ${c} page${c>1?'s':''}</option>`).join('')}</select><select id="wk-n" aria-label="Pages a day">${[1,2,3,4,5].map(n=>`<option value="${n}" ${n===2?'selected':''}>${n} a day</option>`).join('')}</select><button class="btn" data-act="wkRange">Add</button></div></section>`}
function vWeakP(){const W=wkItems(TODAY(),true),lad=pageLadder();
  let h=`<div class="hero2"><span class="hic"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 22V4"/><path d="M4 4h13l-2 4 2 4H4"/></svg></span><h2>Weak pages</h2><button class="qbtn" data-act="help" data-v="weak" aria-label="How Weak pages works">?</button></div>`;
  if(!W.length)return h+`<section class="card"><div class="empty">No weak pages. Flag a page in revision, or add a surah below.</div></section>`+weakAddCard();
  const later=W.filter(x=>x.pending&&S.wk[x.p].since>TODAY());const Wn=W.filter(x=>!later.includes(x));
  return h+`<div class="lks">${Wn.map(x=>x.pending?`<div class="lk"><div class="m"><b>${ql(x.p,'Page '+x.p)}</b><span class="rsub">Starts tomorrow</span></div>${misBtn([x.p])}</div>`:rpItem({title:ql(x.p,'Page '+x.p,null,'wk:'+x.p),sub:esc(surahOf(x.p)),count:x.count,target:x.target,done:x.doneToday,chain:ladChain(lad,x.k,x.doneToday,'Off the list'),plus:`data-act="wkClean" data-p="${x.p}"`,minus:`data-act="wkUndo" data-p="${x.p}"`,mv:mvIcon(x.p,null,'wk:'+x.p)})).join('')}</div>`+(later.length?`<p class="small muted" style="margin:0 4px">${later.length} more page${later.length>1?'s':''} queued, starting over the next days.</p>`:'')+weakAddCard()}
function stepBar(tab){const L=todaySteps(status()),me=L.find(x=>x.tab===tab);return `<div class="sbar2"><button class="back" data-act="tab" data-v="today">‹ Today</button>${me?`<span>Step ${me.n} of ${L.length}</span>`:''}</div>`}
function render(){
  const isStep=['memorize','recent','connection','revision'].includes(ui.tab);
  const v={weak:vWeakP,today:vToday,memorize:rmOn()?vPerfect:vMemorize,recent:vRecent,connection:vConnection,revision:vRevision,progress:vProgress,settings:vSettings}[ui.tab]||vToday;
  document.getElementById('app').innerHTML=(ui.tab==='today'?header():isStep||ui.tab==='weak'||(ui.tab==='settings'&&!ui.sset)?stepBar(ui.tab):'')+`<main class="stack">${v()}</main>`+(isStep?`<div class="nxbar">${nextStep(ui.tab)}</div>`:'')+helpSheet();
  const s=status();
  const pips={today:!s.allDone,memorize:s.newState==='todo',recent:!s.yDone,connection:s.cDone<s.cTotal,revision:!s.rDone,progress:false};
  const tabs=rmOn()?[['today','Today'],['memorize','Strengthening'],['recent','Recent'],['revision','Long']]:[['today','Today'],['memorize','Memorize'],['recent','Recent'],['connection','Short'],['revision','Long']];const TC={memorize:1,recent:2,connection:3,revision:4};
  {const nv=document.getElementById('nav'),L=todaySteps(s),T=[['today','Today','<svg viewBox="0 0 24 24"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/></svg>']].concat(L.map(x=>[x.tab,{memorize:rmOn()?'Strengthen':'Memorize',recent:'Lock in',connection:'Recent',revision:'Full'}[x.tab],sIcon(x.c),x.st]));nv.hidden=false;
    nv.innerHTML=`<div class="in" style="grid-template-columns:repeat(${T.length},1fr)">${T.map(([k,l,ic,stt])=>`<button class="${ui.tab===k?'on':''}" data-act="tab" data-v="${k}" aria-current="${ui.tab===k?'page':'false'}"><span class="ico">${ic}${stt==='done'?'<span class="nck">✓</span>':''}</span>${l}</button>`).join('')}</div>`}
  if(0)document.getElementById('nav').innerHTML=`<div class="in">${tabs.map(([k,l])=>`<button class="${ui.tab===k?'on':''} ${TC[k]?'st'+(rmOn()&&k==='revision'?4:TC[k]):''}" data-act="tab" data-v="${k}" aria-current="${ui.tab===k?'page':'false'}"><span class="ico">${IC[k]}</span>${l}<span class="pip ${pips[k]&&k!=='today'?'todo':''}"></span></button>`).join('')}</div>`;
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
    case 'tab':ui.help=null;ui.sset=null;ui.tab=d.v;ui.menu=null;ui.aheadMem=ui.aheadConn=ui.ahead=false;ui.confirmReset=ui.confirmUndo=false;ui.msg='';ui.pendingImport=null;changed=false;render();window.scrollTo(0,0);return;
    case 'noop':return;
    case 'openStep':ui.openStep[p]=+d.i;render();return;
    case 'dayPpd':{const wd=workTarget().date,lg=log(wd),v=normAmt(d.v),b=workTarget(),p0=b.pages[0],k0=p0?pkey(p0):null;if(v===st.ppd)delete lg.ppd;else lg.ppd=v;const a2=workTarget();if(p0&&a2.pages[0]===p0){const k1=pkey(p0);if(k1!==k0&&S.pp[k0]&&!S.pp[k1]){S.pp[k1]=S.pp[k0];delete S.pp[k0]}}ui.openStep={};break}
    case 'exportBk':exportBackup();return;
    case 'importPick':{const f=document.getElementById('importFile');if(f){f.value='';f.click()}return}
    case 'importNo':ui.pendingImport=null;render();return;
    case 'importYes':{if(!ui.pendingImport)return;S=normalize(ui.pendingImport.state);ui.pendingImport=null;ui.msg='Backup restored.';ui.openStep={};break}
    case 'splitTog':{const x=pst(p);const cur=x.split!=null?x.split:surahsOn(p).length>1;x.split=!cur;break}
    case 'inc':{const x=pst(p),z=st.steps.find(q=>q.id===d.id)||(d.id==='join'?{count:st.joinReps}:null);if(!z)return;setCount(x,d.id,Math.min(z.count,getCount(x,d.id)+1));buzz();if(z.count>10)keepAwake();break}
    case 'dec':{const x=pst(p);setCount(x,d.id,getCount(x,d.id)-1);break}
    case 'tog':{const x=pst(p);setCount(x,d.id,getCount(x,d.id)?0:1);break}
    case 'dot':{const x=pst(p),i=+d.i;setCount(x,d.id,getCount(x,d.id)>=i?i-1:i);break}
    case 'recBad':{const x=pst(p);setCount(x,'rec',0);break}
    case 'stepOn':{const z=st.steps.find(q=>q.id===d.id);if(z)z.on=!z.on;break}
    case 'stepMove':{const k=st.steps.findIndex(q=>q.id===d.id),m=k+(+d.dir);if(k<0||m<0||m>=st.steps.length)return;const t2=st.steps[k];st.steps[k]=st.steps[m];st.steps[m]=t2;break}
    case 'stepDel':st.steps=st.steps.filter(q=>q.id!==d.id);break;
    case 'stepAddStd':{const sd=STEP_STD.find(q=>q[0]===d.id);if(!sd||st.steps.some(z=>z.id===d.id))return;const z={id:d.id,on:true,req:true,count:sd[2]},ord=STEP_STD.map(q=>q[0]),oi=ord.indexOf(d.id),at=st.steps.findIndex(q=>ord.indexOf(q.id)>oi);if(at>=0)st.steps.splice(at,0,z);else st.steps.push(z);break}
case 'stepAdd':{const inp=document.getElementById('new-step');const v=(inp&&inp.value||'').trim();if(!v)return;st.steps.push({id:'c'+Date.now().toString(36),custom:true,label:v.slice(0,80),on:true,req:true,count:1});break}
    case 'aheadMemOpen':ui.aheadMem=true;ui.openStep={};render();return;
    case 'aheadMemClose':ui.aheadMem=false;ui.openStep={};render();return;
    case 'complete':{const tp=workTarget();if(tp.done||!tp.pages.length)return;{const sx=status();if(sx.locked||(tp.ahead&&!sx.yDone))return}ui.aheadMem=false;const L={n:S.lessons.length+1,pages:tp.pages.slice(),date:tp.date,at:Date.now()};if(tp.keys&&tp.keys.length)L.keys=tp.keys.slice();if(tp.lines)L.lines=tp.lines.slice();S.lessons.push(L);S.lessons.sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:(a.n-b.n));break}
    case 'ySplitTog':{const l=S.lessons.find(q=>String(q.n)===String(d.n));if(!l)return;l.split=!joinSplit(l);break}
    case 'y':{const x=plan().recent.find(q=>q.key===d.k);if(!x||x.doneToday)return;const lg=log();if(!lg.yc)lg.yc={};lg.yc[x.key]=Math.min(x.target,(lg.yc[x.key]||0)+1);
      if(lg.yc[x.key]>=x.target){const l=x.l;if(x.tr.id==='q'){l.qpd=l.qd||null;l.qt=tSt(l,x.tr)+1;l.qd=t}else{l.psd=l.sd||null;l.st=tSt(l,x.tr)+1;l.sd=t}}buzz();keepAwake();break}
    case 'yUndo':{const x=plan().recent.find(q=>q.key===d.k);if(!x)return;const lg=log();if(!lg.yc)lg.yc={};const l=x.l;
      if(x.doneToday){if(x.tr.id==='q'){l.qt=Math.max(0,tSt(l,x.tr)-1);l.qd=l.qpd||null;delete l.qpd}else{if(l.ccAdded){S.cc[l.n]=Math.max(0,(S.cc[l.n]||0)-1);delete l.ccAdded}l.st=Math.max(0,tSt(l,x.tr)-1);l.sd=l.psd||null;delete l.psd}lg.yc[x.key]=x.target-1;break}
      lg.yc[x.key]=Math.max(0,(lg.yc[x.key]||0)-1);break}
    case 'ladAdd':{const a=st.ladder||(st.ladder=[10,5]);if(a.length<7)a.push(Math.max(1,Math.ceil(a[a.length-1]/2)));break}
    case 'ladDel':{if(st.ladder&&st.ladder.length>1)st.ladder.pop();break}
    case 'connA':{const lg=log(d.d),n=d.n;if(lg.conn[n]){delete lg.conn[n];S.cc[n]=Math.max(0,(S.cc[n]||0)-1)}else{lg.conn[n]=1;S.cc[n]=(S.cc[n]||0)+1}break}
    case 'connAllA':{const lg=log(d.d),P=plan(d.d);const all=P.conn.every(l=>lg.conn[l.n]);P.conn.forEach(l=>{const n=l.n;if(all){if(lg.conn[n]){delete lg.conn[n];S.cc[n]=Math.max(0,(S.cc[n]||0)-1)}}else if(!lg.conn[n]){lg.conn[n]=1;S.cc[n]=(S.cc[n]||0)+1}});break}
    case 'connAheadOpen':ui.aheadConn=true;render();return;
    case 'connAheadClose':ui.aheadConn=false;render();return;
    case 'conn':{const lg=log();const n=d.n;if(lg.conn[n]){delete lg.conn[n];S.cc[n]=Math.max(0,(S.cc[n]||0)-1)}else{lg.conn[n]=1;S.cc[n]=(S.cc[n]||0)+1}break}
    case 'connAll':{const lg=log(),P=plan();const all=P.conn.every(l=>lg.conn[l.n]);P.conn.forEach(l=>{const n=l.n;if(all){if(lg.conn[n]){delete lg.conn[n];S.cc[n]=Math.max(0,(S.cc[n]||0)-1)}}else if(!lg.conn[n]){lg.conn[n]=1;S.cc[n]=(S.cc[n]||0)+1}});break}
    case 'info':ui.info[d.v]=!infoOpen(d.v);render();return;
case 'help':ui.help=d.v;render();return;
case 'helpClose':ui.help=null;render();return;
case 'goSet':ui.tab='settings';ui.sset=d.v||null;ui.menu=null;render();window.scrollTo(0,0);return;
case 'goRm':ui.tab='settings';ui.sset='rm';ui.menu=null;render();window.scrollTo(0,0);return;
case 'rmToggle':{const r=RM();if(!r.on){r.on=true;r.since=t;if(!r.cycle)r.cycle=Math.max(1,st.cycle|0);r.saveRound=S.round||null;S.round=r.round||null;r.round=null}else{r.on=false;r.round=S.round||null;S.round=r.saveRound||null;r.saveRound=null}ui.aheadMem=ui.ahead=false;break}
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
    case 'setupGo':S.setupSeen=1;ui.tab='settings';ui.sset='start';save();render();window.scrollTo(0,0);return;
    case 'setupSkip':S.setupSeen=1;if(d.v==='baqarah'){S.settings.seqDir='baqarah';ITEMS=null;if(!(S.settings.priorTo>0))S.settings.priorTo=1}else{S.settings.seqDir='nas';ITEMS=null}break;
    case 'intSet':{const k=d.v;if(k==='custom')S.settings.intensity='custom';else{S.settings.intensity=k;setInt(INT[k])}break}
    case 'pauseTog':{if(S.pause&&S.pause.on)S.pause={on:false};else S.pause={on:true,since:t};ui.aheadMem=false;break}
    case 'rangeTog':ui.rangeOpen=!ui.rangeOpen;changed=false;return;
    case 'pInc':{const r=RM(),pf=perfectToday();if(!pf.pages.includes(p)||r.pass[p])return;if(pf.fresh&&status().locked)return;if(pf.fresh||!r.cur)r.cur={date:t,pages:pf.pages.slice()};const reps=rmReps();r.cnt[p]=Math.min(reps,(r.cnt[p]||0)+1);
      if(r.cnt[p]>=reps){r.pass[p]=1;const prev=r.items[p];r.items[p]={date:t,st:0,sd:null,prev:prev?JSON.stringify(prev):null};if(S.wk[p]){r.items[p].wk=JSON.stringify(S.wk[p]);S.recovered.push({p,since:S.wk[p].since,cleared:t,reviews:S.wk[p].reviews||0,perfected:1});delete S.wk[p];delete S.weak[p]}}buzz();keepAwake();break}
    case 'pUndo':{const r=RM();if(!(r.cnt[p]>0))return;if(r.pass[p]){const it=r.items[p];if(!it||it.date!==t||(it.st||0)>0)return;delete r.pass[p];if(it.wk){S.wk[p]=JSON.parse(it.wk);S.weak[p]=1;const i=S.recovered.map(x=>x.p).lastIndexOf(p);if(i>=0)S.recovered.splice(i,1)}if(it.prev)r.items[p]=JSON.parse(it.prev);else delete r.items[p]}r.cnt[p]=Math.max(0,(r.cnt[p]||0)-1);if(r.cur&&r.cur.date===t&&!r.cur.pages.some(q=>r.pass[q]||r.cnt[q]))r.cur=null;break}
    case 'nc':{const lg=log(),x=nearItems(t,lg).find(q=>q.p===p);if(!x||x.doneToday)return;if(!lg.nc)lg.nc={};lg.nc[p]=Math.min(x.target,(lg.nc[p]||0)+1);if(lg.nc[p]>=x.target){const it=x.it;it.psd=it.sd||null;it.st=Math.min(it.st||0,rmLad().length)+1;it.sd=t}buzz();keepAwake();break}
    case 'ncUndo':{const lg=log(),x=nearItems(t,lg).find(q=>q.p===p);if(!x)return;if(!lg.nc)lg.nc={};const it=x.it;if(x.doneToday){it.st=Math.max(0,(it.st||0)-1);it.sd=it.psd||null;delete it.psd;lg.nc[p]=x.target-1;break}lg.nc[p]=Math.max(0,(lg.nc[p]||0)-1);break}
    case 'rmLadAdd':{const r=RM();r.ladder=rmLad();if(r.ladder.length<7)r.ladder.push(Math.max(1,Math.ceil(r.ladder[r.ladder.length-1]/2)));break}
    case 'rmLadDel':{const r=RM();r.ladder=rmLad();if(r.ladder.length>1)r.ladder.pop();break}
    case 'rmRestart':{const r=RM();rmRange().pages.forEach(q=>{delete r.pass[q];delete r.cnt[q]});r.cur=null;break}
    case 'menu':ui.menu=ui.menu===+d.p?null:+d.p;render();return;
    case 'weakSet':{ui.menu=null;const l=+d.l;if(!l){delete S.wk[p];delete S.weak[p]}else{if(!S.wk[p])S.wk[p]={since:t,reviews:0,clean:0,last:null};if(S.wk[p].level!==l){S.wk[p].level=l;S.wk[p].clean=0;delete S.wk[p].prevLevel}S.weak[p]=1}break}
    case 'weak':ui.menu=null;if(S.wk[p]){delete S.wk[p];delete S.weak[p]}else{S.wk[p]={since:t,reviews:0,clean:0,last:null,level:2};S.weak[p]=1}break;
    case 'wkClean':{const w=S.wk[p];if(!w)return;const x=wkItems().find(q=>q.p===p);if(!x||x.doneToday)return;if(w.dn&&w.dn<t){w.k=(w.k|0)+1;w.dn=null}if(w.cd!==t){w.cd=t;w.c=0}w.c++;buzz();if(w.c>=x.target)w.dn=t;break}
    case 'wkUndo':{const w=S.wk[p];if(!w)return;if(w.dn===t){w.dn=null;w.cd=t;w.c=Math.max(0,(wkItems().find(q=>q.p===p)||{target:1}).target-1);break}if(w.cd===t&&w.c>0){w.c--;break}return}
    case 'wkRange':{const n=+document.getElementById('wk-s').value,per=Math.max(1,+document.getElementById('wk-n').value||2),mem=memorizedSet();const ps=surahBlock(n).filter(p=>mem.has(p)&&!S.wk[p]);ps.forEach((q,i)=>{const d=fromKey(t);d.setDate(d.getDate()+Math.floor(i/per));S.wk[q]={since:dk(d),k:0,c:0,cd:null,dn:null};S.weak[q]=1});save();render();toast(ps.length?ps.length+' page'+(ps.length>1?'s':'')+' added · '+per+' a day':'Already on the list');return}
    case 'mis':{const ps=String(d.ps).split(',').map(Number);const on=ps.some(q=>S.wk[q]);ps.forEach(q=>{if(on){delete S.wk[q];delete S.weak[q]}else{S.wk[q]={since:t,k:0,c:0,cd:null,dn:null};S.weak[q]=1}});
      if(!on){if(ui.tab==='connection'){const lg=log();P0().conn.filter(l=>l.pages.some(q=>ps.includes(q))).forEach(l=>{if(!lg.conn[l.n]){lg.conn[l.n]=1;S.cc[l.n]=(S.cc[l.n]||0)+1}})}else if(ui.tab==='revision')ps.forEach(q=>{S.revTicks[q]=1});refreshDone();save();render();toast('Marked weak');return}break}
    case 'ext':{const n=d.n;S.ext[n]=(S.ext[n]|0)+3;refreshDone();save();render();toast('3 more days of Recent revision','extUndo');ui.lastExt=n;return}
    case 'extUndo':{const n=ui.lastExt;if(n!=null&&S.ext[n]>=3){S.ext[n]-=3;if(!S.ext[n])delete S.ext[n]}hideToast();break}
    case 'goWeak':ui.tab='revision';render();setTimeout(()=>{const el=document.getElementById('weak');if(el)el.scrollIntoView({behavior:'smooth',block:'start'})},30);return;
    case 'revAll':{const P=plan();const all=P.portion.every(q=>S.revTicks[q]);P.portion.forEach(q=>{if(all)delete S.revTicks[q];else S.revTicks[q]=1});break}
    case 'revChk':{if(S.revTicks[p])delete S.revTicks[p];else S.revTicks[p]=1;break}
    case 'revFinish':case 'revAheadFinish':{const P=plan();const extra=a==='revAheadFinish';
      if(extra?!P.rDone:P.rDone)return;if(!P.portion.length)return;
      const date=extra?t:P.owed[0];const label=P.partNo+' of '+P.nParts;
      S.revStack.push({date,doneOn:t,extra,label,rm:rmOn(),round:JSON.stringify(S.round),ticks:P.portion.filter(q=>S.revTicks[q])});
      if(P.R.fresh)S.round={pages:P.R.pages,parts:P.R.parts,done:0};
      S.round.done++;P.portion.forEach(q=>delete S.revTicks[q]);
      if(extra)(S.revExtra[t]=S.revExtra[t]||[]).push({pages:P.portion.slice(),no:P.partNo,of:P.nParts});
      else{S.revLog[date]=P.portion.slice();S.revNum[date]={no:P.partNo,of:P.nParts}}
      S.revLast=P.portion[P.portion.length-1];ui.ahead=false;break}
    case 'revAheadOpen':ui.ahead=true;render();return;
    case 'revAheadClose':ui.ahead=false;render();return;
    case 'revUndo':{const top=S.revStack[S.revStack.length-1];if(!top||!top.round||!(top.date>=t||top.doneOn===t)||!!top.rm!==rmOn())return;S.revStack.pop();
      S.round=JSON.parse(top.round);if(top.extra){const ex=S.revExtra[t]||[];ex.pop();if(!ex.length)delete S.revExtra[t]}else{delete S.revLog[top.date];delete S.revNum[top.date]}
      (top.ticks||[]).forEach(q=>S.revTicks[q]=1);ui.ahead=false;break}
    case 'defaults':{ui.confirmReset=false;const keep={priorConn:st.priorConn,priorTo:st.priorTo,priorPart:st.priorPart,ppd:st.ppd,prior:st.prior,rest:st.rest};S.settings={...DEF,...keep,steps:STEP_DEF.map(q=>({...q}))};break}
    case 'undoLesson':ui.confirmUndo=true;changed=false;break;
    case 'undoNo':ui.confirmUndo=false;changed=false;break;
    case 'undoDone':{const L=ui.lastDone;if(!L)return;const i=S.lessons.indexOf(L);if(i<0)return;S.lessons.splice(i,1);delete S.cc[L.n];ui.lastDone=null;break}
case 'undoYes':{const L=S.lessons.pop();if(L)delete S.cc[L.n]}ui.confirmUndo=false;break;
    case 'reset':ui.confirmReset=true;changed=false;break;
    case 'resetNo':ui.confirmReset=false;changed=false;break;
    case 'resetYes':S=fresh();ui.confirmReset=false;ui.tab='today';break;
    default:return;
  }
  if(p!=null&&['inc','dec','tog','dot','recBad'].includes(a)&&d.id!=='join')delete ui.openStep[p];
  if(['undoDone','revUndo','undoYes'].includes(a))hideToast();
  if(changed){refreshDone();save()}
  // finishing the last step saves the page; ticking the last page finishes the part
  if(['inc','tog','dot'].includes(a)&&!rmOn()){const w=workTarget();if(!w.done&&w.pages.length&&w.pages.every(pageReady)){const sx=status();if(!(sx.locked||(w.ahead&&!sx.yDone))){const what=w.lines?linesTxt(w.lines).replace(/^l/,'L')+' of p. '+w.pages[0]:'Page '+range(w.pages);act('complete',{});ui.lastDone=S.lessons.reduce((m,l)=>l.at&&(!m||l.at>m.at)?l:m,null);toast(what+' memorized','undoDone');return}}}
  if(a==='revChk'||a==='revAll'){const P=plan(),cov=status().cov;if(!P.rDone&&P.portion.length&&P.portion.every(q=>S.revTicks[q]||cov.has(q))){const lb='Part '+P.partNo+' of '+P.nParts;act('revFinish',{});toast(lb+' done','revUndo');return}
    if(P.rDone&&ui.ahead&&P.ahead.length&&P.ahead.every(q=>S.revTicks[q])){const lb='Part '+P.partNo+' of '+P.nParts;act('revAheadFinish',{});toast(lb+' done','revUndo');return}}
  render();
}
document.addEventListener('click',e=>{if(e.target.closest('[data-stop]')&&!e.target.closest('[data-act]:not([data-stop]):not(#help)'))return;const b=e.target.closest('[data-act]');if(!b||b.disabled)return;act(b.dataset.act,b.dataset)});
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
  const ie=e.target.closest&&e.target.closest('[data-int]');if(ie){const v=intVals();let n=parseInt(ie.value,10);v[+ie.dataset.int]=isNaN(n)?1:Math.max(1,Math.min(500,n));S.settings.intensity='custom';setInt(v);refreshDone();save();setTimeout(render,0);return}
  const cc=e.target.closest&&e.target.closest('[data-calc]');if(cc){const box=cc.closest('.calc'),N=Math.max(1,+box.dataset.n||1);let v=parseInt(cc.value,10);if(!(v>0))v=1;const nv=Math.max(1,Math.min(604,cc.dataset.calc==='ppd'?v:Math.ceil(N/v)));if(nv!==S.settings.revPpd){S.settings.revPpd=nv;refreshDone();save()}setTimeout(render,0);return}
  if(e.target&&e.target.id==='importFile'){const f=e.target.files&&e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const o=JSON.parse(r.result);const st=o&&o.app==='tikrar-tracker'?o.state:(o&&o.settings&&o.lessons?o:null);if(!st)throw 0;const n=normalize(st),prev=S;S=n;const pages=memorizedSet().size;S=prev;ui.pendingImport={state:st,when:o.exported?new Date(o.exported).toLocaleDateString(undefined,{month:'short',day:'numeric',year:'numeric'}):'this file',pages,lessons:n.lessons.length};ui.msg=''}catch(err){ui.pendingImport=null;ui.msg='That file isn’t a Tikrar backup.'}render()};r.readAsText(f);return}
  const lb=e.target.closest('[data-step-label]');if(lb){const z=S.settings.steps.find(q=>q.id===lb.dataset.stepLabel);if(z){const v=lb.value.trim().slice(0,80);if(z.custom){if(v)z.label=v}else{if(v&&v!==STEP_NAMES[z.id])z.label=v;else delete z.label}}refreshDone();save();render();return}
  const wn=e.target.closest('[data-wknote]');if(wn){const w=S.wk[wn.dataset.wknote];if(w){w.note=wn.value.trim().slice(0,200);save()}return}
  const sc=e.target.closest('[data-stepcount]');if(sc){const z=S.settings.steps.find(q=>q.id===sc.dataset.stepcount);if(z){let v=parseInt(sc.value,10);z.count=isNaN(v)?1:Math.max(1,Math.min(500,v));if(z.id==='reps')S.settings.intensity=intKey()==='custom'?'custom':S.settings.intensity}refreshDone();save();render();return}
  const rmEl=e.target.closest('[data-rm]');if(rmEl){rmSet(rmEl.dataset.rm,rmEl.value);return}
  const rl=e.target.closest('[data-rmlad]');if(rl){const r=RM();let v=parseInt(rl.value,10);if(isNaN(v))v=1;r.ladder=rmLad();r.ladder[+rl.dataset.rmlad]=Math.max(1,Math.min(200,v));refreshDone();save();render();return}
  const el=e.target.closest('[data-set]');if(!el)return;
  if(el.dataset.dayamt){act('dayPpd',{v:el.value});return}
  if(el.dataset.lad!=null){const i=+el.dataset.lad;let v=parseInt(el.value,10);if(isNaN(v))v=1;S.settings.ladder[i]=Math.max(1,Math.min(200,v));refreshDone();save();render();return}
  if(el.dataset.set==='ladder'){const v=el.value.split(/[^0-9]+/).map(x=>parseInt(x,10)).filter(x=>x>=1&&x<=200).slice(0,6);S.settings.ladder=v.length?v:[10,5];refreshDone();save();render();return}
  if(el.dataset.set==='ppd'){S.settings.ppd=normAmt(el.value);refreshDone();save();render();return}const k=el.dataset.set,st=S.settings;
  if(k==='prior')st.prior=el.value.trim();
  else if(k==='mvTheme')st.mvTheme=['light','dark'].includes(el.value)?el.value:'auto';
  else if(k==='theme'){st.theme=['light','dark'].includes(el.value)?el.value:'auto';applyTheme()}
  else if(k==='seqDir'){const nv=el.value==='baqarah'?'baqarah':'nas';if(nv!==(st.seqDir||'nas')){const ps=[...priorSet()].sort((x,y)=>x-y),rg=[];ps.forEach(q=>{const r=rg[rg.length-1];if(r&&r[1]===q-1)r[1]=q;else rg.push([q,q])});st.prior=rg.map(r=>r[0]===r[1]?''+r[0]:r[0]+'-'+r[1]).join(', ');st.priorTo=0;st.priorPart=0;st.seqDir=nv;ITEMS=null;if(nv==='baqarah'&&!priorSet().has(1)&&!S.lessons.length)st.priorTo=1}}
  else if(k==='order')st.order=['surah','forward','backward'].includes(el.value)?el.value:'surah';
  else{if(k==='priorTo')st.priorPart=0;
  const lim={partReps:[1,100],partKeep:[0,100],revPpd:[5,200],dayStart:[0,6],joinReps:[0,200],weakClear:[1,60],weakL1:[1,200],weakL2:[1,200],weakL3:[1,200],priorConn:[0,604],priorTo:[0,114],priorPart:[0,300],ppd:[1,5],listen:[1,10],rec:[1,10],reps:[1,200],yreps:[1,50],connTarget:[1,60],cycle:[1,60]}[k];let v=parseInt(el.value,10);if(isNaN(v))v=DEF[k];v=Math.max(lim[0],Math.min(lim[1],v));if(k==='priorConn')v=Math.min(v,priorSet().size);st[k]=v}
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
