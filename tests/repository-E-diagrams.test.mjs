import {test} from 'node:test';
import assert from 'node:assert/strict';
import {newExercise} from '../js/exercises.js';
import {renderExerciseVisual} from '../js/exercise-visuals.js';
import {renderRepositoryEIllustration} from '../js/exercise-visuals-e.js';
const ids=['b7-rpm','b7-torque','b7-planet-carrier','b7-planet-geometry','b8-single-force-ideal','b8-double-return','b9-elongation','b9-young','b9-resilience'];
test('Los nueve diagramas representativos preservan esquema, a11y y valores de referencia',()=>{
 for(const id of ids)for(let seed=0;seed<32;seed++){
  const ex=newExercise('libro-e-'+id,seed);const svg=renderExerciseVisual(ex);
  assert.ok(svg.includes('<svg')&&svg.includes('</svg>')&&svg.includes('role="img"')&&svg.includes('<figcaption>'),id);
  assert.ok(!/(NaN|Infinity|undefined|<script)/.test(svg),id+' '+seed);
  assert.ok(!svg.includes(' = '+String(ex.answer)+' '),id+' revela la respuesta');
 }
});
test('B7 planetario: incompatibilidad geométrica descrita y nunca representada como plano de fabricación',()=>{
 const s=renderExerciseVisual(newExercise('libro-e-b7-planet-carrier',4));
 assert.match(s,/incompatibles con montaje coaxial estándar/);
 assert.match(s,/NO una geometría de engrane/);
});
test('B8: esquema doble incluye vástago; simple incluye muelle; presión manométrica especificada',()=>{
 const s=renderExerciseVisual(newExercise('libro-e-b8-single-force-real',4)), d=renderExerciseVisual(newExercise('libro-e-b8-double-return',4));
 assert.match(s,/Muelle = 50 N/);assert.match(s,/p_man = 8 bar/);
 assert.match(d,/d = 10 mm/);assert.match(d,/presión ABSOLUTA/);
});
test('B9: la gráfica solo representa tramo proporcional medido y no inventa curva plástica',()=>{
 const s=renderExerciseVisual(newExercise('libro-e-b9-young',4));
 assert.match(s,/Q \(ε=0,01; σ=82,5 MPa\)/);
 assert.match(s,/NO se ha reconstruido con puntos supuestos/);
});
test('Entrada inválida: gráficos vacíos y sin excepciones',()=>{
 assert.equal(renderRepositoryEIllustration({kind:'cylinder-e',diam:30,rod:40,stroke:50,pressure:8,cycles:8,spring:50}), '');
 assert.equal(renderRepositoryEIllustration({kind:'belt-e',d1:0,d2:30,n1:3000,eta:.8}), '');
 assert.equal(renderRepositoryEIllustration({kind:'epicyclic-e',ring:42,sun:21,sat:12,drive:'bad'}), '');
 assert.equal(renderRepositoryEIllustration({kind:'stress-strain-e',epsQ:.01,sigQ:82.5,maxSigma:-1,convYield:118.5,d0:12.8}), '');
});
