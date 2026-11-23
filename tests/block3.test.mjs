import test from 'node:test';import assert from 'node:assert/strict';
import {dcOhm,dcResistors,dcNodes,dcMeshes,dcEquivalent,solveSystem} from '../js/electric3.js';
import {ADVANCED_DEFAULTS} from '../js/advanced-ui.js';
const approx=(a,b,t=1e-9)=>assert.ok(Math.abs(a-b)<t,`${a} != ${b}`);
test('Bloque 3: ley de Ohm en los tres despejes y energía',()=>{
 for(const [u,I,R,ans] of [['I',undefined,8,3],['U',3,8,24],['R',3,undefined,8]]){
  const f={unknown:u,U:'24',I:'3',R:'8',time:'60'};approx(dcOhm(f).raw,ans);
 }
 assert.match(dcOhm({unknown:'I',U:24,R:8,time:60}).steps.join(' '),/4320 J/);
});
test('Bloque 3: serie, paralelo, distribución y balance',()=>{
 approx(dcResistors({mode:'serie',values:'10; 20; 30',U:'24'}).raw,60);
 approx(dcResistors({mode:'paralelo',values:'6; 3',U:'12'}).raw,2);
 for(const mode of ['serie','paralelo'])assert.match(dcResistors({mode,values:'5; 10',U:'20'}).steps.join(' '),/Balance/);
});
test('Bloque 3: nodos reales y matrices singulares',()=>{
 const r=dcNodes(ADVANCED_DEFAULTS.nudos3);assert.match(r.value,/14\.285714/);assert.match(r.value,/2\.857142/);assert.match(r.steps.join(' '),/Residuo/);
 assert.throws(()=>dcNodes({circuit:'R 1 2 10\nR 2 1 20'}),/singular|flotante/);
 assert.throws(()=>dcNodes({circuit:'R 1 0 10\nV 1 10\nV 1 12'}),/incompatibles/);
});
test('Bloque 3: mallas y transformaciones',()=>{
 assert.match(dcMeshes(ADVANCED_DEFAULTS.mallas3).steps.join(' '),/Potencias/);
 const star=dcEquivalent({mode:'estrella',a:'3',b:'6',c:'9'});assert.match(star.value,/11/);
 const delta=dcEquivalent({mode:'triangulo',a:11,b:33,c:16.5});assert.match(delta.extra,/R_A/);
 approx(dcEquivalent({mode:'thevenin',Vth:'12',Rth:'3',Rload:'6'}).raw,4/3);
});
test('Bloque 3: errores físicos y numéricos',()=>{
 assert.throws(()=>dcOhm({unknown:'I',U:12,R:0,time:1}),/mayor|encima/);
 assert.throws(()=>dcResistors({mode:'paralelo',values:'6; 0',U:12}));
 assert.throws(()=>dcNodes({circuit:'R 1 0 0\nV 1 10'}));
 assert.throws(()=>solveSystem([[1,1],[2,2]],[1,2]),/singular/);
});
