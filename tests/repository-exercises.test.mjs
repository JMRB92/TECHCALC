import {test} from 'node:test';
import assert from 'node:assert/strict';
import {REPOSITORY_TYPES} from '../js/repository-exercises.js';
import {TYPES,newExercise,checkAnswer} from '../js/exercises.js';
import {renderExerciseVisual} from '../js/exercise-visuals.js';
const expected=new Map([
 ['or','0111'],['and','0001'],['not','10'],['nor','1000'],['nand','1110'],['xor','0110'],['xnor','1001'],
 ['mux2','1'],['mux4','1'],['suma','101100'],['sumador-s','1'],['sumador-c','1'],['bcd','1001'],
 ['rs-nor','1'],['rs-nand','1'],
 ['serie-r',10],['serie-i',1.2],['serie-u',6],['serie-q',4320],['serie-p',14.4],
 ['paralelo-r',2],['paralelo-i',12],['paralelo-rama',2.4],['paralelo-p',288],
 ['mixto-r',24],['mixto-i',1],['mixto-u',20]
]);
test('Los 28 casos procedentes del repositorio están presentes sin duplicados y se clasifican 1-3',()=>{
 assert.equal(REPOSITORY_TYPES.length,28);
 const id=new Set(REPOSITORY_TYPES.map(t=>t.id));assert.equal(id.size,28);
 assert.deepEqual(REPOSITORY_TYPES.map(t=>t.block).reduce((o,v)=>(o[v]=(o[v]||0)+1,o),{}),{'1':7,'2':9,'3':12});
 for(const t of REPOSITORY_TYPES){assert.ok(TYPES.some(x=>x.id===t.id));assert.match(t.sourcePage,/Volumen I.+p\. \d+.+PDF, hoja \d+.+problema \d+/);}
});
test('Los datos originales reformulados se contrastan con las soluciones de los libros y un cálculo independiente',()=>{
 for(const [suffix,answer] of expected){const e=newExercise('libro-'+suffix,4);if(typeof answer==='number')assert.ok(Math.abs(e.answer-answer)<1e-9,`${suffix}: ${e.answer}`);else assert.equal(e.answer,answer,`${suffix}: ${e.answer}`);assert.equal(e.sourceType,['rs-nor','rs-nand','mux2','mux4','sumador-s','sumador-c','bcd','segmentos'].includes(suffix)?'ADAPTADO':'ORIGINAL_REFORMULADO');}
});
test('Las preguntas de fuente se autocorrigen y son reproducibles en cuatro variantes de semilla',()=>{
 for(const t of REPOSITORY_TYPES){for(let seed=0;seed<60;seed++){
  const ex=newExercise(t.id,seed),again=newExercise(t.id,seed);
  assert.deepEqual(ex,again,`${t.id} semilla ${seed}`);
  assert.ok(ex.prompt.length>=45,`${t.id} enunciado demasiado breve`);
  assert.ok(ex.steps.length>=2,`${t.id}: pasos insuficientes`);
  assert.ok(ex.source.includes('Volumen I')&&ex.sourcePage.includes('PDF'),`${t.id}: fuente perdida`);
  assert.equal(checkAnswer(ex,String(ex.answer)).correct,true,`${t.id} ${seed}`);
  assert.ok(!ex.steps.some(x=>/NaN|Infinity|undefined/.test(x)),`${t.id} ${seed} contiene NaN/undefined`);
  if(ex.answerType==='number')assert.ok(Number.isFinite(ex.answer));
 }}
});
test('Las preguntas RS separan dos convenciones sin presentar la tabla contradictoria como original',()=>{
 for(const id of ['libro-rs-nor','libro-rs-nand'])for(let seed=0;seed<12;seed++){
  const e=newExercise(id,seed);assert.equal(e.sourceType,'ADAPTADO');assert.match(e.steps.at(-1),/p\.61 mezcla las convenciones/);
 }
 assert.equal(newExercise('libro-rs-nor',7).answer,'PROHIBIDO');
 assert.equal(newExercise('libro-rs-nand',7).answer,'PROHIBIDO');
});
test('Los diagramas de 3 y 4 resistencias representan todos los elementos sin desvelar soluciones',()=>{
 for(const id of ['libro-serie-r','libro-paralelo-i','libro-mixto-u']){
  const ex=newExercise(id,4),svg=renderExerciseVisual(ex);
  assert.match(svg,/role="img"/);assert.match(svg,/resultado por determinar/);
  for(let i=1;i<=ex.diagram.resistances.length;i++)assert.ok(svg.includes('R'+i),`${id} sin R${i}`);
  assert.ok(!svg.includes('NaN')&&!svg.includes('Infinity'));
 }
 assert.equal(renderExerciseVisual({diagram:{kind:'repo-circuit',mode:'mixto',voltage:12,resistances:[1,-1,3,4]}}),'');
});
test('La respuesta nunca se revela en la pista de primer intento del corrector existente',()=>{
 const ex=newExercise('libro-serie-r',4);
 const result=checkAnswer(ex,999);
 assert.equal(result.correct,false);
 assert.ok(!result.reason.includes('10 Ω'));
 assert.equal(checkAnswer(ex,999,{reveal:true}).reason.includes('10'),true);
});
