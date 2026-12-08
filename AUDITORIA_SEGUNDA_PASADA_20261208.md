# Segunda auditoría documental de TECHCALC — 8 diciembre 2026

## Por qué otra auditoría

La biblioteca anterior contenía 476 entradas, pero no 476 tipos de problemas distintos. Se ha vuelto al archivo ZIP físico y se han inspeccionado de nuevo **documentos externos concretos**, contrastando métodos y magnitudes con el código de TECHCALC. No se confunde una variante numérica con un modelo conceptual.

## Revisión sistemática de páginas PDF

Inventario inicial ya existente: 638 archivos contando 146 miembros de ZIP secundarios; 464 contenidos distintos por SHA-256 en el inventario global, de los que 354 eran PDF contando anidados.

En esta segunda pasada se ha abierto **cada PDF de primer nivel no duplicado por hash**: 144 PDF físicos únicos, **3.096 páginas** indexadas una a una. De ellas **1.743 contienen texto extraíble** y **1.353 no**, y deben revisarse visualmente cuando los diagramas/resultados sean imprescindibles. Se han detectado materias por términos anclados al texto real de cada página, sin considerar que eso sea un cotejo académico completo.

Se entrega el CSV de páginas `techcalc_auditoria_paginas_20261208.csv`, que especifica archivo, hash, número de hoja PDF, cantidad de texto, materias detectadas, fragmento textual y estado de revisión. **No se ha incorporado este CSV al repositorio porque incluye fragmentos de material protegido de terceros**; el archivo se facilita por separado al propietario del corpus.

| Área detectada automáticamente | Hojas con referencias |
|---|---:|
| Motores y energía | 505 |
| Electrónica digital | 284 |
| Ensayos/materiales | 241 |
| Circuitos CA/CC | 201 |
| Hidráulica/neumática | 176 |
| Automática | 113 |
| Electrónica analógica | 82 |
| Mecánica | 80 |

Las categorías se superponen. Estos conteos no significan «problemas distintos». Quedan pendientes los PDF dentro de ZIP anidados que no se han vuelto a descomprimir individualmente en esta segunda pasada y las hojas sin texto.

## Nuevas incorporaciones comprobadas desde el origen

Se han verificado en sus páginas originales y resuelto **15 apartados**; se agrupan en **6 grupos de procedimientos didácticos principales**:

| Familia | Nuevos apartados | Fuente precisa |
|---|---:|---|
| Poleas con deslizamiento; Euler–Eytelwein y variación de abrazamiento | 4 | `0 Examenes de oposición/examenes_ opo_tecno/examen galicia 99.PDF`, pp. 1–2, problema 1 |
| Arranque estrella–triángulo en motor CA | 2 | `Teoría problemas temario.com/problemas de motores de corriente alterna.PDF`, p. 4, problema 5 |
| Cogeneración: excedente, volumen de combustible y balance económico | 3 | `examen galicia 99.PDF`, pp. 6–7, problema 4 |
| Bomba de calor reversible: coste de calefacción | 1 | `Teoría problemas temario.com/problemas de maquinas termicas.PDF`, pp. 4–5, problema 5 |
| Ciclo Diesel ideal: estados, calor, rendimiento y potencia | 4 | `Teoría problemas temario.com/problemas de maquinas termicas.PDF`, pp. 10–12, problema 10 |
| Automatismo lógico de suministro por umbral de potencia | 1 | `Electrónica digital. Problemas resueltos II.pdf`, pp. 3–5, problema 3 |

*Nota de clasificación:* las 15 fichas son apartados concretos de los ejercicios identificados, no 11 familias matemáticas completamente independientes.

Se han descartado como **procedimiento ya presente** conversión de bases, Kirchhoff básico, par a partir de potencia, deslizamiento asíncrono genérico, Routh y dimensionamiento de barra. También hay variantes de circuitos trifásicos de estrella/triángulo que reproducen operaciones ya programadas: se deben cotejar los condicionantes antes de incorporarlas.

## Correcciones de las fuentes

- Galicia 1999, problema de correa: el texto denomina «deslizamiento del 98 %» a un **factor de velocidad real del 98 %**; se usa pérdida del 2 %. En la solución de tensión se emplea además el radio de 61,25 mm de la polea conducida en un cálculo en el que debe comprobarse el radio de la polea motriz de 125 mm. La ficha recalcula el resultado sin copiar la cifra contradictoria.
- Ciclo Diesel ideal, problema 10: la fuente imprime **T3≈808 K** porque usa de forma inconsistente Cp=1045 cuando declaró Cp=1,045 kJ/(kg·K). Al corregir el balance se obtiene T3≈1507,54 K y un rendimiento ideal ≈57,26 %, frente al 63 % de la solución impresa.
- Galicia 1999, cogeneración: la resolución cambia por error `3096,8 L/día` a `30968,8 L/día` en la línea de coste; la fórmula independiente de la ficha usa `3096,774...`.
- Máquinas de corriente alterna: el documento contiene un resultado de intensidad de línea que se conserva al pasar de 220 V a 380 V en un cálculo donde debería revisarse la dependencia con la tensión; no se ha importado como solución sin comprobar.

## Estado de integración

Se añaden 15 casos documentales nuevos mediante `js/bank-second-audit.js`, `js/bank-diesel-cases.js` y el registro central `js/bank-originals.js`:
- **491 fichas indexadas** = 476 anteriores + 15.
- **60 casos documentales cotejados directamente** = 45 anteriores + 15.
- Los 238 casos propios generados mantienen su procedencia separada.
- No se modifican las claves del almacenamiento local ni los datos históricos.
- Actualización PWA BD para disponibilidad sin conexión.

## Límites — nada de cierre ficticio

**Esta segunda pasada no supone una lectura semántica y verificación matemática de las 3.096 páginas.** Sí supone un índice técnico completo de los 144 PDF no duplicados de primer nivel y la comprobación detallada de los apartados citados arriba. No demuestra que estén incorporados todos los tipos del ZIP, especialmente los PDF escaneados y los ZIP anidados.

Para afirmar «todos» faltaría establecer una tabla de decisiones por problema y subapartado de las fuentes no cotejadas, inspeccionar sus diagramas, resolver los procedimientos y validar cada respuesta. El CSV indica cuáles aún no cumplen esa condición.
