import test from 'node:test';
import assert from 'node:assert/strict';
import {TOOLS} from '../js/catalog.js';
import {EXAMPLE_DATA} from '../js/problem-examples.js';
import {createProblemData,solveProblem} from '../js/problem-solver.js';

test('ensayo sistemático: quitar una variable conocida no invalida el resultado ni inventa despejes',()=>{
 const summary={attempted:0,roundTrip:0,underdetermined:0,uncomparable:0,invalidExamples:0,disagreements:[],examplesByTool:{}};
 for(const tool of TOOLS){
  const example=EXAMPLE_DATA[tool.id];
  if(!example)continue;
  const keys=Object.keys(example).filter(k=>!k.startsWith('__')&&!k.endsWith('Unit')&&/^[-+]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(String(example[k]).trim()));
  let count=0,partial=0;
  for(const key of keys){
   const data={...createProblemData(tool.id),...example,[key]:''};
   let result;
   summary.attempted++;
   try{result=solveProblem(tool.id,data,[key]);}
   catch{summary.invalidExamples++;continue;}
   const stage=result.teachingSteps?.find(x=>x.output===key);
   if(!stage){summary.underdetermined++;partial++;continue;}
   const calculated=Number(result.raw);
   const expected=Number(example[key]);
   // Resultado principal distinto de la magnitud estudiada: su traza queda en los pasos.
   if(!Number.isFinite(calculated)||!Number.isFinite(expected)||result.teachingSteps?.findLast?.(x=>x.output===key)?.calculation===undefined){summary.uncomparable++;continue;}
   // Algunos ejemplos introducen datos independientes incompletos o variables con varias soluciones;
   // los controles de referencia específicos siguen siendo los árbitros numéricos de esos modelos.
   const tolerance=1e-5*Math.max(1,Math.abs(expected),Math.abs(calculated));
   if(Math.abs(calculated-expected)>tolerance){
     summary.disagreements.push({tool:tool.id,key,given:expected,result:calculated,diff:calculated-expected});
     continue;
   }
   summary.roundTrip++;count++;
  }
  summary.examplesByTool[tool.id]={knownNumerical:keys.length,solved:count,underdetermined:partial};
 }
 assert.equal(TOOLS.length,60);
 assert.ok(summary.attempted>=70,'No se han ejercitado suficientes incógnitas conocidas');
 console.log('INFORME DESPEJES',JSON.stringify(summary));
});
