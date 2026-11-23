/* TECHCALC Bloque 2 — motores digitales ideales, sin temporización eléctrica. */
const problem=message=>{throw Error(message);};
export function bit(value,label='Entrada'){
 const str=String(value??'').trim();
 if(str!=='0'&&str!=='1')problem(`${label}: solo se admite el valor 0 o 1.`);
 return Number(str);
}
export function unsigned(value,bits=8,label='Número'){
 const str=String(value??'').trim();
 if(!/^[01]+$/.test(str)||str.length>bits)problem(`${label}: escribe entre 1 y ${bits} cifras binarias (0 y 1).`);
 return parseInt(str,2);
}
export const binary=(n,width)=>Number(n).toString(2).padStart(width,'0');
export const BOOK_SEGMENTS=['1111110','0110000','1101101','1111001','0110011','1011011','0011111','1110000','1111111','1110011'];
export const STANDARD_SEGMENTS=['1111110','0110000','1101101','1111001','0110011','1011011','1011111','1110000','1111111','1111011'];
export function bcd(digit){
 const v=String(digit??'').trim();if(!/^[0-9]$/.test(v))problem('BCD 8421: introduce un único dígito decimal entre 0 y 9.');
 return binary(Number(v),4);
}
export function encoder(active){
 const input=String(active??'').trim();
 if(!/^[0-9]$/.test(input))problem('Codificador 10→4: debe activarse exactamente una entrada decimal de 0 a 9.');
 return {input:Number(input),code:bcd(input)};
}
export function decoder(code){
 if(!/^[01]{4}$/.test(String(code??'').trim()))problem('Código BCD: escribe exactamente cuatro bits (0 o 1).');
 const n=unsigned(code,4,'Código BCD');
 if(n>9)problem(`El código ${binary(n,4)} representa ${n}, que no pertenece al BCD 8421 decimal (0–9).`);
 return {digit:n,outputs:Array.from({length:10},(_,i)=>Number(i===n))};
}
export function sevenSegments(code,{variant='libro',active='alto'}={}){
 const {digit}=decoder(code);
 if(!['libro','convencional'].includes(variant))problem('Modelo de pantalla no reconocido.');
 if(!['alto','bajo'].includes(active))problem('Polaridad de pantalla no reconocida.');
 const illuminated=(variant==='libro'?BOOK_SEGMENTS:STANDARD_SEGMENTS)[digit];
 return {digit, illuminated, signals:active==='alto'?illuminated:[...illuminated].map(c=>c==='1'?'0':'1').join(''), active, variant};
}
export function multiplexer(inputs,selector){
 if(!Array.isArray(inputs)||![2,4].includes(inputs.length))problem('El multiplexor debe tener dos o cuatro entradas.');
 const values=inputs.map((v,i)=>bit(v,`Entrada I${i}`));
 const s=Number(selector);if(!Number.isInteger(s)||s<0||s>=values.length)problem('Selector fuera del rango de entradas disponibles.');
 return {output:values[s],selected:s,inputs:values,selector:binary(s,values.length===2?1:2)};
}
export function demultiplexer(input,selector,size=4){
 if(![2,4].includes(size))problem('El demultiplexor debe tener dos o cuatro salidas.');
 const v=bit(input,'Dato D');const s=Number(selector);
 if(!Number.isInteger(s)||s<0||s>=size)problem('Selector fuera del rango de salidas.');
 return {outputs:Array.from({length:size},(_,i)=>i===s?v:0),selected:s,input:v};
}
export function compareBinary(a,b,width=4){
 if(!Number.isInteger(width)||width<1||width>8)problem('El comparador admite entre 1 y 8 bits.');
 const x=unsigned(a,width,'Operando A'),y=unsigned(b,width,'Operando B');
 return {A:x,B:y,gt:Number(x>y),eq:Number(x===y),lt:Number(x<y),width};
}
export function halfAdder(a,b){const A=bit(a,'A'),B=bit(b,'B');return {sum:A^B,carry:A&B};}
export function fullAdder(a,b,carryIn){const A=bit(a,'A'),B=bit(b,'B'),C=bit(carryIn,'Acarreo de entrada');return {sum:A^B^C,carry:(A&B)|(A&C)|(B&C)};}
export function halfSubtractor(a,b){const A=bit(a,'A'),B=bit(b,'B');return {difference:A^B,borrow:(1-A)&B};}
export function fullSubtractor(a,b,borrowIn){const A=bit(a,'A'),B=bit(b,'B'),P=bit(borrowIn,'Préstamo de entrada');return {difference:A^B^P,borrow:((1-A)&B)|((1-(A^B))&P)};}
export function arithmetic(a,b,{operation='sumar',width=4,carryIn=0}={}){
 const w=Number(width);if(!Number.isInteger(w)||w<1||w>8)problem('La anchura debe estar entre 1 y 8 bits.');
 if(!['sumar','restar'].includes(operation))problem('Selecciona suma o resta.');
 const A=unsigned(a,w,'Operando A'), B=unsigned(b,w,'Operando B');
 let carry=bit(carryIn,operation==='sumar'?'Acarreo inicial':'Préstamo inicial');
 const stages=[];let result=0;
 for(let i=0;i<w;i++){
  const x=(A>>i)&1,y=(B>>i)&1,initial=carry;
  const step=operation==='sumar'?fullAdder(x,y,carry):fullSubtractor(x,y,carry);
  const v=operation==='sumar'?step.sum:step.difference;
  carry=operation==='sumar'?step.carry:step.borrow; result|=v<<i;
  stages.push({position:i,A:x,B:y,input:initial,output:v,carry});
 }
 const exact=operation==='sumar'?A+B+Number(carryIn):A-B-Number(carryIn);
 return {A,B,operation,width:w,bits:binary(result,w),value:result,carryOut:carry,exact,stages,
  extended:operation==='sumar'?`${carry}${binary(result,w)}`:binary(result,w),
  overflow:operation==='sumar'&&carry===1,borrowOut:operation==='restar'&&carry===1};
}
export function rsLatch(type,s,r,q){
 if(!['NOR','NAND'].includes(type))problem('Elige un biestable RS NOR o NAND.');
 const S=bit(s,'S'),R=bit(r,'R'),Q=bit(q,'Estado inicial Q');
 if(type==='NOR'){
  if(S===1&&R===1)return {q:null,status:'prohibido',note:'S=R=1 es una condición prohibida para RS NOR activo alto. La liberación simultánea puede dejar un estado indeterminado.'};
  if(S===1)return {q:1,status:'activar'};
  if(R===1)return {q:0,status:'reiniciar'};
  return {q:Q,status:'mantener'};
 }
 if(S===0&&R===0)return {q:null,status:'prohibido',note:'S̅=R̅=0 es una condición prohibida para RS NAND activo bajo. La liberación simultánea puede dejar un estado indeterminado.'};
 if(S===0)return {q:1,status:'activar'};
 if(R===0)return {q:0,status:'reiniciar'};
 return {q:Q,status:'mantener'};
}
export function flipFlop({type='D',q=0,a=0,b=0,event='subida',trigger='subida'}={}){
 if(!['D','JK','T'].includes(type))problem('Tipo de biestable desconocido.');
 const Q=bit(q,'Q inicial'),A=bit(a,'Entrada principal');
 const B=type==='JK'?bit(b,'K'):0;
 if(!['subida','bajada','ninguno'].includes(event)||!['subida','bajada'].includes(trigger))problem('Flanco o disparo desconocido.');
 if(event!==trigger)return {q:Q,status:'mantener',triggered:false};
 const output=type==='D'?A:type==='T'?(Q^A):(A===0&&B===0?Q:A===1&&B===0?1:A===0&&B===1?0:1-Q);
 return {q:output,status:output===Q?'mantener':'cambiar',triggered:true};
}
export function parseSignal(raw,name='Señal',max=32){
 const cleaned=String(raw??'').replace(/[\s,;|]/g,'');
 if(!/^[01]+$/.test(cleaned)||cleaned.length>max||cleaned.length<1)problem(`${name}: introduce de 1 a ${max} muestras de 0 o 1.`);
 return [...cleaned].map(Number);
}
export function simulateWave({type='D',clock='01010101',S='00110011',R='11001100',A='11001100',B='01010101',initialQ=0,previousClock=0,trigger='subida'}={}){
 const Q0=bit(initialQ,'Q inicial'),previous=bit(previousClock,'Reloj previo');
 const isRS=['NOR','NAND'].includes(type);
 if(!isRS&&!['D','JK','T'].includes(type))problem('Tipo de simulador no reconocido.');
 const signals=isRS?{S:parseSignal(S,'Señal S'),R:parseSignal(R,'Señal R')}:{CLK:parseSignal(clock,'Señal de reloj'),A:parseSignal(A,'Señal A'),...(type==='JK'?{B:parseSignal(B,'Señal B')}:{})};
 const n=Object.values(signals)[0].length;
 if(Object.values(signals).some(v=>v.length!==n))problem('Todas las señales deben tener el mismo número de muestras.');
 let q=Q0,prev=previous;const rows=[];
 for(let i=0;i<n;i++){
   if(isRS){const r=rsLatch(type,signals.S[i],signals.R[i],q===null?0:q);
     if(r.status==='mantener'&&q===null)r.q=null;
     q=r.q;rows.push({t:i+1,...Object.fromEntries(Object.entries(signals).map(([k,v])=>[k,v[i]])),q,action:r.status,clockEvent:'—'});
   }else{
     const c=signals.CLK[i],event=prev===0&&c===1?'subida':prev===1&&c===0?'bajada':'ninguno';
     const r=flipFlop({type,q,a:signals.A[i],b:type==='JK'?signals.B[i]:0,event,trigger});q=r.q;prev=c;
     rows.push({t:i+1,...Object.fromEntries(Object.entries(signals).map(([k,v])=>[k,v[i]])),q,action:r.triggered?r.status:'mantener',clockEvent:event});
   }
 }
 return {type,signals,rows,initialQ:Q0,finalQ:q,trigger:isRS?'asíncrono':trigger};
}
export function counter({bits=4,initial=0,steps=8,direction='ascendente',modulo=0}={}){
 const n=Number(bits),start=Number(initial),count=Number(steps);const max=2**n;let m=Number(modulo)||max;
 if(!Number.isInteger(n)||n<1||n>8)problem('El contador admite entre 1 y 8 biestables.');
 if(!Number.isInteger(m)||m<2||m>max)problem('El módulo debe estar comprendido entre 2 y 2ⁿ.');
 if(!Number.isInteger(start)||start<0||start>=m)problem('Estado inicial fuera del módulo elegido.');
 if(!Number.isInteger(count)||count<1||count>64)problem('Indica entre 1 y 64 impulsos.');
 if(!['ascendente','descendente'].includes(direction))problem('Sentido de cuenta desconocido.');
 let value=start;const rows=[{pulse:0,value,binary:binary(value,n)}];
 for(let i=1;i<=count;i++){value=(value+(direction==='ascendente'?1:m-1))%m;rows.push({pulse:i,value,binary:binary(value,n)});}
 return {bits:n,modulo:m,rows,final:value};
}
export function shiftRegister({bits=4,initial='0000',input='1011',direction='derecha'}={}){
 const n=Number(bits);if(!Number.isInteger(n)||n<2||n>8)problem('El registro debe tener entre 2 y 8 bits.');
 const init=String(initial??'').trim();if(!new RegExp(`^[01]{${n}}$`).test(init))problem(`El estado inicial debe tener exactamente ${n} bits.`);
 if(!['derecha','izquierda'].includes(direction))problem('Sentido de desplazamiento desconocido.');
 const signal=parseSignal(input,'Entrada serie',32);let reg=init;
 const rows=[{pulse:0,input:'—',output:'—',bits:reg}];
 for(let i=0;i<signal.length;i++){
   const v=String(signal[i]); const out=direction==='derecha'?reg.at(-1):reg[0];
   reg=direction==='derecha'?v+reg.slice(0,-1):reg.slice(1)+v;
   rows.push({pulse:i+1,input:v,output:out,bits:reg});
 }
 return {rows,final:reg,bits:n};
}
