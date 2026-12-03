import test from 'node:test';
import assert from 'node:assert/strict';
import {TOOLS} from '../js/catalog.js';
import {supportsProblemMode,createProblemData,createProblemExample,checkProblemField,getProblemFieldErrors,renderProblemForm,solveProblem} from '../js/problem-solver.js';

const table='500;6;350\n600;8;800';
const data={
 bases:{number:'173',from:'10',to:'2'},
 boolean:{expr:'A(B+C)',A:'1',B:'1',C:'0'},
 karnaugh:{n:'3',ones:'1,3,5,7'},
 gates:{__variant:'NAND',A:'1',B:'1'},
 redes:{script:'T1 = NAND(A,B)\nF = NAND(T1,C)',A:'1',B:'1',C:'0'},
 bcd:{digit:'6'},
 selectores:{__variant:'mux4',S:'2',I2:'1'},
 'aritmetica-digital':{__variant:'sumar',A:'17',B:'27',Cin:'0',width:'5'},
 comparadores:{A:'11',B:'9',width:'4'},
 biestables:{__variant:'JK',Q:'0',A:'1',B:'1',E:'1'},
 cronogramas:{__variant:'D_up',Q0:'0',clock:'01010101',prevClock:'0',A:'11111111'},
 contadores:{__variant:'asc',width:'4',M:'16',Q0:'3',steps:'5'},
 ohm3:{U:'12',R:'6',t:'10'},
 resistencias3:{__variant:'serie',R1:'10',R2:'20',R3:'30',U:'24'},
 nudos3:{circuit:'R 1 0 10\nI 0 1 2'},
 mallas3:{R1:'10',R2:'15',Rc:'5',E1:'12',E2:'6'},
 equivalentes3:{__variant:'estrella',Ra:'3',Rb:'6',Rc:'9'},
 motorcc4:{__variant:'derivacion',U:'230',I:'20',Rf:'230',Ra:'0.6',brush:'2'},
 arranque4:{U:'230',brush:'2',I:'50',R:'0.6'},
 rendimiento4:{U:'230',I:'20',Pfield:'0',M:'20',n:'1200'},
 equilibrio4:{M0:'80',km:'0.03',L0:'20',kl:'0.01'},
 raices4:{a:'0.3',b:'-150',c:'2400'},
 palanca5:{a:'20',b:'70',c:'40',mass:'10'},
 diagrama5:{table:'0;1200;1200\n20;1170;1080\n40;1115;1005',C:'10',T:'1150'},
 hierro5:{__variant:'libro',C:'0.4'},
 enfriamiento5:{table:'0;900\n10;820\n20;740'},
 ttt6:{table,T:'550'},
 estancia6:{table,T:'550',hold:'100'},
 tratamientos6:{__variant:'temple',material:'Acero al carbono',T:'850',time:'1800'},
 tiempo6:{t:'100'},
 poleas:{n1:'1200',D1:'100',D2:'250'},
 engranajes:{n1:'1200',Z1:'20',n2:'400'},
 trenes:{__variant:'2',n0:'1200',Za1:'20',Zb1:'60',Za2:'15',Zb2:'45'},
 potencia:{__variant:'par',M:'10',n:'1200'},
 gas8:{p1:'2',V1:'10',T1:'300',p2:'4',T2:'300'},
 cilindro8:{D:'30',d:'10',stroke:'50',p:'8',back:'0',spring:'50',eta:'0.85'},
 caudal8:{Q:'12',A:'100',dp:'5',eta:'0.8'},
 valvulas8:{__variant:'OR',A:'1',B:'0'},
 secuencia8:{sequence:'A+ B+ B- A-'},
 traccion9:{F:'10',d:'20',E:'200',L:'1000'},
 dimension9:{F:'10',d:'20',E:'200',L:'1000'},
 dureza9:{__variant:'brinell',F:'2942',D:'10',d:'4'},
 curva9:{__variant:'tabla',table:'0;0\n0.0005;100\n0.001;200'},
 consumo10:{U:'230',I:'10',fp:'0.8',h:'2'},
 caida10:{rho:'0.017',L:'10',I:'18',A:'6',U:'230'},
 seccion10:{rho:'0.017',L:'10',I:'18',drop:'1.02',U:'230'},
 interruptores10:{__variant:'XOR',A:'1',B:'0'},
 bloques11:{__variant:'serie',G1:'2',G2:'3',G3:'4'},
 lazo11:{__variant:'negativa',G:'3',H:'0.2'},
 routh11:{__variant:'cubico',a:'2',b:'7',c:'3',d:'1.8'},
 error11:{K:'4',H:'1'},
 primera12:{Q:'2600',W:'900'},
 carnot12:{Th:'298.15',Tc:'263.15'},
 frigorifica12:{Qh:'2600',Qc:'1600',W:'1000'},
 motor12:{__variant:'4',N:'4',D:'80',stroke:'90',rpm:'3000',pm:'8',eta:'1'},
 onda13:{f:'50',Vmax:'311.12698',phi:'0',t:'0.005'},
 rlc13:{__variant:'RL',U:'230',f:'50',R:'20',L:'100'},
 trifasica13:{U:'380',I:'11.3123',fp:'0.83'},
 asincrono13:{f:'50',poles:'2',n:'2850'},
 transformador13:{U1:'230',N1:'1000',N2:'100',P1:'1000',eta:'0.95'}
};
test('inventario: 60 herramientas con modo multivariable y ejemplo representativo',()=>{
 assert.equal(TOOLS.length,60);
 assert.deepEqual(TOOLS.map(x=>x.id).sort(),Object.keys(data).sort());
});
for(const {id} of TOOLS){
 test('problema multivariable: '+id,()=>{
  assert.equal(supportsProblemMode(id),true);
  const initial=createProblemData(id);
  assert.ok(initial&&typeof initial==='object');
  const html=renderProblemForm(id,{...initial,...data[id]});
  assert.match(html,/data-problem-field/);
  const result=solveProblem(id,{...initial,...data[id]});
  assert.ok(result.value&&result.formula&&Array.isArray(result.steps));
  assert.ok(result.extra.includes('Magnitudes del problema'));
 });
}
const resolve=(id,known,request)=>solveProblem(id,{...createProblemData(id),...known},[request]);
const close=(a,b)=>assert.ok(Math.abs(Number(a)-b)<=1e-7*Math.max(1,Math.abs(b)),String(a)+' != '+b);
test('Ohm resuelve todos los despejes de las tres variables',()=>{
 close(resolve('ohm3',{U:'12',I:'2'},'R').value,6);
 close(resolve('ohm3',{R:'6',I:'2'},'U').value,12);
 close(resolve('ohm3',{R:'6',U:'12'},'I').value,2);
});
test('aritmética binaria suma y resta deshace correctamente operandos',()=>{
 close(resolve('aritmetica-digital',{__variant:'sumar',Y:'44',B:'27',Cin:'0',width:'6'},'A').value,17);
 close(resolve('aritmetica-digital',{__variant:'restar',A:'27',Y:'10',Cin:'0',width:'6'},'B').value,17);
});
test('contadores módulo 16 invierten el estado inicial, no deducen vueltas',()=>{
 close(resolve('contadores',{__variant:'asc',M:'16',Qf:'8',steps:'5'},'Q0').value,3);
 const partial=resolve('contadores',{__variant:'asc',M:'16',Q0:'3',Qf:'8'},'steps');
 assert.match(partial.warning,/parcial/);
});
test('RLC serie conserva signo de Q capacitivo y reconoce ausencia de C',()=>{
 const r=resolve('rlc13',{__variant:'RC',U:'230',f:'50',R:'20',C:'100'},'Q');
 assert.ok(Number(r.value)<0);
 assert.throws(()=>resolve('rlc13',{__variant:'RLC',C:'0'},'Z'),/mayor que cero/);
});
test('condiciones físicas: no inventar fracciones, polos ni valores del libro',()=>{
 assert.throws(()=>resolve('palanca5',{a:'70',b:'20',c:'40'},'fa'),/Cα/);
 assert.throws(()=>resolve('hierro5',{C:'3'},'pearl'),/fuera/);
 assert.throws(()=>resolve('bcd',{code:'1010'},'digit'),/BCD/);
 assert.throws(()=>resolve('contadores',{__variant:'asc',width:'3',M:'16'},'Qf'),/módulo/);
});
test('lógica no deduce entradas si existen varias soluciones',()=>{
 const r=resolve('gates',{__variant:'OR',A:'1',Y:'1'},'B');
 assert.match(r.extra,/Sin determinar/);
 const xor=resolve('gates',{__variant:'XOR',A:'1',Y:'0'},'B');
 close(xor.value,1);
});
test('trenes entre uno y ocho engranes sin escoger un único tipo',()=>{
 for(let stages=1;stages<=8;stages++){
  const input={__variant:String(stages),n0:'1200'};
  for(let i=1;i<=stages;i++){input['Za'+i]='20';input['Zb'+i]='40';}
  close(resolve('trenes',input,'n'+stages).value,1200/2**stages);
 }
});
test('historial y formularios: HTML escapado y varias incógnitas',()=>{
 const html=renderProblemForm('bases',{number:'"><script>',from:'10',to:'2'},['converted']);
 assert.match(html,/&lt;script&gt;/);
 assert.match(html,/checked/);
});

