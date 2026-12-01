/** Examen local de tipos existentes. No transmite ni guarda datos del alumnado. */
import {newExercise,checkAnswer,TYPES} from './exercises.js';
function rng(seed){let state=Number(seed)>>>0;return ()=>{state=(state+0x6D2B79F5)|0;let x=Math.imul(state^(state>>>15),1|state);x^=x+Math.imul(x^(x>>>7),61|x);return ((x^(x>>>14))>>>0)/4294967296;};}
export function createExam({block=0,collection='todos',count=10,seed=1}={}){
 if(!Number.isInteger(block)||block<0||block>13)throw Error('Bloque de examen incorrecto.');
 if(!['todos','repositorio','generados'].includes(collection))throw Error('Procedencia del examen incorrecta.');
 if(![5,10].includes(count))throw Error('Selecciona cinco o diez ejercicios.');
 const pool=TYPES.filter(t=>(!block||t.block===block)&&(collection==='todos'||(collection==='repositorio'?t.collection==='repositorio':t.collection!=='repositorio')));
 if(!pool.length)throw Error('No hay tipos de ejercicios disponibles para este examen.');
 const random=rng(seed),shuffled=[...pool];
 for(let i=shuffled.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[shuffled[i],shuffled[j]]=[shuffled[j],shuffled[i]];}
 const items=shuffled.slice(0,Math.min(count,shuffled.length)).map((type,i)=>({type,exercise:newExercise(type.id,(Number(seed)+i*104729)>>>0)}));
 return {items,answers:Array(items.length).fill(''),submitted:false,block,collection,count:items.length,seed};
}
export function gradeExam(exam){
 if(!exam||!Array.isArray(exam.items)||!Array.isArray(exam.answers)||exam.answers.length!==exam.items.length||!exam.items.length)throw Error('Examen incompleto.');
 const checks=exam.items.map(({exercise},i)=>checkAnswer(exercise,exam.answers[i]));
 const correct=checks.filter(check=>check.valid&&check.correct).length;
 return {checks,correct,total:checks.length,score:10*correct/checks.length};
}
