# Cambios del incremento J (29/11/2026)

**Base exclusiva:** TECHCALC_v1.15_INCREMENTO_I_GitHub_Pages.zip; sin reconstruir el producto ni eliminar historial.

- Nuevo `auditoria_J/`: 216 hojas mapeadas, 37 hojas de problemas renderizadas para cotejo, 52 grupos de problema/página, 192 tipos trazados, 13 casos comprobados y 68 citas temáticas diferenciadas por estado.
- Se han leído técnicamente 146 miembros de los 16 ZIP anidados; 40 PDF y 6 DOC seleccionados permiten extracción de texto. Ningún texto fuente ni página protegida se redistribuye.
- Nuevo módulo `js/bibliografia-j.js`, utilizado en `js/view.js`: cada apartado de teoría muestra una bibliografía temática con aviso explícito de sus límites; enlaces seguros, textos y estado de validación visibles.
- CSS para bibliografía accesible a teclado, legible en claro/oscuro e impresión.
- Service worker con versión `techcalc-v115j-20261129`, precarga de nuevo módulo. No se modifica la clave local histórica de usuario `techcalc.v101.` ni la semántica de importación.
- Dos aserciones heredadas que esperaban caché I se adaptaron a la nueva versión; se comprueba que la simulación elimina H e I, conservando cachés ajenas.
- Nuevas 30 pruebas específicas J: 13 casos científicos comprobados contra valores originales, 13 cotejos de la bibliografía visible por bloque y 4 pruebas de integridad/PWA. 717/717 acumulativas.
- Chromium en 390 y 1440 px: 13 bloques, 68 enlaces bibliográficos, apertura por teclado, sin errores JavaScript, copia JSON, historial y PDF A4 de una página.

**No completado:** revisar científicamente 216 páginas completas o 153 tipos; 13 muestras no equivalen a 153 casos. Tampoco instalación PWA real, NVDA/VoiceOver, PDF desde URL pública, ni lectura científica de todos los archivos.
