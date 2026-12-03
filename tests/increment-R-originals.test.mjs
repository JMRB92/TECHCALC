import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {newExercise,checkAnswer,TYPES} from '../js/exercises.js';
import {BLOCKS,TOOLS} from '../js/catalog.js';
import {COTEJO_R,renderEvidenceR} from '../js/trazabilidad-r.js';
const cases=JSON.parse(readFileSync(new URL('../auditorias/datos/auditoria_R/ORACULOS_35_R.json',import.meta.url),'utf8'));
const close=(a,b)=>Math.abs(a-b)<=1e-8*Math.max(1,Math.abs(b));
for(const [id,src] of Object.entries(cases)){
 test(`R cotejo individual desde origen: ${id}`,()=>{
  const ex=newExercise(id,0); assert.ok(ex,id);
  assert.ok(close(Number(ex.answer),src.expected),`${id}: resultado ${ex.answer}; origen ${src.expected}`);
  assert.equal(checkAnswer(ex,String(ex.answer)).correct,true);
  assert.equal(ex.collection,'repositorio');
  assert.ok(ex.sourcePage.includes('Volumen '+src.volumen));
  assert.ok(ex.sourcePage.includes('hoja '+src.hoja_pdf));
  assert.ok(COTEJO_R[id],`faltan advertencias para ${id}`);
  const html=renderEvidenceR(id,s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;'));
  assert.match(html,/<details[^>]*>/); assert.match(html,/NO demuestra transcripción íntegra/);
  assert.match(html,/Observación/);
  assert.equal(src.certificacion_literal_integral,'NO');
  assert.equal(src.derechos_publicacion,'NO ACREDITADOS');
 });
}
test('R alcance limitado y preservación de la colección, sin añadir licencias inventadas',()=>{
 assert.equal(BLOCKS.length,13);assert.equal(TOOLS.length,60);assert.equal(TYPES.length,192);
 assert.equal(Object.keys(cases).length,35);assert.equal(Object.keys(COTEJO_R).length,35);
 assert.ok(!renderEvidenceR('libro-f-b13-rc-desfase',s=>s));
 assert.ok(Object.values(cases).every(c=>c.certificacion_literal_integral==='NO'));
 const csv=readFileSync(new URL('../auditorias/datos/auditoria_R/COTEJOS_INDEPENDIENTES_35_R.csv',import.meta.url),'utf8');
 assert.equal(csv.trim().split(/\r?\n/).length,36);
});
test('R neumática: potencia neumática ηpQ no incluye el trabajo contra muelle',()=>{
 const pbook=Number(newExercise('libro-e-b8-single-power',0).answer);
 const a=Math.PI*Math.pow(.03,2)/4;
 const pnet=.85*(8e5*a-50)*.05*8/60;
 assert.ok(close(pbook,.85*8e5*a*.05*8/60));
 assert.ok(pbook>pnet);assert.ok(close(pnet,2.921091173328256));
 assert.match(COTEJO_R['libro-e-b8-single-power'].note,/no resta el trabajo del muelle/);
});
test('R ensayo: el módulo de resiliencia usa una extrapolación más allá del límite convencional',()=>{
 const E=8250;const epsilon=.016;const sigma=E*epsilon;
 assert.ok(sigma>118.5);
 const ur=Number(newExercise('libro-e-b9-resilience',0).answer);
 assert.ok(close(ur,.5*E*1e6*epsilon**2));
 assert.match(COTEJO_R['libro-e-b9-resilience'].note,/superior al límite convencional/);
});
test('R relación geométrica planetaria incompatible, sin corregir falsamente el enunciado original',()=>{
 assert.equal(21+2*12,45);assert.notEqual(42,45);
 assert.ok(close(Number(newExercise('libro-e-b7-planet-carrier',0).answer),4000*42/63));
 assert.match(COTEJO_R['libro-e-b7-planet-geometry'].note,/no se cumple/);
});
test('R actualización PWA Q→R: precarga, archivos y persistencia',()=>{
 const sw=readFileSync(new URL('../sw.js',import.meta.url),'utf8');
 assert.match(sw,/const PREVIOUS_VERSION='techcalc-v115[a-z]{1,2}-2026[0-9]{4}'/);
 assert.match(sw,/const VERSION='techcalc-v115[a-z]{1,2}-2026[0-9]{4}'/);
 const assets=JSON.parse(sw.match(/const ASSETS=(\[[^;]+\]);/)[1]);
 for(const a of ['./js/trazabilidad-p.js','./js/trazabilidad-q.js','./js/trazabilidad-r.js'])assert.ok(assets.includes(a));
 for(const a of assets){if(a==='./')continue;assert.ok(existsSync(new URL('../'+a.slice(2),import.meta.url)),a)}
 const app=readFileSync(new URL('../js/app.js',import.meta.url),'utf8');
 assert.match(app,/renderEvidenceP\(ex\.kind,esc,\{reveal:/); // P oculta los valores numéricos hasta autorizar la respuesta.
 for(const n of ['renderEvidenceQ','renderEvidenceR'])assert.ok(app.includes(n+'(ex.kind,esc)'),n);
 const storage=readFileSync(new URL('../js/storage.js',import.meta.url),'utf8');
 assert.match(storage,/techcalc\.v101\./);
});
test('R manifiestos de alcance: 192 tipos, 216 hojas, 68 ejemplos, 492 SHA-256',()=>{
 const paths=[['ESTADO_192_R.csv',193],['MAPA_216_R.csv',217],['BIBLIOGRAFIA_68_R.csv',69],['INTEGRIDAD_492_R.csv',493],['COTEJOS_INDEPENDIENTES_35_R.csv',36]];
 for(const [name,n] of paths){const value=readFileSync(new URL('../auditorias/datos/auditoria_R/'+name,import.meta.url),'utf8').trim();assert.equal(value.split(/\r?\n/).length,n,name)}
 const summary=JSON.parse(readFileSync(new URL('../auditorias/datos/auditoria_R/RESUMEN_AUDITORIA_R.json',import.meta.url),'utf8'));
 assert.equal(summary.types_referenced,153);assert.equal(summary.scientific_independent_checks_R,35);
 assert.equal(summary.literal_exercises_fully_certified_R,0);
 assert.equal(summary.historical_publication_licenses_verified,0);
});
test('R autoría y derechos: ninguna afirmación de licencia implícita de archivos de terceros',()=>{
 const s=readFileSync(new URL('../auditorias/datos/auditoria_R/INTEGRIDAD_492_R.csv',import.meta.url),'utf8');
 assert.equal((s.match(/,SI,NO,NO,NO/g)||[]).length,492);
 assert.ok(!readFileSync(new URL('../AUDITORIAS_CONSOLIDADAS.md',import.meta.url),'utf8').includes('licencia acreditada para todos'));
});
