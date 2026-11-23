import test from 'node:test';
import assert from 'node:assert/strict';
import {hardness,tensile} from '../js/blocks8to13.js';

test('Vickers no depende de campo Brinell oculto',()=>{
  const r=hardness({mode:'vickers',F:'294.3',d:'0.5',D:''});
  assert.equal(r.unit,'HV (aprox.)');assert.ok(Math.abs(r.raw-222.6)<1);
});
test('Tracción fuera del límite elástico no es solución válida',()=>{
 const r=tensile({F:'1000',L:'300',d:'45',E:'207',limit:'250'});
 assert.equal(r.validity,'invalid');assert.ok(Number.isFinite(r.raw));
});
test('Tracción dentro de régimen elástico se mantiene válida',()=>{
 const r=tensile({F:'10',L:'300',d:'45',E:'207',limit:'250'});
 assert.equal(r.validity,'valid');
});
