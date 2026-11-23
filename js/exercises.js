import {bcd,sevenSegments,multiplexer,arithmetic,compareBinary,rsLatch,flipFlop,counter,simulateWave,binary} from './digital2.js';
import {minimizeBoolean,truthTable,gateValue} from './logic.js';
import {EXAMPLES,compileNetwork,evaluateNetwork} from './network.js';
export const TYPES=[
 {id:'bcd2',title:'Códigos BCD y siete segmentos',block:2},
 {id:'mux2',title:'Multiplexores de dos y cuatro canales',block:2},
 {id:'suma2',title:'Sumas y restas binarias',block:2},
 {id:'comp2',title:'Comparadores binarios',block:2},
 {id:'biestable2',title:'Biestables RS y JK',block:2},
 {id:'contador2',title:'Contadores digitales',block:2},
 {id:'crono2',title:'Cronogramas con reloj',block:2},
 {id:'bases',title:'Conversión de bases',block:1},
 {id:'puertas',title:'Puertas lógicas',block:1},
 {id:'karnaugh',title:'Simplificación lógica',block:1},
 {id:'redes',title:'Redes de puertas lógicas',block:1},
 {id:'poleas',title:'Poleas y velocidades',block:7},
 {id:'engranajes',title:'Engranajes',block:7},
 {id:'potencia',title:'Par y potencia',block:7},
 {id:'trenes',title:'Trenes compuestos',block:7}
];
function generator(seed){let state=(Math.trunc(Number(seed))>>>0)||0xA3D5E1F9;return ()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296;};}
export function newExercise(type,seed){
 if(!TYPES.some(t=>t.id===type))throw Error('Tipo de ejercicio desconocido.');
 const r=generator(seed);const pick=(a)=>a[Math.floor(r()*a.length)];const integer=(min,max)=>Math.floor(r()*(max-min+1))+min;
 let ex={id:`${type}-${seed}`,kind:type,seed,source:'Ejercicio original de TECHCALC · datos variables',tolerance:0.005};
 if(type==='bcd2'){
   const digit=integer(0,9),mode=pick(['bcd','segmentos']),variant=pick(['libro','convencional']);
   if(mode==='bcd')Object.assign(ex,{prompt:`Convierte el dígito decimal ${digit} a BCD 8421. Escribe cuatro bits.`,answer:bcd(digit),answerType:'text',unit:'BCD',steps:[`Dígito ${digit}; pesos 8, 4, 2 y 1.`,`BCD=${bcd(digit)}.`]});
   else{const result=sevenSegments(bcd(digit),{variant,active:'alto'});Object.assign(ex,{prompt:`El decodificador de siete segmentos (${variant==='libro'?'patrón del libro':'patrón convencional'}, activo alto) recibe el dígito ${digit}. Escribe las siete salidas abcdefg.`,answer:result.signals,answerType:'text',unit:'abcdefg',steps:[`BCD del dígito ${digit}: ${bcd(digit)}.`,`Consultar el patrón ${variant}, en orden a…g.`,`Salidas abcdefg=${result.signals}.`]});}
 }
 if(type==='mux2'){
   const size=pick([2,4]),input=Array.from({length:size},()=>integer(0,1)),select=integer(0,size-1),res=multiplexer(input,select);
   Object.assign(ex,{prompt:`Multiplexor ${size}:1: selector ${binary(select,size===2?1:2)}, entradas ${input.map((v,i)=>`I${i}=${v}`).join(', ')}. ¿Cuál es F?`,answer:String(res.output),answerType:'text',unit:'bit',steps:[`El selector ${binary(select,size===2?1:2)} elige la entrada I${select}.`,`Las demás entradas son indiferentes para este selector.`,`F=I${select}=${res.output}.`]});
 }
 if(type==='suma2'){
   const width=integer(3,7),operation=pick(['sumar','restar']),limit=2**width-1;
   let a=integer(0,limit),b=integer(0,limit);if(operation==='restar'&&a<b)[a,b]=[b,a];
   const x=arithmetic(binary(a,width),binary(b,width),{width,operation});
   Object.assign(ex,{prompt:`Realiza la ${operation==='sumar'?'suma':'resta'} sin signo con ${width} bits: A=${binary(a,width)}₂ y B=${binary(b,width)}₂. Responde en binario ${operation==='sumar'?'incluyendo el acarreo final':'con la anchura fijada'}.`,answer:x.extended,answerType:'text',unit:'binario',steps:[`Convertir: A=${a}, B=${b}.`,`Trabajar de derecha a izquierda propagando ${operation==='sumar'?'acarreo':'préstamo'}.`,`Resultado: ${x.extended}₂ (valor decimal ${x.exact}).`]});
 }
 if(type==='comp2'){
   const width=integer(2,7),a=integer(0,2**width-1),b=integer(0,2**width-1),cmp=compareBinary(binary(a,width),binary(b,width),width),answer=cmp.gt?'>':cmp.lt?'<':'=';
   Object.assign(ex,{prompt:`Compara A=${binary(a,width)}₂ y B=${binary(b,width)}₂ como números sin signo. Escribe >, < o = para completar A __ B.`,answer,answerType:'text',unit:'relación',steps:[`A=${a} y B=${b} en decimal.`,`Como ${a} ${answer} ${b}, la respuesta es «${answer}».`]});
 }
 if(type==='biestable2'){
   const typ=pick(['NOR','NAND','JK']),q=integer(0,1),S=integer(0,1),R=integer(0,1);
   if(typ==='JK'){const J=integer(0,1),K=integer(0,1),result=flipFlop({type:'JK',q,a:J,b:K,event:'subida',trigger:'subida'});Object.assign(ex,{prompt:`Un biestable JK parte de Q=${q}. En un flanco ascendente recibe J=${J}, K=${K}. ¿Cuál es el nuevo valor de Q?`,answer:String(result.q),answerType:'text',unit:'bit',steps:['JK: 00 mantiene, 01 reinicia, 10 activa y 11 conmuta.',`J=${J}, K=${K}, Q inicial ${q}.`,`Q nuevo=${result.q}.`]});}
   else{const final=rsLatch(typ,S,R,q);Object.assign(ex,{prompt:`Un biestable RS ${typ} parte de Q=${q} y recibe S=${S}, R=${R}. ¿Cuál es su salida? Escribe 0, 1 o X si el estado es prohibido.`,answer:final.q===null?'X':String(final.q),answerType:'text',unit:'Q',steps:[`RS ${typ} tiene entradas activas a nivel ${typ==='NOR'?'alto':'bajo'}.`,`La combinación S=${S}, R=${R} corresponde a «${final.status}».`,`Q=${final.q===null?'X (estado prohibido)':final.q}.`]});}
 }
 if(type==='contador2'){
   const modulo=pick([4,8,10,16]),bits=Math.ceil(Math.log2(modulo)),initial=integer(0,modulo-1),steps=integer(1,12),r=counter({bits,initial,steps,modulo});
   Object.assign(ex,{prompt:`Contador ascendente módulo ${modulo}, estado inicial decimal ${initial}. ¿Qué estado binario presenta después de ${steps} impulsos? Escribe ${bits} bits.`,answer:binary(r.final,bits),answerType:'text',unit:'estado binario',steps:[`Se dispone de ${bits} biestables y módulo ${modulo}.`,`Estado final = (${initial}+${steps}) módulo ${modulo} = ${r.final}.`,`Salida binaria: ${binary(r.final,bits)}.`]});
 }
 if(type==='crono2'){
   const d=Array.from({length:8},()=>integer(0,1)).join(''),trigger=pick(['subida','bajada']);
   const clk='01010101',x=simulateWave({type:'D',clock:clk,A:d,initialQ:0,previousClock:0,trigger});
   Object.assign(ex,{prompt:`Biestable D: Q inicial=0, reloj=${clk}, D=${d}; se dispara en flanco de ${trigger}. Indica la salida Q después de la última muestra.`,answer:String(x.finalQ),answerType:'text',unit:'bit',steps:[`Buscar los flancos de ${trigger} en el reloj, teniendo CLK previo=0.`,`En cada flanco válido, Q copia el D de esa muestra.`,`Q final=${x.finalQ}.`]});
 }
 if(type==='bases'){
   const n=integer(15,250),to=pick([2,8,16]);Object.assign(ex,{prompt:`Convierte el número decimal ${n} a base ${to}.`,answer:n.toString(to).toUpperCase(),answerType:'text',unit:`base ${to}`,steps:[`Descomponer el número ${n} en potencias de ${to} o dividir sucesivamente entre la base.`,`Leer los restos de las divisiones en orden inverso.`,`Resultado: ${n.toString(to).toUpperCase()} (base ${to}).`]});
 }
 if(type==='puertas'){
   const gate=pick(['Y','O','XOR','NAND','NOR']),a=integer(0,1),b=integer(0,1),ans=gateValue(gate,a,b);
   Object.assign(ex,{prompt:`Una puerta ${gate} recibe A=${a} y B=${b}. ¿Cuál es su salida?`,answer:String(ans),answerType:'text',unit:'bit',steps:[`La puerta ${gate} aplica su operación lógica a A=${a} y B=${b}.`,`Salida = ${ans}.`]});
 }
 if(type==='karnaugh'){
   const varName=pick(['A','B','C']);const bit={'A':2,'B':1,'C':0}[varName];const ones=[];for(let i=0;i<8;i++)if((i>>bit)&1)ones.push(i);
   const simplified=minimizeBoolean(3,ones);
   Object.assign(ex,{prompt:`Simplifica F(A,B,C) = Σm(${ones.join(', ')}). Escribe una sola variable como resultado.`,answer:varName,answerType:'text',unit:'función booleana',steps:[`Coloca unos en las posiciones ${ones.join(', ')} del mapa de Karnaugh.`,`Agrupa los cuatro unos adyacentes en el mapa Gray.`,`El único literal que permanece constante es ${varName}.`,`Resultado: F=${simplified.expression}.`]});
 }
 if(type==='redes'){
   const name=pick(['nand','nor','mixta']),script=EXAMPLES[name],network=compileNetwork(script);
   const inputs=Object.fromEntries(network.inputs.map(v=>[v,integer(0,1)]));
   const output=evaluateNetwork(network,inputs);
   Object.assign(ex,{
     prompt:`Calcula la salida F del siguiente circuito combinacional:\n${script}\nEntradas: ${network.inputs.map(v=>`${v}=${inputs[v]}`).join(', ')}.`,
     answer:String(output.value),answerType:'text',unit:'bit',
     steps:[
       'Cada puerta se evalúa siguiendo el orden de las etapas T1, T2, … y finalmente F.',
       ...output.stages.map(g=>`${g.id} = ${g.type}(${g.refs.join(',')}) = ${g.value}.`),
       `Resultado final: F=${output.value}.`
     ]
   });
 }
 if(type==='poleas'){
   const n1=pick([600,900,1200,1500]),d1=pick([50,80,100,120]),factor=pick([2,3,4]),d2=d1*factor,ans=n1/factor;
   Object.assign(ex,{prompt:`Una polea motriz de ${d1} mm gira a ${n1} rpm y arrastra sin deslizamiento una polea de ${d2} mm. Calcula la velocidad de la conducida en rpm.`,answer:ans,answerType:'number',unit:'rpm',steps:['En una transmisión ideal por correa, n₁·D₁ = n₂·D₂.',`Despeje: n₂ = (${n1} × ${d1}) / ${d2}.`,`Resultado: n₂ = ${ans} rpm.`]});
 }
 if(type==='engranajes'){
   const n1=pick([600,900,1200,1800]),z1=pick([15,20,30]),factor=pick([2,3,4]),z2=z1*factor,ans=n1/factor;
   Object.assign(ex,{prompt:`Un engranaje motriz de ${z1} dientes gira a ${n1} rpm y acciona otro de ${z2} dientes. Calcula las rpm de salida.`,answer:ans,answerType:'number',unit:'rpm',steps:['Relación ideal entre engranajes: n₁·Z₁=n₂·Z₂.',`n₂=(${n1}×${z1})/${z2}=${ans} rpm.`,'Si el engrane es exterior, el sentido de giro se invierte.']});
 }
 if(type==='potencia'){
   const n=pick([600,900,1200,1500]),torque=pick([5,10,15,20]);const p=2*Math.PI*n*torque/60;
   Object.assign(ex,{prompt:`Un eje gira a ${n} rpm con un par de ${torque} N·m. Calcula su potencia mecánica en W.`,answer:p,answerType:'number',unit:'W',tolerance:.01,steps:['La potencia mecánica es P=M·ω.','La velocidad angular se expresa en rad/s: ω=2π·n/60.',`P=2π×${n}×${torque}/60 = ${p.toFixed(4)} W.`]});
 }
 if(type==='trenes'){
   const n1=pick([900,1200,1800]),a=pick([15,20,30]),x=pick([2,3]),b=a*x,c=pick([12,20]),y=pick([2,3]),d=c*y,ans=n1/(x*y);
   Object.assign(ex,{prompt:`Un tren compuesto ideal tiene dos etapas ${a}/${b} y ${c}/${d} (dientes motrices/conducidos). Si la entrada gira a ${n1} rpm, calcula la velocidad de salida.`,answer:ans,answerType:'number',unit:'rpm',steps:['Las relaciones de cada etapa se multiplican.',`nₛ=${n1}×(${a}/${b})×(${c}/${d})=${ans} rpm.`,'En dos engranes exteriores el sentido final coincide con el de entrada.']});
 }
 return ex;
}
export function checkAnswer(ex,text){
 if(ex.answerType==='number'){
   const value=Number(String(text??'').trim().replace(',','.'));if(!Number.isFinite(value)||String(text??'').trim()==='')return {valid:false,reason:'Introduce una respuesta numérica válida.'};
   const tolerance=Math.max(Number(ex.tolerance)||.005,Math.abs(ex.answer)*0.0001);
   return {valid:true,correct:Math.abs(value-ex.answer)<=tolerance,reason:`Resultado de referencia: ${new Intl.NumberFormat('es-ES',{maximumFractionDigits:4}).format(ex.answer)} ${ex.unit}. Tolerancia: ±${tolerance.toFixed(3)}.`};
 }
 const clean=s=>String(s??'').trim().toUpperCase().replace(/\s+/g,'');if(!clean(text))return {valid:false,reason:'Escribe una respuesta.'};
 return {valid:true,correct:clean(text)===clean(ex.answer),reason:`Respuesta correcta: ${ex.answer}.`};
}
