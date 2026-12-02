import test from 'node:test';
import assert from 'node:assert/strict';
import {rows,summary} from '../tools/inventario_216.mjs';
import {TYPES} from '../js/exercises.js';
import {EJEMPLOS_COTEJADOS_H} from '../js/theory-h-source-index.js';

test('Inventario de 216 hojas y 153 modalidades documentales sin falsas equivalencias',()=>{
 assert.deepEqual(summary,{leaves:216,referenced:37,unreferenced:179,visuallyConfirmed:3});
 assert.equal(rows.filter(x=>x.volume==='I').length,92);
 assert.equal(rows.filter(x=>x.volume==='II').length,124);
 assert.equal(rows.reduce((n,r)=>n+r.referencedTypes,0),153);
 const ids=rows.map(x=>x.volume+':'+x.leaf);
 assert.equal(new Set(ids).size,216);
 for(const row of rows){
  assert.ok(row.leaf>=1&&row.leaf<=(row.volume==='I'?92:124));
  assert.ok(row.block===null||(Number.isInteger(row.block)&&row.block>=1&&row.block<=13));
  if(!row.referencedTypes)assert.match(row.status,/Sin modalidad referenciada/);
 }
 assert.equal(TYPES.filter(x=>x.sourcePage).length,153);
});

test('Tres hojas sin referencia incluyen problemas originales ahora documentados',()=>{
 const b5=rows.find(x=>x.volume==='I'&&x.leaf===75);
 const b13=rows.find(x=>x.volume==='II'&&x.leaf===108);
 const b13rlc=rows.find(x=>x.volume==='II'&&x.leaf===104);
 for(const row of [b5,b13,b13rlc]){
  assert.equal(row.referencedTypes,0);
  assert.equal(row.reviewedDetail,true);
  assert.ok(row.finding.length>20);
 }
 assert.ok(EJEMPLOS_COTEJADOS_H[5].some(x=>x.fuente.includes('148–149')));
 assert.ok(EJEMPLOS_COTEJADOS_H[13].some(x=>x.fuente.includes('214–215')));
 assert.ok(EJEMPLOS_COTEJADOS_H[13].some(x=>x.fuente.includes('206–207')));
});
