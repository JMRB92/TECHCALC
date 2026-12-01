import {item,pack,choose,fmt} from './repository-exercises-f-common.js';
export const TYPES_F12=[
 ...[
 ['peso','Freno de Prony: fuerza de la pesa'],['par','Freno de Prony: momento motor'],
 ['omega','Velocidad angular del eje'],['potencia','Potencia útil del eje'],
 ['indicada','Potencia indicada antes de pérdidas'],['perdidas','Potencia mecánica disipada'],
 ['presion','Presión media admisible en pascales'],['cilindrada','Cilindrada de un motor de dos tiempos']
 ].map(([slug,title])=>item(12,`prony-${slug}`,title,181,91,19,'Intermedio',false)),
 ...[
 ['foco-caliente','Balance energético: calor rechazado al foco caliente'],
 ['cop-frigorifico','Coeficiente de funcionamiento de frigorífico'],
 ['cop-bomba','Coeficiente de funcionamiento de bomba de calor'],
 ['trabajo','Balance energético: trabajo exterior necesario'],
 ['perdida','Balance energético: pérdidas irreversibles']
 ].map(([slug,title])=>item(12,`bomba-${slug}`,title,187,94,4,'Intermedio',true))
];
const REG=new Map(TYPES_F12.map(t=>[t.id,t]));
export function exerciseF12(id,seed){
 const m=REG.get(id);if(!m||!Number.isInteger(seed)||seed<0)throw Error('B12: tipo/semilla no válido');
 const k=id.split('b12-')[1];let prompt,answer,steps,unit='',model='',diagram;
 if(k.startsWith('prony-')){
  const [mass,lever,rpm,lossFraction,pressureKgf]=choose(seed,[.87,.955,4000,.15,12],[[1,.8,3000,.18,11],[.65,1.1,3600,.12,10],[1.2,.7,2500,.2,9]]);
  const force=mass*9.81,torque=force*lever,omega=2*Math.PI*rpm/60,
   power=torque*omega,Pi=power/(1-lossFraction),Pm=Pi-power,
   pressure=pressureKgf*9.81e4,displacement=Pi/(pressure*rpm/60)*1e6;
  const vars={
   'prony-peso':[force,'N','peso de la masa suspendida','F=m·g'],
   'prony-par':[torque,'N·m','par de frenado en equilibrio','M=F·l'],
   'prony-omega':[omega,'rad/s','velocidad angular en unidades SI','ω=2πn/60'],
   'prony-potencia':[power,'W','potencia útil del motor','Pᵤ=M·ω'],
   'prony-indicada':[Pi,'W','potencia indicada antes de pérdidas','Pᵢ=Pᵤ/(1−f_pérdidas)'],
   'prony-perdidas':[Pm,'W','potencia perdida entre cilindro y eje','P_pérdidas=Pᵢ−Pᵤ'],
   'prony-presion':[pressure,'Pa','presión media indicada máxima','p=valor en kgf/cm²·9,81·10⁴'],
   'prony-cilindrada':[displacement,'cm³','cilindrada de un motor MONOCILÍNDRICO DE DOS TIEMPOS','V=Pᵢ/(p·n/60)']
  };
  const [ans,u,name,formula]=vars[k];answer=ans;unit=u;
  prompt=`Problema 19: freno de Prony con masa ${mass} kg, brazo ${lever} m, n=${rpm} rpm, pérdidas del ${fmt(100*lossFraction)} % y presión media límite ${pressureKgf} kgf/cm². Motor de DOS TIEMPOS y un cilindro. Calcula ${name} (${u}).`;
  steps=[`F=m·g=${fmt(force)} N; M=F·l=${fmt(torque)} N·m; ω=2πn/60=${fmt(omega)} rad/s.`,
    `Pᵤ=Mω=${fmt(power)} W y Pᵢ=Pᵤ/(1−${fmt(lossFraction)})=${fmt(Pi)} W.`,
    `p=${pressureKgf}·9,81·10⁴=${fmt(pressure)} Pa. Ciclos útiles/s=n/60 en un motor de dos tiempos de un cilindro.`,
    `${formula} = ${fmt(answer)} ${unit}.`];
  model='Freno de Prony en equilibrio, g=9,81 m/s². En 2T: trabajo útil indicado una vez por vuelta.';
  diagram={kind:'thermal-f',mode:'prony',mass,lever,rpm,pressure:pressureKgf};
 }else {
  // Fuente p187: Q_f+W=Q_c+pérdidas, COP_fr=Q_f/W y COP_bomba=Q_c/W.
  // La fuente no da magnitudes numéricas: todas las variantes son adaptaciones explícitas.
  const [Qf,W,loss]=choose(seed,[1000,300,80],[[1400,350,120],[900,240,40],[1800,420,150]]);
  const Qh=Qf+W-loss; // Q_f+W=Q_c+pérdidas
  if(Qh<=Qf)throw Error('Datos inconsistentes de bomba de calor');
  const vars={
   'bomba-foco-caliente':[Qh,'W','flujo de calor aportado al foco caliente','Q_c=Q_f+W−Pérdidas'],
   'bomba-cop-frigorifico':[Qf/W,'adimensional','COP del frigorífico','COP_fr=Q_f/W'],
   'bomba-cop-bomba':[Qh/W,'adimensional','COP de la bomba de calor','COP_bc=Q_c/W'],
   'bomba-trabajo':[W,'W','trabajo exterior, conocidos el resto de flujos','W=Q_c+Pérdidas−Q_f'],
   'bomba-perdida':[loss,'W','pérdidas irreversibles del ciclo','Pérdidas=Q_f+W−Q_c']
  };
  const [ans,u,name,formula]=vars[k];answer=ans;unit=u;
  prompt=`ADAPTACIÓN NUMÉRICA del esquema energético del problema 4: calor extraído del foco frío Q_f=${Qf} W, trabajo aportado W=${W} W, calor al foco caliente Q_c=${Qh} W y pérdidas irreversibles ${loss} W. Calcula ${name} (${u}).`;
  steps=[`Balance del libro: Q_f+W=Q_c+Pérdidas (${Qf}+${W}=${Qh}+${loss}).`,
    `COP frigorífico=Q_f/W=${fmt(Qf/W)}; COP de bomba=Q_c/W=${fmt(Qh/W)}.`,
    `${formula}: resultado ${fmt(answer)} ${unit}. Las pérdidas se han definido como energía que abandona el volumen de control por otras vías.`];
  model='Balance explícito con pérdidas y COP de ciclo real; no identificar automáticamente COP_bomba=COP_fr+1 si hay pérdidas externas.';
  diagram={kind:'thermal-f',mode:'heatpump',Qf,W,loss};
 }
 return pack(m,seed,{prompt,answer,steps,unit,model,diagram});
}
