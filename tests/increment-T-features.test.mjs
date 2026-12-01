import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {steelDischarge,resilienceModels,renderMaterialsT,renderMaterialsTheoryT} from '../js/materials-t.js';
import {buildExercisePrintSheet} from '../js/print.js';
import {TYPES,newExercise} from '../js/exercises.js';
import {TOOLS,BLOCKS} from '../js/catalog.js';
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const near=(a,b,tol=1e-10)=>Math.abs(a-b)<tol*Math.max(1,Math.abs(b));
const file=f=>readFileSync(new URL('../'+f,import.meta.url),'utf8');

// Modelos físicos: comparar siempre con las ecuaciones independientes, no con
// los valores copiados de trazabilidades heredadas.
test('T acero: dominio físico y regresión independiente contra S',()=>{
 const m=steelDischarge();const area=Math.PI*45**2/4,stress=263000/area;
 assert.ok(near(m.areaMm2,area));assert.ok(near(m.stressMPa,stress));
 assert.ok(near(m.residualLinearMm,300*(.001-stress/207000)));
 assert.ok(near(m.residualBookMm,300*(.001-130/207000)));
 assert.ok(m.residualBookMm>m.residualLinearMm);
 assert.match(m.physicalNote,/hipótesis/);
});
test('T acero: variantes de dimensiones y conservación de magnitudes',()=>{
 const m=steelDischarge({diameterMm:30,lengthMm:200,youngMPa:200000,appliedForceN:80000,graphTotalStrain:.002,bookElasticStressMPa:120});
 assert.ok(near(m.totalExtensionMm,.4));
 assert.ok(near(m.differenceMm,200*(80000/(Math.PI*30**2/4)-120)/200000));
});
for(const bad of [{diameterMm:0},{youngMPa:-1},{appliedForceN:NaN},{graphTotalStrain:Infinity}]){
 test(`T acero: rechazar dato no físico ${JSON.stringify(bad)}`,()=>assert.throws(()=>steelDischarge(bad)));
}
test('T resiliencia: triángulo del libro y límite convencional no son equivalentes',()=>{
 const m=resilienceModels();
 assert.ok(near(m.predictedStressMPa,132));assert.ok(near(m.bookTriangleJm3,1_056_000));
 assert.ok(near(m.capStrain,118.5/8250));assert.ok(m.exceedsConventionalYield);
 assert.ok(m.provisionalCappedJm3<m.bookTriangleJm3);
 assert.match(m.physicalNote,/no resiliencia experimental/);
});
test('T resiliencia: supuesto puramente elástico con fin antes del límite',()=>{
 const m=resilienceModels({youngMPa:10000,strainLimit:.005,conventionalYieldMPa:200});
 assert.equal(m.exceedsConventionalYield,false);
 assert.ok(near(m.bookTriangleJm3,m.provisionalCappedJm3));
});
for(const bad of [{youngMPa:0},{conventionalYieldMPa:-20},{strainLimit:NaN}]){
 test(`T resiliencia: datos físicamente inválidos ${JSON.stringify(bad)}`,()=>assert.throws(()=>resilienceModels(bad)));
}
const kinds=[...Array.from({length:6},(_,i)=>['b9-area','b9-stress','b9-strain','b9-elongation','b9-length','b9-allowable'][i]),
 ...['b9-young','b9-yield','b9-rupture','b9-ductility','b9-necking','b9-resilience']];
