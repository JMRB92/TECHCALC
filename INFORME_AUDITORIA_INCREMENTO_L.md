# TECHCALC v1.15 — Incremento L
## Informe crítico de auditoría científica, documental y funcional

**Fecha de la entrega:** 29 de noviembre de 2026  
**Estado:** incremento acumulativo probado localmente; **NO es la certificación científica integral ni la versión definitiva**.

### 1. Dictamen ejecutivo
Se recuperó el ZIP completo K y se ejecutaron **926/926 pruebas de entrada** antes de modificarlo. El proyecto conserva los **13 bloques**, las **60 calculadoras**, los **192 tipos de ejercicios** y el historial acumulado. Los 153 tipos ligados a libros se han relacionado individualmente con las **52 familias originales** y se ha integrado una ficha de trazabilidad en la pantalla de ejercicios. Las otras 39 tipologías se identifican como generadas y no se atribuyen a una página de libro.

**Resultado científico prudente:** en L se realizó cotejo visual específico de **10 familias** vinculadas con **31 tipos**, con verificación de relaciones y datos concretos; **42 familias siguen sin revisión semántica específica en L**. Entre los **50 tipos** que K había identificado sin cotejo literal, **24 están asociados a familias revisadas visualmente en L** y **26 aún no**; los 24 no adquieren por ello la condición de transcripción literal comprobada. Ello no implica que todos los subapartados de las diez familias examinadas tengan coincidencia literal ni soluciones individualmente certificadas. Las pruebas matemáticas de K para las 192 variantes base permanecen, pero no sustituyen la comprobación de cada documento.

### 2. Originales y bibliografía
Se inspeccionaron las portadas de ambos PDF originales. Figura **Rubén G. Castaño; José Ramón F. Morán, _Problemas de tecnología industrial_, CIM Ediciones**, vol. I y II. El año y el ISBN no quedan comprobados en las portadas examinadas: no se inventan. Se conserva la distinción entre **referencia bibliográfica temática** y **cita exacta de un ejemplo**. El manifiesto registra **68/68 ejemplos** y **0/68 citas literales acreditadas**, aunque se conoce la autoría de los volúmenes y varias secciones de apoyo de OpenStax.

Referencias conceptuales verificadas como secciones publicadas en OpenStax: _University Physics_ vol. II §9.4 (ley de Ohm), vol. I §12.3 (elasticidad), vol. II §4.2 (máquinas térmicas) y vol. II §15.4 (potencia en CA). Son apoyos de teoría; **ninguna equivale a demostrar que los números del ejemplo de TECHCALC fueron publicados allí**.

### 3. Cotejos visuales específicos de familias
| Original | Resultado comprobado | Límite del cotejo |
|---|---|---|
| Vol. I, PDF 6, p. 11, problemas 1–2 | Tablas OR `0111` y AND `0001` | TECHCALC cambia X/Y por A/B y reforma la consigna. |
| Vol. I, PDF 26, p. 51, problema 3 | BCD y decodificación con tablas | Convenciones de siete segmentos deben declararse. |
| Vol. I, PDF 29, p. 57, problema 10 | Sumador completo: XOR y acarreo mayoría | TECHCALC utiliza casos numéricos didácticos. |
| Vol. I, PDF 31, p. 61, problema 1 | Tabla RS y esquema contradictorios en la fuente | Separar NOR activo alto de NAND activo bajo; no copiar la contradicción. |
| Vol. II, PDF 18, p. 35, problema 17 | Willis: corona 42, solar 21, porta a 2.666,67 rpm o corona a 6.000 rpm | Dientes 42/21/12 no satisfacen coaxialidad estándar: se necesitarían 45 dientes en corona. |
| Vol. II, PDF 52, p. 103, problema 6 | Young 8.250 MPa, ruptura 157,5 MPa, ductilidad ≈6,50 %, estricción ≈27,48 % | Resiliencia de 1,056 MJ/m³ presupone aproximación triangular más allá de límite convencional; no es ensayo recuperable validado. |
| Vol. II, PDF 69, p. 137, problema 10 | Routh para denominador cerrado `s³+3s²+13s+5−k`, intervalo `−34<k<5` | Otros coeficientes del tipo son desgloses adicionales. |
| Vol. II, PDF 70, p. 139, problema 12 | Dos ramas G1·G2 y G3, con realimentación H1 negativa | Las cinco tipologías TECHCALC emplean valores **inventados**, no números del original. |
| Vol. II, PDF 94, p. 187, problema 4 | Balance simbólico `Qf+W=Qc+Pérdidas` y COP | Los 1000 W, 300 W y 80 W de TECHCALC son **datos didácticos añadidos**; el libro no los da. |

**Otras 42 familias:** página y metadatos localizados, pero pendientes de lectura comparada de todos sus subapartados. El archivo `auditoria_L/FAMILIAS_52_L.csv` desglosa las 52 filas; `auditoria_L/TIPOS_192_L.csv` contiene la clasificación individual y sus limitaciones.

