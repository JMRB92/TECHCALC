import {archivePage,mountArchive,enableArchiveEvents} from './archive-local.js';
import {renderDigitalCotejo} from './cotejo-logica-digital.js';
import {relatedToolsForExercise,relatedExercisesForTool} from './exercise-tools-v.js';
import {renderMaterialsT} from './materials-t.js';
import {renderScientificAC} from './contraste-ac.js';
import {renderScientificAD} from './cotejo-ad.js';
import {renderCotejoCC} from './cotejo-cc-consolidado.js';
import {renderCotejoMecanica} from './cotejo-mecanica-neumatica.js';
import {findExerciseTypes,resolveExerciseLink} from './exercise-search-u.js';
import {renderFamilyS} from './trazabilidad-s.js';
import {renderEvidenceR} from './trazabilidad-r.js';
import {renderEvidenceQ} from './trazabilidad-q.js';
import {renderEvidenceP} from './trazabilidad-p.js';
import {renderEvidenceO} from './trazabilidad-o.js';
import {renderEvidenceN} from './trazabilidad-n.js';
import {renderEvidenceL} from './trazabilidad-l.js';
import {BLOCKS,TOOLS,SECTIONS,BLOCK_GROUPS,getTool,getBlock} from './catalog.js';
import {data,downloadFile} from './storage.js';
import {buildPrintSheet,buildExercisePrintSheet} from './print.js';
import {COURSE} from './theory-expanded.js';
import {GLOSARIO} from './glosario.js';
import {MAGNITUDES} from './magnitudes.js';
import {esc,icon,shell,pageHeader,blockCard,toolCard,theoryView,formulaView} from './view.js';
import {DEFAULTS,renderCalculatorForm,calculate,renderResult} from './calculators.js?v=ba-20261207';
import {supportsProblemMode,createProblemData,createProblemExample,checkProblemField,getProblemFieldErrors,renderProblemForm,solveProblem} from './problem-solver.js?v=ba-20261207';
import {TYPES,newExercise,checkAnswer} from './exercises.js';
import {renderExerciseVisual} from './exercise-visuals.js';
import {renderExerciseLearning} from './practice-pedagogy.js';
import {renderBank,bankInput,bankChange,bankSubmit,bankAction} from './bank-ui.js';
import {blockLabel,blockName} from './bank-labels.js';
import {SOURCE_TTT_TABLE} from './repository-exercises-d.js';
import {EXAMPLES,compileNetwork,networkSvg} from './network.js';
import {DIGITAL_DEFAULTS} from './digital2-ui.js';
import {createExam,gradeExam} from './exam.js';
import {buildExamPrintSheet} from './print.js';

