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
 5:[{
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
