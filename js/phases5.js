import {number,positive,nonnegative,tabular,out,svgLine,interpolation} from './advanced-common.js';
import {renderIronCarbonReference} from './exercise-visuals-d.js';
const n=x=>Number(x.toPrecision(9)).toString();
export function leverRule(f,digits=3){const a=nonnegative(f.a,'Composición de fase α'),b=positive(f.b,'Composición de fase β'),c=nonnegative(f.c,'Composición global'),mass=positive(f.mass,'Masa total');
 if(!(a<b&&a<=c&&c<=b&&b<=100))throw Error('Se requiere 0 ≤ Cα < Cglobal < o = Cβ ≤ 100 y composición dentro de la línea de empate.');
 const wa=(b-c)/(b-a),wb=(c-a)/(b-a),balance=wa*a+wb*b;
 return out(100*wa,'% de α','f_α=(C_β−C₀)/(C_β−C_α); f_β=1−f_α',[
 `Comprobación de la línea de empate: ${n(a)} ≤ ${n(c)} ≤ ${n(b)} % (misma magnitud y misma base másica).`,
 `fα=(${n(b)}−${n(c)})/(${n(b)}−${n(a)})=${n(wa)}; fβ=${n(wb)}.`,
 `Masa α=${n(mass*wa)} kg; masa β=${n(mass*wb)} kg.`,`Balance de composición: ${n(wa)}×${n(a)}+${n(wb)}×${n(b)}=${n(balance)} % = C global.`
 ],{digits,extra:tabular(['Fase','Fracción','Masa'],[['α',n(wa*100)+' %',n(mass*wa)+' kg'],['β',n(wb*100)+' %',n(mass*wb)+' kg']]),warning:'Solo aplicable en una región bifásica de equilibrio con composiciones de fases conocidas. No representa directamente porcentajes de microconstituyentes.'});
}
export const DIAGRAM_DEFAULT='0;1200;1200\n20;1170;1080\n40;1115;1005\n60;1045;935\n80;945;880\n100;835;835';
export function readBinaryDiagram(raw){const rows=String(raw??'').trim().split(/\n+/).map(x=>x.trim()).filter(Boolean);
 if(rows.length<2||rows.length>40)throw Error('Introduce de 2 a 40 puntos del diagrama.');
 const pts=rows.map((s,i)=>{const fields=s.split(';').map(x=>x.trim());if(fields.length!==3)throw Error(`Fila ${i+1}: utiliza composición;líquidus;sólidus, con punto y coma.`);const [x,L,S]=fields.map((v,j)=>number(v,`Fila ${i+1}, magnitud ${j+1}`));if(x<0||x>100||L<S)throw Error(`Fila ${i+1}: la composición debe ser 0–100 y el líquidus no menor que el sólidus.`);return [x,L,S];});
 pts.sort((a,b)=>a[0]-b[0]);for(let i=1;i<pts.length;i++)if(pts[i][0]===pts[i-1][0])throw Error('Hay dos puntos con la misma composición.');return pts;}
