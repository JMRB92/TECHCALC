import {number,positive,nonnegative,tabular,out} from './advanced-common.js';
const n=x=>Number(x.toPrecision(9)).toString();
export function motorElectrical(f,digits=3){const kind=f.kind,U=positive(f.U,'La tensión U (V)'),I=positive(f.I,'La corriente de línea (A)'),Ra=positive(f.Ra,'La resistencia de inducido (Ω)'),Rs=kind==='serie'?positive(f.Rs,'La resistencia serie (Ω)'):0,brush=nonnegative(f.brush,'Caída de escobillas (V)');
 let Ia,If=0,IfExternal=0;
 if(kind==='derivacion'){const Rf=positive(f.Rf,'Resistencia de excitación (Ω)');If=U/Rf;Ia=I-If;if(Ia<=0)throw Error('La intensidad de línea debe superar la intensidad de excitación U/Rf.');}
 else if(kind==='serie'){Ia=I;If=I;if(Rs<=0)throw Error('En este modelo serie indica una resistencia serie positiva.');}
 else if(kind==='independiente'){Ia=I;IfExternal=nonnegative(f.If,'Corriente de campo separado (A)');If=IfExternal;}
 else throw Error('Selecciona una excitación válida.');
 const Rarm=Ra+(kind==='serie'?Rs:0),E=U-brush-Ia*Rarm;if(E<=0)throw Error('Fuerza contraelectromotriz no positiva: datos incompatibles con el motor en régimen de giro de este modelo.');
 const PcuArm=Ia*Ia*Rarm,Pexc=kind==='derivacion'?U*If:kind==='serie'?0:NaN;const Pem=E*Ia;
 return out(E,'V','E = U − I_a·R_serie_inducido − U_escobillas',[
 `Excitación: ${kind}; distinguir I_línea, I_inducido e I_excitación.`,kind==='derivacion'?`I_excitación=U/R_f=${n(If)} A; I_inducido=I_línea−I_excitación=${n(Ia)} A.`:kind==='serie'?`En el motor serie I_inducido=I_línea=${n(Ia)} A.`:`Excitación independiente: I_inducido=${n(Ia)} A; la fuente de campo no forma parte de U·I del inducido.`,
 `Resistencia recorrida por el inducido: ${n(Rarm)} Ω.`, `F.c.e.m. = ${n(U)}−${n(brush)}−${n(Ia)}·${n(Rarm)} = ${n(E)} V.`,
 `Potencia electromagnética convertida E·I_a=${n(Pem)} W; pérdidas del inducido=${n(PcuArm)} W.`,
 'La potencia de eje no se puede deducir sin conocer las pérdidas mecánicas y adicionales.'
 ],{digits,extra:tabular(['Magnitud','Resultado'],[['I línea',n(I)+' A'],['I inducido',n(Ia)+' A'],['I excitación',n(If)+' A'],['F.c.e.m.',n(E)+' V'],['Potencia convertida',n(Pem)+' W'],['Pérdidas de cobre del inducido',n(PcuArm)+' W']]),warning:kind==='independiente'?'El consumo de la fuente independiente del campo debe añadirse para calcular el rendimiento global.':''});
}
export function motorStart(f,digits=3){const U=positive(f.U,'Tensión'),R=positive(f.R,'Resistencia interna total'),maxI=positive(f.maxI,'Corriente máxima de arranque'),brush=nonnegative(f.brush,'Caída de escobillas');
 if(brush>=U)throw Error('La caída de escobillas no puede igualar o superar la tensión de alimentación.');
 const req=(U-brush)/maxI,Rext=Math.max(0,req-R),Ireal=(U-brush)/(R+Rext),Ibare=(U-brush)/R;
 return out(Rext,'Ω','R_externa ≥ (U − U_escobillas)/I_límite − R_interna',[`En el instante inicial del motor de CC se toma E≈0 V.`,`Sin resistencia añadida: I_arranque=${n(Ibare)} A.`,`La resistencia total mínima necesaria es ${n(req)} Ω.`,`La resistencia adicional elegida es ${n(Rext)} Ω y deja la corriente de arranque en ${n(Ireal)} A.`,`Para una instalación real se deben calcular capacidad térmica, secuencia de arranque y protección.`],{digits});
}
export function motorPower(f,digits=3){const U=positive(f.U,'Tensión'),I=positive(f.I,'Corriente'),M=nonnegative(f.M,'Par útil'),speed=positive(f.n,'Velocidad (rpm)'),other=nonnegative(f.Pfield,'Potencia adicional de excitación (W)'),input=U*I+other,Pshaft=2*Math.PI*speed*M/60,eta=Pshaft/input;
 if(eta>1+1e-10)throw Error('Potencia mecánica superior a potencia absorbida. Revisa los datos.');
 return out(100*eta,'%', 'P_útil = 2π·n·M/60; η = P_útil / P_absorbida',[
 'Calcular velocidad angular: ω = 2π·n/60.',`Potencia de eje ${n(Pshaft)} W.`, `Potencia absorbida total ${n(input)} W (incluye ${n(other)} W de alimentación separada si procede).`, `Pérdidas globales deducidas=${n(input-Pshaft)} W.`,`Rendimiento global=${n(100*eta)} %. El reparto de pérdidas no puede deducirse de estos datos.`
 ],{digits,extra:tabular(['Magnitud','Resultado'],[['P eje',n(Pshaft)+' W'],['P absorbida',n(input)+' W'],['Pérdidas',n(input-Pshaft)+' W'],['Rendimiento',n(100*eta)+' %']])});
}
export function motorEquilibrium(f,digits=3){const M0=number(f.M0,'Par motor a n=0'),km=number(f.km,'Pendiente del par motor'),L0=number(f.L0,'Par resistente a n=0'),kl=number(f.kl,'Pendiente del par resistente');
 // M_motor=M0 - km*n, M_res=L0 + kl*n
 const denom=km+kl,delta=M0-L0;
 if(Math.abs(denom)<1e-12)throw Error('Las rectas tienen pendientes coincidentes: no existe un equilibrio aislado.');
 const neq=delta/denom,stable=denom>0,starts=delta>0,valid=neq>=0;
 const result=`${n(neq)} rpm · ${stable?'estable':'inestable'}`;
 return out(result,'equilibrio','M_motor(n)=M₀−k_m·n; M_res(n)=M_r0+k_r·n',[
 `Par motor M(n)=${n(M0)}−(${n(km)})·n; par resistente M_r(n)=${n(L0)}+(${n(kl)})·n.`,
 `Igualar pares: (${n(denom)})n = ${n(delta)}; n_eq=${n(neq)} rpm.`,
 `En equilibrio, d(M_motor−M_res)/dn = ${n(-denom)}: ${stable?'estable para una perturbación local con inercia positiva':'inestable para una perturbación local con inercia positiva'}.`,
 `Arranque desde reposo con el par supuesto: ${starts?'par acelerador positivo, puede arrancar idealmente':'no hay par acelerador positivo inicial'}.`,
 valid?'El punto de equilibrio pertenece al intervalo de velocidad no negativa.':'Velocidad negativa: equilibrio fuera del dominio n≥0.'
 ],{digits,warning:!valid?'El equilibrio obtenido no representa funcionamiento motriz con velocidad no negativa.':'',extra:tabular(['Criterio','Resultado'],[['Velocidad de equilibrio',n(neq)+' rpm'],['Estabilidad local',stable?'Estable':'Inestable'],['Arranque ideal',starts?'Sí':'No'],['Dominio físico n≥0',valid?'Cumple':'No cumple']])});
}
/** Solución normalizada y estable. El cálculo tradicional b*b - 4*a*c
 * puede desbordar a Infinity o NaN incluso cuando las raíces son pequeñas. */
