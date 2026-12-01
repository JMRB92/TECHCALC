# TECHCALC v1.15 — Incremento K
## Informe crítico de auditoría científica, documental y funcional
**Fecha:** 29 de noviembre de 2026  
**Estado:** incremento acumulativo verificado localmente; NO es una versión definitiva ni una certificación científica integral.

### 1. Dictamen ejecutivo
Se recuperó el ZIP completo del incremento J y se conservó el proyecto acumulativo sin reiniciar módulos. La regresión de entrada de J fue **717/717**; después de aplicar las mejoras K la batería llegó a **926/926**. Se creó un segundo oráculo matemático independiente del evaluador de TECHCALC para comprobar una variante base (**semilla 0**) de cada uno de los **192 tipos**: los **153 tipos con página de origen** y los **39 tipos generados** coincidieron con el resultado esperado bajo los parámetros y supuestos de la aplicación. Esta prueba **no demuestra** identidad literal con todos los problemas escaneados ni verifica cada derivación del libro.

El proyecto sigue incluyendo **13 bloques, 60 calculadoras, 192 tipos de ejercicios y 68 apartados de teoría**, con exportación e importación local preservadas. No se eliminó contenido de las entregas anteriores.

### 2. Alcance y metodología
- Se inventariaron técnicamente las **216 hojas escaneadas** de los volúmenes I y II (92 + 124 hojas), y se mantuvo el registro de **37 hojas distintas** citadas por ejercicios de la aplicación.
- Los **153 tipos referenciados** se agruparon en **52 familias** de problema/página; se separaron los **39 tipos sin referencia literal directa**.
- Se generaron y comprobaron **24 semillas para cada uno de los 192 tipos**: **4.608 instancias** con respuestas finitas, ejecución y autocorrección válidas. Este ensayo comprueba consistencia del software; no representa 4.608 cotejos científicos externos.
- Para cada variante base se creó un **oráculo aritmético independiente**: fórmula recalculada fuera del motor de ejercicios, contraste numérico y registro individual en CSV/JSON.
- Se inspeccionaron visualmente páginas originales representativas de lógica, circuitos, motores, materiales, neumática, poleas, reguladores y máquinas térmicas, sin sustituir el examen de cada subapartado de las 216 hojas.

### 3. Resultados de trazabilidad y exactitud
| Categoría | Casos | Alcance verificado |
|---|---:|---|
| Ejercicios con referencia en libro | 153 | Oráculo independiente para la variante de semilla 0, 153/153 coincidentes |
| Ejercicios generados | 39 | Oráculo independiente para la variante base, 39/39 coincidentes |
| Con parámetros contrastados visualmente contra muestras originales | 98 | Datos y operación compatible; no necesariamente transcripción literal de todos los subapartados |
| Basados en topología original y valores adaptados | 5 | Modelo y cálculo comprobados; **los números no son idénticos al libro** |
| Recalculados desde enunciado TECHCALC sin cotejo literal completo | 50 | Matemática de la app comprobada; equivalencia con libro pendiente |
| Ejemplos con cita literal individual acreditada | **0/68** | Bibliografía temática conservada, verificación precisa pendiente |

**Casos científicos ilustrativos:** una relación de poleas de 3:1 se traduce, con el rendimiento escolar indicado, en 1.000 rpm y 1.350 N·m en el eje secundario cuando la entrada gira a 3.000 rpm con 500 N·m y rendimiento de 0,9. En el TTT a 600 °C se conservan los tiempos impresos de 1,58 s (inicio) y 8,91 s (fin). Un circuito resistivo de 220 V y 10 ohmios da 22 A y 4.840 W. Estas verificaciones concretas **no habilitan extrapolar** conformidad literal a los 153 tipos.

**Tolerancias y convenciones:** el ejemplo neumático del libro utiliza con frecuencia 9,81 N por kilogramo-fuerza, mientras el valor estándar de gravedad es 9,80665 m/s². En una conversión de 12 kgf/cm² se obtiene 1.177.200 Pa con redondeo didáctico frente a 1.176.798 Pa con gravedad estándar, diferencia relativa aproximada de 0,034 %. No es un fallo científico de la fórmula si se declara la convención, pero conviene indicarla junto a los resultados y tolerancias.

