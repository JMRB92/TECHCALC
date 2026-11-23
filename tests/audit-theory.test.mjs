import test from 'node:test';import assert from 'node:assert/strict';
import {COURSE} from '../js/theory-expanded.js';
import {SECTIONS,BLOCKS} from '../js/catalog.js';
test('Los 13 bloques tienen metodología, ejemplo y errores frecuentes',()=>{
 for(const b of BLOCKS){const c=COURSE[b.id];assert.ok(c,`Bloque ${b.id}`);assert.ok(c.intro.length>=90);assert.ok(c.method.length>=4);assert.ok(c.example.steps.length>=3);assert.ok(c.pitfalls.length>=3);assert.ok(c.sources.length>=1);assert.ok(SECTIONS[b.id].length>=4);}
});
