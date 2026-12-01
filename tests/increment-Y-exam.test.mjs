import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createExam,gradeExam} from '../js/exam.js';
import {TYPES,newExercise,checkAnswer} from '../js/exercises.js';
import {buildExamPrintSheet} from '../js/print.js';
for(const block of Array.from({length:14},(_,i)=>i)){
 test(`Y exámenes: bloque ${block||'todos'} crea preguntas únicas con respuestas comprobables`,()=>{
  const exam=createExam({block,collection:'todos',count:10,seed:1479+block});
  assert.ok(exam.items.length>0&&exam.items.length<=10);
  assert.equal(new Set(exam.items.map(x=>x.type.id)).size,exam.items.length);
  assert.ok(exam.items.every(x=>!block||x.type.block===block));
  assert.ok(exam.items.every(({exercise})=>exercise.steps?.length>0&&checkAnswer(exercise,String(exercise.answer)).correct));
  exam.answers=exam.items.map(({exercise})=>String(exercise.answer));
  const results=gradeExam(exam);assert.equal(results.correct,exam.items.length);assert.equal(results.score,10);
 });
}
for(const collection of ['todos','repositorio','generados'])test(`Y examen respeta filtro ${collection} y mantiene respuesta oculta`,()=>{
 const exam=createExam({collection,count:5,seed:18});
 if(collection!=='todos')assert.ok(exam.items.every(({type})=>collection==='repositorio'?type.collection==='repositorio':type.collection!=='repositorio'));
 assert.equal(gradeExam(exam).correct,0);
 const blank=buildExamPrintSheet(exam);
 assert.match(blank,/Respuesta:/);assert.doesNotMatch(blank,/<strong>Solución:<\/strong>/);
 exam.submitted=true;const withAnswers=buildExamPrintSheet(exam);
 assert.match(withAnswers,/<strong>Solución:<\/strong>/);
});
test('Y exámenes repetibles con semilla y sin mutar el banco existente',()=>{
 const prev=TYPES.map(x=>x.id).join('|');
 const a=createExam({count:10,seed:9123}),b=createExam({count:10,seed:9123});
 assert.deepEqual(a.items.map(x=>[x.type.id,x.exercise.answer]),b.items.map(x=>[x.type.id,x.exercise.answer]));
 assert.equal(TYPES.map(x=>x.id).join('|'),prev);assert.equal(TYPES.length,192);
});
test('Y la evaluación no revela soluciones ni invalida los datos al fallar una respuesta',()=>{
 const e=createExam({count:10,seed:325});e.answers=e.items.map(({exercise})=>exercise.answerType==='number'?String(Number(exercise.answer)*1.1||1):'incorrecta');
 const result=gradeExam(e);assert.equal(result.correct,0);assert.equal(result.score,0);
});
test('Y examen rechaza filtros o cantidades incorrectas',()=>{
 assert.throws(()=>createExam({block:99}));assert.throws(()=>createExam({count:999}));assert.throws(()=>createExam({collection:'externo'}));
});
test('Y examen impreso escapa etiquetas HTML de un enunciado',()=>{
 const e=createExam({count:5,seed:921});e.items[0].exercise.prompt='<svg onload="alert(1)">';
 const printed=buildExamPrintSheet(e);assert.doesNotMatch(printed,/<svg\s+onload=/i);assert.match(printed,/&lt;svg/);
});
test('Y interfaz integra evaluación conjunta, sin subir respuestas y mantiene fuentes',()=>{
 const app=readFileSync(new URL('../js/app.js',import.meta.url),'utf8');
 assert.match(app,/function pageExam\(\)/);assert.match(app,/data-exam-answer/);
 assert.match(app,/gradeExam\(exam\)/);assert.match(app,/state\.exam\.submitted=true/);
 assert.match(app,/buildExamPrintSheet\(state\.exam\)/);
 assert.match(app,/action==='exam-new'/);
});
test('Y aceptación funcional de ejercicios mejorados 04: niveles, procedencia, guía, autocorrección y examen',()=>{
 const levels=new Set();let books=0,own=0;
 for(const type of TYPES){
  const exercise=newExercise(type.id,103);
  assert.ok(exercise.steps.length>=1);
  if(type.id.startsWith('libro-')){books++;assert.ok(exercise.sourcePage);assert.ok(exercise.level);levels.add(exercise.level);}
  else{own++;assert.match(exercise.source,/TECHCALC/);}
 }
 assert.deepEqual([...levels].sort(),['Avanzado','Básico','Intermedio'].sort());
 assert.equal(books,153);assert.equal(own,39);
 const app=readFileSync(new URL('../js/app.js',import.meta.url),'utf8');
 assert.match(app,/data-mode="practicar"/);assert.match(app,/data-mode="aprender"/);
 assert.match(app,/Comprobar respuesta/);assert.match(app,/Mostrar explicación completa/);
 assert.match(app,/Realizar un examen de práctica/);
});
