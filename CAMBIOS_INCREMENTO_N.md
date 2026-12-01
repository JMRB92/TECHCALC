# TECHCALC v1.15 — Incremento N

Fecha: 29-11-2026. Partida: ZIP íntegro M (326 archivos; 1461 pruebas aprobadas de entrada).

## Cambios de código
- `js/repository-exercises-f13.js`: enunciado y solución R–L / R–C explicitan componentes reales del libro y redondeo X≈10 Ω (f=50 Hz). Mantiene resultado, familia, ID, unidad y autocorrección anteriores.
- `js/trazabilidad-n.js`: estado de auditoría N para 153 ejercicios referenciados, con cautelas explícitas sobre alcance parcial.
- `js/app.js`: muestra una segunda ficha científica de N junto a la ficha L/M existente.
- `css/styles.css`: estilos y foco de teclado para la nueva ficha, en pantalla e impresión.
- `sw.js`: versión de caché N y precarga del nuevo módulo, almacenamiento previo intacto.

## Datos de auditoría
- `auditoria_N/TIPOS_192_TRAZABILIDAD_N.csv`: identificador, bloque, familia, fuente, variante base, unidades, estado y limitaciones para 192 tipos.
- `auditoria_N/FAMILIAS_52_N.csv`: 52 familias, 14 con revisión visual parcial nueva, 38 tipos relacionados.
- `auditoria_N/HOJAS_216_INTEGRIDAD_N.csv`: 216 hojas, huellas a baja resolución y comprobación técnica (no cotejo científico integral).
- `auditoria_N/BIBLIOGRAFIA_68_N.csv`: 68 ejemplos originales y fuentes temáticas diferenciadas de citas exactas.
- `auditoria_N/HISTORICO_492_N.csv`: integridad de 492 archivos, derechos y soluciones aún pendientes.
- `auditoria_N/DISCREPANCIAS_CIENTIFICAS_N.csv`: hallazgos fundamentados y medidas adoptadas.
- `auditoria_N/SEMILLAS0_192_N.json`: resultados y unidades reproducibles desde motor real.

## Limitaciones
No se ha certificado literalidad ni solución íntegra de los 153 tipos. Las comprobaciones de las 216 hojas y 492 entradas son técnicas, no auditorías científicas completas. La PWA real y lectores de pantalla siguen pendientes. No se publican copias de los libros escaneados ni del corpus histórico.
