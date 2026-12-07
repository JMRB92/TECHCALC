import test from 'node:test';
import assert from 'node:assert/strict';
import {TOOLS} from '../js/catalog.js';
import {EXAMPLE_DATA} from '../js/problem-examples.js';
import {createProblemData,solveProblem} from '../js/problem-solver.js';
import {evaluateEducationalExpression,checkEducationalFormula} from '../js/math-expression-check.js';
test('parser matemático sin ejecución de código',()=>{
 const known={a:8,b:2,c:3};
 assert.equal(evaluateEducationalExpression('(a+b)/(c+2)',known),2);
 assert.equal(evaluateEducationalExpression('√(4*9)/3',{}),2);
 assert.equal(evaluateEducationalExpression('PI * 2 ^ 2',{}),4*Math.PI);
 assert.equal(evaluateEducationalExpression('1e3 / 20',{}),50);
 assert.equal(evaluateEducationalExpression('a * b / (c)',known),16/3);
 for(const invalid of ['process.exit()','window.alert(1)','constructor','2 + foo','sqrt(-1)','1/0']){
  assert.equal(evaluateEducationalExpression(invalid,known),null,invalid);
 }
 assert.equal(checkEducationalFormula('a * b',known,16).verified,true);
 assert.equal(checkEducationalFormula('a + b',known,16).verified,false);
});
test('resoluciones de 60 herramientas: no validar fórmulas inconsistentes ni inventar despejes',()=>{
 assert.equal(TOOLS.length,60);
 let all=0,validated=0,notDocumented=0,algorithmic=0;const unresolved=[];
 const metrics=[];
 for(const t of TOOLS){
  const example=EXAMPLE_DATA[t.id]??{};
  let result;
  try{result=solveProblem(t.id,{...createProblemData(t.id),...example});}
  catch(e){throw Error(t.id+': '+e.message);}
  assert.ok(Array.isArray(result.teachingSteps),t.id);
  for(const s of result.teachingSteps){
   all++;
   assert.ok(s.inputs&&s.calculation);
   if(s.hasSymbolicFormula){
    validated++;
    assert.match(s.law,/=/);
    assert.ok(!s.law.includes('pendiente'),s.output);
    assert.equal(s.formulaCheck,'Fórmula y regla de cálculo coherentes',t.id+':'+s.output);
   }else{
    if(s.hasAlgorithm){algorithmic++;assert.ok(s.isolated.length>25);}
    else{notDocumented++;unresolved.push(t.id+':'+s.output+'('+Object.keys(s.inputs).join(',')+'): '+s.formulaCheck);assert.match(s.law,/no contrastada/);assert.match(s.isolated,/pendiente/);}
    assert.doesNotMatch(s.substitution,/\bf\(/);
   }
  }
  metrics.push([t.id,result.teachingSteps.length,result.teachingSteps.filter(s=>s.hasSymbolicFormula).length]);
 }
 console.log('INFORME FORMULAS',JSON.stringify({total_steps:all,validated,algorithmic,undocumented:notDocumented,coverage:all?Math.round((validated+algorithmic)/all*1000)/10:0,perTool:metrics,unresolved}));
});
