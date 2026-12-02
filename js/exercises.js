import {bcd,sevenSegments,multiplexer,arithmetic,compareBinary,rsLatch,flipFlop,counter,simulateWave,binary} from './digital2.js';
import {minimizeBoolean,truthTable,gateValue} from './logic.js';
import {EXAMPLES,compileNetwork,evaluateNetwork} from './network.js';
import {REPOSITORY_TYPES,repositoryExercise} from './repository-exercises.js';
import {REPOSITORY_TYPES_D,repositoryExerciseD} from './repository-exercises-d.js';
import {REPOSITORY_TYPES_E,repositoryExerciseE} from './repository-exercises-e.js';
import {REPOSITORY_TYPES_F,repositoryExerciseF} from './repository-exercises-f.js';
export const TYPES=[...REPOSITORY_TYPES,...REPOSITORY_TYPES_D,...REPOSITORY_TYPES_E,...REPOSITORY_TYPES_F,
 {id:'gas8',title:'Ley combinada de los gases',block:8},
 {id:'valvulas8',title:'Lógica de válvulas neumáticas',block:8},
 {id:'traccion9',title:'Ensayo elástico de tracción',block:9},
 {id:'dimension9',title:'Diámetro mínimo de barras',block:9},
 {id:'consumo10',title:'Consumo eléctrico doméstico',block:10},
 {id:'caida10',title:'Caída de tensión monofásica',block:10},
 {id:'lazo11',title:'Ganancia de lazo cerrado',block:11},
 {id:'routh11',title:'Estabilidad de Routh',block:11},
 {id:'primera12',title:'Primer principio de Termodinámica',block:12},
 {id:'carnot12',title:'Rendimiento de Carnot',block:12},
 {id:'onda13',title:'Valor eficaz y amplitud',block:13},
 {id:'asincrono13',title:'Deslizamiento de motor asíncrono',block:13},
 {id:'ohm3',title:'Ley de Ohm',block:3},
 {id:'resistencias3',title:'Resistencias equivalentes',block:3},
 {id:'mallas3',title:'Dos mallas de corriente continua',block:3},
 {id:'motorcc4',title:'Fuerza contraelectromotriz',block:4},
 {id:'arranque4',title:'Arranque de motores CC',block:4},
 {id:'rendimiento4',title:'Rendimiento de un motor CC',block:4},
 {id:'palanca5',title:'Regla de la palanca',block:5},
 {id:'diagrama5',title:'Interpolación de diagramas',block:5},
 {id:'hierro5',title:'Microconstituyentes en un acero',block:5},
 {id:'tiempo6',title:'Logaritmos de tiempo TTT',block:6},
 {id:'estancia6',title:'Permanencia isotérmica TTT',block:6},
 {id:'tratamientos6',title:'Identificar tratamientos térmicos',block:6},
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
function generator(seed){
 // Mezclar las semillas consecutivas: antes, 100 clics en «Otro ejercicio»
 // podían repetir la misma categoría por la correlación del primer valor del LCG.
 let state=(Math.trunc(Number(seed))>>>0)||0xA3D5E1F9;
 state^=state>>>16;state=Math.imul(state,0x7feb352d);
 state^=state>>>15;state=Math.imul(state,0x846ca68b);
 state=(state^(state>>>16))>>>0;
 return ()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296;};
}
export function newExercise(type,seed){
 if(!TYPES.some(t=>t.id===type))throw Error('Tipo de ejercicio desconocido.');
 if(type.startsWith('libro-f-'))return repositoryExerciseF(type,seed);
 if(type.startsWith('libro-e-'))return repositoryExerciseE(type,seed);
 if(type.startsWith('libro-d-'))return repositoryExerciseD(type,seed);
 if(type.startsWith('libro-'))return repositoryExercise(type,seed);
 const r=generator(seed);const pick=(a)=>a[Math.floor(r()*a.length)];const integer=(min,max)=>Math.floor(r()*(max-min+1))+min;
 let ex={id:`${type}-${seed}`,kind:type,seed,source:'Ejercicio original de TECHCALC · datos variables',tolerance:0.005};
 if(type==='ohm3'){
   const R=pick([4,6,8,10,12]),I=integer(1,10),U=R*I;
   Object.assign(ex,{prompt:`Un resistor de ${R} Ω está conectado a ${U} V de corriente continua. Calcula la intensidad en amperios.`,answer:I,answerType:'number',unit:'A',steps:[`Ley de Ohm: I=U/R.`,`Sustituir: ${U}/${R}.`,`I=${I} A.`]});
 }
 if(type==='resistencias3'){
   const R1=pick([10,15,20,30]),R2=pick([10,20,30,40]),mode=pick(['serie','paralelo']),ans=mode==='serie'?R1+R2:R1*R2/(R1+R2);
   Object.assign(ex,{prompt:`Dos resistencias de ${R1} Ω y ${R2} Ω están conectadas en ${mode}. Calcula la resistencia equivalente en Ω.`,answer:ans,answerType:'number',unit:'Ω',diagram:{kind:'resistors',mode,r1:R1,r2:R2},steps:[mode==='serie'?'En serie se suman las resistencias.':'En paralelo se suman sus inversas.',mode==='serie'?`R_eq=${R1}+${R2}=${ans} Ω.`:`R_eq=${R1}·${R2}/(${R1}+${R2})=${ans} Ω.`]});
 }
 if(type==='mallas3'){
   const R1=10,R2=10,Rc=5,E1=pick([20,40]),E2=pick([0,10]),D=(R1+Rc)*(R2+Rc)-Rc**2,ans=(E1*(R2+Rc)+Rc*E2)/D;
   Object.assign(ex,{prompt:`Dos mallas horarias: R1=${R1} Ω, R2=${R2} Ω, resistencia común Rc=${Rc} Ω, fuentes firmadas E1=${E1} V, E2=${E2} V. Calcula I1 (A).`,answer:ans,answerType:'number',unit:'A',steps:[`Primera malla: ${R1+Rc}·I1−${Rc}·I2=${E1}.`,`Segunda: −${Rc}·I1+${R2+Rc}·I2=${E2}.`,`Por Cramer, I1=(${E1}·${R2+Rc}+${Rc}·${E2})/${D}=${ans} A.`]});
 }
 if(type==='motorcc4'){
   const U=pick([120,230]),I=pick([10,20]),Ra=pick([.3,.5,.6]),drop=2,E=U-I*Ra-drop;
   Object.assign(ex,{prompt:`Motor CC serie, corriente inducido=${I} A, resistencia total del circuito del inducido ${Ra} Ω, tensión U=${U} V y caída de escobillas ${drop} V. Calcula la f.c.e.m. E.`,answer:E,answerType:'number',unit:'V',steps:[`E = U − I_a·R − U_esc.`,`E=${U}−${I}·${Ra}−${drop}=${E} V.`]});
 }
 if(type==='arranque4'){
   const U=pick([100,120,200,240]),Ri=pick([.2,.4,.5]),maxI=pick([20,40,50]),ans=Math.max(0,U/maxI-Ri);
   Object.assign(ex,{prompt:`Motor CC en reposo con U=${U} V, resistencia interna ${Ri} Ω y corriente máxima admisible ${maxI} A (sin caída de escobillas). ¿Qué resistencia externa mínima exige el modelo?`,answer:ans,answerType:'number',unit:'Ω',steps:['En arranque E≈0.','Rtotal≥U/Imax.',`Rext=max(0, ${U}/${maxI}−${Ri})=${ans} Ω.`]});
 }
 if(type==='rendimiento4'){
   const U=pick([120,220,230]),I=pick([10,15,20]),eta=pick([.6,.7,.8]),Pout=U*I*eta;
   Object.assign(ex,{prompt:`Un motor CC absorbe U=${U} V e I=${I} A. Entrega al eje ${Pout} W. ¿Cuál es su rendimiento en %?`,answer:100*eta,answerType:'number',unit:'%',steps:[`Pabs=${U}·${I}=${U*I} W.`,`η=Pútil/Pabs=${Pout}/${U*I}=${eta}.`,`Rendimiento=${100*eta} %.`]});
 }
 if(type==='palanca5'){
   // Volumen I, p.126, problema 3: 53 % A (líquido), 63,5 % A (sólido),
   // composición global 60 % A. No se copia el enunciado ni la figura.
   const cited=seed%4===0;
   const Ca=cited?53:pick([10,20]),Cb=cited?63.5:pick([60,80]),Co=cited?60:pick([30,40,50]);
   const fa=(Cb-Co)/(Cb-Ca),ans=fa*100;
   Object.assign(ex,{prompt:cited?
    `Aleación binaria en equilibrio a 850 °C, con C_líquido=53 % A, C_sólido=63,5 % A y composición global C₀=60 % A. Calcula el porcentaje en masa de fase líquida.`:
    `Aleación bifásica en equilibrio: Cα=${Ca} %, Cβ=${Cb} %, composición global C₀=${Co} %. Calcula el porcentaje en masa de fase α.`,
    answer:ans,answerType:'number',unit:'%',diagram:{kind:'lever',a:Ca,b:Cb,c:Co},
    steps:['La regla de la palanca emplea el segmento opuesto.',`fα=(${Cb}−${Co})/(${Cb}−${Ca})=${fa}.`,`Porcentaje ${cited?'líquido':'fase α'}=${ans} %.`]});
   if(cited){ex.source='Volumen I · p. 126 (PDF, hoja 64) · problema 3. Datos originales, enunciado reformulado y respuesta comprobada.';
    ex.sourcePage='Volumen I · p. 126 (PDF, hoja 64) · problema 3';ex.sourceType='ORIGINAL_REFORMULADO';}
 }
 if(type==='diagrama5'){
   const x=pick([10,30,50,70,90]),table=[[0,1200],[20,1170],[40,1115],[60,1045],[80,945],[100,835]],i=Math.floor(x/20),ans=table[i][1]+(table[i+1][1]-table[i][1])*(x-table[i][0])/(table[i+1][0]-table[i][0]);
   Object.assign(ex,{prompt:`Según la tabla del problema 4 del Volumen I (valores de línea líquidus), T_L(${table[i][0]} % A)=${table[i][1]} °C y T_L(${table[i+1][0]} % A)=${table[i+1][1]} °C. Interpola linealmente T_L a ${x} % A.`,answer:ans,answerType:'number',unit:'°C',steps:['Interpolación lineal entre las composiciones tabuladas.',`T_L=${table[i][1]}+(${table[i+1][1]}−${table[i][1]})·(${x}−${table[i][0]})/${table[i+1][0]-table[i][0]}=${ans} °C.`]});
 }
 if(type==='hierro5'){
   const Ce=.76,Ca=.022,C=pick([.2065,.391,.5755]),ans=100*(C-Ca)/(Ce-Ca);
   Object.assign(ex,{prompt:`Acero hipoeutectoide (modelo Fe−Fe₃C, equilibrio próximo al eutectoide): Cα=${Ca} %, Ce=${Ce} %, C0=${C} %. Calcula % en masa de perlita.`,answer:ans,answerType:'number',unit:'%',diagram:{kind:'fe-c',c:C,ca:Ca,ce:Ce},steps:['En el modelo hipoeutectoide, el porcentaje de perlita se obtiene por la regla de la palanca.',`f_perlita=(${C}−${Ca})/(${Ce}−${Ca}).`,`% perlita=${ans} %.`]});
 }
 if(type==='tiempo6'){
   const power=pick([1,2,3,4]),t=10**power;
   Object.assign(ex,{prompt:`En el eje temporal de un TTT, ¿qué valor tiene x=log₁₀(t/1s) para t=${t} s?`,answer:power,answerType:'number',unit:'log₁₀(s)',diagram:{kind:'time-log',t},steps:[`x=log₁₀(${t})=${power}.`,'Se utiliza el tiempo en segundos y solo t>0.']});
 }
 if(type==='estancia6'){
   const t=pick([2,100,1000]);const ans=t<8?'ANTES':t<800?'ENTRE':'DESPUÉS';
   Object.assign(ex,{prompt:`TTT didáctico a 600 °C: transformación comienza a 8 s y termina a 800 s. Permanencia isotérmica ${t} s. Responde ANTES, ENTRE o DESPUÉS según el tiempo tabulado.`,answer:ans,answerType:'text',unit:'estado',steps:[`Comparar t=${t} s con inicio=8 s y fin=800 s.`,`Resultado=${ans}.`,'No se puede obtener el porcentaje transformado solo con ambos límites.']});
 }
 if(type==='tratamientos6'){
   const pair=pick([['TEMPLE','austenización y enfriamiento rápido'],['REVENIDO','calentamiento controlado del acero previamente templado'],['RECOCIDO','calentamiento apropiado con enfriamiento generalmente lento'],['NORMALIZADO','calentamiento adecuado y enfriamiento al aire']]);
   Object.assign(ex,{prompt:`Identifica el tratamiento asociado al procedimiento general «${pair[1]}». Escribe TEMPLE, REVENIDO, RECOCIDO o NORMALIZADO.`,answer:pair[0],answerType:'text',unit:'tratamiento',steps:[`La definición didáctica corresponde a ${pair[0]}.`,'La microestructura concreta depende de la aleación y de los parámetros térmicos.']});
 }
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
   Object.assign(ex,{prompt:`Una puerta ${gate} recibe A=${a} y B=${b}. ¿Cuál es su salida?`,answer:String(ans),answerType:'text',unit:'bit',diagram:{kind:'gate',gate,a,b},steps:[`La puerta ${gate} aplica su operación lógica a A=${a} y B=${b}.`,`Salida = ${ans}.`]});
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
   Object.assign(ex,{prompt:`Una polea motriz de ${d1} mm gira a ${n1} rpm y arrastra sin deslizamiento una polea de ${d2} mm. Calcula la velocidad de la conducida en rpm.`,answer:ans,answerType:'number',unit:'rpm',diagram:{kind:'pulley',d1,d2,n1},steps:['En una transmisión ideal por correa, n₁·D₁ = n₂·D₂.',`Despeje: n₂ = (${n1} × ${d1}) / ${d2}.`,`Resultado: n₂ = ${ans} rpm.`]});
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
 if(type==='gas8'){
   const P1=pick([2,4,8]),V1=pick([5,10,15]),P2=pick([1,2,4]),ans=P1*V1/P2;
   Object.assign(ex,{prompt:`Gas ideal a temperatura constante: p₁(abs)=${P1} bar y V₁=${V1} L. Si p₂(abs)=${P2} bar, calcula V₂ en litros.`,answer:ans,answerType:'number',unit:'L',steps:['Ley de Boyle: p₁V₁=p₂V₂.',`V₂=${P1}·${V1}/${P2}=${ans} L.`]});
 }
 if(type==='valvulas8'){
   const A=integer(0,1),B=integer(0,1),mode=pick(['OR','AND']),ans=mode==='OR'?A|B:A&B;
   Object.assign(ex,{prompt:`Válvula neumática lógica ${mode} con A=${A} y B=${B}. ¿Sale señal 0 o 1?`,answer:String(ans),answerType:'text',unit:'bit',steps:[mode==='OR'?'OR: basta cualquiera de las entradas activas.':'AND: se requieren ambas entradas activas.',`Salida = ${ans}.`]});
 }
 if(type==='traccion9'){
   const F=pick([1000,2000,5000]),A=pick([50,100,200]),L=pick([100,300,500]),E=pick([200000,210000]),ans=F*L/(A*E);
   Object.assign(ex,{prompt:`Barra elástica axial: F=${F} N, A₀=${A} mm², longitud ${L} mm, E=${E} MPa. Calcula el alargamiento en mm.`,answer:ans,answerType:'number',unit:'mm',steps:['Se supone comportamiento elástico lineal.',`ΔL=F·L/(A·E)=${F}·${L}/(${A}·${E})=${ans} mm.`]});
 }
 if(type==='dimension9'){
   const F=pick([10000,20000,40000]),limit=pick([100,200]),ans=Math.sqrt(4*F/(Math.PI*limit));
   Object.assign(ex,{prompt:`Una barra circular admite σ=${limit} MPa y soporta F=${F} N. Ignora el alargamiento. ¿Cuál es el diámetro mínimo en mm?`,answer:ans,answerType:'number',unit:'mm',tolerance:0.03,steps:['A_mín=F/σ_adm y A=πd²/4.',`d=√(4·${F}/(π·${limit}))=${ans} mm.`]});
 }
 if(type==='consumo10'){
   const P=pick([500,1000,1500]),h=pick([2,4,6]),days=pick([10,20,30]),ans=P*h*days/1000;
   Object.assign(ex,{prompt:`Un equipo consume ${P} W durante ${h} h/día, ${days} días. ¿Cuántos kWh consume?`,answer:ans,answerType:'number',unit:'kWh',steps:['E=P·t, con potencia en kW.',`E=${P}/1000·${h}·${days}=${ans} kWh.`]});
 }
 if(type==='caida10'){
   const L=pick([10,20,30]),I=pick([5,10,20]),S=pick([2.5,4,6]),rho=.017,ans=2*rho*L*I/S;
   Object.assign(ex,{prompt:`Línea monofásica resistiva: longitud solo ida ${L} m, I=${I} A, S=${S} mm², ρ=${rho} Ω·mm²/m. Calcula ΔU aproximada en voltios.`,answer:ans,answerType:'number',unit:'V',steps:['La corriente circula por ida y retorno.',`ΔU=2ρLI/S=2·${rho}·${L}·${I}/${S}=${ans} V.`]});
 }
 if(type==='lazo11'){
   const G=pick([2,3,4]),H=pick([.1,.2,.25]),ans=G/(1+G*H);
   Object.assign(ex,{prompt:`Ganancia directa G=${G}, retorno H=${H}, realimentación negativa. Calcula la ganancia del lazo cerrado.`,answer:ans,answerType:'number',unit:'ganancia',steps:['Para un sumador con realimentación negativa T=G/(1+GH).',`T=${G}/(1+${G}·${H})=${ans}.`,'El resultado no basta para demostrar estabilidad dinámica.']});
 }
 if(type==='routh11'){
   if(seed===0 || seed===4){
     // Vol. II p.136, problemas 9 y 8: dos casos singulares de Routh
     // que la fórmula cúbica ordinaria NO puede resolver por división.
     const ninth=seed===0,problem=ninth?9:8;
     Object.assign(ex,{prompt:ninth?
       'En el polinomio característico p(s)=s³+2s²−s−2 se anula la fila s¹ de Routh. ¿Es ESTABLE o NO ESTABLE asintóticamente?':
       'En el polinomio característico p(s)=s³−5s+1 se anula el primer elemento de la fila s² de Routh. ¿Es ESTABLE o NO ESTABLE asintóticamente?',
       answer:'NO ESTABLE',answerType:'text',unit:'clasificación',steps:ninth?
       ['Routh presenta una fila nula: no aplicar sin más (bc−ad)/b.','Se factoriza p(s)=(s+2)(s−1)(s+1).',
        'Las raíces son −2, −1 y +1; existe una raíz positiva.','NO ESTABLE.']:
       ['La fila s² comienza por cero; exige ε positivo y el límite ε→0⁺.','El original halla dos cambios de signo en la primera columna.',
        'Hay dos raíces con parte real positiva.','NO ESTABLE.']});
     ex.sourcePage=`Volumen II · p. 136 (PDF, hoja 69) · problema ${problem}`;
     ex.source=ex.sourcePage+'. Datos originales reformulados; singularidad de Routh tratada expresamente.';
     ex.sourceType='ORIGINAL_REFORMULADO';
   }else{
     const a=2,b=pick([3,5,7]),c=pick([3,6]),d=pick([1,2,3]),ans=b*c>a*d?'ESTABLE':'NO ESTABLE';
     Object.assign(ex,{prompt:`Para p(s)=${a}s³+${b}s²+${c}s+${d}, indica ESTABLE o NO ESTABLE según Routh (sin casos singulares).`,answer:ans,answerType:'text',unit:'clasificación',steps:['La primera columna es [a,b,(bc−ad)/b,d].',`bc−ad=${b}·${c}−${a}·${d}=${b*c-a*d}.`,`Resultado ${ans}.`]});
   }
 }
 if(type==='primera12'){
   const Q=pick([100,500,1000]),W=pick([-100,50,200]),ans=Q-W;
   Object.assign(ex,{prompt:`Sistema cerrado: recibe calor Q=${Q} J y realiza trabajo firmado W=${W} J (positivo si sale del sistema). Calcula ΔU en J.`,answer:ans,answerType:'number',unit:'J',steps:['Primer principio: ΔU=Q−W.',`ΔU=${Q}−(${W})=${ans} J.`]});
 }
 if(type==='carnot12'){
   const Th=pick([400,500,600]),Tc=pick([200,250,300]),ans=100*(1-Tc/Th);
   Object.assign(ex,{prompt:`Máquina térmica reversible entre ${Th} K y ${Tc} K. ¿Cuál es el rendimiento máximo en %?`,answer:ans,answerType:'number',unit:'%',steps:['η_C=1−Tfría/Tcaliente.',`η=100·(1−${Tc}/${Th})=${ans} %.`]});
 }
 if(type==='onda13'){
   const Vrms=pick([120,230,240]),ans=Vrms*Math.SQRT2;
   Object.assign(ex,{prompt:`Una tensión senoidal tiene valor eficaz ${Vrms} V. Calcula el valor máximo (pico) en V.`,answer:ans,answerType:'number',unit:'V',tolerance:.03,steps:['V_ef=V_máx/√2.',`V_máx=${Vrms}·√2=${ans} V.`]});
 }
 if(type==='asincrono13'){
   const poles=pick([2,4,6]),f=50,ns=120*f/poles,nr=ns*pick([.9,.95,.98]),ans=100*(ns-nr)/ns;
   Object.assign(ex,{prompt:`Motor asíncrono a ${f} Hz con ${poles} polos y velocidad de rotor ${nr} rpm. Calcula el deslizamiento en %.`,answer:ans,answerType:'number',unit:'%',steps:[`n_s=120·${f}/${poles}=${ns} rpm.`,`s=100·(${ns}−${nr})/${ns}=${ans} %.`]});
 }
 return ex;
}
export function checkAnswer(ex,text,{reveal=false}={}){
 if(ex.answerType==='number'){
   // No aceptar números hexadecimales, Infinity o expresiones JavaScript como respuestas físicas.
   const input=String(text??'').trim().replace(',','.');
   if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(input))return {valid:false,reason:'Introduce una respuesta numérica válida.'};
   const value=Number(input),answer=Number(ex.answer);
   if(!Number.isFinite(value)||!Number.isFinite(answer))return {valid:false,reason:'Introduce una respuesta numérica finita.'};
   // La tolerancia absoluta fija de 0,005 aceptaba, por ejemplo, 0 ante un alargamiento de 0,001 mm.
   // Para magnitudes pequeñas se utiliza un porcentaje relativo y un suelo numérico de 1e-8;
   // los ejercicios que declaran una tolerancia explícita la conservan.
   const explicit=Number(ex.tolerance);
   const rawTolerance=ex.tolerance!==undefined&&Number.isFinite(explicit)&&explicit>=0
     ? Math.max(explicit,Math.abs(answer)*0.0001)
     : Math.max(1e-8,Math.min(.005,Math.abs(answer)*.005),Math.abs(answer)*.0001);
   // Algunos ejercicios importados declaran ±0,005 incluso al pedir deformaciones
   // adimensionales de 0,0003: limitarlo al 1 % evita aceptar el cero.
   // Un suelo absoluto de 1e-8, apropiado para CERO, era destructivo para
   // respuestas físicas no nulas aún más pequeñas (p.ej. 1e-10): admitía 0.
   // Para una respuesta distinta de cero, el error permitido se refiere a SU escala;
   // no se añade una epsilon absoluta de escala unitaria que vuelva a admitir 0.
   const magnitude=Math.abs(answer);
   const tolerance=magnitude===0?Math.min(rawTolerance,1e-8):
     magnitude<.5?Math.min(rawTolerance,magnitude*.01):rawTolerance;
   const numericalSlack=magnitude===0?0:Number.EPSILON*magnitude;
   const correct=Math.abs(value-answer)<=tolerance+numericalSlack;
   const shown=new Intl.NumberFormat('es-ES',{maximumSignificantDigits:8}).format(answer);
   const shownTolerance=tolerance<.001?tolerance.toPrecision(3):tolerance.toFixed(3);
   return {valid:true,correct,reason:(correct||reveal)?`Resultado de referencia: ${shown} ${ex.unit}. Tolerancia: ±${shownTolerance}.`:'Todavía no coincide. Comprueba las unidades, el despeje y el redondeo; tienes otra oportunidad.'};
 }
 const clean=s=>String(s??'').trim().toUpperCase().replace(/\s+/g,'');if(!clean(text))return {valid:false,reason:'Escribe una respuesta.'};
 return {valid:true,correct:clean(text)===clean(ex.answer),reason:(clean(text)===clean(ex.answer)||reveal)?`Respuesta de referencia: ${ex.answer}.`:'La respuesta no coincide. Comprueba el estado o la lógica y vuelve a intentarlo.'};
}