const root=document.getElementById('app');
const orderedBlocks=()=>[...BLOCKS].sort((a,b)=>a.id-b.id);
const orderedTools=tools=>[...tools].sort((a,b)=>a.block-b.block||a.name.localeCompare(b.name,'es'));
const accordion=(b,body,open=state.openBlocks.has(b.id))=>`<details class="block-accordion" data-block="${b.id}" ${open?'open':''}><summary><span class="block-number">BLOQUE ${String(b.id).padStart(2,'0')}</span><strong>${esc(b.title)}</strong><span class="tag ${b.ready?'ready':''}">${b.ready?'Disponible':'En preparación'}</span></summary><div class="accordion-body"><p class="small subtle">${esc(b.description)}</p><div class="accordion-actions"><a class="btn btn-outline small" href="#bloque/${b.id}/teoria">Teoría</a><a class="btn btn-outline small" href="#bloque/${b.id}/formulario">Fórmulas</a><a class="btn btn-outline small" href="#bloque/${b.id}/calculadoras">Ver bloque</a></div>${body}</div></details>`;
const allAccordionBlocks=(includeTools=false)=>orderedBlocks().map(b=>accordion(b,includeTools?(TOOLS.some(t=>t.block===b.id)?`<div class="tool-grid">${orderedTools(TOOLS.filter(t=>t.block===b.id)).map(t=>toolCard(t,data.favorites().includes(t.id))).join('')}</div>`:'<p class="small subtle">Herramientas todavía en preparación.</p>'):'')).join('');
let currentRoute='';let toastTimer;
const state={openBlocks:new Set(),activeExerciseBlock:null,category:'Todas',search:'',forms:{},results:{},problemMode:{},problemForms:{},problemRequests:{},exerciseType:'bases',exerciseSeed:20261122,exerciseResult:null,exerciseAnswer:'',guided:false,attempts:0,practiceMode:'practicar',exerciseCollection:'todos',archiveMode:'',settingsDirty:false,exam:null,examBlock:0,examSource:'todos',examCount:10,examSequence:1};
// El formulario multivariable es el modo principal; el calculador heredado sigue accesible.
const usingProblemMode=id=>supportsProblemMode(id)&&state.problemMode[id]!==false;
const copyForm=obj=>structuredClone(obj);
const defaultForm=id=>copyForm(DEFAULTS[id]||DIGITAL_DEFAULTS[id]);
function formOf(id){if(!state.forms[id])state.forms[id]=defaultForm(id);return state.forms[id];}
function route(){try{return decodeURIComponent((location.hash||'#inicio').slice(1));}catch{return 'inicio';}}
function routeTitle(r){if(r.startsWith('bloque/'))return getBlock(r.split('/')[1])?.title||'Bloques';if(r.startsWith('herramienta/'))return getTool(r.split('/')[1])?.name||'Calculadora';if(r==='buscar')return 'Busca tu problema';if(r==='banco'||r.startsWith('banco/'))return 'Banco de Ejercicios';if(r.startsWith('biblioteca'))return 'Biblioteca de documentos';if(r==='examen')return 'Examen de práctica';if(r.startsWith('ejercicios/'))return 'Ejercicios del bloque';if(r==='guardados')return 'Mis guardados';return ({inicio:'Inicio',bloques:'Bloques de contenido',calculadoras:'Calculadoras',ejercicios:'Práctica de ejercicios',favoritos:'Favoritos',historial:'Historial local',ajustes:'Ajustes',examen:'Examen de práctica'})[r]||'Inicio';}
function go(h){if(route()===h){render();return;}location.hash='#'+h;}
function notification(message){const existing=document.querySelector('.toast');existing?.remove();const box=document.createElement('div');box.className='toast';box.setAttribute('role','status');box.textContent=message;document.body.appendChild(box);clearTimeout(toastTimer);toastTimer=setTimeout(()=>box.remove(),3500);}
function titleBlock(id){const b=getBlock(id);return pageHeader(`Bloque ${String(id).padStart(2,'0')} · ${b.group}`,b.title,b.description);}
function blockTools(id){const tools=orderedTools(TOOLS.filter(t=>t.block===Number(id)));if(!tools.length)return `<div class="empty"><h3>Herramientas en desarrollo</h3><p>El bloque está incluido en el plan y su teoría de referencia está identificada, pero sus calculadoras aún no se han implementado ni validado.</p><p class="small">${esc(getBlock(id).source)}</p></div>`;return `<div class="tool-grid">${tools.map(t=>toolCard(t,data.favorites().includes(t.id))).join('')}</div>`;}
function pageBlock(id,tab='calculadoras'){
 const b=getBlock(id);if(!b)return pageBlocks();
 const tabs=[['teoria','Teoría'],['formulario','Formulario'],['calculadoras','Calculadoras'],['ejercicios','Ejercicios']];
 const normalized=tabs.some(x=>x[0]===tab)?tab:'calculadoras';
 let inner='';if(normalized==='teoria')inner=theoryView(id);else if(normalized==='formulario')inner=formulaView(id);else if(normalized==='calculadoras')inner=blockTools(id);else inner=TOOLS.some(t=>t.block===id)?`<div class="panel"><h2>Practica con ejercicios variables</h2><p>Resuelve problemas originales generados con modelos comprobables. Selecciona uno de los tipos correspondientes al bloque.</p><a class="btn btn-primary" href="#ejercicios/${id}">${icon('graduation',16)} Practicar este bloque</a></div>`:`<div class="empty">El banco de problemas interactivos de este bloque todavía no está implementado.</div>`;
 return `${titleBlock(id)}<a class="btn btn-outline small" href="#biblioteca/${id}">Consultar documentos relacionados (clasificación orientativa)</a> <a class="btn btn-outline small" href="#bloques">${icon('back',15)} Volver a los bloques</a><nav class="tabbar" aria-label="Secciones del bloque">${tabs.map(([k,label])=>`<a ${normalized===k?'aria-current="page"':''} href="#bloque/${id}/${k}" class="tab">${label}</a>`).join('')}</nav>${inner}<p class="source">Fuente de referencia: ${esc(b.source)}. Desarrollo didáctico propio; las herramientas en preparación no se presentan como funcionales.</p>`;
}
function pageHome(){
 const fav=data.favorites(),recent=data.recent().map(getTool).filter(Boolean);
 return `<section class="hero hero-new"><div><div class="eyebrow">TECHCALC 2.0 · VERSIÓN ESTABLE · TECNOLOGÍA DE BACHILLERATO</div><h1>¿Qué necesitas resolver?</h1><p>Busca el problema con tus palabras o entra en uno de los 13 bloques. Te ayudaremos a identificar los datos, la fórmula y el procedimiento.</p><form id="home-search" class="home-search" role="search"><label for="home-q">Escribe una magnitud o un problema</label><div class="home-search-row"><input id="home-q" name="q" placeholder="Ej.: caída de tensión, potencia de un motor…" value="${esc(state.search)}"><button type="submit" class="btn btn-primary">${icon('search',17)} Buscar</button></div></form></div></section>
 <div class="quick-choice"><a href="#bloques" class="journey-card">${icon('grid',24)}<strong>Explorar los bloques</strong><span>Teoría y herramientas, del 1 al 13</span></a><a href="#ejercicios" class="journey-card">${icon('graduation',24)}<strong>Practicar</strong><span>Ejercicios con datos variables</span></a><a href="#guardados" class="journey-card">${icon('star',24)}<strong>Mis guardados</strong><span>Favoritos e historial en este dispositivo</span></a><a href="#biblioteca" class="journey-card">${icon('book',24)}<strong>Biblioteca privada</strong><span>Importar y consultar el ZIP de ejercicios</span></a><a href="#banco" class="journey-card">${icon('book',24)}<strong>Banco de Ejercicios</strong><span>Fichas didácticas resueltas y práctica guiada</span></a></div>
 <div class="section-head"><h2>${recent.length?'Continuar donde lo dejaste':'Herramientas para empezar'}</h2><a href="#bloques" class="btn btn-outline small">Explorar bloques</a></div>
 <div class="tool-grid">${(recent.length?recent.slice(0,4):orderedTools(TOOLS).slice(0,4)).map(t=>toolCard(t,fav.includes(t.id))).join('')}</div>
 <div class="info" style="margin-top:25px">TECHCALC es una herramienta educativa: cada cálculo debe interpretarse según su modelo y sus límites. Los resultados no sustituyen comprobaciones profesionales.</div>`;
}
function pageBlocks(){
 const available=orderedBlocks().filter(b=>state.category==='Todas'||b.group===state.category);
 return `${pageHeader('ELIGE POR CONTENIDO','13 bloques de Tecnología','Selecciona tu bloque. Dentro encontrarás teoría, fórmulas, calculadoras y ejercicios agrupados. Los bloques están numerados del 1 al 13.')}
 <div class="filterbar">${['Todas',...BLOCK_GROUPS].map(g=>`<button class="chip ${state.category===g?'selected':''}" data-action="category" data-value="${esc(g)}">${esc(g)}</button>`).join('')}</div><div class="accordion-list">${available.map(b=>accordion(b,TOOLS.some(t=>t.block===b.id)?`<div class="tool-grid">${orderedTools(TOOLS.filter(t=>t.block===b.id)).map(t=>toolCard(t,data.favorites().includes(t.id))).join('')}</div>`:'<p class="small subtle">Este bloque todavía no tiene calculadoras publicadas.</p>')).join('')}</div>`;
}
function pageCalculators(){return `${pageHeader('HERRAMIENTAS','Calculadoras disponibles','Organizadas por bloque en orden ascendente; despliega cada bloque para encontrar sus herramientas.')}
<div class="accordion-list">${orderedBlocks().map(b=>accordion(b,TOOLS.some(t=>t.block===b.id)?`<div class="tool-grid">${orderedTools(TOOLS.filter(t=>t.block===b.id)).map(t=>toolCard(t,data.favorites().includes(t.id))).join('')}</div>`:'<p class="small subtle">Sin herramientas publicadas todavía.</p>')).join('')}</div>`;}
function pageSearch(){
 const normalize=value=>String(value??'').toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 const search=normalize(state.search.trim());const words=search.split(/\s+/).filter(Boolean);
 const aliases={voltaje:'tension',amperios:'intensidad',corriente:'intensidad',velocidad:'rpm',fuerza:'newton',resistencia:'ohm',calor:'termica',esfuerzo:'tension',motores:'motor',piston:'cilindro',boole:'boolean',energia:'potencia'};
 const matches=text=>{const normalized=normalize(text);return words.every(w=>normalized.includes(w)||normalized.includes(aliases[w]||w));};
 const b=orderedBlocks().filter(x=>matches(`${x.title} ${x.group} ${x.description} ${x.source} ${(SECTIONS[x.id]||[]).map(s=>`${s.title} ${s.text} ${s.formula} ${s.notes}`).join(' ')} ${(COURSE[x.id]?.method||[]).join(' ')} ${(COURSE[x.id]?.pitfalls||[]).join(' ')} ${(GLOSARIO[x.id]||[]).flat().join(' ')} ${(MAGNITUDES[x.id]||[]).flat().join(' ')}`));
 const tools=orderedTools(TOOLS.filter(x=>matches(`${x.name} ${x.subtitle} ${x.area} ${x.tags}`)));
 const exercises=findExerciseTypes(state.search,TYPES,BLOCKS);
 return `${pageHeader('ENCUENTRA UNA SOLUCIÓN','Buscar por concepto o problema','Busca términos como tensión, engranajes, Routh, calor o tracción.') }<form id="search-results" class="search-results" role="search"><label for="results-q">¿Qué quieres calcular?</label><div class="home-search-row"><input id="results-q" name="q" value="${esc(state.search)}" placeholder="Ej.: fuerza de un cilindro"><button class="btn btn-primary">Buscar</button><button class="btn btn-outline" data-action="clear-search" type="button">Borrar</button></div></form>${!search?'<div class="empty">Introduce una palabra en el buscador superior.</div>':`${b.length?`<div class="section-head"><h2>Bloques (${b.length})</h2></div><div class="blocks-grid">${b.map(blockCard).join('')}</div>`:''}${tools.length?`<div class="section-head"><h2>Herramientas (${tools.length})</h2></div><div class="tool-grid">${tools.map(t=>toolCard(t,data.favorites().includes(t.id))).join('')}</div>`:''}${exercises.length?`<div class="section-head"><h2>Tipos de ejercicios (${exercises.length}${exercises.length===36?' primeros':''})</h2></div><div class="exercise-search-list" aria-label="Tipos de ejercicios encontrados">${exercises.map(t=>`<a class="exercise-search-link" href="#ejercicios/${t.block}/${t.id}"><span class="tag">${esc(blockLabel(t.block))}</span><strong>${esc(t.title)}</strong><span class="small subtle">${t.collection==='repositorio'?'Con referencia documental':'Ejercicio generado'} · Abrir práctica</span></a>`).join('')}</div>`:''}${!exercises.length&&!tools.length&&!b.length?'<div class="empty">No hay resultados. Prueba con «Karnaugh», «poleas», «potencia» o «electricidad».</div>':''}`}`;
}
function pageTool(id){
 const t=getTool(id);if(!t)return pageCalculators();const b=getBlock(t.block),f=formOf(id),result=state.results[id],favs=data.favorites();
 const source=esc(b.source),problem=usingProblemMode(id);
 if(problem&&!state.problemForms[id])state.problemForms[id]=createProblemData(id);
 return `${pageHeader(`BLOQUE ${String(t.block).padStart(2,'0')} · ${t.area}`,t.name,t.subtitle)}<div class="form-actions" style="margin:-10px 0 23px"><a class="btn btn-outline small" href="#bloque/${t.block}/calculadoras">${icon('back',15)} Volver al bloque</a><a class="btn btn-outline small" href="#bloque/${t.block}/teoria">${icon('book',15)} Consultar teoría</a><a class="btn btn-soft small" href="#ejercicios/${t.block}">${icon('graduation',15)} Practicar este bloque</a>${t.id==='cilindro8'?'<a class="btn btn-primary small" href="#banco/tc-08-014">Ver ejercicio resuelto TC-08-014</a>':''}<button data-action="favorite" data-id="${t.id}" class="btn btn-outline small">${icon('star',15)} ${favs.includes(t.id)?'Quitar favorito':'Guardar favorito'}</button></div>${supportsProblemMode(id)?`<div class="form-actions" style="margin-bottom:16px"><button type="button" class="btn ${problem?'btn-primary':'btn-outline'}" data-action="toggle-problem" data-mode="problem">Resolver problema por datos conocidos</button><span class="small subtle" data-validation-version="ba-20261207" style="align-self:center">Resolución didáctica BA</span><button type="button" class="btn ${!problem?'btn-primary':'btn-outline'}" data-action="toggle-problem" data-mode="original">Calculadora original</button></div>`:''}<div class="calc-grid"><section class="panel"><div class="eyebrow">PASO 1 · DATOS CONOCIDOS</div><h2>Datos del problema</h2><p class="small subtle">${problem?"Introduce los datos conocidos y deja vacías las incógnitas. TECHCALC no añade valores de ejemplo.":"Los valores que aparecen inicialmente son ejemplos. Sustitúyelos por los de tu ejercicio y selecciona la incógnita cuando esté disponible."}</p>${problem?renderProblemForm(id,state.problemForms[id],state.problemRequests[id]??[]):renderCalculatorForm(id,f)}</section><section class="panel" aria-live="polite" id="result-panel">${result?renderResult(result):`<div class="result-placeholder">${icon('calculator',37)}<h3>Tu resolución paso a paso aparecerá aquí</h3><p>Introduce los datos conocidos, deja vacía la incógnita y pulsa <strong>Calcular magnitudes</strong>. Después utiliza «Ver resolución paso a paso» para consultar las fórmulas, el despeje y la sustitución.</p></div>`}</section></div>${renderRelatedExercises(t)}<p class="source">Referencia educativa: ${source}. Las fórmulas y los diagramas son explicaciones originales de TECHCALC. No sustituye un análisis técnico profesional.</p>`;
}
function pageFavorites(){const favorites=orderedTools(data.favorites().map(getTool).filter(Boolean));return `${pageHeader('ACCESOS GUARDADOS','Mis favoritos','Se conservan solo en este navegador. Puedes quitar o añadir cualquiera de las herramientas activas.')}${favorites.length?`<div class="tool-grid">${favorites.map(t=>toolCard(t,true)).join('')}</div>`:'<div class="empty">Todavía no tienes calculadoras favoritas. Abre una calculadora y pulsa su estrella para guardarla.</div>'}`;}
function pageSaved(){return `${pageHeader('TU ESPACIO','Favoritos e historial','Accede a tus herramientas guardadas y a los cálculos recientes desde móvil o escritorio.')}
<div class="quick-choice"><a class="journey-card" href="#favoritos">${icon('star',23)}<strong>Mis favoritos</strong><span>${data.favorites().length} herramientas guardadas</span></a><a class="journey-card" href="#historial">${icon('clock',23)}<strong>Mis cálculos</strong><span>${data.history().length} operaciones en este dispositivo</span></a></div>
${data.recent().length?`<div class="section-head"><h2>Herramientas usadas recientemente</h2></div><div class="tool-grid">${data.recent().map(getTool).filter(Boolean).slice(0,4).map(t=>toolCard(t,data.favorites().includes(t.id))).join('')}</div>`:''}`;}
function safeDate(iso){const d=new Date(iso);return Number.isNaN(d.getTime())?'Fecha no disponible':d.toLocaleString('es-ES',{dateStyle:'short',timeStyle:'short'});}
function pageHistory(){const history=data.history().map((entry,originalIndex)=>({...entry,originalIndex})).sort((a,b)=>new Date(b.time)-new Date(a.time));const integrity=data.historyStatus();return `${pageHeader('ALMACENAMIENTO LOCAL','Historial de operaciones','Puedes recuperar los datos de una operación anterior o eliminar el historial. No se envía información a servidores.')}${!integrity.ok?`<div class="callout error" role="alert">${esc(integrity.reason)}</div>`:''}<div class="form-actions" style="margin-bottom:18px"><button class="btn btn-outline small" data-action="backup">${icon('download',15)} Exportar copia JSON</button>${history.length&&integrity.ok?`<button class="btn btn-danger small" data-action="clear-history">${icon('trash',15)} Vaciar historial</button>`:''}</div>${history.length?`<div class="panel">${history.map((h,i)=>`<div class="settings-row"><div><strong>${esc(getTool(h.tool)?.name||h.tool)}</strong><div class="small subtle">${safeDate(h.time)} · ${esc(h.value)} ${esc(h.unit)}</div></div><button class="btn btn-outline small" data-action="load-history" data-index="${h.originalIndex}">Recuperar ${icon('arrow',14)}</button></div>`).join('')}</div>`:'<div class="empty">No hay cálculos guardados. Guarda un resultado desde la calculadora para consultarlo aquí.</div>'}`;}
function pageSettings(){const s=data.settings();return `${pageHeader('PREFERENCIAS','Ajustes de TECHCALC','Configura cómo se muestran los resultados y administra tus datos locales.')}<div class="panel faq"><div class="settings-row"><div><strong>Aspecto</strong><p class="small subtle">Tema claro u oscuro.</p></div><button class="btn btn-outline" data-action="theme">${icon('moon',17)} Cambiar tema</button></div><div class="settings-row"><div><strong>Decimales del resultado principal</strong><p class="small subtle">Los cálculos internos no se redondean. Los pasos pueden mostrar más cifras para conservar información y evitar redondeos intermedios.</p></div><select id="settings-digits" aria-label="Número de decimales" style="border:1px solid var(--line);padding:10px;border-radius:9px;background:var(--surface);color:var(--ink)">${[0,1,2,3,4,5,6,7,8].map(i=>`<option value="${i}" ${s.digits===i?'selected':''}>${i} dec.</option>`).join('')}</select></div><div class="settings-row"><div><strong>Copia de seguridad local</strong><p class="small subtle">Exporta o restaura tus favoritos, historial y ajustes. No se guardan datos de estudiantes.</p></div><div class="form-actions"><button class="btn btn-outline small" data-action="backup">Exportar JSON</button><button class="btn btn-outline small" data-action="import-prompt">Importar JSON</button><input id="import-file" type="file" accept=".json,application/json" style="display:none" aria-label="Seleccionar copia de seguridad"/></div></div><div class="settings-row"><div><strong>Instalación y uso sin conexión</strong><p class="small subtle">Una vez cargada mediante HTTPS, TECHCALC puede instalarse desde el navegador. La caché permite utilizar los recursos descargados sin conexión.</p></div></div><div class="settings-row"><div><strong>Exportar un procedimiento a PDF</strong><p class="small subtle">La calculadora abre el diálogo de impresión. Selecciona «Guardar como PDF» como destino. Las páginas tienen estilo A4.</p></div></div><div class="settings-row"><div><strong>Biblioteca privada de ejercicios</strong><p class="small subtle">Importa el ZIP original. Los archivos permanecerán en este dispositivo y no alterarán el historial.</p></div><a class="btn btn-outline small" href="#biblioteca">Abrir biblioteca</a></div><div class="settings-row"><div><strong>Contactar con el desarrollador</strong><p class="small subtle">¿Tienes alguna sugerencia, duda o has detectado un error? Escríbeme por correo electrónico.</p></div><a class="btn btn-outline small" href="mailto:jmramirezb03@eduaarex.es?subject=Consulta%20sobre%20TECHCALC" aria-label="Enviar correo al desarrollador">Enviar correo</a></div><div class="settings-row"><div><strong>Privacidad</strong><p class="small subtle">El progreso y los favoritos se conservan exclusivamente en este navegador. Si borras los datos del sitio, desaparecerán. No hay cuentas ni estadísticas de aprendizaje.</p></div></div></div>`;}
function getExercise(){return newExercise(state.exerciseType,state.exerciseSeed);}
function pageExercises(){
 const deep=resolveExerciseLink(route(),TYPES);const scoped=route().match(/^ejercicios\/(\d+)(?:\/[a-z0-9-]+)?$/);const block=scoped?Number(scoped[1]):null;
 if(deep && (state.exerciseType!==deep.type.id || state.activeExerciseBlock!==block)){state.exerciseType=deep.type.id;state.exerciseCollection='todos';state.activeExerciseBlock=block;state.exerciseAnswer='';state.exerciseResult=null;state.guided=false;state.attempts=0;}
 if(block&&state.activeExerciseBlock!==block){state.activeExerciseBlock=block;state.exerciseType=TYPES.find(t=>t.block===block&&(state.exerciseCollection==='todos'||(state.exerciseCollection==='repositorio'?t.collection==='repositorio':t.collection!=='repositorio')))?.id||state.exerciseType;state.exerciseAnswer='';state.exerciseResult=null;state.guided=false;state.attempts=0;}
 if(!block)state.activeExerciseBlock=null;
 const filteredTypes=TYPES.filter(t=>(!block||t.block===block)&&(state.exerciseCollection==='todos'||(state.exerciseCollection==='repositorio'?t.collection==='repositorio':t.collection!=='repositorio')));
 if(!filteredTypes.some(t=>t.id===state.exerciseType)){state.exerciseType=filteredTypes[0]?.id||TYPES[0].id;state.exerciseAnswer='';state.exerciseResult=null;state.attempts=0;state.guided=false;}
 const ex=getExercise();const current=TYPES.find(t=>t.id===state.exerciseType);
 return `${pageHeader('PRÁCTICA ACTIVA','Ejercicios autocorregibles','Elige problemas procedentes de libros con referencia verificable o ejercicios generados. Los enunciados están redactados para TECHCALC y señalan las adaptaciones.')}<p><a class="btn btn-primary" href="#banco">Abrir Banco de Ejercicios (fichas completas)</a> <a class="btn btn-outline" href="#examen">Realizar un examen de práctica (5 o 10 preguntas)</a></p>

 ${block?`<a class="btn btn-outline small" href="#bloque/${block}/ejercicios">← Volver al bloque ${block}</a> <a class="btn btn-outline small" href="#ejercicios">Ver todos los ejercicios</a>`:''}<section class="exercise-card"><div class="practice-mode"><strong>Modo de trabajo</strong><div class="form-actions"><button type="button" data-action="practice-mode" data-mode="practicar" class="btn ${state.practiceMode==='practicar'?'btn-primary':'btn-outline'}">Practicar: intentar antes de ver</button><button type="button" data-action="practice-mode" data-mode="aprender" class="btn ${state.practiceMode==='aprender'?'btn-primary':'btn-outline'}">Aprender: ver explicación</button></div></div><div class="field"><label for="exercise-collection">¿De dónde quieres los ejercicios?</label><select id="exercise-collection"><option value="todos" ${state.exerciseCollection==='todos'?'selected':''}>Todos los ejercicios</option><option value="repositorio" ${state.exerciseCollection==='repositorio'?'selected':''}>Libros: ejercicios y adaptaciones con fuente</option><option value="generados" ${state.exerciseCollection==='generados'?'selected':''}>Ejercicios originales generados por TECHCALC</option></select></div><div class="field"><label for="exercise-type">Tipo de ejercicio</label><select id="exercise-type">${orderedBlocks().filter(b=>filteredTypes.some(t=>t.block===b.id)).map(b=>`<optgroup label="${esc(blockLabel(b.id))}">${filteredTypes.filter(t=>t.block===b.id).map(t=>`<option value="${t.id}" ${t.id===state.exerciseType?'selected':''}>${esc(t.title)}</option>`).join('')}</optgroup>`).join('')}</select></div><div class="exercise-meta"><span class="tag ${ex.collection==='repositorio'?'ready':''}">${ex.collection==='repositorio'?'Basado en material aportado':'Ejercicio generado'}</span><span class="tag">${esc(blockLabel(current.block))}</span>${ex.level?`<span class="tag">Nivel ${esc(ex.level)}</span>`:''}${ex.collection==='repositorio'?'<span class="tag">Referencia documental</span>':`<span class="tag">Ejercicio ${esc(ex.id)}</span>`}</div>${ex.collection==='repositorio'?`<p class="exercise-provenance"><strong>Procedencia:</strong> ${esc(ex.sourcePage)}. ${ex.sourceType==='ORIGINAL_REFORMULADO'?'Con datos de la fuente y enunciado reformulado; no implica que todos los subapartados estén cotejados literalmente.':'Adaptación didáctica con condiciones explícitas.'}</p>`:''}<div class="exercise-prompt">${esc(ex.prompt)}</div>${ex.collection==='repositorio'?renderEvidenceL(ex.kind,esc):''}${ex.collection==='repositorio'?renderEvidenceN(ex.kind,esc):''}${ex.collection==='repositorio'?renderEvidenceO(ex.kind,esc):''}${ex.collection==='repositorio'?renderEvidenceP(ex.kind,esc,{reveal:Boolean(state.guided||state.practiceMode==='aprender'||state.exerciseResult?.correct||state.attempts>=2),original:ex.sourceType==='ORIGINAL_REFORMULADO'&&ex.seed%4===0}):''}${ex.collection==='repositorio'?renderEvidenceQ(ex.kind,esc):''}${ex.collection==='repositorio'?renderEvidenceR(ex.kind,esc):''}${ex.collection==='repositorio'?renderFamilyS(ex.kind,esc, Boolean(state.guided||state.practiceMode==='aprender'||state.exerciseResult?.correct||state.attempts>=2)):''}${ex.collection==='repositorio'?renderMaterialsT(ex.kind,esc, Boolean(state.guided||state.practiceMode==='aprender'||state.exerciseResult?.correct||state.attempts>=2)):''}${ex.collection==='repositorio'?renderScientificAC(ex.kind,esc,Boolean(state.guided||state.practiceMode==='aprender'||state.exerciseResult?.correct||state.attempts>=2),ex.seed):''}${ex.collection==='repositorio'?renderScientificAD(ex.kind,esc,Boolean(state.guided||state.practiceMode==='aprender'||state.exerciseResult?.correct||state.attempts>=2),ex.seed):''}${ex.collection==='repositorio'?renderCotejoCC(ex,esc,Boolean(state.guided||state.practiceMode==='aprender'||state.exerciseResult?.correct||state.attempts>=2))+renderCotejoMecanica(ex,esc,Boolean(state.guided||state.practiceMode==='aprender'||state.exerciseResult?.correct||state.attempts>=2)):''}${ex.collection==='repositorio'?renderDigitalCotejo(ex,esc,Boolean(state.guided||state.practiceMode==='aprender'||state.exerciseResult?.correct||state.attempts>=2)):''}${renderExerciseVisual(ex)}<form id="exercise-form"><div class="field"><label for="exercise-answer">Tu respuesta ${ex.unit?`(${esc(ex.unit)})`:''}</label><input id="exercise-answer" inputmode="${ex.answerType==='number'?'decimal':'text'}" autocomplete="off" placeholder="Escribe aquí tu respuesta" value="${esc(state.exerciseAnswer)}" required/></div><div class="form-actions"><button type="submit" class="btn btn-primary">${icon('check',16)} Comprobar respuesta</button><button type="button" data-action="new-exercise" class="btn btn-outline">${icon('refresh',16)} Otro ejercicio</button><button type="button" data-action="guide" class="btn btn-outline">${state.guided?'Ocultar resolución paso a paso':'Ver resolución paso a paso'}</button><button type="button" data-action="print-exercise" class="btn btn-outline">${icon('download',16)} Imprimir ficha de ejercicio</button></div></form>${state.exerciseResult?`<div class="callout ${state.exerciseResult.valid?(state.exerciseResult.correct?'success':'error'):'error'}" role="status" tabindex="-1" id="exercise-feedback">${esc(state.exerciseResult.valid?(state.exerciseResult.correct?'Respuesta correcta. ':'Respuesta incorrecta. ')+state.exerciseResult.reason:state.exerciseResult.reason)}</div>`:''}${state.exerciseResult?.valid&&!state.exerciseResult.correct&&state.attempts===1&&state.practiceMode==='practicar'?`<div class="info"><strong>Pista:</strong> ${esc(ex.steps[0])}. Revisa y vuelve a intentarlo.</div>`:''}${state.guided||state.practiceMode==='aprender'||state.exerciseResult?.correct||state.attempts>=2?`${renderExerciseLearning(ex)}`:''}${ex.collection==='repositorio'?'':'<div class="source">Enunciado propio de TECHCALC con datos variables. No es una transcripción de libros.</div>'}${renderRelatedTools(current)}</section>`;
}
function pageExam(){
 const exam=state.exam;
 if(!exam)return `${pageHeader('EVALUACIÓN LOCAL','Examen de práctica','Ejercicios seleccionados de los 192 tipos existentes. No se envían ni guardan respuestas del alumnado.')}
 <section class="panel"><div class="field"><label for="exam-block">Bloque</label><select id="exam-block"><option value="0">Todos los bloques</option>${BLOCKS.map(b=>`<option value="${b.id}" ${state.examBlock===b.id?'selected':''}>${b.id} · ${esc(b.title)}</option>`).join('')}</select></div>
 <div class="field"><label for="exam-source">Procedencia</label><select id="exam-source"><option value="todos" ${state.examSource==='todos'?'selected':''}>Todos</option><option value="repositorio" ${state.examSource==='repositorio'?'selected':''}>Referenciados a libros</option><option value="generados" ${state.examSource==='generados'?'selected':''}>Generados por TECHCALC</option></select></div>
 <div class="field"><label for="exam-count">Preguntas</label><select id="exam-count"><option value="5" ${state.examCount===5?'selected':''}>5 preguntas</option><option value="10" ${state.examCount===10?'selected':''}>10 preguntas</option></select></div>
 <button type="button" class="btn btn-primary" data-action="exam-start">Comenzar examen</button><a class="btn btn-outline" href="#ejercicios">Volver a practicar</a></section>`;
 const grade=exam.submitted?gradeExam(exam):null;
 return `${pageHeader('EVALUACIÓN LOCAL',exam.submitted?'Corrección del examen':'Examen en curso',`${exam.block?blockLabel(exam.block):'Todos los bloques'} · ${exam.count} preguntas · Sin almacenar datos personales`)}
 ${grade?`<section class="exam-summary" id="exam-summary" role="status" tabindex="-1"><h2>Resultado: ${grade.correct}/${grade.total} preguntas correctas · ${grade.score.toFixed(2).replace('.',',')}/10</h2><p>Revisa los apartados incorrectos y sus soluciones antes de empezar otra prueba.</p></section>`:'<p class="info">Responde todas las preguntas que puedas. Las soluciones solo se muestran después de pulsar «Corregir examen».</p>'}
 <form id="exam-form">${exam.items.map(({type,exercise},i)=>`<section class="exam-item"><h3>${i+1}. ${esc(type.title)} · ${esc(blockLabel(type.block))}</h3><p>${esc(exercise.prompt)}</p>${exam.submitted?`<p><strong>Tu respuesta:</strong> ${esc(exam.answers[i]||'(sin responder)')} · <strong>${grade.checks[i].correct?'Correcta':'Incorrecta'}</strong></p><div class="exam-solution"><strong>Solución:</strong> ${esc(exercise.answer)} ${esc(exercise.unit||'')}<ol>${exercise.steps.map(step=>`<li>${esc(step)}</li>`).join('')}</ol></div>`:`<label for="exam-answer-${i}">Respuesta a la pregunta ${i+1} ${exercise.unit?`(${esc(exercise.unit)})`:''}</label><input id="exam-answer-${i}" data-exam-answer="${i}" type="text" inputmode="${exercise.answerType==='number'?'decimal':'text'}" autocomplete="off" value="${esc(exam.answers[i])}"/>`}</section>`).join('')}
 ${exam.submitted?'':`<button type="submit" class="btn btn-primary">Corregir examen</button>`}
 <button type="button" class="btn btn-outline" data-action="exam-print">Imprimir ${exam.submitted?'con soluciones':'sin soluciones'}</button>
 <button type="button" class="btn btn-outline" data-action="exam-new">Preparar otro examen</button></form><p class="source">Los enunciados son elaboraciones de TECHCALC, con adaptaciones documentadas. No se reproducen las páginas originales.</p>`;
}
function renderRelatedExercises(tool){
 const exercises=relatedExercisesForTool(tool,TYPES);
 if(!exercises.length)return '';
 return `<aside class="related-tools-v" aria-label="Ejercicios del mismo bloque"><h2>Practica lo que acabas de calcular</h2><p class="small subtle">Ejercicios autocorregibles con datos propios o adaptados; comprueba el enunciado antes de utilizar la herramienta.</p><div class="related-tools-v-links">${exercises.map(e=>`<a href="#ejercicios/${e.block}/${esc(e.id)}" class="btn btn-outline small">${esc(e.title)}</a>`).join('')}</div></aside>`;
}
function renderRelatedTools(type){
 const related=relatedToolsForExercise(type,TOOLS);
 if(!related.length)return '';
 return `<aside class="related-tools-v" aria-label="Calculadoras del mismo bloque"><h3>Herramientas relacionadas con este bloque</h3><p class="small subtle">Calculadoras para comprobar magnitudes o practicar procedimientos. No sustituyen la solución de este ejercicio.</p><div class="related-tools-v-links">${related.map(t=>`<a href="#herramienta/${esc(t.id)}" class="btn btn-outline small">${esc(t.name)}</a>`).join('')}</div></aside>`;
}
function showPrint(t,f,r){
 const form=document.getElementById('calculator-form');
 const fields=[...(form?.querySelectorAll('[data-field],[data-problem-field]')||[])].filter(el=>el.getClientRects().length&&!el.disabled).map(el=>({key:el.dataset.field||el.dataset.problemField,label:el.closest('.field')?.querySelector('label')?.textContent?.trim()||''}));
 const sheet=document.getElementById('print-sheet');
 const problem=usingProblemMode(t.id);
 sheet.innerHTML=buildPrintSheet(t,problem?state.problemForms[t.id]:f,r,getBlock(t.block),fields);
 window.print();
}
function saveResult(id){const r=state.results[id],t=getTool(id);if(!r||!t)return;if(r.validity==='invalid'){notification('Este resultado está fuera del modelo y no puede guardarse como solución válida.');return;}const now=new Date().toISOString();const problem=usingProblemMode(id);
 const h={tool:id,form:problem?{...copyForm(state.problemForms[id]),problemMode:true,requestedVariables:(state.problemRequests[id]??[]).join(',')}:copyForm(formOf(id)),value:r.value,unit:r.unit,time:now};const result=data.appendHistory(h);if(result.ok)notification('Cálculo guardado en este dispositivo.');else notification(result.reason||'No se pudo guardar el cálculo.');}
