import {test} from 'node:test';import assert from 'node:assert/strict';
import {TYPES_F11,exerciseF11} from '../js/repository-exercises-f11.js';
const n=slug=>exerciseF11('libro-f-b11-'+slug,0);
const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-10,`${x} ≠ ${y}`);
test('B11: inventario de problemas 10 (pp.137-138) y 12 (p.139)',()=>{
 assert.equal(TYPES_F11.length,11);for(const t of TYPES_F11)assert.match(t.sourcePage,/p. (137|138|139)/);
});
test('B11: Routh original, extremos ABIERTOS -34<k<5',()=>{
 near(n('k-min').answer,-34);near(n('k-max').answer,5);
 near(n('coef-const').answer,5);near(n('coef-s2').answer,3);
 near(n('fila-s1').answer,34/3);assert.equal(n('estable').answer,'SI');
});
test('B11: topología original y ganancias estáticas ADAPTADAS',()=>{
 near(n('bloques-serie').answer,6);near(n('bloques-paralelo').answer,10);
 near(n('bloques-lazo').answer,10/3.5);near(n('bloques-error').answer,1/3.5);
 near(n('bloques-retro').answer,2.5);
 for(const a of TYPES_F11.filter(x=>x.id.includes('bloques-'))) assert.equal(exerciseF11(a.id,0).sourceType,'ADAPTADO');
});
test('B11: reproducibilidad y control de procedencia en variantes',()=>{
 for(const t of TYPES_F11)for(let seed=0;seed<44;seed++){
  const e=exerciseF11(t.id,seed);assert.deepEqual(e,exerciseF11(t.id,seed));
  assert.ok(e.diagram&&e.steps.length>=3&&e.prompt.length>50);
  assert.ok(typeof e.answer==='string'||Number.isFinite(e.answer));
  assert.equal(e.sourceType,seed%4===0&&!t.adapted?'ORIGINAL_REFORMULADO':'ADAPTADO');
 }
});
