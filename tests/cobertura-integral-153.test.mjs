// Prueba de completitud del conjunto de oráculos, no de lectura de todos los PDF.
import test from 'node:test';
import assert from 'node:assert/strict';
import {TYPES,newExercise} from '../js/exercises.js';
import {ORACULOS_B1_B6} from './oraculos-subapartados-b1-b6.test.mjs';
import {ORACULOS_B3_B13} from './oraculos-subapartados-b3-b13.test.mjs';
test('Cada uno de los 153 tipos documentales tiene exactamente un oráculo independiente',()=>{
 const ids=[...ORACULOS_B1_B6,...ORACULOS_B3_B13];
 const real=TYPES.filter(t=>t.sourcePage).map(t=>t.id);
 assert.equal(ORACULOS_B1_B6.length,58);
 assert.equal(ORACULOS_B3_B13.length,95);
 assert.equal(ids.length,153);
 assert.equal(new Set(ids).size,153,'No duplicar cobertura de subapartados');
 assert.deepEqual(ids.slice().sort(),real.slice().sort(),'No quedan modalidades sin oráculo');
 for(const id of ids){
  const ex=newExercise(id,0);
  assert.ok(['ORIGINAL_REFORMULADO','ADAPTADO'].includes(ex.sourceType),id);
  assert.ok(ex.sourcePage,'Trazabilidad ausente: '+id);
 }
});
