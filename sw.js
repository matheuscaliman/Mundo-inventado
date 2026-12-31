/* abre sem internet; com internet, pega sempre a versão mais nova do jogo */
const C='mundo-inventado-1',F=['./','three.min.js','manifest.webmanifest','icone-180.png','icone-192.png','icone-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('mundo-inventado-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 const pag=e.request.mode==='navigate',ch=pag?'./':e.request;
 if(pag)e.respondWith((async()=>{const c=await caches.open(C),v=await c.match(ch),r=fetch(e.request).then(x=>{if(x.ok)c.put(ch,x.clone());return x});if(!v)return r;r.catch(()=>{});return Promise.race([r.catch(()=>v),new Promise(q=>setTimeout(()=>q(v),6000))])})());
 else e.respondWith(caches.match(ch).then(v=>v||fetch(e.request)))});
