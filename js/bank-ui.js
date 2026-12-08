import {BANK_EXERCISES,bankById,solveBankCylinder,checkBankAnswer} from './bank-data.js';
import {esc,icon,pageHeader} from './view.js';
import {CORPUS,corpusMeta,corpusExercise,renderCorpusDetail,checkCorpusResponse,corpusPrintHTML} from './bank-corpus.js';
import {DOCUMENT_GROUPS,EXTRA_CASES,extraById,checkExtraAnswer,renderVerifiedExtra,renderDocumentGroup,extraPrintHTML} from './bank-originals.js';
import {blockName,blockLabel,blockInfo,getBankBlocks} from './bank-labels.js';

const FAV_KEY='techcalc.bank.v1.favorites';
const initial=()=>({query:'',mode:'aprender',visibleSteps:0,hints:0,answer:'',evaluation:null,filter:'todos',block:'todos',origin:'todos',limit:24,currentCorpusType:null,currentExtraId:null,activeEntry:null});
let state=initial();
function favorites(){
 try{const a=JSON.parse(localStorage.getItem(FAV_KEY)||'[]');return Array.isArray(a)?a.filter(x=>typeof x==='string'):[];}catch{return [];}
}
function toggleFavorite(id){
 try{const old=favorites();localStorage.setItem(FAV_KEY,JSON.stringify(old.includes(id)?old.filter(x=>x!==id):[...old,id]));return true;}catch{return false;}
}
const matching=(q,x)=>{const normalize=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();return normalize([x.id,x.title,x.subject,x.topic,...x.keywords].join(' ')).includes(normalize(q.trim()));};
export function getBankState(){return {...state};}
// Recoger el índice completo una sola vez. Las fichas y los grupos no duplican problemas originales.
const allBankItems=[
 ...BANK_EXERCISES.map(x=>({...x,kind:'pilot'})),
 ...EXTRA_CASES.map(x=>({...x,minutes:15,topic:x.subject})),
 ...CORPUS.map(x=>({...x,keywords:[x.title,x.subject,x.id,x.sourcePage??''],topic:x.subject,minutes:10,statement:x.sourcePage?'Modalidad con referencia documental: '+x.sourcePage:'Ejercicio generado con datos reproducibles.'}))
];
const sourceBadge=x=>x.kind==='corpus'?(x.provenance==='REFERENCIA_DOCUMENTAL'?'Con referencia al libro':'Ejercicio generado'):x.kind==='verified-case'?(x.provenance==='REFERENCIA_DOCUMENTAL'?'Cotejado con fuente':'Ejercicio propio verificado'):'Ficha desarrollada';
const sourceHelp=x=>x.kind==='corpus'&&x.provenance==='REFERENCIA_DOCUMENTAL'?'Apartado con datos reformulados o adaptados; no es un problema original distinto.':
 x.kind==='corpus'?'Variante generada por TECHCALC con solución registrada.':
 x.kind==='verified-case'?(x.provenance==='REFERENCIA_DOCUMENTAL'?'Problema de fuente documental reformulado; se identifica el documento, su problema o página y se recalcula la solución.':'Ejercicio propio de TECHCALC con fórmula y solución comprobada; no extraído del libro.'):'Ficha original con explicación completa.';
