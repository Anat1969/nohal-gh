// בדיקת התוצרים: 3 מכל סוג, שרשרת שלמה, ואין עובדה בלי מקור. רץ בלי רשת: node tools/check.mjs
import {load} from './load.mjs';
const {KIND,SRC,WORKS}=load(),err=[],order=Object.keys(KIND),ids=new Set(WORKS.map(w=>w.id));
if(ids.size!==WORKS.length)err.push('מזהה כפול');
for(const k of order){const n=WORKS.filter(w=>w.kind===k).length;if(n<3)err.push(`${KIND[k].n}: ${n} במקום 3`)}
for(const w of WORKS){
 if(!w.open)err.push(`${w.id}: אין שאלה שנשארת`);
 if(w.ins&&w.ins.split(/\s+/).length>8)err.push(`${w.id}: תובנה ארוכה מ-8 מילים`);
 if(w.kind==='maamar'&&!w.sure)err.push(`${w.id}: מאמר בלי מד ודאות`);
 if(w.from){const f=WORKS.find(x=>x.id===w.from);if(!f)err.push(`${w.id}: המקור ${w.from} לא קיים`);else if(order.indexOf(f.kind)!==order.indexOf(w.kind)-1)err.push(`${w.id}: לא ממשיך את הסוג הקודם`)}
 else if(w.kind!=='ktava')err.push(`${w.id}: לא נגזר מתוצר קודם`);
 for(const [l,t,s] of w.body){
  if(l==='fact'&&!s)err.push(`${w.id}: עובדה בלי מקור: ${t.slice(0,30)}`);
  if(s&&!SRC[s])err.push(`${w.id}: מקור לא מוכר ${s}`);
  if(l==='imag'&&w.kind!=='yetzira')err.push(`${w.id}: דמיון מחוץ ליצירה`);
  if(/\p{Extended_Pictographic}/u.test(t||''))err.push(`${w.id}: אמוג'י`)}}
for(const [id,s] of Object.entries(SRC)){if(!s.u&&!s.s)err.push(`מקור ${id} בלי קישור`);if(s.q&&!s.u)err.push(`מקור ${id}: ציטוט בלי כתובת`)}
const roots=WORKS.filter(w=>!w.from).length;
if(err.length){console.error(err.join('\n'));process.exit(1)}
console.log(`תקין: ${WORKS.length} תוצרים, ${roots} שרשראות, ${Object.values(SRC).filter(s=>s.q).length} מתוך ${Object.keys(SRC).length} מקורות עם ציטוט מילולי`);
