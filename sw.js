// Cierre intensivo AE: sucesión de caché AD→AE, sin alterar claves de historial.
// Incremento AC. Secuencia techcalc-v115z-20261130 → AA → AB → AC; archivos y claves locales conservados.
// Historial de cachés verificado: techcalc-v115q-20261130, techcalc-v115r-20261130; activa S.
// Incremento S. Mismo espacio local de usuario: las claves techcalc.v101.* no se cambian.
// Actualización Q→R. Documentación científica independiente y evidencia de 66 casos.; se conserva el historial sin modificar las claves de datos.
// Histórico de cachés: techcalc-v115m-20261129, techcalc-v115n-20261129, techcalc-v115o-20261130.
// El registro de problemas deja pendientes los cotejos literales integrales.
// Historial de cachés J→K→L→M: techcalc-v115j-20261129, techcalc-v115k-20261129, techcalc-v115l-20261129, techcalc-v115m-20261129.
const PREVIOUS_VERSION='techcalc-v115bf-20261209'; // última caché de la rama anterior al despliegue
const VERSION='techcalc-v115bg-20261209';
const ASSETS=["./","./index.html","./css/styles.css?v=ba-20261207","./js/app.js?v=ba-20261207","./js/problem-solver.js?v=ba-20261207","./css/styles.css","./js/app.js","./js/problem-solver.js","./js/problem-examples.js","./js/pedagogy.js","./js/calculators.js?v=ba-20261207","./js/practice-pedagogy.js","./js/bank-data.js","./js/bank-ui.js","./js/bank-corpus.js","./js/bank-originals.js","./js/bank-expanded.js","./js/bank-book-verified.js","./js/bank-audit-new-models.js","./js/bank-audit-doc-models.js","./js/bank-second-audit.js","./js/bank-diesel-cases.js","./js/bank-closure-phasors.js","./js/bank-labels.js","./js/math-expression-check.js","./js/pedagogy-formulas-extended.js","./js/pedagogy-procedures.js","./js/archive-local.js","./js/catalog.js","./js/logic.js","./js/network.js","./js/digital2.js","./js/digital2-ui.js","./js/math.js","./js/storage.js","./js/exercises.js","./js/exam.js","./js/repository-exercises.js","./js/repository-exercises-d.js","./js/repository-exercises-e.js","./js/repository-exercises-f.js","./js/repository-exercises-f-common.js","./js/repository-exercises-f10.js","./js/repository-exercises-f11.js","./js/repository-exercises-f12.js","./js/repository-exercises-f13.js","./js/exercise-visuals.js","./js/exercise-visuals-z.js","./js/exercise-visuals-d.js","./js/exercise-visuals-e.js","./js/exercise-visuals-f.js","./js/view.js","./js/calculators.js","./js/advanced-common.js","./js/advanced-ui.js","./js/electric3.js","./js/motors4.js","./js/phases5.js","./js/heat6.js","./js/blocks8to13.js","./js/blocks8to13-ui.js","./js/print.js","./js/presentation.js","./js/theory-expanded.js","./js/theory-g-data.js","./js/theory-g-graphics.js","./js/theory-h-source-index.js","./js/bibliografia-j.js","./js/trazabilidad-l.js","./js/trazabilidad-m.js","./js/trazabilidad-n.js","./js/trazabilidad-o.js","./js/trazabilidad-p.js","./js/trazabilidad-q.js","./js/trazabilidad-r.js","./js/trazabilidad-s.js","./js/materials-t.js","./js/contraste-ac.js","./js/cotejo-ad.js","./js/cotejo-cc-consolidado.js","./js/cotejo-mecanica-neumatica.js","./js/cotejo-logica-digital.js","./js/exercise-search-u.js","./js/exercise-tools-v.js","./js/glosario.js","./js/magnitudes.js","./assets/icon-192.png","./assets/icon-512.png","./assets/icon-180.png","./assets/icon-32.png","./manifest.webmanifest","./manifest.webmanifest?v=iconos-20261209"];
// La aplicación puede convivir con otros proyectos bajo el mismo origen.
// La caché actual se consulta de manera aislada: no recuperar recursos de otras apps.
const APP_SCOPE=typeof self.registration?.scope==='string'?new URL(self.registration.scope).href:null;
const matchOurCache=request=>caches.open(VERSION).then(cache=>typeof cache.match==='function'?cache.match(request):caches.match(request));
self.addEventListener('install',event=>event.waitUntil(caches.open(VERSION).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
// El mismo dominio puede alojar pruebas u otras aplicaciones; no borrar sus cachés.
// Solo se purgan las versiones históricas conocidas de este proyecto.
const OUR_CACHE=/^techcalc-v115[a-z]{1,2}-2026(?:11|12)\d{2}$/;
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>OUR_CACHE.test(k)&&k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url);
 if(event.request.method!=='GET'||url.origin!==location.origin)return;
 // Fuera del ámbito de TECHCALC no se interceptan recursos compartidos.
 if(APP_SCOPE&&!url.href.startsWith(APP_SCOPE))return;
 if(event.request.mode==='navigate'){
  event.respondWith(fetch(event.request).then(r=>{
   if(r.ok){const write=caches.open(VERSION).then(c=>c.put(event.request,r.clone()));event.waitUntil?.(write);}
   return r;
  }).catch(()=>matchOurCache(event.request).then(r=>r||matchOurCache('./index.html'))));return;
 }
 event.respondWith(matchOurCache(event.request).then(cached=>cached||fetch(event.request).then(res=>{
  if(res.ok){const write=caches.open(VERSION).then(c=>c.put(event.request,res.clone()));event.waitUntil?.(write);}
  return res;
 }).catch(()=>new Response('Recurso no disponible sin conexión. Conéctate una vez para descargarlo.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}}))));
});
