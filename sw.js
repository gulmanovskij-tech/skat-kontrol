const V='skat-v20',F=['./','index.html','pdf.min.js','pdf.worker.min.js','manifest.webmanifest','icon-192.png','icon-512.png','fonts/inter-cyrillic-400-normal.woff2','fonts/inter-cyrillic-600-normal.woff2','fonts/inter-cyrillic-700-normal.woff2','fonts/inter-latin-400-normal.woff2','fonts/inter-latin-600-normal.woff2','fonts/inter-latin-700-normal.woff2','fonts/inter-latin-ext-400-normal.woff2','fonts/inter-latin-ext-600-normal.woff2','fonts/inter-latin-ext-700-normal.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x!=='skat-share').map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method==='POST'&&u.pathname.endsWith('/share')){
  e.respondWith((async()=>{try{const fd=await e.request.formData(),c=await caches.open('skat-share');let i=0;
   for(const f of fd.getAll('f')){if(f&&f.size)await c.put('shared/'+Date.now()+'-'+(i++),new Response(f,{headers:{'x-name':encodeURIComponent(f.name||'lonseddel.pdf'),'content-type':f.type||'application/pdf'}}))}}catch(err){}
   return Response.redirect(new URL('./?share=1',self.registration.scope).href,303)})());return}
 if(e.request.method!=='GET')return;
 e.respondWith(fetch(e.request).then(r=>{const c=r.clone();if(u.origin===location.origin)caches.open(V).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
