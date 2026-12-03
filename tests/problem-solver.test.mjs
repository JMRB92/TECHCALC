import test from 'node:test';
import assert from 'node:assert/strict';
import {solveProblem,createProblemData,supportsProblemMode,renderProblemForm} from '../js/problem-solver.js';

const solve=(id,known)=>solveProblem(id,{...createProblemData(id),...known});
test('disponibilidad por modelo sin afectar las calculadoras digitales',()=>{
 assert.equal(supportsProblemMode('ohm3'),true);
 assert.equal(supportsProblemMode('engranajes'),true);
 assert.equal(supportsProblemMode('boolean'),false);
});
test('ley de Ohm: variables derivadas',()=>{
 const r=solve('ohm3',{U:'12',R:'6',t:'10'});
 assert.match(r.extra,/2 A/);
 assert.match(r.extra,/24 W/);
 assert.match(r.extra,/240 J/);
});
test('ley de Ohm: detectar incoherencia',()=>{
 assert.throws(()=>solve('ohm3',{U:'12',R:'6',I:'3'}),/incompatibles/);
});
test('poleas: n2 despejada y distancia compatible',()=>{
 const r=solve('poleas',{n1:'1200',D1:'100',D2:'250'});
 assert.match(r.extra,/480 rpm/);
});
test('engranajes: dientes enteros',()=>{
 const r=solve('engranajes',{n1:'1200',n2:'400',Z1:'20'});
 assert.match(r.extra,/60 dientes/);
 assert.throws(()=>solve('engranajes',{Z1:'20.5'}),/entero/);
});
test('par: despeje de las tres variables',()=>{
 const r=solve('potencia',{M:'10',n:'1200'});
 assert.ok(Math.abs(Number(r.value)-1256.637061)<1e-3);
 const inverse=solve('potencia',{P:String(400*Math.PI),n:'1200'});
 assert.match(inverse.extra,/10 N·m/);
});
test('tiempo: conversión bidireccional',()=>{
 assert.match(solve('tiempo6',{t:'100'}).extra,/2 adimensional/);
 assert.match(solve('tiempo6',{log:'3'}).extra,/1000 s/);
});
test('datos insuficientes: no inventa variables',()=>{
 const r=solve('poleas',{n1:'100'});
 assert.match(r.extra,/Sin determinar/);
 assert.match(r.warning,/parcial/);
});
test('formulario accesible y escapado',()=>{
 const x=renderProblemForm('ohm3',{U:'"><script>'});
 assert.ok(x.includes('&lt;script&gt;'));
 assert.ok(x.includes('data-problem-field="U"'));
});
