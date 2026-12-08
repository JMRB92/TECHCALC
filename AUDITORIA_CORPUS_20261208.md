# Auditoría documental de TECHCALC — 8 diciembre 2026

## Alcance e inventario

Se ha inspeccionado el ZIP aportado `++EJERCICIOS-20261201T214819Z-1-001(1).zip`, no únicamente los dos libros escaneados.

| Nivel | Hallazgo |
|---|---:|
| Archivos iniciales | 492 |
| ZIP dentro del ZIP | 16 |
| Miembros adicionales de los 16 ZIP | 146 |
| Entradas lógicas inventariadas | 638 |
| Huellas SHA-256 diferentes | 464 |
| Duplicados exactos contando archivos anidados | 174 |
| PDF totales, incluidos anidados | 354 |
| DOC totales, incluidos anidados | 121 |
| PDF iniciales con texto extraíble en alguna página | 178 de 226 |
| PDF iniciales sin texto extraíble | 48 |
| Hojas PDF iniciales y anidadas contadas | 5270 |

El inventario detallado con ruta completa y hash se conserva localmente en el CSV de auditoría entregado junto a la revisión. Esta clasificación es **técnica y temática**, no la lectura exhaustiva de los ~5270 folios.

Fuentes examinadas directamente para extraer y comprobar nuevos cálculos:

- `Teoría problemas temario.com/problemas de transistores.PDF`, páginas PDF 1–3.
- `Teoría problemas temario.com/problemas de diodos y rectificacion.PDF`, páginas 1–3.
- `Teoría problemas temario.com/problemas de tolerancias y ajustes.PDF`, páginas 1, 3 y 4.
- `16 Esfuerzos en vigas y dimensionado. Isostática/problemas de flexion de vigas.pdf`, páginas 3–4.
- `Teoría problemas temario.com/problemas de estructuras.PDF`, página 2.
- `Teoría problemas temario.com/problemas de instalaciones electricas en lavivienda.PDF`, páginas 1–2.
- `Teoría problemas temario.com/problemas de sistemas trifasicos.PDF`, página 1.
- `16 Esfuerzos en vigas y dimensionado. Isostática/Problemas/Problemas TORSIÓN.doc`, problemas 1–3.
- `0 Examenes de oposición/examenes_ opo_tecno/Problema_transformador andalucia 98.doc`.
- `0 Examenes de oposición/examenes_ opo_tecno/Examen Oposiciones Tecnología León Junio-96.doc`, problema 4.

Se comprobó además la presencia de los dos libros escaneados de 92 y 124 hojas, así como numerosas colecciones PAU, Selectividad, oposiciones y pruebas de acceso, incluidas las colecciones anidadas.

## Comparación y selección de nuevos modelos

La versión anterior cuenta con 192 modalidades registradas y 447 entradas totales. No todas las 447 son tipos distintos: 238 son situaciones numéricas de 34 familias generadas.

Se elaboraron inicialmente 24 fichas desde PDF; se descartaron explícitamente cuatro por redundancia con modelos previos:

| Caso descartado | Motivo |
|---|---|
| Reacción B de la misma viga | Repetía el equilibrio estático de la reacción A |
| Caída monofásica de tensión | Ya se encuentra en la modalidad `caida10` |
| Criterio de Routh de cúbica | Ya existe en `routh11` y `libro-f-b11` |
| Diámetro mínimo de barra por elongación | Ya existe en `dimension9` |

Las **20 fichas aceptadas desde PDF** representan problemas no existentes como fichas específicas de esos dispositivos o procedimientos:
- 4 de transistores BJT: recta de carga, resistencia de base, diagnóstico de saturación, punto Q.
- 4 de rectificación: media onda, puente de onda completa, reparto de conducción de diodos, dimensionamiento de condensador para rizado.
- 5 de tolerancias ISO y ajustes: extremos de juego, ajuste indeterminado y despeje inverso de límites.
- 3 de flexión de vigas: reacciones y cálculo de la posición y valor de momento máximo.
- 1 de cerchas por secciones y signos tracción/compresión.
- 2 de dimensionamiento de sección de líneas monofásicas y trifásicas.
- 1 de cargas trifásicas en triángulo.

Las **9 fichas aceptadas desde DOC** aportan:
- 4 procedimientos de torsión: eje macizo, ángulo de giro, capacidad de potencia, eje hueco.
- 2 de ensayo de vacío de transformadores trifásicos.
- 3 de motor de combustión y ciclo Otto: relación volumétrica, eficiencia ideal y velocidad media de pistón.

**Total de esta ampliación: 29 fichas documentales adicionales; 447 + 29 = 476 entradas.** El filtro «Cotejados directamente con libros» agrupa 45 casos de cotejo detallado (16 anteriores y 29 añadidos); las 153 modalidades con simple referencia documental permanecen diferenciadas.

## Erratas de origen y decisiones didácticas

1. **Transistores, PDF página 3:** la corriente de base indicada por los valores 12 V, 0,7 V y 500 kΩ es 22,6 µA, no 26 µA; se recalcula la corriente de colector y `VCE=2,056 V`.
2. **Rectificadores, PDF página 3:** 2 % de 10 V son 0,2 V, no 2 V. La ficha nueva declara un rizado de **2 V como dato explícito**, sin atribuirlo a la equivalencia errónea del porcentaje.
3. **Ensayos, documento `problemas ensayos y propiedades tecnologicas.PDF`:** el enunciado de una barra requiere 50 milésimas de milímetro y la solución impresa utiliza 0,5 mm. No se añadió como tipo nuevo porque TECHCALC ya tiene el dimensionamiento, pero se deja identificado el error.
4. **Tolerancias:** tablas y límites incompatibles en algún desarrollo; las nuevas fichas usan las cotas dimensionales explicitadas, sin reproducir el resultado conflictivo.

## Límites aún no acreditados

El archivo es mucho más amplio de lo que recogía el primer inventario: incluye 354 PDF (5270 páginas contando anidados), 121 DOC y otros recursos. El inventario hash permite descartar duplicaciones exactas, pero **NO acredita que todos los enunciados de esos documentos se hayan leído, comparado y resuelto individualmente**. La clasificación automática no sustituye la verificación visual de gráficos, escaneos o fórmulas mal codificadas.

También pueden existir familias adicionales aún no representadas en documentos PDF escaneados, exámenes integrados y material antiguo de oposiciones. El cierre académico integral permanece pendiente. Se han evitado entradas inventadas sin referencia y no se ha contabilizado una variante numérica como una familia nueva.

La presente rama es la ampliación **auditada y verificable hasta el alcance descrito**, no la certificación de exhaustividad del corpus.
