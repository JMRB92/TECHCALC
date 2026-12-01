import {test} from 'node:test';import assert from 'node:assert/strict';
import {TYPES_F12,exerciseF12} from '../js/repository-exercises-f12.js';
const n=slug=>exerciseF12('libro-f-b12-'+slug,0);
const near=(x,y)=>assert.ok(Math.abs(x-y)<=Math.max(1e-8,Math.abs(y)*1e-10),`${x} != ${y}`);
test('B12: inventario y diferenciación de problemas 19/4',()=>{
 assert.equal(TYPES_F12.length,13);for(const t of TYPES_F12)assert.match(t.sourcePage,/p. (181|187)/);
});
test('B12: freno de Prony real del problema 19',()=>{
 const T=.87*9.81*.955,omega=4000*2*Math.PI/60,Pu=T*omega,Pi=Pu/.85;
 near(n('prony-peso').answer,.87*9.81);near(n('prony-par').answer,T);
 near(n('prony-omega').answer,omega);near(n('prony-potencia').answer,Pu);
 near(n('prony-indicada').answer,Pi);near(n('prony-perdidas').answer,Pi-Pu);
 near(n('prony-presion').answer,12*9.81e4);
 near(n('prony-cilindrada').answer,Pi/(12*9.81e4*4000/60)*1e6);
 assert.ok(n('prony-cilindrada').answer>50 && n('prony-cilindrada').answer<52);
});
test('B12: balance bomba de calor con pérdidas, sin inventar datos del libro',()=>{
 near(n('bomba-foco-caliente').answer,1220);
 near(n('bomba-cop-frigorifico').answer,1000/300);
 near(n('bomba-cop-bomba').answer,1220/300);
 near(n('bomba-trabajo').answer,300);near(n('bomba-perdida').answer,80);
 for(const a of TYPES_F12.filter(t=>t.id.includes('bomba-')))assert.equal(exerciseF12(a.id,0).sourceType,'ADAPTADO');
});
test('B12: variantes deterministas, con unidades y explicaciones',()=>{
 for(const t of TYPES_F12)for(let seed=0;seed<44;seed++){
  const e=exerciseF12(t.id,seed);assert.deepEqual(e,exerciseF12(t.id,seed));
  assert.ok(Number.isFinite(e.answer)&&e.answer>0&&e.steps.length>=3&&e.diagram);
  assert.equal(e.sourceType,seed%4===0&&!t.adapted?'ORIGINAL_REFORMULADO':'ADAPTADO');
 }
});
