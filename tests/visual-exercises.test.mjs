import {test} from 'node:test';
import assert from 'node:assert/strict';
import {newExercise} from '../js/exercises.js';
import {renderExerciseVisual} from '../js/exercise-visuals.js';
for(const type of ['puertas','palanca5','hierro5']){
 test(`Ilustración adaptativa y accesible: ${type}`,()=>{
  for(let seed=1;seed<=30;seed++){
   const ex=newExercise(type,seed),svg=renderExerciseVisual(ex);
   assert.ok(svg.includes('<svg')&&svg.includes('</svg>'));
   assert.ok(svg.includes('role="img"')&&svg.includes('aria-label='));
   assert.ok(svg.includes('esquem')||svg.includes('puerta')||svg.includes('palanca'));
   assert.ok(!svg.includes('NaN')&&!svg.includes('Infinity'));
   assert.ok(svg.includes('<figcaption>'));
   if(type==='puertas') assert.ok(svg.includes('F=?')&&!svg.includes(`F=${ex.answer}`),'La respuesta no debe revelarse en el esquema');
  }
 });
}
test('Los ejercicios antes sin figura ahora tienen ilustración conceptual no literal',()=>{
 const svg=renderExerciseVisual(newExercise('ohm3',8));
 assert.match(svg,/conceptual-z/);assert.match(svg,/role="img"/);assert.match(svg,/No está a escala/);
 assert.equal(renderExerciseVisual({diagram:{kind:'desconocido'}}),'');
});
test('Metadatos fuera de rango no producen SVG',()=>{
 assert.equal(renderExerciseVisual({diagram:{kind:'lever',a:50,b:30,c:42}}),'');
 assert.equal(renderExerciseVisual({diagram:{kind:'fe-c',c:20,ca:.022,ce:.76}}),'');
 assert.equal(renderExerciseVisual({diagram:{kind:'gate',gate:'Y',a:2,b:0}}),'');
});
