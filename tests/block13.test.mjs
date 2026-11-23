import test from 'node:test';import assert from 'node:assert/strict';
import {acWave,acRlc,acThreePhase,acInduction,acTransformer} from '../js/blocks8to13.js';
const near=(a,b,t=1e-6)=>assert.ok(Math.abs(a-b)<t,`${a} != ${b}`);
test('B13: tensión eficaz, máxima y media algebraica nula',()=>{
 near(acWave({V:220,f:50,phase:0,time:5}).raw,220*Math.SQRT2);
 assert.match(acWave({V:220,f:50,phase:0,time:5}).extra,/Media algebraica/);
});
test('B13: carga resistiva 220 V, 10 Ω y 50 Hz',()=>{
 const r=acRlc({U:220,f:50,R:10,L:0,C:0});near(r.raw,22);assert.match(r.extra,/4.840|4840/);
});
test('B13: circuito capacitivo Q negativo y comprobación de impedancia',()=>{
 const r=acRlc({U:230,f:50,R:10,L:0,C:100});assert.match(r.steps.join(' '),/capacitivo/);
 assert.throws(()=>acRlc({U:230,f:50,R:0,L:0,C:0}),/Impedancia nula/);
});
test('B13: trifásica equilibrada estrella / triángulo',()=>{
 const f={U:380,I:10,fp:.8,kind:'estrella'};
 near(acThreePhase(f).raw,Math.sqrt(3)*380*10*.8/1000);
 assert.match(acThreePhase({...f,kind:'triangulo'}).extra,/I[f|n]tensidad de fase|Intensidad de fase/);
});
test('B13: original de motor asíncrono 50 Hz, 2 polos, n=2850',()=>{
 const r=acInduction({f:50,poles:2,rpm:2850,P:5.5,eta:.89});near(r.raw,5);
 assert.match(r.extra,/18,428/);
 assert.throws(()=>acInduction({f:50,poles:3,rpm:2850,P:5.5,eta:.89}),/par/);
});
test('B13: transformador, relación 1000:100',()=>near(acTransformer({U1:230,N1:1000,N2:100,P:1000,eta:.95}).raw,23));
