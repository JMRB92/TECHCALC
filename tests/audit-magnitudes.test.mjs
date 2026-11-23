import test from 'node:test';import assert from 'node:assert/strict';
import {BLOCKS} from '../js/catalog.js';import {MAGNITUDES} from '../js/magnitudes.js';
for(const b of BLOCKS)test(`Magnitudes y unidades · Bloque ${b.id}`,()=>{
 const rows=MAGNITUDES[b.id];assert.ok(rows.length>=4);
 for(const x of rows){assert.equal(x.length,4);assert.ok(x.every(t=>typeof t==='string'&&t.length>0));}
});
