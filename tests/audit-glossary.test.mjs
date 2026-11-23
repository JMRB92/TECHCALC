import test from 'node:test';
import assert from 'node:assert/strict';
import {GLOSARIO,COMPROBACION} from '../js/glosario.js';
import {BLOCKS} from '../js/catalog.js';
for (const b of BLOCKS) test(`Bloque ${b.id}: glosario y pregunta conceptual`,()=>{
 const terms=GLOSARIO[b.id];const review=COMPROBACION[b.id];
 assert.ok(Array.isArray(terms)&&terms.length>=4);
 assert.equal(new Set(terms.map(x=>x[0].toLowerCase())).size,terms.length);
 for(const [name,description] of terms){assert.ok(name.length>3);assert.ok(description.length>35);}
 assert.ok(review[0].length>15&&review[1].length>30);
});
