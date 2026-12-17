// Skica MEP – delovanje brez interneta
const V='skica-mep-v16';
const CORE=['./','index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','lib/pdf.min.js','lib/pdf.worker.min.js'];
const EXT=['https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js','https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js'];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(V);await c.addAll(CORE);for(const u of EXT){try{await c.add(new Request(u,{mode:'cors'}))}catch(err){}}self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==V)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 // aplikacija: najprej splet (posodobitve), brez signala iz predpomnilnika
 if(u.origin===location.origin&&(r.mode==='navigate'||u.pathname.endsWith('.html'))){e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put(r.mode==='navigate'?'index.html':r,cp));return res}).catch(()=>caches.match('index.html')));return}
 // ostalo (pdf.js, pisave, ikone): najprej predpomnilnik
 e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res})));
});
