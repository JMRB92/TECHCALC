import {test} from 'node:test';
import assert from 'node:assert/strict';
import {REPOSITORY_TYPES_E} from '../js/repository-exercises-e.js';
import {newExercise,checkAnswer} from '../js/exercises.js';
const n=name=>newExercise(`libro-e-b8-${name}`,4);
const near=(v,w)=>assert.ok(Math.abs(v-w)<=Math.max(1e-8,Math.abs(w)*1e-10),`${v} != ${w}`);
const A=Math.PI*(.03)**2/4, Ar=Math.PI*((.03)**2-(.01)**2)/4;
test('B8: 12 tipos documentados en problemas 1/2, pp.61-62',()=>{
 const types=REPOSITORY_TYPES_E.filter(x=>x.block===8);assert.equal(types.length,12);
 for(const a of types)assert.match(a.sourcePage,/Volumen II · p. (61|62)/);
});
test('B8: simple efecto con muelle, 8 bar MANOMÉTRICOS y rendimiento 85%',()=>{
 near(n('single-force-ideal').answer,8e5*A-50);
 near(n('single-force-real').answer,.85*(8e5*A-50));
 near(n('single-volume').answer,1000*A*.05);
 near(n('single-flow').answer,1000*A*.05*8);
 near(n('single-normal').answer,1000*A*.05*8*9);
 near(n('single-power').answer,.85*8e5*A*.05*8/60);
 assert.match(n('single-normal').steps.join(' '),/presión absoluta/);
 assert.match(n('single-power').steps.join(' '),/no descuenta aparte el trabajo del muelle/);
});
test('B8: doble efecto, área anular, dos carreras y referencia atmosférica',()=>{
 near(n('double-advance').answer,8e5*A);
 near(n('double-return').answer,8e5*Ar);
 near(n('double-force-real').answer,.85*8e5*Ar);
 near(n('double-volume').answer,1000*(A+Ar)*.05);
 near(n('double-flow').answer,1000*(A+Ar)*.05*8);
 near(n('double-normal').answer,1000*(A+Ar)*.05*8*9);
});
test('B8: variantes deterministas, respuestas no negativas, etiquetas coherentes',()=>{
 for(const type of REPOSITORY_TYPES_E.filter(x=>x.block===8))for(let seed=0;seed<56;seed++){
  const e=newExercise(type.id,seed);
  assert.deepEqual(e,newExercise(type.id,seed));
  assert.equal(e.sourceType,seed%4===0?'ORIGINAL_REFORMULADO':'ADAPTADO');
  assert.ok(e.answer>=0&&Number.isFinite(e.answer));
  assert.equal(checkAnswer(e,String(e.answer)).correct,true,type.id+' '+seed);
  assert.ok(e.diagram&&e.steps.length>=3);
 }
});
