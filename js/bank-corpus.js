// Catálogo desde las 192 modalidades YA existentes en TECHCALC.
// NOTA: una modalidad != un problema original distinto; no transcribir escaneos ausentes.
import {TYPES,newExercise,checkAnswer} from './exercises.js';
import {BLOCKS} from './catalog.js';
import {esc} from './view.js';
import {blockLabel,blockName} from './bank-labels.js';
import {renderExerciseLearning} from './practice-pedagogy.js';
import {renderExerciseVisual} from './exercise-visuals.js';
import {buildExercisePrintSheet} from './print.js';
export const CORPUS_SEED=20261204; // divisible entre 4: referencias del libro conservan su caso original reformulado
export const CORPUS=TYPES.map(t=>Object.freeze({
 id:t.id,slug:'tipo/'+t.id,title:t.title,block:t.block,
 subject:BLOCKS.find(b=>b.id===t.block)?.title??'Tecnología',
 level:t.level??'Variable',sourcePage:t.sourcePage??null,
 provenance:t.collection==='repositorio'?'REFERENCIA_DOCUMENTAL':'GENERADO_TECHCALC',
 sourceStatus:t.collection==='repositorio'?'Modalidad documentada; no equivale a problema original independiente.':'Ejercicio original generado por TECHCALC.',
 kind:'corpus'
}));
const byId=new Map(CORPUS.map(e=>[e.id,e]));
export const corpusMeta=id=>byId.get(id)??null;
export const corpusExercise=id=>{if(!byId.has(id))return null;return newExercise(id,CORPUS_SEED);};
export function corpusSolution(ex){
 if(!ex)return null;
 return {prompt:ex.prompt,steps:ex.steps??[],answer:ex.answer,unit:ex.unit??'',answerType:ex.answerType??'number',reference:ex.sourcePage??null,sourceType:ex.sourceType??(ex.collection==='repositorio'?'DOCUMENTAL_SIN_COTEJO_INTEGRAL':'GENERADO'),model:ex.model??''};
}
export function renderCorpusDetail(id,state){
 const meta=corpusMeta(id),ex=corpusExercise(id);
 if(!meta||!ex)return '<div class="empty">No se encuentra la modalidad seleccionada.</div>';
 const reveal=state.mode==='aprender'||state.evaluation?.correct===true;
 const visibleSteps=reveal?Math.min(state.visibleSteps,ex.steps.length):0;
 const source=ex.collection==='repositorio'?(ex.sourcePage??meta.sourcePage??'Referencia del documento registrada en el programa'):'Ejercicio generado mediante una semilla reproducible de TECHCALC';
 const documented=ex.collection==='repositorio';
 const sourceType=ex.sourceType==='ORIGINAL_REFORMULADO'?'Datos de origen reformulados':ex.sourceType==='ADAPTADO'?'Adaptación didáctica':'Generado por TECHCALC';
 const hint=ex.steps.slice(0,3).map((text,i)=>'<div class="callout notice"><strong>Pista '+(i+1)+':</strong> '+esc(text)+'</div>').join('');
 const steps=ex.steps.slice(0,visibleSteps).map((text,i)=>'<article class="pedagogy-step bank-step"><div class="pedagogy-step-head"><span class="pedagogy-number">'+(i+1)+'</span><strong>Paso '+(i+1)+'</strong></div><p>'+esc(text)+'</p></article>').join('');
 return '<div class="form-actions bank-topbar"><a class="btn btn-outline small" href="#banco">← Volver a la biblioteca</a><a class="btn btn-outline small" href="#ejercicios/'+meta.block+'/'+esc(meta.id)+'">Abrir en Practicar</a><button type="button" class="btn btn-outline small" data-action="bank-favorite" data-id="'+esc(meta.id)+'">☆ Guardar ficha</button><button type="button" class="btn btn-outline small" data-action="bank-print">Imprimir ficha</button></div>'+
 '<div class="bank-layout"><section class="panel bank-problem"><div class="bank-tags"><span class="tag">'+esc(blockLabel(meta.block))+'</span><span class="tag">'+esc(meta.level)+'</span><span class="tag">'+(documented?'Referencia documental':'Ejercicio generado')+'</span></div>'+
 '<h2>'+esc(meta.title)+'</h2><p class="small subtle">Modalidad '+esc(meta.id)+' · semilla reproducible '+CORPUS_SEED+'</p>'+
 '<h3>Enunciado del ejercicio</h3><div class="exercise-prompt">'+esc(ex.prompt)+'</div>'+renderExerciseVisual(ex)+
 '<h3>Datos y pregunta</h3><p>Los datos figuran en el enunciado anterior. Respuesta solicitada: '+esc(ex.unit||'valor o expresión')+'.</p>'+
 '<h3>Origen del ejercicio</h3><p><strong>'+esc(sourceType)+'.</strong> '+esc(source)+'</p><p class="small subtle">'+esc(meta.sourceStatus)+'</p>'+
 (documented?'<div class="callout notice">Esta ficha reproduce la modalidad registrada en TECHCALC mediante enunciado propio o adaptado. No certifica que todos los apartados de la página original estén representados ni cotejados literalmente.</div>':'')+
 '<h3>Fórmulas y procedimiento</h3><p>'+esc(ex.model||'Relaciones y procedimiento documentados en los pasos disponibles de esta modalidad.')+'</p>'+
 '</section><section class="panel bank-workspace"><h2>5. Estudia o practica</h2><div class="bank-mode-selector" role="group">'+['aprender','practicar','examen'].map(mode=>'<button type="button" data-action="bank-mode" data-mode="'+mode+'" class="btn '+(state.mode===mode?'btn-primary':'btn-outline')+'">'+({aprender:'Aprender',practicar:'Practicar',examen:'Examen'}[mode])+'</button>').join('')+'</div>'+
 (state.mode==='aprender'?'<p class="small subtle">Desarrollo disponible en '+ex.steps.length+' pasos. Las fórmulas incompletas no se reconstruyen artificialmente.</p><div id="bank-steps">'+(steps||'<p class="callout notice">Pulsa «Mostrar primer paso».</p>')+'</div><div class="form-actions"><button type="button" class="btn btn-primary" data-action="bank-next" '+(visibleSteps>=ex.steps.length?'disabled':'')+'>Mostrar siguiente paso</button><button type="button" class="btn btn-outline" data-action="bank-all">Ver toda la resolución</button><button type="button" class="btn btn-outline" data-action="bank-reset">Reiniciar</button></div>':
 '<form id="bank-answer-form" novalidate><div class="field"><label for="bank-answer">Tu respuesta'+(ex.unit?' ('+esc(ex.unit)+')':'')+'</label><input id="bank-answer" autocomplete="off" value="'+esc(state.answer)+'" placeholder="Introduce la respuesta"></div><button class="btn btn-primary" type="submit">Comprobar respuesta</button></form>'+
 (state.evaluation?'<div class="callout '+(state.evaluation.correct?'success':'error')+'" role="status">'+esc(state.evaluation.message)+'</div>':'')+
 (state.mode==='practicar'?'<div class="form-actions"><button class="btn btn-outline" data-action="bank-hint" type="button" '+(state.hints>=Math.min(3,ex.steps.length)?'disabled':'')+'>Pedir pista ('+state.hints+'/'+Math.min(3,ex.steps.length)+')</button><button class="btn btn-outline" data-action="bank-reveal" type="button">Ver resolución</button></div>'+ex.steps.slice(0,state.hints).map((text,i)=>'<div class="callout notice"><strong>Pista '+(i+1)+':</strong> '+esc(text)+'</div>').join(''):'')+
 (state.evaluation?.correct?'<div class="bank-verified-result"><h3>Resolución documentada</h3>'+renderExerciseLearning(ex)+'</div>':'')+
 '')+
 '<div class="bank-related"><h3>Comprobación y límites</h3><p>TECHCALC verifica la respuesta según el modelo y tolerancia de esta modalidad. La coincidencia numérica no acredita por sí sola el cotejo literal con el libro.</p><p><strong>Referencia de salida:</strong> '+esc(String(ex.unit??''))+'</p>'+
 '<a class="btn btn-outline" href="#ejercicios/'+meta.block+'/'+esc(meta.id)+'">Más variantes en la sección Practicar</a></div></section></div>';
}
export function checkCorpusResponse(id,text){
 const ex=corpusExercise(id);if(!ex)return {valid:false,correct:false,message:'Modalidad no encontrada.'};
 const normalized=ex.answerType==='number'?String(text).replace(',','.'):text;
 const result=checkAnswer(ex,normalized,{reveal:false});
 return {valid:result.valid,correct:result.correct,message:result.reason};
}
export function corpusPrintHTML(id,reveal){
 const ex=corpusExercise(id);if(!ex)return '';
 return buildExercisePrintSheet(ex,{reveal,block:corpusMeta(id).block});
}
