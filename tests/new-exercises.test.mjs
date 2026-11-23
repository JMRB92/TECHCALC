import test from 'node:test';import assert from 'node:assert/strict';
import {TYPES,newExercise,checkAnswer} from '../js/exercises.js';
const groups={3:['ohm3','resistencias3','mallas3'],4:['motorcc4','arranque4','rendimiento4'],5:['palanca5','diagrama5','hierro5'],6:['tiempo6','estancia6','tratamientos6']};
for(const [block,ids] of Object.entries(groups))test(`Bloque ${block}: ejercicios variables reproducibles y autocorrección`,()=>{
 for(const id of ids){assert.ok(TYPES.some(t=>t.id===id&&t.block===Number(block)));
 for(let seed=1;seed<=120;seed++){const a=newExercise(id,seed),b=newExercise(id,seed);assert.deepEqual(a,b);assert.ok(a.prompt.length>30&&a.steps.length>=2);
 const result=checkAnswer(a,String(a.answer));assert.equal(result.valid,true);assert.equal(result.correct,true,`${id}-${seed} ${JSON.stringify(result)}`);
 if(a.answerType==='number')assert.equal(checkAnswer(a,'texto no numérico').valid,false);
 }
 }
});
