import {esc} from './view.js';
export function number(value,label,{min=-Infinity,max=Infinity,strict=false}={}){
  const raw=String(value??'').trim();if(!raw)throw Error(`Introduce ${label}.`);
  if(!/^[+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+)(?:[eE][+-]?\d+)?$/.test(raw))throw Error(`${label}: número no válido.`);
  const x=Number(raw.replace(',','.'));
  if(!Number.isFinite(x)||x<min||x>max||(strict&&x<=min))throw Error(`${label} debe estar ${strict?'por encima de':'entre'} ${min}${strict?'':` y ${max}`}.`);
  return x;
}
export const positive=(x,label)=>number(x,label,{min:0,strict:true});
export const nonnegative=(x,label)=>number(x,label,{min:0});
export function numList(text,label,{min=1,max=32,positiveOnly=true}={}){
 const a=String(text??'').trim().split(/[;\n]+/).map(s=>s.trim()).filter(Boolean);
 if(a.length<min||a.length>max)throw Error(`${label}: introduce entre ${min} y ${max} valores separados por punto y coma.`);
 return a.map((s,i)=>positiveOnly?positive(s,`${label} ${i+1}`):number(s,`${label} ${i+1}`));
}
export function tabular(head,rows){return `<div class="table-wrap"><table class="result-table"><thead><tr>${head.map(h=>`<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(v=>`<td>${esc(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;}
export function out(value,unit,formula,steps,{extra='',warning='',digits=3,raw=value}={}){
 if(typeof value==='number'&&!Number.isFinite(value))throw Error('El cálculo no produce un resultado finito. Revisa los datos.');
 return {value:typeof value==='number'?new Intl.NumberFormat('es-ES',{maximumFractionDigits:digits}).format(value):String(value),unit,formula,steps:steps.map(String),extra,warning,raw};
}
export function svgLine(series, {xlabel='Tiempo (s)',ylabel='Temperatura (°C)',logX=false,title='Gráfica didáctica'}={}){
 // Input series consists entirely of model-computed numerical pairs. Numeric escaping below is for defensive rendering.
 const data=series.flatMap(s=>s.points.map(([x,y])=>[logX?Math.log10(x):x,y]));
 if(!data.length||data.some(([x,y])=>!Number.isFinite(x)||!Number.isFinite(y)))throw Error('No hay puntos válidos para la gráfica.');
 const xs=data.map(a=>a[0]),ys=data.map(a=>a[1]);let xmin=Math.min(...xs),xmax=Math.max(...xs),ymin=Math.min(...ys),ymax=Math.max(...ys);
 if(xmin===xmax){xmin-=1;xmax+=1;}if(ymin===ymax){ymin-=1;ymax+=1;}const dx=(xmax-xmin)*.07,dy=(ymax-ymin)*.09;xmin-=dx;xmax+=dx;ymin-=dy;ymax+=dy;
 const fx=x=>70+(x-xmin)/(xmax-xmin)*530,fy=y=>264-(y-ymin)/(ymax-ymin)*215;
 const shades=['#147fa5','#d88a3a','#39a37b','#8156b6'];
 const paths=series.map((s,i)=>{const pts=s.points.map(([x,y])=>`${fx(logX?Math.log10(x):x).toFixed(2)},${fy(y).toFixed(2)}`).join(' ');return `<polyline fill="none" stroke="${shades[i%shades.length]}" stroke-width="3" points="${pts}"/>${s.points.map(([x,y])=>`<circle cx="${fx(logX?Math.log10(x):x).toFixed(2)}" cy="${fy(y).toFixed(2)}" r="3.6" fill="${shades[i%shades.length]}"/>`).join('')}`;}).join('');
 const ticks=Array.from({length:5},(_,i)=>{const x=xmin+(xmax-xmin)*i/4;const xpix=70+(530*i/4);const v=logX?10**x:x;const label=(Math.abs(v)>=1e4||Math.abs(v)<.01&&v!==0)?v.toExponential(1):Number(v.toFixed(2)).toString();return `<path d="M${xpix} 42V264" stroke="currentColor" opacity=".08"/><text x="${xpix}" y="281" text-anchor="middle" font-size="11" fill="currentColor">${label}</text>`;}).join('');
 const legend=series.map((s,i)=>`<text x="${70+i*150}" y="20" font-size="13" fill="${shades[i%shades.length]}">${esc(s.name)}</text>`).join('');
 return `<div class="table-wrap"><svg class="diagram" viewBox="0 0 655 315" role="img" aria-label="${esc(title)}"><path d="M70 42V264H615" fill="none" stroke="currentColor" stroke-width="1.5"/>${Array.from({length:5},(_,i)=>{const y=264-215*i/4;return `<path d="M70 ${y}H615" stroke="currentColor" opacity=".12"/><text x="62" y="${y+4}" text-anchor="end" font-size="12" fill="currentColor">${(ymin+(ymax-ymin)*i/4).toFixed(1)}</text>`;}).join('')}${ticks}${paths}${legend}<text x="325" y="307" text-anchor="middle" fill="currentColor" font-size="12">${esc(xlabel)}${logX?' — escala logarítmica':''}</text><text x="14" y="170" text-anchor="middle" transform="rotate(-90 14 170)" fill="currentColor" font-size="12">${esc(ylabel)}</text></svg></div>`;
}
export function interpolation(points,x,label='La variable'){
 const sorted=[...points].sort((a,b)=>a[0]-b[0]);if(x<sorted[0][0]||x>sorted.at(-1)[0])throw Error(`${label} está fuera del intervalo tabulado. No se permite extrapolación.`);
 const exact=sorted.find(p=>Math.abs(x-p[0])<1e-10);if(exact)return exact[1];
 for(let i=0;i<sorted.length-1;i++){const [a,ya]=sorted[i],[b,yb]=sorted[i+1];if(x>a&&x<b)return ya+(yb-ya)*(x-a)/(b-a);}
 throw Error('No se pudo interpolar.');
}
