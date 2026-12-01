import {test} from 'node:test';import assert from 'node:assert/strict';
import {TYPES_F10,exerciseF10} from '../js/repository-exercises-f10.js';
test('B10: inventario y lectura de páginas 117-121',()=>{
 assert.equal(TYPES_F10.length,10);assert.equal(new Set(TYPES_F10.map(x=>x.id)).size,10);
 for(const t of TYPES_F10)assert.match(t.sourcePage,/Volumen II · p. (117|118|119|120|121)/);
});
test('B10: interruptores unipolar/bipolar y seguridad',()=>{
 assert.equal(exerciseF10('libro-f-b10-uni-fase',0).answer,'FASE');
 assert.equal(exerciseF10('libro-f-b10-bipolar-polos',0).answer,2);
 assert.equal(exerciseF10('libro-f-b10-toma-independiente',0).answer,'SI');
 assert.equal(exerciseF10('libro-f-b10-toma-proteccion',0).answer,'TIERRA');
});
test('B10: mando desde dos y tres puntos, fuente y variantes',()=>{
 assert.equal(exerciseF10('libro-f-b10-dos-mandos',0).answer,2);
 assert.equal(exerciseF10('libro-f-b10-tres-mandos',0).answer,3);
 assert.equal(exerciseF10('libro-f-b10-tres-cruce',0).answer,1);
 for(const m of TYPES_F10)for(let seed=0;seed<44;seed++){
  const ex=exerciseF10(m.id,seed);assert.deepEqual(ex,exerciseF10(m.id,seed));
  assert.ok(ex.prompt.length>30 && ex.steps.length>=3);assert.ok(ex.diagram);
  assert.equal(ex.sourceType,seed%4===0&&!m.adapted?'ORIGINAL_REFORMULADO':'ADAPTADO');
 }
});
