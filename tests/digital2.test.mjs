import test from 'node:test';
import assert from 'node:assert/strict';
import {BLOCKS,TOOLS,SECTIONS} from '../js/catalog.js';
import {DEFAULTS,calculate,renderCalculatorForm} from '../js/calculators.js';
import {TYPES,newExercise,checkAnswer} from '../js/exercises.js';
import {bit,bcd,encoder,decoder,sevenSegments,BOOK_SEGMENTS,STANDARD_SEGMENTS,multiplexer,demultiplexer,halfAdder,fullAdder,halfSubtractor,fullSubtractor,arithmetic,compareBinary,rsLatch,flipFlop,simulateWave,counter,shiftRegister,binary} from '../js/digital2.js';
const book=['1111110','0110000','1101101','1111001','0110011','1011011','0011111','1110000','1111111','1110011'];
test('El catálogo tiene 13 bloques y 7 herramientas reales del bloque 2 con teoría',()=>{
 assert.equal(BLOCKS.length,13);assert.equal(TOOLS.filter(t=>t.block===2).length,7);assert.equal(TOOLS.length,16);assert.ok(SECTIONS[2].length>=9);
});
test('BCD y codificador 10→4 para todas las entradas originales',()=>{
 for(let n=0;n<=9;n++){assert.equal(bcd(n),binary(n,4));assert.equal(encoder(n).code,bcd(n));assert.equal(decoder(bcd(n)).digit,n);assert.equal(decoder(bcd(n)).outputs.reduce((a,b)=>a+b,0),1);}
 assert.throws(()=>bcd('12'),/dígito/);assert.throws(()=>encoder('-1'),/entrada/);
 for(let n=10;n<16;n++)assert.throws(()=>decoder(binary(n,4)),/no pertenece/);
});
test('Los diez patrones a–g del volumen I, incluida la variante del 6 y el 9',()=>{
 assert.deepEqual(BOOK_SEGMENTS,book);
 for(let i=0;i<10;i++){const v=sevenSegments(binary(i,4));assert.equal(v.illuminated,book[i]);assert.equal(v.signals,book[i]);const low=sevenSegments(binary(i,4),{active:'bajo'});assert.equal(low.signals,[...book[i]].map(c=>c==='1'?'0':'1').join(''));}
 assert.equal(STANDARD_SEGMENTS[6],'1011111');assert.equal(STANDARD_SEGMENTS[9],'1111011');
});
test('Multiplexores 2→1 y 4→1 y demultiplexores en todos los selectores',()=>{
 for(const n of [2,4])for(let mask=0;mask<2**n;mask++){
   const ins=Array.from({length:n},(_,i)=>(mask>>i)&1);
   for(let s=0;s<n;s++)assert.equal(multiplexer(ins,s).output,ins[s]);
 }
 for(const n of [2,4])for(let s=0;s<n;s++)for(let val=0;val<2;val++){
  const r=demultiplexer(val,s,n);assert.deepEqual(r.outputs,Array.from({length:n},(_,i)=>i===s?val:0));
 }
 assert.throws(()=>multiplexer([0,1],2),/Selector/);assert.throws(()=>demultiplexer(2,0),/0 o 1/);
});
test('Semisumadores, sumadores completos, semirrestadores y restadores completos',()=>{
 for(let a=0;a<2;a++)for(let b=0;b<2;b++){
   assert.equal(halfAdder(a,b).sum,(a+b)%2);assert.equal(halfAdder(a,b).carry,Math.floor((a+b)/2));
   assert.equal(halfSubtractor(a,b).difference,((a-b)%2+2)%2);assert.equal(halfSubtractor(a,b).borrow,Number(a<b));
   for(let cin=0;cin<2;cin++){
     const add=fullAdder(a,b,cin),sub=fullSubtractor(a,b,cin);
     assert.equal(add.sum,(a+b+cin)%2);assert.equal(add.carry,Math.floor((a+b+cin)/2));
     assert.equal(sub.difference,((a-b-cin)%2+2)%2);assert.equal(sub.borrow,Number(a<b+cin));
   }
 }
});
test('Aritmética sin signo exhaustiva hasta cuatro bits: resultados, acarreos y préstamos',()=>{
 for(let width=1;width<=4;width++)for(let a=0;a<2**width;a++)for(let b=0;b<2**width;b++)for(let carry=0;carry<2;carry++){
    const sum=arithmetic(binary(a,width),binary(b,width),{operation:'sumar',width,carryIn:carry});
    const sub=arithmetic(binary(a,width),binary(b,width),{operation:'restar',width,carryIn:carry});
    assert.equal(parseInt(sum.extended,2),a+b+carry);
    assert.equal(sum.carryOut,Number(a+b+carry>=2**width));
    assert.equal(sub.value,((a-b-carry)%(2**width)+2**width)%(2**width));
    assert.equal(Number(sub.borrowOut),Number(a<b+carry));
 }
 const original=arithmetic('10001','11011',{operation:'sumar',width:5});assert.equal(original.extended,'101100');
 const bookSub=arithmetic('111001','100011',{operation:'restar',width:6});assert.equal(bookSub.bits,'010110');
 assert.throws(()=>arithmetic('1020','0001',{width:4}),/binarias/);
});
test('Comparadores de un bit y de 1 a 8 bits sin signo',()=>{
 for(let width=1;width<=8;width++){
   const cap=2**width-1;for(const a of [0,Math.floor(cap/2),cap])for(const b of [0,Math.ceil(cap/2),cap]){
     const r=compareBinary(binary(a,width),binary(b,width),width);
     assert.deepEqual([r.gt,r.eq,r.lt],[Number(a>b),Number(a===b),Number(a<b)]);
   }
 }
});
test('RS NOR activo alto y RS NAND activo bajo en cada combinación',()=>{
 for(const q of [0,1]){
  assert.deepEqual([rsLatch('NOR',0,0,q).q,rsLatch('NOR',0,1,q).q,rsLatch('NOR',1,0,q).q,rsLatch('NOR',1,1,q).q],[q,0,1,null]);
  assert.deepEqual([rsLatch('NAND',0,0,q).q,rsLatch('NAND',0,1,q).q,rsLatch('NAND',1,0,q).q,rsLatch('NAND',1,1,q).q],[null,1,0,q]);
 }
});
test('Biestables D, T y JK, flancos y memoria',()=>{
 for(let q=0;q<2;q++)for(let a=0;a<2;a++)for(let b=0;b<2;b++){
   assert.equal(flipFlop({type:'D',q,a,event:'subida'}).q,a);
   assert.equal(flipFlop({type:'T',q,a,event:'subida'}).q,q^a);
   assert.equal(flipFlop({type:'JK',q,a,b,event:'subida'}).q,a===0&&b===0?q:a===0&&b===1?0:a===1&&b===0?1:1-q);
   assert.equal(flipFlop({type:'JK',q,a,b,event:'bajada',trigger:'subida'}).q,q);
 }
});
test('Cronogramas discretos: D en flancos y RS con estado prohibido y recuperación',()=>{
 let d=simulateWave({type:'D',clock:'010101',A:'110011',initialQ:0,previousClock:0,trigger:'subida'});
 assert.deepEqual(d.rows.map(r=>r.clockEvent),['ninguno','subida','bajada','subida','bajada','subida']);
 assert.deepEqual(d.rows.map(r=>r.q),[0,1,1,0,0,1]);
 let rs=simulateWave({type:'NOR',S:'10000',R:'00110',initialQ:0});assert.deepEqual(rs.rows.map(r=>r.q),[1,1,0,0,0]);
 let invalid=simulateWave({type:'NAND',S:'100',R:'101',initialQ:1});assert.deepEqual(invalid.rows.map(r=>r.q),[1,null,1]);
 assert.throws(()=>simulateWave({type:'D',clock:'0101',A:'101'}),/mismo número/);
});
test('Contadores módulo 2–256, recuperación al superar el módulo, registros desplazados',()=>{
 assert.deepEqual(counter({bits:4,steps:17}).rows.map(r=>r.value).slice(-3),[15,0,1]);
 assert.equal(counter({bits:4,initial:8,modulo:10,steps:3}).final,1);
 assert.equal(counter({bits:4,initial:0,modulo:10,direction:'descendente',steps:1}).final,9);
 assert.equal(shiftRegister({bits:4,initial:'0000',input:'1011'}).final,'1101');
 assert.equal(shiftRegister({bits:4,initial:'0000',input:'1011',direction:'izquierda'}).final,'1011');
 assert.throws(()=>counter({bits:4,modulo:17}),/módulo/);
});
test('Integración completa del Bloque 2: formularios, cálculos, soluciones y advertencias',()=>{
 for(const tool of TOOLS.filter(t=>t.block===2)){
   const html=renderCalculatorForm(tool.id,DEFAULTS[tool.id]);assert.match(html,/Calcular y explicar/);
   const r=calculate(tool.id,structuredClone(DEFAULTS[tool.id]));assert.ok(r.value!==undefined,tool.id);assert.ok(r.steps.length>=2,tool.id);assert.ok(r.formula,tool.id);
 }
 const forbidden=calculate('biestables',{...DEFAULTS.biestables,type:'NAND',S:'0',R:'0'});assert.match(forbidden.value,/prohibido/i);assert.match(forbidden.warning,/prohibida/i);
 const wrongBCD={...DEFAULTS.bcd,code:'1010'};assert.throws(()=>calculate('bcd',wrongBCD),/no pertenece/);
});
test('Generación determinista, autocorrección y dificultad de los ejercicios del bloque 2',()=>{
 for(const t of TYPES.filter(t=>t.block===2))for(let seed=1;seed<=80;seed++){
  const ex=newExercise(t.id,seed),replay=newExercise(t.id,seed);
  assert.deepEqual(ex,replay);assert.ok(ex.steps.length>=2);assert.equal(checkAnswer(ex,String(ex.answer)).correct,true);
  const bad=ex.answer==='X'?'0':ex.answer==='0'?'1':'000000000000';
  if(bad!==ex.answer)assert.equal(checkAnswer(ex,bad).correct,false);
 }
});
