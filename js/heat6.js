import {number,positive,nonnegative,tabular,out,svgLine,interpolation} from './advanced-common.js';
const n=x=>Number(x.toPrecision(9)).toString();
export const SAMPLE_TTT='700;200;31623\n650;40;5000\n600;8;800\n550;3;180\n500;6;350\n400;15;950\n300;80;3500'; // EJEMPLO DIDÁCTICO; NO se atribuye al libro.
export function parseTTT(text){const rows=String(text??'').trim().split(/\n+/).map(s=>s.trim()).filter(Boolean);
 if(rows.length<2||rows.length>32)throw Error('Introduce entre 2 y 32 isotermas de TTT.');
 const points=rows.map((s,i)=>{const p=s.split(';');if(p.length!==3)throw Error(`Fila ${i+1}: usa temperatura;inicio;fin.`);const T=number(p[0],`Temperatura fila ${i+1}`),start=positive(p[1],`Inicio fila ${i+1}`),end=positive(p[2],`Fin fila ${i+1}`);if(end<=start)throw Error(`Fila ${i+1}: fin debe ser mayor que inicio.`);return [T,start,end];});
 points.sort((a,b)=>a[0]-b[0]);for(let i=1;i<points.length;i++)if(points[i][0]===points[i-1][0])throw Error('Temperaturas repetidas en la tabla.');return points;}
export function tttChart(f,digits=3){const rows=parseTTT(f.table),points=[{name:'Inicio',points:rows.map(x=>[x[1],x[0]])},{name:'Fin',points:rows.map(x=>[x[2],x[0]])}];
 const startMin=Math.min(...rows.map(x=>x[1])),endMax=Math.max(...rows.map(x=>x[2]));
 return out(`${n(startMin)}–${n(endMax)}`,'s', 'eje horizontal: log₁₀(t / 1 s)',[
 'Comprobar temperaturas únicas y tiempos positivos; para cada isoterma debe cumplirse t_fin > t_inicio.',
 'Transformar los tiempos a coordenadas log10(t / 1 s).',
 `Representar dos curvas con ${rows.length} isotermas: comienzo y fin de transformación.`,
 'Son curvas de transformación isotérmica, no de enfriamiento continuo (CCT). La tabla no proporciona fracciones de fase intermedias.'
 ],{digits,extra:svgLine(points,{xlabel:'Tiempo (s)',ylabel:'Temperatura (°C)',logX:true,title:'Diagrama TTT de inicio y fin de transformación según datos aportados'})+tabular(['T (°C)','Inicio (s)','Fin (s)','log₁₀ inicio','log₁₀ fin'],rows.map(x=>[n(x[0]),n(x[1]),n(x[2]),n(Math.log10(x[1])),n(Math.log10(x[2]))])),warning:'Tabla precargada de EJEMPLO DIDÁCTICO, no una transcripción verificada del libro. Sustituye los puntos para estudiar otro material.'});
}
export function tttHold(f,digits=3){const rows=parseTTT(f.table),T=number(f.temperature,'Temperatura de mantenimiento'),time=positive(f.time,'Tiempo de mantenimiento');
 const i=interpolation(rows.map(x=>[x[0],Math.log10(x[1])]),T,'Temperatura'),j=interpolation(rows.map(x=>[x[0],Math.log10(x[2])]),T,'Temperatura');
 const start=10**i,end=10**j;
 let status=time<start?'Antes del comienzo tabulado':time>=end?'Después del fin tabulado':'Entre el comienzo y el fin tabulados';
 return out(status,'estado isotérmico', 'log₁₀(t(T)) se interpola linealmente por tramos',[
 `Para T=${n(T)} °C interpolar logaritmos de tiempos solo entre las temperaturas existentes.`,
 `Tiempo de inicio estimado=${n(start)} s; tiempo de fin estimado=${n(end)} s.`,
 `Permanencia declarada: ${n(time)} s. Resultado: ${status}.`,
 'Una permanencia intermedia no autoriza calcular % transformado sin datos cinéticos. Una historia previa de enfriamiento continuo tampoco se deduce de esta única isoterma.'
 ],{digits,extra:tabular(['Dato','Resultado'],[['T de mantenimiento',n(T)+' °C'],['t inicio',n(start)+' s'],['t fin',n(end)+' s'],['t permanencia',n(time)+' s']]),warning:'Solo aproximación de permanencia isotérmica con interpolación logarítmica; no predice automáticamente martensita, bainita o perlita.'});
}
const treatments={
 recocido:['Recocido','Austenización o calentamiento apropiado seguido de enfriamiento generalmente lento.','Puede favorecer ablandamiento y reducir tensiones, pero depende de la composición y del ciclo concreto.'],
 normalizado:['Normalizado','Calentamiento adecuado y enfriamiento habitual al aire en un acero compatible.','Puede refinar la microestructura; no es equivalente a garantizar una fase o dureza concreta.'],
 temple:['Temple','Austenización seguida de enfriamiento suficientemente rápido para el acero considerado.','Puede formar martensita; depende de templabilidad, medio, sección y velocidad. No garantiza un porcentaje.'],
 revenido:['Revenido','Calentamiento controlado de material previamente templado por debajo de la temperatura crítica correspondiente.','Ajusta dureza/tenacidad y puede aliviar tensiones; requiere ciclo térmico definido.']
};
export function treatmentGuide(f,digits=3){const t=treatments[f.type];if(!t)throw Error('Tratamiento no reconocido.');
 const temp=f.temperature?number(f.temperature,'Temperatura prevista'):null,duration=f.time?nonnegative(f.time,'Duración'):null;
 const extra=tabular(['Característica','Dato'],[['Tratamiento',t[0]],['Temperatura propuesta',temp===null?'Sin especificar':n(temp)+' °C'],['Duración propuesta',duration===null?'Sin especificar':n(duration)+' s'],['Resultado metalográfico','No cuantificable con estos datos']]);
 return out(t[0],'orientación', 'Tratamiento = material + temperatura + tiempo + enfriamiento',[
 t[1],t[2],`Parámetros introducidos: ${temp===null?'temperatura no informada':n(temp)+' °C'}, ${duration===null?'tiempo no informado':n(duration)+' s'}.`,
 'Para predecir fases, porcentajes y durezas se necesitan composición, estado inicial y datos TTT/CCT compatibles.'
 ],{digits,extra,warning:'Orientación didáctica. No constituye un procedimiento térmico ni predice propiedades mecánicas garantizadas.'});
}
export function timeLog(f,digits=3){const mode=f.mode;
 if(mode==='tiempo'){const t=positive(f.time,'Tiempo en segundos'),value=Math.log10(t);return out(value,'log₁₀(s)', 'x = log₁₀(t / 1 s)',[`Convertir el tiempo a segundos: ${n(t)} s.`,`Calcular log₁₀(${n(t)}) = ${n(value)}.`,`Situar ese valor en el eje temporal logarítmico.`],{digits});}
 if(mode==='log'){const L=number(f.log,'Coordenada logarítmica'),v=10**L;if(!Number.isFinite(v)||v<=0)throw Error('Coordenada fuera de rango representable.');return out(v,'s','t = 10ˣ s',[`Partir de x=${n(L)}.`,`Invertir el logaritmo decimal: t=10^${n(L)}=${n(v)} s.`],{digits});}
 throw Error('Operación de logaritmo no reconocida.');
}
