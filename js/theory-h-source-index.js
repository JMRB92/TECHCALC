/**
 * Contraste H + corrigenda I: referencias NO literales. Dos índices visualizados y una doble
 * página de muestra por bloque en los PDF de los volúmenes I y II.
 * Los documentos externos no se redistribuyen con TECHCALC.
 */
export const CAPITULOS_H={
 1:{vol:'I',inicio:9,muestra:'12–13',pdf:7,secundaria:'Teoría de lógica digital',pdfSec:1},
 2:{vol:'I',inicio:47,muestra:'50–51',pdf:26,secundaria:'Andalucía, digital1',pdfSec:13},
 3:{vol:'I',inicio:67,muestra:'70–71',pdf:36,secundaria:'Teoría de circuitos de corriente continua',pdfSec:1},
 4:{vol:'I',inicio:83,muestra:'88–89',pdf:45,secundaria:'Teoría de motores de corriente continua',pdfSec:1},
 5:{vol:'I',inicio:119,muestra:'122–123',pdf:62,secundaria:'Teoría de equilibrio de fases',pdfSec:1},
 6:{vol:'I',inicio:169,muestra:'172–173',pdf:87,secundaria:null,pdfSec:null},
 7:{vol:'II',inicio:11,muestra:'16–17',pdf:9,secundaria:null,pdfSec:null},
 8:{vol:'II',inicio:51,muestra:'60–61',pdf:31,secundaria:'Andalucía, hidráulica1',pdfSec:1},
 9:{vol:'II',inicio:91,muestra:'94–95',pdf:48,secundaria:'Teoría de ensayos y propiedades tecnológicas',pdfSec:1},
 10:{vol:'II',inicio:113,muestra:'116–117',pdf:59,secundaria:'Teoría de instalaciones eléctricas en vivienda',pdfSec:1},
 11:{vol:'II',inicio:125,muestra:'136–137',pdf:69,secundaria:'Teoría de sistemas automáticos',pdfSec:1},
 12:{vol:'II',inicio:156,muestra:'180–181',pdf:91,secundaria:'Teoría de máquinas térmicas',pdfSec:2},
 13:{vol:'II',inicio:195,muestra:'200–201',pdf:101,secundaria:'Teoría de corriente alterna',pdfSec:1}
};

