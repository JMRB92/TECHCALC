import {number,positive,nonnegative,numList,tabular,out} from './advanced-common.js';
const n=(x)=>Number(x).toPrecision(9).replace(/0+$/,'').replace(/\.$/,'');
const epsilon=1e-10;
export function solveSystem(matrix,vector){
 const a=matrix.map((r,i)=>[...r,vector[i]]),N=a.length;
 for(let j=0;j<N;j++){
  let best=j;for(let i=j+1;i<N;i++)if(Math.abs(a[i][j])>Math.abs(a[best][j]))best=i;
  if(Math.abs(a[best][j])<epsilon)throw Error('Sistema singular o nudo flotante. Revisa conexiones y referencias a tierra.');
  [a[j],a[best]]=[a[best],a[j]];
  const p=a[j][j];for(let k=j;k<=N;k++)a[j][k]/=p;
  for(let i=0;i<N;i++)if(i!==j){const v=a[i][j];for(let k=j;k<=N;k++)a[i][k]-=v*a[j][k];}
 }
 return a.map(r=>r[N]);
}
export function dcOhm(f,digits=3){const target=f.unknown;
 if(!['U','I','R'].includes(target))throw Error('Selecciona una incógnita válida.');
 let U,I,R;
 if(target==='U'){I=positive(f.I,'La intensidad (A)');R=positive(f.R,'La resistencia (Ω)');U=I*R;}
 if(target==='I'){U=nonnegative(f.U,'La tensión (V)');R=positive(f.R,'La resistencia (Ω)');I=U/R;}
 if(target==='R'){U=positive(f.U,'La tensión (V)');I=positive(f.I,'La intensidad (A)');R=U/I;}
 const duration=nonnegative(f.time,'El tiempo en segundos'),P=U*I,W=P*duration;
 const labels={U:'V',I:'A',R:'Ω'};
 return out(({U,I,R})[target],labels[target],'U = R · I;  P = U · I;  E = P · t',[
 'Modelo de resistor óhmico a temperatura constante en corriente continua.',`Despeje de ${target}: ${target==='U'?'U=R·I':target==='I'?'I=U/R':'R=U/I'}.`,
 `U=${n(U)} V; I=${n(I)} A; R=${n(R)} Ω.`,`Potencia P=${n(P)} W y energía E=${n(W)} J durante ${n(duration)} s.`
 ],{digits,extra:tabular(['Magnitud','Valor'],[['Tensión',`${n(U)} V`],['Corriente',`${n(I)} A`],['Resistencia',`${n(R)} Ω`],['Potencia',`${n(P)} W`],['Energía',`${n(W)} J`]])});
}
export function dcResistors(f,digits=3){const list=numList(f.values,'Resistencia',{max:30}),mode=f.mode;
 if(!['serie','paralelo'].includes(mode))throw Error('Asociación no reconocida.');const req=mode==='serie'?list.reduce((a,b)=>a+b,0):1/list.reduce((a,b)=>a+1/b,0);
 const U=nonnegative(f.U,'La tensión total (V)'),I=U/req,partial=list.map(R=>mode==='serie'?{I,U:I*R,P:I*I*R}:{U,I:U/R,P:U*U/R});
 const balance=partial.reduce((a,b)=>a+b.P,0);
 return out(req,'Ω',mode==='serie'?'Rₑ = ΣRᵢ':'1/Rₑ = Σ(1/Rᵢ)',[
 `Comprobar que las ${list.length} resistencias son positivas.`,`Conexión en ${mode}: R equivalente = ${n(req)} Ω.`,
 `Corriente total I=U/Rₑ=${n(U)}/${n(req)}=${n(I)} A.`,`Balance: suma de las potencias parciales=${n(balance)} W = potencia suministrada ${n(U*I)} W.`
 ],{digits,extra:tabular(['Elemento','R (Ω)','U (V)','I (A)','P (W)'],list.map((R,j)=>[`R${j+1}`,n(R),n(partial[j].U),n(partial[j].I),n(partial[j].P)]))});
}
function readCircuit(text){
 const lines=String(text||'').trim().split('\n').map(x=>x.trim()).filter(x=>x&&!x.startsWith('#'));if(lines.length<2||lines.length>40)throw Error('Introduce entre 2 y 40 líneas de circuito.');
 const elements=[],nodes=new Set();for(const line of lines){let p=line.split(/[;\s]+/).filter(Boolean),k=p[0]?.toUpperCase();
  if(k==='R'||k==='I'){if(p.length!==4)throw Error(`Línea «${line}»: utiliza ${k} nodo1 nodo2 valor.`);const a=Number(p[1]),b=Number(p[2]);if(!Number.isInteger(a)||!Number.isInteger(b)||a<0||b<0||a>6||b>6||a===b)throw Error('Cada rama debe unir dos nodos diferentes numerados 0–6.');
    const v=k==='R'?positive(p[3],'Resistencia'):number(p[3],'Intensidad de fuente');elements.push({kind:k,a,b,v});if(a)nodes.add(a);if(b)nodes.add(b);
  } else if(k==='V'){if(p.length!==3)throw Error('Utiliza V nodo tensión, donde el otro terminal es tierra 0.');const a=Number(p[1]);if(!Number.isInteger(a)||a<1||a>6)throw Error('Nudo de tensión inválido.');elements.push({kind:k,a,b:0,v:number(p[2],'Tensión impuesta')});nodes.add(a);
  } else throw Error(`Elemento «${p[0]}» desconocido. Solo R, I y V.`);
 }return {elements,nodes:[...nodes].sort((a,b)=>a-b)};
}
export function dcNodes(f,digits=3){const {elements,nodes}=readCircuit(f.circuit);
 if(!elements.some(x=>x.kind==='R'))throw Error('La red debe tener al menos una resistencia.');
 const fixed=new Map([[0,0]]);for(const e of elements.filter(e=>e.kind==='V')){if(fixed.has(e.a)&&Math.abs(fixed.get(e.a)-e.v)>1e-10)throw Error('Dos fuentes ideales de tensión incompatibles en el mismo nudo.');fixed.set(e.a,e.v);}
 const unknown=nodes.filter(x=>!fixed.has(x));if(unknown.length>6)throw Error('Demasiados nudos.');
 const A=unknown.map(()=>unknown.map(()=>0)),b=unknown.map(()=>0),ix=new Map(unknown.map((x,i)=>[x,i]));
 for(const e of elements){if(e.kind==='R'){const g=1/e.v;
  for(const [one,other] of [[e.a,e.b],[e.b,e.a]])if(ix.has(one)){const i=ix.get(one);A[i][i]+=g;if(ix.has(other))A[i][ix.get(other)]-=g;else b[i]+=g*fixed.get(other);}
 }if(e.kind==='I'){if(ix.has(e.a))b[ix.get(e.a)]-=e.v;if(ix.has(e.b))b[ix.get(e.b)]+=e.v;}}
 const answer=unknown.length?solveSystem(A,b):[],volts=new Map([...fixed,...unknown.map((x,i)=>[x,answer[i]])]);
 const branches=elements.filter(e=>e.kind==='R').map((e,i)=>({name:`R${i+1} (${e.a}→${e.b})`,I:(volts.get(e.a)-volts.get(e.b))/e.v,U:volts.get(e.a)-volts.get(e.b),P:(volts.get(e.a)-volts.get(e.b))**2/e.v}));
 const maxResidual=unknown.reduce((max,node)=>{let sum=0;for(const e of elements){if(e.kind==='R'){if(e.a===node)sum+=(volts.get(e.a)-volts.get(e.b))/e.v;if(e.b===node)sum+=(volts.get(e.b)-volts.get(e.a))/e.v;}if(e.kind==='I'){if(e.a===node)sum+=e.v;if(e.b===node)sum-=e.v;}}return Math.max(max,Math.abs(sum));},0);
 const table=tabular(['Nudo','Tensión respecto a tierra'],[[0,'0 V'],...nodes.map(x=>[x,`${n(volts.get(x))} V`])]);
 return out(nodes.map(x=>`V${x}=${n(volts.get(x))} V`).join('; '),'nudos','Σ I_salientes = 0; G · V = J',[
 'Tomar el nudo 0 como tierra (0 V). Cada R a–b conduce (Va−Vb)/R de a hacia b.',
 'En cada nudo libre, sumar corrientes de salida e igualar a cero. Las fuentes I a→b aportan corriente positiva que entra en b.',
 `Resolver ${unknown.length} incógnitas con eliminación gaussiana y pivoteo.`,`Residuo máximo de Kirchhoff: ${n(maxResidual)} A.`,`La potencia total disipada por los resistores es ${n(branches.reduce((s,e)=>s+e.P,0))} W. En las fuentes de tensión, las corrientes de la rama no se deducen directamente sin aplicar KCL a sus nudos.`
 ],{digits,extra:table+tabular(['Rama','ΔU (V)','I a→b (A)','P (W)'],branches.map(e=>[e.name,n(e.U),n(e.I),n(e.P)]))});
}
export function dcMeshes(f,digits=3){const R1=positive(f.R1,'R1'),R2=positive(f.R2,'R2'),Rc=nonnegative(f.Rc,'Resistencia común'),E1=number(f.E1,'Fuente E1'),E2=number(f.E2,'Fuente E2');
 const A=[[R1+Rc,-Rc],[-Rc,R2+Rc]],q=[E1,E2], [I1,I2]=solveSystem(A,q),Ic=I1-I2;
 const Pd=R1*I1**2+R2*I2**2+Rc*Ic**2,Ps=E1*I1+E2*I2;
 return out(`I₁=${n(I1)}; I₂=${n(I2)}; Icomún=${n(Ic)}`,'A',`(${n(R1+Rc)})I₁−${n(Rc)}I₂=${n(E1)}; −${n(Rc)}I₁+${n(R2+Rc)}I₂=${n(E2)}`,['Definir las dos corrientes de malla en sentido horario.','La resistencia compartida lleva I₁−I₂ en la referencia elegida.','Escribir las dos ecuaciones de malla y resolver el sistema lineal.',`Resultado: I₁=${n(I1)} A, I₂=${n(I2)} A, Icomún=${n(Ic)} A.`, `Potencias: fuentes ${n(Ps)} W, resistencias ${n(Pd)} W; diferencia ${n(Ps-Pd)} W.`],{digits,extra:tabular(['Rama','Corriente (A)'],[['Malla 1',n(I1)],['Malla 2',n(I2)],['Rama compartida',n(Ic)]])});
}
export function dcEquivalent(f,digits=3){const mode=f.mode;
 if(mode==='thevenin'){
  const V=number(f.Vth,'V Thévenin'),R=nonnegative(f.Rth,'R Thévenin'),L=positive(f.Rload,'Resistencia de carga');if(R+L===0)throw Error('Resistencia total cero.');const I=V/(R+L),U=I*L,In=R>0?V/R:null;
  return out(I,'A','I_carga = V_th / (R_th + R_carga)',[`Datos equivalentes de Thévenin ya obtenidos: Vth=${n(V)} V y Rth=${n(R)} Ω.`,`Corriente de carga I=${n(I)} A.`,`Tensión de carga U=${n(U)} V y potencia de carga P=${n(I*U)} W.`,In===null?'El equivalente de Norton requiere un Rth distinto de cero.':`Equivalente Norton: In=${n(In)} A, Rn=Rth=${n(R)} Ω.`],{digits,extra:tabular(['Magnitud','Resultado'],[['I carga',n(I)+' A'],['U carga',n(U)+' V'],['P carga',n(I*U)+' W'],['I Norton',In===null?'No definida':n(In)+' A']])});
 }
 const a=positive(f.a,'Resistencia A'),b=positive(f.b,'Resistencia B'),c=positive(f.c,'Resistencia C');let values,formula;
 if(mode==='estrella'){values=[a+b+a*b/c,b+c+b*c/a,a+c+a*c/b];formula='R_AB = R_A + R_B + R_A·R_B/R_C (análogamente)';}
 else if(mode==='triangulo'){formula='R_A=(R_AB·R_CA)/(R_AB+R_BC+R_CA)';
 values=[a*c/(a+b+c),a*b/(a+b+c),b*c/(a+b+c)];}
 else throw Error('Transformación desconocida.');
 return out(values.map(n).join(' / '),'Ω',formula,[`Interpretar las resistencias de origen como ${mode==='estrella'?'R_A,R_B,R_C':'R_AB,R_BC,R_CA'}.`,`Aplicar las identidades de conversión estrella-triángulo.`,`Valores de destino: ${values.map(n).join(' Ω; ')} Ω.`,`Las redes transformadas son equivalentes vistas desde los tres terminales; no sustituyen una topología arbitraria.`],{digits,extra:tabular(['Resistencia destino','Valor'],(mode==='estrella'?['R_AB','R_BC','R_CA']:['R_A','R_B','R_C']).map((s,i)=>[s,n(values[i])+' Ω']))});
}
