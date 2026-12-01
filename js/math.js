const numeric=value=>{
 if(typeof value==='number'){
  if(!Number.isFinite(value))throw Error('Introduce un número válido y finito.');
  return value;
 }
 if(typeof value!=='string')throw Error('Introduce un número, no un valor vacío o no numérico.');
 const raw=value.trim();
 // Number('') y Number(null) devuelven 0 en JavaScript: no son respuestas introducidas.
 if(!/^[+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+)(?:[eE][+-]?\d+)?$/.test(raw))throw Error('Introduce un número válido y finito.');
 const v=Number(raw.replace(',','.'));
 if(!Number.isFinite(v))throw Error('Introduce un número válido y finito.');
 return v;
};
export const num=numeric;
const positive=(v,label)=>{if(v<=0)throw Error(`${label} debe ser mayor que cero.`);return v;};
export const fmt=(v,d=3)=>new Intl.NumberFormat('es-ES',{maximumFractionDigits:d}).format(v);
export function parseIntegerInBase(text,base){
  base=Number(base);if(!Number.isInteger(base)||base<2||base>16)throw Error('La base debe estar entre 2 y 16.');
  const s=String(text??'').trim().toUpperCase();if(!/^-?[0-9A-F]{1,64}$/.test(s))throw Error('Número no válido. Admite hasta 64 dígitos enteros.');
  let abs=s[0]==='-'?s.slice(1):s;let n=0n;for(const c of abs){const digit='0123456789ABCDEF'.indexOf(c);if(digit<0||digit>=base)throw Error(`El dígito ${c} no pertenece a la base ${base}.`);n=n*BigInt(base)+BigInt(digit);}
  return s.startsWith('-')?-n:n;
}
export function convertBase(value,from,to){const n=parseIntegerInBase(value,from);to=Number(to);if(!Number.isInteger(to)||to<2||to>16)throw Error('La base de destino debe estar entre 2 y 16.');
  return {value:n.toString(to).toUpperCase(),decimal:n.toString(10),baseFrom:Number(from),baseTo:to};}
