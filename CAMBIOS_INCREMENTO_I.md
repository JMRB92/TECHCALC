# TECHCALC v1.15 — Incremento I (29/11/2026)

**Origen íntegro:** `TECHCALC_v1.15_INCREMENTO_H_GitHub_Pages.zip`. Se descomprimió el paquete, se validó ZIP y ejecutó la regresión inicial (653/653). No se sustituyeron los motores por prototipos nuevos.

## Cambios realizados y verificados

- **Fuentes:** corrección de cinco referencias erróneas del manifiesto H: la hoja PDF seguía siendo correcta, pero las páginas impresas declaradas para los Bloques 1–5 no coincidían con su contenido. `js/theory-h-source-index.js` y `MANIFIESTO_FUENTES_I.csv` muestran las dobles páginas correctas.
- **Inventario histórico:** lectura y hash SHA-256 de las 492 entradas, 105 grupos de archivos duplicados exactos y 166 entradas redundantes; no se eliminó ni se redistribuyó ningún original de terceros.
- **216 hojas escaneadas:** control de existencia, dimensiones, contenido visual no blanco, muestra reducida y hash; ninguna contiene texto extraíble. Este control técnico **NO** equivale a una lectura científica detallada de los problemas ni reemplaza el cotejo visual.
- **Tipos de ejercicios:** 192 fichas inventariadas; 153 referenciadas a libros y 39 sin referencia de página; coherencia impreso↔PDF comprobada, los problemas concretos requieren revisión visual completa.
- **Autocorrección:** seis semillas por tipo (1.152 casos), comprobando respuestas aceptadas por el motor; prueba negativa para 192 tipos. No prueba independencia entre solución del generador y enunciado externo.
- **Impresión:** el PDF de la Ley de Ohm se partía en dos páginas y arrastraba una notificación; ahora se genera una sola página A4 sin notificaciones ni tabla cortada, verificado a 390/1440 px en Chromium.
- **PWA:** caché actualizada a `techcalc-v115i-20261129`, verificación de recurso local, prueba *simulada* de instalación y actualización H→I, purga de caché antigua, recuperación de navegación sin red y exclusión de peticiones externas. No se afirma instalación HTTPS real.
- **Interacción:** se verificaron cálculo, almacenamiento en sesión, ajuste de precisión, copia de seguridad JSON y recuperación de historial en Chromium en ambos tamaños.
- **Accesibilidad:** regresión visual de los 13 bloques en móvil/escritorio, con 68 unidades, descripciones SVG, navegación, contraste y ausencia de desbordamiento y errores JS. NVDA/VoiceOver pendientes.

## Evidencias

`auditoria_I/`: inventario de 492 archivos, 216 hojas, 192 tipos, 68 ejemplos, grupos de duplicados, resumen de análisis textual, manifiestos de metadatos. `evidencias/I/`: capturas y dos PDFs de impresión con datos de prueba. `tests/increment-I-*.test.mjs` y `tests/browser_incremento_i.py`: regresiones nuevas.

## Límites / no completado

La auditoría semántica y científica completa de las 216 hojas, los 226 PDF, los 111 Word y 146 miembros de ZIP anidados **continúa pendiente**; se comprobó su integridad y capacidad de extracción, no cada problema ni sus soluciones. Las 68 explicaciones no tienen prueba de correspondencia bibliográfica literal página por página. No hay despliegue de GitHub Pages certificado ni lectores de pantalla reales. Véase `INFORME_AUDITORIA_INCREMENTO_I.pdf`.
