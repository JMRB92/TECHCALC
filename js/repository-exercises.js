/* Ejercicios redactados de nuevo a partir de problemas localizados en el Volumen I.
   No contiene páginas ni diagramas copiados. Procedencia y supuestos explícitos.
   El código de la incidencia RS (p.61) NO se convierte en 'original validado'. */
const ref=(id,title,block,printed,pdf,problem,level='Básico')=>({
  id:`libro-${id}`,title,block,collection:'repositorio',level,
  sourcePage:`Volumen I · p. ${printed} (PDF, hoja ${pdf}) · problema ${problem}`
});
export const REPOSITORY_TYPES=[
 ref('or','Tabla de verdad de la puerta O',1,11,6,1),
 ref('and','Tabla de verdad de la puerta Y',1,11,6,2),
 ref('not','Tabla de verdad de la puerta NO',1,14,8,7),
 ref('nor','Tabla de verdad de la puerta NOR',1,14,8,8),
 ref('nand','Tabla de verdad de la puerta NAND',1,14,8,9),
 ref('xor','Tabla de verdad de la puerta XOR',1,15,8,10),
 ref('xnor','Tabla de verdad de la puerta XNOR',1,15,8,11),
 ref('mux2','Selector multiplexor 2:1',2,53,27,6),
 ref('mux4','Selector multiplexor 4:1',2,54,28,7),
 ref('suma','Suma binaria del libro',2,55,28,8),
 ref('sumador-s','Salida de suma de un sumador total',2,57,29,10),
 ref('sumador-c','Acarreo de un sumador total',2,57,29,10),
 ref('bcd','Codificación decimal a BCD 8421',2,51,26,3),
 ref('segmentos','Representación de siete segmentos',2,51,26,4),
 ref('rs-nor','Biestable RS NOR de entradas activas altas',2,61,31,1,'Intermedio'),
 ref('rs-nand','Biestable RS NAND de entradas activas bajas',2,61,31,1,'Intermedio'),
 ref('serie-r','Resistencia equivalente en serie',3,73,37,1),
 ref('serie-i','Intensidad de una serie',3,73,37,1),
 ref('serie-u','Caída de tensión en resistencia serie',3,74,38,1),
 ref('serie-q','Carga eléctrica en una hora',3,74,38,1),
 ref('serie-p','Potencia consumida por la serie',3,74,38,1),
 ref('paralelo-r','Resistencia equivalente de tres ramas',3,75,38,2),
 ref('paralelo-i','Intensidad total en paralelo',3,75,38,2),
 ref('paralelo-rama','Corriente en una rama paralela',3,75,38,2),
 ref('paralelo-p','Potencia total en paralelo',3,75,38,2),
 ref('mixto-r','Resistencia equivalente mixta',3,77,39,3,'Intermedio'),
 ref('mixto-i','Intensidad total en circuito mixto',3,77,39,3,'Intermedio'),
 ref('mixto-u','Caída de tensión en rama paralela',3,77,39,3,'Intermedio')
];
const byId=new Map(REPOSITORY_TYPES.map(t=>[t.id,t]));
const normalize=(x)=>String(x);
const shown=(x)=>Number(Number(x).toPrecision(12)).toLocaleString('es-ES',{maximumFractionDigits:8});
const bits=(x,n)=>x.toString(2).padStart(n,'0');
function exercise(meta,seed,changed,{prompt,answer,unit,steps,answerType='number',diagram=null,tolerance=.005,model=''}={}){
 const provenance=changed?'ADAPTACIÓN DIDÁCTICA: mismos principios, valores nuevos.':'SUBAPARTADO DE PROBLEMA ORIGINAL: datos del libro, enunciado reformulado.';
 return {id:`${meta.id}-${seed}`,kind:meta.id,seed,collection:'repositorio',block:meta.block,
   source:`${meta.sourcePage}. ${provenance}`,
   sourceType:changed?'ADAPTADO':'ORIGINAL_REFORMULADO',
   sourcePage:meta.sourcePage,level:meta.level,model,answer,unit,answerType,
   steps,diagram,tolerance,prompt};
}
function logicGate(which,a,b){if(which==='or')return a|b;if(which==='and')return a&b;
 if(which==='nor')return 1-(a|b);if(which==='nand')return 1-(a&b);
 if(which==='xor')return a^b;if(which==='xnor')return 1-(a^b);return 1-a;}