function markRecent(id){data.addRecent(id);}
function render(){
 const r=route();let view;let crumb='';if(r==='inicio')view=pageHome();else if(r==='banco'||r.startsWith('banco/'))view=renderBank(r);else if(r==='bloques')view=pageBlocks();else if(r==='calculadoras')view=pageCalculators();else if(r==='ejercicios'||r.startsWith('ejercicios/'))view=pageExercises();else if(r==='examen')view=pageExam();else if(r==='guardados')view=pageSaved();else if(r==='favoritos')view=pageFavorites();else if(r==='historial')view=pageHistory();else if(r==='ajustes')view=pageSettings();else if(r==='biblioteca'||/^biblioteca\/(?:[1-9]|1[0-3])$/.test(r))view=archivePage(Number(r.split('/')[1])||0);else if(r==='buscar')view=pageSearch();else if(r.startsWith('bloque/')){const [_,block,tab]=r.split('/');view=pageBlock(Number(block),tab);crumb='Bloques';}else if(r.startsWith('herramienta/')){const id=r.split('/')[1];view=pageTool(id);crumb='Calculadoras';}else{view=pageHome();}
 root.innerHTML=shell(view,{route:r,title:routeTitle(r),crumb,search:state.search});currentRoute=r;if(r.startsWith('biblioteca'))void mountArchive();
}
function showFormError(message){
 const form=document.getElementById('calculator-form');if(!form)return;
 form.querySelectorAll('.validation-error').forEach(n=>n.remove());
 form.querySelectorAll('[aria-invalid="true"]').forEach(n=>{n.removeAttribute('aria-invalid');n.removeAttribute('aria-describedby');});
 const summary=document.createElement('div');summary.className='callout error validation-error';summary.id='calc-form-error';summary.setAttribute('role','alert');summary.tabIndex=-1;
 summary.textContent='Revisa los datos: '+message;form.prepend(summary);
 const norm=s=>String(s??'').toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 const problemMode=usingProblemMode(route().split('/')[1]);
 const problems=problemMode?refreshProblemValidation(route().split('/')[1]):null;
 const visible=[...form.querySelectorAll(problemMode?'[data-problem-field]':'[data-field]')].filter(el=>el.getClientRects().length&&!el.disabled);
 const messageNorm=norm(message);
 const keyMatch=message.match(/(?:Introduce|introduce) ([A-Za-z][A-Za-z0-9]*)[. :]/);
 const field=(problemMode&&Object.keys(problems??{}).length?visible.find(el=>problems?.[el.dataset.problemField]):null)||visible.find(el=>keyMatch&&(el.dataset.field??el.dataset.problemField??'').toLowerCase()===keyMatch[1].toLowerCase())||(problemMode?null:visible.find(el=>!String(el.value??'').trim()))||visible.find(el=>{
   const name=el.closest('.field')?.querySelector('label')?.textContent||'';
   return name&&messageNorm.includes(norm(name).split(' (')[0]);
 });
 if(field){if(problemMode){field.closest('.problem-variable')?.classList.add('is-invalid');field.closest('.problem-variable')?.classList.remove('is-valid');}const id=field.id||'dato';const target=field.closest('.field')||field.parentElement;const inline=document.createElement('p');inline.className='field-error validation-error';inline.id='error-'+id;inline.textContent=message;target.append(inline);field.setAttribute('aria-invalid','true');field.setAttribute('aria-describedby',inline.id);field.focus({preventScroll:true});field.scrollIntoView({block:'center',behavior:'smooth'});}
 else{summary.focus({preventScroll:true});summary.scrollIntoView({block:'center',behavior:'smooth'});}
}
function refreshProblemValidation(id){
 const form=document.getElementById('calculator-form');if(!form||!supportsProblemMode(id))return;
 const values=state.problemForms[id]??createProblemData(id);
 const issues=getProblemFieldErrors(id,values);
 for(const input of form.querySelectorAll('[data-problem-field]')){
  const key=input.dataset.problemField,group=input.closest('.problem-variable');
  if(!group)continue;
  const invalid=Boolean(issues[key]),valid=!invalid&&checkProblemField(id,values,key);
  group.classList.toggle('is-invalid',invalid);
  group.classList.toggle('is-valid',valid);
  // Aplicar el color directamente, además de las clases, para prevalecer sobre estilos
  // históricos de TECHCALC. Nunca conservar verde si falla una relación entre datos.
  input.style.setProperty('border-color',invalid?'#c33243':valid?'#22834f':'','important');
  input.style.setProperty('background-color',invalid?'#fff0f1':valid?'#e6f7ed':'','important');
  input.style.setProperty('color',invalid?'#9e1d32':valid?'#145732':'','important');
  input.setAttribute('aria-invalid',invalid?'true':'false');
  let detail=group.querySelector('.problem-field-error');
  if(invalid){
   if(!detail){detail=document.createElement('small');detail.className='problem-field-error';detail.setAttribute('role','status');group.append(detail);}
   detail.textContent=issues[key];
  }else detail?.remove();
 }
 if(!Object.keys(issues).length)document.getElementById('calc-form-error')?.remove();
 return issues;
}
function resetResultPanel(){const panel=document.getElementById('result-panel');if(panel)panel.innerHTML='<div class="result-placeholder">Los datos han cambiado. Pulsa «Calcular y explicar» para actualizar el resultado con los nuevos datos.</div>';}
function registerEvents(){
 root.addEventListener('toggle',ev=>{const node=ev.target;if(node.matches?.('.block-accordion')){const id=Number(node.dataset.block);if(node.open)state.openBlocks.add(id);else state.openBlocks.delete(id);}},true);
 root.addEventListener('input',ev=>{const e=ev.target;
   if(e.matches('[data-problem-field]')){const id=route().split('/')[1];if(!supportsProblemMode(id))return;(state.problemForms[id]??=createProblemData(id))[e.dataset.problemField]=e.value;refreshProblemValidation(id);state.results[id]=null;resetResultPanel();}
   if(e.matches('[data-field]')){const id=route().split('/')[1];if(!getTool(id))return;formOf(id)[e.dataset.field]=e.value;state.results[id]=null;resetResultPanel();e.removeAttribute?.('aria-invalid');e.closest?.('.field')?.querySelector?.('.field-error')?.remove?.();document.getElementById('calc-form-error')?.remove?.();}
   if(bankInput(e))return;
   if(e.id==='exercise-answer')state.exerciseAnswer=e.value;
   if(e.matches('[data-exam-answer]')&&state.exam&&!state.exam.submitted){const index=Number(e.dataset.examAnswer);if(Number.isInteger(index)&&index>=0&&index<state.exam.answers.length)state.exam.answers[index]=e.value;}
 });
 root.addEventListener('change',ev=>{const e=ev.target;
   if(e.matches('[data-problem-variant]')){const id=route().split('/')[1];if(!supportsProblemMode(id))return;state.problemForms[id]={...createProblemData(id),__variant:e.value};state.problemRequests[id]=[];state.results[id]=null;render();return;}
   if(e.matches('[data-problem-unit]')){const id=route().split('/')[1];if(!supportsProblemMode(id))return;(state.problemForms[id]??=createProblemData(id))[e.dataset.problemUnit+'Unit']=e.value;refreshProblemValidation(id);state.results[id]=null;resetResultPanel();return;}
   if(e.matches('[data-problem-target]')){const id=route().split('/')[1],key=e.dataset.problemTarget;const set=new Set(state.problemRequests[id]??[]);if(e.checked){set.add(key);(state.problemForms[id]??=createProblemData(id))[key]='';const field=document.querySelector('[data-problem-field="'+key+'"]');if(field)field.value='';field?.closest('.problem-variable')?.classList.remove('is-valid');}else set.delete(key);state.problemRequests[id]=[...set];refreshProblemValidation(id);state.results[id]=null;resetResultPanel();return;}
   if(e.matches('[data-field]')){const id=route().split('/')[1],field=e.dataset.field;if(!getTool(id))return;formOf(id)[field]=e.value;state.results[id]=null;if(field==='mode'&&id==='selectores'&&e.value.endsWith('2')&&Number(formOf(id).selector)>1)formOf(id).selector='0';if(['mode','unknown','n','gate','effUnknown','type','kind','bits','width','variant','model'].includes(field))render();}
   if(bankChange(e,render))return;
   if(e.id==='block-jump'){if(/^([1-9]|1[0-3])$/.test(e.value))go(`bloque/${e.value}/calculadoras`);return;}
   if(e.id==='exercise-collection'){state.exerciseCollection=e.value;if(e.value==='repositorio')state.exerciseSeed=(state.exerciseSeed+3)&~3;state.exerciseResult=null;state.exerciseAnswer='';state.guided=false;state.attempts=0;render();return;}
   if(e.id==='exercise-type'){state.exerciseType=e.value;state.exerciseSeed=e.value.startsWith('libro-')?(state.exerciseSeed+3)&~3:state.exerciseSeed+1;state.exerciseResult=null;state.exerciseAnswer='';state.guided=false;state.attempts=0;const scoped=route().match(/^ejercicios\/(\d+)(?:\/[a-z0-9-]+)?$/);if(scoped){go(`ejercicios/${scoped[1]}/${e.value}`);}else render();}
   if(e.id==='exam-block'){state.examBlock=Number(e.value);return;}
   if(e.id==='exam-source'){state.examSource=e.value;return;}
   if(e.id==='exam-count'){state.examCount=Number(e.value);return;}
   if(e.id==='settings-digits'){if(data.setSettings({digits:Number(e.value)}))notification('Preferencia guardada.');else notification('No se pudo guardar la preferencia.');}
   if(e.id==='import-file'&&e.files?.length){const file=e.files[0];if(file.size>5_000_000){notification('La copia es demasiado grande.');e.value='';return;}file.text().then(text=>{const backup=JSON.parse(text);const preview=data.inspectBackup(backup);if(!window.confirm(`Se restaurarán ${preview.historial} cálculos y ${preview.favoritos} favoritos. La copia sustituirá tus datos actuales. ¿Continuar?`))return;data.import(backup);document.body.dataset.theme=data.theme();notification('Copia de seguridad restaurada.');render();}).catch(err=>notification(`Importación fallida: ${err.message}`)).finally(()=>{e.value='';});}
 });
 root.addEventListener('submit',ev=>{
  if(bankSubmit(ev.target,render)){ev.preventDefault();return;}
  if(['global-search','mobile-search','home-search','search-results'].includes(ev.target.id)){ev.preventDefault();const text=ev.target.elements.q.value.trim();state.search=text;go('buscar');return;}
  if(ev.target.id==='calculator-form'){ev.preventDefault();const id=route().split('/')[1];try{const result=usingProblemMode(id)?solveProblem(id,state.problemForms[id]??createProblemData(id),state.problemRequests[id]??[]):calculate(id,formOf(id),data.settings().digits);state.results[id]=result;render();const pane=document.getElementById('result-panel');pane?.scrollIntoView({behavior:'smooth',block:'start'});pane?.querySelector('[data-action="show-solution"]')?.focus({preventScroll:true});}catch(err){state.results[id]=null;resetResultPanel();const panel=document.getElementById('result-panel');if(panel)panel.innerHTML=`<div class="callout error" role="alert">${esc(err.message)}</div><p class="small subtle">Comprueba los datos, las unidades y las condiciones del modelo.</p>`;showFormError(err.message);}return;}
  if(ev.target.id==='exam-form'){ev.preventDefault();if(state.exam&&!state.exam.submitted){state.exam.submitted=true;render();document.getElementById('exam-summary')?.focus({preventScroll:true});}return;}
  if(ev.target.id==='exercise-form'){ev.preventDefault();const ex=getExercise();const attempt=checkAnswer(ex,state.exerciseAnswer);if(attempt.valid)state.attempts=(state.attempts||0)+1;state.exerciseResult=checkAnswer(ex,state.exerciseAnswer,{reveal:attempt.correct||state.attempts>=2||state.practiceMode==='aprender'});render();document.getElementById('exercise-feedback')?.focus({preventScroll:true});return;}
 });
 root.addEventListener('click',ev=>{
  // El enlace de salto no puede modificar location.hash: la SPA lo interpretaría como ruta.
  const skip=ev.target.closest('a.skip-to-content');
  if(skip){ev.preventDefault();document.getElementById('contenido-principal')?.focus({preventScroll:false});return;}
  const btn=ev.target.closest('[data-action]');if(!btn)return;
  if(bankAction(btn,render,notification,go,(ex)=>{if(!ex)return;state.problemMode[ex.calculator]=true;state.problemForms[ex.calculator]={...createProblemData(ex.calculator),...ex.calculatorValues};state.problemRequests[ex.calculator]=[ex.target];state.results[ex.calculator]=null;},(html)=>{document.getElementById('print-sheet').innerHTML=html;window.print();}))return;
  const action=btn.dataset.action,id=btn.dataset.id;
  if(action==='exam-start'){try{state.exam=createExam({block:state.examBlock,collection:state.examSource,count:state.examCount,seed:20261130+state.examSequence++});render();}catch(err){notification(err.message);}return;}
  if(action==='exam-new'){state.exam=null;render();return;}
  if(action==='exam-print'){if(!state.exam)return;document.getElementById('print-sheet').innerHTML=buildExamPrintSheet(state.exam);window.print();return;}
  if(action==='share'){
    const url='https://jmrb92.github.io/TECHCALC/';
    const details={title:'TECHCALC · Tecnología de Bachillerato',text:'Calculadoras, teoría y ejercicios resueltos de Tecnología.',url};
    const fallback=()=>{
      if(navigator.clipboard&&navigator.clipboard.writeText){
        navigator.clipboard.writeText(url).then(()=>notification('Enlace de TECHCALC copiado.')).catch(()=>window.prompt('Copia el enlace para compartir TECHCALC:',url));
      }else window.prompt('Copia el enlace para compartir TECHCALC:',url);
    };
    if(typeof navigator.share==='function'){
      navigator.share(details).catch(error=>{if(error?.name!=='AbortError')fallback();});
    }else fallback();
    return;
  }
  if(action==='theme'){const newTheme=document.body.dataset.theme==='oscuro'?'claro':'oscuro';document.body.dataset.theme=newTheme;if(data.setTheme(newTheme))render();else notification('No se pudo conservar el tema.');}
  if(action==='favorite'){if(!data.toggleFavorite(id))notification('No se ha podido modificar favoritos: comprueba que los datos locales no estén dañados.');else render();}
  if(action==='clear-search'){state.search='';go('buscar');render();return;}
  if(action==='category'){state.category=btn.dataset.value;render();}
  if(action==='network-example'&&getTool('redes')){
     const name=btn.dataset.example;
     if(!Object.hasOwn(EXAMPLES,name))return;
     state.forms.redes={...formOf('redes'),script:EXAMPLES[name]};
     state.results.redes=null;render();notification('Ejemplo cargado. Pulsa «Calcular y explicar».');return;
  }
  if(action==='network-export-svg'&&state.results.redes){
    try{
      const svg=networkSvg(compileNetwork(formOf('redes').script)).match(/<svg[\s\S]*?<\/svg>/)?.[0];
      if(!svg)throw Error('No se pudo preparar el esquema.');
      downloadFile('TECHCALC_circuito.svg','<?xml version="1.0" encoding="UTF-8"?>\n'+svg,'image/svg+xml');
      notification('Esquema SVG descargado.');
    }catch(error){notification(error.message);}
    return;
  }
  if(action==='network-add'&&getTool('redes')){
     try{
       const model=compileNetwork(formOf('redes').script);
       const used=new Set(model.gates.map(g=>g.id));
       const idx=Array.from({length:12},(_,i)=>i+1).find(i=>!used.has('T'+i));
       if(!idx)throw Error('Has alcanzado el máximo de puertas permitidas.');
       const lines=model.gates.map((g,i)=>`${i===model.gates.length-1?'T'+idx:g.id} = ${g.type}(${g.refs.join(',')})`);
       lines.push(`F = NAND(T${idx},A)`);
       state.forms.redes={...formOf('redes'),script:lines.join('\n')};
       state.results.redes=null;render();notification('Etapa NAND añadida como nueva salida.');return;
     }catch(error){notification(error.message);return;}
  }
  if(action==='load-ttt-reference'){const tool=route().split('/')[1];if(!['ttt6','estancia6'].includes(tool))return;state.forms[tool]={...formOf(tool),table:SOURCE_TTT_TABLE};if(tool==='estancia6'){state.forms[tool].temperature='600';state.forms[tool].time='3';}state.results[tool]=null;render();notification('Tabla original del problema 2 (pp. 172–173) cargada. Pulsa «Calcular y explicar».');return;}
  if(action==='show-solution'){const target=document.getElementById('solution-details');target?.scrollIntoView({behavior:'smooth',block:'start'});target?.focus({preventScroll:true});return;}
  if(action==='toggle-problem'){const tool=route().split('/')[1];const next=btn.dataset.mode==='problem';if(state.problemMode[tool]!==next){state.problemMode[tool]=next;state.results[tool]=null;render();}return;}
  if(action==='load-problem-example'){const tool=route().split('/')[1];const sample=createProblemExample(tool);if(!sample){notification('No hay ejemplo disponible.');return;}state.problemForms[tool]=sample;state.problemRequests[tool]=[];state.results[tool]=null;render();return;}
  if(action==='clear-problem'){const tool=route().split('/')[1];state.problemForms[tool]=createProblemData(tool);state.problemRequests[tool]=[];state.results[tool]=null;render();return;}
  if(action==='reset-tool'){const tool=route().split('/')[1];state.forms[tool]=defaultForm(tool);state.results[tool]=null;render();}
  if(action==='save-result'){saveResult(route().split('/')[1]);}
  if(action==='print-result'){const key=route().split('/')[1],t=getTool(key);if(state.results[key]&&t)try{showPrint(t,formOf(key),state.results[key]);}catch(err){notification(err.message);}}
  if(action==='copy-result'){const key=route().split('/')[1],r=state.results[key],t=getTool(key);if(!r||!t)return;const copy=`TECHCALC — ${t.name}\n${r.formula}\n${r.steps.map((s,i)=>`${i+1}. ${s}`).join('\n')}\nResultado: ${r.value} ${r.unit}`;if(!navigator.clipboard?.writeText)notification('La copia al portapapeles necesita HTTPS o permisos del navegador.');else navigator.clipboard.writeText(copy).then(()=>notification('Procedimiento copiado.')).catch(()=>notification('No se pudo copiar: comprueba los permisos.'));}
  if(action==='load-history'){const entry=data.history()[Number(btn.dataset.index)];if(!entry||!getTool(entry.tool))return;if(entry.form.problemMode&&supportsProblemMode(entry.tool)){state.problemMode[entry.tool]=true;state.problemForms[entry.tool]={...createProblemData(entry.tool),...entry.form};delete state.problemForms[entry.tool].problemMode;state.problemRequests[entry.tool]=String(entry.form.requestedVariables??'').split(',').filter(Boolean);delete state.problemForms[entry.tool].requestedVariables;try{state.results[entry.tool]=solveProblem(entry.tool,state.problemForms[entry.tool],state.problemRequests[entry.tool]);}catch{state.results[entry.tool]=null;}}else{state.problemMode[entry.tool]=false;state.forms[entry.tool]={...defaultForm(entry.tool),...entry.form};try{state.results[entry.tool]=calculate(entry.tool,state.forms[entry.tool],data.settings().digits);}catch{state.results[entry.tool]=null;}}go(`herramienta/${entry.tool}`);}
  if(action==='clear-history'){if(!data.historyStatus().ok){notification('No se puede vaciar un historial dañado. Conserva los datos actuales o restaura una copia válida.');return;}if(window.confirm('¿Eliminar todos los cálculos guardados en este navegador?')){if(data.clearHistory())render();else notification('No se pudo vaciar el historial: pudo cambiar en otra pestaña o contiene registros dañados.');}}
  if(action==='backup'){try{downloadFile('TECHCALC_copia_local.json',JSON.stringify(data.export(),null,2));notification('Copia de seguridad descargada.');}catch(error){notification(error.message||'No se pudo preparar una copia de seguridad completa.');}}
  if(action==='import-prompt'){document.getElementById('import-file')?.click();}
  if(action==='practice-mode'){state.practiceMode=btn.dataset.mode==='aprender'?'aprender':'practicar';state.guided=false;render();return;}
  if(action==='print-exercise'){try{const ex=getExercise();const reveal=Boolean(state.guided||state.practiceMode==='aprender'||state.exerciseResult?.correct||state.attempts>=2);document.getElementById('print-sheet').innerHTML=buildExercisePrintSheet(ex,{reveal});window.print();}catch(err){notification(err.message);}return;}
  if(action==='new-exercise'){state.exerciseSeed=(state.exerciseSeed+1)>>>0;state.exerciseResult=null;state.exerciseAnswer='';state.guided=false;state.attempts=0;render();}
  if(action==='guide'){state.guided=!state.guided;render();if(state.guided){const target=document.querySelector('.practice-pedagogy');target?.scrollIntoView({behavior:'smooth',block:'start'});target?.setAttribute('tabindex','-1');target?.focus({preventScroll:true});}return;}
 });
}
function start(){enableArchiveEvents();document.body.dataset.theme=data.theme()==='oscuro'?'oscuro':'claro';registerEvents();
 window.addEventListener('storage',ev=>{if(ev.key!==null&&!ev.key.startsWith('techcalc.v101.'))return;document.body.dataset.theme=data.theme()==='oscuro'?'oscuro':'claro';if(['inicio','favoritos','guardados','historial','ajustes'].includes(route())&&!document.activeElement?.matches?.('input,textarea,select'))render();});if(!location.hash)location.hash='#inicio';render();const r=route();if(r.startsWith('herramienta/'))markRecent(r.split('/')[1]);
 window.addEventListener('hashchange',()=>{const r=route();if(r==='contenido-principal'){document.getElementById('contenido-principal')?.focus({preventScroll:true});return;}const currentExerciseNavigation=currentRoute.startsWith('ejercicios/')&&r.startsWith('ejercicios/');if(r.startsWith('herramienta/')&&getTool(r.split('/')[1]))markRecent(r.split('/')[1]);render();if(r==='buscar'&&state.search)document.getElementById('results-q')?.focus?.({preventScroll:true});
 else if(r.startsWith('ejercicios/')&&currentExerciseNavigation)document.getElementById('exercise-type')?.focus?.({preventScroll:true});
 else document.getElementById('contenido-principal')?.focus?.({preventScroll:true});
 window.scrollTo({top:0,behavior:'instant'});});
 if('serviceWorker' in navigator&&location.protocol!=='file:'){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>notification('No se pudo activar el modo sin conexión. Puedes seguir utilizando TECHCALC con Internet.')));}
}
start();
