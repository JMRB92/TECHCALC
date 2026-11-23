import test from 'node:test';import assert from 'node:assert/strict';
import {parseBoolean,truthTable,canonical,compareBoolean,minimizeBoolean,grayMap,gateValue,countEdges} from '../js/logic.js';
test('Tabla OR y formas canónicas del ejercicio original',()=>{const t=truthTable('A+B');assert.deepEqual(t.rows.map(r=>r.output),[0,1,1,1]);assert.deepEqual(canonical(t).ones,[1,2,3]);});
test('Tabla XOR y negación posfija',()=>{assert.deepEqual(truthTable('A^B').rows.map(x=>x.output),[0,1,1,0]);assert.deepEqual(truthTable("A'·B").rows.map(x=>x.output),[0,1,0,0]);});
test('Prioridad, concatenación, paréntesis y De Morgan',()=>{assert.equal(compareBoolean('A(B+C)','A·B+A·C').equivalent,true);assert.equal(compareBoolean('!(A·B)','!A+!B').equivalent,true);assert.equal(compareBoolean('A+B','A·B').equivalent,false);});
test('Ninguna expresión se ejecuta como JavaScript',()=>{for(const invalid of ['A||process.exit()','A;alert(1)','A B+',''])assert.throws(()=>parseBoolean(invalid));});
test('Mapas Gray con todos los minterminos una sola vez',()=>{for(const n of [2,3,4]){const m=grayMap(n,[],[]);assert.deepEqual(m.rows.flat().map(x=>x.index).sort((a,b)=>a-b),[...Array(2**n).keys()]);}});
test('Karnaugh ejemplo Σm(1,3,5,7) simplifica a C',()=>{const r=minimizeBoolean(3,[1,3,5,7]);assert.equal(r.expression,'C');});
test('Karnaugh constantes y estados indiferentes',()=>{assert.equal(minimizeBoolean(2,[]).expression,'0');assert.equal(minimizeBoolean(2,[0,1,2,3]).expression,'1');assert.equal(minimizeBoolean(2,[1],[3]).expression,'B');assert.throws(()=>minimizeBoolean(2,[1],[1]));});
test('Minimización conserva todos los estados definidos en 4 variables',()=>{
 let seed=123456;for(let t=0;t<400;t++){const ones=[],dcs=[],zeros=[];for(let i=0;i<16;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const x=seed%9;if(x<4)ones.push(i);else if(x<6)dcs.push(i);else zeros.push(i);}
 const s=minimizeBoolean(4,ones,dcs);const table=truthTable(s.expression,['A','B','C','D']);for(const i of ones)assert.equal(table.rows[i].output,1,`Caso ${t}, mintermino ${i}`);for(const i of zeros)assert.equal(table.rows[i].output,0,`Caso ${t}, cero ${i}`);
 }
});
test('Puertas universales y conteo de flancos',()=>{assert.equal(gateValue('NAND',1,1),0);assert.equal(gateValue('NOR',0,0),1);assert.equal(gateValue('XOR',1,0),1);assert.deepEqual(countEdges('0011010'),{rise:2,fall:2});assert.throws(()=>countEdges('10102'));});