### 4. Auditoría de las 216 hojas y corpus de 492 archivos
Se ha generado un **nuevo inventario técnico de las 216 hojas** (92 del vol. I y 124 del vol. II): dimensiones, contraste de escala de grises, huella de imagen y presencia de texto extraíble. Las hojas son imágenes escaneadas sin texto seleccionable. Esto **NO constituye una revisión científica de 216 hojas**: hay que leer y comprobar todavía cada problema, figura y solución. Solo las 10 familias listadas tienen cotejo visual específico documentado en L.

El archivo histórico conserva **492 entradas**; los controles anteriores encontraron 166 copias binarias en 105 grupos, sin eliminar originales. En L se añadieron lecturas técnicas de **38 documentos nuevos respecto a las muestras K/J**: 27 PDF y 11 DOC, **37 con texto extraíble** y 1 con necesidad de revisión visual. No se encontraron errores de lectura en esta muestra. No se juzgaron científicamente todas las respuestas ni la titularidad o licencia de redistribución.

### 5. Modificaciones de código, accesibilidad y preservación
- Se añadió `js/trazabilidad-l.js` con evidencia para **153 fichas referenciadas**. Cada ejercicio despliega su estado de cotejo, familia, fuente y advertencia de ausencia de certificación literal. Los 39 tipos autónomos no reciben atribuciones bibliográficas ficticias.
- Se mejoró el texto bibliográfico y la ficha `details/summary` con navegación de teclado, foco visible y estilos claros/oscuros.
- El prefijo histórico de datos `techcalc.v101.` permanece. El worker usa caché **`techcalc-v115l-20261129`** y precarga el nuevo JS; historial J→K→L documentado.
- Se comprobaron los **282 archivos presentes en el ZIP K**: 275 conservan hash exacto, **7 cambian por razones documentadas y 0 se pierden**. Los motores de cálculo, catálogo y almacenamiento anteriores permanecen sin cambios de código.

### 6. Pruebas y alcance exacto
- Regresión K inicial: **926/926**. Regresión nueva: **1.172/1.172** casos Node.js, incluidos 192 metadatos de procedencia, 25 cotejos puntuales de fórmulas, control bibliográfico, inventarios, importación de datos y servicio PWA simulado. Los 25 tests incluyen adaptaciones aritméticas y no 25 transcripciones originales.
- Chromium en memoria, ancho 390 y 1440 px: recorrido de los 13 bloques y 68 referencias; fichas de 4 tipos comprobadas con teclado, sin desbordamiento ni errores JS. Cálculo, historial, copia JSON y PDF A4 se repitieron: un PDF de una página en cada anchura ensayada.
- Persistencia con almacenamiento simulado: restauración, copia anterior y rollback completo si se impide el guardado durante la importación.
- PWA simulada: instalación y precarga de recursos, cambio de K→L, limpieza de caché anterior, navegador offline y recurso JS en caché. **Esto no sustituye una instalación PWA real**.
- **No realizado:** prueba de instalación/actualización en GitHub Pages HTTPS, validación de datos multidispositivo, Firefox/Android reales, pruebas con NVDA/VoiceOver o inspección WCAG global.

### 7. Riesgos abiertos — criterios para cerrar tareas
1. Completar la comparación visual de **42 familias** y verificar una a una las hipótesis, figuras, unidades y respuestas de **todos los 153 tipos referenciados** y sus variantes relevantes. Los 50 que K clasificó como sin cotejo literal inicial no quedan automáticamente certificados por estar agrupados en familias visualmente examinadas.
2. Leer científicamente las **216 hojas completas**, incluyendo problemas omitidos del banco de 192 tipos. No confundir inventario de hojas ni presencia de imagen con validación científica.
3. Determinar bibliografía individual exacta y grado de originalidad de los **68 ejemplos** (todavía 0/68 citas literales acreditadas); no inventar edición, fecha, ISBN ni páginas.
4. Revisar por contenido/solución y derechos las **492 entradas históricas**; los 38 nuevos documentos fueron solo inspeccionados técnicamente.
5. Ejecutar pruebas de accesibilidad y publicación en equipos/navegadores reales y validar migración de PWA con almacenamiento persistente, sin usar únicamente una simulación.

### 8. Veredicto
**L es una entrega acumulativa de desarrollo con evidencia técnica reproducible y trazabilidad mejorada.** Ha cerrado las tareas concretas de autoría editorial, fichas individuales, controles de integridad, 10 cotejos visuales específicos, nuevas lecturas técnicas y regresiones. **No se han cerrado** la auditoría exhaustiva de 52 familias, las 216 hojas, los 68 ejemplos ni la publicación definitiva. Se recomienda el **incremento M** para continuar con las 42 familias no cotejadas semánticamente en L y las referencias bibliográficas individuales, sin perder las 13 áreas, 60 calculadoras y 192 tipos.
