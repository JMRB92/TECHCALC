import test from 'node:test';import assert from 'node:assert/strict';
import {TOOLS,SECTIONS,BLOCKS} from '../js/catalog.js';
import {DEFAULTS,calculate} from '../js/calculators.js';
import {DIGITAL_DEFAULTS} from '../js/digital2-ui.js';
import {TYPES,newExercise,checkAnswer} from '../js/exercises.js';
import {COURSE} from '../js/theory-expanded.js';
test('Inventario de 13 bloques, 60 herramientas y 39 familias de ejercicios',()=>{
 assert.equal(BLOCKS.length,13);assert.equal(TOOLS.length,60);assert.equal(TYPES.length,39);
 assert.deepEqual([...BLOCKS].map(b=>b.id).sort((a,b)=>a-b),Array.from({length:13},(_,i)=>i+1));
});
for(const t of TOOLS)test(`Modelo disponible: bloque ${t.block} ${t.name}`,()=>{
 const f=DEFAULTS[t.id]||DIGITAL_DEFAULTS[t.id];assert.ok(f,`Formulario ausente en ${t.id}`);
 const r=calculate(t.id,structuredClone(f),3);
 assert.ok(r&&String(r.value).trim().length>0,`Sin resultado ${t.id}`);
 assert.ok(Array.isArray(r.steps)&&r.steps.length>=2,`Sin pasos ${t.id}`);
 assert.ok(typeof r.formula==='string'&&r.formula.length>3,`Sin fórmula ${t.id}`);
 assert.ok(r.raw==null||typeof r.raw!=='number'||Number.isFinite(r.raw),`Resultado infinito ${t.id}`);
});
for(const b of BLOCKS)test(`Bloque ${b.id}: contenido y fuentes pedagógicas`,()=>{
 const c=COURSE[b.id],sections=SECTIONS[b.id];assert.ok(c&&Array.isArray(sections)&&sections.length>=4);
 for(const [i,s] of sections.entries()){
  assert.ok(s.title.length>=5,`${b.id}.${i} título`);assert.ok(s.text.length>=25,`${b.id}.${i} teoría`);
  assert.ok(s.formula.length>=3,`${b.id}.${i} fórmula`);assert.ok(s.notes.length>=15,`${b.id}.${i} condiciones`);
 }
});
for(const x of TYPES)test(`Familia de práctica: ${x.id}`,()=>{
 for(let seed=1;seed<=15;seed++){const ex=newExercise(x.id,seed);const answer=String(ex.answer);assert.equal(checkAnswer(ex,answer).correct,true);}
});