export function bankCards(){
 const filtered=allBankItems.filter(x=>
  matching(state.query,{...x,keywords:[...(x.keywords??[]),blockName(x.block)]}) &&
  (state.filter!=='guardados'||favorites().includes(x.id)) &&
  (state.block==='todos'||x.block===Number(state.block)) &&
  (state.origin==='todos'||(state.origin==='documentales'&&x.provenance==='REFERENCIA_DOCUMENTAL')||
   (state.origin==='generados'&&x.provenance!=='REFERENCIA_DOCUMENTAL')||
   (state.origin==='cotejados'&&x.kind==='verified-case'&&x.provenance==='REFERENCIA_DOCUMENTAL'))
 );
 const total=filtered.length;
 const suffix=state.block!=='todos'?' de '+blockName(state.block):'';
 return '<div class="bank-results-header"><div class="bank-result-count" role="status"><strong>'+total+' modalidades/fichas disponibles</strong>'+esc(suffix)+'</div>'+
 (state.query||state.block!=='todos'||state.origin!=='todos'||state.filter!=='todos'?'<button type="button" class="btn btn-outline bank-clear" data-action="bank-clear">Limpiar filtros</button>':'')+'</div>'+
 (total?'<div class="bank-cards">'+filtered.slice(0,state.limit).map(x=>{
  const preview=(x.kind==='corpus'?(corpusExercise(x.id)?.prompt??x.statement):x.statement??'').trim();
  const status=sourceBadge(x);
  return '<article class="bank-card"><div class="bank-card-top"><span class="bank-category">'+esc(blockLabel(x.block))+'</span></div>'+
   '<h3>'+esc(x.title)+'</h3><div class="bank-card-meta"><span>'+esc(x.level??'Nivel variable')+'</span><span>'+esc(status)+'</span></div>'+
   '<p class="bank-card-excerpt">'+esc(preview.slice(0,170))+(preview.length>170?'…':'')+'</p>'+
   '<p class="bank-card-source">'+esc(sourceHelp(x))+'</p>'+
   '<div class="bank-card-actions"><a class="btn btn-primary" href="#banco/'+esc(x.slug)+'">'+(x.kind==='corpus'?'Abrir ejercicio':'Ver ficha y resolución')+'</a>'+
   '<button type="button" class="btn btn-outline" data-action="bank-favorite" data-id="'+esc(x.id)+'" aria-label="'+(favorites().includes(x.id)?'Quitar de guardados':'Guardar ejercicio')+'">'+(favorites().includes(x.id)?'★ Guardado':'☆ Guardar')+'</button></div></article>';
 }).join('')+'</div>'+
 (total>state.limit?'<button class="btn btn-outline bank-more" type="button" data-action="bank-more">Mostrar más ejercicios ('+(total-state.limit)+' restantes)</button>':''):
 '<div class="bank-empty"><strong>No hay ejercicios con esos filtros.</strong><p>Prueba otro tema o borra la búsqueda para volver a ver el banco completo.</p><button class="btn btn-primary" type="button" data-action="bank-clear">Ver todos los ejercicios</button></div>');
}
export function renderBankIndex(){
 const byBlock=new Map(getBankBlocks().map(b=>[b.id,0]));
 for(const item of allBankItems)byBlock.set(item.block,(byBlock.get(item.block)??0)+1);
 return pageHeader('BIBLIOTECA DIDÁCTICA','Banco de Ejercicios','Busca un tema, elige un bloque por su nombre y abre un ejercicio para aprender, practicar o preparar un examen.')+
 '<section class="panel bank-index">'+
 '<div class="bank-guide"><h2>¿Qué quieres estudiar?</h2><p>Elige una materia o busca directamente un concepto. Puedes ver las soluciones paso a paso o intentar resolver los ejercicios sin ayudas.</p>'+
 '<div class="bank-topic-grid">'+getBankBlocks().map(b=>'<button type="button" data-action="bank-select-block" data-block="'+b.id+'" class="bank-topic '+(state.block===String(b.id)?'is-selected':'')+'" aria-pressed="'+(state.block===String(b.id)?'true':'false')+'"><span class="bank-topic-title">'+esc(b.title)+'</span><span class="bank-topic-info">'+(byBlock.get(b.id)??0)+' ejercicios · '+esc(b.group)+'</span></button>').join('')+'</div></div>'+
 '<div class="bank-filters" aria-label="Buscar y filtrar ejercicios"><div class="field bank-search-field"><label for="bank-search">Buscar ejercicios</label><input id="bank-search" type="search" value="'+esc(state.query)+'" placeholder="Ej.: ley de Ohm, poleas, neumática…" autocomplete="off"></div>'+
 '<div class="bank-filter-row"><div class="field"><label for="bank-block">Tema</label><select id="bank-block"><option value="todos">Todos los temas</option>'+getBankBlocks().map(b=>'<option value="'+b.id+'" '+(state.block===String(b.id)?'selected':'')+'>'+esc(blockLabel(b.id))+'</option>').join('')+'</select></div>'+
 '<div class="field"><label for="bank-origin">Tipo de contenido</label><select id="bank-origin"><option value="todos" '+(state.origin==='todos'?'selected':'')+'>Todos los ejercicios</option><option value="cotejados" '+(state.origin==='cotejados'?'selected':'')+'>Cotejados directamente con fuentes</option><option value="documentales" '+(state.origin==='documentales'?'selected':'')+'>Basados en documentos</option><option value="generados" '+(state.origin==='generados'?'selected':'')+'>Creados por TECHCALC</option></select></div>'+
 '<div class="field"><label for="bank-filter">Mi selección</label><select id="bank-filter"><option value="todos" '+(state.filter==='todos'?'selected':'')+'>Todos</option><option value="guardados" '+(state.filter==='guardados'?'selected':'')+'>Mis guardados</option></select></div></div></div>'+
 '<details class="bank-groups"><summary>Ver problemas originales agrupados por documento (44 grupos)</summary><p class="small subtle">Los apartados de un mismo problema se presentan juntos para no confundirlos con ejercicios distintos.</p>'+
 '<div class="bank-group-grid">'+DOCUMENT_GROUPS.map(g=>'<a class="bank-group-link" href="#banco/'+esc(g.slug)+'"><strong>'+esc(blockName(g.block))+'</strong><span>Problema '+esc(g.number)+' · Volumen '+esc(g.volume)+' · '+g.types.length+' apartados</span></a>').join('')+'</div></details>'+
 '<div id="bank-results">'+bankCards()+'</div>'+
 '<p class="bank-disclaimer">Biblioteca ampliada: 192 modalidades, 56 casos documentales cotejados, 1 ficha piloto y 238 casos propios de práctica. Los casos generados no se presentan como problemas originales de los libros. La revisión documental completa sigue pendiente.</p></section>';
}

