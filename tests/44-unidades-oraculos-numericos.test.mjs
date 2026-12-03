// Referencias originales: un oráculo matemático independiente por cada una de
// las 44 unidades agrupadas. No se copian páginas ni enunciados literales.
import test from 'node:test';
import assert from 'node:assert/strict';
import {TYPES,newExercise} from '../js/exercises.js';
const root=Math.sqrt,pi=Math.PI,A30=pi*.03**2/4,A45=pi*45**2/4;
const witnesses=[
 ['libro-or',1,'I','1','0111'],['libro-and',1,'I','2','0001'],
 ['libro-not',1,'I','7','10'],['libro-nor',1,'I','8','1000'],
 ['libro-nand',1,'I','9','1110'],['libro-xor',1,'I','10','0110'],
 ['libro-xnor',1,'I','11','1001'],
 ['libro-mux2',2,'I','6','1'],['libro-mux4',2,'I','7','1'],
 ['libro-suma',2,'I','8',(0b010001+0b011011).toString(2)],
 ['libro-sumador-s',2,'I','10','1'],
 ['libro-bcd',2,'I','3',(9).toString(2).padStart(4,'0')],
 ['libro-segmentos',2,'I','4','1111011'],['libro-rs-nor',2,'I','1','1'],
 ['libro-serie-r',3,'I','1',4+5+1],
 ['libro-paralelo-r',3,'I','2',1/(1/5+1/10+1/5)],
 ['libro-mixto-r',3,'I','3',1+1/(1/100+1/25)+3],
 ['libro-d-fem',4,'I','1',2*.006*700*1500/(60*2)],
 ['libro-d-pabs',4,'I','2',230*15],
 ['libro-d-corriente-n',4,'I','3',(220-215)/(.2+.1)],
 ['libro-d-raiz13',4,'I','13',(150-root(150**2-4*.3*2400))/(2*.3)],
 ['libro-d-liq-10',5,'I','4',1200+(1170-1200)*(10/20)],
 ['libro-d-cem20',5,'I','20',100*(1.2-.77)/(6.67-.77)],
 ['libro-d-cem21',5,'I','21',100*(4.30-2.11)/(6.67-2.11)],
 ['libro-d-tiempo-inicio',6,'I','2',1.58],
 ['libro-d-familia',6,'I','1','PERLITA'],
 ['libro-e-b7-ratio',7,'II','3',30/10],
 ['libro-e-b7-planet-carrier',7,'II','17',4000*42/(42+21)],
 ['libro-e-b8-single-force-ideal',8,'II','1',8e5*A30-50],
 ['libro-e-b8-double-advance',8,'II','2',8e5*A30],
 ['libro-e-b9-area',9,'II','2',A45],
 ['libro-e-b9-young',9,'II','6',82.5/.01],
 ['libro-f-b10-uni-luz',10,'II','1','ENCENDIDA'],
 ['libro-f-b10-bipolar-polos',10,'II','2',2],
 ['libro-f-b10-toma-independiente',10,'II','3','SI'],
 ['libro-f-b10-dos-mandos',10,'II','4',2],
 ['libro-f-b10-tres-mandos',10,'II','5',3],
 ['libro-f-b11-k-min',11,'II','10',-34],
 ['libro-f-b11-bloques-serie',11,'II','12',2*3],
 ['libro-f-b12-prony-peso',12,'II','19',.87*9.81],
 ['libro-f-b12-bomba-foco-caliente',12,'II','4',1000+300-80],
 ['libro-f-b13-r-resistencia',13,'II','2',10],
 ['libro-f-b13-rl-impedancia',13,'II','3',root(10**2+10**2)],
 ['libro-f-b13-rc-impedancia',13,'II','4',root(10**2+10**2)]
];
test('44 grupos documentales: muestra independiente, sin atribuir adaptaciones al original',()=>{
 assert.equal(witnesses.length,44);
 const documented=TYPES.filter(t=>t.sourcePage);
 const groups=new Map();
 for(const t of documented){
  const m=t.sourcePage.match(/^Volumen (I|II) · p\. (\d+) \(PDF, hoja (\d+)\) · problema (.+)$/);
  assert.ok(m,'Referencia inconsistente '+t.id);
  const k=[t.block,m[1],m[4]].join('|');
  const list=groups.get(k)??[];list.push(t.id);groups.set(k,list);
 }
 assert.equal(groups.size,44);
 const seen=new Set();let original=0,adapted=0;
 for(const [id,block,volume,problem,expected] of witnesses){
  const k=[block,volume,problem].join('|');
  assert.ok(groups.has(k),'Grupo original inexistente: '+k);
  assert.ok(groups.get(k).includes(id),'Modalidad desasociada: '+id);
  assert.ok(!seen.has(k),'Repetición de problema: '+k);
  seen.add(k);
  const ex=newExercise(id,0);
  assert.ok(['ORIGINAL_REFORMULADO','ADAPTADO'].includes(ex.sourceType),'Procedencia no explicitada: '+id);
  assert.ok(ex.sourcePage,'Documento sin referencia: '+id);
  if(ex.sourceType==='ORIGINAL_REFORMULADO')original++;else adapted++;
  if(typeof expected==='number'){
   assert.equal(typeof ex.answer,'number',id);
   const abs=Math.abs(ex.answer-expected),scale=Math.max(1,Math.abs(expected));
   assert.ok(abs<=1e-8*scale,id+': resultado '+ex.answer+' incompatible con '+expected);
  }else assert.equal(String(ex.answer),expected,id+': oráculo textual');
 }
 assert.equal(seen.size,groups.size);
 assert.equal(original,34,'Casos con datos originales cotejables');
 assert.equal(adapted,10,'No atribuir al libro los datos originales de adaptaciones');
});
