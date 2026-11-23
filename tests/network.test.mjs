import test from 'node:test';
import assert from 'node:assert/strict';
import {compileNetwork,evaluateNetwork,tableNetwork,networkSvg,EXAMPLES} from '../js/network.js';
import {calculate,renderCalculatorForm,DEFAULTS} from '../js/calculators.js';
import {newExercise,checkAnswer} from '../js/exercises.js';

test('Red NAND: su salida equivale a A·B + C en todas las entradas',()=>{
  const net=compileNetwork(EXAMPLES.nand);
  const table=tableNetwork(net);
  assert.equal(table.rows.length,8);
  for(const r of table.rows) assert.equal(r.output,(r.input.A&r.input.B)|r.input.C);
  assert.ok(['A·B + C','C + A·B'].includes(table.minimum));
});

test('Red NOR: su salida equivale a (A+B)·C',()=>{
  const net=compileNetwork(EXAMPLES.nor);
  for(const r of tableNetwork(net).rows) assert.equal(r.output,(r.input.A|r.input.B)&r.input.C);
});

test('Circuitos combinacionales admiten ramificaciones y cuatro variables',()=>{
  const graph=compileNetwork(`T1 = XOR(A,B)\nT2 = Y(T1,C)\nT3 = O(T1,D)\nF = NAND(T2,T3)`);
  const r=tableNetwork(graph); assert.equal(r.rows.length,16);
  assert.equal(r.rows.filter(x=>x.output===1).length>0,true);
  assert.equal(evaluateNetwork(graph,{A:1,B:0,C:1,D:1}).value,0);
});

test('NO admite una sola entrada y se admiten constantes sin variables',()=>{
  const model=compileNetwork('F = NO(1)');
  assert.equal(evaluateNetwork(model,{}).value,0);
  assert.equal(tableNetwork(model).minimum,'0');
  assert.equal(compileNetwork('F = NO(A)').inputs.join(''),'A');
});

test('Bloquear ciclos, referencias futuras y circuitos sin conexión real a F',()=>{
  const invalid=[
    'T1 = Y(T2,A)\nT2 = Y(A,B)\nF = O(T1,C)',
    'T1 = NAND(A,B)\nF = O(T2,C)',
    'T1 = O(A,B)\nF = NAND(C,C)',
    'F = NAND(A,B)\nT1 = Y(A,B)',
    'T1 = NAND(A,B)',
    'F = XOR(A)',
    'F = NO(A,B)',
    'T1 = NAND(A,B)\nF = INVALID(T1,C)',
    'F = NAND(<script>,A)'
  ];
  for(const text of invalid)assert.throws(()=>compileNetwork(text),Error,text);
});

test('El validador rechaza más de doce puertas intermedias',()=>{
  const items=[];let last='A';
  for(let i=1;i<=13;i++){items.push(`T${i} = NO(${last})`);last='T'+i;}
  items.push(`F = NO(${last})`);
  assert.throws(()=>compileNetwork(items.join('\n')),Error);
});

test('El SVG es estructural y no incluye código HTML sin sanear',()=>{
  const graph=compileNetwork(EXAMPLES.nand);
  const diagram=networkSvg(graph,{T1:1,T2:0,F:1});
  assert.match(diagram,/role="img"/);
  assert.match(diagram,/aria-label/);
  assert.match(diagram,/<path/);
  assert.match(diagram,/NAND/);
  assert.doesNotMatch(diagram,/<script/i);
});

test('Formulario y resultado de la nueva calculadora son accesibles en castellano',()=>{
  const frm=renderCalculatorForm('redes',DEFAULTS.redes);
  assert.match(frm,/Red de puertas lógicas/);
  assert.match(frm,/Calcular y explicar/);
  const result=calculate('redes',DEFAULTS.redes,3);
  assert.equal(result.raw,1);
  assert.match(result.extra,/Tabla de verdad/);
  assert.match(result.extra,/network-diagram/);
});

test('Los ejercicios de redes son reproducibles y se autocorrigen',()=>{
 for(let seed=1;seed<=60;seed++){
  const a=newExercise('redes',seed),b=newExercise('redes',seed);
  assert.deepEqual(a,b);
  assert.equal(checkAnswer(a,a.answer).correct,true);
  assert.equal(checkAnswer(a,a.answer==='0'?'1':'0').correct,false);
 }
});
