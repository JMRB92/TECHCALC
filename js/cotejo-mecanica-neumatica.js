/** Cierre científico de familias B7-B9, sin copiar figuras de las fuentes.
 * Dos problemas de mecanismos, dos de neumática y dos de ensayos:
 * Volumen II, hojas 9-10,18,31-32,48,52. Datos y fórmulas independientes
 * del código que genera cada enunciado; todos los valores son de unidades SI
 * salvo los declarados expresamente.
 */
const FAMILIES=[
 {id:'B7-P3',title:'Correas con pérdidas',page:'17–18',leaf:'9–10',problem:3,starts:['b7-ratio','b7-rpm','b7-torque','b7-power-in','b7-power-out','b7-output-1500','b7-output-675'],model:'Correa sin deslizamiento; rendimiento global 90 %. En la pregunta 2 cambia el diámetro motriz, no el conducido.'},
 {id:'B7-P17',title:'Planetario con solar inmóvil',page:'35',leaf:'18',problem:17,starts:['b7-planet-carrier','b7-planet-ratio','b7-planet-ring','b7-planet-geometry'],model:'Willis con solar inmóvil; la geometría 42/21/12 del problema original NO satisface Zcorona = Zsolar + 2·Zsatélite. El apartado geométrico es adaptación.'},
 {id:'B8-P1',title:'Cilindro neumático de simple efecto',page:'61',leaf:'31',problem:1,starts:['b8-single-force-ideal','b8-single-force-real','b8-single-volume','b8-single-flow','b8-single-normal','b8-single-power'],model:'Presión manométrica 8 bar, carrera 50 mm, muelle 50 N y η=85 %. El término η·p·Q del libro no descuenta de nuevo el trabajo del muelle.'},
 {id:'B8-P2',title:'Cilindro neumático de doble efecto',page:'62',leaf:'32',problem:2,starts:['b8-double-advance','b8-double-return','b8-double-force-real','b8-double-volume','b8-double-flow','b8-double-normal'],model:'Diferenciar áreas del émbolo y del anillo, caudal por ciclo y conversión isotérmica a 1 bar absoluto.'},
 {id:'B9-P2',title:'Deformación de barra de acero',page:'95',leaf:'48',problem:2,starts:['b9-area','b9-stress','b9-strain','b9-elongation','b9-length','b9-allowable'],model:'El punto a 111,33 kN está en régimen proporcional. La carga límite por σp es un subapartado adaptado; no aplicar Hooke por encima de 89 MPa.'},
 {id:'B9-P6',title:'Tracción y energía de deformación',page:'102–103',leaf:'52',problem:6,starts:['b9-young','b9-yield','b9-rupture','b9-ductility','b9-necking','b9-resilience'],model:'E inicial del punto Q y aproximación triangular de resiliencia: la recta ideal a ε=0,016 excede la tensión de fluencia convencional, por lo que NO representa energía recuperable experimental certificada.'}
];
export const FAMILIAS_MECANICA=Object.freeze(FAMILIES.map(f=>Object.freeze({...f,starts:Object.freeze(f.starts)})));
const INDEX=new Map(FAMILIAS_MECANICA.flatMap(f=>f.starts.map(slug=>[`libro-e-${slug}`,f])));
export const TIPOS_COTEJO_MECANICA=Object.freeze([...INDEX.keys()]);
export const familiaMecanica=kind=>INDEX.get(kind)||null;
const P=Math.PI;
function oracleIndependent(f){
 if(f.id==='B7-P3'){
  const d1=10,d2=30,rpm=3000,torque=500,eta=.9;
  return {'b7-ratio':d2/d1,'b7-rpm':rpm*d1/d2,'b7-torque':eta*torque*d2/d1,
   'b7-power-in':torque*(2*P*rpm/60),'b7-power-out':eta*torque*(2*P*rpm/60),
   'b7-output-1500':d2*1500/rpm,'b7-output-675':d1*675/(eta*torque)};
 }
 if(f.id==='B7-P17'){
  const ring=42,sun=21,sat=12,n=4000;
  return {'b7-planet-carrier':n*ring/(ring+sun),'b7-planet-ratio':(ring+sun)/ring,
   'b7-planet-ring':n*(ring+sun)/ring,'b7-planet-geometry':sun+2*sat};
 }
 if(f.id==='B8-P1'||f.id==='B8-P2'){
  const D=.03,d=.01,l=.05,p=8e5,n=8,eta=.85,area=P*D*D/4,areaAnnular=P*(D*D-(f.id==='B8-P2'?d*d:0))/4,
   v=area*l,vr=areaAnnular*l,flow=n*(v+(f.id==='B8-P2'?vr:0));
  if(f.id==='B8-P1')return {'b8-single-force-ideal':p*area-50,
   'b8-single-force-real':eta*(p*area-50),'b8-single-volume':1000*v,
   'b8-single-flow':1000*flow,'b8-single-normal':1000*flow*9,
   'b8-single-power':eta*p*v*n/60};
  return {'b8-double-advance':p*area,'b8-double-return':p*areaAnnular,
   'b8-double-force-real':eta*p*areaAnnular,'b8-double-volume':1000*(v+vr),
   'b8-double-flow':1000*flow,'b8-double-normal':1000*flow*9};
 }
 if(f.id==='B9-P2'){
  const d=45,L=300,E=207000,F=111330,prop=89,A=P*d*d/4,sigma=F/A,eps=sigma/E;
  return {'b9-area':A,'b9-stress':sigma,'b9-strain':eps,'b9-elongation':L*eps,
   'b9-length':L*(1+eps),'b9-allowable':prop*A};
 }
 if(f.id==='B9-P6'){
  const d0=12.8,du=10.9,L0=50.8,Lu=54.1,sigmaQ=82.5,epsQ=.01,sigmaY=118.5,
   sigmaR=157.5, Eref=8250,epsIdeal=.016,A=P*d0*d0/4;
  return {'b9-young':sigmaQ/epsQ,'b9-yield':sigmaY*A,'b9-rupture':sigmaR*A,
   'b9-ductility':100*(Lu-L0)/L0,'b9-necking':100*(1-(du/d0)**2),
   'b9-resilience':Eref*1e6*epsIdeal*epsIdeal/2};
 }
 return null;
}
export function oracleMecanica(kind){const f=familiaMecanica(kind);return f?oracleIndependent(f)[kind.slice(8)]:null;}
const format=n=>Number(n.toPrecision(10)).toLocaleString('es-ES',{maximumFractionDigits:8});
// Etiquetas y unidades explícitas: las fichas imprimibles son de uso docente.
const NAMES={
 'b7-ratio':['Relación de transmisión',''], 'b7-rpm':['Velocidad conducida','rpm'],
 'b7-torque':['Par de salida','N·m'],'b7-power-in':['Potencia de entrada','W'],
 'b7-power-out':['Potencia útil de salida','W'],'b7-output-1500':['Diámetro motriz requerido','cm'],
 'b7-output-675':['Diámetro conducido requerido','cm'],
 'b7-planet-carrier':['Velocidad del portasatélites','rpm'],'b7-planet-ratio':['Relación corona/portasatélites',''],
 'b7-planet-ring':['Velocidad de corona','rpm'],'b7-planet-geometry':['Corona geométrica estándar (adaptación)','dientes'],
 'b8-single-force-ideal':['Fuerza neta ideal','N'],'b8-single-force-real':['Fuerza útil real','N'],
 'b8-single-volume':['Volumen por carrera','L'],'b8-single-flow':['Caudal comprimido','L/min'],
 'b8-single-normal':['Caudal a 1 bar absoluto','L/min'],'b8-single-power':['Potencia convencional ηpQ','W'],
 'b8-double-advance':['Fuerza de avance ideal','N'],'b8-double-return':['Fuerza de retroceso ideal','N'],
 'b8-double-force-real':['Fuerza real de retroceso','N'],'b8-double-volume':['Volumen de ciclo','L'],
 'b8-double-flow':['Caudal comprimido','L/min'],'b8-double-normal':['Caudal normalizado','L/min'],
 'b9-area':['Sección inicial','mm²'],'b9-stress':['Tensión normal','MPa'],
 'b9-strain':['Deformación unitaria',''],'b9-elongation':['Alargamiento elástico','mm'],
 'b9-length':['Longitud bajo carga','mm'],'b9-allowable':['Carga proporcional máxima (adaptación)','N'],
 'b9-young':['Módulo de Young en Q','MPa'],'b9-yield':['Fuerza a límite convencional (adaptación)','N'],
 'b9-rupture':['Fuerza a tensión máxima','N'],'b9-ductility':['Alargamiento a rotura','%'],
 'b9-necking':['Reducción de sección','%'],'b9-resilience':['Resiliencia triangular idealizada','J/m³']
};
function renderRows(f,esc){const data=oracleIndependent(f);return f.starts.map(slug=>{
 const [name,unit]=NAMES[slug];return `<tr><th scope="row">${esc(name)}</th><td>${esc(format(data[slug]))}${unit?' '+esc(unit):''}</td></tr>`;
}).join('');}
function original(ex){return ex?.collection==='repositorio'&&ex?.sourceType==='ORIGINAL_REFORMULADO'&&Number.isInteger(ex.seed)&&ex.seed%4===0;}
export function renderCotejoMecanica(ex,esc,reveal=false){
 const f=familiaMecanica(ex?.kind);if(!f)return '';
 let content=`<p><strong>Referencia:</strong> volumen II, p. ${esc(f.page)}; hoja PDF ${esc(f.leaf)}; problema ${f.problem}.</p><p><strong>Modelo:</strong> ${esc(f.model)}</p>`;
 if(!reveal)content+='<p>Los resultados numéricos permanecen ocultos hasta autorizar la solución.</p>';
 else if(!original(ex))content+='<p>Datos adaptados: no se trasladan los resultados originales sin un cálculo nuevo.</p>';
 else content+=`<div class="ac-table-scroll" tabindex="0" role="region" aria-label="Resultados del modelo original"><table><caption>Contraste numérico independiente</caption><thead><tr><th>Magnitud</th><th>Valor recalculado</th></tr></thead><tbody>${renderRows(f,esc)}</tbody></table></div>`;
 return `<details class="evidencia-l evidencia-mecanica"><summary>Cotejo científico · ${esc(f.title)}</summary><div class="evidence-body">${content}<p class="small">Cálculos propios. No constituye certificación literal de las páginas ni se reproducen sus figuras.</p></div></details>`;
}
export function printCotejoMecanica(ex,esc){
 const f=familiaMecanica(ex?.kind);if(!f)return '';
 return `<section class="exercise-print-science"><h2>Cotejo físico del problema de referencia</h2><p>Volumen II, p. ${esc(f.page)}, problema ${f.problem}. ${esc(f.model)}</p>${original(ex)?`<table><thead><tr><th>Magnitud</th><th>Resultado</th></tr></thead><tbody>${renderRows(f,esc)}</tbody></table>`:'<p>Datos adaptados: los resultados de la fuente no corresponden a esta variante.</p>'}</section>`;
}
