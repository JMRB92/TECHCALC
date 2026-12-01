# TECHCALC — revisión científica y bloqueos verificables

Fecha: 2026-12-01. Rama de desarrollo **sin publicación**. Estado de evidencia, no certificación integral.

## Casos independientes adicionales

Baterías reproducibles `tests/oraculos-13-bloques-independientes.test.mjs` y `tests/matriz-etapa6-contrastes.test.mjs`: prueba los 13 bloques con identidades independientes y valores distintos de los casos históricos. Incluye NAND/NOR/XOR, suma binaria, Ohm, motores CC con escobillas, regla de la palanca, escalas logarítmicas TTT, poleas y potencia, gas ideal y cilindros, Hooke, caída de tensión y sección, realimentación, Carnot y circuitos RLC/transformadores. Estas comprobaciones matemáticas son de **modelos docentes delimitados**; no certifican cada combinación de las 60 calculadoras ni los 192 tipos.

| Bloque | Relación comprobada | Límite no cerrado |
|---|---|---|
| 1 | Tablas de NAND, NOR y XOR | Concordancia literal de ejercicios originales |
| 2 | Suma de 1 bit con acarreo, multiplexor | Secuencias y circuitos concretos de los originales |
| 3 | Ohm, asociación, unidades | Redes históricas no contrastadas individualmente |
| 4 | Arranque CC y caída total de escobillas | Todas las variantes y páginas originales |
| 5 | Balance bifásico y perlita (convención declarada) | Procedimientos literales y figuras del libro |
| 6 | Tiempo logarítmico e inversa | Curvas TTT experimentales originales |
| 7 | Poleas y potencia de giro | Todos los trenes de engranajes originales |
| 8 | Gas ideal con presión absoluta y fuerza del pistón | Casos físicos no ideales y fuente literal |
| 9 | Tracción lineal y limitación del modelo | Ensayos plásticos, fuente y casos controvertidos |
| 10 | Caída resistiva ida/vuelta y sección teórica | Cálculo reglamentario REBT y verificaciones reales |
| 11 | Transferencia de lazo estático ± | Estabilidad dinámica y modelos avanzados |
| 12 | Carnot reversible y primer principio | Ciclos reales y originales |
| 13 | RLC serie simplificado y transformador ideal | Armónicos, pérdidas no modeladas y originales |

## Matriz histórica de contraste disponible

Se ha localizado `TECHCALC_MATRIZ_ETAPA6.xlsx` (88 referencias de B5 a B13), que contiene referencias declaradas a páginas de ambos volúmenes, valores y tolerancias. Es **una matriz secundaria de trabajo, no el escaneo ni una edición autorizada de los libros**. En la nueva prueba se cotejan 10 interpolaciones y tres regiones de equilibrio B5, 14 tiempos logarítmicos B6, cuatro estados de válvulas OR del B8, 10 valores/fronteras de Routh B11 y balances geométricos B12; estos casos no se reclasifican como cotejos literales del original.

La última ejecución focalizada de ambas baterías ha dado **20/20 pruebas aprobadas**, GitHub Actions 46745680402. La disponibilidad de esta matriz no permite declarar los 88 ejemplos comprobados ni cambiar el porcentaje maestro.

## Fuentes públicas identificadas y límites

- NIST, unidades SI: https://www.nist.gov/pml/special-publication-811/nist-guide-si-chapter-4-two-classes-si-units-and-si-prefixes — referencia para magnitudes y coherencia de unidades, no prueba de correspondencia con los libros de TECHCALC.
- MDN, instalación de PWA: https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable — HTTPS o localhost/127.0.0.1; el éxito previo en HTTP local **no** acredita instalación real de Android/iOS.
- W3C, WCAG 2.2: https://www.w3.org/TR/wcag/ — criterios de contraste, teclado y accesibilidad; una prueba visual automatizada **no** equivale a evaluación de NVDA/VoiceOver.

## Licencias y libros

La API pública de GitHub no detecta ninguna licencia de repositorio (campo `license=null`), por lo que tampoco cabe presumir una autorización general de reutilización. El usuario ha aportado los originales escaneados de los volúmenes I y II (216 páginas) dentro de un ZIP de 492 archivos; están disponibles **para inspección privada**, no acreditan el cotejo exhaustivo ni la licencia de distribución. Véase `auditorias/INVENTARIO_ARCHIVO_ENTREGADO.md`.

Los registros originales del proyecto conservan 492 entradas históricas con derechos **NO ACREDITADOS**; no se atribuyen permisos por el simple hecho de poder leer un PDF o disponer de un archivo. Las 216 páginas y 153 tipos referenciados no se vuelven a marcar como cotejados íntegramente sin examinar y contrastar cada ejercicio del PDF original aportado. No se distribuyen libros escaneados ni se reclasifica como libre ninguna fuente de terceros sin documento de derechos.

## Verificación externa

Se conserva la evidencia previa de funcionamiento real de Chromium local en móvil/escritorio y de service worker offline en `127.0.0.1`; queda pendiente **probar la misma rama en HTTPS público**, instalación/actualización en Android e iOS, pruebas humanas de lector de pantalla y revisión de rutas con subcarpeta y datos persistentes de usuarios. La rama no se fusiona ni se publica mientras haya comprobaciones abiertas.

## Declaración de alcance

Cada prueba debe pasar en GitHub Actions sobre el commit efectivo para considerarse aprobada. El estado global histórico de 288/399 actuaciones y 2/9 tareas maestras **no se incrementa** por pruebas adicionales sin completar los criterios documentales originalmente definidos.
