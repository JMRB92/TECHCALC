import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {TYPES,newExercise,checkAnswer} from '../js/exercises.js';
import {BLOCKS,TOOLS} from '../js/catalog.js';
import {PROFUNDIZACION_G} from '../js/theory-g-data.js';
import {EVIDENCIA_L,renderEvidenceL} from '../js/trazabilidad-l.js';
import {BIBLIO_J,bibliografiaTemaJ} from '../js/bibliografia-j.js';
const base=JSON.parse(readFileSync(new URL('../auditorias/datos/auditoria_L/RESUMEN_AUDITORIA_L.json',import.meta.url)));
const rd=(s)=>readFileSync(new URL('../auditorias/datos/auditoria_L/'+s,import.meta.url),'utf8').replace(/^\ufeff/,'');
const lines=(s)=>rd(s).trim().split(/\r?\n/);
const checked={
 'libro-or':'0111','libro-and':'0001','libro-sumador-s':'1','libro-sumador-c':'1',
 'libro-e-b7-planet-carrier':4000*42/63,'libro-e-b7-planet-ratio':1.5,
 'libro-e-b7-planet-ring':4000*63/42,'libro-e-b7-planet-geometry':45,
 'libro-e-b9-young':82.5/.01,
 'libro-e-b9-rupture':157.5*Math.PI*(12.8**2)/4,
 'libro-e-b9-ductility':100*(54.1-50.8)/50.8,
 'libro-e-b9-necking':100*(1-(10.9/12.8)**2),
 'libro-e-b9-resilience':.5*8250e6*.016**2,
 'libro-f-b11-k-min':5-3*13,'libro-f-b11-k-max':5,
 'libro-f-b11-bloques-serie':2*3,'libro-f-b11-bloques-paralelo':2*3+4,
 'libro-f-b11-bloques-lazo':10/(1+.25*10),
 'libro-f-b11-bloques-error':1/(1+.25*10),
 'libro-f-b11-bloques-retro':10*.25,
 'libro-f-b12-bomba-foco-caliente':1000+300-80,
 'libro-f-b12-bomba-cop-frigorifico':1000/300,
 'libro-f-b12-bomba-cop-bomba':1220/300,
 'libro-f-b12-bomba-trabajo':300,
 'libro-f-b12-bomba-perdida':80
};
// Estos son valores y principios LEÍDOS VISUALMENTE del original; el modelo numérico de
// bombas y de bloques de control es una ADAPTACIÓN explícita, no resultado del libro.
for(const [id,value] of Object.entries(checked)){
 test(`L contraste científico puntual de fuente y modelo: ${id}`,()=>{
  const ex=newExercise(id,0);
  const same=typeof value==='number'?Math.abs(Number(ex.answer)-value)<Math.max(.00005,Math.abs(value)*3e-7):String(ex.answer)===value;
  assert.ok(same,`${id}: resultado ${ex.answer} frente a ${value}`);
  assert.ok(checkAnswer(ex,String(value)).correct);
  assert.ok(EVIDENCIA_L[id]);
 });
}
for(const t of TYPES){
 test(`L metadato de evidencia trazable ${t.id}`,()=>{
  if(t.sourcePage){
   assert.ok(EVIDENCIA_L[t.id],`Sin ficha: ${t.id}`);
   const e=EVIDENCIA_L[t.id];
   assert.ok(e.pagina.startsWith('Volumen I')||e.pagina.startsWith('Volumen II'));
   assert.ok(e.familia.startsWith('L-F'));
   assert.match(renderEvidenceL(t.id,s=>s),/no acredita igualdad literal/);
   assert.match(renderEvidenceL(t.id,s=>s),/<details[^>]+><summary>/);
  }else{
   assert.equal(EVIDENCIA_L[t.id],undefined);
   assert.equal(renderEvidenceL(t.id,s=>s),'');
  }
 });
}
for(let b=1;b<=13;b++){
 test(`L bibliografía por bloque ${b} sin sobrepromesa`,()=>{
  const e=BIBLIO_J[b];assert.ok(e?.fuente);
  if(/Castaño|Morán/.test(e.fuente))assert.match(e.fuente,/CIM Ediciones/);
  for(let i=0;i<PROFUNDIZACION_G[b].length;i++){
   const html=bibliografiaTemaJ(b,i);
   assert.match(html,/NO atribuye literalmente/);
   assert.match(html,/Bibliografía de apoyo|Referencia de contraste/);
  }
 });
}
for(const [name,n] of [['FAMILIAS_52_L.csv',52],['TIPOS_192_L.csv',192],['BIBLIOGRAFIA_68_L.csv',68],['PAGINAS_216_L.csv',216]]){
 test(`L CSV ${name}: cabecera + ${n} registros`,()=>{
  assert.equal(lines(name).length,n+1);
 });
}
test('L integridad estructural y manifiestos: 13/60/192/68/52/216',()=>{
 assert.equal(BLOCKS.length,13);assert.equal(TOOLS.length,60);assert.equal(TYPES.length,192);
 assert.equal(Object.values(PROFUNDIZACION_G).reduce((a,x)=>a+x.length,0),68);
 assert.equal(base.familias,52);assert.equal(base.paginas_inventariadas,216);
 assert.equal(Object.keys(EVIDENCIA_L).length,153);
 assert.equal(base.familias_con_evidencia_visual_L,10);
 assert.equal(base.tipos_en_familias_examinadas_L,31);
 assert.equal(base.semantica_integral_216_completa,false);assert.equal(base.bibliografias_con_cita_literal,0);
});
test('L estado literal de adaptaciones de 5 coeficientes sin fuente numérica',()=>{
 const types=TYPES.filter(x=>x.id.startsWith('libro-f-b11-bloques-'));
 assert.equal(types.length,5);
 for(const t of types){const ex=newExercise(t.id,0);assert.equal(ex.sourceType,'ADAPTADO');assert.match(ex.prompt,/ADAPTACIÓN NUMÉRICA/);}
});
test('L fuente contradice geometría planetaria: no se confunde Willis con coaxial',()=>{
 const ex=newExercise('libro-e-b7-planet-geometry',0);
 assert.equal(ex.answer,45);
 assert.equal(ex.sourceType,'ADAPTADO');
 assert.ok(ex.steps.some(x=>x.includes('42')&&x.includes('45')));
});
test('L fuente de bomba es simbólica, no le atribuye las magnitudes numéricas',()=>{
 for(const x of TYPES.filter(x=>x.id.startsWith('libro-f-b12-bomba-'))){
  const ex=newExercise(x.id,0);assert.equal(ex.sourceType,'ADAPTADO');assert.match(ex.prompt,/ADAPTACIÓN NUMÉRICA/);
 }
});
test('L PWA: script nuevo en precarga y namespace local inalterado',()=>{
 const sw=readFileSync(new URL('../sw.js',import.meta.url),'utf8');
 assert.match(sw,/techcalc-v115k-20261129/);
 assert.match(sw,/techcalc-v115l-20261129/);assert.match(sw,/const VERSION='techcalc-v115[a-z]{1,2}-2026[0-9]+'/);
 assert.match(sw,/\.\/js\/trazabilidad-l\.js/);
 assert.match(readFileSync(new URL('../js/storage.js',import.meta.url),'utf8'),/techcalc\.v101\./);
 assert.ok(existsSync(new URL('../js/trazabilidad-l.js',import.meta.url)));
});
test('L coherencia de los 216 renders: sin páginas omitidas',()=>{
 const rows=lines('PAGINAS_216_L.csv');const v1=rows.filter(x=>x.startsWith('I,')).length,v2=rows.filter(x=>x.startsWith('II,')).length;
 assert.equal(v1,92);assert.equal(v2,124);
});
