import {printDigitalCotejo} from './cotejo-logica-digital.js';
import {printSourceComparisonAC} from './contraste-ac.js';
import {printSourceComparisonAD} from './cotejo-ad.js';
import {printCotejoCC} from './cotejo-cc-consolidado.js';
import {printCotejoMecanica} from './cotejo-mecanica-neumatica.js';
import {esc} from './view.js';
import {renderExerciseVisual} from './exercise-visuals.js';
import {renderExerciseLearning} from './practice-pedagogy.js';
const LABELS={unknown:'Incógnita',effUnknown:'Incógnita de rendimiento',mode:'Tipo de cálculo',U:'Tensión',I:'Intensidad',R:'Resistencia',P:'Potencia',E:'Energía',time:'Tiempo',n1:'Velocidad motriz',n2:'Velocidad conducida',D1:'Diámetro o dientes motrices',D2:'Diámetro o dientes conducidos',F:'Fuerza',L:'Longitud',d:'Diámetro',D:'Diámetro mayor',eta:'Rendimiento',limit:'Límite admisible',fp:'Factor de potencia',f:'Frecuencia',rpm:'Velocidad de giro',Th:'Temperatura del foco caliente',Tc:'Temperatura del foco frío',Q:'Calor',W:'Trabajo',phase:'Fase inicial',pm:'Presión media',T1:'Temperatura inicial',T2:'Temperatura final',V1:'Volumen inicial',V2:'Volumen final'};
const tidy=key=>LABELS[key]||key.replace(/([a-z])([A-Z])/g,'$1 $2').replace(/^./,c=>c.toUpperCase());
export function buildPrintSheet(tool,form,result,block,fields=[],date=new Date()){
  if(result.validity==='invalid')throw Error('Un resultado fuera del dominio físico no puede exportarse como solución válida.');
  const meta=fields.length?fields:Object.entries(form).filter(([k])=>!k.endsWith('Unit')).map(([key])=>({key,label:tidy(key)}));
  const rows=meta.filter(({key})=>Object.hasOwn(form,key)).map(({key,label})=>{
    const value=form[key],unit=form[key+'Unit']||'';
    return `<tr><th scope="row">${esc(label||tidy(key))}</th><td>${esc(value)}${unit?' '+esc(unit):''}</td></tr>`;
  }).join('');
  const dateText=date.toLocaleString('es-ES',{dateStyle:'long',timeStyle:'short'});
  return `<div class="print-head"><h1>TECHCALC · Resolución explicada</h1><p class="print-muted">Versión 1.15 · ${esc(dateText)}</p></div>
  <section><p class="print-muted">Bloque ${esc(block.id)} · ${esc(block.title)}</p><h2>${esc(tool.name)}</h2><p>${esc(tool.subtitle)}</p>
  <h2>1. Datos conocidos</h2><table><tbody>${rows}</tbody></table></section>
  <section><h2>2. Ley o relación utilizada</h2><div class="formula">${esc(result.formula)}</div>
  <h2>3. Resultado obtenido</h2><div class="print-value">${esc(result.value)} ${esc(result.unit)}</div>
  ${result.warning?`<p class="print-warning"><strong>Condiciones y limitaciones:</strong> ${esc(result.warning)}</p>`:''}</section>
  ${result.teachingHtml?`<section><h2>4. Desarrollo matemático: fórmula, despeje y sustitución</h2>${result.teachingHtml}</section>`:''}
  <section><h2>${result.teachingHtml?'5. Resumen':'4. Resolución paso a paso'}</h2><ol>${(result.steps||[]).map(step=>`<li>${esc(step)}</li>`).join('')}</ol></section>
  ${result.extra?`<section><h2>5. Desarrollo complementario</h2>${result.extra}</section>`:''}
  <p class="print-muted">Fuente conceptual: ${esc(block.source)}. Modelo educativo sujeto a sus hipótesis; no sustituye una verificación profesional.</p>`;
}

