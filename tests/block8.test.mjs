import test from 'node:test';import assert from 'node:assert/strict';
import {fluidGas,fluidCylinder,fluidFlow,fluidValves,fluidSequence} from '../js/blocks8to13.js';
const near=(a,b,tol=1e-8)=>assert.ok(Math.abs(a-b)<tol,`${a} != ${b}`);
test('B8: gases ideales usan presión absoluta y kelvin',()=>{
 const f={pm:'7',atm:'1',V1:'10',T1:'300',P2:'4',T2:'300'};near(fluidGas(f).raw,20);
 near(fluidGas({...f,T2:'600'}).raw,40);
 assert.throws(()=>fluidGas({...f,pm:'-2'}),/presión absoluta/);
 assert.throws(()=>fluidGas({...f,T1:'0'}),/mayor|encima/);
});
test('B8: cilindro, áreas de pistón/anular, muelle y η',()=>{
 const f={D:'30',d:'10',stroke:'50',bar:'8',back:'0',spring:'50',eta:'.85'};
 const expected=(8e5*Math.PI*.03**2/4-50)*.85;near(fluidCylinder(f).raw,expected);
 assert.match(fluidCylinder(f).extra,/Área retroceso/);
 assert.throws(()=>fluidCylinder({...f,d:'31'}),/menor/);
});
test('B8: caudal y potencia del fluido son magnitudes diferenciadas',()=>{
 const r=fluidFlow({Q:'60',area:'1000',pressure:'1',eta:'.8'});near(r.raw,100);assert.match(r.extra,/m\/s/);
});
test('B8: tabla OR/AND completa y estados de mando',()=>{
 for(let a=0;a<2;a++)for(let b=0;b<2;b++){
  near(fluidValves({A:a,B:b,mode:'OR'}).raw,a|b);near(fluidValves({A:a,B:b,mode:'AND'}).raw,a&b);
 }
});
test('B8: secuencia A+ B+ B− A− y rechazo de repeticiones',()=>{
 const r=fluidSequence({steps:'A+ B+ B- A-'});assert.equal(r.raw,4);assert.match(r.extra,/espacio-fase/);
 assert.throws(()=>fluidSequence({steps:'A+ A+'}),/repetida/);
 assert.throws(()=>fluidSequence({steps:'C+ A-'}),/no válida/);
});
