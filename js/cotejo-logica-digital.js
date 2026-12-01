/** Cotejo visual de los capítulos de lógica y circuitos digitales del volumen I.
 * Solo se incluyen datos y funciones matemáticas recalculados, no reproducciones
 * de páginas ni figuras protegidas. La fuente impresa NO es una norma técnica.
 * Estados y semillas adaptadas se distinguen de los datos originales. */
const GATES={
 'libro-or':['O (OR)',11,6,1,'0111','A∨B'],
 'libro-and':['Y (AND)',11,6,2,'0001','A∧B'],
 'libro-not':['NO (NOT)',14,8,7,'10','¬A'],
 'libro-nor':['NOR',14,8,8,'1000','¬(A∨B)'],
 'libro-nand':['NAND',14,8,9,'1110','¬(A∧B)'],
 'libro-xor':['XOR',15,8,10,'0110','A⊕B'],
 'libro-xnor':['XNOR',15,8,11,'1001','¬(A⊕B)']
};
const BOOK_SEVEN=['1111110','0110000','1101101','1111001','0110011','1011011','0011111','1110000','1111111','1110011'];
const STANDARD_SEVEN=['1111110','0110000','1101101','1111001','0110011','1011011','1011111','1110000','1111111','1111011'];
const SOURCE={
 'libro-mux2':{title:'Multiplexor 2:1',page:53,leaf:27,problem:6,model:'Selector C: 0→I₀, 1→I₁',scope:'El problema original diseña un selector; las entradas numéricas generadas son ejemplos nuevos.'},
 'libro-mux4':{title:'Multiplexor 4:1',page:54,leaf:28,problem:7,model:'C₁C₀: 00→I₀, 01→I₁, 10→I₂, 11→I₃',scope:'Se comprueba el circuito de selección; los datos de las variantes son adaptados.'},
 'libro-suma':{title:'Suma binaria',page:55,leaf:28,problem:8,model:'Suma binaria sin signo con acarreo y seis columnas de operandos',scope:'El original usa 010001₂ y 011011₂; su solución continúa en la página 56, hoja 29. Las cifras se muestran exclusivamente tras autorizar la respuesta.'},
 'libro-sumador-s':{title:'Sumador completo, suma',page:57,leaf:29,problem:10,model:'S=A⊕B⊕Cₑ',scope:'El libro presenta toda la tabla de verdad; TECHCALC pregunta por un caso particular.'},
 'libro-sumador-c':{title:'Sumador completo, acarreo',page:57,leaf:29,problem:10,model:'Cₛ=AB+Cₑ(A⊕B)',scope:'Se contrasta el acarreo por mayoría de las tres entradas.'},
 'libro-bcd':{title:'Codificador BCD 8421',page:51,leaf:26,problem:3,model:'BCD(d)=representación de cuatro bits del dígito d, 0≤d≤9',scope:'El problema 3 decodifica un tren temporal de pulsos; un dígito aislado es ADAPTACIÓN, no transcripción del tren.'},
 'libro-segmentos':{title:'Decodificador de siete segmentos',page:51,leaf:26,problem:4,model:'Salidas abcdefg activas a nivel alto',scope:'La tabla es el PROBLEMA 4, no el 3. El patrón impreso de 6 y 9 difiere de uno convencional; no confundir ambos modelos.'},
 'libro-rs-nor':{title:'Biestable RS NOR',page:61,leaf:31,problem:1,model:'NOR con S,R activos a 1: 00 mantiene; 10 activa; 01 borra; 11 prohibido',scope:'La página mezcla texto activo bajo y circuito NOR. Este modelo corrige el convenio; no es una equivalencia literal de la tabla editorial.'},
 'libro-rs-nand':{title:'Biestable RS NAND',page:61,leaf:31,problem:1,model:'NAND con S̅,R̅ activos a 0: 11 mantiene; 01 activa; 10 borra; 00 prohibido',scope:'Es el otro convenio coherente, NO el circuito NOR de la figura. Ejercicio didáctico adaptado.'}
};
for(const [id,[title,page,leaf,problem,output,model]] of Object.entries(GATES)){
 SOURCE[id]={title,page,leaf,problem,model,output,scope:'Tabla de verdad completa equivalente a la hoja; X,Y del libro se renombran A,B. Esquema didáctico, no reproducción literal.'};
}
export const COTEJO_LOGICA_DIGITAL=Object.freeze(SOURCE);
export const COTEJO_DIGITAL_TIPOS=Object.freeze(Object.keys(SOURCE));
function bitRows(output){return (output.length===2?['0','1']:['00','01','10','11']).map((inputs,i)=>[inputs,output[i]]);}
export function sourceDigitalRows(kind){
 const s=SOURCE[kind];if(!s)return [];
 if(s.output)return bitRows(s.output);
 if(kind==='libro-mux2')return [['C=0','I₀'],['C=1','I₁']];
 if(kind==='libro-mux4')return ['00','01','10','11'].map((bits,i)=>[bits,`I${i}`]);
 if(kind==='libro-suma')return [['A','010001₂ = 17'],['B','011011₂ = 27'],['A+B','101100₂ = 44']];
 if(kind==='libro-sumador-s'||kind==='libro-sumador-c')return Array.from({length:8},(_,i)=>{const a=(i>>2)&1,b=(i>>1)&1,c=i&1,n=a+b+c;return [`${a}${b}${c}`,String(kind.endsWith('-s')?n%2:Number(n>=2))];});
 if(kind==='libro-bcd')return Array.from({length:10},(_,i)=>[String(i),i.toString(2).padStart(4,'0')]);
 if(kind==='libro-segmentos')return Array.from({length:10},(_,i)=>[String(i),`${BOOK_SEVEN[i]}${i===6||i===9?` (convencional: ${STANDARD_SEVEN[i]})`:''}`]);
 if(kind==='libro-rs-nor')return [['00','mantener Q'],['01','Q=0'],['10','Q=1'],['11','prohibido']];
 if(kind==='libro-rs-nand')return [['00','prohibido'],['01','Q=1'],['10','Q=0'],['11','mantener Q']];
 return [];
}
// Soluciones realmente compartidas con el libro, en el único caso de semilla
// con datos originales. Los otros tipos representan subconjuntos o modelos.
export function originalDigitalAnswer(kind){return SOURCE[kind]?.output??(kind==='libro-suma'?'101100':null);}
function original(ex){return ex?.sourceType==='ORIGINAL_REFORMULADO'&&Number.isInteger(ex?.seed)&&ex.seed%4===0;}
function intro(s,esc){return `<p><strong>Referencia contrastada:</strong> volumen I, p. ${esc(s.page)}, hoja PDF ${esc(s.leaf)}, problema ${esc(s.problem)}.</p><p><strong>Modelo:</strong> ${esc(s.model)}.</p><p><strong>Alcance:</strong> ${esc(s.scope)}</p>`;}
function table(s,kind,esc){const rows=sourceDigitalRows(kind).map(([input,output])=>`<tr><th scope="row">${esc(input)}</th><td>${esc(output)}</td></tr>`).join('');return `<div class="ac-table-scroll" tabindex="0" role="region" aria-label="Tabla de contraste lógico"><table><caption>Relaciones lógicas verificadas, no facsímil editorial</caption><thead><tr><th scope="col">Entrada / magnitud</th><th scope="col">Salida / resultado</th></tr></thead><tbody>${rows}</tbody></table></div>`;}
export function renderDigitalCotejo(ex,esc,reveal=false){
 const s=SOURCE[ex?.kind];if(!s)return '';
 let content=intro(s,esc);
 if(!reveal)content+='<p class="small">Tabla de valores oculta hasta autorizar la solución.</p>';
 else if(!original(ex))content+='<p class="small">Ejercicio adaptado: sus datos no se atribuyen al problema original. La relación lógica está contrastada, pero no se presenta la tabla numérica del libro como solución de esta variante.</p>';
 else content+=table(s,ex.kind,esc);
 return `<details class="evidencia-l evidencia-digital"><summary>Cotejo lógico verificado · ${esc(s.title)}</summary><div class="evidence-body">${content}<p class="small">Fuente escaneada consultada fuera del ZIP. Cotejo funcional, no certificación literal de figuras ni permiso de reproducción.</p></div></details>`;
}
export function printDigitalCotejo(ex,esc){
 const s=SOURCE[ex?.kind];if(!s)return '';
 return `<section class="exercise-print-science"><h2>Cotejo de lógica digital</h2>${intro(s,esc)}${original(ex)?table(s,ex.kind,esc):'<p>Datos adaptados: no se imprime la solución original de otro problema.</p>'}<p class="small">No se distribuyen páginas originales.</p></section>`;
}
