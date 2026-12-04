// Formato pedagógico de los despejes. Nunca deducir simbología inspeccionando fn.toString():
// las fórmulas explícitas se definen en los modelos o en el catálogo contrastado.
// Si una relación no está documentada, indicarlo en vez de inventar una fórmula.
import {esc} from './view.js';
const fmt=x=>typeof x==='number'?String(Number(x.toPrecision(10))):String(x);
const fmtUnit=(x,unit)=>fmt(x)+(unit&&unit!=='adimensional'&&unit!=='entero'&&unit!=='texto'&&unit!=='bits'?' '+unit:'');
const join=xs=>xs.join(' · ')||'1';
const expressions=(factor,groups,denom=[])=>join(groups)+(factor===1?'':' = '+fmt(factor))+(denom.length?' / '+join(denom):'');
export function multiplyExplanation(a,b,c){
 return [
  {out:c,need:[a,b],edu:{law:c+' = '+a+' · '+b,isolated:c+' = '+a+' · '+b,expr:a+' * '+b}},
  {out:a,need:[c,b],edu:{law:c+' = '+a+' · '+b,isolated:a+' = '+c+' / '+b,expr:c+' / '+b}},
  {out:b,need:[c,a],edu:{law:c+' = '+a+' · '+b,isolated:b+' = '+c+' / '+a,expr:c+' / '+a}}
 ];
}
export function balanceExplanation(left,right,factor){
 const law=join(left)+' = '+(factor!==1?fmt(factor)+' · ':'')+join(right);
 return [
  ...left.map(out=>({
   out,edu:{law,isolated:out+' = '+(factor!==1?fmt(factor)+' · ':'')+join(right)+(left.length>1?' / ('+join(left.filter(k=>k!==out))+')':''),
    expr:(factor!==1?fmt(factor)+' * ':'')+right.join(' * ')+(left.length>1?' / ('+left.filter(k=>k!==out).join(' * ')+')':'')}
  })),
  ...right.map(out=>({
   out,edu:{law,isolated:out+' = '+join(left)+' / ('+(factor!==1?fmt(factor)+' · ':'')+join(right.filter(k=>k!==out))+')',
    expr:left.join(' * ')+' / ('+ (factor!==1?fmt(factor)+' * ':'')+(right.filter(k=>k!==out).join(' * ')||'1')+')'}
  }))
 ];
}
// Fórmulas didácticas expresamente vinculadas a la variable y datos de cada ecuación.
// La ley y el despeje son independientes: no se confunde el modelo físico con el resultado elegido.
const CURATED={
 'cilindro8|A|D': ['A = π · D² / 4','A = π · D² / 4','π * D ^ 2 / 4'],
 'cilindro8|D|A': ['A = π · D² / 4','D = √(4 · A / π)','√(4 * A / π)'],
 'cilindro8|Ar|A,d': ['Ar = A − π · d² / 4','Ar = A − π · d² / 4','A - π * d ^ 2 / 4'],
 'cilindro8|Fadv|p,A,back,Ar,spring,eta':['F_avance = η · (0,1 · p · A − 0,1 · p_retorno · Ar − F_muelle)','F_avance = η · (0,1 · p · A − 0,1 · p_retorno · Ar − F_muelle)','eta * (0.1 * p * A - 0.1 * back * Ar - spring)'],
 'cilindro8|A|Fadv,p,back,d,spring,eta':['F_avance = η · [0,1 · p · A − 0,1 · p_retorno · (A − πd²/4) − F_muelle]','A = [F_avance/η + F_muelle − 0,1 · p_retorno · πd²/4] / [0,1 · (p − p_retorno)]','(Fadv / eta + spring - 0.1 * back * π * d ^ 2 / 4) / (0.1 * (p - back))'],
 'cilindro8|A|Fadv,p,back,spring,eta':['F_avance = η · (0,1 · p · A − F_muelle) [sin contrapresión]','A = (F_avance/η + F_muelle) / (0,1 · p)','(Fadv / eta + spring) / (0.1 * p)'],
 'cilindro8|p|Fadv,A,back,Ar,spring,eta':['F_avance = η · (0,1 · p · A − 0,1 · p_retorno · Ar − F_muelle)','p = [F_avance/η + 0,1 · p_retorno · Ar + F_muelle] / (0,1 · A)','(Fadv / eta + 0.1 * back * Ar + spring) / (0.1 * A)'],
 'gas8|p2|p1,V1,T2,V2,T1':['p₁·V₁/T₁ = p₂·V₂/T₂','p₂ = p₁·V₁·T₂/(V₂·T₁)','p1 * V1 * T2 / (V2 * T1)'],
 'potencia|P|M,n':['P = 2·π·M·n/60','P = 2·π·M·n/60','2 * π * M * n / 60'],
 'potencia|M|P,n':['P = 2·π·M·n/60','M = 60·P/(2·π·n)','60 * P / (2 * π * n)'],
 'potencia|n|P,M':['P = 2·π·M·n/60','n = 60·P/(2·π·M)','60 * P / (2 * π * M)'],
 'raices4|D|a,b,c':['D = b² − 4·a·c','D = b² − 4·a·c','b ^ 2 - 4 * a * c'],
 'onda13|omega|f':['ω = 2·π·f','ω = 2·π·f','2 * π * f'],
 'onda13|T|f':['T = 1/f','T = 1/f','1 / f'],
 'onda13|Vrms|Vmax':['V_ef = V_máx/√2','V_ef = V_máx/√2','Vmax / √2'],
 'motor12|Vd|N,D,stroke':['V_d = N·π·D²·carrera/4000','V_d = N·π·D²·carrera/4000','N * π * D ^ 2 * stroke / 4000'],
 'carnot12|eta|Th,Tc':['η = 1 − T_frío/T_caliente','η = 1 − T_frío/T_caliente','1 - Tc / Th'],
 'carnot12|Tc|Th,eta':['η = 1 − T_frío/T_caliente','T_frío = T_caliente·(1 − η)','Th * (1 - eta)'],
 'carnot12|Th|Tc,eta':['η = 1 − T_frío/T_caliente','T_caliente = T_frío/(1 − η)','Tc / (1 - eta)'],
 'ohm3|I2|I':['I² = I · I','I² = I²','I ^ 2'],
 'trifasica13|S|U,I':['S = √3 · U_L · I_L','S = √3 · U_L · I_L','√3 * U * I'],
 'trifasica13|Q|S,P':['S² = P² + Q²','Q = √(S² − P²)','√(S ^ 2 - P ^ 2)'],
 'trifasica13|S|P,Q':['S² = P² + Q²','S = √(P² + Q²)','√(P ^ 2 + Q ^ 2)'],
 'caida10|pct|drop,U':['caída (%) = 100 · ΔU/U','caída (%) = 100 · ΔU/U','100 * drop / U'],
 'seccion10|pct|drop,U':['caída (%) = 100 · ΔU/U','caída (%) = 100 · ΔU/U','100 * drop / U'],
 'primera12|dU|Q,W':['ΔU = Q − W','ΔU = Q − W','Q - W'],
 'primera12|Q|W,dU':['ΔU = Q − W','Q = ΔU + W','dU + W'],
 'primera12|W|Q,dU':['ΔU = Q − W','W = Q − ΔU','Q - dU'],
 'traccion9|A|d':['A = π·d²/4','A = π·d²/4','π * d ^ 2 / 4'],
 'dimension9|d|A':['A = π·d²/4','d = √(4·A/π)','√(4 * A / π)'],
 'resistencias3|Req|R1,R2,R3':['R_eq = R₁ + R₂ + R₃','R_eq = R₁ + R₂ + R₃','R1 + R2 + R3']
};
const subst=(expression,inputs)=>{
 let line=expression;
 for(const [key,value] of Object.entries(inputs).sort((a,b)=>b[0].length-a[0].length)){
  line=line.replace(new RegExp('(?<![A-Za-z0-9_])'+key+'(?![A-Za-z0-9_])','g'),'('+fmt(value)+')');
 }
 return line.replace(/π/g,fmt(Math.PI)).replace(/√3/g,'√(3)').replace(/√2/g,'√(2)');
};
const resultHeader=(out,s)=>s.vars[out]?.[0]??out;
export function buildTeachingStep({toolId,rule,knownBefore,value,schema}){
 const inputs=Object.fromEntries(rule.need.map(k=>[k,knownBefore[k]]));
 const out=rule.out,signature=toolId+'|'+out+'|'+rule.need.join(',');
 const curated=CURATED[signature],law=rule.edu?.law??curated?.[0]??null;
 const isolated=rule.edu?.isolated??curated?.[1]??null;
 const expression=rule.edu?.expr??curated?.[2]??null;
 const description=resultHeader(out,schema),units=schema.vars[out]?.[1]??'';
 return {
  output:out,description,unit:units,inputs,
  law:law||'Relación del modelo «'+schema.title+'» (expresión simbólica todavía no documentada)',
  isolated:isolated||'La operación inversa no está expresada simbólicamente en esta modalidad.',
  substitution:expression?out+' = '+subst(expression,inputs):
    out+' = f('+rule.need.map(k=>k+' = '+fmt(knownBefore[k])).join('; ')+')',
  calculation:out+' = '+fmtUnit(value,units),
  verified:typeof value==='number'&&Number.isFinite(value),
  hasSymbolicFormula:Boolean(law&&isolated&&expression)
 };
}
export function renderTeaching(steps,schema){
 if(!steps?.length)return '';
 return '<section class="pedagogy" aria-label="Desarrollo matemático guiado"><h3>Desarrollo matemático guiado</h3>'+
 '<p class="small subtle">Cada paso muestra la ley, el despeje y la sustitución. Los resultados se expresan en las unidades del modelo. Las relaciones sin expresión documentada se identifican explícitamente.</p>'+
 steps.map((e,i)=>
 '<article class="pedagogy-step"><div class="pedagogy-step-head"><span class="pedagogy-number">'+(i+1)+'</span><strong>'+esc(e.description)+'</strong></div>'+
 '<div class="pedagogy-detail"><span>1 · Fórmula general</span><code>'+esc(e.law)+'</code></div>'+
 '<div class="pedagogy-detail"><span>2 · Despeje de la incógnita</span><code>'+esc(e.isolated)+'</code></div>'+
 '<div class="pedagogy-detail"><span>3 · Sustitución de datos</span><code>'+esc(e.substitution)+'</code></div>'+
 '<div class="pedagogy-detail pedagogy-answer"><span>4 · Operación y resultado</span><code>'+esc(e.calculation)+'</code></div>'+
 (e.hasSymbolicFormula?'':'<p class="small subtle">Fórmula simbólica pendiente de documentar para esta operación: se ha aplicado el modelo programado sin inventar un despeje.</p>')+
 '</article>').join('')+
 '<p class="small subtle">Comprobación: las magnitudes deducidas han superado los límites y relaciones del solucionador. Esto no sustituye la comprobación de las hipótesis físicas del problema.</p></section>';
}
