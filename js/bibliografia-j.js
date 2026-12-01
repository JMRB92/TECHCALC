// Incremento J. Fuentes temáticas de consulta para los 68 apartados.
// La edición y la autoría del libro se verificaron visualmente en las portadas en L.
// Ninguna de las 68 referencias acredita transcripción literal individual del ejemplo.
export const BIBLIO_J={
 1:{fuente:'Rubén G. Castaño y José Ramón F. Morán, Problemas de tecnología industrial (CIM Ediciones), vol. I, capítulo de electrónica digital básica',estado:'Cotejo por capítulo, sin página literal comprobada para cada ejemplo'},
 2:{fuente:'Rubén G. Castaño y José Ramón F. Morán, Problemas de tecnología industrial (CIM Ediciones), vol. I, circuitos combinacionales',estado:'Contraste de funciones lógicas; citas individuales por verificar'},
 3:{fuente:'OpenStax, University Physics 2, §9.4 (ley de Ohm)',url:'https://openstax.org/books/university-physics-volume-2/pages/9-4-ohms-law',estado:'Referencia conceptual general; no corresponde a una transcripción'},
 4:{fuente:'Rubén G. Castaño y José Ramón F. Morán, Problemas de tecnología industrial (CIM Ediciones), vol. I, motores de corriente continua',estado:'Contrastado un caso de 105 V, otros ejemplos pendientes'},
 5:{fuente:'Rubén G. Castaño y José Ramón F. Morán, Problemas de tecnología industrial (CIM Ediciones), vol. I, diagramas de fases',estado:'Contrastada tabla de líquidus/sólidus, otros ejemplos pendientes'},
 6:{fuente:'Rubén G. Castaño y José Ramón F. Morán, Problemas de tecnología industrial (CIM Ediciones), vol. I, tratamientos térmicos',estado:'Contrastada una fila de curva TTT, otros ejemplos pendientes'},
 7:{fuente:'OpenStax, University Physics 1, §10 (torque)',url:'https://openstax.org/books/university-physics-volume-1/pages/10-key-equations',estado:'Referencia conceptual de par; el problema de poleas se coteja con el volumen II'},
 8:{fuente:'OpenStax, University Physics 1, §14.3 (principio de Pascal)',url:'https://openstax.org/books/university-physics-volume-1/pages/14-3-pascals-principle-and-hydraulics',estado:'Referencia de fluidos; neumática contrastada con libro II'},
 9:{fuente:'OpenStax, University Physics 1, §12.3 (elasticidad)',url:'https://openstax.org/books/university-physics-volume-1/pages/12-3-stress-strain-and-elastic-modulus',estado:'Referencia de módulo elástico; un problema original contrastado'},
 10:{fuente:'Rubén G. Castaño y José Ramón F. Morán, Problemas de tecnología industrial (CIM Ediciones), vol. II, instalaciones eléctricas',estado:'Esquemas didácticos históricos, no instrucciones para realizar instalaciones'},
 11:{fuente:'Rubén G. Castaño y José Ramón F. Morán, Problemas de tecnología industrial (CIM Ediciones), vol. II, sistemas de control',estado:'Contrastado un caso de Routh; resto pendiente'},
 12:{fuente:'OpenStax, University Physics 2, §4.2 (máquinas térmicas)',url:'https://openstax.org/books/university-physics-volume-2/pages/4-2-heat-engines',estado:'Referencia general termodinámica; caso de freno de Prony contrastado con libro II'},
 13:{fuente:'OpenStax, University Physics 2, §15.4 (potencia en CA)',url:'https://openstax.org/books/university-physics-volume-2/pages/15-4-power-in-an-ac-circuit',estado:'Referencia general; R=10 Ω, 220 V y 4.840 W cotejados con original'}
};
// Texto de procedencia insertado en las 68 fichas, sin salir del mismo tema.
export function bibliografiaTemaJ(blockId,apartado){
 const entry=BIBLIO_J[blockId];if(!entry)return '';
 const link=entry.url?`<a href="${entry.url}" target="_blank" rel="noopener noreferrer">${entry.fuente}</a>`:entry.fuente;
 return `<aside class="theory-biblio-j" aria-label="Bibliografía de apoyo del apartado ${apartado+1}"><strong>Referencia de contraste:</strong> ${link}. <small>${entry.estado}. Fuente temática de apoyo; el ejemplo es una elaboración de TECHCALC. Esta cita NO atribuye literalmente el ejemplo a esa página.</small></aside>`;
}
