const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}}};
function toast(t){$('.toast')?.remove();const d=document.createElement('div');d.className='toast';d.setAttribute('role','status');d.textContent=t;document.body.append(d);setTimeout(()=>d.remove(),2600)}
function download(name,text,type='text/plain;charset=utf-8'){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
const LEVEL={fact:'עובדה מבוססת',interp:'פרשנות',hyp:'השערה',imag:'דמיון',wrong:'טענה שגויה'};
const tag=l=>`<span class="tag ${l}">${LEVEL[l]}</span>`;
const scholar=q=>`<a href="https://scholar.google.com/scholar?q=${encodeURIComponent(q)}" target="_blank" rel="noopener">חיפוש המקור</a>`;
const rich=s=>esc(s).replace(/==(.+?)==/g,'<mark>$1</mark>').replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
const sent=s=>`<div class="s">${rich(s).split(/(?<=\.)\s+/).map(x=>`<span>${x}</span>`).join('')}</div>`;
function works(list,cur){const w=list.find(x=>x.id===cur)||list[0];
 return `<div class="row noprint" style="margin-bottom:20px">${list.map(x=>`<a class="btn" href="#/works/${x.id}" ${x===w?'style="background:var(--sel);color:#fff"':''}>${x.type}</a>`).join('')}<button onclick="print()">הדפסה או PDF</button></div>
 <article><span class="mute">${w.type}: ${w.verb}</span><h1>${rich(w.title)}</h1>${w.body.map(([l,t])=>l==='q'?`<p class="q">${rich(t)}</p>`:`<div>${l?tag(l):''}${sent(t)}</div>`).join('')}<p class="mute small">${rich(w.end)}</p></article>`}
function boot(routes,titles){const run=()=>{const [r='',...a]=location.hash.replace(/^#\/?/,'').split('/').map(decodeURIComponent);const f=routes[r]||routes[''];const m=$('main');m.innerHTML='';f(m,...a);
 $$('nav a').forEach(x=>x.getAttribute('href')==='#/'+r?x.setAttribute('aria-current','page'):x.removeAttribute('aria-current'));document.title=(titles[r]?titles[r]+' · ':'')+APP;scrollTo(0,0)};addEventListener('hashchange',run);run()}