const units=x=>x.value.toLocaleString('es-ES',{maximumFractionDigits:4})+(x.unit?' '+x.unit:'');
const formulas=(step,i)=>'<article class="pedagogy-step bank-step"><div class="pedagogy-step-head"><span class="pedagogy-number">'+(i+1)+'</span><strong>'+esc(step.title)+'</strong></div><p>'+esc(step.description)+'</p><div class="bank-formula">'+esc(step.formula)+'</div>'+(step.substitution?'<div class="bank-formula bank-substitution">'+esc(step.substitution)+'</div>':'')+'</article>';
const diagram='<svg class="bank-diagram" viewBox="0 0 360 148" role="img" aria-label="Esquema de cilindro: aire presurizado empuja pistón y vástago hacia la derecha" xmlns="http://www.w3.org/2000/svg"><rect x="26" y="36" width="226" height="76" rx="8" fill="#dbe7f3" stroke="#60758b" stroke-width="2"/><rect x="30" y="39" width="128" height="70" rx="3" fill="#99ccee"/><rect x="164" y="39" width="84" height="70" fill="#edd9bc"/><rect x="158" y="38" width="15" height="72" rx="2" fill="#64748b"/><rect x="173" y="65" width="145" height="15" rx="3" fill="#94a3b8" stroke="#64748b"/><path d="M56 75h65l-10 -9m10 9l-10 9" stroke="#176ba0" stroke-width="3" fill="none"/><path d="M265 53h65l-10 -9m10 9l-10 9" stroke="#15803d" stroke-width="3" fill="none"/><text x="44" y="55" font-size="12" fill="#195d8d">p = 8 bar</text><text x="267" y="38" font-size="11" fill="#15803d">F avance</text><text x="27" y="22" font-size="12" fill="currentColor">Cilindro de doble efecto: avance</text><text x="156" y="132" font-size="11" fill="currentColor">Pistón</text></svg>';

