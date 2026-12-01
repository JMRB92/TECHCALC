# TECHCALC v1.15 — Incremento I
## Informe crítico de auditoría científica, documental y funcional
**Fecha:** 29 de noviembre de 2026  
**Base:** ZIP acumulativo H recuperado y probado. **Decisión:** entregar I como incremento de desarrollo comprobado, **NO** como versión definitiva.

### 1. Dictamen ejecutivo
Se preservan **13 bloques, 60 calculadoras, 192 tipos de ejercicios** y el mecanismo de copia/restauración de historial. La entrada H superó 653/653 tests, y el nuevo paquete I llega a **687/687 tests Node.js**. Hay regresión de Chromium en teoría/formulario (13 bloques, 390/1440 px), calculadora, datos locales de la sesión, copia JSON y PDF de impresión. No se detectaron fallos JavaScript en esos recorridos.

**Tres hallazgos importantes.** (1) El índice documental H tenía **cinco citas incorrectas** de la página impresa correspondiente a la hoja digitalizada, en bloques 1–5: ya corregidas. (2) El corpus histórico de 492 archivos tiene **166 entradas duplicadas exactas** repartidas entre 105 grupos; no se ha borrado material. (3) La impresión de un cálculo generaba una segunda página huérfana y mostraba un aviso flotante; se corrigió y la ficha de prueba quedó en una página A4 a ambos anchos.

**Límite decisivo:** no es una auditoría científica exhaustiva de 216 hojas escaneadas ni de todas las soluciones del corpus. Los tests internos de autocorrección verifican coherencia del programa, pero no prueban equivalencia con cada problema de los originales. Tampoco se verificó la instalación PWA real en la URL publicada.

### 2. Integridad, corpus y lectura de fuentes
Se recuperó el ZIP acumulativo `TECHCALC_v1.15_INCREMENTO_H_GitHub_Pages.zip`, se comprobó su integridad y se descomprimió sin reconstruir el código. Las 492 entradas del archivo `++EJERCICIOS-20261120T111010Z-1-001.zip` se recorrieron íntegramente para calcular SHA-256, CRC y metadatos. El corpus contiene 226 PDF, 111 documentos Word `.doc`, 57 ficheros `.collab`, 16 ZIP anidados y otros formatos auxiliares. Se encontraron 105 grupos de hash idéntico, con 166 copias exactas redundantes (quedan 326 huellas únicas).

El análisis de muestras de las páginas primera, central y última de 226 PDF encontró **178 con texto extraíble y 48 sin texto en esas muestras**. De 111 DOC, **110 permiten extraer texto automáticamente y 1 no**. En los 16 ZIP anidados se listaron **146 miembros**, pero no se expandieron para una auditoría didáctica interna. Se obtuvieron etiquetas temáticas tentativas para 274 entradas; **las restantes y sus clasificaciones NO están verificadas científicamente**.

Los libros principales tienen **92 y 124 hojas PDF**, respectivamente. Se comprobó **cada hoja** con apertura del documento, tamaño, muestra gráfica, medida de variabilidad, hash y verificación de presencia de contenido. Ninguna estaba vacía o era idéntica a otra en la muestra; **ninguna tiene texto extraíble**. Esta es una auditoría técnica de **216/216 hojas**, no una lectura pormenorizada de fórmulas, enunciados, tablas y respuestas. No se aplicó OCR masivo por el riesgo de transcripción incorrecta en expresiones y planos.

Evidencias: `auditoria_I/INVENTARIO_492_ENTRADAS_I.csv`, `AUDITORIA_TECNICA_492_I.csv`, `AUDITORIA_216_HOJAS_I.csv`, `GRUPOS_DUPLICADOS_EXACTOS_I.csv` y resúmenes JSON. No se reproducen las páginas originales ni documentos de terceros en la entrega.

### 3. Corrección de procedencia en la interfaz
El volumen I presenta, en las hojas citadas, dos páginas impresas por hoja: la hoja PDF **n** muestra las impresas **2n−2** y **2n−1**. Cinco referencias de muestra de H no cumplían esa equivalencia; se corrigieron **solo las cinco erróneas**, conservando los anclajes restantes y sin inventar citas nuevas.

| Bloque | Hoja PDF | Páginas impresas indicadas en H | Páginas impresas correctas I |
|---|---:|---|---|
| 1 — Digital básica | 7 | 10–11 | **12–13** |
| 2 — Digital combinacional | 26 | 48–49 | **50–51** |
| 3 — Corriente continua | 36 | 69–70 | **70–71** |
| 4 — Motores CC | 45 | 86–87 | **88–89** |
| 5 — Diagramas de fases | 62 | 120–121 | **122–123** |

Se modificó `js/theory-h-source-index.js`, el aviso de procedencia mostrado en Teoría y `MANIFIESTO_FUENTES_I.csv`. Los registros anteriores se conservan en el historial de auditoría para que el cambio sea trazable. **La corrección de localización no valida las operaciones de cada página.**

### 4. Ejemplos, ejercicios y corrección científica
Los 192 tipos están enumerados en `auditoria_I/TRAZABILIDAD_192_TIPOS_I.csv`: **153 contienen cita libro/página/problema, 39 no**. Las 153 citas cumplen correspondencia numérica entre hoja PDF y página impresa, y están dentro del capítulo atribuido. Algunos tipos comparten problema original (52 grupos de páginas/problemas): **no equivalen a 153 enunciados originales distintos**. La correspondencia textual y numérica exacta de cada problema sigue pendiente.

