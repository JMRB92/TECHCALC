import test from 'node:test';import assert from 'node:assert/strict';
import {thermoFirstLaw,thermoCarnot,thermoFridge,thermoEngine} from '../js/blocks8to13.js';
const near=(a,b,t=1e-6)=>assert.ok(Math.abs(a-b)<t,`${a} != ${b}`);
test('B12: convención ΔU=Q−W incluida compresión con W negativo',()=>{
 near(thermoFirstLaw({Q:100,W:25}).raw,75);near(thermoFirstLaw({Q:100,W:-25}).raw,125);
});
test('B12: Carnot en kelvin',()=>{
 near(thermoCarnot({Th:400,Tc:200}).raw,50);
 assert.throws(()=>thermoCarnot({Th:200,Tc:300}),/caliente/);
});
test('B12: balance frío y trabajo, Qcaliente=2600 J COP=1,87964',()=>{
 const r=thermoFridge({Qh:2600,COP:1.87964});near(r.raw,2600/2.87964);
 assert.match(r.extra,/Calor extraído/);
});
test('B12: cilindrada, 4 tiempos y potencia de presión media',()=>{
 const f={cylinders:4,D:80,stroke:90,rpm:3000,strokes:4,eta:1,pm:8};
 const Vd=4*Math.PI*.08**2/4*.09;const P=8e5*Vd*(3000/120);
 near(thermoEngine(f).raw,P/1000);
 near(thermoEngine({...f,strokes:2}).raw,2*P/1000);
 assert.throws(()=>thermoEngine({...f,strokes:3}),/2 o 4 tiempos|entre 2 y 4/);
});
