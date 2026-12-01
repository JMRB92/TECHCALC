/** Incremento AD. Datos y cálculos independientes cotejados con las hojas originales
 * del volumen I. No reproducir facsímiles ni confundir una adaptación con la fuente.
 * Solo se muestran resultados originales con la explicación autorizada.
 */
// Transcripción numérica independiente comprobada visualmente en Vol. I, PDF 87.
const SOURCE_TTT_AD=[[700,199.5,31623],[650,7.94,125.9],[600,1.58,8.91],[560,.63,6.31],[500,1,15.85],[400,5.01,158.5],[300,100,2818.4]];
const arr=(s)=>s.split(' ');
const FAMILIES=[
 {id:'B4-P1',title:'Máquina de corriente continua: f.c.e.m.',pages:'85',leaves:'43',problem:1,ids:['fem'],model:'Máquina bipolar con dos ramas y flujo en maxwell; Φ en Wb'},
 {id:'B4-P2',title:'Balance de potencias en motor CC serie',pages:'85–86',leaves:'43–44',problem:2,ids:arr('pabs pconv eta-elec peje eta-total pjoule'),model:'Pabs=U·I, Pconv=E·I, Pútil=Pconv−pérdidas de hierro y mecánicas'},
 {id:'B4-P3',title:'Arranque de motor CC serie: con y sin caída en escobillas',pages:'87–89',leaves:'44–45',problem:3,ids:arr('corriente-n corriente-a res-arranque'),model:'Dos casos del problema original. Escobillas: caída TOTAL de 2 V (=1 V por escobilla), no 2 V en cada una'},
 {id:'B4-P13',title:'Motor mixto largo: elegir raíz física',pages:'104–106',leaves:'53–54',problem:13,ids:arr('raiz13 e13 eta13 par13'),model:'Resolver cuadrática sin redondear; raíz alta no cumple E próxima a U'},
 {id:'B5-P4',title:'Interpolación de líquidus y sólidus',pages:'127',leaves:'64',problem:4,ids:[...Array.from({length:5},(_,i)=>'liq-'+(i*20+10)),...Array.from({length:5},(_,i)=>'sol-'+(i*20+10))],model:'Interpolación lineal de la tabla de 6 composiciones; no extrapolar'},
 {id:'B5-P20',title:'Acero hipereutectoide 1,20 % C',pages:'163–164',leaves:'82–83',problem:20,ids:arr('cem20 aus20 cemtotal20 ferrita20 cemeut20 perlita20'),model:'Regla de palanca; distinguir fase cementita de microconstituyente perlita'},
 {id:'B5-P21',title:'Fundición blanca eutéctica 4,30 % C',pages:'165–167',leaves:'83–84',problem:21,ids:arr('cem21 aus21 cem2-21 pro21 ferrita21'),model:'Regla de palanca en 1148 °C y 727 °C; composición exactamente eutéctica'},
 {id:'B6-P2',title:'Curva TTT: transformación isotérmica',pages:'172–173',leaves:'87',problem:2,ids:arr('tiempo-inicio tiempo-fin dura log-inicio log-fin situacion'),model:'Tiempos de inicio/fin tabulados, escala logarítmica; no interpolar porcentajes de transformación'}
];
export const FAMILIAS_AD=Object.freeze(FAMILIES.map(f=>Object.freeze({...f,ids:Object.freeze(f.ids.map(id=>'libro-d-'+id))})));
const map=new Map(FAMILIAS_AD.flatMap(f=>f.ids.map(id=>[id,f])));
export function familyForAD(kind){return map.get(kind)||null;}
const percent=x=>100*x;
const format=n=>Number(n.toPrecision(11)).toLocaleString('es-ES',{maximumFractionDigits:8});
/** Oráculo independiente: NO lee ex.answer ni los pasos del generador. */
export function scientificOracleAD(id){
 if(id==='B4-P1')return {'fem':105};
 if(id==='B4-P2'){
  const absorbed=230*15,converted=220*15,useful=converted-250;
  return {pabs:absorbed,pconv:converted,'eta-elec':100*converted/absorbed,peje:useful,'eta-total':100*useful/absorbed,pjoule:absorbed-converted};
 }
 if(id==='B4-P3'){
  const r=.2+.1,nominal=(220-215)/r,starting=220/r;
  const brushTotal=2,nominalWithBrush=(220-215-brushTotal)/r,startingWithBrush=(220-brushTotal)/r;
  const limiterWithBrush=(220-brushTotal)/(2*nominalWithBrush)-r;
  return {'corriente-n':nominal,'corriente-a':starting,'res-arranque':220/(2*nominal)-r,
    'corriente-n-escobillas':nominalWithBrush,'corriente-a-escobillas':startingWithBrush,
    'res-arranque-escobillas':limiterWithBrush};
 }
 if(id==='B4-P13'){
  const U=150,R=.1+.2,P=2400,D=U*U-4*R*P;
  const low=2*P/(U+Math.sqrt(D)); // estable numéricamente (equivale a (U-√D)/(2R))
  const E=U-R*low,Iline=low+U/30;
  return {raiz13:low,e13:E,eta13:100*P/(U*Iline),par13:P/(2*Math.PI*1000/60)};
 }
 if(id==='B5-P4'){
  const table=[[0,1200,1200],[20,1170,1080],[40,1115,1005],[60,1045,935],[80,945,880],[100,835,835]];
  const out={};for(const x of [10,30,50,70,90]){
   const lower=Math.floor(x/20),t=(x-table[lower][0])/(table[lower+1][0]-table[lower][0]);
   out['liq-'+x]=table[lower][1]*(1-t)+table[lower+1][1]*t;
   out['sol-'+x]=table[lower][2]*(1-t)+table[lower+1][2]*t;
  }return out;
 }
 if(id==='B5-P20'){
  const c=1.2,eut=.77,ferr=.02,cem=6.67;
  const pro=(c-eut)/(cem-eut),aus=1-pro,total=(c-ferr)/(cem-ferr);
  return {cem20:percent(pro),aus20:percent(aus),cemtotal20:percent(total),ferrita20:percent(1-total),cemeut20:percent(total-pro),perlita20:percent(aus)};
 }
 if(id==='B5-P21'){
  const c=4.3,cem=6.67,eut=2.11,gamma=.77,ferr=.02;
  const ce=(c-eut)/(cem-eut),aus=1-ce,total=(c-gamma)/(cem-gamma);
  return {cem21:percent(ce),aus21:percent(aus),'cem2-21':percent(total),pro21:percent(total-ce),ferrita21:percent((cem-c)/(cem-ferr))};
 }
 if(id==='B6-P2'){
  return Object.freeze({rows:SOURCE_TTT_AD.map(([T,start,end])=>({T,start,end,delta:end-start,logStart:Math.log10(start),logEnd:Math.log10(end)}))});
 }
 return null;
}
const LABELS_AD={
 fem:'F.c.e.m. original [V]',pabs:'Potencia absorbida [W]',pconv:'Potencia convertida [W]',
 'eta-elec':'Rendimiento eléctrico [%]',peje:'Potencia útil al eje [W]','eta-total':'Rendimiento total [%]',pjoule:'Pérdidas Joule [W]',
 'corriente-n':'Intensidad nominal sin escobillas [A]','corriente-a':'Intensidad de arranque [A]','res-arranque':'Resistencia limitadora [Ω]',
 raiz13:'Raíz operativa del inducido [A]',e13:'F.c.e.m. sin redondeo [V]',eta13:'Rendimiento sin redondeo [%]',par13:'Par mecánico [N·m]',
 cem20:'Cementita proeutectoide [%]',aus20:'Austenita previa al eutectoide [%]',cemtotal20:'Cementita total [%]',ferrita20:'Ferrita total [%]',cemeut20:'Cementita eutectoide [%]',perlita20:'Perlita [%]',
 cem21:'Cementita eutéctica [%]',aus21:'Austenita tras eutéctico [%]','cem2-21':'Cementita total antes del eutectoide [%]',pro21:'Cementita proeutectoide [%]',ferrita21:'Ferrita final [%]'
};
const sourceAlerts={
 'B4-P3':'Las páginas 88–89 presentan ambos casos: sin escobillas y con una caída TOTAL de 2 V en dos escobillas (1 V por escobilla). La resistencia de arranque depende de la corriente nominal de CADA caso: 16,67 A o 10 A. Estos valores son análisis del libro; en las variantes con datos modificados hay que recalcular.',
 'B4-P13':'La solución impresa redondea la raíz a 16,67 A y la f.c.e.m. a 144 V. El resultado exacto del modelo es distinto; hay que seleccionar la raíz inferior por hipótesis física.',
 'B5-P20':'La edición consultada imprime aproximadamente 17,76 % de cementita y 82,24 % de ferrita. Con los parámetros explícitos usados por TECHCALC (Cα=0,02 %, CFe₃C=6,67 %) se obtiene 17,74436 % y 82,25564 %. La figura escaneada muestra asimismo 0,022 en un rótulo: no equiparar estos modelos ni afirmar coincidencia decimal exacta.',
 'B5-P21':'Al pasar de 1148 °C a 727 °C distinguir cementita eutéctica, proeutectoide y eutectoide: no son tres fases químicas distintas sino orígenes microestructurales.',
 'B6-P2':'Los tiempos del libro son puntos medidos de inicio y fin; no justifican una cinética continua ni un porcentaje de fase transformada.'
};
export function sourceRowsAD(f){
 const o=scientificOracleAD(f.id);if(!o)return [];
 if(f.id==='B6-P2')return o.rows.map(r=>[`${r.T} °C`,`${format(r.start)} s → ${format(r.end)} s; Δt=${format(r.delta)} s; log₁₀ inicio=${format(r.logStart)}`]);
 const rows=f.ids.map(id=>{const key=id.slice(8),title=LABELS_AD[key]||(/^liq-/.test(key)?`Líquidus ${key.slice(4)} % A [°C]`:/^sol-/.test(key)?`Sólidus ${key.slice(4)} % A [°C]`:key);return [title,format(o[key])];});
 if(f.id==='B5-P20'){const ratio=100*(1.2-.022)/(6.67-.022);rows.push(['Modelo alternativo del rótulo: Cα=0,022 % (cementita)',format(ratio)+' %']);rows.push(['Ferrita con Cα=0,022 %',format(100-ratio)+' %']);}
 return rows;
}
/** Rama B (Vol. I, página impresa 89, hoja PDF 45): prueba física y
 * matemática con las dos escobillas. No se crean tipos nuevos ni se
 * trasladan estos números a variaciones con distinta semilla. */