// Tres problemas adicionales cotejados directamente en las páginas originales.
// No se reproducen dibujos ni enunciados literales protegidos.
export const EJEMPLOS_COTEJADOS_H={
 13:[{
  fuente:'Volumen II, p. 206–207 (PDF hoja 104), problema 5',
  asunto:'RLC serie con reactancia capacitiva, potencia y resonancia',
  datos:'Tensión eficaz 220 V, frecuencia 50 Hz, R=15 Ω, L=25 mH y C=200 µF.',
  desarrollo:'X_L=2π·50·0,025≈7,854 Ω; X_C=1/(2π·50·200·10⁻⁶)≈15,915 Ω. Z=15+j(X_L−X_C)≈15−j8,062 Ω, módulo ≈17,029 Ω y φ≈−28,26°. I≈220/17,029≈12,919 A. Frecuencia de resonancia f₀=1/(2π√(LC))≈71,176 Hz.',
  resultado:'Circuito capacitivo: φ≈−28,26°, I≈12,919 A, P≈2503,55 W, Q≈−1345,49 var; f₀≈71,18 Hz. El valor máximo de tensión es 220√2≈311,127 V.',
  advertencia:'No redondear prematuramente X_L y X_C al calcular potencia y fase. La potencia reactiva es negativa porque X_C>X_L.'
 },{

  fuente:'Volumen II, p. 214–215 (PDF hoja 108), problema 9',
  asunto:'Circuito monofásico con rama R y rama RL, condensador en serie',
  datos:'Amperímetro I_R=10 A, R=10 Ω; otra rama R=5 Ω y X_L=5√3 Ω; X_C=10/√3 Ω en serie con el paralelo.',
  desarrollo:'U_AB=10·10=100 V. Z_RL=5+j5√3=10∠60° Ω, por lo que I_RL=10∠−60° A. La corriente total I_T=10+10∠−60°=15−j5√3=10√3∠−30° A. U_CA=I_T·(−j10/√3)=−50−j50√3 V. U_total=U_AB+U_CA=50−j50√3=100∠−60° V.',
  resultado:'Intensidad total 10√3≈17,3205 A, tensión del generador 100 V, potencia activa 1500 W y reactiva −500√3≈−866,03 var (capacitiva).',
  advertencia:'El signo de Q es negativo: el circuito global es capacitivo. No confundir la reactancia del condensador en serie con la rama RL del paralelo.'
 }],

 3:[{
  fuente:'Volumen I, p. 78–79 (PDF hoja 40), problema 4',
  asunto:'Ley de Ohm generalizada: circuito cerrado con tres generadores',
  datos:'Fuentes firmadas −24 V, +36 V y +12 V; resistencias totales 5+3+1+6+4+2+2+1=24 Ω.',
  desarrollo:'Intensidad de malla I=(−24+36+12)/24=1 A. Diferencias de potencial originales: U_AD=33 V, U_CG=1 V y U_FA=−43 V.',
  resultado:'I=1 A; U_AD=33 V; U_CG=1 V; U_FA=−43 V (U_AF=43 V).',
  advertencia:'El sentido y signo de cada fuente y de cada diferencia de potencial dependen del recorrido elegido.'
 },{
  fuente:'Volumen I, p. 79–81 (PDF hojas 40–41), problema 5',
  asunto:'Dos mallas acopladas: corrientes y potencias de las fuentes',
  datos:'Ecuaciones de las mallas del original: 10 I_A−5 I_B=36 V y −5 I_A+8 I_B=6 V.',
  desarrollo:'Determinante 10·8−5²=55; I_A=318/55≈5,7818 A, I_B=240/55≈4,3636 A. Corriente en rama común I_2=78/55≈1,4182 A; U_AB=5·I_2=78/11≈7,0909 V.',
  resultado:'I_A≈5,782 A, I_B≈4,364 A; rama común≈1,418 A; U_AB≈7,091 V.',
  advertencia:'Los valores 5,78, 4,36, 1,42 y 7,1 de la resolución están redondeados; no deben emplearse como exactos en verificaciones de potencia.'
 }],
 5:[{
  fuente:'Volumen I, p. 148–149 (PDF hoja 75), problema 13',
  asunto:'Diagrama eutéctico desde cinco curvas de enfriamiento',
  datos:'Metales puros A y B con puntos de fusión 625 °C y 500 °C; eutéctico a 300 °C y composición 40 % A–60 % B. Puntos adicionales de líquidus: 70 % A a 430 °C y 20 % A a 380 °C.',
  desarrollo:'El líquidus se obtiene uniendo (100 % A, 625 °C), (70 % A, 430 °C) y (40 % A, 300 °C) en la rama rica en A; la otra rama une (40 % A, 300 °C), (20 % A, 380 °C) y (0 % A, 500 °C). La isoterma eutéctica está en 300 °C. Justo por encima de esa isoterma, a composición 70 % A, la regla de la palanca entre sólido A puro (100 % A) y líquido eutéctico (40 % A) da un 50 % de líquido.',
  resultado:'Punto eutéctico: 300 °C y 40 % A. A 70 % A y 300 °C por encima de la isoterma: fracción líquida (100−70)/(100−40)=0,5.',
  advertencia:'La regla de la palanca se aplica al límite superior de la transformación eutéctica; exactamente sobre la isoterma hay transformación y debe distinguirse el estado antes/después.'
 },{

  fuente:'Volumen I, p. 126 (PDF hoja 64), problema 3',
  asunto:'Regla de la palanca: porcentaje de líquido',
  datos:'A 850 °C: líquido 53 % A, sólido 63,5 % A, composición global 60 % A.',
  desarrollo:'Fracción líquida = (63,5−60)/(63,5−53) = 1/3.',
  resultado:'33,33 % líquido y 66,67 % sólido.',
  advertencia:'Composiciones de fases y proporciones másicas no son la misma magnitud.'
 }],
 7:[{
  fuente:'Volumen II, p. 16 (PDF hoja 9), problema 2',
  asunto:'Poleas coaxiales: equilibrio de momentos y radios mínimos',
  datos:'Rueda pequeña 0,10 m con fuerza 400 N; rueda grande 0,20 m con fuerza 300 N. Dos modificaciones: elevar 900 N sobre rueda pequeña, o elevar 1200 N cambiando el radio pequeño.',
  desarrollo:'Momentos iniciales 400·0,10=40 N·m y 300·0,20=60 N·m: domina el momento de la rueda grande. Para elevar 900 N se requiere r_grande>900·0,10/300=0,30 m. Con carga 1200 N y r_grande=0,20 m se requiere r_pequeño<300·0,20/1200=0,05 m.',
  resultado:'Sentido de giro contrario al producido por la rueda pequeña; radio grande >0,30 m o pequeño <0,05 m, según el caso.',
  advertencia:'Las desigualdades estrictas garantizan el inicio del giro en el sentido buscado; la igualdad únicamente establece equilibrio ideal.'
 }],
 12:[{
  fuente:'Volumen II, p. 188 (PDF hoja 95), problema 5',
  asunto:'Tres ciclos frigoríficos frente al límite de Carnot',
  datos:'Entre 280 K y 290 K (COP reversible 28). Ciclo 1: Q_frío=2000 kJ, trabajo=500 kJ; ciclo 2: Q_caliente=4142,86 kJ, Q_frío=4000 kJ; ciclo 3: Q_caliente=4100 kJ, trabajo=100 kJ.',
  desarrollo:'Ciclo 1: COP=2000/500=4, posible irreversible. Ciclo 2: trabajo=142,86 kJ y COP≈28 (reversible dentro del redondeo de la tabla). Ciclo 3: Q_frío=4000 kJ, COP=4000/100=40 >28.',
  resultado:'Ciclo 1 irreversible, ciclo 2 reversible dentro del redondeo, ciclo 3 imposible para esas temperaturas.',
  advertencia:'El valor 4142,86 kJ está redondeado: COP calculado con todos sus decimales rebasa ligeramente 28; interpretar la tabla según su precisión original.'
 },{
  fuente:'Volumen II, p. 189 (PDF hoja 95), problema 6',
  asunto:'Congelación de 300 g y verificación de coherencia del ciclo',
  datos:'Agua de 19 °C a hielo de −18 °C: m=300 g, c_agua=1 cal/(g·°C), L_fusión=80 cal/g, c_hielo=0,5 cal/(g·°C). En el diagrama Q_frío=463,98 J, Q_caliente=536,70 J por ciclo y duración total de 28 min.',
  desarrollo:'Calor a extraer: 5700+24000+2700=32400 cal=135432 J. Trabajo por ciclo=536,70−463,98=72,72 J; unos 291,89 ciclos; potencia media teórica≈12,635 W.',
  resultado:'Los números del diagrama implican COP≈6,380, pero Carnot a −18 °C y 23 °C limita COP≤6,223: el ciclo representado no es físicamente posible bajo esas hipótesis.',
  advertencia:'No usar la potencia de 12,635 W como predicción física válida sin corregir la incoherencia termodinámica del material original.'
 },{
  fuente:'Volumen II, p. 190-191 (PDF hoja 96), problema 7',
  asunto:'Refrigeración por cambio de fase y balance del compresor',
  datos:'Refrigerante 120 g; condensador a 40 °C con L_v=8 cal/g; evaporador a −5 °C con L_v=5,6 cal/g; calidad de vapor del 20 % a la entrada y del 75 % a la salida del evaporador.',
  desarrollo:'Q_caliente=120·8=960 cal=4012,8 J. En el evaporador se evapora (0,75−0,20)·120=66 g: Q_frío=66·5,6=369,6 cal=1544,928 J. Trabajo=Q_caliente−Q_frío=2467,872 J.',
  resultado:'Trabajo de compresión ≈2467,87 J por ciclo en el balance simplificado del original.',
  advertencia:'Balance energético idealizado del esquema; la descripción del expansor no representa un proceso reversible.'
 },{
  fuente:'Volumen II, p. 186 (PDF hoja 94), problema 3',
  asunto:'Bomba de calor doméstica: COP ideal y potencia real',
  datos:'Exterior 8 °C; interior 22 °C; calor necesario 6000 MJ al día; COP real igual al 25 % del reversible.',
  desarrollo:'Temperaturas 281,15 K y 295,15 K. COP reversible de bomba = 295,15/(295,15−281,15) = 21,08214. COP real = 5,27054. Calor útil medio = 6000·10⁶/86400 = 69444,44 W. Potencia absorbida = 69444,44/5,27054 ≈ 13175,97 W.',
  resultado:'Potencia eléctrica ≈13,176 kW y calor extraído del exterior ≈56,268 kW.',
  advertencia:'La resolución impresa obtiene aproximadamente 13177,31 W porque redondea COP a 5,27 antes de dividir. Es una diferencia de redondeo, no de modelo; no se confunde COP de bomba con COP frigorífico.'
 }],
 11:[{
  fuente:'Volumen II, p. 136 (PDF hoja 69), problema 9',
  asunto:'Routh: fila completa de ceros',
  datos:'Polinomio s³+2s²−s−2.',
  desarrollo:'Factorización (s+2)(s−1)(s+1); raíces −2, −1 y +1.',
  resultado:'No estable: una raíz está en el semiplano real positivo.',
  advertencia:'Una fila nula requiere el caso especial de Routh; no dividir por cero.'
 },{
  fuente:'Volumen II, p. 136 (PDF hoja 69), problema 8',
  asunto:'Routh: cero en el primer elemento de una fila',
  datos:'Polinomio s³−5s+1.',
  desarrollo:'La función cambia de signo entre 0 y 1 y entre 2 y 3; existen dos raíces positivas.',
  resultado:'No estable asintóticamente.',
  advertencia:'El método necesita una perturbación ε>0 y el límite ε→0⁺.'
 }]
};
const safe=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const sourceNoticeH=id=>{
 const s=CAPITULOS_H[id];if(!s)return '';
 const casos=(EJEMPLOS_COTEJADOS_H[id]||[]).map(e=>`<li><strong>${safe(e.asunto)}</strong> (${safe(e.fuente)}). <span>${safe(e.datos)}</span> <span>${safe(e.desarrollo)}</span> <strong>${safe(e.resultado)}</strong> <span class="small subtle">${safe(e.advertencia)}</span></li>`).join('');
 const ejemplos=casos?`<section class="panel" aria-label="Ejemplos originales cotejados"><h3>Ejemplos numéricos comprobados con los originales</h3><ul class="theory-sources">${casos}</ul></section>`:'';
 return `<section class="source-h" aria-label="Trazabilidad documental del bloque ${id}"><h3>Contraste documental actualizado (incremento I)</h3><p><strong>Libro escaneado, volumen ${s.vol}:</strong> el índice sitúa el capítulo en la página impresa ${s.inicio}; la hoja ${s.pdf} del PDF digitalizado contiene las páginas impresas ${s.muestra}.</p>${s.secundaria?`<p><strong>Documento de apoyo:</strong> ${s.secundaria}, página ${s.pdfSec} del PDF, con terminología relacionada localizada en el texto.</p>`:''}<p class="small subtle"><strong>Alcance:</strong> revisión de índice, anclas documentales y correspondencia PDF/impreso corregida en I. Se han inventariado técnicamente las 216 hojas; ello NO acredita la lectura científica de todos los problemas ni que cada ejemplo aparezca literalmente en esas páginas. La verificación matemática de los 68 ejemplos se documenta por separado.</p></section>${ejemplos}`;
};
