import test from 'node:test';import assert from 'node:assert/strict';
import {newExercise,checkAnswer} from '../js/exercises.js';
test('Primer intento incorrecto no revela respuesta',()=>{
 const x=newExercise('ohm3',5);const r=checkAnswer(x,'999999');assert.equal(r.correct,false);assert.ok(!r.reason.includes(String(x.answer)));
});
test('El segundo intento puede revelar la referencia',()=>{
 const x=newExercise('ohm3',5);const r=checkAnswer(x,'999999',{reveal:true});assert.equal(r.correct,false);assert.match(r.reason,/Resultado de referencia/);
});
