// תוצרים: דף ספרייה, דף תוצר, והמסמך האחד שמאגד את הנוהל ואת כל התוצרים.
const wById=id=>WORKS.find(w=>w.id===id);
const child=w=>WORKS.find(x=>x.from===w.id);
const plain=s=>s.replace(/==|\*\*/g,'');
const wSrc=w=>[...new Set(w.body.map(b=>b[2]).filter(Boolean))];
const chain=w=>{let r=w;while(r.from)r=wById(r.from);const c=[r];while(child(c.at(-1)))c.push(child(c.at(-1)));return c};
const byChain=()=>WORKS.filter(w=>!w.from).flatMap(chain);
const mins=w=>{const m=Math.max(1,Math.round(w.body.reduce((a,b)=>a+(b[1]||'').split(/\s+/).length,0)/130));return m===1?'דקת קריאה':m+' דקות קריאה'};
const lvl=b=>b[0]==='fact'&&!SRC[b[2]].q?'factq':b[0];
const srcLine=id=>{const s=SRC[id];return`<p>${esc(s.t)}. ${s.u?`<a href="${s.u}" target="_blank" rel="noopener">למקור</a>`:scholar(s.s)}. ${s.q?`<span class="fact">נבדק מול המקור, ${CHECKED}</span>`:'<span class="mid">טעון אימות</span>'}</p>`};
const meter=w=>w.sure?`<p class="meter"><b>מד ודאות:</b> <span class="sq">${[1,2,3].map(i=>`<i class="${i>w.sure?'o':''}"></i>`).join('')}</span> ${SURE[w.sure]}, ${w.sure} מתוך 3</p>`:'';
function workHtml(w,H='h1'){const k=KIND[w.kind],f=w.from&&wById(w.from),c=child(w);
 return`<article class="work"><p class="strip"><b>${k.n}</b> · ${k.mech} · ${k.verb} · ${mins(w)}${f?` · מתוך ה${KIND[f.kind].n}: <a href="#/works/${f.id}">${esc(plain(f.title))}</a>`:''}</p>
 <${H}>${rich(w.title)}</${H}>${w.ins?`<p class="ins"><mark>${esc(w.ins)}</mark></p>`:''}${meter(w)}
 ${w.body.map(b=>b[0]==='h'?`<h3>${esc(b[1])}</h3>`:b[0]==='q'?`<p class="q">${rich(b[1])}</p>`:`<div class="b">${b[0]?tag(lvl(b)):''}${sent(b[1])}</div>`).join('')}
 <div class="open"><h3>${w.kind==='yetzira'?'לאן זה יכול להוביל':'השאלה שנשארת'}</h3><p>${rich(w.open)}</p>${c?`<p class="small">ההמשך, ${KIND[c.kind].n}: <a href="#/works/${c.id}">${esc(plain(c.title))}</a></p>`:''}</div>
 <div class="srcs"><h3>מקורות</h3>${wSrc(w).map(srcLine).join('')}</div></article>`}
function worksIndex(){const ks=Object.keys(KIND);
 return`<div class="lead"><h1>ארבע דרכים לחשוב על <mark>אותו רווח</mark></h1><p>כל שורה היא שרשרת: כתבה מעלה שאלה, מאמר מכריע בה, מסה מערערת עליו, ויצירה ממציאה מתוכה.</p></div>
 <div class="row noprint"><a class="btn go" href="./nohal-12-totzarim.pdf" download>הורדת PDF של ${WORKS.length} התוצרים</a><a class="btn" href="#/all">הכל במסמך אחד</a><span class="mute small">${WORKS.length} תוצרים, ${Object.values(SRC).filter(s=>s.q).length} מקורות שנבדקו מילולית.</span></div>
 <div class="lib">${ks.map(k=>`<div class="hd"><h2>${KIND[k].n}</h2><p class="mute small">${KIND[k].verb} · ${KIND[k].mech}</p></div>`).join('')}${byChain().map(w=>`<a href="#/works/${w.id}"><span class="kd">${KIND[w.kind].n}</span><span>${rich(w.title)}</span></a>`).join('')}</div>`}
function workPage(w){return`<div class="gold"><div>${workHtml(w)}</div><aside class="f noprint"><h2>השרשרת</h2><div class="chain">${chain(w).map(x=>`<a href="#/works/${x.id}" ${x===w?'aria-current="page"':''}><b>${KIND[x.kind].n}</b>${esc(plain(x.title))}</a>`).join('')}</div>
 <div class="row"><button class="go" data-a="word">הורדה כקובץ Word</button><button onclick="print()">הדפסה או PDF</button></div><div class="row"><a class="btn" href="#/works">כל התוצרים</a><a class="btn" href="#/all">הכל במסמך אחד</a></div></aside></div>`}
// המסמך האחד: הנוהל של המשתמשת, מפת המסירות, מבחן ההיעדרות, 12 התוצרים וכל המקורות
const inc={p:true,w:true};
const firstStop=p=>names(p).map(r=>[absent(p,r)[1],r]).filter(x=>x[0]>=0).sort((a,b)=>a[0]-b[0])[0];
function procHtml(p){const k=look(p),a=away;away='';const map=lanes(p);away=a;const fs=firstStop(p);
 return`<section class="pb"><p class="strip"><b>הנוהל</b> · ${steps(k.n)} · ${names(p).length} תפקידים · ${k.hand} מסירות מאדם לאדם</p>${docBody(p,k,'h2')}
 <p class="ins"><mark>${esc(head(p,k))}</mark></p>${fs?`<p>ההיעדרות היקרה ביותר: בלי <b>${esc(fs[1])}</b> התהליך נעצר כבר בשלב <b>${fs[0]+1}</b>.</p>`:''}
 <div class="maponly"><h3>מפת המסירות</h3><p class="mute small">זמן מימין לשמאל. קו עבה הוא מסירה מאדם לאדם.${k.miss?' קו אדום מקווקו הוא מסירה לאף אחד.':''}</p>${map}</div>
 <h3>מבחן היעדרות</h3>${absentTable(p,k)}<h3>מה לתקן</h3>${fixes(k)}</section>`}
