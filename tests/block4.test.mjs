import test from 'node:test';import assert from 'node:assert/strict';
import {motorElectrical,motorStart,motorPower,motorEquilibrium,motorQuadratic} from '../js/motors4.js';
import {ADVANCED_DEFAULTS} from '../js/advanced-ui.js';
const close=(x,y,t=1e-8)=>assert.ok(Math.abs(x-y)<t,`${x} ≠ ${y}`);
test('Bloque 4: motor derivación distingue corriente de línea y de inducido',()=>{
 const r=motorElectrical(ADVANCED_DEFAULTS.motorcc4);close(r.raw,216.6);assert.match(r.extra,/19 A/);assert.match(r.steps.join(' '),/potencia de eje/);
});
test('Bloque 4: motor serie e independiente',()=>{
 close(motorElectrical({kind:'serie',U:120,I:10,Ra:0.3,Rs:0.2,brush:2}).raw,113);
 const r=motorElectrical({kind:'independiente',U:120,I:10,Ra:0.3,If:2,brush:2});close(r.raw,115);assert.match(r.warning,/campo/);
 assert.throws(()=>motorElectrical({kind:'derivacion',U:120,I:1,Ra:1,Rf:100,brush:1}));
});
test('Bloque 4: reóstato y potencia útil',()=>{
 close(motorStart({U:230,R:.6,maxI:50,brush:2}).raw,3.96);
 close(motorStart({U:24,R:10,maxI:10,brush:0}).raw,0);
 const r=motorPower({U:230,I:20,M:20,n:1200,Pfield:0});close(r.raw,100*(2*Math.PI*1200*20/60)/(230*20));
 assert.throws(()=>motorPower({U:10,I:1,M:10,n:1000,Pfield:0}),/superior/);
});
test('Bloque 4: estabilidad y autoarranque independientes',()=>{
 const r=motorEquilibrium(ADVANCED_DEFAULTS.equilibrio4);assert.match(r.value,/1500/);assert.match(r.extra,/Estable/);assert.match(r.extra,/Sí/);
 const x=motorEquilibrium({M0:10,km:-.1,L0:20,kl:0});assert.match(x.extra,/Inestable/);assert.match(x.extra,/No/);
 assert.throws(()=>motorEquilibrium({M0:10,km:.1,L0:20,kl:-.1}),/coincidentes/);
});
test('Bloque 4: ecuación cuadrática del problema 13, sin redondeo prematuro',()=>{
 const r=motorQuadratic(ADVANCED_DEFAULTS.raices4);
 const D=150*150-4*.3*2400;const expected=(150-Math.sqrt(D))/.6;
 assert.match(r.value,/16\.547/);assert.match(r.value,/483\.452/);
 assert.ok(Math.abs(expected-16.547649)<.001);assert.match(r.extra,/Dentro/);
});
