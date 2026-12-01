/** Cotejo directo de tres problemas completos, volumen I, pp.73-77.
 * Estas magnitudes se calcularon INDEPENDIENTEMENTE de los generadores.
 * No hay facsímiles ni transcripción del material protegido.
 */
const FAMILY = Object.freeze({
 serie:Object.freeze({title:'Tres resistencias en serie',printed:'73–74',pdf:'37–38',problem:1,
  assumptions:'U=12 V; R₁=4 Ω, R₂=5 Ω, R₃=1 Ω. Conductores y fuente ideales; régimen permanente.',
  values:Object.freeze({r:10,i:1.2,u:6,q:4320,p:14.4}),
  rows:Object.freeze([['Resistencia equivalente',10,'Ω'],['Intensidad común',1.2,'A'],['Caída en R₂',6,'V'],['Carga en 3600 s',4320,'C'],['Potencia total',14.4,'W']])}),
 paralelo:Object.freeze({title:'Tres resistencias en paralelo',printed:'75–76',pdf:'38–39',problem:2,
  assumptions:'U=24 V; R₁=5 Ω, R₂=10 Ω, R₃=5 Ω. Las tres ramas comparten tensión.',
  values:Object.freeze({r:2,i:12,rama:2.4,p:288}),
  rows:Object.freeze([['Resistencia equivalente',2,'Ω'],['Intensidad total',12,'A'],['Intensidad de R₂',2.4,'A'],['Potencia total',288,'W']])}),
 mixto:Object.freeze({title:'Circuito serie–paralelo–serie',printed:'76–77',pdf:'39',problem:3,
  assumptions:'U=24 V; R₁=1 Ω, R₂=100 Ω, R₃=25 Ω, R₄=3 Ω. R₂ y R₃ en paralelo.',
  values:Object.freeze({r:24,i:1,u:20}),
  rows:Object.freeze([['R₂ || R₃',20,'Ω'],['Resistencia total',24,'Ω'],['Intensidad total',1,'A'],['Tensión entre extremos del paralelo',20,'V']])})
});
const KINDS=new Map([
 ...['r','i','u','q','p'].map(x=>['libro-serie-'+x,['serie',x]]),
 ...['r','i','rama','p'].map(x=>['libro-paralelo-'+x,['paralelo',x]]),
 ...['r','i','u'].map(x=>['libro-mixto-'+x,['mixto',x]])
]);
export const COTEJO_CC_TIPOS=Object.freeze([...KINDS.keys()]);
export function familyCCForKind(kind){const pair=KINDS.get(kind);return pair?FAMILY[pair[0]]:null;}
export function originalCCOracle(kind){
 const entry=KINDS.get(kind);return entry?FAMILY[entry[0]].values[entry[1]]:null;
}
function isOriginal(ex){return Number.isInteger(ex?.seed)&&ex.seed%4===0&&ex.sourceType==='ORIGINAL_REFORMULADO';}
function rowsHTML(f,esc){return f.rows.map(([label,value,unit])=>`<tr><th scope="row">${esc(label)}</th><td>${esc(value)} ${esc(unit)}</td></tr>`).join('');}
function introductory(f,esc){return `<p><strong>Referencia:</strong> volumen I, páginas impresas ${esc(f.printed)} (hojas PDF ${esc(f.pdf)}), problema ${esc(f.problem)}.</p><p><strong>Hipótesis:</strong> ${esc(f.assumptions)}</p>`;}
export function renderCotejoCC(ex,esc,reveal=false){
 const family=familyCCForKind(ex?.kind);if(!family)return '';
 let content=`${introductory(family,esc)}<p class="small">Este cotejo corresponde solo a los datos del libro. Las variantes son problemas nuevos que deben recalcularse con sus propios números.</p>`;
 if(!reveal)content+='<p class="small">Resultados ocultos hasta autorizar la solución.</p>';
 else if(!isOriginal(ex))content+='<p class="small">Variante adaptada: no se aplican los resultados originales.</p>';
 else content+=`<div class="ac-table-scroll" tabindex="0" role="region" aria-label="Resultados contrastados de corriente continua"><table><caption>Valores calculados con los datos del libro, no copia de su solución</caption><thead><tr><th>Magnitud</th><th>Resultado</th></tr></thead><tbody>${rowsHTML(family,esc)}</tbody></table></div>`;
 return `<details class="evidencia-l evidencia-cc"><summary>Cotejo numérico independiente · ${esc(family.title)}</summary><div class="evidence-body">${content}</div></details>`;
}
export function printCotejoCC(ex,esc){
 const family=familyCCForKind(ex?.kind);if(!family)return '';
 return `<section class="exercise-print-science"><h2>Cotejo numérico con la fuente</h2>${introductory(family,esc)}${isOriginal(ex)?`<table><thead><tr><th>Magnitud</th><th>Resultado recalculado</th></tr></thead><tbody>${rowsHTML(family,esc)}</tbody></table>`:'<p>Datos adaptados: los resultados del libro no son aplicables a esta variante.</p>'}<p class="small">No se distribuyen páginas ni diagramas de los originales.</p></section>`;
}
