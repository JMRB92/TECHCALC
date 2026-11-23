import test from 'node:test';import assert from 'node:assert/strict';
import {TYPES,newExercise,checkAnswer} from '../js/exercises.js';
const groups={8:['gas8','valvulas8'],9:['traccion9','dimension9'],10:['consumo10','caida10'],11:['lazo11','routh11'],12:['primera12','carnot12'],13:['onda13','asincrono13']};
for(const [block,ids] of Object.entries(groups)){
 test(`Bloque ${block}: autocorrección y 240 ejercicios variables, deterministas`,()=>{
  for(const id of ids){assert.ok(TYPES.some(t=>t.id===id&&t.block===+block));
   for(let seed=1;seed<=120;seed++){
    const a=newExercise(id,seed),b=newExercise(id,seed);assert.deepEqual(a,b);
    assert.ok(a.prompt.length>30&&a.steps.length>=2,`${id} ${seed}`);
    const answer=checkAnswer(a,String(a.answer));assert.equal(answer.correct,true,`${id} ${seed}: ${JSON.stringify(answer)}`);
    if(a.answerType==='number')assert.equal(checkAnswer(a,'no-numérico').valid,false);
   }
  }
 });
}
