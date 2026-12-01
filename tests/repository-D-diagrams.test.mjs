import {test} from 'node:test';
import assert from 'node:assert/strict';
import {newExercise} from '../js/exercises.js';
import {renderExerciseVisual} from '../js/exercise-visuals.js';
import {renderReferenceIllustration,renderIronCarbonReference} from '../js/exercise-visuals-d.js';
import {SOURCE_TTT_172} from '../js/repository-exercises-d.js';
test('Los diagramas científicos mantienen textos accesibles y no muestran respuestas',()=>{
 for(const id of ['libro-d-cem20','libro-d-cem21','libro-d-liq-50','libro-d-sol-90','libro-d-tiempo-inicio','libro-d-situacion']){
  for(const seed of [0,1,2,3,4,35]){
   const e=newExercise(id,seed),image=renderExerciseVisual(e);
   assert.ok(image.includes('role="img"')&&image.includes('<figcaption>'));
   assert.ok(image.includes('viewBox=')&&image.includes('</svg>'));
   assert.ok(!image.includes('NaN')&&!image.includes('Infinity'));
  }
 }
});
test('Diagrama Fe–Fe₃C: eutectoide y eutéctico anclados; curvas orientativas',()=>{
 const s=renderIronCarbonReference(1.2,727);
 assert.match(s,/727 °C · eutectoide/);
 assert.match(s,/1148 °C · eutéctico/);
 assert.match(s,/curvas discontinuas son ORIENTATIVAS/);
 assert.ok(s.includes('C₀ = 1,2 % C'));
 assert.equal(renderIronCarbonReference(7.5,727),'');
});
test('TTT: se representan exactamente siete puntos originales por curva y escala logarítmica',()=>{
 const s=renderReferenceIllustration({kind:'ttt-reference',temperature:600,time:3});
 assert.match(s,/escala logarítmica/);
 assert.match(s,/siete pares de tiempos originales/);
 assert.match(s,/t = 3 s/);
 assert.equal((s.match(/<circle /g)||[]).length,15);
 assert.equal(SOURCE_TTT_172.length,7);
 assert.equal(renderReferenceIllustration({kind:'ttt-reference',temperature:600,time:0}),'');
});

import {advancedForm} from '../js/advanced-ui.js';
import {ADVANCED_DEFAULTS} from '../js/advanced-ui.js';
test('Los formularios TTT ofrecen cargar la tabla original sin sustituir el ejemplo anterior',()=>{
 for(const tool of ['ttt6','estancia6'])assert.match(advancedForm(tool,ADVANCED_DEFAULTS[tool]),/load-ttt-reference/);
});
