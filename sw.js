// ACTEIS Chantier – fonctionnement hors ligne
const C='acteis-chantier-v10';
const F=['./','index.html','manifest.json','icon-192.png','icon-512.png','logo.png','msal-browser.min.js','speech-sdk.min.js','speech-processor.js','docx.min.js','exceljs.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return; // OneDrive / Microsoft : jamais en cache
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>{
    const net=fetch(e.request).then(n=>{if(n.ok){const cp=n.clone();caches.open(C).then(c=>c.put(e.request,cp))}return n}).catch(()=>r);
    return r||net;
  }));
});
