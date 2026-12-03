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

test('hidráulica: caudal, velocidad y potencia',()=>{
 const r=solve('caudal8',{Q:'12',A:'100',dp:'5',eta:'0.8'});
 assert.match(r.extra,/2 m\/s/);
 assert.match(r.extra,/100 W/);
 assert.match(r.extra,/80 W/);
});
test('primer principio: calor, trabajo y variación de energía',()=>{
 const r=solve('primera12',{Q:'2600',W:'900'});
 assert.match(r.extra,/1700 J/);
 assert.match(solve('primera12',{W:'900',dU:'1700'}).extra,/2600 J/);
});
test('Carnot: Kelvin y rendimiento físico',()=>{
 assert.ok(Number(solve('carnot12',{Th:'298.15',Tc:'263.15'}).value)>0.11);
 assert.throws(()=>solve('carnot12',{Th:'-1'}),/mayor que cero/);
 assert.throws(()=>solve('carnot12',{eta:'1.2'}),/entre cero y uno/);
});
test('alterna: magnitudes independientes',()=>{
 const r=solve('onda13',{f:'50',Vmax:'311.12698'});
 assert.match(r.extra,/0.02 s/);
 assert.match(r.extra,/314.1592654 rad\/s/);
});
test('potencia trifásica y transformador',()=>{
 assert.match(solve('trifasica13',{U:'380',I:'10',fp:'0.8'}).extra,/Potencia activa/);
 assert.match(solve('transformador13',{U1:'230',N1:'1000',N2:'100',P1:'1000',eta:'0.95'}).extra,/23 V/);
 assert.match(solve('transformador13',{U1:'230',N1:'1000',N2:'100',P1:'1000',eta:'0.95'}).extra,/950 W/);
});

test('unidades convertidas a canónicas antes del cálculo',()=>{
 const r=solve('potencia',{M:'10',n:'125.6637061436',nUnit:'rad/s'});
 assert.ok(Math.abs(Number(r.value)-1256.637061)<1e-3);
 assert.match(solve('gas8',{p1:'200',p1Unit:'kPa',V1:'10',T1:'26.85',T1Unit:'°C',p2:'4',T2:'300'}).extra,/5 L/);
});
test('incógnitas elegidas tienen prioridad en resultado',()=>{
 const r=solveProblem('ohm3',{U:'12',R:'6',t:'10'},['P','E']);
 assert.equal(r.value,'24');
 assert.match(r.extra,/Incógnitas solicitadas/);
});
test('física: no aceptar Carnot invertido ni pérdidas negativas',()=>{
 assert.throws(()=>solve('carnot12',{Th:'250',Tc:'300'}),/incompatibles/);
 assert.throws(()=>solve('rendimiento4',{Pin:'100',Pout:'120'}),/incompatibles/);
});
