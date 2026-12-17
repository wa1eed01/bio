// Optional offline copy for this guide only. Never cache tutor requests or analytics.
const scope=self.registration.scope;
const cacheName='wa1eed-bio-study-v1';
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET'||req.mode!=='navigate')return;
 const url=new URL(req.url);url.hash='';url.search='';
 if(url.href!==scope&&url.href!==scope+'index.html')return;
 event.respondWith((async()=>{
   try{const res=await fetch(req);if(res.ok||res.status<500)return res}catch{}
   return await caches.match(scope,{cacheName})||new Response('Offline copy unavailable. Reconnect and save the guide again.',{status:503});
 })());
});
