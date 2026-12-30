// אימות מילולי: כל ציטוט ב-SRC חייב להופיע במקור עצמו. דורש רשת, curl, ו-pdftotext למקור PDF: node tools/verify-sources.mjs
import {load} from './load.mjs';import {execFileSync} from 'node:child_process';import {writeFileSync,mkdtempSync} from 'node:fs';import {tmpdir} from 'node:os';import {join} from 'node:path';
const {SRC}=load(),norm=s=>s.replace(/&#x27;|&#39;|&rsquo;/g,'’').replace(/&[a-z]+;/g,' ').replace(/['’]/g,'’').replace(/\s+/g,' ');
const get=(u,bin)=>{const b=execFileSync('curl',['-fsSL','-m','40','-A','Mozilla/5.0',u],{maxBuffer:5e7});return bin?b:b.toString()};
let bad=0;
for(const [id,s] of Object.entries(SRC)){if(!s.q)continue;let t='';
 try{if(s.pm)t=await get(`https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pubmed&id=${s.pm}&rettype=abstract&retmode=text`);
  else if(s.pdf){const f=join(mkdtempSync(join(tmpdir(),'src-')),'s.pdf');writeFileSync(f,await get(s.u,1));t=execFileSync('pdftotext',[f,'-']).toString()}
  else t=(await get(s.u)).replace(/<[^>]+>/g,' ')}catch(e){console.error(`${id}: המקור לא נטען (${e.message})`);bad++;continue}
 t=norm(t);const miss=s.q.filter(q=>!t.includes(norm(q)));
 if(miss.length){bad++;console.error(`${id}: לא נמצא במקור:\n  `+miss.join('\n  '))}else console.log(`${id}: ${s.q.length} ציטוטים נמצאו`);
 await new Promise(r=>setTimeout(r,1200))}
process.exit(bad?1:0);
