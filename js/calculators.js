import {ADVANCED_IDS,ADVANCED_DEFAULTS,advancedForm,calculateAdvanced} from './advanced-ui.js';
import {DIGITAL_DEFAULTS,digitalForm,calculateDigital,IDS as DIGITAL_IDS} from './digital2-ui.js';
import {esc,icon} from './view.js';
import {convertBase,solvePulleys,solveGears,solveTrain,solveTorque,solveEfficiency,fmt} from './math.js';
import {truthTable,canonical,minimizeBoolean,parseIndices,grayMap,compareBoolean,gateValue,countEdges} from './logic.js';
import {EXAMPLES,compileNetwork,evaluateNetwork,tableNetwork,networkSvg} from './network.js';

export const DEFAULTS={
 ...DIGITAL_DEFAULTS,
 ...ADVANCED_DEFAULTS,
 bases:{number:'173',from:'10',to:'2'},
 redes:{script:EXAMPLES.nand,A:'1',B:'0',C:'1',D:'0'},
 boolean:{mode:'tabla',expression:'A(B+C)',other:'A·B + A·C'},
 karnaugh:{n:'3',ones:'1,3,5,7',dcs:''},
 gates:{mode:'puerta',gate:'NAND',A:'1',B:'1',C:'0',notA:'no',notB:'no',signal:'0011010',expression:'A·B + C',gate1:'Y',gate2:'O',rule:'y_no'},
 poleas:{mode:'abierta',unknown:'n2',n1:'1200',n1Unit:'rpm',n2:'',n2Unit:'rpm',D1:'100',D1Unit:'mm',D2:'250',D2Unit:'mm'},
 engranajes:{unknown:'n2',n1:'1200',n1Unit:'rpm',n2:'',n2Unit:'rpm',D1:'20',D2:'60'},
 trenes:{input:'1200',stages:'20/60, 15/45'},
 potencia:{mode:'par',unknown:'P',P:'',PUnit:'W',M:'10',MUnit:'N·m',n:'1200',nUnit:'rpm',input:'1000',output:'800',efficiency:'.8',effUnknown:'efficiency'}
};
const options=(values,selected)=>values.map(item=>{const [v,label]=Array.isArray(item)?item:[item,item];return `<option value="${esc(v)}" ${String(v)===String(selected)?'selected':''}>${esc(label)}</option>`;}).join('');
const field=(label,name,value,{type='text',hint='',unit=null,choices=null,disabled=false}={})=>{
 const id=`field-${name}`;const ctrl=choices?`<select id="${id}" data-field="${name}" ${disabled?'disabled':''}>${options(choices,value)}</select>`:`<input id="${id}" data-field="${name}" type="${type==='number'?'text':type}" value="${esc(value)}" ${disabled?'disabled':''} ${type==='number'?'inputmode="decimal"':''}/>`;
 return `<div class="field"><label for="${id}">${esc(label)}</label>${unit?`<div class="field-row">${ctrl}<select data-field="${name}Unit" aria-label="Unidad de ${esc(label)}">${options(unit.choices,unit.value)}</select></div>`:ctrl}${hint?`<div class="small subtle">${esc(hint)}</div>`:''}</div>`;
};
const formTemplate=(contents,info='')=>`<form id="calculator-form" novalidate>${contents}${info?`<div class="info">${info}</div>`:''}<div class="form-actions"><button type="submit" class="btn btn-primary">${icon('calculator',16)} Calcular y explicar</button><button type="button" class="btn btn-outline" data-action="reset-tool">Restablecer</button></div></form>`;
const speedUnit=(f,name)=>({choices:['rpm','rad/s'],value:f[name+'Unit']});
const diamUnit=(f,name)=>({choices:['mm','cm','m'],value:f[name+'Unit']});
export function renderCalculatorForm(id,f){
 if(ADVANCED_IDS.includes(id))return advancedForm(id,f);
 if(DIGITAL_IDS.includes(id))return digitalForm(id,f);
 if(id==='bases')return formTemplate(field('Número entero', 'number',f.number,{hint:'Se admiten dígitos 0–9 y A–F y signo negativo.'})+field('Base de origen','from',f.from,{choices:[2,8,10,16,3,4,5,6,7,9,11,12,13,14,15].map(x=>[x,`Base ${x}`])})+field('Base de destino','to',f.to,{choices:[2,8,10,16,3,4,5,6,7,9,11,12,13,14,15].map(x=>[x,`Base ${x}`])}),'La conversión es exacta porque se realizan operaciones enteras; no hay redondeos.');
 if(id==='boolean')return formTemplate(field('Herramienta','mode',f.mode,{choices:[['tabla','Tabla de verdad y formas canónicas'],['comparar','Comparar dos funciones']]})+field('Expresión lógica F','expression',f.expression,{hint:'Ejemplos: A(B+C), !A + B, A^B, A\'·B. Y=·, O=+, NO=!.'})+(f.mode==='comparar'?field('Segunda expresión G','other',f.other):''),'Prioridad: NO → Y → XOR → O. La multiplicación implícita A(B+C) se interpreta como A·(B+C).');
 if(id==='karnaugh')return formTemplate(field('Número de variables','n',f.n,{choices:[['2','2 (A,B)'],['3','3 (A,B,C)'],['4','4 (A,B,C,D)']]})+field('Minterminos con salida 1','ones',f.ones,{hint:'Ejemplo: 1, 3, 5, 7. Los índices empiezan en 0.'})+field('Estados indiferentes (X)','dcs',f.dcs,{hint:'Opcional. Úsalos solo si el enunciado los permite.'}),'El algoritmo busca una suma de productos mínima en número de términos y, después, en número de literales. Se comprueban todos los estados definidos.');
 if(id==='gates')return formTemplate(field('Tipo de herramienta','mode',f.mode,{choices:[['puerta','Simulador de puerta lógica'],['editor','Editor guiado de dos puertas'],['condiciones','Constructor de condiciones'],['universales','Equivalencias NAND y NOR'],['senal','Análisis de flancos digitales']]})+
  (f.mode==='puerta'?field('Puerta','gate',f.gate,{choices:['Y','O','XOR','NAND','NOR','NO']})+field('Entrada A','A',f.A,{choices:['0','1']})+(f.gate==='NO'?'':field('Entrada B','B',f.B,{choices:['0','1']}))+field('¿Negar A antes de entrar?','notA',f.notA,{choices:[['no','No'],['si','Sí']]})+(f.gate==='NO'?'':field('¿Negar B antes de entrar?','notB',f.notB,{choices:[['no','No'],['si','Sí']]})):
  f.mode==='editor'?field('Primera puerta (A,B)','gate1',f.gate1,{choices:['Y','O','XOR','NAND','NOR']})+field('Segunda puerta (salida de puerta 1, C)','gate2',f.gate2,{choices:['Y','O','XOR','NAND','NOR']})+field('Entrada A','A',f.A,{choices:['0','1']})+field('Entrada B','B',f.B,{choices:['0','1']})+field('Entrada C','C',f.C,{choices:['0','1']}):f.mode==='condiciones'?field('Condición de activación','rule',f.rule,{choices:[['y_no','Activar si hay presencia A y NO emergencia E'],['o_no','Activar si hay presencia A o NO emergencia E'],['ambas','Activar si hay presencia A y autorización E'],['alguna','Activar si hay presencia A o autorización E']]})+field('Señal A','A',f.A,{choices:['0','1']})+field('Señal E','B',f.B,{choices:['0','1']}):f.mode==='universales'?field('Función F (hasta 4 variables)','expression',f.expression,{hint:'Ejemplo: A·B + C.'}):field('Secuencia de bits (0 y 1)','signal',f.signal,{hint:'2 a 100 muestras, a intervalos iguales.'})),'Las equivalencias NAND/NOR son lógicas, no un simulador de retardos eléctricos físicos.');
 if(id==='redes')return formTemplate(
   `<div class="field"><label for="circuit-script">Red de puertas lógicas</label>
   <textarea id="circuit-script" data-field="script" rows="8" spellcheck="false" class="network-editor">${esc(f.script)}</textarea>
   <p class="small subtle">Una puerta por línea: T1 = NAND(A,B). La última línea es F = O(T1,C). Referencias válidas: A–D, 0, 1 y puertas anteriores T1–T12. Edita las conexiones directamente.</p></div>
   <div class="form-actions" style="margin:0 0 12px">
      <button type="button" class="btn btn-outline small" data-action="network-example" data-example="nand">Ejemplo NAND</button>
      <button type="button" class="btn btn-outline small" data-action="network-example" data-example="nor">Ejemplo NOR</button>
      <button type="button" class="btn btn-outline small" data-action="network-example" data-example="mixta">Ejemplo mixto</button>
      <button type="button" class="btn btn-soft small" data-action="network-add">Añadir etapa final</button>
   </div>`+
   ['A','B','C','D'].map(v=>field('Valor de '+v,v,f[v],{choices:['0','1']})).join(''),
   'Modelo combinacional estático: sin retardos, biestables ni retroalimentación. No representa niveles eléctricos reales.'
  );
 if(id==='poleas')return formTemplate(field('Tipo de transmisión','mode',f.mode,{choices:[['abierta','Correa abierta'],['cruzada','Correa cruzada'],['friccion','Ruedas exteriores de fricción']]})+field('¿Qué magnitud quieres calcular?','unknown',f.unknown,{choices:[['n2','Velocidad conducida n₂'],['n1','Velocidad motriz n₁'],['D1','Diámetro motriz D₁'],['D2','Diámetro conducido D₂']]})+
 field('Velocidad motriz n₁','n1',f.n1,{type:'number',unit:speedUnit(f,'n1'),disabled:f.unknown==='n1'})+field('Diámetro motriz D₁','D1',f.D1,{type:'number',unit:diamUnit(f,'D1'),disabled:f.unknown==='D1'})+field('Velocidad conducida n₂','n2',f.n2,{type:'number',unit:speedUnit(f,'n2'),disabled:f.unknown==='n2'})+field('Diámetro conducido D₂','D2',f.D2,{type:'number',unit:diamUnit(f,'D2'),disabled:f.unknown==='D2'}),'Modelo ideal sin deslizamiento. El sentido de giro depende de la disposición de la correa o del contacto entre ruedas.');
 if(id==='engranajes')return formTemplate(field('¿Qué magnitud quieres calcular?','unknown',f.unknown,{choices:[['n2','Velocidad conducida n₂'],['n1','Velocidad motriz n₁'],['D1','Dientes motrices Z₁'],['D2','Dientes conducidos Z₂']]})+field('Velocidad motriz n₁','n1',f.n1,{type:'number',unit:speedUnit(f,'n1'),disabled:f.unknown==='n1'})+field('Dientes de la rueda motriz Z₁','D1',f.D1,{type:'number',disabled:f.unknown==='D1'})+field('Velocidad conducida n₂','n2',f.n2,{type:'number',unit:speedUnit(f,'n2'),disabled:f.unknown==='n2'})+field('Dientes de la rueda conducida Z₂','D2',f.D2,{type:'number',disabled:f.unknown==='D2'}),'Modelo ideal de dos engranajes exteriores; dientes enteros positivos y sentido de giro opuesto.');
 if(id==='trenes')return formTemplate(field('Velocidad de entrada (rpm)','input',f.input,{type:'number'})+field('Etapas: dientes motrices/conducidos','stages',f.stages,{hint:'Escribe: 20/60, 15/45. Se admiten hasta ocho etapas.'}),'Cada pareja es un engrane exterior independiente y cada salida de etapa comparte eje con la siguiente entrada. No es válido para epicicloidales.');
 if(id==='potencia')return formTemplate(field('Operación','mode',f.mode,{choices:[['par','Potencia, par y velocidad'],['rendimiento','Rendimiento de transmisión']]})+
  (f.mode==='par'?field('Magnitud desconocida','unknown',f.unknown,{choices:[['P','Potencia P'],['M','Par M'],['n','Velocidad n']]})+field('Potencia P','P',f.P,{type:'number',unit:{choices:['W','kW','CV'],value:f.PUnit},disabled:f.unknown==='P'})+field('Par M','M',f.M,{type:'number',unit:{choices:['N·m','N·cm'],value:f.MUnit},disabled:f.unknown==='M'})+field('Velocidad n','n',f.n,{type:'number',unit:speedUnit(f,'n'),disabled:f.unknown==='n'}):
  field('Magnitud desconocida','effUnknown',f.effUnknown,{choices:[['efficiency','Rendimiento η'],['input','Potencia de entrada (W)'],['output','Potencia útil (W)']]})+field('Potencia de entrada (W)','input',f.input,{type:'number',disabled:f.effUnknown==='input'})+field('Potencia útil (W)','output',f.output,{type:'number',disabled:f.effUnknown==='output'})+field('Rendimiento (0–1)','efficiency',f.efficiency,{type:'number',disabled:f.effUnknown==='efficiency'})),'P = M·ω; la potencia mecánica se expresa en vatios y el par en newton·metro. El rendimiento se aplica por separado.');
 throw Error('Herramienta desconocida.');
}
const step=(x)=>`<div class="step">${esc(x)}</div>`;
const make=(value,unit,steps,{formula='',extra='',warning='',raw=value}={})=>({value:String(value),unit:String(unit),formula,steps,extra,warning,raw});
const rowTable=(head,rows)=>`<div class="table-wrap"><table class="result-table"><thead><tr>${head.map(x=>`<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>`<tr>${row.map(x=>`<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const nice=(v,d)=>fmt(v,d);
function transmissionDiagram(gear=false,mode='abierta'){
 const crossed=mode==='cruzada';const wheel=mode==='friccion';
 const circles=gear?`<circle cx="110" cy="105" r="57" fill="var(--surface3)" stroke="var(--blue)" stroke-width="3"/><circle cx="242" cy="105" r="75" fill="var(--surface3)" stroke="var(--blue)" stroke-width="3"/>`:`<circle cx="102" cy="108" r="43" fill="var(--surface3)" stroke="var(--blue)" stroke-width="3"/><circle cx="250" cy="108" r="59" fill="var(--surface3)" stroke="var(--blue)" stroke-width="3"/>`;
 const belts=gear||wheel?'':crossed?'<path d="M111 65L241 166M111 151L241 49" stroke="#c8974b" stroke-width="5" fill="none" stroke-linecap="round"/>':'<path d="M101 65L250 49M101 151L250 167" stroke="#c8974b" stroke-width="5" fill="none" stroke-linecap="round"/>';
 return `<svg class="diagram" viewBox="0 0 365 220" role="img" aria-label="Esquema conceptual de ${gear?'dos engranajes exteriores':wheel?'ruedas de fricción exteriores':crossed?'correa cruzada':'correa abierta'}: rueda motriz izquierda y conducida derecha"><g>${belts}${circles}</g><g stroke="var(--blue)" stroke-width="2"><path d="M95 108h14m-7-7v14M243 108h14m-7-7v14"/></g><g fill="var(--ink)" font-size="13" text-anchor="middle"><text x="102" y="104">${gear?'Z₁':'D₁'}</text><text x="250" y="102">${gear?'Z₂':'D₂'}</text><text x="102" y="204">Motriz · n₁</text><text x="250" y="204">Conducida · n₂</text></g></svg><p class="small subtle">Esquema orientativo, no a escala. Las magnitudes deben corresponder a un montaje físicamente compatible.</p>`;
}

