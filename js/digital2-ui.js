import {esc,icon} from './view.js';
import {bcd,encoder,decoder,sevenSegments,BOOK_SEGMENTS,STANDARD_SEGMENTS,multiplexer,demultiplexer,arithmetic,compareBinary,halfAdder,fullAdder,halfSubtractor,fullSubtractor,rsLatch,flipFlop,simulateWave,counter,shiftRegister,binary} from './digital2.js';
export const IDS=['bcd','selectores','aritmetica-digital','comparadores','biestables','cronogramas','contadores'];
export const DIGITAL_DEFAULTS={
 bcd:{mode:'segments',digit:'6',code:'0110',variant:'libro',active:'alto'},
 selectores:{mode:'mux4',selector:'2',I0:'0',I1:'1',I2:'1',I3:'0',D:'1'},
 'aritmetica-digital':{mode:'sumar',width:'5',binaryA:'10001',binaryB:'11011',A:'1',B:'1',inBit:'0'},
 comparadores:{width:'4',binaryA:'1011',binaryB:'1001'},
 biestables:{type:'NOR',S:'1',R:'0',Q:'0',A:'1',B:'1',trigger:'subida',event:'subida'},
 cronogramas:{type:'JK',clock:'010101010101',previousClock:'0',initialQ:'0',trigger:'subida',A:'111111111111',B:'111111111111',S:'10011001',R:'01100110'},
 contadores:{mode:'contar',bits:'4',initial:'0',steps:'18',direction:'ascendente',modulo:'0',initialBits:'0000',input:'101101',shiftDirection:'derecha'}
};
const choices=(items,v)=>items.map(item=>{let [x,label]=Array.isArray(item)?item:[item,item];return `<option value="${esc(x)}" ${String(x)===String(v)?'selected':''}>${esc(label)}</option>`}).join('');
const fld=(label,id,value,items,hint='')=>`<div class="field"><label for="dig-${id}">${esc(label)}</label>${items?`<select data-field="${id}" id="dig-${id}">${choices(items,value)}</select>`:`<input data-field="${id}" id="dig-${id}" value="${esc(value)}" autocomplete="off" spellcheck="false"/>`}${hint?`<div class="small subtle">${esc(hint)}</div>`:''}</div>`;
const bitOptions=['0','1'];
const selectType=[['NOR','RS · NOR, activo alto'],['NAND','RS · NAND, activo bajo'],['D','Biestable D'],['JK','Biestable JK'],['T','Biestable T']];
const radioTrigger=[['subida','Flanco ascendente (↑)'],['bajada','Flanco descendente (↓)']];
const wrapper=(contents,help='')=>`<form id="calculator-form" novalidate>${contents}${help?`<div class="info">${esc(help)}</div>`:''}<div class="form-actions"><button class="btn btn-primary" type="submit">${icon('calculator',16)} Calcular y explicar</button><button class="btn btn-outline" type="button" data-action="reset-tool">Restablecer</button></div></form>`;
export function digitalForm(id,f){
 if(id==='bcd')return wrapper(
   fld('Operación','mode',f.mode,[['bcd','Decimal a BCD 8421'],['encode','Codificador decimal 10→4'],['decode','Decodificador BCD 4→10'],['segments','Decodificador a siete segmentos']])+(
   ['bcd','encode'].includes(f.mode)?fld(f.mode==='encode'?'Única entrada decimal activa':'Dígito decimal (0–9)','digit',f.digit):fld('Código BCD de entrada (4 bits)','code',f.code))+
   (f.mode==='segments'?fld('Representación del 6 y el 9','variant',f.variant,[['libro','Según el libro (6 sin a, 9 sin d)'],['convencional','Representación convencional']])+fld('Nivel de activación','active',f.active,[['alto','Activo a nivel alto (1)'],['bajo','Activo a nivel bajo (0)']]):''),
   'El BCD 8421 codifica cada dígito decimal por separado. Los códigos 1010–1111 no representan dígitos 0–9.');
 if(id==='selectores')return wrapper(fld('Tipo de circuito','mode',f.mode,[['mux2','Multiplexor 2→1'],['mux4','Multiplexor 4→1'],['demux2','Demultiplexor 1→2'],['demux4','Demultiplexor 1→4']])+fld('Selector en decimal','selector',f.selector,Array.from({length:f.mode.endsWith('2')?2:4},(_,i)=>[String(i),f.mode.endsWith('2')?`C=${i}`:`C₁C₀=${binary(i,2)}`]))+(
   f.mode.startsWith('mux')?Array.from({length:f.mode.endsWith('2')?2:4},(_,i)=>fld(`Entrada I${i}`,`I${i}`,f[`I${i}`],bitOptions)).join(''):fld('Dato de entrada D','D',f.D,bitOptions)),
   'En un multiplexor la salida solo depende de la entrada seleccionada; las demás entradas no condicionan ese resultado.');
 if(id==='aritmetica-digital'){
  const one=['semisum','sumador','semiresta','restador'].includes(f.mode);
  return wrapper(fld('Tipo de operación','mode',f.mode,[['sumar','Suma de números binarios'],['restar','Resta de números binarios'],['semisum','Semisumador de un bit'],['sumador','Sumador completo de un bit'],['semiresta','Semirrestador de un bit'],['restador','Restador completo de un bit']])+(
   one?fld('Entrada A','A',f.A,bitOptions)+fld('Entrada B','B',f.B,bitOptions)+(f.mode==='sumador'||f.mode==='restador'?fld(f.mode==='sumador'?'Acarreo de entrada Cin':'Préstamo de entrada Pin','inBit',f.inBit,bitOptions):''):
   fld('Anchura de los operandos','width',f.width,Array.from({length:8},(_,i)=>[i+1,`${i+1} bits`]))+fld('Operando A (binario)','binaryA',f.binaryA)+fld('Operando B (binario)','binaryB',f.binaryB)+fld(f.mode==='sumar'?'Acarreo inicial':'Préstamo inicial','inBit',f.inBit,bitOptions)),
   'Aritmética sin signo, entre 1 y 8 bits. Si hay desbordamiento o préstamo, se muestra por separado.');
 }
 if(id==='comparadores')return wrapper(fld('Anchura','width',f.width,Array.from({length:8},(_,i)=>[i+1,`${i+1} bits`]))+fld('Operando A en binario','binaryA',f.binaryA)+fld('Operando B en binario','binaryB',f.binaryB),'Se comparan números binarios SIN signo. Se obtienen A>B, A=B y A<B.');
 if(id==='biestables')return wrapper(fld('Tipo de biestable','type',f.type,selectType)+fld('Estado anterior Q(t)','Q',f.Q,bitOptions)+(
  ['NOR','NAND'].includes(f.type)?fld(f.type==='NOR'?'Entrada S (activa con 1)':'Entrada S̅ (activa con 0)','S',f.S,bitOptions)+fld(f.type==='NOR'?'Entrada R (activa con 1)':'Entrada R̅ (activa con 0)','R',f.R,bitOptions):
  fld(f.type==='D'?'Entrada D':f.type==='JK'?'Entrada J':'Entrada T','A',f.A,bitOptions)+(f.type==='JK'?fld('Entrada K','B',f.B,bitOptions):'')+fld('Disparo configurado','trigger',f.trigger,radioTrigger)+fld('Suceso en el reloj','event',f.event,[['subida','Flanco ascendente'],['bajada','Flanco descendente'],['ninguno','No hay flanco']])),
  'RS NOR y RS NAND tienen polaridades opuestas. Para RS se avisa de los estados prohibidos; los biestables D, JK y T usan flancos ideales discretos.');
 if(id==='cronogramas')return wrapper(fld('Tipo de circuito','type',f.type,selectType)+fld('Estado inicial Q','initialQ',f.initialQ,bitOptions)+(
   ['NOR','NAND'].includes(f.type)?fld(f.type==='NOR'?'Señal S (1 activa)':'Señal S̅ (0 activa)','S',f.S)+fld(f.type==='NOR'?'Señal R (1 activa)':'Señal R̅ (0 activa)','R',f.R):
   fld('Reloj CLK','clock',f.clock)+fld('Reloj justo antes de la primera muestra','previousClock',f.previousClock,bitOptions)+fld('Flanco de disparo','trigger',f.trigger,radioTrigger)+fld(f.type==='D'?'Señal D':f.type==='JK'?'Señal J':'Señal T','A',f.A)+(f.type==='JK'?fld('Señal K','B',f.B):'')),
  'Escribe la misma cantidad de muestras en cada señal. El modelo es por muestras discretas, sin retardos de propagación, rebotes ni oscilaciones reales.');
 if(id==='contadores')return wrapper(fld('Operación','mode',f.mode,[['contar','Contador de impulsos'],['registro','Registro de desplazamiento']])+fld('Número de biestables','bits',f.bits,Array.from({length:7},(_,i)=>[i+2,`${i+2} bits`]))+(
 f.mode==='contar'?fld('Módulo (0 = 2ⁿ)','modulo',f.modulo)+fld('Estado inicial decimal','initial',f.initial)+fld('Número de impulsos','steps',f.steps)+fld('Sentido de cuenta','direction',f.direction,[['ascendente','Ascendente'],['descendente','Descendente']]):
 fld('Estado inicial binario','initialBits',f.initialBits)+fld('Secuencia de entrada en serie','input',f.input)+fld('Sentido de desplazamiento','shiftDirection',f.shiftDirection,[['derecha','A la derecha; nuevo bit entra por la izquierda'],['izquierda','A la izquierda; nuevo bit entra por la derecha']])),
 'Simulación secuencial ideal: una transición por impulso, sin tiempos de propagación. El módulo puede ser menor que 2ⁿ.');
 return '';
}
const table=(headers,rows)=>`<div class="table-wrap"><table class="result-table"><thead><tr>${headers.map(h=>`<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>`<tr>${row.map(x=>`<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const result=(value,unit,formula,steps,extra='',warning='')=>({value:String(value),unit,formula,steps,extra,warning,raw:value});
const nice=v=>typeof v==='number'?new Intl.NumberFormat('es-ES',{maximumFractionDigits:6}).format(v):String(v);
export function segmentsSvg(lit){
 const coords={a:[28,14,66,10],b:[91,26,10,53],c:[91,91,10,53],d:[28,147,66,10],e:[14,91,10,53],f:[14,26,10,53],g:[28,80,66,10]};
 return `<svg viewBox="0 0 117 170" role="img" aria-label="Representación de los siete segmentos iluminados" style="width:170px;max-width:70%;height:auto;display:block;margin:12px auto"><rect width="117" height="170" rx="15" fill="#13223a"/>${Object.entries(coords).map(([k,[x,y,w,h]],i)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${lit[i]==='1'?'#f0ba55':'#33435d'}"/>`).join('')}</svg>`;
}
function waveform(data){
 const signals=Object.entries(data.signals).map(([name,values])=>[name,values]);
 signals.push(['Q',data.rows.map(r=>r.q===null?'X':r.q)]);
 return `<div class="timing-scroll"><div class="timing-chart" style="--samples:${data.rows.length}" role="img" aria-label="Cronogramas digitales por muestras; consulta también la tabla de estados"><div class="timing-row timing-label"><span>Muestra</span>${data.rows.map(r=>`<span>${r.t}</span>`).join('')}</div>${signals.map(([name,values])=>`<div class="timing-row"><strong>${esc(name)}</strong>${values.map(v=>`<span class="timing-bit ${v===1?'high':v===null||v==='X'?'unknown':'low'}">${esc(v)}</span>`).join('')}</div>`).join('')}</div></div>`;
}
function muxSvg(count,selected,mode,values){
 const h=85+count*33;const mid=Math.floor(h/2);const labels=Array.from({length:count},(_,i)=>i);
 const inputs=mode==='mux'?labels.map(i=>{const y=57+i*33,active=i===selected;return `<path d="M90 ${y} H170" stroke="${active?'var(--blue)':'var(--muted)'}" stroke-width="${active?4:2}"/><text x="8" y="${y-5}" fill="var(--ink)" font-size="13">I${i}=${values[i]}</text>`;}).join(''):`<path d="M70 ${mid} H170" stroke="var(--blue)" stroke-width="3"/><text x="12" y="${mid-10}" fill="var(--ink)" font-size="13">D</text>`;
 const outputs=mode==='mux'?`<path d="M325 ${mid} H442" stroke="var(--blue)" stroke-width="3"/><text x="377" y="${mid-10}" fill="var(--ink)" font-size="13">F</text>`:labels.map(i=>{const y=57+i*33,active=i===selected;return `<path d="M325 ${y} H390" stroke="${active?'var(--blue)':'var(--muted)'}" stroke-width="${active?4:2}"/><text x="394" y="${y+4}" fill="var(--ink)" font-size="13">O${i}=${values[i]}</text>`;}).join('');
 return `<svg viewBox="0 0 460 ${h}" class="diagram" role="img" aria-label="Esquema didáctico de ${mode==='mux'?'multiplexor':'demultiplexor'} ${count} canales"><rect x="170" y="14" width="155" height="${h-32}" rx="14" fill="var(--surface3)" stroke="var(--blue)" stroke-width="2"/><text x="247" y="35" fill="var(--ink)" font-size="13" text-anchor="middle">${mode==='mux'?'MULTIPLEXOR':'DEMULTIPLEXOR'}</text>${inputs}${outputs}<text x="247" y="${h-4}" fill="var(--ink)" font-size="13" text-anchor="middle">Selector: ${binary(selected,count===2?1:2)}</text></svg>`;
}
export function calculateDigital(id,f){
 if(id==='bcd'){
   if(f.mode==='bcd'){const code=bcd(f.digit);return result(code,'BCD 8421','Dígito decimal → bits 8, 4, 2, 1',[`Dígito decimal: ${f.digit}.`,`Descomponer ${f.digit} en pesos 8, 4, 2 y 1.`,`Escribir el código de cuatro bits: ${code}.`],table(['8','4','2','1'],[[...code]]));}
   if(f.mode==='encode'){const e=encoder(f.digit);return result(e.code,'BCD 8421',`E${e.input}=1 ⇒ BCD=${e.code}`,[`Validar una única entrada activa entre E0 y E9.`,`La entrada activa E${e.input} representa el dígito ${e.input}.`,`Las cuatro salidas codificadas son ${e.code}.`],table(['Entrada activa','Salida BCD'],[[`E${e.input}`,e.code]]));}
   const code=String(f.code).trim();const d=decoder(code);
   if(f.mode==='decode')return result(`D${d.digit}=1`,'10 salidas',`BCD ${binary(d.digit,4)} ⇒ salida ${d.digit}`,[`Interpretar ${code} en BCD 8421: decimal ${d.digit}.`,`Activar solo D${d.digit}; las otras nueve salidas valen 0.`],table(Array.from({length:10},(_,i)=>`D${i}`),[d.outputs]));
   if(f.mode==='segments'){
     const s=sevenSegments(code,{variant:f.variant,active:f.active});
     return result(s.signals,`a…g · ${f.active==='alto'?'activo alto':'activo bajo'}`,'Orden de salidas: a, b, c, d, e, f, g',[
       `El código BCD ${code} representa el dígito ${s.digit}.`,
       `Seleccionar el patrón ${f.variant==='libro'?'del volumen I (pág. 51)':'convencional'}: ${s.illuminated}.`,
       `Aplicar ${f.active==='alto'?'activación alta (1 iluminado)':'activación baja (0 iluminado)'}: ${s.signals}.`
     ],`${segmentsSvg(s.illuminated)}${table(['a','b','c','d','e','f','g'],[[...s.signals]])}<div class="info">Los códigos 1010–1111 no son dígitos BCD decimales. Modelo del libro: 6 sin segmento a y 9 sin segmento d.</div>`);
   }
   throw Error('Operación de codificación no reconocida.');
 }
 if(id==='selectores'){
   const count=f.mode.endsWith('2')?2:4,sel=Number(f.selector);
   if(f.mode.startsWith('mux')){
     const v=Array.from({length:count},(_,i)=>f[`I${i}`]);const r=multiplexer(v,sel);
     const rows=Array.from({length:count},(_,i)=>[binary(i,count===2?1:2),`I${i}`,r.inputs[i]]);
     return result(r.output,'bit',`F=I${r.selected} para selector ${r.selector}`,[
       `Leer el selector ${r.selector}: se elige la entrada I${r.selected}.`,
       `Las otras entradas no influyen en la salida para este selector (sin declararlas valores desconocidos).`,
       `La entrada seleccionada vale I${r.selected}=${r.output}, por tanto F=${r.output}.`
     ],`${muxSvg(count,sel,'mux',r.inputs)}${table(['Selector','Entrada elegida','Valor'],rows)}`);
   }
   const r=demultiplexer(f.D,sel,count);
   return result(r.outputs.join(''),'salidas O0…',`O${r.selected}=D; las demás salidas=0`,[
      `Leer selector ${binary(sel,count===2?1:2)}: se selecciona O${sel}.`,`Transmitir D=${r.input} a O${sel}.`,`Mantener las otras salidas inactivas (0): ${r.outputs.join('')}.`
   ],`${muxSvg(count,sel,'demux',r.outputs)}${table(Array.from({length:count},(_,i)=>`O${i}`),[r.outputs])}`);
 }
 if(id==='aritmetica-digital'){
    const type=f.mode;
    if(['semisum','sumador','semiresta','restador'].includes(type)){
      const op=type==='semisum'?halfAdder(f.A,f.B):type==='sumador'?fullAdder(f.A,f.B,f.inBit):type==='semiresta'?halfSubtractor(f.A,f.B):fullSubtractor(f.A,f.B,f.inBit);
      const isSum=type==='semisum'||type==='sumador',out=isSum?op.sum:op.difference,secondary=isSum?op.carry:op.borrow;
      return result(`${out} · ${secondary}`,isSum?'S y C':'D y P',isSum?(type==='semisum'?'S=A⊕B; C=A·B':'S=A⊕B⊕Cin; Cout=AB+Cin(A⊕B)'):(type==='semiresta'?'D=A⊕B; P=¬A·B':'D=A⊕B⊕Pin; Pout=¬A·B+¬(A⊕B)Pin'),[
        `Entradas: A=${f.A}, B=${f.B}${type==='sumador'||type==='restador'?`, ${isSum?'Cin':'Pin'}=${f.inBit}`:''}.`,
        `Calcular el bit ${isSum?'suma':'diferencia'} mediante XOR: ${out}.`,
        `Determinar ${isSum?'el acarreo':'el préstamo'} de salida: ${secondary}.`
      ],table([isSum?'Suma S':'Diferencia D',isSum?'Acarreo C':'Préstamo P'],[[out,secondary]]));
    }
    const x=arithmetic(f.binaryA,f.binaryB,{operation:type,width:Number(f.width),carryIn:f.inBit});
    const warn=x.overflow?'Hay acarreo de salida. El resultado excede la anchura fija sin signo.':x.borrowOut?'Hay préstamo final: resultado negativo en aritmética sin signo. El patrón representa un valor módulo 2ⁿ.':'';
    return result(x.extended,'binario',type==='sumar'?'Suma por etapas: S=A⊕B⊕Cin; Cout=AB+Cin(A⊕B)':'Resta por etapas: D=A⊕B⊕Pin; Pout=¬AB+¬(A⊕B)Pin',[
      `Convertir A=${f.binaryA}₂ (${x.A}) y B=${f.binaryB}₂ (${x.B}).`,
      `Trabajar con ${x.width} bits, desde el menos significativo.`,
      ...x.stages.map(s=>`Bit ${s.position}: ${s.A} ${type==='sumar'?'+':'−'} ${s.B}; ${type==='sumar'?'acarreo':'préstamo'} anterior ${s.input}; bit=${s.output}, salida=${s.carry}.`),
      `Resultado exacto en decimal: ${x.exact}. Salida binaria: ${x.extended}.`
    ],`${table(['Bit (desde la derecha)','A','B','Entrada','Resultado','Salida'],x.stages.map(s=>[s.position,s.A,s.B,s.input,s.output,s.carry]))}<div class="info">${warn||'No hay desbordamiento ni préstamo final.'}</div>`,warn);
 }
 if(id==='comparadores'){
   const r=compareBinary(f.binaryA,f.binaryB,Number(f.width)),relation=r.gt?'A > B':r.lt?'A < B':'A = B';
   return result(relation,'comparación','(A>B) ⊕ (A=B) ⊕ (A<B) = 1',[
    `Interpretar A=${f.binaryA}₂ como ${r.A} decimal y B=${f.binaryB}₂ como ${r.B}.`,
    `Comparar los bits desde el más significativo hasta encontrar el primero distinto.`,
    `Solo una salida puede estar activa: mayor=${r.gt}, igual=${r.eq}, menor=${r.lt}.`
   ],table(['A>B','A=B','A<B'],[[r.gt,r.eq,r.lt]]));
 }
 if(id==='biestables'){
   if(['NOR','NAND'].includes(f.type)){
     const r=rsLatch(f.type,f.S,f.R,f.Q),forbidden=r.q===null;
     const rows=Array.from({length:4},(_,i)=>{const s=(i>>1)&1,b=i&1,ans=rsLatch(f.type,s,b,f.Q);return [s,b,ans.q===null?'X':ans.q,ans.status];});
     return result(forbidden?'Estado prohibido':r.q,forbidden?'indeterminado':'bit',f.type==='NOR'?'RS NOR: S,R activos con 1':'RS NAND: S̅,R̅ activos con 0',[
       `Modelo seleccionado: RS ${f.type}; Q inicial=${f.Q}.`,
       `Entradas S=${f.S}, R=${f.R}.`,
       forbidden?`No se asigna un valor Q arbitrario: ${r.note}`:`La operación es «${r.status}» y el estado final Q=${r.q}.`
     ],table([f.type==='NAND'?'S̅':'S',f.type==='NAND'?'R̅':'R','Q siguiente','Operación'],rows),r.note||'');
   }
   const x=flipFlop({type:f.type,q:f.Q,a:f.A,b:f.B,event:f.event,trigger:f.trigger});
   return result(x.q,'bit',f.type==='D'?'Q₊=D en el flanco activo':f.type==='T'?'Q₊=Q⊕T en el flanco activo':'JK: 00 mantiene, 01 reinicia, 10 activa, 11 conmuta',[
     `El estado inicial Q=${f.Q}. Disparo configurado: ${f.trigger}.`,
     `El suceso de reloj indicado es «${f.event}». ${x.triggered?'Sí coincide con el disparo.':'No coincide: Q conserva su valor.'}`,
     `Entradas: ${f.type==='JK'?`J=${f.A}, K=${f.B}`:f.type+'='+f.A}. Resultado Q=${x.q}.`
   ],table(['Q anterior','Q nuevo','Disparo'],[[f.Q,x.q,x.triggered?'Sí':'No']]));
 }
 if(id==='cronogramas'){
   const x=simulateWave({type:f.type,clock:f.clock,initialQ:f.initialQ,previousClock:f.previousClock,trigger:f.trigger,S:f.S,R:f.R,A:f.A,B:f.B});
   const undefinedRows=x.rows.filter(row=>row.q===null).length;
   const columns=['Muestra',...Object.keys(x.signals),...(['NOR','NAND'].includes(f.type)?[]:['Flanco']),'Q','Operación'];
   const rows=x.rows.map(r=>[r.t,...Object.keys(x.signals).map(k=>r[k]),...(['NOR','NAND'].includes(f.type)?[]:[r.clockEvent]),r.q===null?'X':r.q,r.action]);
   return result(x.finalQ===null?'X':x.finalQ,'Q final',`Q₊ = f(entradas, Q, ${x.trigger})`,[
      `Estado inicial Q=${f.initialQ}, modelo ${f.type}.`,
      `Evaluar ${x.rows.length} muestras en el orden temporal indicado.`,
      ...x.rows.map(row=>`Muestra ${row.t}: ${row.action}${row.clockEvent==='—'?'':`, flanco ${row.clockEvent}`} → Q=${row.q===null?'X (prohibido)':row.q}.`),
      `Estado final: ${x.finalQ===null?'indeterminado (X)':x.finalQ}.`
   ],`${waveform(x)}${table(columns,rows)}<div class="info">Los niveles se representan por muestra, no como señal analógica de tiempo continuo. X indica estado no determinado por el modelo.</div>`,undefinedRows?`Hay ${undefinedRows} muestras con estado RS indeterminado. No se simulan riesgos ni tiempos de propagación.`:'');
 }
 if(id==='contadores'){
   if(f.mode==='registro'){
     const x=shiftRegister({bits:f.bits,initial:f.initialBits,input:f.input,direction:f.shiftDirection});
     return result(x.final,'estado final',f.shiftDirection==='derecha'?'Q siguiente = entrada serie + Q[0…n−2]':'Q siguiente = Q[1…n−1] + entrada serie',[
       `Registro de ${x.bits} bits, estado inicial ${f.initialBits}.`,
       `Desplazar ${f.shiftDirection} una posición por cada impulso.`,
       `La secuencia de entrada es ${f.input}.`,
       `Después de ${x.rows.length-1} impulsos, estado final ${x.final}.`
     ],table(['Impulso','Entrada','Salida serie','Contenido'],x.rows.map(r=>[r.pulse,r.input,r.output,r.bits])));
   }
   const x=counter({bits:f.bits,initial:f.initial,steps:f.steps,modulo:f.modulo,direction:f.direction});
   return result(binary(x.final,x.bits),`estado final (${x.final})`,'Q₊=(Q ± 1) módulo M',[
     `Contador de ${x.bits} bits con módulo ${x.modulo}.`,
     `Partir del estado decimal ${f.initial}.`,
     `Avanzar ${f.steps} impulsos en sentido ${f.direction}.`,
     `Estado final ${x.final} = ${binary(x.final,x.bits)}₂.`
   ],`${table(['Impulso','Decimal','Binario'],x.rows.map(r=>[r.pulse,r.value,r.binary]))}<div class="info">Los contadores asíncronos reales tienen retardos de propagación; esta representación muestra estados estables después de cada impulso.</div>`);
 }
 throw Error('Herramienta digital no disponible.');
}
