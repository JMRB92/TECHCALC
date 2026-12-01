# TECHCALC v1.15 — Informe crítico de auditoría, incremento O
**Fecha:** 30/11/2026. **Base íntegra:** ZIP acumulativo N, 355 archivos. **Alcance:** auditoría puntual, no certificación científica ni publicación definitiva.

## 1. Resumen ejecutivo
- Se han recuperado los originales (volumen I: 92 hojas PDF; volumen II: 124 hojas PDF), ambos escaneados sin texto extraíble. Sus SHA-256 están registrados en `auditoria_O/PRIORITARIOS_14_COTEJO_O.csv`.
- Se han cotejado visualmente **14 tipos prioritarios** (de los 26 señalados en L, los 14 que no tuvieron revisión directa nueva en N), pertenecientes a **11 familias** y **10 páginas PDF distintas**. Además se ha revisado una página contextual del volumen I. El análisis se limita a valores, fórmulas, unidades, diagramas o hipótesis relevantes para cada caso: **ningún tipo se certifica como copia literal integral**.
- Se han rasterizado y comprobado técnicamente **216/216 páginas originales**; no se ha leído ni certificado científicamente la totalidad de sus contenidos.
- Se han releído íntegramente **492/492 entradas** del archivo histórico verificando CRC y SHA-256, con **166 copias exactas adicionales** detectadas; las licencias y las soluciones de esos materiales no han sido auditadas completamente.
- Se conservan **13 bloques, 60 calculadoras, 192 tipos (153 referenciados + 39 propios)**, todos los archivos previos y el esquema de persistencia.
- La regresión automatizada desde una carpeta limpia extraída del ZIP O supera **1.743/1.743 pruebas**. Las cifras de regresión solo acreditan las condiciones efectivamente probadas.

## 2. Resultados por tipo prioritario
| ID | Fuente y hoja PDF | Hallazgo científico/documental |
|---|---|---|
| `libro-mux2` | I / 27 | ADAPTACIÓN DIDÁCTICA: Caso añadido por TECHCALC: W=1 porque C=1 selecciona I1=1. Se cambia la nomenclatura, no la lógica. |
| `libro-mux4` | I / 28 | ADAPTACIÓN DIDÁCTICA: Caso propio: S1S0=10 selecciona D2=1, según convención binaria usual. |
| `libro-d-fem` | I / 43 | VALOR ORIGINAL CONFIRMADO: 1 Wb=10^8 Mx; Φ=0,006 Wb; E=(2/2)·700·1500·0,006/60 =105 V. |
| `libro-d-raiz13` | I / 53 | DISCREPANCIA MATEMÁTICA DEL ORIGINAL: Raíz de la ecuación: I_a=(150−√19620)/0,6=16,547649401 A. La raíz 16,67 A impresa no satisface la ecuación (residuo ≈−17,13 W). |
| `libro-d-e13` | I / 53 | DISCREPANCIA MATEMÁTICA DEL ORIGINAL: Con raíz sin redondear I_a=16,5476494 A, E=150−0,3 I_a=145,03570518 V; también 2400/I_a. |
| `libro-d-eta13` | I / 54 | DISCREPANCIA DE REDONDEO EN CADENA: Con I_a=16,5476494 A, I=21,5476494 A y η=100·2400/(150 I)=74,25403905 %. |
| `libro-d-par13` | I / 54 | REDONDEO COMPATIBLE: M=2400/(2π·1000/60)=22,918311805 N·m; redondeado a centésimas es 22,92 N·m. |
| `libro-d-tiempo-inicio` | I / 87 | VALOR ORIGINAL CONFIRMADO: El resultado 1,58 s coincide con el valor tabulado; condiciones de la isoterma y escala logarítmica conservadas. |
| `libro-d-situacion` | I / 87 | ADAPTACIÓN DIDÁCTICA: 1,58 < 3 < 8,91 implica ENTRE inicio y final. |
| `libro-d-familia` | I / 87 | ADAPTACIÓN DIDÁCTICA: A 600 °C, una isoterma finalizada dentro de este modelo cualitativo se asocia a PERLITA. |
| `libro-e-b7-ratio` | II / 9 | VALOR ORIGINAL CONFIRMADO: i=n1/n2=D2/D1=30/10=3. La eficiencia no cambia la relación cinemática ideal; sí afecta al par y potencia. |
| `libro-e-b8-single-force-ideal` | II / 31 | VALOR ORIGINAL CONFIRMADO: F_ideal=8·10^5·π(0,03)^2/4−50=515,486677646 N. Rendimiento 0,85 se aplica a fuerza real, no al valor ideal pedido. |
| `libro-e-b9-area` | II / 48 | VALOR ORIGINAL CONFIRMADO: A0=π·45²/4=1590,43128088 mm². |
| `libro-f-b12-prony-peso` | II / 91 | VALOR ORIGINAL CONFIRMADO: F=m·g=0,87·9,81=8,5347 N; el par es F·l (no confundir N con N·m). |

