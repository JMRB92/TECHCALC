import {test} from 'node:test';import assert from 'node:assert/strict';
import {TYPES_F13,exerciseF13} from '../js/repository-exercises-f13.js';
const n=slug=>exerciseF13('libro-f-b13-'+slug,0);
const near=(x,y)=>assert.ok(Math.abs(x-y)<=Math.max(1e-8,Math.abs(y)*1e-10),`${x} ≠ ${y}`);
test('B13: inventario y lectura de pp. 201,203,205',()=>{
 assert.equal(TYPES_F13.length,14);
 for(const a of TYPES_F13)assert.match(a.sourcePage,/p. (201|203|205)/);
});
test('B13: circuito resistivo original, 220 V 10 ohmios',()=>{
 near(n('r-resistencia').answer,10);near(n('r-intensidad').answer,22);
 near(n('r-potencia-activa').answer,4840);near(n('r-potencia-reactiva').answer,0);
});
test('B13: R–L original, Q inductiva POSITIVA y cálculo sin redondeo prematuro',()=>{
 near(n('rl-impedancia').answer,Math.sqrt(200));near(n('rl-intensidad').answer,220/Math.sqrt(200));
 near(n('rl-potencia-activa').answer,2420);near(n('rl-potencia-reactiva').answer,2420);
 near(n('rl-desfase').answer,45);assert.match(n('rl-potencia-reactiva').steps.join(' '),/inductiva/);
});
test('B13: R–C original, Q NEGATIVA y desfase −45°',()=>{
 near(n('rc-impedancia').answer,Math.sqrt(200));near(n('rc-intensidad').answer,220/Math.sqrt(200));
 near(n('rc-potencia-activa').answer,2420);near(n('rc-potencia-reactiva').answer,-2420);
 near(n('rc-desfase').answer,-45);
});
test('B13: variantes, fuentes, determinismo, valor finito',()=>{
 for(const t of TYPES_F13)for(let seed=0;seed<44;seed++){
  const e=exerciseF13(t.id,seed);assert.deepEqual(e,exerciseF13(t.id,seed));
  assert.ok(Number.isFinite(e.answer)&&e.steps.length>=3&&e.diagram);
  assert.equal(e.sourceType,seed%4===0?'ORIGINAL_REFORMULADO':'ADAPTADO');
 }
});
