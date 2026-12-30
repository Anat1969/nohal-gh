// מפיק את הקובץ nohal-12-totzarim.pdf מהדף "מסמך אחד", בלי הנוהל האישי. מריצים אחרי כל שינוי בתוצרים: node tools/make-pdf.cjs
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..'),types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml'};
const srv=http.createServer((q,r)=>{const f=path.join(root,q.url==='/'?'index.html':decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'});r.end(d)})});
srv.listen(0,async()=>{const b=await chromium.launch(),p=await b.newPage();await p.goto(`http://localhost:${srv.address().port}/#/all`);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);
 const n=await p.locator('.bundle article.work').count();await p.emulateMedia({media:'print'});await p.pdf({path:path.join(root,'nohal-12-totzarim.pdf'),format:'A4',printBackground:true});
 console.log(`נוצר PDF עם ${n} תוצרים`);await b.close();srv.close()});
