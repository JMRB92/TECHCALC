/* Ampliación rigurosa del catálogo: 44 agrupaciones de las 153 modalidades
documentales y 2 problemas adicionales ya cotejados en la auditoría histórica.
Añade casos originales de práctica verificables; no los atribuye al corpus escaneado.
No incluye copias de PDF/DOC, ni afirma inventariar todas las páginas del ZIP. */
import {CORPUS,corpusExercise} from './bank-corpus.js';
import {EXPANDED_CASES} from './bank-expanded.js';
import {BOOK_CASES} from './bank-book-verified.js';
import {AUDITED_CASES} from './bank-audit-new-models.js';
import {DOC_AUDIT_CASES} from './bank-audit-doc-models.js';
import {SECOND_AUDIT_CASES} from './bank-second-audit.js';
import {DIESEL_CASES} from './bank-diesel-cases.js';
import {CLOSURE_CASES} from './bank-closure-phasors.js';
import {esc} from './view.js';
import {blockLabel,blockName} from './bank-labels.js';
const parsed=meta=>{const m=String(meta.sourcePage??'').match(/^Volumen (I|II) · p\. (\d+) \(PDF, hoja (\d+)\) · problema (.+)$/);return m?{volume:m[1],page:Number(m[2]),pdf:Number(m[3]),number:m[4]}:null;};
const groups=new Map();
for(const item of CORPUS.filter(x=>x.provenance==='REFERENCIA_DOCUMENTAL')){
 const source=parsed(item);if(!source)continue;
 const key=[item.block,source.volume,source.number].join('-');
 if(!groups.has(key))groups.set(key,{id:'grupo-'+key,slug:'grupo/'+key,kind:'group',title:'Problema '+source.number+' · '+item.subject,block:item.block,volume:source.volume,number:source.number,pages:[],types:[],subject:item.subject,level:'Varios',provenance:'GRUPO_DOCUMENTAL',keywords:['problema',source.number,'volumen',source.volume]});
 const group=groups.get(key);
 if(!group.pages.some(p=>p.page===source.page&&p.pdf===source.pdf))group.pages.push({page:source.page,pdf:source.pdf});
 group.types.push(item);
}
export const DOCUMENT_GROUPS=[...groups.values()].map(g=>({...g,pages:g.pages.sort((a,b)=>a.page-b.page)})).sort((a,b)=>a.block-b.block||a.volume.localeCompare(b.volume)||Number(a.number)-Number(b.number));
export const DOCUMENT_EXTRA_CASES=[
 {id:'TC-DOC-II-07-02',slug:'caso/TC-DOC-II-07-02',kind:'verified-case',block:7,subject:'Máquinas y mecanismos',level:'Intermedio',title:'Poleas coaxiales: equilibrio y radios límite',provenance:'REFERENCIA_DOCUMENTAL',sourcePage:'Volumen II · p. 16 (PDF, hoja 9) · problema 2',
  sourceType:'ORIGINAL_REFORMULADO',keywords:['poleas','momento','torque','ruedas','equilibrio','radio'],
  statement:'Dos ruedas solidarias y coaxiales tienen radios de 0,10 m y 0,20 m. En la pequeña actúa una fuerza tangencial de 400 N y en la grande una fuerza tangencial opuesta de 300 N. Determina el sentido inicial del par resultante. Después, calcula el radio mínimo de la rueda grande para vencer una fuerza de 900 N sobre la pequeña; finalmente, determina el radio máximo de la pequeña para vencer 1200 N cuando el radio grande es de 0,20 m. Se supone ausencia de rozamientos y cargas aplicadas tangencialmente.',
  hints:['Calcula primero M = F·r para cada rueda y compara ambos sentidos.','Para iniciar el giro buscado, el momento motor debe superar estrictamente al resistente.','En el segundo caso resuelve 300·r_grande > 900·0,10. En el tercero, 300·0,20 > 1200·r_pequeño.'],
  steps:[
    {title:'Momento de la rueda pequeña',formula:'M₁ = F₁·r₁',substitution:'M₁ = 400·0,10 = 40 N·m',description:'El par de la rueda pequeña se opone al producido por la rueda grande.'},
    {title:'Momento de la rueda grande',formula:'M₂ = F₂·r₂',substitution:'M₂ = 300·0,20 = 60 N·m',description:'Como 60 N·m > 40 N·m, prevalece el sentido de la rueda grande.'},
    {title:'Condición para levantar 900 N',formula:'300·r_grande > 900·0,10',substitution:'r_grande > 90/300 = 0,30 m',description:'La igualdad supondría equilibrio ideal: para iniciar el giro es necesaria la desigualdad estricta.'},
    {title:'Condición para levantar 1200 N',formula:'300·0,20 > 1200·r_pequeño',substitution:'r_pequeño < 60/1200 = 0,05 m',description:'Conservando el radio grande y su fuerza, la rueda pequeña debe tener radio estrictamente inferior a 0,05 m.'},
    {title:'Comprobación de los límites',formula:'300·0,30 = 900·0,10 = 90 N·m',substitution:'300·0,20 = 1200·0,05 = 60 N·m',description:'En los valores límite existe equilibrio ideal; un giro neto exige rebasar el umbral correspondiente.'}
  ],
  answer:0.30,unit:'m',question:'Radio límite de la rueda grande (m)',tolerance:0.001,answerNote:'El radio debe ser estrictamente mayor que 0,30 m para iniciar el giro deseado. La respuesta 0,30 m es el umbral calculado.',
  assumptions:['Fuerzas tangenciales y sentidos contrarios.','Sin rozamiento ni otras cargas.','Los umbrales de 0,30 m y 0,05 m son de equilibrio, no de giro neto.']
 },
 {id:'TC-DOC-II-12-03',slug:'caso/TC-DOC-II-12-03',kind:'verified-case',block:12,subject:'Termodinámica',level:'Avanzado',title:'Bomba de calor doméstica: COP y potencia real',provenance:'REFERENCIA_DOCUMENTAL',sourcePage:'Volumen II · p. 186 (PDF, hoja 94) · problema 3',
  sourceType:'ORIGINAL_REFORMULADO',keywords:['bomba','calor','COP','Carnot','potencia','rendimiento','termodinámica'],
  statement:'Una vivienda requiere 6000 MJ de calor cada día. En el exterior hay 8 °C y en el interior 22 °C. Una bomba de calor presenta un COP real equivalente al 25 % del COP reversible para ambas temperaturas. Calcula la potencia eléctrica media absorbida y el calor que la bomba extrae del exterior, tomando régimen estacionario y 24 horas por día.',
  hints:['Convierte ambas temperaturas a kelvin antes de calcular el COP de Carnot de una bomba de calor.','COP_bomba = T_caliente/(T_caliente−T_fría); COP_real = 0,25·COP_reversible.','Convierte 6000 MJ/día a W y divide esa potencia térmica entregada por el COP real.'],
  steps:[
   {title:'Conversión de las temperaturas',formula:'T_fría = 8+273,15; T_caliente = 22+273,15',substitution:'T_fría = 281,15 K; T_caliente = 295,15 K',description:'La fórmula de Carnot emplea temperaturas absolutas.'},
   {title:'COP reversible de la bomba de calor',formula:'COP_rev = T_caliente/(T_caliente−T_fría)',substitution:'COP_rev = 295,15/(295,15−281,15) = 21,08214286',description:'El denominador es 14 K.'},
   {title:'COP real',formula:'COP_real = 0,25·COP_rev',substitution:'COP_real = 0,25·21,08214286 = 5,27053571',description:'Se evita redondear a 5,27 antes de calcular la potencia.'},
   {title:'Potencia térmica entregada al interior',formula:'Q̇_caliente = 6000·10⁶/(24·3600)',substitution:'Q̇_caliente ≈ 69 444,444 W',description:'La energía diaria se convierte en potencia media.'},
   {title:'Potencia absorbida por la bomba',formula:'COP_real = Q̇_caliente/P',substitution:'P = 69 444,444/5,27053571 ≈ 13 175,975 W',description:'Potencia eléctrica media aproximada: 13,176 kW.'},
   {title:'Calor captado del exterior',formula:'Q̇_caliente = Q̇_fría + P',substitution:'Q̇_fría = 69 444,444−13 175,975 ≈ 56 268,469 W',description:'La suma del calor extraído y el trabajo suministrado reproduce el calor entregado.'},
   {title:'Comprobación',formula:'COP_real = Q̇_caliente/P',substitution:'69 444,444/13 175,975 ≈ 5,27054',description:'La resolución impresa obtiene aproximadamente 13 177,31 W porque redondea COP a 5,27; no se trata de una diferencia de principio físico.'}
  ],
  answer:13.175974551546295,unit:'kW',question:'Potencia eléctrica media (kW)',tolerance:0.02,
  assumptions:['Temperaturas constantes de foco frío y caliente.','Aporte térmico uniforme durante 24 h.','COP real igual a una cuarta parte del reversible.','No se consideran consumos auxiliares adicionales.']
 }
];
export const EXTRA_CASES=[...DOCUMENT_EXTRA_CASES,...BOOK_CASES,...AUDITED_CASES,...DOC_AUDIT_CASES,...SECOND_AUDIT_CASES,...DIESEL_CASES,...CLOSURE_CASES,...EXPANDED_CASES];
const extras=new Map(EXTRA_CASES.map(e=>[e.id,e]));
export const extraById=id=>extras.get(id)??null;
export function checkExtraAnswer(id,text){
 const e=extraById(id),raw=String(text??'').trim().replace(',','.');
 if(!e)return {valid:false,correct:false,message:'Ejercicio no encontrado.'};
 if(!raw||!Number.isFinite(Number(raw)))return {valid:false,correct:false,message:'Introduce una respuesta numérica válida.'};
 const n=Number(raw),correct=Math.abs(n-e.answer)<=e.tolerance;
 return {valid:true,correct,message:correct?'Resultado correcto para el valor solicitado. '+(e.answerNote??''): 'Revisa el despeje, los datos y las unidades. Puedes utilizar pistas antes de revelar la resolución.'};
}
const formatted=(e,i)=>'<article class="pedagogy-step bank-step"><div class="pedagogy-step-head"><span class="pedagogy-number">'+(i+1)+'</span><strong>'+esc(e.title)+'</strong></div><p>'+esc(e.description)+'</p><div class="bank-formula">'+esc(e.formula)+'</div>'+(e.substitution?'<div class="bank-formula bank-substitution">'+esc(e.substitution)+'</div>':'')+'</article>';
export function renderVerifiedExtra(id,state){
 const ex=extraById(id);if(!ex)return '<p class="callout notice">Ficha no disponible.</p>';
 const n=state.mode==='aprender'?Math.min(state.visibleSteps,ex.steps.length):state.evaluation?.correct?ex.steps.length:0;
 return '<div class="form-actions bank-topbar"><a href="#banco" class="btn btn-outline">← Volver a la biblioteca</a><button type="button" class="btn btn-outline" data-action="bank-favorite" data-id="'+esc(ex.id)+'">☆ Guardar</button><button type="button" class="btn btn-outline" data-action="bank-print">Imprimir ficha</button></div><div class="bank-layout">'+
 '<section class="panel bank-problem"><div class="bank-tags"><span class="tag">'+esc(blockLabel(ex.block))+'</span><span class="tag">'+esc(ex.level)+'</span><span class="tag">'+(ex.provenance==='CREACION_PROPIA'?'Ejercicio TECHCALC verificado':'Problema documental reformulado')+'</span></div><h2>'+esc(ex.title)+'</h2><h3>1. Enunciado</h3><p>'+esc(ex.statement)+'</p><h3>2. Fuente y procedencia</h3><p>'+esc(ex.sourcePage)+'</p><div class="callout notice">'+(ex.provenance==='CREACION_PROPIA'?'Ejercicio propio con comprobación algebraica. No procede de los libros escaneados.':'Ficha reformulada a partir de un documento contrastado. No reproduce literalmente su texto ni sus diagramas.')+'</div><h3>3. Condiciones del modelo</h3><ul>'+ex.assumptions.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></section>'+
 '<section class="panel bank-workspace"><h2>4. Solución o práctica</h2><div class="bank-mode-selector">'+['aprender','practicar','examen'].map(mode=>'<button type="button" data-action="bank-mode" data-mode="'+mode+'" class="btn '+(state.mode===mode?'btn-primary':'btn-outline')+'">'+({aprender:'Aprender',practicar:'Practicar',examen:'Examen'}[mode])+'</button>').join('')+'</div>'+
 (state.mode==='aprender'?'<div class="bank-progress" role="status">Pasos '+n+' de '+ex.steps.length+'</div><div id="bank-steps">'+(n?ex.steps.slice(0,n).map(formatted).join(''):'<p class="callout notice">Muestra el primer paso para comenzar la explicación.</p>')+'</div><div class="form-actions"><button type="button" class="btn btn-primary" data-action="bank-next" '+(n===ex.steps.length?'disabled':'')+'>Mostrar siguiente paso</button><button type="button" class="btn btn-outline" data-action="bank-all">Ver toda la resolución</button><button type="button" class="btn btn-outline" data-action="bank-reset">Reiniciar</button></div>':
 '<p><strong>'+esc(ex.question)+'</strong></p><form id="bank-answer-form" novalidate><div class="field"><label for="bank-answer">Respuesta en '+esc(ex.unit)+'</label><input id="bank-answer" inputmode="decimal" value="'+esc(state.answer)+'" placeholder="Introduce el valor numérico"></div><button type="submit" class="btn btn-primary">Comprobar respuesta</button></form>'+
 (state.evaluation?'<p role="status" class="callout '+(state.evaluation.correct?'success':'error')+'">'+esc(state.evaluation.message)+'</p>':'')+
 (state.mode==='practicar'?'<div class="form-actions"><button type="button" class="btn btn-outline" data-action="bank-hint" '+(state.hints===ex.hints.length?'disabled':'')+'>Pedir pista ('+state.hints+'/'+ex.hints.length+')</button><button type="button" class="btn btn-outline" data-action="bank-reveal">Ver solución completa</button></div>'+ex.hints.slice(0,state.hints).map((text,i)=>'<p class="callout notice"><strong>Pista '+(i+1)+':</strong> '+esc(text)+'</p>').join(''):'')+
 (state.evaluation?.correct?'<div id="bank-steps">'+ex.steps.map(formatted).join('')+'</div>':'')+
 '')+
 '</section></div>';
}
export function renderDocumentGroup(id){
 const group=DOCUMENT_GROUPS.find(x=>x.id===id);if(!group)return '<div class="empty">Grupo documental no localizado.</div>';
 return '<div class="form-actions bank-topbar"><a class="btn btn-outline" href="#banco">← Volver al banco</a></div>'+
 '<section class="panel bank-group"><h2>'+esc(group.title)+'</h2><p>'+esc(blockLabel(group.block))+' · '+esc(group.subject)+'</p><p><strong>Referencia:</strong> '+esc(group.pages.map(p=>'p. '+p.page+' (PDF hoja '+p.pdf+')').join('; '))+'.</p>'+
 '<p class="callout notice">Este es un único problema agrupado con '+group.types.length+' modalidades o apartados programados. No implica que se hayan leído todos los apartados de las páginas originales ni que los datos de las adaptaciones sean literales.</p>'+
 '<h3>Apartados disponibles en TECHCALC</h3><div class="bank-cards">'+group.types.map((t,i)=>'<article class="bank-card"><span class="tag">Apartado '+(i+1)+'</span><h3>'+esc(t.title)+'</h3><p class="small subtle">'+esc(t.id)+'</p><p>'+esc((corpusExercise(t.id)?.prompt??'').slice(0,200))+'</p><a class="btn btn-primary" href="#banco/tipo/'+esc(t.id)+'">Ver enunciado y resolución</a></article>').join('')+'</div></section>';
}
export function extraPrintHTML(id,reveal){
 const e=extraById(id);if(!e)return '';
 return '<h1>'+esc(e.title)+'</h1><p>'+esc(e.sourcePage)+'</p><h2>Enunciado</h2><p>'+esc(e.statement)+'</p>'+
 (reveal?'<h2>Resolución paso a paso</h2>'+e.steps.map(formatted).join(''):'<p>Fórmula: _____________________</p><p>Despeje: ___________________</p><p>Resultado con unidades: __________________</p>')+
 '<p>'+(e.provenance==='CREACION_PROPIA'?'Ejercicio propio de TECHCALC, no extraído del libro original.':'Enunciado documental reformulado; no se reproduce el texto original.')+'</p>';
}
