import test from 'node:test';
import assert from 'node:assert/strict';
import {TOOLS} from '../js/catalog.js';
import {EXAMPLE_DATA} from '../js/problem-examples.js';
import {createProblemData,solveProblem} from '../js/problem-solver.js';

test('despejes inversos: reconstruir magnitudes del conjunto de referencia consistente',()=>{
 const summary={attempted:0,roundTrip:0,underdetermined:0,invalidExamples:0,disagreements:[],examplesByTool:{}};
 for(const tool of TOOLS){
  const example=EXAMPLE_DATA[tool.id]??{};
  const form=createProblemData(tool.id);
  let base;
  try{base=solveProblem(tool.id,{...form,...example});}
  catch(e){summary.invalidExamples++;summary.examplesByTool[tool.id]={sourceError:e.message};continue;}
  const values=base.computedValues??{};
  const variables=Object.keys(form).filter(k=>!k.startsWith('__')&&!k.endsWith('Unit')&&typeof values[k]==='number'&&Number.isFinite(values[k]));
  let attempted=0,inferred=0,under=0;
  for(const key of variables){
   const data={...form,...example};
   for(const k of variables)data[k]=String(values[k]);
   data[key]='';
   summary.attempted++;attempted++;
   let result;
   try{result=solveProblem(tool.id,data,[key]);}
   catch(e){summary.underdetermined++;under++;continue;}
   const observed=result.computedValues?.[key],expected=values[key];
   if(typeof observed!=='number'||!Number.isFinite(observed)){summary.underdetermined++;under++;continue;}
   const tolerance=1e-6*Math.max(1,Math.abs(expected),Math.abs(observed));
   if(Math.abs(observed-expected)>tolerance){
    summary.disagreements.push({tool:tool.id,key,given:expected,result:observed});
    continue;
   }
   summary.roundTrip++;inferred++;
  }
  summary.examplesByTool[tool.id]={knownNumerical:variables.length,attempted,inferred,underdetermined:under};
 }
 assert.equal(TOOLS.length,60);
 assert.ok(summary.attempted>=80,'No se han ensayado suficientes incógnitas');
 assert.deepEqual(summary.disagreements,[],'Los despejes deben reconstruir datos de referencia consistentes');
 console.log('INFORME DESPEJES',JSON.stringify(summary));
});