const gateNames={or:'O (OR)',and:'Y (AND)',not:'NO (NOT)',nor:'NOR',nand:'NAND',xor:'XOR',xnor:'XNOR'};
const gateFormula={or:'A∨B',and:'A∧B',not:'¬A',nor:'¬(A∨B)',nand:'¬(A∧B)',xor:'A⊕B',xnor:'¬(A⊕B)'};
const vals=(seed,original,alternatives)=>seed%4===0?original:alternatives[(seed%4)-1];
export function repositoryExercise(id,seed){
 const meta=byId.get(id);if(!meta)throw Error('Referencia del repositorio desconocida.');
 const name=id.substring(6),changed=(seed%4)!==0;
 if(meta.block===1){
  const unary=name==='not';const rows=unary?[0,1]:[0,1,2,3];
  const signals=rows.map(k=>logicGate(name,unary?k:(k>>1),k&1));
  const all=signals.join('');
  if(!changed)return exercise(meta,seed,false,{prompt:`Completa la tabla de verdad de la puerta ${gateNames[name]}. Escribe las salidas en orden ${unary?'A=0,1':'AB=00,01,10,11'}, sin espacios.`,answer:all,answerType:'text',unit:'bits',model:gateFormula[name],steps:[`Expresión de la puerta: F=${gateFormula[name]}.`,`Evalúa los estados en orden ${unary?'0,1':'00,01,10,11'}.`,`Salidas: ${all}.`],diagram:null});
  const a=seed%2,b=(seed>>1)%2,answer=logicGate(name,a,b);
  return exercise(meta,seed,true,{prompt:`Para una puerta ${gateNames[name]}, calcula la salida F si ${unary?`A=${a}`:`A=${a} y B=${b}`}. Escribe 0 o 1.`,answer:normalize(answer),answerType:'text',unit:'bit',model:gateFormula[name],diagram:!unary&&name!=='xnor'?{kind:'gate',gate:({or:'O',and:'Y',nand:'NAND',nor:'NOR',xor:'XOR'})[name],a,b}:null,steps:[`F=${gateFormula[name]}.`,`Sustituye ${unary?`A=${a}`:`A=${a}, B=${b}`}.`,`F=${answer}.`]});
 }
 if(['mux2','mux4'].includes(name)){
  const four=name==='mux4',base=four?[0,1,1,0]:[0,1],
    alternatives=four?[[1,0,1,0],[1,1,0,0],[0,0,1,1]]:[[1,0],[1,1],[0,0]];
  const d=vals(seed,base,alternatives),select=changed?seed%(four?4:2):(four?2:1),v=d[select];
  return exercise(meta,seed,true,{prompt:`Multiplexor ${four?'4:1':'2:1'} ideal: entradas ${d.map((x,i)=>`D${i}=${x}`).join(', ')}; selector ${four?`S₁S₀=${bits(select,2)}`:`S=${select}`}. ¿Cuál es la salida Y?`,answer:normalize(v),answerType:'text',unit:'bit',model:'Y = D[index]',steps:[`El selector binario elige el canal ${select}.`,`Y=D${select}=${v}.`,'Un multiplexor no realiza la suma de las entradas; selecciona una de ellas.']});
 }
 if(name==='suma'){
  const ab=vals(seed,[0b10001,0b11011],[[0b1011,0b0110],[0b11011,0b10011],[0b1111,0b1010]]),sum=ab[0]+ab[1];
  return exercise(meta,seed,changed,{prompt:`Suma ${bits(ab[0],changed?Math.max(5,bits(ab[0],1).length):6)} + ${bits(ab[1],changed?Math.max(5,bits(ab[1],1).length):6)}. Escribe el resultado binario completo.`,answer:bits(sum,1),answerType:'text',unit:'binario',model:'suma binaria',steps:['Suma de derecha a izquierda con acarreo al siguiente bit.',`En decimal: ${ab[0]}+${ab[1]}=${sum}.`,`En binario: ${bits(sum,1)}.`]});
 }
 if(['sumador-s','sumador-c'].includes(name)){
  const v=vals(seed,[1,1,1],[[1,0,1],[0,1,1],[1,1,0]]),s=v.reduce((x,y)=>x+y,0),carry=s>=2?1:0,bit=s%2;
  const isCarry=name.endsWith('c');
  return exercise(meta,seed,true,{prompt:`Sumador completo de un bit: A=${v[0]}, B=${v[1]}, acarreo entrante Cₑ=${v[2]}. Calcula el ${isCarry?'acarreo saliente':'bit de suma'}.`,answer:normalize(isCarry?carry:bit),answerType:'text',unit:'bit',model:isCarry?'Cₛ=mayoría(A,B,Cₑ)':'S=A⊕B⊕Cₑ',steps:[`Suma aritmética de las entradas: ${v[0]}+${v[1]}+${v[2]}=${s}.`,`Bit de suma = ${bit} y acarreo saliente = ${carry}.`,`La salida pedida vale ${isCarry?carry:bit}.`]});
 }
 if(name==='bcd'){
  const digit=changed?(seed*3)%10:9;return exercise(meta,seed,true,{prompt:`Codifica el dígito decimal ${digit} en BCD 8421. Escribe exactamente cuatro bits.`,answer:bits(digit,4),answerType:'text',unit:'BCD',model:'pesos 8,4,2,1',steps:[`En BCD 8421 cada cifra decimal usa cuatro bits.`,`Pesos de izquierda a derecha: 8, 4, 2 y 1.`,`El dígito ${digit} es ${bits(digit,4)}.`]});
 }
 if(name==='segmentos'){
  // Seg. estándar de cátodo común activos alto; NO se confunde con patrones alternativos del libro.
  const seg={0:'1111110',1:'0110000',2:'1101101',3:'1111001',4:'0110011',5:'1011011',6:'1011111',7:'1110000',8:'1111111',9:'1111011'};
  const digit=changed?([2,4,8][seed%3]):9;
  const pattern=seg[digit];
  return exercise(meta,seed,true,{prompt:`Decodificador de siete segmentos, cátodo común activo alto, patrón convencional de TECHCALC (segmentos a–g). Para el dígito ${digit}, escribe los siete bits abcdefg (1 = encendido).`,answer:pattern,answerType:'text',unit:'abcdefg',model:'patrón convencional, no patrón alternativo de libro',steps:['Cada bit se corresponde con un segmento de a hasta g.','1 indica encendido; 0 indica apagado.',`Para ${digit}: abcdefg=${pattern}.`,'Esta adaptación fija un patrón convencional explícito: puede diferir en 6 y 9 del modelo del libro.']});
 }
 if(name==='rs-nor'||name==='rs-nand'){
  // El problema original p.61 contradice la figura NOR y su tabla: ambos casos son modelos separados.
  const nand=name==='rs-nand',v=vals(seed,nand?[0,1,0]:[1,0,0],nand?[[1,0,1],[1,1,1],[0,0,0]]:[[0,1,1],[0,0,1],[1,1,0]]),[S,R,qprev]=v;
  let ans;if(nand){ans=S===0&&R===0?'PROHIBIDO':S===0?'1':R===0?'0':String(qprev);}else{ans=S===1&&R===1?'PROHIBIDO':S===1?'1':R===1?'0':String(qprev);}
  return exercise(meta,seed,true,{prompt:`Modelo RS ${nand?'NAND (S̅,R̅ activos a 0)':'NOR (S,R activos a 1)'}: S${nand?'̅':''}=${S}; R${nand?'̅':''}=${R}; estado anterior Q=${qprev}. Escribe 0, 1 o PROHIBIDO.`,answer:ans,answerType:'text',unit:'Q',model:nand?'NAND activo bajo':'NOR activo alto',steps:[`Identificar la convención ${nand?'activa a nivel bajo':'activa a nivel alto'} antes de consultar la tabla.`,`Entradas=${S},${R}; estado previo=${qprev}.`,`Estado Q=${ans}.`,'Nota documental: el ejemplo impreso p.61 mezcla las convenciones del esquema NOR y de la tabla. Esta adaptación no copia esa tabla contradictoria.']});
 }
 // Bloque 3: tres problemas originales en las páginas 73–77.
 let R=[4,5,1],U=12;
 if(name.startsWith('serie-')){
  if(changed){R=vals(seed,[4,5,1],[[2,4,6],[3,6,3],[8,2,10]]);U=vals(seed,12,[24,18,40]);}
  const req=R.reduce((a,b)=>a+b,0),I=U/req;
  const calc={r:[req,'Ω',['En serie las resistencias se suman.',`R_eq=${R.join('+')}=${req} Ω.`]],
    i:[I,'A',[`R_eq=${R.join('+')}=${req} Ω.`,`I=U/R_eq=${U}/${req}=${I} A.`]],
    u:[I*R[1],'V',[`R_eq=${req} Ω e I=${U}/${req}=${I} A.`,`U₂=I·R₂=${I}·${R[1]}=${I*R[1]} V.`]],
    q:[I*3600,'C',[`I=${I} A.`,`Q=I·t=${I}·3600=${I*3600} C.`]],
    p:[U*I,'W',[`I=U/R_eq=${U}/${req}=${I} A.`,`P=U·I=${U}·${shown(I)}=${shown(U*I)} W.`]]};
  const key=name.substring(6),[ans,unit,steps]=calc[key];
  const question={r:'la resistencia equivalente',i:'la intensidad de la corriente',u:'la caída de tensión en la segunda resistencia',q:'la carga eléctrica que circula durante una hora',p:'la potencia total consumida'}[key];
  return exercise(meta,seed,changed,{prompt:`Circuito ideal de corriente continua: tres resistencias en serie (${R.join(', ')} Ω), fuente de ${U} V. Calcula ${question}.`,answer:ans,unit,model:'circuito resistivo serie',steps,diagram:{kind:'repo-circuit',mode:'serie',resistances:R,voltage:U}});
 }
 if(name.startsWith('paralelo-')){
  const R=changed?vals(seed,[5,10,5],[[3,6,3],[4,8,8],[6,12,4]]):[5,10,5],U=changed?vals(seed,24,[12,24,36]):24;
  const req=1/R.reduce((acc,r)=>acc+1/r,0),I=U/req;
  const calc={r:[req,'Ω',[`1/R_eq=1/${R[0]}+1/${R[1]}+1/${R[2]}.`,`R_eq=${req} Ω.`]],
    i:[I,'A',[`R_eq=${req} Ω.`,`I_total=U/R_eq=${U}/${req}=${I} A.`]],
    rama:[U/R[1],'A',[`En paralelo, cada rama recibe los ${U} V.`,`I₂=U/R₂=${U}/${R[1]}=${U/R[1]} A.`]],
    p:[U*I,'W',[`R_eq=${req} Ω; I_total=${I} A.`,`P_total=U·I_total=${U}·${I}=${U*I} W.`]]};
  const key=name.substring(9),[ans,unit,steps]=calc[key];const question={r:'resistencia equivalente',i:'intensidad total',rama:'corriente de la segunda rama',p:'potencia total'}[key];
  return exercise(meta,seed,changed,{prompt:`Tres resistencias en paralelo (${R.join(', ')} Ω) conectadas a ${U} V. Calcula ${question}.`,answer:ans,unit,model:'red de tres ramas en paralelo',steps,diagram:{kind:'repo-circuit',mode:'paralelo',resistances:R,voltage:U}});
 }
 if(name.startsWith('mixto-')){
  const R=changed?vals(seed,[1,100,25,3],[[2,60,30,4],[5,30,15,2],[4,40,40,8]]):[1,100,25,3],U=changed?vals(seed,24,[18,36,48]):24;
  const rpar=R[1]*R[2]/(R[1]+R[2]),req=R[0]+rpar+R[3],I=U/req;
  const calc={r:[req,'Ω',[`R_BC=(${R[1]}·${R[2]})/(${R[1]}+${R[2]})=${rpar} Ω.`,`R_total=${R[0]}+${rpar}+${R[3]}=${req} Ω.`]],
    i:[I,'A',[`R_BC=${rpar} Ω y R_total=${req} Ω.`,`I_total=${U}/${shown(req)}=${shown(I)} A.`]],
    u:[I*rpar,'V',[`R_BC=${rpar} Ω y R_total=${req} Ω.`,`U_BC=I·R_BC=${shown(I)}·${shown(rpar)}=${shown(I*rpar)} V.`]]};
  const key=name.substring(6),[ans,unit,steps]=calc[key];const question={r:'resistencia equivalente total',i:'intensidad total',u:'tensión en el grupo paralelo'}[key];
  return exercise(meta,seed,changed,{prompt:`Red mixta: R₁=${R[0]} Ω en serie con (R₂=${R[1]} Ω || R₃=${R[2]} Ω) y R₄=${R[3]} Ω, alimentada con ${U} V. Calcula ${question}.`,answer:ans,unit,model:'serie-paralelo-serie',steps,diagram:{kind:'repo-circuit',mode:'mixto',resistances:R,voltage:U}});
 }
 throw Error(`Ejercicio de repositorio sin resolver: ${id}`);
}