export function renderBankDetail(slug){
 if(state.activeEntry!==slug){state.activeEntry=slug;state.mode='aprender';state.visibleSteps=0;state.hints=0;state.answer='';state.evaluation=null;}
 if(slug.startsWith('tipo/')){state.currentExtraId=null;const type=slug.slice(5);state.currentCorpusType=corpusMeta(type)?type:null;return renderCorpusDetail(type,state);}
 if(slug.startsWith('grupo/')){state.currentExtraId=null;state.currentCorpusType=null;return renderDocumentGroup('grupo-'+slug.slice(6));}
 if(slug.startsWith('caso/')){const id=slug.slice(5);state.currentCorpusType=null;state.currentExtraId=extraById(id)?id:null;return renderVerifiedExtra(id,state);}
 state.currentCorpusType=null;state.currentExtraId=null;
 const ex=BANK_EXERCISES.find(x=>x.slug===slug||x.id===slug);if(!ex)return renderBankIndex()+'<p class="callout error">No se ha encontrado esa ficha.</p>';
 const sol=solveBankCylinder(ex),reveal=state.mode==='aprender';
 const stepCount=reveal?Math.min(state.visibleSteps,sol.steps.length):state.evaluation?.correct?sol.steps.length:0;
 const displaySteps=reveal||state.evaluation?.correct;
 return pageHeader('BANCO DE EJERCICIOS · '+ex.id,ex.title,'Ficha original de TECHCALC con solución contrastada para los datos y condiciones declaradas.')+
 '<div class="form-actions bank-topbar"><a class="btn btn-outline small" href="#banco">'+icon('back',15)+' Volver al banco</a><button type="button" class="btn btn-outline small" data-action="bank-favorite" data-id="'+esc(ex.id)+'">'+(favorites().includes(ex.id)?'★ Quitar guardado':'☆ Guardar')+'</button><button type="button" class="btn btn-outline small" data-action="bank-print">Imprimir ficha</button></div>'+
 '<div class="bank-layout"><section class="panel bank-problem"><div class="bank-tags"><span class="tag">'+esc(blockLabel(ex.block))+'</span><span class="tag">'+esc(ex.level)+'</span><span class="tag">Tiempo '+ex.minutes+' min</span><span class="tag">Ejercicio original</span></div>'+
 diagram+'<h2>1. Enunciado</h2><p>'+esc(ex.statement)+'</p><h2>2. Datos conocidos</h2><div class="table-wrap"><table class="result-table"><thead><tr><th>Magnitud</th><th>Símbolo</th><th>Valor</th></tr></thead><tbody>'+ex.given.map(x=>'<tr><td>'+esc(x.label)+'</td><td>'+esc(x.symbol)+'</td><td>'+esc(units(x))+'</td></tr>').join('')+'</tbody></table></div>'+
 '<h2>3. Incógnitas</h2><p><strong>D</strong>: diámetro interior del pistón (mm). <strong>A</strong>: área (mm²), magnitud intermedia.</p>'+
 '<h2>Condiciones del ejercicio</h2><ul>'+ex.assumptions.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>'+
 '<div class="bank-metadata"><h3>Metadatos y procedencia</h3><p>'+esc(ex.id)+' · '+esc(ex.subject)+' · '+esc(ex.topic)+' · '+esc(ex.review)+'.</p><p>Fuente: '+esc(ex.source)+'. No procede de una reproducción literal de libros.</p></div></section>'+
 '<section class="panel bank-workspace"><h2>5. Trabaja el problema</h2><div class="bank-mode-selector" role="group" aria-label="Modo de aprendizaje">'+['aprender','practicar','examen'].map(mode=>'<button type="button" data-action="bank-mode" data-mode="'+mode+'" class="btn '+(state.mode===mode?'btn-primary':'btn-outline')+'">'+({aprender:'Aprender',practicar:'Practicar',examen:'Examen'}[mode])+'</button>').join('')+'</div>'+
 (reveal?'<p class="small subtle">Avanza por el razonamiento cuando quieras. Se muestra la ecuación general antes de conocer el resultado.</p>'+
 '<div class="bank-progress" role="status">Pasos mostrados: '+stepCount+' de '+sol.steps.length+'</div>'+
 '<div id="bank-steps">'+(stepCount?sol.steps.slice(0,stepCount).map(formulas).join(''):'<p class="callout notice">Pulsa «Mostrar primer paso» para empezar por la fórmula general.</p>')+'</div>'+
 '<div class="form-actions"><button type="button" class="btn btn-primary" data-action="bank-next" '+(stepCount>=sol.steps.length?'disabled':'')+'>'+(stepCount===0?'Mostrar primer paso':stepCount>=sol.steps.length?'Resolución completa':'Mostrar siguiente paso')+'</button><button type="button" class="btn btn-outline" data-action="bank-all">Ver toda la resolución</button><button type="button" class="btn btn-outline" data-action="bank-reset">Reiniciar pasos</button></div>':
 '<p class="small subtle">'+(state.mode==='examen'?'Resuelve sin pistas y comprueba al final.':'Intenta resolverlo antes de revelar pistas y pasos.')+'</p>'+
 '<form id="bank-answer-form" novalidate><div class="field"><label for="bank-answer">Diámetro interior D (mm)</label><input id="bank-answer" inputmode="decimal" autocomplete="off" placeholder="Introduce el diámetro en mm" value="'+esc(state.answer)+'"></div><button class="btn btn-primary" type="submit">Comprobar respuesta</button></form>'+
 (state.evaluation?'<div class="callout '+(state.evaluation.correct?'success':'error')+'" role="status">'+esc(state.evaluation.message)+'</div>':'')+
 (state.mode==='practicar'?'<div class="form-actions"><button class="btn btn-outline" type="button" data-action="bank-hint" '+(state.hints>=ex.hints.length?'disabled':'')+'>Pedir pista ('+state.hints+'/'+ex.hints.length+')</button><button class="btn btn-outline" type="button" data-action="bank-reveal">Ver solución completa</button></div>'+ex.hints.slice(0,state.hints).map((text,i)=>'<div class="callout notice"><strong>Pista '+(i+1)+':</strong> '+esc(text)+'</div>').join(''):'')+
 (state.evaluation?.correct?'<div id="bank-steps">'+sol.steps.map(formulas).join('')+'</div>':'')+
 '')+
 '<div class="bank-related"><h3>Errores habituales</h3><ul>'+ex.commonErrors.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul><h3>Actividades de ampliación</h3><ol>'+ex.extensions.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol><div class="form-actions"><a class="btn btn-outline" href="#herramienta/'+esc(ex.calculator)+'">Abrir calculadora vinculada</a><button type="button" class="btn btn-outline" data-action="bank-load-calculator">Enviar datos a la calculadora</button></div></div></section></div>';
}
export function renderBank(route){
 if(route==='banco'){state.currentCorpusType=null;state.currentExtraId=null;state.activeEntry=null;return renderBankIndex();}
 return renderBankDetail(route.startsWith('banco/')?route.slice(6):'');
}
export function bankInput(el){
 if(el.id==='bank-search'){state.query=el.value;state.limit=24;const target=typeof document!=='undefined'?document.getElementById('bank-results'):null;if(target)target.innerHTML=bankCards();return true;}
 if(el.id==='bank-answer'){state.answer=el.value;state.evaluation=null;return true;}
 return false;
}
export function bankChange(el,render){
 if(!['bank-filter','bank-block','bank-origin'].includes(el.id))return false;
 if(el.id==='bank-filter')state.filter=el.value;
 if(el.id==='bank-block')state.block=el.value;
 if(el.id==='bank-origin')state.origin=el.value;
 state.limit=24;render();return true;
}
export function bankSubmit(form,render){
 if(form.id!=='bank-answer-form')return false;
 state.evaluation=state.currentExtraId?checkExtraAnswer(state.currentExtraId,state.answer):state.currentCorpusType?checkCorpusResponse(state.currentCorpusType,state.answer):checkBankAnswer(state.answer);render();return true;
}
export function bankAction(btn,render,notify,go,fillCalculator,print){
 const action=btn.dataset.action;
 if(!action.startsWith('bank-'))return false;
 if(action==='bank-more'){state.limit+=24;render();return true;}
 if(action==='bank-clear'){state.query='';state.block='todos';state.origin='todos';state.filter='todos';state.limit=24;render();return true;}
 if(action==='bank-select-block'){state.block=String(btn.dataset.block);state.limit=24;render();if(typeof document!=='undefined')document.getElementById('bank-results')?.scrollIntoView({behavior:'smooth',block:'start'});return true;}
 if(action==='bank-mode'){state.mode=btn.dataset.mode;state.visibleSteps=0;state.hints=0;state.answer='';state.evaluation=null;render();}
 else if(action==='bank-next'){state.visibleSteps=Math.min(state.currentExtraId?(extraById(state.currentExtraId)?.steps.length??0):state.currentCorpusType?(corpusExercise(state.currentCorpusType)?.steps.length??0):7,state.visibleSteps+1);render();if(typeof document!=='undefined')document.getElementById('bank-steps')?.scrollIntoView({block:'nearest'});}
 else if(action==='bank-all'){state.visibleSteps=state.currentExtraId?(extraById(state.currentExtraId)?.steps.length??0):state.currentCorpusType?(corpusExercise(state.currentCorpusType)?.steps.length??0):7;render();}
 else if(action==='bank-reset'){state.visibleSteps=0;render();}
 else if(action==='bank-hint'){state.hints=Math.min(state.currentExtraId?Math.min(3,extraById(state.currentExtraId)?.hints.length??0):state.currentCorpusType?Math.min(3,corpusExercise(state.currentCorpusType)?.steps.length??0):3,state.hints+1);render();}
 else if(action==='bank-reveal'){state.mode='aprender';state.visibleSteps=state.currentExtraId?(extraById(state.currentExtraId)?.steps.length??0):state.currentCorpusType?(corpusExercise(state.currentCorpusType)?.steps.length??0):7;render();}
 else if(action==='bank-favorite'){notify(toggleFavorite(btn.dataset.id)?'Lista de guardados actualizada.':'No se han podido guardar las preferencias locales.');render();}
 else if(action==='bank-print'){print(state.currentExtraId?extraPrintHTML(state.currentExtraId,state.mode==='aprender'&&state.visibleSteps>0||Boolean(state.evaluation?.correct)):state.currentCorpusType?corpusPrintHTML(state.currentCorpusType,state.mode==='aprender'&&state.visibleSteps>0||Boolean(state.evaluation?.correct)):getBankPrintHTML('TC-08-014',state.mode==='aprender'&&state.visibleSteps>0||Boolean(state.evaluation?.correct)));}
 else if(action==='bank-load-calculator'){fillCalculator(bankById('TC-08-014'));go('herramienta/cilindro8');}
 return true;
}
export function getBankPrintHTML(id,reveal=false){
 const ex=bankById(id);if(!ex)return '';
 const solution=solveBankCylinder(ex);
 return '<header class="print-head"><h1>TECHCALC · Banco de Ejercicios</h1><p>'+esc(ex.id)+' · '+esc(ex.title)+'</p></header>'+
 '<section><h2>Enunciado</h2><p>'+esc(ex.statement)+'</p><h2>Datos</h2><ul>'+ex.given.map(x=>'<li>'+esc(x.label)+': '+esc(units(x))+'</li>').join('')+'</ul><p>Incógnita: D (mm)</p></section>'+
 (reveal?'<section><h2>Resolución paso a paso</h2>'+solution.steps.map(formulas).join('')+'<p>Fuerza comprobada: '+esc(solution.verifiedForce.toFixed(3))+' N.</p></section>':'<section><h2>Espacio para resolver</h2><p>Fórmula: ______________________________________________</p><p>Despeje: ______________________________________________</p><p>Sustitución: __________________________________________</p><p>Resultado con unidades: ________________________________</p></section>')+
 '<p class="small subtle">Ficha didáctica original de TECHCALC, sin material reproducido de libros.</p>';
}