function bundleHtml(){const p=P(),has=p.steps.length>0,pp=has&&inc.p,ws=inc.w?byChain():[],used=[...new Set(ws.flatMap(wSrc))];
 const title=pp?(p.name||'נוהל בלי שם'):'נוהל: '+WORKS.length+' תוצרים';
 return`<div class="bundle"><section class="bcover"><p class="strip"><b>נוהל</b> · מסמך אחד · ${new Date().toLocaleDateString('he-IL')}${pp&&p.demo?' · דוגמה מומצאת':''}</p><h1>${esc(title)}</h1><p>מי עושה מה, ומה קורה כשהוא חסר.</p>
 <ol class="toc ponly">${pp?'<li><b>הנוהל</b>: הטבלה, מפת המסירות, מבחן היעדרות ומה לתקן</li>':''}${ws.map(w=>`<li><b>${KIND[w.kind].n}</b>: ${esc(plain(w.title))}</li>`).join('')}${ws.length?'<li><b>כל המקורות</b>, ומה נבדק</li>':''}</ol></section>
 ${pp?procHtml(p):''}${ws.map(w=>`<section class="pb">${workHtml(w,'h2')}</section>`).join('')}
 ${ws.length?`<section class="pb srcs"><h2>כל המקורות</h2><p>${used.filter(i=>SRC[i].q).length} מתוך ${used.length} מקורות נבדקו מילולית בסקריפט, ב-${CHECKED}. האחרים מסומנים "טעון אימות".</p>${used.map(srcLine).join('')}</section>`:''}</div>`}
function allPage(){const has=P().steps.length>0,html=bundleHtml(),toc=[...html.matchAll(/<section class="pb[^>]*>.*?<h2>(.*?)<\/h2>/gs)].map(m=>m[1].replace(/<[^>]+>/g,''));
 return`<div class="gold"><div>${html}</div><aside class="f noprint side"><div class="lead"><h1>הכל <mark>במסמך אחד</mark></h1><p>${has?'הנוהל שלך, מפת המסירות ומבחן ההיעדרות, ואחריהם כל התוצרים.':'עוד אין נוהל, ולכן המסמך כולל את התוצרים בלבד.'}</p></div>
 <div class="row"><button class="go" data-a="word">הורדה כקובץ Word לעריכה</button><button onclick="print()">הדפסה או PDF</button><a class="btn" href="./nohal-12-totzarim.pdf" download>PDF מוכן של ${WORKS.length} התוצרים</a></div>
 <div class="row"><span class="mute small">מה נכנס:</span><button data-a="inc" data-k="p" aria-pressed="${has&&inc.p}" ${has?'':'disabled'}>הנוהל שלי</button><button data-a="inc" data-k="w" aria-pressed="${inc.w}">${WORKS.length} התוצרים</button></div>
 <div class="chain">${toc.map((t,i)=>`<button data-a="jump" data-i="${i+1}">${t}</button>`).join('')}</div></aside></div>`}
// קובץ Word: HTML עם סגנון מוטמע. המפה מצוירת ולכן נשארת ב-PDF בלבד
const WCSS='body{font-family:Arial,sans-serif;font-size:12pt;direction:rtl;text-align:right;color:#17191C}h1{font-size:26pt;font-weight:normal}h2{font-size:20pt;font-weight:normal}h3{font-size:11pt;color:#5F6268;margin:10pt 0 2pt}p{margin:0 0 6pt}table{border-collapse:collapse;width:100%}td,th{border-bottom:1px solid #ccc;padding:4pt;text-align:right;vertical-align:top}.tag{font-size:9pt;font-weight:bold}.fact,.factq{color:#1E6B45}.interp,.mid{color:#9A5B00}.hyp,.mute{color:#5F6268}.imag{color:#5B3A8C}.wrong{color:#A32020}.q{font-size:15pt;font-family:David,serif;margin:8pt 0}.strip{color:#5F6268;font-size:10pt;border-top:2pt solid #17191C;padding-top:4pt}.ins{font-size:15pt}.srcs p{font-size:9pt;color:#5F6268}.b{margin-bottom:6pt}';
function wordDoc(node,title){const c=node.cloneNode(true);
 $$('svg,.noprint,.sq,.maponly',c).forEach(x=>x.remove());
 $$('.s>span',c).forEach(x=>x.insertAdjacentHTML('afterend','<br>'));
 $$('mark',c).forEach(m=>{const s=document.createElement('span');s.setAttribute('style','background:#FFE45C');s.innerHTML=m.innerHTML;m.replaceWith(s)});
 $$('a',c).forEach(a=>a.setAttribute('href',a.href));
 $$('.q',c).forEach(x=>x.innerHTML=x.innerHTML.replace(/\n/g,'<br>'));
 $$('.pb',c).forEach(x=>x.insertAdjacentHTML('beforebegin','<br clear="all" style="page-break-before:always">'));
 return'\uFEFF<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40" lang="he" dir="rtl"><head><meta charset="utf-8"><title>'+esc(title)+'</title><style>'+WCSS+'</style></head><body dir="rtl">'+c.innerHTML+'</body></html>'}
