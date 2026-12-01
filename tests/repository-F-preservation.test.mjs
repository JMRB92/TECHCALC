import {test} from 'node:test';import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {TYPES,newExercise} from '../js/exercises.js';
const fixture=JSON.parse(readFileSync(new URL('./fixture-E-preservacion.json',import.meta.url),'utf8'));
test('Los 144 tipos previos de E conservan metadatos, enunciado y respuesta en semillas 0 y 1',()=>{
 assert.equal(fixture.count,144);
 const byId=new Map(TYPES.map(x=>[x.id,x]));
 for(const row of fixture.entries){
  assert.deepEqual(byId.get(row.meta.id),row.meta,`Metadatos alterados: ${row.meta.id}`);
  for(const [seed,expected] of row.examples.entries()){
   const e=newExercise(row.meta.id,seed);
   assert.deepEqual({prompt:e.prompt,answer:e.answer,unit:e.unit||'',sourceType:e.sourceType||null},expected,`Resultado anterior alterado: ${row.meta.id}, semilla ${seed}`);
  }
 }
 assert.equal(TYPES.length,192);
});