export function brushMotorResultsAD({U=220,E=215,Ra=.2,Rs=.1,brushTotal=2,startFactor=2}={}){
 const values=[U,E,Ra,Rs,brushTotal,startFactor];
 if(values.some(v=>typeof v!=='number'||!Number.isFinite(v))||U<=0||Ra<=0||Rs<0||E<0||brushTotal<0||startFactor<=0||U<=E+brushTotal)
  throw Error('Datos incompatibles: U debe superar E y la caída total de escobillas; resistencias y límite deben ser positivos.');
 const R=Ra+Rs,nominal=(U-E-brushTotal)/R,starting=(U-brushTotal)/R;
 const limit=startFactor*nominal,external=(U-brushTotal)/limit-R;
 if(!Number.isFinite(nominal)||!Number.isFinite(starting)||!Number.isFinite(external)||external<0)
  throw Error('La rama con escobillas no admite estos datos o no necesita un reóstato de arranque positivo.');
 return Object.freeze({nominal,starting,limit,external,brushTotal,R});
}
export function brushMotorRowsAD(){
 const p=brushMotorResultsAD();return [
 ['B · caída total en escobillas (1 V por escobilla)','2 V'],
 ['B · intensidad nominal: (220−215−2)/(0,2+0,1)',format(p.nominal)+' A'],
 ['B · intensidad inicial: (220−2)/(0,2+0,1)',format(p.starting)+' A'],
 ['B · límite de arranque: dos veces nominal',format(p.limit)+' A'],
 ['B · resistencia externa: (220−2)/20−0,3',format(p.external)+' Ω']
 ];
}
export function renderScientificAD(kind,escapeHTML,reveal=false,seed=0){
 const f=familyForAD(kind);if(!f)return '';
 const source=`Volumen I, pp. ${f.pages}, hojas PDF ${f.leaves}, problema ${f.problem}`;
 const isOriginal=seed%4===0;
 const rows=reveal&&isOriginal?[...sourceRowsAD(f),...(f.id==='B4-P3'?brushMotorRowsAD():[])].map(([m,v])=>`<tr><th scope="row">${escapeHTML(m)}</th><td>${escapeHTML(v)}</td></tr>`).join(''):'';
 const explanation=reveal&&isOriginal?`<div class="ad-table-scroll" tabindex="0" role="region" aria-label="Resultados independientes de la familia ${escapeHTML(f.id)}"><table><caption>Contraste matemático de los datos originales</caption><thead><tr><th>Magnitud</th><th>Resultado</th></tr></thead><tbody>${rows}</tbody></table></div>`:
 reveal?'<p>La variante modifica los datos originales; estos resultados no se pueden trasladar sin recalcular.</p>':'<p>La tabla se muestra después de revelar la resolución.</p>';
 return `<details class="evidencia-ac evidencia-ad"><summary>Problema completo y límites · ${escapeHTML(f.title)}</summary><div class="evidence-body"><p><strong>Referencia contrastada:</strong> ${escapeHTML(source)}.</p><p><strong>Modelo:</strong> ${escapeHTML(f.model)}.</p>${sourceAlerts[f.id]?`<p><strong>Advertencia:</strong> ${escapeHTML(sourceAlerts[f.id])}</p>`:''}${explanation}<p class="small">Solución recalculada de datos de partida. Esquemas propios; documentos escaneados excluidos del ZIP. Este cotejo no acredita literalidad de todos los subapartados ajenos a TECHCALC.</p></div></details>`;
}
export function printSourceComparisonAD(ex,escapeHTML){
 const f=familyForAD(ex?.kind);if(!f)return '';
 const source=`Volumen I, pp. ${f.pages}, hojas PDF ${f.leaves}, problema ${f.problem}`;
 const rows=ex.seed%4===0?[...sourceRowsAD(f),...(f.id==='B4-P3'?brushMotorRowsAD():[])].map(([m,v])=>`<tr><th>${escapeHTML(m)}</th><td>${escapeHTML(v)}</td></tr>`).join(''):'';
 return `<section class="exercise-print-science"><h2>Contraste integral de la familia</h2><p>${escapeHTML(source)} · ${escapeHTML(f.model)}.</p>${rows?`<table><thead><tr><th>Magnitud</th><th>Resultado recalculado</th></tr></thead><tbody>${rows}</tbody></table>`:'<p>Datos adaptados: no se reutilizan las cifras del problema impreso.</p>'}${sourceAlerts[f.id]?`<p><strong>Límite:</strong> ${escapeHTML(sourceAlerts[f.id])}</p>`:''}</section>`;
}
