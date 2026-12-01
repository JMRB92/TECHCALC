import test from 'node:test';
import assert from 'node:assert/strict';
import {newExercise,checkAnswer,TYPES} from '../js/exercises.js';
import {theoryGraphicG,DESCRIPCIONES_H} from '../js/theory-g-graphics.js';
import {readFileSync} from 'node:fs';
const near=(x,y)=>assert.ok(Math.abs(x-y)<=Math.max(1e-9,Math.abs(y)*1e-9),`${x} != ${y}`);
const expected={
 'libro-d-raiz13':16.547649401424945,
 'libro-d-e13':145.03570517957252,
 'libro-d-eta13':74.25403904586419,
 'libro-d-par13':22.918311805232932,
 'libro-f-b13-rl-impedancia':Math.sqrt(200),
 'libro-f-b13-rl-intensidad':220/Math.sqrt(200),
 'libro-f-b13-rl-potencia-activa':2420,
 'libro-f-b13-rl-potencia-reactiva':2420,
 'libro-f-b13-rl-desfase':45,
 'libro-f-b13-rc-impedancia':Math.sqrt(200),
 'libro-f-b13-rc-intensidad':220/Math.sqrt(200),
 'libro-f-b13-rc-potencia-activa':2420,
 'libro-f-b13-rc-potencia-reactiva':-2420,
 'libro-f-b13-rc-desfase':-45
};
for(const [id,n] of Object.entries(expected))test('AA conserva resultado base contrastado '+id,()=>{
 const ex=newExercise(id,0);near(Number(ex.answer),n);
 assert.equal(checkAnswer(ex,String(ex.answer)).correct,true);
 assert.ok(ex.sourcePage&&ex.sourceType==='ORIGINAL_REFORMULADO');
});
test('AA residuo del motor mixto: la raíz impresa redondeada no resuelve la ecuación',()=>{
 const e=newExercise('libro-d-raiz13',0),f=newExercise('libro-d-e13',0),eta=newExercise('libro-d-eta13',0);
 const Ia=e.answer, r=.3*Ia*Ia-150*Ia+2400;
 assert.ok(Math.abs(r)<1e-6,`residuo finito ${r}`);assert.ok(Math.abs(.3*16.67**2-150*16.67+2400)>17);
 near(f.answer,150-.3*Ia);near(eta.answer,100*2400/(150*(Ia+5)));
 for(const a of [e,f,eta])assert.match(a.steps.join(' '),/CONTRASTE CON LA RESOLUCIÓN IMPRESA/);
 assert.match(e.steps.join(' '),/COMPROBACIÓN DE RESIDUO/);
});
for(const mode of ['rl','rc'])test('AA reactancia científica sin redondeo en '+mode,()=>{
 const x=mode==='rl'?2*Math.PI*50*.032:1/(2*Math.PI*50*318e-6);
 const z=Math.hypot(10,x),i=220/z,p=220**2*10/(z*z),q=(mode==='rl'?1:-1)*220**2*x/(z*z);
 near(i,220/z);near(p,i*i*10);near(q,(mode==='rl'?1:-1)*i*i*x);
 const ex=newExercise(`libro-f-b13-${mode}-potencia-activa`,0);
 assert.match(ex.steps.join(' '),/COMPROBACIÓN FÍSICA SIN REDONDEO/);
 assert.match(ex.steps.join(' '),new RegExp(mode==='rl'?'L=0,032 H':'C=318 µF'));
 assert.match(ex.steps.join(' '),/Al redondear/);
 // No alterar la respuesta original que reproduce el cálculo redondeado del libro.
 near(ex.answer,2420);
 const adapted=newExercise(`libro-f-b13-${mode}-potencia-activa`,1);
 assert.doesNotMatch(adapted.steps.join(' '),/COMPROBACIÓN FÍSICA SIN REDONDEO/);
 assert.equal(adapted.sourceType,'ADAPTADO');
});
test('AA B13 figura teoría distingue inductivo y capacitivo con descripción de pantalla',()=>{
 const svg=theoryGraphicG(13);
 assert.match(svg,/inductivo/);assert.match(svg,/capacitivo/);
 assert.match(svg,/\+X/);assert.match(svg,/−X/);
 assert.match(svg,/aria-describedby/);
 assert.match(DESCRIPCIONES_H[13],/reactancia vertical negativa/);
 assert.ok(svg.includes('φ negativo'));
});
test('AA no altera bloques ni 60 calculadoras ni 192 tipos',async()=>{
 const {BLOCKS,TOOLS}=await import('../js/catalog.js');
 assert.equal(BLOCKS.length,13);assert.equal(TOOLS.length,60);assert.equal(TYPES.length,192);
});
for(const mode of ['rl','rc'])test('AA el cotejo físico es alcanzable en la UI con cualquier semilla original de '+mode,()=>{
 for(const seed of [0,4,20261124]){
  const ex=newExercise(`libro-f-b13-${mode}-potencia-activa`,seed);
  assert.equal(ex.sourceType,'ORIGINAL_REFORMULADO');
  assert.match(ex.steps.join(' '),/COMPROBACIÓN FÍSICA SIN REDONDEO/);
 }
});