Se añadieron seis semillas por tipo (0, 1, 2, 3, 4, 20261129), **1.152 ejercicios generados y autocorregidos** sin errores. Además, para cada tipo se verificó que una respuesta claramente incorrecta fuera rechazada (**192 casos negativos**). Estas verificaciones prueban recorrido funcional, tipos, unidades y respuesta interna del motor; no prueban exactitud externa independiente de todos los modelos.

Los **68 apartados de teoría** conservan ejemplos, fórmulas, límites y errores habituales, ya sometidos a tests de consistencia H. El nuevo `TRAZABILIDAD_68_EJEMPLOS_I.csv` marca **“página original exacta: no validada”** cuando no hay cotejo literal; no se atribuye fraudulentamente autoría o localización. No se han identificado nuevas discrepancias científicas cuantitativas demostrables que justifiquen cambios de resultados de las calculadoras durante este incremento. La auditoría científica independiente sigue abierta, en especial instalaciones eléctricas, cinética TTT y diagramas Fe–C.

### 5. Navegador, PDF, datos y accesibilidad
Regresión Chromium: teoría y formulario de 13 bloques en 390/1440 px, 68 unidades, SVG con descripción, enlace de salto al contenido, foco de teclado, contraste oscuro y 0 errores JS. Un recorrido funcional adicional calculó con `ohm3`, guardó el resultado, cambió precisión, exportó copia JSON y generó PDF con el estilo de impresión real de Chromium. La primera inspección visual identificó un aviso flotante impreso y una tabla separada: ambas incidencias quedaron corregidas. **Resultado:** un PDF A4 con el procedimiento completo y sin avisos, en móvil y escritorio.

El test de importación/exportación confirma que se restauran favoritos, historial y precisión desde una copia compatible. La prueba de navegador usa almacenamiento **simulado y de vida limitada**: no certifica que sobreviva a reinicio, limpieza de datos, cambio de origen o migración entre versiones reales.

### 6. PWA y limitaciones de validación
Se cambió el identificador de caché a `techcalc-v115i-20261129`, manteniendo nombres de recursos y prefijo de almacenamiento `techcalc.v101.` para conservar los datos de las versiones anteriores. Una prueba unitaria de `sw.js` con `vm` simuló instalación, precarga, supresión de la caché H, recuperación sin red y exclusión de solicitudes externas. Pasó, pero **es una simulación**, no una instalación en un navegador HTTPS.

La prueba de servidor local fue bloqueada por el entorno (`ERR_BLOCKED_BY_ADMINISTRATOR`), por lo que **NO** hay certificado de PWA, actualización real H→I, interacción sin conexión, comportamiento Android/Firefox, NVDA/VoiceOver o impresión desde la URL pública GitHub Pages.

### 7. Resultados y matriz de riesgos

| Verificación | Resultado | Límite |
|---|---|---|
| Regresión de entrada H | **653/653** | Código original previo |
| Regresión final I | **687/687** | Tests Node.js, no revisión externa |
| Integridad 492 archivos | **492/492**, hashes | No validación semántica |
| Inventario 216 hojas | **216/216**, técnico | No lectura científica exhaustiva |
| Referencias 192 tipos | **153 con cita, 39 sin** | Solo consistencia estructural |
| Autocorrección de variantes | **1.152/1.152** | No independencia científica |
| Chromium 390/1440 px | **Aprobado** | Documento en memoria, Chromium únicamente |
| PDF A4 de prueba | **1 página**, corregido | En memoria, sin despliegue público |
| Caché PWA H→I | **Simulación aprobada** | HTTPS y dispositivos reales pendientes |

**Crítico — pendiente:** cotejo real en GitHub Pages: service worker, almacenamiento persistente, uso offline y exportación PDF, más pruebas de accesibilidad con usuarios y lectores de pantalla.  
**Alto — pendiente:** lectura científica por problema de los escaneos, validación de los 153 tipos ligados a libro y de los ejemplos que no tienen página literal identificada; auditoría interna de los 16 ZIP anidados y DOC no interpretables.  
**Medio — pendiente:** agrupar enunciados que son equivalentes aunque sus archivos no tengan el mismo hash; auditoría de todos los recorridos de teclado, contrastes y limitaciones de tablas y SVG.  
**Regresión/compatibilidad:** conservar estructura 13/60/192, formatos JSON, caché nueva y contenido histórico, volviendo a ejecutar las suites después de publicar.

### 8. Decisión y siguiente incremento recomendado
**Entregar el incremento I como versión acumulativa de desarrollo verificada, no como definitiva.** La validación programática es amplia, pero el objetivo original de revisión científica de todas las fuentes está **parcialmente cumplido**. No deben tacharse las tareas de auditoría integral documental, científica, de accesibilidad o de despliegue.

**Incremento J:** priorizar cotejo visual y numérico individual de los problemas originales representados por los 153 tipos, empezando por las agrupaciones de problemas repetidas; continuar la lectura de las 216 hojas por lotes con evidencia de problema/página; auditar el contenido de los archivos sin texto extraíble y 16 ZIP anidados; validar la instalación PWA/PDF y persistencia sobre el sitio público real cuando esté disponible. Después revisar los 68 ejemplos con bibliografía exacta y casos límite independientes antes de cerrar las tareas maestras 01–09.