for(const kind of kinds){
 test(`T fichas de modelos materiales: ${kind} oculta y revela en modo correcto`,()=>{
  const id='libro-e-'+kind;
  assert.ok(TYPES.some(t=>t.id===id));
  const hidden=renderMaterialsT(id,esc,false),shown=renderMaterialsT(id,esc,true);
  assert.match(hidden,/Datos de la solución ocultos/);
  assert.doesNotMatch(hidden,/class="model-t-grid"/);
  assert.match(shown,/class="model-t-grid"/);
  assert.match(shown,/hojas PDF/);
  assert.ok(shown.length>hidden.length);
 });
}
test('T ficha no aparece fuera de materiales ni en tipos generados',()=>{
 assert.equal(renderMaterialsT('libro-f-b13-rc-desfase',esc,true),'');
 assert.equal(renderMaterialsT('b9-area',esc,false).includes('<details'),true);
 assert.equal(renderMaterialsT(null,esc,true),'');
});
test('T teoría completa, cita de páginas sin atribuir derechos',()=>{
 const h=renderMaterialsTheoryT();
 assert.match(h,/pp\. 95–96/);assert.match(h,/pp\. 102–103/);
 assert.match(h,/0,0603/);assert.match(h,/licencia de reutilización|derechos de reutilización/);
});
test('T impresión sin soluciones ni revelado prematuro',()=>{
 const ex=newExercise('libro-e-b9-area',0);
 const h=buildExercisePrintSheet(ex,{reveal:false,date:new Date('2026-11-30T12:00:00Z')});
 assert.match(h,/Ficha de práctica/);assert.match(h,/Procedimiento y cálculos/);
 assert.doesNotMatch(h,/Resultado:<\/strong>/);assert.doesNotMatch(h,/Resolución guiada/);
 assert.match(h,/Fuente|Referencia bibliográfica/);
});
test('T impresión de ejercicio revelado, pasos, resultado y unidades',()=>{
 const ex=newExercise('libro-e-b9-area',0), h=buildExercisePrintSheet(ex,{reveal:true});
 assert.match(h,/Resolución guiada/);assert.match(h,/Resultado:<\/strong>/);
 assert.match(h,/1590/);assert.match(h,/mm²/);
});
test('T impresión escapada sin ejecución de HTML de los datos',()=>{
 const h=buildExercisePrintSheet({prompt:'<img src=x onerror=alert(1)>',answer:'<script>1</script>',unit:'<x>',steps:['<b>inyectar</b>'],block:9,collection:'repositorio',sourcePage:'<svg>'},{reveal:true});
 assert.doesNotMatch(h,/<script>/);assert.doesNotMatch(h,/<svg>/);assert.doesNotMatch(h,/<img/);
 assert.match(h,/&lt;img/);assert.match(h,/&lt;script/);
});
test('T impresión no válida y no altera ejercicios originales',()=>{
 assert.throws(()=>buildExercisePrintSheet({prompt:'x',steps:null}));
 assert.equal(TOOLS.length,60);assert.equal(TYPES.length,192);assert.equal(BLOCKS.length,13);
});
test('T app: respuestas no se filtran, foco y trabajo local conservados',()=>{
 const app=file('js/app.js'),print=file('js/print.js'),storage=file('js/storage.js');
 assert.match(app,/renderMaterialsT\(ex\.kind,esc/);
 assert.match(app,/exercise-feedback/);assert.match(app,/\.focus\(\{preventScroll:true\}\)/);
 assert.match(app,/data-action="print-exercise"/);assert.match(app,/buildExercisePrintSheet\(ex,\{reveal\}\)/);
 assert.match(print,/const steps=reveal\?/);
 assert.match(storage,/const PREFIX = 'techcalc\.v101\.'/);
});
test('T PWA: versión nueva, precarga completa, claves persistentes anteriores',()=>{
 const sw=file('sw.js');
 assert.match(sw,/const PREVIOUS_VERSION='techcalc-v115[a-z]{1,2}-2026[0-9]{4}'/);
 assert.match(sw,/const VERSION='techcalc-v115[a-z]{1,2}-2026[0-9]{4}'/);
 const assets=JSON.parse(sw.match(/const ASSETS=(\[[^;]+\]);/)[1]);
 assert.ok(assets.includes('./js/materials-t.js'));
 assert.equal(assets.length,new Set(assets).size);
 for(const a of assets){if(a==='./')continue;assert.ok(existsSync(new URL('../'+a.slice(2),import.meta.url)),a)}
});