/** Reutiliza el MISMO esquema que en pantalla. Nunca reconstruir una figura
 * diferente para impresión ni incorporar capturas de libros sin permiso. */
function printExerciseDiagram(ex){
 if(!ex||(typeof ex.kind!=='string'&&typeof ex.diagram?.kind!=='string'))return '';
 const html=renderExerciseVisual(ex);
 return html?`<div class="print-exercise-diagram" aria-label="Esquema del ejercicio">${html}</div>`:'';
}

/** Ficha de práctica imprimible. La respuesta nunca aparece antes de que el
 * usuario revele la explicación, acierte o agote dos intentos. */
export function buildExercisePrintSheet(ex,{reveal=false,block=null,date=new Date()}={}){
 if(!ex||typeof ex.prompt!=='string'||!Array.isArray(ex.steps))throw Error('Ejercicio no válido para imprimir.');
 const time=date.toLocaleString('es-ES',{dateStyle:'long',timeStyle:'short'});
 const source=ex.collection==='repositorio'?`Referencia bibliográfica: ${esc(ex.sourcePage||'no acreditada')}. Enunciado redactado por TECHCALC; puede incluir valores adaptados.`:'Enunciado original generado por TECHCALC.';
 const diagram=printExerciseDiagram(ex);
 const steps=reveal?`<section class="exercise-print-solution"><h2>Resolución guiada</h2>${renderExerciseLearning(ex)}<p><strong>Resultado:</strong> ${esc(ex.answer)} ${esc(ex.unit||'')}</p></section>`:'';
 const scientificEvidence=reveal?printSourceComparisonAC(ex,esc)+printSourceComparisonAD(ex,esc)+printCotejoCC(ex,esc)+printCotejoMecanica(ex,esc)+printDigitalCotejo(ex,esc):'';
 return `<header class="print-head"><h1>TECHCALC · Ficha de práctica</h1><p class="print-muted">${esc(time)} · Bloque ${esc(block||ex.block)} · Nivel ${esc(ex.level||'no indicado')}</p></header>
  <section><h2>Problema</h2><p>${esc(ex.prompt)}</p>${diagram}<p class="print-muted">${source}</p></section>
  ${reveal?steps+scientificEvidence:`<section class="exercise-print-space"><h2>Procedimiento y cálculos</h2><p>Datos, incógnitas y unidades:</p><div class="answer-lines" aria-hidden="true"></div><p>Resultado con unidades: ____________________________________</p></section>`}
  <p class="print-muted">Modelo educativo sujeto a las hipótesis del enunciado; los documentos originales no se redistribuyen.</p>`;
}

/** Ficha de examen: nunca imprime respuestas antes de su corrección conjunta. */
export function buildExamPrintSheet(exam,date=new Date()){
 if(!exam||!Array.isArray(exam.items)||!exam.items.length)throw Error('Examen no disponible.');
 const time=date.toLocaleString('es-ES',{dateStyle:'long',timeStyle:'short'});
 return `<header class="print-head"><h1>TECHCALC · Examen de práctica</h1><p class="print-muted">${esc(time)} · ${exam.items.length} preguntas · Bloque ${esc(exam.block||'todos')}</p></header>`+
  exam.items.map(({type,exercise},i)=>`<section class="exam-print-question"><h2>${i+1}. ${esc(type.title)}</h2><p>${esc(exercise.prompt)}</p>${printExerciseDiagram(exercise)}${exam.submitted?`<p><strong>Solución:</strong> ${esc(exercise.answer)} ${esc(exercise.unit||'')}</p><ol>${exercise.steps.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>`:'<p>Respuesta: ______________________________________________</p><p>Procedimiento:</p><div class="answer-lines"></div>'}</section>`).join('')+
 `<p class="print-muted">Ejercicios y adaptaciones de TECHCALC. No contiene documentos originales ni datos de estudiantes.</p>`;
}
