import {test} from 'node:test';
import assert from 'node:assert/strict';
import {REPOSITORY_TYPES_E} from '../js/repository-exercises-e.js';
import {newExercise,checkAnswer,TYPES} from '../js/exercises.js';
const n=(name)=>newExercise(`libro-e-b7-${name}`,4);
const near=(v,w)=>assert.ok(Math.abs(v-w)<=Math.max(1e-8,Math.abs(w)*1e-10),`${v} != ${w}`);
test('B7 inventario sin duplicados, páginas y conservación del banco anterior',()=>{
 const types=REPOSITORY_TYPES_E.filter(x=>x.block===7);
 assert.equal(types.length,11);assert.equal(new Set(types.map(x=>x.id)).size,11);
 for(const a of types)assert.match(a.sourcePage,/Volumen II · p. (17|18|35)/);
 assert.equal(TYPES.length,192);assert.ok(TYPES.filter(x=>x.id.startsWith('libro-e-')).length===35);
});
test('B7 problema 3, p.17-18: velocidad, relación, par y potencias',()=>{
 near(n('ratio').answer,3);near(n('rpm').answer,1000);near(n('torque').answer,1350);
 near(n('power-in').answer,500*2*Math.PI*3000/60);
 near(n('power-out').answer,.9*500*2*Math.PI*3000/60);
 near(n('output-1500').answer,15);near(n('output-675').answer,15);
 assert.match(n('output-1500').prompt,/polea MOTRIZ/);
 assert.match(n('output-1500').steps.join(' '),/D₁=n₂·D₂\/n₁/);
});
test('B7 problema 17, p.35: Willis y alerta de geometría incompatible',()=>{
 near(n('planet-carrier').answer,4000*42/(42+21));
 near(n('planet-ratio').answer,1.5);
 near(n('planet-ring').answer,4000*63/42);
 near(n('planet-geometry').answer,45);
 assert.match(n('planet-carrier').steps.join(' '),/42≠21\+2·12/);
 assert.ok(!newExercise('libro-e-b7-planet-carrier',1).steps.join(' ').includes('no describen'));
});
test('B7 semillas conservan determinismo, origen y autocorrección',()=>{
 for(const type of REPOSITORY_TYPES_E.filter(x=>x.block===7))for(let seed=0;seed<48;seed++){
  const e=newExercise(type.id,seed);
  assert.deepEqual(e,newExercise(type.id,seed));
  assert.equal(e.sourceType,seed%4===0&&!type.id.endsWith('-planet-geometry')?'ORIGINAL_REFORMULADO':'ADAPTADO');
  assert.equal(checkAnswer(e,String(e.answer)).correct,true,type.id+' '+seed);
  assert.ok(e.steps.length>=3&&e.prompt.length>50);
  assert.ok(e.diagram);
 }
});
