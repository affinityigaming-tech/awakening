/* serves the version named in the saved files.json; the first page fills it and switches it in one write */
const C='awakening',B=new URL('./',self.location),CUR=new URL('files.json',B).href;
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil((async()=>{const c=await caches.open(C),r=await fetch(B.href,{cache:'no-store'});if(r.ok)await c.put(B.href,r);})());});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
const cur=async c=>{const r=await c.match(CUR);return r?r.json():null;};
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==B.origin||!u.pathname.startsWith(B.pathname)||u.search)return;const f=u.pathname.slice(B.pathname.length);
 if(f===''||f==='index.html'){e.respondWith((async()=>{const c=await caches.open(C),a=new AbortController(),t=setTimeout(()=>a.abort(),3500);try{const r=await fetch(B.href,{cache:'no-store',signal:a.signal});if(!r.ok)throw 0;e.waitUntil(c.put(B.href,r.clone()));return r;}catch(x){return await c.match(B.href)||fetch(e.request);}finally{clearTimeout(t);}})());return;}
 e.respondWith((async()=>{const c=await caches.open(C),j=await cur(c),h=j&&j.f[f]&&j.f[f][0];return h&&await c.match(new URL(f+'?h='+h,B).href)||fetch(e.request);})());});