test('cilindro: desde fuerza conocida se obtiene diámetro de pistón de 30 mm',()=>{
 const r=resolve('cilindro8',{Fadv:'438.1636836',p:'8',back:'0',spring:'50',eta:'0.85',d:'10',stroke:'50'},'D');
 close(r.value,30);
 assert.match(r.extra,/Diámetro de pistón/);
});
test('cilindro: avance con contrapresión cero permite despejar D sin conocer el vástago',()=>{
 const r=resolve('cilindro8',{Fadv:'438.1636836',p:'8',back:'0',spring:'50',eta:'0.85'},'D');
 close(r.value,30);
 assert.match(r.extra,/Diámetro de vástago/);
});
test('cilindro: fuerza y diámetro de pistón recuperan la presión de trabajo',()=>{
 const r=resolve('cilindro8',{D:'30',d:'10',Fadv:'438.1636836',back:'0',spring:'50',eta:'0.85'},'p');
 close(r.value,8);
});
test('cilindro: no inventar diámetro con presiones iguales y datos insuficientes',()=>{
 const r=resolve('cilindro8',{Fadv:'0',p:'8',back:'8',spring:'0',eta:'0.85',d:'10'},'D');
 assert.match(r.extra,/Sin determinar/);
});

test('las 60 calculadoras tienen ejemplos disponibles en su variante y campos compatibles',()=>{
 for(const t of TOOLS){
  const example=createProblemExample(t.id);
  assert.ok(example,t.id+' sin ejemplo');
  const html=renderProblemForm(t.id,example);
  assert.match(html,/data-action="load-problem-example"/,t.id);
  assert.match(html,/problem-target-label/,t.id);
  const fields=Object.entries(example).filter(([k,v])=>!k.startsWith('__')&&!k.endsWith('Unit')&&String(v).trim());
  assert.ok(fields.length>0,t.id+' ejemplo vacío');
  for(const [key] of fields)assert.ok(checkProblemField(t.id,example,key),t.id+' ejemplo inválido: '+key);
 }
});
test('campo válido verde y valores ausentes sin marcar',()=>{
 const form=createProblemData('cilindro8');
 assert.equal(checkProblemField('cilindro8',form,'D'),false);
 form.D='30';
 assert.equal(checkProblemField('cilindro8',form,'D'),true);
 assert.match(renderProblemForm('cilindro8',form),/problem-variable is-valid/);
 form.D='-1';
 assert.equal(checkProblemField('cilindro8',form,'D'),false);
 form.D='abc';
 assert.equal(checkProblemField('cilindro8',form,'D'),false);
 form.D='30';
 form.eta='1.2';
 assert.equal(checkProblemField('cilindro8',form,'eta'),false);
});
test('validación adecuada de bits, texto y conversión de unidades',()=>{
 const gate=createProblemData('gates');
 gate.A='2';assert.equal(checkProblemField('gates',gate,'A'),false);
 gate.A='1';assert.equal(checkProblemField('gates',gate,'A'),true);
 const base=createProblemData('bases');base.number='ABCD';assert.equal(checkProblemField('bases',base,'number'),true);
 const motor=createProblemData('potencia');motor.n='10';motor.nUnit='rad/s';
 assert.equal(checkProblemField('potencia',motor,'n'),true);
});

