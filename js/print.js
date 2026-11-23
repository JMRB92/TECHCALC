import {esc} from './view.js';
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
  return `<div class="print-head"><h1>TECHCALC · Resolución explicada</h1><p class="print-muted">Versión 1.14 · ${esc(dateText)}</p></div>
  <section><p class="print-muted">Bloque ${esc(block.id)} · ${esc(block.title)}</p><h2>${esc(tool.name)}</h2><p>${esc(tool.subtitle)}</p>
  <h2>1. Datos conocidos</h2><table><tbody>${rows}</tbody></table></section>
  <section><h2>2. Ley o relación utilizada</h2><div class="formula">${esc(result.formula)}</div>
  <h2>3. Resultado obtenido</h2><div class="print-value">${esc(result.value)} ${esc(result.unit)}</div>
  ${result.warning?`<p class="print-warning"><strong>Condiciones y limitaciones:</strong> ${esc(result.warning)}</p>`:''}</section>
  <section><h2>4. Resolución paso a paso</h2><ol>${(result.steps||[]).map(step=>`<li>${esc(step)}</li>`).join('')}</ol></section>
  ${result.extra?`<section><h2>5. Desarrollo complementario</h2>${result.extra}</section>`:''}
  <p class="print-muted">Fuente conceptual: ${esc(block.source)}. Modelo educativo sujeto a sus hipótesis; no sustituye una verificación profesional.</p>`;
}
