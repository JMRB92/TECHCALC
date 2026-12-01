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
export const sourceNoticeH=id=>{
 const s=CAPITULOS_H[id];if(!s)return '';
 return `<section class="source-h" aria-label="Trazabilidad documental del bloque ${id}"><h3>Contraste documental actualizado (incremento I)</h3><p><strong>Libro escaneado, volumen ${s.vol}:</strong> el índice sitúa el capítulo en la página impresa ${s.inicio}; la hoja ${s.pdf} del PDF digitalizado contiene las páginas impresas ${s.muestra}.</p>${s.secundaria?`<p><strong>Documento de apoyo:</strong> ${s.secundaria}, página ${s.pdfSec} del PDF, con terminología relacionada localizada en el texto.</p>`:''}<p class="small subtle"><strong>Alcance:</strong> revisión de índice, anclas documentales y correspondencia PDF/impreso corregida en I. Se han inventariado técnicamente las 216 hojas; ello NO acredita la lectura científica de todos los problemas ni que cada ejemplo aparezca literalmente en esas páginas. La verificación matemática de los 68 ejemplos se documenta por separado.</p></section>`;
};
