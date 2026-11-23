const VERSION='techcalc-v114-20261123';
const ASSETS=["./", "./index.html", "./css/styles.css", "./js/app.js", "./js/catalog.js", "./js/logic.js", "./js/network.js", "./js/digital2.js", "./js/digital2-ui.js", "./js/math.js", "./js/storage.js", "./js/exercises.js", "./js/view.js", "./js/calculators.js", "./js/advanced-common.js", "./js/advanced-ui.js", "./js/electric3.js", "./js/motors4.js", "./js/phases5.js", "./js/heat6.js", "./js/blocks8to13.js", "./js/blocks8to13-ui.js", "./js/print.js", "./js/presentation.js", "./js/theory-expanded.js", "./js/glosario.js", "./js/magnitudes.js", "./assets/icon.svg", "./assets/icon-192.png", "./assets/icon-512.png", "./manifest.webmanifest"];
self.addEventListener('install',event=>event.waitUntil(caches.open(VERSION).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('techcalc-')&&k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET'||new URL(event.request.url).origin!==location.origin)return;
 if(event.request.mode==='navigate'){
  event.respondWith(fetch(event.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(VERSION).then(c=>c.put(event.request,copy));}return r;}).catch(()=>caches.match(event.request).then(r=>r||caches.match('./index.html'))));return;
 }
 event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request).then(res=>{if(res.ok){const copy=res.clone();caches.open(VERSION).then(c=>c.put(event.request,copy));}return res;})));
});