test('cilindro: destacar en rojo datos incompatibles, no darles verificación verde',()=>{
 const values={...createProblemData('cilindro8'),D:'56',d:'56',A:'56',Ar:'56'};
 const errors=getProblemFieldErrors('cilindro8',values);
 for(const key of ['D','d','A','Ar'])assert.ok(errors[key],key+' no está marcado en rojo');
 const html=renderProblemForm('cilindro8',values);
 assert.match(html,/is-invalid/);
 assert.match(html,/aria-invalid="true"/);
 values.d='10';values.A=String(Math.PI*56*56/4);values.Ar=String(Math.PI*(56*56-10*10)/4);
 assert.deepEqual(getProblemFieldErrors('cilindro8',values),{});
});
test('errores individuales: campos inválidos en rojo y restablecimiento tras corregir',()=>{
 const values={...createProblemData('cilindro8'),D:'texto',d:'10'};
 assert.ok(getProblemFieldErrors('cilindro8',values).D);
 assert.equal(getProblemFieldErrors('cilindro8',values).d,undefined);
 values.D='30';
 assert.deepEqual(getProblemFieldErrors('cilindro8',values),{});
});
test('control cruzado de temperaturas y anchos binarios',()=>{
 assert.ok(getProblemFieldErrors('carnot12',{Th:'250',Tc:'300'}).Th);
 assert.ok(getProblemFieldErrors('comparadores',{width:'3',A:'11'}).A);
 assert.equal(getProblemFieldErrors('comparadores',{width:'4',A:'11'}).A,undefined);
});