## 3. Discrepancias científicas de mayor relevancia
**Motores CC (vol. I, problema 13, pp. 105–106; hojas PDF 53–54).** El libro plantea la ecuación `0,3 I_a² − 150 I_a + 2400 = 0`, pero usa aproximadamente `16,67 A` para la raíz de trabajo. La raíz matemática es `16,547649401 A` (la sustitución de 16,67 A deja un residuo de unos −17,13 W). Con la raíz correcta la f.c.e.m. es `145,03570518 V`; el libro imprime unos `144 V`. El rendimiento correspondiente es `74,25403905 %`, frente al `73,83 %` aproximado que se deriva de la raíz impresa. El par `22,918311805 N·m` sí concuerda con los `22,92 N·m` publicados tras redondeo. La aplicación conserva el cálculo preciso y ahora explica expresamente la diferencia. No se corrige un resultado preciso sustituyéndolo por uno de origen menos exacto.

**Multiplexores (vol. I, pp. 53–54; hojas PDF 27–28).** Los problemas originales diseñan multiplexores 2:1 y 4:1 y muestran diagramas y expresiones; no contienen las elecciones concretas de D0/D1 o D0–D3 y selectores que utiliza TECHCALC. Sus respuestas son matemáticamente correctas, pero corresponden a **variantes didácticas añadidas**. Se indica esa adaptación en cada ficha.

**TTT (vol. I, pp. 171–173; hojas PDF 86–87).** La tabla original confirma `1,58 s` para inicio y `8,91 s` para final a `600 °C`. La permanencia `3 s` se introdujo como pregunta didáctica; la comparación `1,58 < 3 < 8,91` resulta «ENTRE». La identificación de perlita a 600 °C deriva del intervalo cualitativo descrito en la fuente; no es una pregunta literal del libro.

**Transmisión, neumática, resistencia de materiales y freno de Prony.** Se han comprobado visualmente la relación 3:1 de poleas, la fuerza neta ideal `515,486677646 N` (fuente redondeada a `515,49 N`), la sección `1.590,43128088 mm²` (fuente `1.590,43 mm²`) y el peso `8,5347 N` (fuente `8,53 N`). Las unidades, presión manométrica, fuerza del resorte y distinción entre masa y fuerza están declaradas.

## 4. Bibliografía y propiedad intelectual
- Las 68 unidades de teoría tienen referencias temáticas. **No se ha constatado una página literal individual para ninguno de los 68 ejemplos propios**, ni se inventa una cita o un ISBN.
- La obra de referencia es «Problemas de tecnología industrial», autores Rubén G. Castaño y José Ramón F. Morán, CIM Ediciones, según las portadas ya revisadas en los incrementos anteriores. El cotejo O se realizó sobre los PDF originales recuperados.
- Las páginas de los libros no se redistribuyen en la aplicación; los manifiestos incluyen únicamente localizadores, descripciones científicas y huellas SHA-256. El archivo histórico contiene materiales de licencias no acreditadas.

## 5. Integridad, pruebas y límites
- **Regresión automatizada:** 1.743/1.743 pruebas en desarrollo; después de empaquetar se repite en extracción limpia.
- **Navegador:** 14 fichas × 2 anchuras (390 y 1440 px), teclado abre y cierra todas las fichas; sin desbordamientos ni errores JavaScript. También se vuelven a ejecutar las pruebas heredadas de las fichas M y N.
- **Cálculo, historial, exportación JSON e impresión A4:** prueba local de Chromium a 390 y 1440 px; PDF de una página en ambas variantes ensayadas. No equivale a certificar todos los formatos de impresión ni todos los dispositivos.
- **PWA:** precarga y sustitución de caché comprobadas mediante simulación automatizada. El intento de abrir HTTP local con Chromium devuelve `ERR_BLOCKED_BY_ADMINISTRATOR`. **No hay instalación/actualización real probada en GitHub Pages/HTTPS**.
- **Accesibilidad:** teclado y ausencia de desbordamiento en los escenarios ensayados. No se han ejecutado pruebas humanas con NVDA/VoiceOver ni una auditoría WCAG integral.

## 6. Pendientes críticos y decisión
- Cotejo literal completo de los 153 tipos de ejercicios referenciados (incluidos diagramas, variantes, unidades, hipótesis y soluciones completas): **pendiente**. La inspección parcial de los 14 casos O no equivale a cerrar esta actuación.
- Revisión científica exhaustiva de las 216 hojas: **pendiente**; las 216 hojas sí están técnicamente inventariadas.
- Citas bibliográficas exactas y licencias para las 68 unidades de ejemplo: **pendiente**.
- Auditoría científica y de licencias de las 492 entradas: **pendiente** pese a la integridad comprobada.
- Accesibilidad con lectores de pantalla reales, instalación PWA pública y validación de impresión en dispositivos reales: **pendientes**.

**Dictamen:** apto para continuar pruebas locales y cotejo científico; **no certificado para publicación definitiva**. No se tacha ninguna tarea cuyo criterio de aceptación aún no esté completamente demostrado.

## 7. Evidencias y archivos incluidos
`auditoria_O/PRIORITARIOS_14_COTEJO_O.csv`, `TIPOS_192_TRAZABILIDAD_O.csv`, `FAMILIAS_52_O.csv`, `BIBLIOGRAFIA_68_O.csv`, `HOJAS_216_REVISION_O.csv`, `HISTORICO_492_INTEGRIDAD_O.csv`, `DISCREPANCIAS_O.csv`, `RESUMEN_O.json`, `evidencias/O/PRUEBAS_NAVEGADOR_O.json`, `tests/increment-O-science.test.mjs` y `tests/browser_incremento_o.py`.
