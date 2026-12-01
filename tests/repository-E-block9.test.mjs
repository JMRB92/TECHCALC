import {test} from 'node:test';
import assert from 'node:assert/strict';
import {REPOSITORY_TYPES_E} from '../js/repository-exercises-e.js';
import {newExercise,checkAnswer} from '../js/exercises.js';
const n=name=>newExercise(`libro-e-b9-${name}`,4);
const near=(v,w)=>assert.ok(Math.abs(v-w)<=Math.max(1e-8,Math.abs(w)*1e-10),`${v} != ${w}`);
test('B9: 12 tipos trazables de p95 y p103',()=>{
 const types=REPOSITORY_TYPES_E.filter(x=>x.block===9);assert.equal(types.length,12);
 for(const a of types)assert.match(a.sourcePage,/Volumen II · p. (95|103)/);
});
test('B9: problema 2 p95 tensión 70 MPa, Hooke sólo en tramo proporcional',()=>{
 const A=Math.PI*45*45/4,s=111330/A,dL=300*s/207000;
 near(n('area').answer,A);near(n('stress').answer,s);
 near(n('strain').answer,s/207000);near(n('elongation').answer,dL);
 near(n('length').answer,300+dL);near(n('allowable').answer,89*A);
 assert.ok(s<89,'La fuente del apartado 1 permite Hooke');
});
test('B9: problema 6 p103 E, 0,2%, resistencia y ductilidad del libro',()=>{
 near(n('young').answer,8250);near(n('yield').answer,118.5*Math.PI*12.8**2/4);
 near(n('rupture').answer,157.5*Math.PI*12.8**2/4);
 near(n('ductility').answer,100*(54.1-50.8)/50.8);
 near(n('necking').answer,100*(1-(10.9/12.8)**2));
 near(n('resilience').answer,.5*8250e6*.016**2);
});
test('B9: semillas y autocorrección, sin NaN en pasos',()=>{
 for(const type of REPOSITORY_TYPES_E.filter(x=>x.block===9))for(let seed=0;seed<48;seed++){
  const e=newExercise(type.id,seed);
  assert.deepEqual(e,newExercise(type.id,seed));
  assert.equal(e.sourceType,seed%4===0&&!['b9-allowable','b9-yield'].some(k=>type.id.endsWith('-'+k))?'ORIGINAL_REFORMULADO':'ADAPTADO');
  assert.ok(Number.isFinite(e.answer)&&e.answer>=0);
  assert.equal(checkAnswer(e,String(e.answer)).correct,true,type.id+' '+seed);
  assert.ok(!e.steps.join(' ').match(/NaN|Infinity|undefined/));
 }
});
