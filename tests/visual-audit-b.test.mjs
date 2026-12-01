import {test} from 'node:test';
import assert from 'node:assert/strict';
import {newExercise} from '../js/exercises.js';
import {renderExerciseVisual} from '../js/exercise-visuals.js';
import {buildPrintSheet} from '../js/print.js';

test('Puertas: símbolos rectangulares coherentes y negación visible',()=>{
 const patterns={Y:'&',O:'≥1',XOR:'=1',NAND:'&',NOR:'≥1'};
 const seen=new Set();
 for(let seed=1;seed<500&&seen.size<5;seed++){
  const ex=newExercise('puertas',seed);seen.add(ex.diagram.gate);
  const svg=renderExerciseVisual(ex);
  assert.ok(svg.includes(`>${patterns[ex.diagram.gate]}</text>`));
  assert.ok(svg.includes('F=?')&&!svg.includes(`F=${ex.answer}`));
  assert.equal(svg.includes('<circle cx="429"'),['NAND','NOR'].includes(ex.diagram.gate));
 }
 assert.equal(seen.size,5);
});
test('Resistencias: esquemas en serie y paralelo con valores y sin resultado',()=>{
 const seen=new Set();
 for(let seed=1;seed<=200;seed++){
  const ex=newExercise('resistencias3',seed);seen.add(ex.diagram.mode);
  const svg=renderExerciseVisual(ex);
  assert.ok(svg.includes('<svg')&&svg.includes('R₁')&&svg.includes('R₂'));
  assert.ok(svg.includes('role="img"')&&svg.includes('figcaption'));
  assert.ok(!svg.includes('NaN')&&!svg.includes('Infinity')&&!svg.includes('R_eq='));
 }
 assert.deepEqual([...seen].sort(),['paralelo','serie']);
});
test('Poleas: valores de entrada, salida desconocida e hipótesis visible',()=>{
 for(let seed=1;seed<=100;seed++){
  const ex=newExercise('poleas',seed),svg=renderExerciseVisual(ex);
  assert.ok(svg.includes('n₂=?')&&svg.includes('n₁='));
  assert.ok(svg.includes('no representados a escala'));
  assert.ok(!svg.includes('NaN')&&!svg.includes('Infinity'));
 }
});
test('TTT: gráfico de tiempos no inventa curvas cinéticas',()=>{
 for(let seed=1;seed<=100;seed++){
  const ex=newExercise('tiempo6',seed),svg=renderExerciseVisual(ex);
  assert.ok(svg.includes('logarítmico')&&svg.includes('Cada salto'));
  assert.ok(svg.includes('No representa las curvas de transformación'));
  assert.ok(!svg.includes('NaN'));
 }
});
test('Metadatos no válidos no generan esquemas',()=>{
 for(const diagram of [
  {kind:'resistors',mode:'serie',r1:-2,r2:10},
  {kind:'resistors',mode:'otro',r1:2,r2:10},
  {kind:'pulley',d1:200,d2:100,n1:800},
  {kind:'time-log',t:0},
  {kind:'time-log',t:Infinity},
 ]) assert.equal(renderExerciseVisual({diagram}), '');
});
test('Exportación de una solución válida identifica versión 1.15',()=>{
 const html=buildPrintSheet({name:'Prueba',subtitle:'Modelo'},{U:12},{value:'2',unit:'A',formula:'I=U/R',steps:['Paso 1']},{id:3,title:'CC',source:'Modelo educativo'});
 assert.ok(html.includes('Versión 1.15'));
 assert.ok(html.includes('Tensión'));
});