export function motorQuadratic(f,digits=3){
 const a=number(f.a,'Coeficiente a'),b=number(f.b,'Coeficiente b'),c=number(f.c,'Coeficiente c');
 if(a===0)throw Error('El coeficiente cuadrático a debe ser distinto de cero.');
 const scale=Math.max(Math.abs(a),Math.abs(b),Math.abs(c));
 const A=a/scale,B=b/scale,C=c/scale;
 if(A===0)throw Error('Ecuación mal condicionada: la escala de los coeficientes hace inestable el cálculo.');
 const D=B*B-4*A*C;
 if(!Number.isFinite(D)||D<0)throw Error('No hay raíces reales finitas para los coeficientes introducidos.');
 const root=Math.sqrt(D);
 const stableQ=-.5*(B+(B>=0?root:-root));
 let roots=stableQ!==0?[stableQ/A,C/stableQ]:[-B/(2*A),-B/(2*A)];
 if(roots.some(v=>!Number.isFinite(v)))throw Error('Las raíces no son finitas; revisa la escala de los coeficientes.');
 roots.sort((x,y)=>x-y);
 const lo=nonnegative(f.minI,'Corriente mínima'),hi=positive(f.maxI,'Corriente máxima');if(lo>hi)throw Error('La corriente mínima no puede superar la máxima.');
 const allowed=roots.filter(x=>x>=lo-1e-10&&x<=hi+1e-10);
 const normalizedResidual=x=>Math.abs((A*x+B)*x+C);
 return out(roots.map(n).join(' / '),'A',`a·I² + b·I + c = 0; Δ = b² − 4ac`,[
 `El polinomio se normaliza por su coeficiente de mayor valor absoluto para evitar desbordamiento.`,
 `Discriminante normalizado Δ = ${n(D)}.`,`Raíces matemáticas: ${roots.map(n).join(' A y ')} A.`,
 `En el intervalo de corrientes declarado [${n(lo)}, ${n(hi)}] A aparecen ${allowed.length} soluciones: ${allowed.map(n).join('; ')||'ninguna'}.`,
 `Residuos normalizados de ambas raíces: ${roots.map(x=>n(normalizedResidual(x))).join(' y ')}.`,
 'Cumplir un intervalo de intensidad no certifica que una raíz represente un punto de funcionamiento estable: deben comprobarse el modelo eléctrico y el mecánico.'
 ],{digits,extra:tabular(['Raíz','Dentro del intervalo declarado'],roots.map(r=>[n(r)+' A',allowed.includes(r)?'Sí':'No']))});
}
