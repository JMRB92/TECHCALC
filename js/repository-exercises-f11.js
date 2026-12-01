import {item,pack,choose,fmt} from './repository-exercises-f-common.js';
export const TYPES_F11=[
 ...[
 ['k-min','Routh: extremo inferior del intervalo estable',137,69,10],
 ['k-max','Routh: extremo superior del intervalo estable',138,70,10],
 ['coef-const','Routh: término independiente de lazo cerrado',137,69,10],
 ['coef-s2','Routh: coeficiente de s² en lazo cerrado',137,69,10],
 ['fila-s1','Routh: primer elemento de la fila s¹',138,70,10],
 ['estable','Routh: comprobar estabilidad con un valor de k',138,70,10]
 ].map(([slug,title,p,pdf,prob])=>item(11,slug,title,p,pdf,prob,'Avanzado',['coef-const','coef-s2','fila-s1','estable'].includes(slug))),
 ...[
 ['bloques-serie','Bloques: ganancia equivalente en serie'],
 ['bloques-paralelo','Bloques: ganancia equivalente de ramas paralelas'],
 ['bloques-lazo','Bloques: ganancia estática de lazo cerrado'],
 ['bloques-error','Bloques: error estático de referencia'],
 ['bloques-retro','Bloques: ganancia del camino de retorno']
 ].map(([slug,title])=>item(11,slug,title,139,70,12,'Intermedio',true))
];
const REG=new Map(TYPES_F11.map(x=>[x.id,x]));
export function exerciseF11(id,seed){
 const m=REG.get(id);if(!m||!Number.isInteger(seed)||seed<0)throw Error('B11: tipo/semilla no válido');
 const k=id.split('b11-')[1];let prompt,answer,steps,unit='',answerType='number',model='',diagram;
 if(!k.startsWith('bloques-')){
  // Fuente exacta: G(s)=(s²+3s−k)/(s³+2s²+10s+5), retroalimentación unitaria negativa.
  const [a,b,c,d,e]=choose(seed,[3,13,5,0,1],[[4,12,6,2,1],[2,9,8,1,1],[5,11,7,-2,1]]);
  // Las variantes sustituyen el polinomio característico s³+a*s²+b*s+(c−e*k).
  const lower=(c-a*b)/e,upper=c/e,theta=choose(seed,0,[1,10,-50]);
  const q=(a*b-c+e*theta)/a;
  diagram={kind:'control-f',mode:'routh',a,b,c,e,theta};
  const common=`Modelo de lazo cerrado de tercer orden D(s)=s³+${a}s²+${b}s+(${c}−${e}k), derivado del problema 10. `;
  if(k==='k-min'){answer=lower;unit='valor de k';prompt=common+'Halla el extremo INFERIOR del intervalo abierto de estabilidad (no es inclusivo).';steps=[`Para un cúbico mónico estable: a>0, b>0, c−ek>0, a·b>c−ek.`,`De a·b>c−ek resulta k>(${c}−${a}·${b})/${e}.`,`El extremo inferior es ${fmt(answer)}. El límite no se incluye.`];}
  if(k==='k-max'){answer=upper;unit='valor de k';prompt=common+'Halla el extremo SUPERIOR del intervalo abierto de estabilidad (no es inclusivo).';steps=[`La condición sobre el término independiente es ${c}−${e}k>0.`,`Se despeja k<${c}/${e}.`,`El extremo superior es ${fmt(answer)} (excluido).`];}
  if(k==='coef-const'){answer=c-e*theta;unit='coeficiente';prompt=common+`Si k=${theta}, calcula el término independiente del polinomio característico cerrado.`;steps=['El lazo cerrado cumple 1+G(s)=0 al usar realimentación negativa unitaria.',`Término independiente: ${c}−${e}·(${theta}).`,`Resultado: ${fmt(answer)}.`];}
  if(k==='coef-s2'){answer=a;unit='coeficiente';prompt=common+'¿Cuál es el coeficiente de s² del denominador cerrado?';steps=['Se suma el numerador y denominador de G(s) al cerrar el lazo.','Se agrupan términos de igual potencia.','El coeficiente de s² queda a='+a+'.'];}
  if(k==='fila-s1'){answer=q;unit='coeficiente';prompt=common+`Para k=${theta}, halla el primer elemento de la fila s¹ del arreglo de Routh.`;steps=['Primeras filas del arreglo: [1,b] y [a,c−ek].',`El elemento es (a·b−(c−ek))/a = (${a}·${b}−(${c}−${e}·${theta}))/${a}.`,`Resultado: ${fmt(answer)}.`];}
  if(k==='estable'){answer=theta>lower&&theta<upper?'SI':'NO';unit='SI/NO';answerType='text';prompt=common+`¿Es asintóticamente estable el sistema para k=${theta}? Escribe SI o NO.`;steps=[`El intervalo abierto de estabilidad es ${fmt(lower)}<k<${fmt(upper)}.`,`Se compara k=${theta} con ambos extremos.`,`Resultado: ${answer}. En los límites no hay estabilidad asintótica.`];}
  model='Routh-Hurwitz de cúbicos con coeficiente líder positivo y realimentación negativa.';
 } else{
  // Fuente problema 12 p139: topología G1 G2 en paralelo con G3 y realimentación H1.
  const [g1,g2,g3,h]=choose(seed,[2,3,4,.25],[[1,4,2,.2],[3,2,5,.1],[4,3,2,.3]]);
  const s=g1*g2,forward=s+g3,closed=forward/(1+h*forward),err=1/(1+h*forward),back=h*forward;
  const vars={
   'bloques-serie':[s,'adimensional','producto G₁G₂','G₁·G₂'],
   'bloques-paralelo':[forward,'adimensional','suma de las dos ramas G₁G₂ y G₃','G₁G₂+G₃'],
   'bloques-lazo':[closed,'adimensional','transferencia cerrada C/E','G₀/(1+H₁G₀)'],
   'bloques-error':[err,'adimensional','relación de error e/E','1/(1+H₁G₀)'],
   'bloques-retro':[back,'adimensional','ganancia de lazo L=H₁G₀','H₁G₀']};
  const [ans,u,question,equation]=vars[k];answer=ans;unit=u;
  prompt=`ADAPTACIÓN NUMÉRICA de la topología del problema 12 (p. 139): G₁=${g1}, G₂=${g2}, G₃=${g3}, H₁=${h}. Los bloques son ganancias estáticas con retroalimentación negativa. Calcula ${question}.`;
  steps=[`Ramas en serie: G₁G₂=${g1}·${g2}=${fmt(s)}.`,`Ramas en paralelo: G₀=G₁G₂+G₃=${fmt(forward)}.`,`Realimentación negativa: C/E=G₀/(1+H₁G₀)=${fmt(closed)}.`,`${equation}: resultado solicitado ${fmt(answer)}.`];
  model='Reducción del diagrama original a ganancias estáticas (no funciones dinámicas arbitrarias).';
  diagram={kind:'control-f',mode:'blocks',g1,g2,g3,h};
 }
 return pack(m,seed,{prompt,answer,steps,unit,answerType,model,diagram});
}
