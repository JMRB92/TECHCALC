import {BLOCKS,TOOLS,SECTIONS,BLOCK_GROUPS,getTool,getBlock} from './catalog.js';
import {data,downloadFile} from './storage.js';
import {esc,icon,shell,pageHeader,blockCard,toolCard,theoryView,formulaView} from './view.js';
import {DEFAULTS,renderCalculatorForm,calculate,renderResult} from './calculators.js';
import {TYPES,newExercise,checkAnswer} from './exercises.js';
import {EXAMPLES,compileNetwork,networkSvg} from './network.js';
import {DIGITAL_DEFAULTS} from './digital2-ui.js';

const root=document.getElementById('app');
const orderedBlocks=()=>[...BLOCKS].sort((a,b)=>a.id-b.id);
const orderedTools=tools=>[...tools].sort((a,b)=>a.block-b.block||a.name.localeCompare(b.name,'es'));
const accordion=(b,body,open=false)=>`<details class="block-accordion" data-block="${b.id}" ${open?'open':''}><summary><span class="block-number">BLOQUE ${String(b.id).padStart(2,'0')}</span><strong>${esc(b.title)}</strong><span class="tag ${b.ready?'ready':''}">${b.ready?'Disponible':'En preparación'}</span></summary><div class="accordion-body"><p class="small subtle">${esc(b.description)}</p><div class="accordion-actions"><a class="btn btn-outline small" href="#bloque/${b.id}/teoria">Teoría</a><a class="btn btn-outline small" href="#bloque/${b.id}/formulario">Fórmulas</a><a class="btn btn-outline small" href="#bloque/${b.id}/calculadoras">Ver bloque</a></div>${body}</div></details>`;
const allAccordionBlocks=(includeTools=false)=>orderedBlocks().map(b=>accordion(b,includeTools?(TOOLS.some(t=>t.block===b.id)?`<div class="tool-grid">${orderedTools(TOOLS.filter(t=>t.block===b.id)).map(t=>toolCard(t,data.favorites().includes(t.id))).join('')}</div>`:'<p class="small subtle">Herramientas todavía en preparación.</p>'):'')).join('');
let currentRoute='';let toastTimer;
const state={category:'Todas',search:'',forms:{},results:{},exerciseType:'bases',exerciseSeed:20261122,exerciseResult:null,exerciseAnswer:'',guided:false,archiveMode:'',settingsDirty:false};
const copyForm=obj=>structuredClone(obj);
const defaultForm=id=>copyForm(DEFAULTS[id]||DIGITAL_DEFAULTS[id]);
function formOf(id){if(!state.forms[id])state.forms[id]=defaultForm(id);return state.forms[id];}
function route(){return decodeURIComponent((location.hash||'#inicio').slice(1));}
function routeTitle(r){if(r.startsWith('bloque/'))return getBlock(r.split('/')[1])?.title||'Bloques';if(r.startsWith('herramienta/'))return getTool(r.split('/')[1])?.name||'Calculadora';if(r==='buscar')return 'Resultados de búsqueda';return ({inicio:'Inicio',bloques:'Bloques de contenido',calculadoras:'Calculadoras',ejercicios:'Práctica de ejercicios',favoritos:'Favoritos',historial:'Historial local',ajustes:'Ajustes'})[r]||'Inicio';}
function go(h){location.hash='#'+h;if(route()===h)render();}
function notification(message){const existing=document.querySelector('.toast');existing?.remove();const box=document.createElement('div');box.className='toast';box.setAttribute('role','status');box.textContent=message;document.body.appendChild(box);clearTimeout(toastTimer);toastTimer=setTimeout(()=>box.remove(),3500);}
function titleBlock(id){const b=getBlock(id);return pageHeader(`Bloque ${String(id).padStart(2,'0')} · ${b.group}`,b.title,b.description);}
function blockTools(id){const tools=orderedTools(TOOLS.filter(t=>t.block===Number(id)));if(!tools.length)return `<div class="empty"><h3>Herramientas en desarrollo</h3><p>El bloque está incluido en el plan y su teoría de referencia está identificada, pero sus calculadoras aún no se han implementado ni validado.</p><p class="small">${esc(getBlock(id).source)}</p></div>`;return `<div class="tool-grid">${tools.map(t=>toolCard(t,data.favorites().includes(t.id))).join('')}</div>`;}
function pageBlock(id,tab='calculadoras'){
 const b=getBlock(id);if(!b)return pageBlocks();
 const tabs=[['teoria','Teoría'],['formulario','Formulario'],['calculadoras','Calculadoras'],['ejercicios','Ejercicios']];
 const normalized=tabs.some(x=>x[0]===tab)?tab:'calculadoras';
 let inner='';if(normalized==='teoria')inner=theoryView(id);else if(normalized==='formulario')inner=formulaView(id);else if(normalized==='calculadoras')inner=blockTools(id);else inner=TOOLS.some(t=>t.block===id)?`<div class="panel"><h2>Practica con ejercicios variables</h2><p>Resuelve problemas originales generados con modelos comprobables. Selecciona uno de los tipos correspondientes al bloque.</p><a class="btn btn-primary" href="#ejercicios">${icon('graduation',16)} Ir a ejercicios</a></div>`:`<div class="empty">El banco de problemas interactivos de este bloque todavía no está implementado.</div>`;
 return `${titleBlock(id)}<a class="btn btn-outline small" href="#bloques">${icon('back',15)} Volver a los bloques</a><div role="tablist" class="tabbar" aria-label="Contenido del bloque">${tabs.map(([k,label])=>`<a role="tab" aria-selected="${normalized===k}" href="#bloque/${id}/${k}" class="tab">${label}</a>`).join('')}</div>${inner}<p class="source">Fuente de referencia: ${esc(b.source)}. Desarrollo didáctico propio; las herramientas en preparación no se presentan como funcionales.</p>`;
}
function pageHome(){
 const fav=data.favorites(),recent=orderedTools(data.recent().map(getTool).filter(Boolean));
 return `<section class="hero"><div><div class="eyebrow">APRENDE · CALCULA · COMPRUEBA</div><h1>La tecnología se comprende resolviendo.</h1><p>Teoría clara, fórmulas explicadas y calculadoras paso a paso. Todo en castellano y preparado para Bachillerato.</p><a class="btn btn-primary" href="#bloques">Explorar los 13 bloques ${icon('arrow',16)}</a></div><div class="hero-art" aria-hidden="true">∑↗</div></section><div class="stat-row"><div class="stat-card"><div class="stat-num">13</div><div class="stat-label">Bloques temáticos</div></div><div class="stat-card"><div class="stat-num">${TOOLS.length}</div><div class="stat-label">Herramientas activas</div></div><div class="stat-card"><div class="stat-num">${data.history().length}</div><div class="stat-label">Cálculos guardados</div></div></div><div class="section-head"><h2>Bloques en orden numérico</h2><a class="btn btn-outline small" href="#bloques">Ver todos ${icon('arrow',14)}</a></div><div class="accordion-list">${allAccordionBlocks()}</div><div class="section-head"><h2>${recent.length?'Calculadoras utilizadas':'Herramientas destacadas'}</h2><a href="#calculadoras" class="btn btn-outline small">Todas ${icon('arrow',14)}</a></div><div class="tool-grid">${(recent.length?recent.slice(0,4):orderedTools(TOOLS).slice(0,4)).map(t=>toolCard(t,fav.includes(t.id))).join('')}</div><div class="info" style="margin-top:25px">Los 13 bloques están disponibles. Los modelos avanzados son didácticos y explican sus límites. Algunas herramientas son modelos didácticos deliberadamente limitados.</div>`;
}
function pageBlocks(){
 const available=orderedBlocks().filter(b=>state.category==='Todas'||b.group===state.category);
 return `${pageHeader('ÍNDICE TEMÁTICO','13 bloques de Tecnología','Siempre ordenados de 1 a 13. Abre cada desplegable para acceder a teoría, fórmulas y calculadoras.')}
 <div class="filterbar">${['Todas',...BLOCK_GROUPS].map(g=>`<button class="chip ${state.category===g?'selected':''}" data-action="category" data-value="${esc(g)}">${esc(g)}</button>`).join('')}</div><div class="accordion-list">${available.map(b=>accordion(b,TOOLS.some(t=>t.block===b.id)?`<div class="tool-grid">${orderedTools(TOOLS.filter(t=>t.block===b.id)).map(t=>toolCard(t,data.favorites().includes(t.id))).join('')}</div>`:'<p class="small subtle">Este bloque todavía no tiene calculadoras publicadas.</p>')).join('')}</div>`;
}
function pageCalculators(){return `${pageHeader('HERRAMIENTAS','Calculadoras disponibles','Organizadas por bloque en orden ascendente; despliega cada bloque para encontrar sus herramientas.')}
<div class="accordion-list">${orderedBlocks().map(b=>accordion(b,TOOLS.some(t=>t.block===b.id)?`<div class="tool-grid">${orderedTools(TOOLS.filter(t=>t.block===b.id)).map(t=>toolCard(t,data.favorites().includes(t.id))).join('')}</div>`:'<p class="small subtle">Sin herramientas publicadas todavía.</p>')).join('')}</div>`;}
function pageSearch(){
 const search=state.search.trim().toLocaleLowerCase('es');const words=search.split(/\s+/).filter(Boolean);
 const matches=text=>words.every(w=>text.toLocaleLowerCase('es').includes(w));
 const b=orderedBlocks().filter(x=>matches(`${x.title} ${x.group} ${x.description} ${x.source}`));
 const tools=orderedTools(TOOLS.filter(x=>matches(`${x.name} ${x.subtitle} ${x.area} ${x.tags}`)));
 return `${pageHeader('BÚSQUEDA',`Resultados de «${state.search||'…'}»`,'Busca conceptos, nombres de bloques y herramientas operativas.')}${!search?'<div class="empty">Introduce una palabra en el buscador superior.</div>':`${b.length?`<div class="section-head"><h2>Bloques (${b.length})</h2></div><div class="blocks-grid">${b.map(blockCard).join('')}</div>`:''}${tools.length?`<div class="section-head"><h2>Herramientas (${tools.length})</h2></div><div class="tool-grid">${tools.map(t=>toolCard(t,data.favorites().includes(t.id))).join('')}</div>`:''}${!tools.length&&!b.length?'<div class="empty">No hay resultados. Prueba con «Karnaugh», «poleas», «potencia» o «electricidad».</div>':''}`}`;
}
function pageTool(id){
 const t=getTool(id);if(!t)return pageCalculators();const b=getBlock(t.block),f=formOf(id),result=state.results[id],favs=data.favorites();
 const source=esc(b.source);
 return `${pageHeader(`BLOQUE ${String(t.block).padStart(2,'0')} · ${t.area}`,t.name,t.subtitle)}<div class="form-actions" style="margin:-10px 0 23px"><a class="btn btn-outline small" href="#bloque/${t.block}/calculadoras">${icon('back',15)} Volver al bloque</a><a class="btn btn-outline small" href="#bloque/${t.block}/teoria">${icon('book',15)} Consultar teoría</a><button data-action="favorite" data-id="${t.id}" class="btn btn-outline small">${icon('star',15)} ${favs.includes(t.id)?'Quitar favorito':'Guardar favorito'}</button></div><div class="calc-grid"><section class="panel"><h2>Datos del problema</h2>${renderCalculatorForm(id,f)}</section><section class="panel" aria-live="polite" id="result-panel">${result?renderResult(result):`<div class="result-placeholder">${icon('calculator',37)}<h3>Tu resolución aparecerá aquí</h3><p>Introduce los valores y pulsa <strong>Calcular y explicar</strong>.<br/>Verás la fórmula, el procedimiento y el resultado.</p></div>`}</section></div><p class="source">Referencia educativa: ${source}. Las fórmulas y los diagramas son explicaciones originales de TECHCALC. No sustituye un análisis técnico profesional.</p>`;
}
function pageFavorites(){const favorites=orderedTools(data.favorites().map(getTool).filter(Boolean));return `${pageHeader('ACCESOS GUARDADOS','Mis favoritos','Se conservan solo en este navegador. Puedes quitar o añadir cualquiera de las herramientas activas.')}${favorites.length?`<div class="tool-grid">${favorites.map(t=>toolCard(t,true)).join('')}</div>`:'<div class="empty">Todavía no tienes calculadoras favoritas. Abre una calculadora y pulsa su estrella para guardarla.</div>'}`;}
function safeDate(iso){const d=new Date(iso);return Number.isNaN(d.getTime())?'Fecha no disponible':d.toLocaleString('es-ES',{dateStyle:'short',timeStyle:'short'});}
function pageHistory(){const history=data.history().map((entry,originalIndex)=>({...entry,originalIndex})).sort((a,b)=>(getTool(a.tool)?.block||99)-(getTool(b.tool)?.block||99)||new Date(b.time)-new Date(a.time));return `${pageHeader('ALMACENAMIENTO LOCAL','Historial de operaciones','Puedes recuperar los datos de una operación anterior o eliminar el historial. No se envía información a servidores.')}<div class="form-actions" style="margin-bottom:18px"><button class="btn btn-outline small" data-action="backup">${icon('download',15)} Exportar copia JSON</button>${history.length?`<button class="btn btn-danger small" data-action="clear-history">${icon('trash',15)} Vaciar historial</button>`:''}</div>${history.length?`<div class="panel">${history.map((h,i)=>`<div class="settings-row"><div><strong>${esc(getTool(h.tool)?.name||h.tool)}</strong><div class="small subtle">${safeDate(h.time)} · ${esc(h.value)} ${esc(h.unit)}</div></div><button class="btn btn-outline small" data-action="load-history" data-index="${h.originalIndex}">Recuperar ${icon('arrow',14)}</button></div>`).join('')}</div>`:'<div class="empty">No hay cálculos guardados. Guarda un resultado desde la calculadora para consultarlo aquí.</div>'}`;}
function pageSettings(){const s=data.settings();return `${pageHeader('PREFERENCIAS','Ajustes de TECHCALC','Configura cómo se muestran los resultados y administra tus datos locales.')}<div class="panel faq"><div class="settings-row"><div><strong>Aspecto</strong><p class="small subtle">Tema claro u oscuro.</p></div><button class="btn btn-outline" data-action="theme">${icon('moon',17)} Cambiar tema</button></div><div class="settings-row"><div><strong>Decimales en los resultados</strong><p class="small subtle">Los cálculos internos no se redondean.</p></div><select id="settings-digits" aria-label="Número de decimales" style="border:1px solid var(--line);padding:10px;border-radius:9px;background:var(--surface);color:var(--ink)">${[0,1,2,3,4,5,6,7,8].map(i=>`<option value="${i}" ${s.digits===i?'selected':''}>${i} dec.</option>`).join('')}</select></div><div class="settings-row"><div><strong>Copia de seguridad local</strong><p class="small subtle">Exporta o restaura tus favoritos, historial y ajustes. No se guardan datos de estudiantes.</p></div><div class="form-actions"><button class="btn btn-outline small" data-action="backup">Exportar JSON</button><button class="btn btn-outline small" data-action="import-prompt">Importar JSON</button><input id="import-file" type="file" accept=".json,application/json" style="display:none" aria-label="Seleccionar copia de seguridad"/></div></div><div class="settings-row"><div><strong>Instalación y uso sin conexión</strong><p class="small subtle">Una vez cargada mediante HTTPS, TECHCALC puede instalarse desde el navegador. La caché permite utilizar los recursos descargados sin conexión.</p></div></div><div class="settings-row"><div><strong>Exportar un procedimiento a PDF</strong><p class="small subtle">La calculadora abre el diálogo de impresión. Selecciona «Guardar como PDF» como destino. Las páginas tienen estilo A4.</p></div></div><div class="settings-row"><div><strong>Privacidad</strong><p class="small subtle">El progreso y los favoritos se conservan exclusivamente en este navegador. Si borras los datos del sitio, desaparecerán. No hay cuentas ni estadísticas de aprendizaje.</p></div></div></div>`;}
function getExercise(){return newExercise(state.exerciseType,state.exerciseSeed);}
function pageExercises(){const ex=getExercise();const current=TYPES.find(t=>t.id===state.exerciseType);
 return `${pageHeader('PRÁCTICA ACTIVA','Ejercicios autocorregibles','Ejercicios propios con datos variables y soluciones deterministas. Elige un tipo, responde y comprueba el procedimiento.')}
 <section class="exercise-card"><div class="field"><label for="exercise-type">Tipo de ejercicio</label><select id="exercise-type">${orderedBlocks().filter(b=>TYPES.some(t=>t.block===b.id)).map(b=>`<optgroup label="Bloque ${b.id} · ${esc(b.title)}">${TYPES.filter(t=>t.block===b.id).map(t=>`<option value="${t.id}" ${t.id===state.exerciseType?'selected':''}>${esc(t.title)}</option>`).join('')}</optgroup>`).join('')}</select></div><div class="exercise-meta"><span class="tag ready">Generación con datos variables</span><span class="tag">Bloque ${current.block}</span><span class="tag">Ejercicio ${esc(ex.id)}</span></div><div class="exercise-prompt">${esc(ex.prompt)}</div><form id="exercise-form"><div class="field"><label for="exercise-answer">Tu respuesta ${ex.unit?`(${esc(ex.unit)})`:''}</label><input id="exercise-answer" autocomplete="off" placeholder="Escribe aquí tu respuesta" value="${esc(state.exerciseAnswer)}" required/></div><div class="form-actions"><button type="submit" class="btn btn-primary">${icon('check',16)} Comprobar respuesta</button><button type="button" data-action="new-exercise" class="btn btn-outline">${icon('refresh',16)} Otro ejercicio</button><button type="button" data-action="guide" class="btn btn-outline">${state.guided?'Ocultar pasos':'Ver procedimiento'}</button></div></form>${state.exerciseResult?`<div class="callout ${state.exerciseResult.valid?(state.exerciseResult.correct?'success':'error'):'error'}" role="status">${esc(state.exerciseResult.valid?(state.exerciseResult.correct?'Respuesta correcta. ':'Respuesta incorrecta. ')+state.exerciseResult.reason:state.exerciseResult.reason)}</div>`:''}${state.guided||state.exerciseResult?.valid?`<h3>Solución paso a paso</h3><div class="steps">${ex.steps.map(s=>`<div class="step">${esc(s)}</div>`).join('')}</div>`:''}<div class="source">Estos enunciados son nuevos y sus respuestas se calculan con modelos independientes. No son transcripciones de los libros.</div></section>`;
}
function showPrint(t,f,r){const block=getBlock(t.block),sheet=document.getElementById('print-sheet');sheet.innerHTML=`<h1>TECHCALC · Resolución de un problema</h1><p class="print-muted">Versión v1.13 · ${safeDate(new Date().toISOString())} · ${esc(block.title)}</p><section><h2>${esc(t.name)}</h2><p>${esc(t.subtitle)}</p><h2>Datos introducidos</h2><table><tbody>${Object.entries(f).filter(([k])=>!k.endsWith('Unit')).map(([k,v])=>`<tr><th>${esc(k)}</th><td>${esc(v)} ${esc(f[k+'Unit']||'')}</td></tr>`).join('')}</tbody></table></section><section><h2>Fórmula</h2><p>${esc(r.formula)}</p><h2>Resultado</h2><div class="print-value">${esc(r.value)} ${esc(r.unit)}</div>${r.warning?`<p>${esc(r.warning)}</p>`:''}</section><section><h2>Procedimiento explicado</h2><ol>${r.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>${r.extra?`<div><h2>Esquema, tabla de verdad y desarrollo</h2>${r.extra}</div>`:''}</section><p class="print-muted">Referencia: ${esc(block.source)}. TECHCALC es una herramienta educativa, no un certificado técnico.</p>`;
 window.print();
}
function saveResult(id){const r=state.results[id],t=getTool(id);if(!r||!t)return;const now=new Date().toISOString();const h={tool:id,form:copyForm(formOf(id)),value:r.value,unit:r.unit,time:now};data.setHistory([h,...data.history()]);notification('Cálculo guardado en el historial local.');}
function markRecent(id){data.setRecent([id,...data.recent().filter(x=>x!==id)]);}
function render(){
 const r=route();let view;let crumb='';if(r==='inicio')view=pageHome();else if(r==='bloques')view=pageBlocks();else if(r==='calculadoras')view=pageCalculators();else if(r==='ejercicios')view=pageExercises();else if(r==='favoritos')view=pageFavorites();else if(r==='historial')view=pageHistory();else if(r==='ajustes')view=pageSettings();else if(r==='buscar')view=pageSearch();else if(r.startsWith('bloque/')){const [_,block,tab]=r.split('/');view=pageBlock(Number(block),tab);crumb='Bloques';}else if(r.startsWith('herramienta/')){const id=r.split('/')[1];view=pageTool(id);crumb='Calculadoras';}else{view=pageHome();}
 root.innerHTML=shell(view,{route:r,title:routeTitle(r),crumb});currentRoute=r;
}
function resetResultPanel(){const panel=document.getElementById('result-panel');if(panel)panel.innerHTML='<div class="result-placeholder">Los datos han cambiado. Pulsa «Calcular y explicar» para actualizar el resultado.</div>';}
function registerEvents(){
 root.addEventListener('input',ev=>{const e=ev.target;
   if(e.matches('[data-field]')){const id=route().split('/')[1];if(!getTool(id))return;formOf(id)[e.dataset.field]=e.value;state.results[id]=null;resetResultPanel();}
   if(e.id==='exercise-answer')state.exerciseAnswer=e.value;
 });
 root.addEventListener('change',ev=>{const e=ev.target;
   if(e.matches('[data-field]')){const id=route().split('/')[1],field=e.dataset.field;if(!getTool(id))return;formOf(id)[field]=e.value;state.results[id]=null;if(field==='mode'&&id==='selectores'&&e.value.endsWith('2')&&Number(formOf(id).selector)>1)formOf(id).selector='0';if(['mode','unknown','n','gate','effUnknown','type','kind','bits','width','variant'].includes(field))render();}
   if(e.id==='block-jump'){if(/^([1-9]|1[0-3])$/.test(e.value))go(`bloque/${e.value}/calculadoras`);return;}
   if(e.id==='exercise-type'){state.exerciseType=e.value;state.exerciseSeed++;state.exerciseResult=null;state.exerciseAnswer='';state.guided=false;render();}
   if(e.id==='settings-digits'){data.setSettings({digits:Number(e.value)});notification('Preferencia guardada.');}
   if(e.id==='import-file'&&e.files?.length){const file=e.files[0];if(file.size>5_000_000){notification('La copia es demasiado grande.');return;}file.text().then(text=>{if(!window.confirm('La importación sustituirá favoritos e historial locales. ¿Continuar?'))return;data.import(JSON.parse(text));notification('Copia de seguridad restaurada.');render();}).catch(err=>notification(`Importación fallida: ${err.message}`));}
 });
 root.addEventListener('submit',ev=>{
  if(['global-search','mobile-search'].includes(ev.target.id)){ev.preventDefault();const text=ev.target.elements.q.value.trim();state.search=text;go('buscar');return;}
  if(ev.target.id==='calculator-form'){ev.preventDefault();const id=route().split('/')[1];try{const result=calculate(id,formOf(id),data.settings().digits);state.results[id]=result;render();document.getElementById('result-panel')?.scrollIntoView({behavior:'smooth',block:'nearest'});}catch(err){state.results[id]=null;resetResultPanel();const panel=document.getElementById('result-panel');if(panel)panel.innerHTML=`<div class="callout error" role="alert">${esc(err.message)}</div><p class="small subtle">Comprueba los datos, las unidades y las condiciones del modelo.</p>`;}return;}
  if(ev.target.id==='exercise-form'){ev.preventDefault();const ex=getExercise();state.exerciseResult=checkAnswer(ex,state.exerciseAnswer);render();return;}
 });
 root.addEventListener('click',ev=>{
  const btn=ev.target.closest('[data-action]');if(!btn)return;const action=btn.dataset.action,id=btn.dataset.id;
  if(action==='theme'){const newTheme=document.body.dataset.theme==='oscuro'?'claro':'oscuro';document.body.dataset.theme=newTheme;data.setTheme(newTheme);render();}
  if(action==='favorite'){const favs=data.favorites();data.setFavorites(favs.includes(id)?favs.filter(x=>x!==id):[id,...favs]);render();}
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
  if(action==='reset-tool'){const tool=route().split('/')[1];state.forms[tool]=defaultForm(tool);state.results[tool]=null;render();}
  if(action==='save-result'){saveResult(route().split('/')[1]);}
  if(action==='print-result'){const key=route().split('/')[1],t=getTool(key);if(state.results[key]&&t)showPrint(t,formOf(key),state.results[key]);}
  if(action==='copy-result'){const key=route().split('/')[1],r=state.results[key],t=getTool(key);if(!r||!t)return;const copy=`TECHCALC — ${t.name}\n${r.formula}\n${r.steps.map((s,i)=>`${i+1}. ${s}`).join('\n')}\nResultado: ${r.value} ${r.unit}`;if(!navigator.clipboard?.writeText)notification('La copia al portapapeles necesita HTTPS o permisos del navegador.');else navigator.clipboard.writeText(copy).then(()=>notification('Procedimiento copiado.')).catch(()=>notification('No se pudo copiar: comprueba los permisos.'));}
  if(action==='load-history'){const entry=data.history()[Number(btn.dataset.index)];if(!entry||!getTool(entry.tool))return;state.forms[entry.tool]={...defaultForm(entry.tool),...entry.form};try{state.results[entry.tool]=calculate(entry.tool,state.forms[entry.tool],data.settings().digits);}catch{state.results[entry.tool]=null;}go(`herramienta/${entry.tool}`);}
  if(action==='clear-history'){if(window.confirm('¿Eliminar todos los cálculos guardados en este navegador?')){data.setHistory([]);render();}}
  if(action==='backup'){downloadFile('TECHCALC_copia_local.json',JSON.stringify(data.export(),null,2));notification('Copia de seguridad descargada.');}
  if(action==='import-prompt'){document.getElementById('import-file')?.click();}
  if(action==='new-exercise'){state.exerciseSeed=(state.exerciseSeed+1)>>>0;state.exerciseResult=null;state.exerciseAnswer='';state.guided=false;render();}
  if(action==='guide'){state.guided=!state.guided;render();}
 });
}
function start(){document.body.dataset.theme=data.theme()==='oscuro'?'oscuro':'claro';registerEvents();if(!location.hash)location.hash='#inicio';render();const r=route();if(r.startsWith('herramienta/'))markRecent(r.split('/')[1]);
 window.addEventListener('hashchange',()=>{const r=route();if(r.startsWith('herramienta/')&&getTool(r.split('/')[1]))markRecent(r.split('/')[1]);render();window.scrollTo({top:0,behavior:'instant'});});
 if('serviceWorker' in navigator&&location.protocol!=='file:'){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));}
}
start();
