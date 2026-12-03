// Resolución por magnitudes conocidas: no sustituye los modelos avanzados originales.
import {esc} from './view.js';

const eq=(a,b,c, forward, inverseA, inverseB)=>[
  {out:c,need:[a,b],fn:forward},
  {out:a,need:[c,b],fn:inverseA},
  {out:b,need:[c,a],fn:inverseB},
];
const mul=(a,b,c)=>eq(a,b,c,(x,y)=>x*y,(z,y)=>y===0?null:z/y,(z,x)=>x===0?null:z/x);
const PI=Math.PI;
const SCHEMAS={
 ohm3:{
  title:'Ley de Ohm, potencia y energía',
  vars:{U:['Tensión','V'],I:['Intensidad','A'],R:['Resistencia','Ω'],P:['Potencia','W'],E:['Energía','J'],t:['Tiempo','s']},
  rules:[...mul('I','R','U'),...mul('U','I','P'),...mul('P','t','E'),
   ...eq('I','I','I2',x=>x*x,(z)=>z<0?null:Math.sqrt(z),(z)=>z<0?null:Math.sqrt(z)),
   ...mul('I2','R','P')],
  hidden:['I2'],positive:['R'],nonnegative:['t','P','E'],
  note:'Modelo óhmico ideal con resistencia constante y potencia disipada. Se supone tiempo en segundos.'
 },
 poleas:{
  title:'Poleas y ruedas de fricción',
  vars:{n1:['Velocidad motriz','rpm'],D1:['Diámetro motriz','mm'],n2:['Velocidad conducida','rpm'],D2:['Diámetro conducido','mm']},
  rules:[...mul('n1','D1','v'),...mul('n2','D2','v')],hidden:['v'],positive:['D1','D2'],nonnegative:['n1','n2'],
  note:'Modelo ideal sin deslizamiento; se usan magnitudes de velocidad. El sentido de giro depende del montaje.'
 },
 engranajes:{
  title:'Engranajes exteriores',
  vars:{n1:['Velocidad motriz','rpm'],Z1:['Dientes motrices','dientes'],n2:['Velocidad conducida','rpm'],Z2:['Dientes conducidos','dientes']},
  rules:[...mul('n1','Z1','v'),...mul('n2','Z2','v')],hidden:['v'],positive:['Z1','Z2'],integers:['Z1','Z2'],nonnegative:['n1','n2'],
  note:'Dos engranajes exteriores: las velocidades tienen sentidos opuestos. Los dientes deben ser enteros positivos.'
 },
 potencia:{
  title:'Potencia, par y velocidad',
  vars:{P:['Potencia mecánica','W'],M:['Par','N·m'],n:['Velocidad','rpm']},
  rules:[...eq('M','n','P',(M,n)=>M*n*2*PI/60,(P,n)=>n===0?null:P*60/(2*PI*n),(P,M)=>M===0?null:P*60/(2*PI*M))],
  nonnegative:['n','P'],note:'P = M·ω, con ω=2πn/60. Los valores corresponden al mismo eje.'
 },
 tiempo6:{
  title:'Tiempo y escala logarítmica',
  vars:{t:['Tiempo','s'],log:['log₁₀(t/1 s)','adimensional']},
  rules:[{out:'log',need:['t'],fn:([t])=>t>0?Math.log10(t):null},{out:'t',need:['log'],fn:([x])=>10**x}],
  positive:['t'],note:'La escala logarítmica requiere t > 0.'
 }
};
SCHEMAS.ohm3.rules=SCHEMAS.ohm3.rules.filter(r=>!(r.out==='I'&&r.need.includes('I2')));
export const supportsProblemMode=id=>Object.hasOwn(SCHEMAS,id);
export function createProblemData(id){if(!supportsProblemMode(id))return null;return Object.fromEntries(Object.keys(SCHEMAS[id].vars).map(k=>[k,'']));}
export function renderProblemForm(id,values){
 const s=SCHEMAS[id];const fields=Object.entries(s.vars).map(([key,[label,unit]])=>
  '<div class="field"><label for="problem-'+esc(key)+'">'+esc(label)+' ('+esc(unit)+')</label>'+
  '<input id="problem-'+esc(key)+'" data-problem-field="'+esc(key)+'" inputmode="decimal" autocomplete="off" placeholder="¿? Dejar vacío si es incógnita" value="'+esc(values[key]??'')+'"/></div>').join('');
 return '<form id="calculator-form" novalidate><p class="small subtle">Introduce los datos conocidos. Deja vacías las magnitudes que no proporciona el ejercicio. No se suponen valores por defecto.</p><div class="advanced-fields">'+fields+'</div><p class="info">'+esc(s.note)+'</p><div class="form-actions"><button type="submit" class="btn btn-primary">Calcular magnitudes</button><button type="button" class="btn btn-outline" data-action="clear-problem">Limpiar datos</button></div></form>';
}
const near=(x,y)=>Math.abs(x-y)<=1e-7*Math.max(1,Math.abs(x),Math.abs(y));
export function solveProblem(id,form){
 const s=SCHEMAS[id];if(!s)throw Error('Esta calculadora no dispone todavía de resolución multivariable.');
 const known={};for(const key of Object.keys(s.vars)){
  const raw=String(form[key]??'').trim();if(!raw)continue;
  const n=Number(raw.replace(',','.'));
  if(!Number.isFinite(n))throw Error('El valor de '+s.vars[key][0]+' debe ser numérico y finito.');
  if(s.positive?.includes(key)&&n<=0)throw Error(s.vars[key][0]+' debe ser mayor que cero.');
  if(s.nonnegative?.includes(key)&&n<0)throw Error(s.vars[key][0]+' no puede ser negativo.');
  if(s.integers?.includes(key)&&!Number.isInteger(n))throw Error(s.vars[key][0]+' debe ser un entero.');
  known[key]=n;
 }
 if(Object.keys(known).length===0)throw Error('Introduce algún dato del enunciado.');
 const original=new Set(Object.keys(known)),steps=[];
 for(let pass=0;pass<15;pass++){
  let changed=false;
  for(const rule of s.rules){
   if(!rule.need.every(k=>Object.hasOwn(known,k)))continue;
   const candidate=rule.fn(rule.need.map(k=>known[k]));
   if(candidate===null||candidate===undefined||!Number.isFinite(candidate))continue;
   if(Object.hasOwn(known,rule.out)){
    if(!near(known[rule.out],candidate))throw Error('Datos incompatibles: las relaciones físicas no se cumplen ('+rule.out+').');
   }else{
    if(s.positive?.includes(rule.out)&&candidate<=0)continue;
    if(s.nonnegative?.includes(rule.out)&&candidate<0)continue;
    if(s.integers?.includes(rule.out)&&!near(candidate,Math.round(candidate)))continue;
    known[rule.out]=s.integers?.includes(rule.out)?Math.round(candidate):candidate;
    if(s.vars[rule.out])steps.push(s.vars[rule.out][0]+' = '+Number(known[rule.out].toPrecision(10))+' '+s.vars[rule.out][1]);
    changed=true;
   }
  }
  if(!changed)break;
 }
 const keys=Object.keys(s.vars),found=keys.filter(k=>Object.hasOwn(known,k)&&!original.has(k)),missing=keys.filter(k=>!Object.hasOwn(known,k));
 const fmt=k=>s.vars[k][0]+': '+Number(known[k].toPrecision(10))+' '+s.vars[k][1];
 const extra='<h3>Magnitudes del problema</h3><div class="table-wrap"><table class="result-table"><thead><tr><th>Magnitud</th><th>Valor</th><th>Origen</th></tr></thead><tbody>'+keys.map(k=>'<tr><td>'+esc(s.vars[k][0])+'</td><td>'+ (Object.hasOwn(known,k)?esc(String(Number(known[k].toPrecision(10)))+' '+s.vars[k][1]):'Sin determinar')+'</td><td>'+(original.has(k)?'Dato':Object.hasOwn(known,k)?'Calculado':'Faltan datos')+'</td></tr>').join('')+'</tbody></table></div>'+(missing.length?'<p class="info">No se pueden determinar con los datos aportados: '+esc(missing.map(k=>s.vars[k][0]).join(', '))+'. Introduce otra relación independiente o más datos.</p>':'');
 const main=found[0]??keys.find(k=>original.has(k));
 return {value:found.length?String(Number(known[main].toPrecision(10))):'Sin nuevas incógnitas',unit:found.length?s.vars[main][1]:'',formula:s.title,steps:steps.length?steps:['Con los datos introducidos no es posible deducir nuevas magnitudes.'],extra,warning:missing.length?'Resolución parcial: faltan relaciones o datos.':'',raw:found.length?known[main]:null};
}
