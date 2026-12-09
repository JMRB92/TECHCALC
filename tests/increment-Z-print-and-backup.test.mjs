import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {TYPES,newExercise} from '../js/exercises.js';
import {renderExerciseVisual} from '../js/exercise-visuals.js';
import {buildExercisePrintSheet,buildExamPrintSheet} from '../js/print.js';
import {createExam} from '../js/exam.js';
import {data,inspectBackup} from '../js/storage.js';

const valid=()=>({version:1,fecha:'2026-11-30T00:00:00.000Z',favoritos:[],historial:[],recientes:[],ajustes:{digits:3}});
const storage=()=>{const store=new Map();globalThis.localStorage={getItem:k=>store.get(k)??null,setItem:(k,v)=>{store.set(k,String(v));},removeItem:k=>store.delete(k)};return store;};

test('Z impresión completa de los 192 tipos: diagramas propios, resolución solo autorizada',()=>{
 let illustrated=0,all=0;
 for(const t of TYPES){
  let found=false;
  for(const seed of [0,1,2,3]){
   const ex=newExercise(t.id,seed);
   const visible=renderExerciseVisual(ex);
   const blank=buildExercisePrintSheet(ex,{reveal:false,block:t.block});
   const solution=buildExercisePrintSheet(ex,{reveal:true,block:t.block});
   assert.ok(blank.includes('Procedimiento y cálculos'),`${t.id}: práctica`);
   assert.ok(!blank.includes('exercise-print-solution'),`${t.id}: sin solución`);
   assert.ok(solution.includes('exercise-print-solution'),`${t.id}: solución autorizada`);
   assert.ok(blank.includes('Modelo educativo'),`${t.id}: aviso didáctico`);
   if(visible){
    found=true;
    assert.match(blank,/<div class="print-exercise-diagram"/);
    assert.match(blank,/<svg /);
    assert.match(blank,/<figcaption>/);
    assert.ok(solution.includes('print-exercise-diagram'));
   }
  }
  if(found)illustrated++;
  all++;
 }
 assert.equal(all,192);
 assert.equal(illustrated,192); // todo el catálogo tiene ahora ilustración conceptual o específica
});

test('Z exámenes de 5 y 10 preguntas conservan los esquemas sin revelar soluciones',()=>{
 for(const size of [5,10]){
  const exam=createExam({count:size,seed:921});
  let printed=buildExamPrintSheet(exam);
  assert.equal((printed.match(/class="exam-print-question"/g)||[]).length,size);
  assert.equal((printed.match(/<h2>\d+\./g)||[]).length,size);
  assert.ok(!printed.includes('<strong>Solución:</strong>'));
  assert.equal((printed.match(/class="print-exercise-diagram"/g)||[]).length, exam.items.filter(i=>Boolean(renderExerciseVisual(i.exercise))).length);
  exam.submitted=true;
  printed=buildExamPrintSheet(exam);
  assert.equal((printed.match(/<strong>Solución:<\/strong>/g)||[]).length,size);
 }
});

test('Z impresión segura: HTML del enunciado permanece escapado mientras SVG interno se conserva',()=>{
 const ex=newExercise('libro-f-b12-prony-peso',1);
 ex.prompt='<img src=x onerror=alert(1)> &';
 const printed=buildExercisePrintSheet(ex,{reveal:false});
 assert.ok(printed.includes('&lt;img'));
 assert.ok(!printed.includes('<img src=x'));
 assert.match(printed,/&amp;/);
});

test('Z copias v1: rechazar campos desconocidos sin alterar ni borrar almacenamiento',()=>{
 const store=storage(),prefix='techcalc.v101.';
 store.set(prefix+'history','[{"tool":"ohm3","form":{"U":"10"},"value":"10"}]');
 const source=store.get(prefix+'history');
 for(const extra of [{imagenes:['foto']},{nuevaVersion:2},JSON.parse('{"__proto__":"x"}')]){
  const backup={...valid(),...extra};
  assert.throws(()=>inspectBackup(backup),/secciones desconocidas/);
  assert.throws(()=>data.import(backup),/secciones desconocidas/);
  assert.equal(store.get(prefix+'history'),source);
 }
 assert.throws(()=>data.import({...valid(),fecha:{x:1}}),/Fecha/);
 assert.equal(data.import(valid()),true);
 assert.equal(store.get(prefix+'history'),'[]');
});

test('Z caché mantiene recursos de las nuevas fichas sin alterar claves privadas',()=>{
 const sw=readFileSync(new URL('../sw.js',import.meta.url),'utf8');
 assert.match(sw,/PREVIOUS_VERSION='techcalc-v115[a-z]{1,2}-2026(?:1130|1201|1203|1204|1207|1208|1209)'/);
 assert.match(sw,/VERSION='techcalc-v115[a-z]{1,2}-2026(?:1130|1201|1203|1204|1207|1208|1209)'/);
 assert.match(readFileSync(new URL('../js/storage.js',import.meta.url),'utf8'),/const PREFIX = 'techcalc\.v101\.'/);
 const assets=JSON.parse(sw.match(/const ASSETS=(\[[^;]+\]);/)[1]);
 for(const item of ['./js/print.js','./js/exercise-visuals.js','./js/exercise-visuals-d.js','./js/exercise-visuals-e.js','./js/exercise-visuals-f.js','./js/exercise-visuals-z.js'])assert.ok(assets.includes(item),item);
});
