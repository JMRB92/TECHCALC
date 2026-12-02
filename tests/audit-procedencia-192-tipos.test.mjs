import test from 'node:test';
import assert from 'node:assert/strict';
import {TYPES} from '../js/exercises.js';

test('Auditoría de procedencia: 192 tipos únicos y 13 bloques',()=>{
 assert.equal(TYPES.length,192);
 assert.equal(new Set(TYPES.map(x=>x.id)).size,192,'Identificadores de ejercicios duplicados');
 assert.deepEqual([...new Set(TYPES.map(x=>x.block))].sort((a,b)=>a-b),Array.from({length:13},(_,i)=>i+1));
});
test('Auditoría de procedencia: separar 153 variantes referenciadas en 53 páginas de 39 ejercicios propios',()=>{
 const source=TYPES.filter(x=>x.sourcePage),own=TYPES.filter(x=>!x.sourcePage);
 assert.equal(source.length,153);assert.equal(own.length,39);
 assert.equal(new Set(source.map(x=>x.sourcePage)).size,53);
 for(const t of source){
  assert.equal(t.collection,'repositorio',t.id);
  const m=t.sourcePage.match(/^Volumen (I|II) · p\. (\d+) \(PDF, hoja (\d+)\) · problema (.+)$/);
  assert.ok(m,'Referencia documental no estructurada: '+t.id);
  const [_,vol,page,sheet,problem]=m;
  assert.ok(Number(page)>0&&Number(sheet)>0&&Number(sheet)<=(vol==='I'?92:124)&&problem.trim());
 }
 for(const t of own)assert.notEqual(t.collection,'repositorio',t.id+' no tiene procedencia');
});
test('Auditoría de procedencia: todas las variantes citadas respetan límites de sus volúmenes',()=>{
 const upper={I:92,II:124};
 for(const t of TYPES.filter(x=>x.sourcePage)){
  const m=t.sourcePage.match(/^Volumen (I|II) · p\. (\d+) \(PDF, hoja (\d+)\)/);
  assert.ok(m&&Number(m[3])<=upper[m[1]],t.id);
 }
});