export function phaseDiagram(f,digits=3){const pts=readBinaryDiagram(f.table),x=number(f.composition,'Composición'),T=number(f.temperature,'Temperatura'),L=interpolation(pts.map(p=>[p[0],p[1]]),x,'Composición'),S=interpolation(pts.map(p=>[p[0],p[2]]),x,'Composición');
 const region=Math.abs(L-S)<1e-10&&Math.abs(T-L)<1e-10?'Límite de fusión':Math.abs(T-L)<1e-10?'En el líquidus':Math.abs(T-S)<1e-10?'En el sólidus':T>L?'Líquido':T<S?'Sólido':'Región sólido + líquido';
 const extra=svgLine([{name:'Líquidus',points:pts.map(p=>[p[0],p[1]])},{name:'Sólidus',points:pts.map(p=>[p[0],p[2]])}],{xlabel:'Composición A (%)',ylabel:'Temperatura (°C)',title:'Diagrama binario tabulado de las líneas líquidus y sólidus'})+tabular(['C de A (%)','Líquidus (°C)','Sólidus (°C)'],pts.map(p=>p.map(n)));
 return out(region,'zona', 'T_sólidus(C) ≤ T ≤ T_líquidus(C)',[
 'Ordenar la tabla por composición y comprobar que líquido/sólido tienen unidades y diagrama comunes.',
 `Interpolar por tramos dentro de la tabla, sin extrapolar: para ${n(x)} % de A, TL=${n(L)} °C y TS=${n(S)} °C.`,
 `Comparar T=${n(T)} °C: ${region}.`,
 'La región no determina por sí sola las composiciones de las fases ni sus porcentajes: hacen falta las intersecciones de la isoterma con el diagrama completo.'
 ],{digits,extra,warning:'Interpolación lineal de datos tabulados; la lectura de la gráfica original puede ser aproximada. No se infieren fracciones de fase automáticamente.'});
}
export function steelEutectoid(f,digits=3){
 const model=f.model==null||f.model===''?'tradicional':f.model;
 if(!['libro','tradicional'].includes(model))throw Error('Selecciona una convención de composición Fe–Fe₃C válida.');
 const Ca=model==='libro'?.02:.022,Ce=model==='libro'?.77:.76,Ccem=6.67;
 const C=number(f.C,'Contenido de carbono',{min:Ca,max:2.11});
 let primaryName,primary,pearlite;
 if(C<=Ce){primaryName='Ferrita proeutectoide';primary=(Ce-C)/(Ce-Ca);pearlite=(C-Ca)/(Ce-Ca);}
 else{primaryName='Cementita proeutectoide';primary=(C-Ce)/(Ccem-Ce);pearlite=(Ccem-C)/(Ccem-Ce);}
 const ferrite=(Ccem-C)/(Ccem-Ca),cementite=(C-Ca)/(Ccem-Ca);
 const rows=[[primaryName,n(primary*100)+' %'],['Perlita',n(pearlite*100)+' %'],['Ferrita total',n(ferrite*100)+' %'],['Cementita total',n(cementite*100)+' %']];
 return out(n(pearlite*100),'% de perlita',C<=Ce?'f_perlita=(C₀−C_α)/(C_eut−C_α)':'f_perlita=(C_Fe₃C−C₀)/(C_Fe₃C−C_eut)',[
 `Modelo ${model==='libro'?'con composiciones del Vol. I, problemas 20–21':'anterior de TECHCALC'} de acero al carbono cerca de la temperatura eutectoide, por debajo de 727 °C: Cα=${Ca} %, Ceut=${Ce} % y CFe₃C=${Ccem} %.`,
 `Contenido C0=${n(C)} %. Microconstituyente proeutectoide: ${primaryName}, ${n(primary*100)} %.`,`Microconstituyente perlita: ${n(pearlite*100)} %. La suma de estos microconstituyentes es ${n((primary+pearlite)*100)} %.`,
 `Fracciones de fases finales estimadas por equilibrio: ferrita ${n(ferrite*100)} % y cementita ${n(cementite*100)} %.`,
 'No sumar porcentaje de perlita con ferrita total: la perlita ya contiene ferrita y cementita.'
 ],{digits,extra:(model==='libro'?renderIronCarbonReference(C,727):'')+tabular(['Componente o fase','Fracción másica'],rows),warning: model==='libro'?'Modelo de equilibrio Fe–Fe₃C basado en la convención del libro (Ce=0,77 %, Cα=0,02 %). Las curvas gráficas discontinuas son ORIENTATIVAS; no describen cinética.':'Modelo anterior (Ce=0,76 %, Cα=0,022 %). Para resolver los ejercicios del Volumen I, selecciona «Convención del libro»; estas convenciones dan pequeñas diferencias numéricas.'});
}
export function readCooling(text){const rows=String(text??'').trim().split(/\n+/).map(s=>s.trim()).filter(Boolean);if(rows.length<2||rows.length>40)throw Error('Introduce entre 2 y 40 puntos tiempo;temperatura.');let last=-Infinity;
 return rows.map((row,i)=>{const p=row.split(';');if(p.length!==2)throw Error(`Fila ${i+1}: formato tiempo;temperatura.`);const t=nonnegative(p[0],`Tiempo fila ${i+1}`),T=number(p[1],`Temperatura fila ${i+1}`);if(t<=last)throw Error('Los tiempos deben ser estrictamente crecientes.');last=t;return [t,T];});}
export function cooling(f,digits=3){const pts=readCooling(f.table),segments=[];
 for(let i=1;i<pts.length;i++){const [ta,Ya]=pts[i-1],[tb,Yb]=pts[i],rate=(Yb-Ya)/(tb-ta);segments.push([`${n(ta)}–${n(tb)} s`,`${n(rate)} °C/s`,Math.abs(rate)<1e-9?'Meseta térmica en datos':'Sin meseta exacta']);}
 return out(n(pts.at(-1)[1]-pts[0][1]),'°C de variación','v_i = (T_i−T_i−1)/(t_i−t_i−1)',[
 `Se han comprobado ${pts.length} puntos ordenados por tiempo.`,`Temperatura inicial ${n(pts[0][1])} °C; final ${n(pts.at(-1)[1])} °C.`,
 ...segments.map((s,i)=>`Tramo ${i+1}, ${s[0]}: tasa=${s[1]}.`),
 'Una meseta visible no identifica automáticamente una transformación: requiere datos de composición y diagrama de fases.'
 ],{digits,extra:svgLine([{name:'Curva de enfriamiento',points:pts}],{xlabel:'Tiempo (s)',ylabel:'Temperatura (°C)',title:'Curva tiempo-temperatura introducida por el usuario'})+tabular(['Intervalo','Tasa media','Lectura'],segments)});
}