export function calculate(id,f,digits=3){
 if(ADVANCED_IDS.includes(id))return calculateAdvanced(id,f,digits);
 if(DIGITAL_IDS.includes(id))return calculateDigital(id,f,digits);
 if(id==='bases'){
   const out=convertBase(f.number,f.from,f.to);const text=`${f.number} (base ${f.from}) = ${out.value} (base ${f.to})`;const digits=String(f.number).replace(/^-/, '').toUpperCase();const expansion=digits.length<=12?digits.split('').map((c,i)=>`${parseInt(c,16)}×${f.from}^${digits.length-1-i}`).join(' + '):'expansión posicional de todos los dígitos';
   return make(out.value,`base ${out.baseTo}`,[`Verificar que los dígitos de ${f.number} pertenecen a la base ${f.from}.`,`Aplicar la expansión posicional: ${expansion}. En base 10 vale ${out.decimal}.`,`Representar el mismo valor en base ${f.to}: ${out.value}.`],{formula:'N = ∑ dᵢ · bⁱ',extra:`<div class="callout">${esc(text)}. Conversión exacta sin redondeos.</div>`});
 }
 if(id==='boolean'){
   const table=truthTable(f.expression);
   if(f.mode==='comparar'){
     const comp=compareBoolean(f.expression,f.other);
     const rows=comp.differences.slice(0,8).map(x=>[comp.vars.map(v=>x.values[v]).join(''),x.output,'Distinta']);
     return make(comp.equivalent?'Equivalentes':'No equivalentes','funciones',[
       `Analizar F=${f.expression} y G=${f.other} con la prioridad NO, Y, XOR, O.`,`Construir la tabla para ${comp.vars.length} variables: ${2**comp.vars.length} combinaciones.`,`Comparar las salidas para cada combinación: ${comp.differences.length} diferencias.`],{formula:'F ≡ G si sus tablas de verdad coinciden',extra:comp.equivalent?'<div class="callout success">Las funciones producen idéntica salida para todas las combinaciones.</div>':`<div class="callout error">Existe al menos una combinación con salidas diferentes.</div>${rowTable(['Entradas','Salida F','Comparación'],rows)}`});
   }
   const {ones,zeros,sum,product}=canonical(table);
   const headers=[...table.vars,'F'];const rows=table.rows.map(r=>[...table.vars.map(v=>r.values[v]),r.output]);
   return make(ones.length===0?'F = 0':ones.length===table.rows.length?'F = 1':`Σm(${ones.join(', ')})`,'función booleana',[
     `Identificar variables: ${table.vars.join(', ')||'ninguna (función constante)'}.`,`Evaluar F=${f.expression} en las ${table.rows.length} combinaciones posibles.`,`Minterminos con salida 1: ${ones.join(', ')||'ninguno'}. Maxterminos con salida 0: ${zeros.join(', ')||'ninguno'}.`],{formula:`F = ${f.expression}`,extra:`<h3>Tabla de verdad</h3>${rowTable(headers,rows)}<h3>Formas canónicas</h3><div class="formula mono">Suma de productos: ${esc(sum)}</div><div class="formula mono">Producto de sumas: ${esc(product)}</div>`});
 }
 if(id==='karnaugh'){
   const n=Number(f.n),ones=parseIndices(f.ones,n),dcs=parseIndices(f.dcs,n,'estados indiferentes');const simplified=minimizeBoolean(n,ones,dcs);
   const map=grayMap(n,ones,dcs,simplified.patterns);
   const colors=['#087f8a','#dc924c','#5479e8','#b268a2','#8eaa43','#cc566a','#7c77d8'];
   const extra=`<h3>Mapa de Karnaugh</h3><p class="small subtle">Filas ${map.rowVars}; columnas ${map.colVars}. Orden Gray: cambia un único bit entre celdas contiguas.</p><div class="table-wrap"><table class="result-table"><thead><tr><th>${esc(map.rowVars)} / ${esc(map.colVars)}</th>${map.colLabels.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${map.rows.map((row,i)=>`<tr><th>${map.rowLabels[i]}</th>${row.map(c=>`<td><div class="map-cell ${c.value==='1'?'on':''}"><strong>m${c.index}</strong>${esc(c.value)}<div class="group-dots">${c.groups.map(g=>`<span class="group-dot" style="--c:${colors[g%colors.length]}" title="Grupo ${g+1}"></span>`).join('')}</div></div></td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="small subtle">Los puntos de color identifican las agrupaciones utilizadas. Los bordes opuestos del mapa son adyacentes.</p><div class="formula">F = ${esc(simplified.expression)}</div>`;
   return make(simplified.expression,'expresión mínima',[
     `Construir el mapa Gray de ${n} variables (${2**n} combinaciones).`,`Colocar 1 en: ${ones.join(', ')||'ninguna'}; colocar X en: ${dcs.join(', ')||'ninguna'}.`,`Elegir implicantes que no cubran ningún 0 y cubran todos los 1.`,`Agrupar en potencias de dos y eliminar variables que cambian dentro de cada grupo.`],{formula:`F = Σm(${ones.join(',')})${dcs.length?` + d(${dcs.join(',')})`:''}`,extra});
 }
 if(id==='gates'){
   if(f.mode==='senal'){
     const bits=f.signal.replace(/\s+/g,'');const {rise,fall}=countEdges(bits);const extra=`<div class="formula mono">${esc(bits.split('').join(' '))}</div>${rowTable(['Transición','Cantidad'],[['0 → 1 (ascendente)',rise],['1 → 0 (descendente)',fall],['Muestras',bits.length]])}`;
     return make(`${rise} asc. / ${fall} desc.`,'flancos', [`Leer la secuencia digital ${bits}.`,'Comparar cada par de muestras consecutivas.','Contar cambios 0→1 y 1→0; no contar el estado inicial como flanco.'],{formula:'Flanco = cambio entre dos muestras consecutivas',extra});
   }
   if(f.mode==='editor'){
     const a=Number(f.A),b=Number(f.B),c=Number(f.C),t=gateValue(f.gate1,a,b),y=gateValue(f.gate2,t,c);
     const rows=[0,1].flatMap(A=>[0,1].flatMap(B=>[0,1].map(C=>[A,B,C,gateValue(f.gate2,gateValue(f.gate1,A,B),C)])));
     const diagram=`<svg class="diagram" viewBox="0 0 390 175" role="img" aria-label="Circuito combinacional de dos puertas conectadas en cascada"><g fill="none" stroke="currentColor" stroke-width="2.5"><path d="M16 34H65 M16 86H65 M151 61H225 M190 130H225 M309 94H372"/></g><rect x="65" y="20" width="86" height="81" rx="12" stroke="var(--blue)" fill="var(--surface3)" stroke-width="2"/><rect x="225" y="55" width="84" height="80" rx="12" stroke="var(--blue)" fill="var(--surface3)" stroke-width="2"/><g fill="var(--ink)" font-size="14" text-anchor="middle"><text x="107" y="65">${esc(f.gate1)}</text><text x="267" y="101">${esc(f.gate2)}</text></g><g fill="var(--ink)" font-size="12"><text x="16" y="25">A</text><text x="16" y="79">B</text><text x="190" y="122">C</text><text x="344" y="84">F=${y}</text></g></svg>`;
     return make(y,'bit',[`Primera etapa: T = ${f.gate1}(A,B) = ${t}.`,`Segunda etapa: F = ${f.gate2}(T,C) = ${y}.`,'El orden y las conexiones entre puertas determinan la función; se han evaluado todas las combinaciones.'],{formula:`F = ${f.gate2}(${f.gate1}(A,B), C)`,extra:`${diagram}${rowTable(['A','B','C','F'],rows)}`});
   }
   if(f.mode==='condiciones'){
     const rules={y_no:{expr:'A·¬E',fun:(a,e)=>a&(1-e)},o_no:{expr:'A+¬E',fun:(a,e)=>a|(1-e)},ambas:{expr:'A·E',fun:(a,e)=>a&e},alguna:{expr:'A+E',fun:(a,e)=>a|e}};
     const selected=rules[f.rule];if(!selected)throw Error('Regla de condiciones desconocida.');const a=Number(f.A),e=Number(f.B),y=selected.fun(a,e);
     const rows=[0,1].flatMap(A=>[0,1].map(E=>[A,E,selected.fun(A,E)]));
     return make(y,'bit',[`Traducir la condición elegida a F=${selected.expr}.`,`Sustituir A=${a} y E=${e}.`,`Comprobar la condición: la salida F=${y} indica ${y?'activar':'no activar'}.`],{formula:`F = ${selected.expr}`,extra:`${rowTable(['A','E','F'],rows)}<div class="info">Constructor de cuatro reglas didácticas. No interpreta automáticamente enunciados libres.</div>`});
   }
   if(f.mode==='universales'){
     const t=truthTable(f.expression),can=canonical(t),vars=t.vars;
     if(!vars.length)throw Error('Escribe una expresión con al menos una variable.');
     const nand=minimizeBoolean(vars.length,can.ones),norC=minimizeBoolean(vars.length,can.zeros);const nandRows=truthTable(nand.expression,vars).rows,norRows=truthTable(norC.expression,vars).rows;if(t.rows.some((row,i)=>row.output!==nandRows[i].output||row.output!==1-norRows[i].output))throw Error('La equivalencia NAND/NOR no supera la comprobación lógica.');
     const nor=can.zeros.length===0?'Constante 1':can.zeros.length===2**vars.length?'Constante 0':`F = ¬(${norC.expression})`;
     return make('Equivalencia verificada','NAND y NOR',[
       'Evaluar la tabla de verdad de la función original.',`Minimizar la suma de productos para una realización NAND-NAND: F=${nand.expression}.`,`Minimizar el complemento para obtener una realización NOR-NOR: ¬F=${norC.expression}.`,'Negaciones de literales: NAND(A,A)=¬A; NOR(A,A)=¬A. Las entradas multivariables pueden requerir cascadas.'],{formula:'NAND(A,B)=¬(A·B) · NOR(A,B)=¬(A+B)',extra:`<h3>Diseño lógico conceptual</h3><div class="formula">Solo NAND: F = ${esc(nand.expression)}</div><div class="formula">Solo NOR: ${esc(nor)}</div><p class="small subtle">Las expresiones son formas de partida para realizar el circuito con puertas universales. El número real de puertas depende del fan-in disponible y de las inversiones compartidas.</p>${rowTable([...vars,'F'],t.rows.map(r=>[...vars.map(v=>r.values[v]),r.output]))}`});
   }
   const a=f.notA==='si'?1-Number(f.A):Number(f.A),b=f.notB==='si'?1-Number(f.B):Number(f.B);const y=gateValue(f.gate,a,b);
   const rows=[0,1].flatMap(A=>[0,1].map(B=>[A,B,gateValue(f.gate,f.notA==='si'?1-A:A,f.notB==='si'?1-B:B)]));
   const dia=`<svg class="diagram" viewBox="0 0 360 140" role="img" aria-label="Esquema de dos entradas hacia una puerta ${esc(f.gate)} y una salida"><path d="${f.gate==='NO'?'M25 43H135M235 70H330':'M25 43H135M25 97H135M235 70H330'}" stroke="currentColor" stroke-width="3" fill="none"/><rect x="135" y="21" width="100" height="99" rx="16" fill="var(--surface3)" stroke="var(--blue)" stroke-width="2"/><text x="185" y="76" text-anchor="middle" font-size="19" font-weight="bold" fill="var(--ink)">${esc(f.gate)}</text><text x="20" y="36" font-size="14" fill="var(--ink)">A=${esc(f.A)}</text>${f.gate==='NO'?'':`<text x="20" y="91" font-size="14" fill="var(--ink)">B=${esc(f.B)}</text>`}<text x="280" y="61" font-size="14" fill="var(--blue)">F=${y}</text></svg>`;
   return make(y,'bit', [`Tomar las entradas A=${f.A}${f.gate==='NO'?'':` y B=${f.B}`}.`,`Aplicar las negaciones de entrada configuradas: A'=${a}${f.gate==='NO'?'':`, B'=${b}`}.`,`Evaluar la puerta ${f.gate} para obtener F=${y}.`],{formula:`F = ${f.gate}(A${f.gate==='NO'?'':', B'})`,extra:`${dia}<h3>Comprobación por tabla</h3>${rowTable(['A','B','F'],rows)}`});
 }
 if(id==='redes'){
    const graph=compileNetwork(f.script);
    const values=Object.fromEntries(graph.inputs.map(v=>[v,Number(f[v])]));
    const result=evaluateNetwork(graph,values);
    const truth=tableNetwork(graph);
    const rows=truth.rows.map(row=>[...truth.inputs.map(v=>row.input[v]),row.output]);
    const stages=Object.fromEntries(result.stages.map(x=>[x.id,x.value]));
    const detail=result.stages.map(x=>`${x.id} = ${x.type}(${x.refs.join(', ')}) → ${x.value}`);
    return make(result.value,'bit',[
      `Analizar ${graph.gates.length} puertas y verificar el orden de sus conexiones sin ciclos.`,
      `Entradas activas: ${truth.inputs.map(v=>`${v}=${values[v]}`).join(', ')||'constantes únicamente'}.`,
      ...detail,
      `Generar ${truth.rows.length} combinaciones y verificar la salida F en todas ellas.`,
      `Simplificación equivalente de la función: F = ${truth.minimum}.`
    ],{formula:`F = ${graph.gates.at(-1).type}(${graph.gates.at(-1).refs.join(', ')})`,
      extra:`<h3>Diagrama de conexiones</h3><button class="btn btn-outline small" type="button" data-action="network-export-svg">Descargar esquema SVG</button><p class="small subtle">Esquema didáctico generado del cableado definido; no representa retardos eléctricos.</p>${networkSvg(graph,stages)}<h3>Tabla de verdad</h3>${rowTable([...truth.inputs,'F'],rows)}<h3>Función mínima equivalente</h3><div class="formula mono">F = ${esc(truth.minimum)}</div><p class="small subtle">Los resultados se obtienen evaluando todas las combinaciones de entradas.</p>`,
      raw:result.value});
  }
 if(id==='poleas'||id==='engranajes'){
   const out=id==='poleas'?solvePulleys(f,f.unknown):solveGears(f,f.unknown);
   const isGear=id==='engranajes';const glyph=isGear?'Z':'D';const descriptions={n1:'n₁',n2:'n₂',D1:`${glyph}₁`,D2:`${glyph}₂`};
   const direction=isGear?'Los engranajes exteriores giran en sentidos contrarios.':f.mode==='abierta'?'La correa abierta conserva el sentido de giro.':'La correa cruzada o las ruedas exteriores de fricción invierten el sentido de giro.';
   const values=Object.entries(out.values).map(([k,v])=>`${descriptions[k]}=${nice(v,6)} ${k.startsWith('n')?'rpm':isGear?'dientes':'m'}`).join('; ');
   return make(`${nice(out.value,digits)}`,out.unit,[`Hipótesis: transmisión ideal ${isGear?'de engranajes exteriores':'sin deslizamiento'}.`,`Relación fundamental: ${out.formula}.`,`Convertir las magnitudes a unidades base: ${values}.`,`Despejar ${descriptions[f.unknown]}: ${f.unknown==='n1'?`n₁=(n₂·${glyph}₂)/${glyph}₁`:f.unknown==='n2'?`n₂=(n₁·${glyph}₁)/${glyph}₂`:f.unknown==='D1'?`${glyph}₁=(n₂·${glyph}₂)/n₁`:`${glyph}₂=(n₁·${glyph}₁)/n₂`}.`,`Sustitución numérica: ${f.unknown==='n1'?`(${nice(out.values.n2,6)} × ${nice(out.values.D2,6)}) / ${nice(out.values.D1,6)}`:f.unknown==='n2'?`(${nice(out.values.n1,6)} × ${nice(out.values.D1,6)}) / ${nice(out.values.D2,6)}`:f.unknown==='D1'?`(${nice(out.values.n2,6)} × ${nice(out.values.D2,6)}) / ${nice(out.values.n1,6)}`:`(${nice(out.values.n1,6)} × ${nice(out.values.D1,6)}) / ${nice(out.values.n2,6)}`}.`,`Convertir el resultado a ${out.unit} y redondear solo al mostrarlo.`,direction],{formula:out.formula,warning:out.warning||'',extra:`${transmissionDiagram(isGear,f.mode)}<div class="callout">${esc(direction)} El signo del giro se comunica por separado; las velocidades que se muestran son módulos.</div>`,raw:out.value});
 }
 if(id==='trenes'){
   const result=solveTrain(f.input,f.stages);const rows=result.details.map((s,i)=>[`Etapa ${i+1}`,`${s.a}/${s.b}`,nice(s.ratio,5)]);
   return make(nice(result.value,digits),result.unit,[`Partir de una velocidad de entrada de ${f.input} rpm.`,...result.details.map((s,i)=>`Etapa ${i+1}: relación i=${s.a}/${s.b}=${nice(s.ratio,5)}.`),`Multiplicar las ${result.details.length} relaciones: nₛ=${nice(result.value,6)} rpm.`,`Sentido final: ${result.direction}.`],{formula:result.formula,extra:`${rowTable(['Etapa','Dientes','Relación nₛ/nₑ'],rows)}<div class="callout">Relación global nₛ/nₑ = ${nice(result.ratio,6)}. Sentido: ${esc(result.direction)}.</div>`,raw:result.value});
 }
 if(id==='potencia'){
   if(f.mode==='rendimiento'){
     const r=solveEfficiency(f,f.effUnknown);
     return make(nice(r.value,digits),r.unit,['Identificar potencia útil y potencia de entrada; ambas se expresan en W.','Utilizar η=Pútil/Pentrada y despejar la magnitud seleccionada.',`Sustituir valores y obtener ${nice(r.value,6)} ${r.unit}.`],{formula:r.formula,raw:r.value});
   }
   const r=solveTorque(f,f.unknown);const labels={P:'P',M:'M',n:'n'};
   return make(nice(r.value,digits),r.unit,['Utilizar P=M·ω y ω=2πn/60.','Convertir P a W, M a N·m y n a rpm.',`Despejar ${labels[f.unknown]} y sustituir sin redondeos intermedios.`,f.unknown==='P'?`P=2π×${nice(r.values.n,6)}×${nice(r.values.M,6)}/60`:f.unknown==='M'?`M=${nice(r.values.P,6)}×60/(2π×${nice(r.values.n,6)})`:`n=${nice(r.values.P,6)}×60/(2π×${nice(r.values.M,6)})`,`Resultado: ${nice(r.value,digits)} ${r.unit}.`],{formula:r.formula,raw:r.value});
 }
 throw Error('Herramienta no implementada.');
}
export function renderResult(result){
 const invalid=result.validity==='invalid';
 const warn=result.warning?`<div class="callout ${invalid?'error':'notice'}" role="status">${esc(result.warning)}</div>`:'';
 return `<div class="result-header"><div><div class="eyebrow">${invalid?'FUERA DEL MODELO — NO ES UNA SOLUCIÓN FÍSICA VÁLIDA':'RESULTADO DEL MODELO'}</div><h2 style="margin:0">Resolución</h2></div>${icon(result.warning?'info':'check',24)}</div><nav class="solution-navigation" aria-label="Navegación por la solución"><button class="btn btn-primary" type="button" data-action="show-solution">${icon('book',16)} Ver resolución paso a paso</button><span class="small subtle">Fórmulas · despejes · sustitución · comprobación</span></nav><div class="result-box ${invalid?'result-invalid':''}"><div class="result-caption">${invalid?'PROYECCIÓN ELÁSTICA HIPOTÉTICA, NO UTILIZABLE':'VALOR OBTENIDO'}</div><div class="result-value">${esc(result.value)} <span style="font-size:.42em;font-weight:700;letter-spacing:0">${esc(result.unit)}</span></div></div>${warn}<section id="solution-details" class="solution-details" tabindex="-1" aria-label="Resolución completa paso a paso">${result.teachingHtml||'<div class="solution-legacy"><h3>Procedimiento paso a paso</h3><p class="small subtle">La calculadora tradicional muestra las operaciones documentadas. Para un despeje multivariable con sustitución numérica, utiliza «Resolver problema por datos conocidos».</p><div class="formula">${esc(result.formula)}</div></div>'}<h3>${result.teachingHtml?'Resumen de operaciones':'Operaciones y resultado'}</h3><div class="steps">${(result.steps||[]).map(step).join('')}</div></section>${result.extra||''}<div class="result-actions">${invalid?'<div class="callout error">La solución queda bloqueada: revisa los datos o utiliza un modelo adecuado para el régimen físico.</div>':`<button class="btn btn-primary small" data-action="save-result">${icon('clock',16)} Guardar en historial</button><button class="btn btn-outline small" data-action="print-result">${icon('download',16)} Imprimir / Guardar como PDF</button><button class="btn btn-outline small" data-action="copy-result">${icon('copy',16)} Copiar</button>`}</div>`;
}
