import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {TYPES,newExercise,checkAnswer} from '../js/exercises.js';
import {BLOCKS,TOOLS} from '../js/catalog.js';
import {PROFUNDIZACION_G} from '../js/theory-g-data.js';
import {BIBLIO_J,bibliografiaTemaJ} from '../js/bibliografia-j.js';
import {theoryView,theoryDeepG} from '../js/view.js';
const read=name=>JSON.parse(readFileSync(new URL('../auditorias/datos/auditoria_J/'+name,import.meta.url)));
const audit=read('RESUMEN_AUDITORIA_J.json');
const oracle=read('CASOS_INDEPENDIENTES_13_J.json');
const csv=name=>readFileSync(new URL('../auditorias/datos/auditoria_J/'+name,import.meta.url),'utf8').replace(/^\uFEFF/,'').trim().split(/\r?\n/);
const result=(id,seed=0)=>newExercise(id,seed);

test('J preservación acumulativa 13 bloques, 60 calculadoras, 192 tipos y 68 apartados',()=>{
 assert.equal(BLOCKS.length,13);assert.equal(TOOLS.length,60);assert.equal(TYPES.length,192);
 assert.equal(new Set(TYPES.map(x=>x.id)).size,192);
 assert.equal(Object.values(PROFUNDIZACION_G).reduce((a,v)=>a+v.length,0),68);
});
test('J registros y fuentes recuperadas, estados distinguen cotejo manual y mera estructura',()=>{
 assert.equal(audit.hojas_pdf,216);assert.equal(audit.hojas_referenciadas_distintas,37);
 assert.equal(audit.tipos_referenciados,153);assert.equal(audit.problemas_agrupados,52);
 assert.equal(audit.tipos_con_muestra_manual,13);
 assert.equal(audit.tipos_pendientes_cotejo_num_exacto,140);
 assert.equal(audit.zip_anidados,16);assert.equal(audit.ficheros_anidados_leidos,146);
 assert.equal(audit.ficheros_anidados_errores,0);assert.equal(audit.rutas_inseguras,0);
 assert.equal(audit.citas_literalmente_verificadas_68,0);
 assert.equal(csv('GRUPOS_52_PROBLEMAS_J.csv').length-1,52);
 assert.equal(csv('TRAZABILIDAD_192_TIPOS_J.csv').length-1,192);
 assert.equal(csv('BIBLIOGRAFIA_68_EJEMPLOS_J.csv').length-1,68);
 assert.equal(csv('MAPA_216_HOJAS_J.csv').length-1,216);
 assert.equal(csv('COTEJO_MANUAL_13_BLOQUES_J.csv').length-1,13);
 assert.equal(csv('AUDITORIA_ZIP_ANIDADOS_J.csv').length-1,146);
});
// These 13 independent numeric/text reference oracles come from original printed pages visually read for J,
// not calculated from the exercises' own solutions.
for(const c of oracle){
 test(`J evidencia original vol ${c.vol} hoja ${c.hoja}: bloque ${c.bloque}, problema ${c.problema}`,()=>{
  const t=TYPES.find(x=>x.id===c.id);assert.ok(t);
  assert.equal(t.block,c.bloque);
  assert.ok(t.sourcePage.includes(`hoja ${c.hoja}`));
  assert.ok(t.sourcePage.includes(`p. ${c.pagina}`));
  assert.ok(t.sourcePage.includes(`problema ${c.problema}`));
  const v=result(c.id,0);
  assert.equal(v.kind,c.id);
  if(v.answerType==='text'||!Number.isFinite(Number(c.respuesta))){assert.equal(String(v.answer).toUpperCase(),String(c.respuesta).toUpperCase())}
  else assert.ok(Math.abs(Number(v.answer)-Number(c.respuesta))<Math.max(1e-2,Math.abs(Number(c.respuesta))*1e-5),`${c.id}: ${v.answer} vs ${c.respuesta}`);
  const checked=checkAnswer(v,String(v.answer));assert.ok(checked.valid&&checked.correct);
 });
}
for(let block=1;block<=13;block++){
 test(`J bibliografía accesible y fuente vinculada en cada uno de los apartados del bloque ${block}`,()=>{
  const x=BIBLIO_J[block];assert.ok(x?.fuente);
  const entries=PROFUNDIZACION_G[block];assert.ok(entries.length>0);
  const t=theoryView(block);
  assert.equal((t.match(/class="theory-biblio-j"/g)||[]).length,entries.length);
  assert.match(t,/NO atribuye literalmente/);
  for(let i=0;i<entries.length;i++){
   assert.match(theoryDeepG(block,i),/Referencia de contraste:/);
   assert.match(bibliografiaTemaJ(block,i),new RegExp(`apartado ${i+1}`));
  }
  if(x.url){assert.match(t,/rel="noopener noreferrer"/);assert.match(x.url,/^https:\/\//);}
  assert.doesNotMatch(t,/<script[^>]+src="https?:/);
 });
}
test('J SW precarga nuevo módulo, usa caché versionada y no cambia clave histórica de almacenamiento',()=>{
 const s=readFileSync(new URL('../sw.js',import.meta.url),'utf8');
 assert.match(s,/techcalc-v115j-20261129/);assert.match(s,/\.\/js\/bibliografia-j\.js/);
 assert.ok(existsSync(new URL('../js/bibliografia-j.js',import.meta.url)));
 const storage=readFileSync(new URL('../js/storage.js',import.meta.url),'utf8');
 assert.match(storage,/techcalc\.v101\./);
});
test('J recursos bibliográficos no se presentan como validación literal',()=>{
 const notice=theoryView(3);
 assert.match(notice,/NO atribuye literalmente/);
 assert.match(notice,/revisión científica exhaustiva sigue abierta/);
});