### 4. Archivo histórico y duplicados
El corpus acumulado contiene **492 entradas**. Los controles anteriores hallaron **105 grupos de duplicados binarios** y **166 entradas repetidas** a través de SHA-256, sin eliminar originales. El incremento J comprobó los 16 ZIP anidados y 146 miembros por integridad técnica. En K se ampliaron las lecturas técnicas a **38 documentos adicionales** (26 PDF y 12 DOC); **37** permitieron extraer texto y **1** necesita inspección visual. La mera lectura de un documento o la coincidencia de su hash **no valida** todos los problemas, fórmulas, soluciones ni licencias.

### 5. Correcciones de código y conservación
Se sustituyó en la interfaz la afirmación general de ejercicios “contrastados” por una advertencia de que cita de origen y solución correcta no garantizan equivalencia literal del enunciado ni revisión exhaustiva de subapartados. Se añadieron estilos de foco visible y respeto por `prefers-reduced-motion` en accesibilidad. La caché PWA pasó de J a **`techcalc-v115k-20261129`**, manteniendo el prefijo de almacenamiento histórico `techcalc.v101.`. Se actualizó una prueba antigua de versión fija para que contraste la versión activa sin ignorar la eliminación de cachés obsoletas.

Los módulos de cálculo, catálogo, ejercicios y almacenamiento anteriores permanecen; el archivo `INTEGRIDAD_CODIGO_K.csv` permite inspeccionar sus hashes. Se conservaron todos los archivos de la entrega J en el acumulativo K.

### 6. Pruebas funcionales y regresión
- Node.js: **926/926** pruebas superadas tras la ampliación; comparar con 717/717 del ZIP de entrada.
- Estrés de ejercicios: **4.608/4.608** instancias con generación y autocorrección válidas; solo **192/192** variantes base tienen oráculos independientes externos.
- Chromium en memoria: 13 bloques y 68 apartados bibliográficos, navegación y apertura de paneles con teclado, anchuras **390 y 1440 px**, sin errores JavaScript ni desbordamiento de página en las rutas recorridas.
- Cálculo, historial, copia local JSON e impresión a PDF A4: superados en los recorridos ensayados; el PDF de cálculo resultó de una página.
- PWA mediante servidor HTTP local: **NO VALIDADA**. La navegación del navegador devolvió **`ERR_BLOCKED_BY_ADMINISTRATOR`**. No se ha certificado instalación real, sustitución de worker sobre GitHub Pages/HTTPS, funcionamiento offline en móvil ni persistencia en varios dispositivos.
- Compatibilidad con lector de pantalla NVDA/VoiceOver y accesibilidad completa según WCAG: **NO VALIDADA**.

### 7. Riesgos abiertos y siguientes acciones prioritarias
1. Revisar **literal y visualmente** los enunciados, símbolos, esquemas, unidades y respuestas de las 52 familias (sobre todo los 50 tipos calculados únicamente desde el enunciado TECHCALC y los cinco numéricamente adaptados). Reexaminar los 140 tipos que no habían sido cotejados exhaustivamente en J; no marcarlos como cerrados por las pruebas automáticas de K.
2. Revisar científicamente las **216 hojas originales** completas, incluidos problemas sin traslación al programa y posibles erratas del original. No confundir hoja inventariada con hoja auditada semánticamente.
3. Vincular cada uno de los **68 ejemplos** a una sección y página comprobada, documentando cuándo se trata de un ejemplo original y cuándo de un ejemplo didáctico nuevo.
4. Auditar todas las **492 entradas históricas** por contenido/solución y derechos de reutilización, no solo por CRC, SHA-256 y texto extraíble.
5. Ejecutar validación de PWA en sitio HTTPS real y pruebas de teclado y lectores de pantalla con equipos y navegadores distintos, comprobando migración y restauración de los datos.

### 8. Veredicto
**K supera la regresión local y mejora materialmente la auditabilidad matemática de los 192 tipos.** La trazabilidad bibliográfica y el cotejo científico integral siguen abiertos. Solo se tachan las tareas comprobadas que constan en `CONTROL_TAREAS_v1.15.md`; la publicación y la auditoría documental exhaustiva no se declaran completadas. Se recomienda el **incremento L** orientado a pruebas semánticas por familias y a validación real de PWA/accesibilidad.
