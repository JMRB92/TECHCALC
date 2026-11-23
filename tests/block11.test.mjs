import test from 'node:test';import assert from 'node:assert/strict';
import {controlBlocks,controlFeedback,controlRouth,controlError} from '../js/blocks8to13.js';
const near=(a,b,t=1e-8)=>assert.ok(Math.abs(a-b)<t,`${a} != ${b}`);
test('B11: reducción de bloques algebraicos del libro',()=>{
 near(controlBlocks({mode:'mixto',G1:2,G2:3,G3:4}).raw,10);
 near(controlBlocks({mode:'serie',G1:2,G2:3,G3:4}).raw,24);
});
test('B11: realimentación negativa y positiva con singularidad',()=>{
 near(controlFeedback({G:3,H:.2,sign:'negativa'}).raw,1.875);
 near(controlFeedback({G:3,H:.2,sign:'positiva'}).raw,7.5);
 assert.throws(()=>controlFeedback({G:2,H:.5,sign:'positiva'}),/cero/);
});
test('B11: Routh cúbico, caso F0069 y fronteras',()=>{
 const f={mode:'cubico',a:2,b:7,c:3,d:1.8};assert.match(controlRouth(f).raw,/Estable/);
 assert.match(controlRouth({...f,d:12}).raw,/No estable/);
 assert.throws(()=>controlRouth({...f,d:0}),/frontera/);
 assert.throws(()=>controlRouth({...f,b:0}),/singular/);
});
test('B11: Routh cuadrático',()=>{
 assert.match(controlRouth({mode:'cuadratico',a:1,b:2,c:3}).raw,/Estable/);
 assert.match(controlRouth({mode:'cuadratico',a:1,b:-2,c:3}).raw,/No estable/);
});
test('B11: error de escalón en lazo de tipo cero',()=>near(controlError({K:4,H:1}).raw,.2));
