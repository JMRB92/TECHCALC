import test from 'node:test';
import assert from 'node:assert/strict';
import {solveProblem,createProblemData} from '../js/problem-solver.js';
import {renderResult} from '../js/calculators.js';
import {buildPrintSheet} from '../js/print.js';
import {TOOLS} from '../js/catalog.js';
import {EXAMPLE_DATA} from '../js/problem-examples.js';
import {newExercise} from '../js/exercises.js';
import {renderExerciseLearning,getExerciseTeaching} from '../js/practice-pedagogy.js';
const solve=(id,known,request=[])=>solveProblem(id,{...createProblemData(id),...known},request);
test('Ohm: ley, despeje, números sustituidos y unidades',()=>{
 const r=solve('ohm3',{U:'12',R:'6'},['I']);
 const t=r.teachingSteps.find(x=>x.output==='I');
 assert.ok(t,'No se ha calculado intensidad');
 assert.match(t.law,/U = I · R/);
 assert.match(t.isolated,/I = U \/ R/);
 assert.match(t.substitution,/12/);
 assert.match(t.substitution,/6/);
 assert.match(t.calculation,/2 A/);
 assert.match(renderResult(r),/Desarrollo matemático guiado/);
 assert.match(renderResult(r),/Sustitución numérica/);
});
test('Cilindro: despeje físico de diámetro a partir de fuerza, con cálculo intermedio de área',()=>{
 const r=solve('cilindro8',{Fadv:'438.1636836',p:'8',back:'0',spring:'50',eta:'0.85',d:'10'},['D']);
 const area=r.teachingSteps.find(x=>x.output==='A');
 const diameter=r.teachingSteps.find(x=>x.output==='D');
 assert.ok(area&&diameter,'Se necesitan ambos pasos para hallar el diámetro');
 assert.match(area.isolated,/F_avance\/η/);
 assert.match(area.substitution,/438/);
 assert.match(diameter.isolated,/√/);
 assert.ok(Math.abs(Number(r.value)-30)<0.00001,'El redondeo del dato de fuerza no es exacto');
});
test('Ejemplos de las 60 calculadoras producen una explicación sin fórmula inventada',()=>{
 assert.equal(TOOLS.length,60);
 for(const tool of TOOLS){
  const result=solve(tool.id,EXAMPLE_DATA[tool.id]);
  assert.ok(Array.isArray(result.teachingSteps),tool.id);
  for(const stage of result.teachingSteps){
   assert.ok(stage.law&&stage.isolated&&stage.substitution&&stage.calculation,tool.id+': desarrollo incompleto');
   if(!stage.hasSymbolicFormula&&!stage.hasAlgorithm)assert.match(stage.law,/no contrastada/);
  }
  assert.ok(typeof result.teachingHtml==='string',tool.id);
 }
});
test('Exportación a PDF incluye las fases de aprendizaje',()=>{
 const r=solve('ohm3',{U:'12',R:'6'});
 const t=TOOLS.find(x=>x.id==='ohm3');
 const html=buildPrintSheet(t,{U:'12',R:'6'},r,{id:3,title:'Electricidad',source:'Modelo educativo'});
 assert.match(html,/Desarrollo matemático/);
 assert.match(html,/Despeje de la incógnita/);
 assert.match(html,/12/);
});
test('No inventa fórmulas simbólicas para una conversión discreta de bases',()=>{
 const r=solve('bases',{number:'173',from:'10',to:'2'});
 assert.ok(r.teachingSteps.some(x=>x.output==='converted'));
 assert.ok(r.teachingSteps.every(x=>!x.hasSymbolicFormula));
 assert.match(r.teachingHtml,/Regla o algoritmo/);
 assert.ok(r.teachingSteps.some(x=>x.hasAlgorithm));
});
test('Raíces cuadráticas: fórmula general, sustitución y ramas min/max verificadas',()=>{
 const r=solve('raices4',{a:'2',b:'-3',c:'1'});
 const roots=r.teachingSteps.filter(x=>['x1','x2'].includes(x.output));
 assert.equal(roots.length,2);
 assert.ok(roots.every(x=>x.hasSymbolicFormula));
 assert.ok(roots.every(x=>x.formulaCheck==='Fórmula y regla de cálculo coherentes'));
});

test('ejercicio generado: enseñar fórmula y sustitución del problema',()=>{
 const ex=newExercise('ohm3',20261204);
 const explanation=renderExerciseLearning(ex);
 assert.match(explanation,/Resolución guiada del ejercicio/);
 assert.match(explanation,/Fórmula/);
 assert.match(explanation,/Sustitución/);
 assert.ok(getExerciseTeaching(ex).hasLaw);
});
test('ejercicios sin fórmula: no crear expresiones inexistentes',()=>{
 const ex={steps:['Compara las dos condiciones.','El caso correcto es B.']};
 const html=renderExerciseLearning(ex);
 assert.match(html,/Falta incorporar la fórmula general/);
 assert.doesNotMatch(html,/F = /);
});

test('unidades expresadas también en su conversión desde el enunciado',()=>{
 const r=solve('gas8',{p1:'200',p1Unit:'kPa',V1:'10',T1:'300',p2:'4',T2:'300'},['V2']);
 const stage=r.teachingSteps.find(x=>x.output==='V2');
 assert.ok(stage);
 assert.ok(stage.conversions?.some(x=>x.includes('kPa')&&x.includes('bar')));
 assert.match(r.teachingHtml,/Conversión de unidades/);
 assert.match(r.teachingHtml,/Hipótesis del modelo/);
});