export const units={
  diameter:{mm:0.001,cm:0.01,m:1},
  speed:{rpm:1,'rad/s':60/(2*Math.PI)},
  power:{W:1,kW:1000,CV:735.49875},
  torque:{'N·m':1,'N·cm':.01},
};
export function toBase(value,type,unit){if(!Object.hasOwn(units,type)||!Object.hasOwn(units[type],unit))throw Error(`Unidad no válida: ${unit}`);return numeric(value)*units[type][unit];}
export function fromBase(value,type,unit){if(!Object.hasOwn(units,type)||!Object.hasOwn(units[type],unit))throw Error(`Unidad no válida: ${unit}`);return value/units[type][unit];}
function solveRatio({unknown,values,types,formula,unitFor}){
  const names=Object.keys(types);if(!names.includes(unknown))throw Error('Selecciona una incógnita válida.');
  const n={};for(const name of names){if(name!==unknown)n[name]=positive(toBase(values[name],types[name],values[name+'Unit']),name);}
  let result;
  if(unknown==='n1')result=n.n2*n.D2/n.D1;
  else if(unknown==='n2')result=n.n1*n.D1/n.D2;
  else if(unknown==='D1')result=n.n2*n.D2/n.n1;
  else if(unknown==='D2')result=n.n1*n.D1/n.n2;
  else throw Error('Incógnita no válida.');
  const u=unitFor[unknown];return {base:result,value:fromBase(result,types[unknown],u),unit:u,formula,unknown,values:n};
}
export function solvePulleys(values,unknown){return solveRatio({values,unknown,types:{n1:'speed',D1:'diameter',n2:'speed',D2:'diameter'},formula:'n₁ · D₁ = n₂ · D₂',unitFor:{n1:values.n1Unit||'rpm',n2:values.n2Unit||'rpm',D1:values.D1Unit||'mm',D2:values.D2Unit||'mm'}});}
export function solveGears(values,unknown){
  const types={n1:'speed',D1:'teeth',n2:'speed',D2:'teeth'};
  const n={};for(const key of Object.keys(types))if(key!==unknown){const value=numeric(values[key]);positive(value,key);n[key]=types[key]==='speed'?toBase(value,'speed',values[key+'Unit']):value;if(types[key]==='teeth'&&!Number.isInteger(value))throw Error('El número de dientes debe ser un número entero.');}
  let result;
  if(unknown==='n1')result=n.n2*n.D2/n.D1;
  if(unknown==='n2')result=n.n1*n.D1/n.D2;
  if(unknown==='D1')result=n.n2*n.D2/n.n1;
  if(unknown==='D2')result=n.n1*n.D1/n.n2;
  if(result===undefined)throw Error('Selecciona una incógnita válida.');
  const gear=unknown==='D1'||unknown==='D2';
  const physical=gear&&Math.abs(result-Math.round(result))>1e-9?'Resultado no entero: no corresponde a una rueda dentada convencional.':null;
  const unit=gear?'dientes':values[unknown+'Unit']||'rpm';return {base:result,value:gear?result:fromBase(result,'speed',unit),unit,formula:'n₁ · Z₁ = n₂ · Z₂',unknown,values:n,warning:physical};
}
export function solveTorque(values,unknown){
  const types={P:'power',M:'torque',n:'speed'};if(!(unknown in types))throw Error('Incógnita incorrecta.');
  const n={};for(const key of Object.keys(types))if(key!==unknown)n[key]=positive(toBase(values[key],types[key],values[key+'Unit']),key);
  let result;
  if(unknown==='P')result=2*Math.PI*n.n*n.M/60;
  if(unknown==='M')result=n.P*60/(2*Math.PI*n.n);
  if(unknown==='n')result=n.P*60/(2*Math.PI*n.M);
  const unit=values[unknown+'Unit']||(unknown==='P'?'W':unknown==='M'?'N·m':'rpm');
  return {base:result,value:fromBase(result,types[unknown],unit),unit,formula:'P = 2π · n · M / 60',unknown,values:n};
}
export function solveEfficiency({input,output,efficiency},unknown){
  const v={};for(const key of ['input','output','efficiency'])if(key!==unknown){v[key]=numeric({input,output,efficiency}[key]);positive(v[key],key);}
  let result;
  if(unknown==='input')result=v.output/v.efficiency;
  else if(unknown==='output')result=v.input*v.efficiency;
  else if(unknown==='efficiency')result=v.output/v.input;
  else throw Error('Incógnita incorrecta.');
  if(unknown==='efficiency'&&result>1+1e-12)throw Error('El rendimiento no puede superar el 100 % en este modelo pasivo.');
  if(unknown!=='efficiency'&&v.efficiency>1)throw Error('El rendimiento debe ser como máximo 1.');
  return {value:result,unit:unknown==='efficiency'?'fracción':'W',unknown,formula:'η = Pútil / Pentrada',values:v};
}
export function solveTrain(inputSpeed,stages){
  const speed=positive(numeric(inputSpeed),'La velocidad de entrada');
  const parts=String(stages??'').trim().split(/[;,\n]+/).map(x=>x.trim()).filter(Boolean);
  if(parts.length<1||parts.length>8)throw Error('Indica entre una y ocho etapas: 20/60, 15/45.');
  let ratio=1;const details=[];for(const p of parts){const m=p.match(/^(\d+)\s*\/\s*(\d+)$/);if(!m)throw Error(`Etapa no válida: «${p}». Usa dientes motrices/conducidos.`);const a=Number(m[1]),b=Number(m[2]);if(a<1||b<1||a>5000||b>5000)throw Error('Cada rueda debe tener entre 1 y 5.000 dientes.');ratio*=a/b;details.push({a,b,ratio:a/b});}
  return {value:speed*ratio,unit:'rpm',ratio,details,direction:details.length%2===0?'mismo sentido':'sentido contrario',formula:'nₛ = nₑ · ∏(Zₘ/Z꜀)'};
}
