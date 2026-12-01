import test from 'node:test';
import assert from 'node:assert/strict';
import {repositoryExercise} from '../js/repository-exercises.js';
import {COTEJO_CC_TIPOS,originalCCOracle,familyCCForKind,renderCotejoCC,printCotejoCC} from '../js/cotejo-cc-consolidado.js';
import {checkAnswer} from '../js/exercises.js';
import {buildExercisePrintSheet} from '../js/print.js';
import {esc} from '../js/view.js';

// Datos fijados por lectura directa del volumen I: serie pp73-74,
// paralelo pp75-76, mixta pp76-77; sin reutilizar fórmulas del generador.
const names=['serie-r','serie-i','serie-u','serie-q','serie-p','paralelo-r','paralelo-i','paralelo-rama','paralelo-p','mixto-r','mixto-i','mixto-u'];
const expected=[10,1.2,6,4320,14.4,2,12,2.4,288,24,1,20];
test('Los 12 subapartados originales coinciden con la operación independiente de las hojas 37–39',()=>{
 assert.equal(COTEJO_CC_TIPOS.length,12);
 for(let i=0;i<names.length;i++){
  const kind='libro-'+names[i],ex=repositoryExercise(kind,0);
  assert.equal(ex.kind,kind);
  assert.equal(ex.sourceType,'ORIGINAL_REFORMULADO');
  assert.ok(Math.abs(Number(ex.answer)-expected[i])<=1e-10*Math.max(1,Math.abs(expected[i])),kind);
  assert.equal(Number(originalCCOracle(kind)),expected[i],kind);
  assert.equal(checkAnswer(ex,String(expected[i])).correct,true,kind);
  assert.ok(familyCCForKind(kind).printed);
 }
});
test('Las 12 respuestas originales también se reproducen con semillas originales posteriores',()=>{
 for(const name of names){const kind='libro-'+name;for(const seed of [0,4,8,12,16,20]){
  const ex=repositoryExercise(kind,seed);
  assert.ok(Math.abs(Number(ex.answer)-Number(originalCCOracle(kind)))<=1e-10*Math.max(1,Math.abs(Number(originalCCOracle(kind)))),kind+' '+seed);
 }}
});
test('Variantes de los tres problemas no reciben respuestas del libro',()=>{
 for(const name of names){const kind='libro-'+name;
  for(const seed of [1,2,3,5,6,7]){
   const ex=repositoryExercise(kind,seed);
   assert.equal(ex.sourceType,'ADAPTADO');
   const visible=renderCotejoCC(ex,esc,true),printed=printCotejoCC(ex,esc);
   assert.match(visible,/no se aplican los resultados originales/);
   assert.match(printed,/no son aplicables/);
   assert.doesNotMatch(printed,/<th scope="row">Resistencia equivalente<\/th>/);
  }
 }
});
test('La solución de la fuente se oculta antes de autorización y se imprime solo tras revelación',()=>{
 for(const name of names){const ex=repositoryExercise('libro-'+name,0);
  const hidden=renderCotejoCC(ex,esc,false);
  const shown=renderCotejoCC(ex,esc,true);
  assert.match(hidden,/Resultados ocultos/);
  assert.doesNotMatch(hidden,/<tbody>/);
  assert.match(shown,/<tbody>/);
  const sheet=buildExercisePrintSheet(ex,{reveal:false});
  assert.doesNotMatch(sheet,/Cotejo numérico con la fuente/);
  const reveal=buildExercisePrintSheet(ex,{reveal:true});
  assert.match(reveal,/Cotejo numérico con la fuente/);
  assert.match(reveal,/<tbody>/);
 }
});
test('Comprobación de Kirchhoff y de conservación de potencia con datos originales',()=>{
 // Las tres ramas en paralelo soportan los mismos 24 V.
 const i1=24/5,i2=24/10,i3=24/5;
 assert.equal(i1+i2+i3,12);
 assert.equal(24*(i1+i2+i3),i1*i1*5+i2*i2*10+i3*i3*5);
 // Malla de la red mixta: R1+(100||25)+R4=24 ohm.
 const branch=1/(1/100+1/25),total=1+branch+3;
 assert.equal(branch,20);assert.equal(total,24);
 const current=24/total;assert.equal(current,1);
 assert.equal(current*1+current*branch+current*3,24);
 assert.equal(current*branch/100+current*branch/25,current);
});
test('No se asignan falsamente referencias a ejercicios ajenos',()=>{
 assert.equal(originalCCOracle('libro-rs-nor'),null);
 assert.equal(renderCotejoCC({kind:'libro-rs-nor',seed:0},esc,true),'');
 assert.equal(printCotejoCC({kind:'otro',seed:0},esc),'');
});
