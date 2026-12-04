// Presentación común de los ejercicios de práctica y de libros.
// No se reconstruyen fórmulas que no consten en la ficha original.
import {esc} from './view.js';
const isEquation=s=>/[=≈]|(?:f[oó]rmula|ley de|relaci[oó]n|expresi[oó]n|despej)/i.test(s);
const hasNumbers=s=>(String(s).match(/\d+(?:[.,]\d+)?/g)||[]).length>=2;
const isSubstitution=s=>/(?:sustitu|reemplaza|insertar los datos)/i.test(s)||isEquation(s)&&hasNumbers(s);
export function getExerciseTeaching(ex){
 const steps=(ex?.steps??[]).map(x=>String(x).trim()).filter(Boolean);
 if(!steps.length)return {steps:[],hasLaw:false,hasSubstitution:false};
 const hasLaw=steps.some(isEquation);
 const hasSubstitution=steps.some(s=>isSubstitution(s)&&hasNumbers(s));
 return {steps:steps.map((text,i)=>{
  const last=i===steps.length-1, formula=isEquation(text);
  let title=last?'Resultado y conclusión':isSubstitution(text)?'Sustitución y cálculo':formula?'Fórmula, planteamiento o despeje':'Interpretación y desarrollo';
  return {title,text};
 }),hasLaw,hasSubstitution};
}
export function renderExerciseLearning(ex){
 const {steps,hasLaw,hasSubstitution}=getExerciseTeaching(ex);
 if(!steps.length)return '<p class="callout notice">Esta ficha no incluye todavía un desarrollo matemático documentado.</p>';
 return '<section class="pedagogy practice-pedagogy" aria-label="Explicación didáctica del ejercicio">'+
 '<h3>Resolución guiada del ejercicio</h3>'+
 '<p class="small subtle">Los pasos siguientes se corresponden con la solución documentada de esta ficha. Se muestran únicamente las fórmulas y datos que constan en ella.</p>'+
 steps.map((step,i)=>'<article class="pedagogy-step"><div class="pedagogy-step-head"><span class="pedagogy-number">'+(i+1)+'</span><strong>'+esc(step.title)+'</strong></div><p>'+esc(step.text)+'</p></article>').join('')+
 (!hasLaw?'<p class="callout notice">Falta incorporar la fórmula general y el despeje a esta modalidad de ejercicio.</p>':
 !hasSubstitution?'<p class="callout notice">La ficha no documenta todavía una sustitución numérica explícita. No se inventan pasos.</p>':'')+
 '<p class="small subtle"><strong>Comprobación final:</strong> revisa que las unidades, la magnitud solicitada y las hipótesis del problema coincidan con el enunciado.</p></section>';
}
