import test from 'node:test';
import assert from 'node:assert/strict';
import {newExercise,TYPES,checkAnswer} from '../js/exercises.js';
import {FAMILIAS_MECANICA,TIPOS_COTEJO_MECANICA,oracleMecanica,familiaMecanica,renderCotejoMecanica,printCotejoMecanica} from '../js/cotejo-mecanica-neumatica.js';
import {buildExercisePrintSheet} from '../js/print.js';
import {esc} from '../js/view.js';
import {readFileSync,existsSync} from 'node:fs';
function close(a,b,subject){assert.equal(typeof a,'number');assert.ok(Number.isFinite(a));assert.ok(Math.abs(a-b)<=1e-8*Math.max(1,Math.abs(b)),`${subject}: ${a} !== ${b}`);}
test('Los 35 tipos y 6 familias B7-B9 tienen referencia única, dato original y oráculo numérico',()=>{
 assert.equal(TIPOS_COTEJO_MECANICA.length,35);assert.equal(FAMILIAS_MECANICA.length,6);
 assert.equal(new Set(TIPOS_COTEJO_MECANICA).size,35);
 for(const kind of TIPOS_COTEJO_MECANICA){
  const ex=newExercise(kind,0),v=oracleMecanica(kind),f=familiaMecanica(kind);
  assert.ok(TYPES.some(t=>t.id===kind));assert.ok(f.leaf&&f.page&&f.problem);
  close(ex.answer,v,kind);assert.ok(checkAnswer(ex,String(v)).correct,kind);
  assert.ok(['ORIGINAL_REFORMULADO','ADAPTADO'].includes(ex.sourceType));
 }
});
test('Reproducción determinista de todos los datos originales de 35 subtipos',()=>{
 for(const kind of TIPOS_COTEJO_MECANICA){for(const seed of [0,4,8,16,24]){
  const ex=newExercise(kind,seed);close(ex.answer,oracleMecanica(kind),`${kind} (${seed})`);
 }}
});
test('Cotejo se oculta antes de revelar; versiones adaptadas no usan cifras originales',()=>{
 for(const kind of TIPOS_COTEJO_MECANICA){
  const ex=newExercise(kind,0),hidden=renderCotejoMecanica(ex,esc,false);
  assert.match(hidden,/permanecen ocultos/);assert.doesNotMatch(hidden,/<tbody>/);
  assert.doesNotMatch(buildExercisePrintSheet(ex,{reveal:false}),/Cotejo físico del problema/);
  const displayed=renderCotejoMecanica(ex,esc,true),printed=printCotejoMecanica(ex,esc);
  if(ex.sourceType==='ORIGINAL_REFORMULADO'){
   assert.match(displayed,/<tbody>/);assert.match(printed,/<tbody>/);
  }else{assert.match(displayed,/Datos adaptados/);assert.doesNotMatch(printed,/<tbody>/);}
  for(const seed of [1,2,3]){
   const altered=newExercise(kind,seed),html=renderCotejoMecanica(altered,esc,true);
   assert.match(html,/Datos adaptados/);assert.doesNotMatch(html,/<tbody>/);
   assert.match(printCotejoMecanica(altered,esc),/resultados de la fuente no corresponden/);
  }
 }
});
test('Conservación mecánica: P2=ηP1 y al invertir el par se reduce el diámetro conducido',()=>{
 const p=oracleMecanica('libro-e-b7-power-in'),used=oracleMecanica('libro-e-b7-power-out');close(used,.9*p,'potencia');
 close(oracleMecanica('libro-e-b7-torque')*(2*Math.PI*1000/60),used,'par y velocidad');
 assert.equal(oracleMecanica('libro-e-b7-output-1500'),15);
 assert.equal(oracleMecanica('libro-e-b7-output-675'),15);
 assert.equal(42===21+2*12,false);assert.equal(oracleMecanica('libro-e-b7-planet-geometry'),45);
});
test('Presión absoluta y balance neumático: ambas carreras y pérdida por muelle claramente separados',()=>{
 const volume=oracleMecanica('libro-e-b8-single-volume'),flow=oracleMecanica('libro-e-b8-single-flow');
 close(flow,volume*8,'caudal simple');close(oracleMecanica('libro-e-b8-single-normal'),flow*9,'normal simple');
 const full=oracleMecanica('libro-e-b8-double-volume');close(oracleMecanica('libro-e-b8-double-flow'),full*8,'caudal doble');
 close(oracleMecanica('libro-e-b8-double-normal'),full*8*9,'normal doble');
 const advance=oracleMecanica('libro-e-b8-single-force-ideal');
 close(oracleMecanica('libro-e-b8-single-force-real'),advance*.85,'fuerza útil');
 const outputBook=oracleMecanica('libro-e-b8-single-power');
 const outputAfterSpring=.85*advance*.05*8/60;
 assert.ok(outputBook>outputAfterSpring,'la definición del libro no descuenta de nuevo el muelle');
});
test('Hooke sólo bajo límite proporcional; resiliencia de libro no certifica el ensayo físico',()=>{
 const stress=oracleMecanica('libro-e-b9-stress');assert.ok(stress<89);
 const epsilon=oracleMecanica('libro-e-b9-strain');close(epsilon,stress/207000,'epsilon');
 close(oracleMecanica('libro-e-b9-elongation'),300*epsilon,'delta L');
 assert.ok(8250*.016>118.5,'triángulo ideal excede fluencia convencional');
 close(oracleMecanica('libro-e-b9-resilience'),1.056e6,'resiliencia del texto');
});
test('Bloques y herramientas preservados y nueva fuente incluida en precaché',()=>{
 assert.equal(TYPES.length,192);
 const s=readFileSync(new URL('../sw.js',import.meta.url),'utf8');const assets=JSON.parse(s.match(/const ASSETS=(\[[^;]+\]);/)[1]);
 assert.ok(assets.includes('./js/cotejo-mecanica-neumatica.js'));assert.ok(existsSync(new URL('../js/cotejo-mecanica-neumatica.js',import.meta.url)));
 assert.equal(new Set(assets).size,assets.length);
 for(const a of assets)if(a!=='./')assert.ok(existsSync(new URL('../'+a.slice(2),import.meta.url)),a);
 assert.match(s,/const PREVIOUS_VERSION='techcalc-v115ai-20261201'/);
 assert.match(s,/const VERSION='techcalc-v115al-20261201'/);
});
