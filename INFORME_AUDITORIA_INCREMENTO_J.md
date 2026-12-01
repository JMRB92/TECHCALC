# TECHCALC v1.15 — Incremento J
## Informe crítico de auditoría científica, documental y funcional
**Fecha:** 29 de noviembre de 2026  
**Base:** ZIP acumulativo I, recuperado íntegramente. **Estado:** candidato incremental validado en pruebas locales; **NO** versión definitiva.

### 1. Dictamen y verificación
El paquete conserva **13 bloques, 60 calculadoras y 192 tipos de ejercicio**. La regresión inicial del ZIP I aprobó **687/687** pruebas Node.js. Tras las incorporaciones J, la batería local aprobó **717/717**. En Chromium (390 y 1440 px) se recorrieron los 13 bloques con sus 68 fichas bibliográficas y se verificó la operación por teclado, la ausencia de desplazamiento horizontal y la inexistencia de errores JS en esos recorridos. El recorrido funcional heredado volvió a completar cálculo, guardado de historial, exportación JSON y PDF A4 de una página. Son pruebas locales con módulos en memoria; **no equivalen** al despliegue en HTTPS de GitHub Pages.

### 2. Comparación de los originales y agrupación de ejercicios
Los originales preservados fuera del ZIP son *Problemas de tecnología industrial*, de Castaño y Morán, vol. I (**92 hojas PDF**) y vol. II (**124 hojas PDF**). Se conservaron índices de las **216 hojas** y se prepararon miniaturas de localización. El programa hace referencia a **37 hojas distintas**; estas hojas se renderizaron por separado para cotejo. Los **153 tipos** con referencia del libro se agruparon en **52 parejas únicas (volumen, página impresa, problema)**, ya que cada enunciado puede originar varios cálculos. Otros 39 tipos carecen de atribución literal al libro.

Se efectuó **cotejo visual y numérico explícito de 13 tipos**, uno por bloque. Los comprobantes reproducibles contienen volumen, hoja, página impresa, problema y valor independiente. Ejemplos: tabla OR 0111 (I, p. 11), motor 105 V (I, p. 85), interpolación líquidus 1185 °C (I, p. 127), TTT 1,58 s (I, p. 172), poleas i=3 (II, p. 17), cilindro neumático F≈515,49 N (II, p. 61), barra A≈1590,43 mm² (II, p. 95), control de Routh k>-34 (II, p. 137), freno de Prony P=8,5347 N (II, p. 181) y circuito R puro de 10 Ω (II, p. 201). Estos valores se verificaron contra el escaneo, con las tolerancias de redondeo correspondientes. No se hallaron discrepancias cuantitativas demostradas en esos **13 casos concretos** que requieran modificar los motores de cálculo.

**Pendientes: 140 tipos** con cita de libro sin cotejo científico completo y todos los problemas no representados por estos 13 casos. Abrir o renderizar 216 hojas no prueba que cada fórmula, problema y solución hayan sido leídos y auditados.

### 3. Material histórico PDF/DOC/ZIP
Se mantuvo intacto el inventario previo de 492 archivos históricos, que incluía 166 duplicados exactos y 105 grupos de hash idéntico. En J se comprobaron por lectura y CRC/SHA-256 los **146 archivos** contenidos en **16 ZIP anidados** (ningún error y ninguna ruta relativa insegura). Asimismo, se extrajo el texto completo disponible de **40 PDF y 6 DOC** temáticamente seleccionados. Los metadatos y términos detectados están en `auditoria_J/LECTURA_DIRIGIDA_PDF_DOC_J.csv` y `AUDITORIA_ZIP_ANIDADOS_J.csv`.

**Límite:** CRC válido confirma integridad de bytes, no exactitud matemática. Extracción de texto no es verificación de soluciones; las imágenes escaneadas sin capa de texto necesitan cotejo visual. No se incluyen originales ajenos en el archivo entregado.

### 4. Teoría y bibliografía
Los **68 apartados** conservan explicaciones, ejemplos, fórmulas, despejes y esquemas del incremento G, con pruebas científicas independientes de consistencia incorporadas en H. J vincula cada ficha con una fuente temática y un indicador explícito de alcance. Para los bloques con respaldo online, se utilizaron secciones especializadas de **OpenStax (University Physics)**: ley de Ohm 9.4, momento y rotación 10, fluidos 14.3, elasticidad 12.3, máquinas térmicas 4.2 y potencia en CA 15.4. Para otros bloques se cita el volumen y capítulo original de Castaño y Morán, sin inventar una página precisa de ejemplo.

Esto **NO** constituye 68 citas literales verificadas: **0/68** cuentan todavía con atribución literal corroborada. El manifiesto de los 68 deja esta distinción explícita. La bibliografía no se presenta como licenciamiento para reproducir los libros.

### 5. Interfaz, accesibilidad, datos, impresión y PWA
- Integración de `js/bibliografia-j.js`, con 68 referencias visibles en la teoría, descripciones accesibles, enlaces externos seguros y foco de teclado.
- Chromium a 390 y 1440 px: 13 bloques y 68 apartados, sin desbordamientos ni errores JS en las rutas comprobadas. Apertura/cierre del acordeón con Enter y enlace con `rel="noopener noreferrer"`.
- Regresión funcional anterior: calculadora, ajustes, historial, copia JSON y PDF A4, sin notificación flotante ni páginas huérfanas en el caso probado.
- `sw.js` actualiza la caché a `techcalc-v115j-20261129`, precarga el nuevo JS y elimina H e I en la prueba **simulada**. Se conserva `techcalc.v101.` para datos previos.
- Pendientes **críticos**: PWA y persistencia real en HTTPS/móvil tras reinicio y actualización; impresión en el sitio público; accesibilidad NVDA/VoiceOver y Firefox/Android reales.

### 6. Matriz de verificación y decisión
| Actuación | Estado | Riesgo / límite |
|---|---|---|
| Regresión de entrada | 687/687 | Local, base I |
| Regresión final | 717/717 | Local, regresión y pruebas específicas J |
| Conservación funcional | 13/60/192 | Estructura y pruebas, no certificación física de hardware |
| 216 hojas | Mapa completo | Semántica científica integral pendiente |
| 37 hojas referenciadas | Renderizadas | Solo 13 casos cotejados exhaustivamente |
| 52 grupos de problema/página | Agrupados | No identidad científica de todas sus variantes |
| 13 muestras originales | Cotejo manual/numérico | Casos puntuales, no aprobación de los 153 |
| 68 fichas con bibliografía | Incorporadas | 0 páginas literales exactas acreditadas |
| 16 ZIP / 146 miembros | Lectura, CRC y hashes OK | Interpretación científica pendiente |
| 40 PDF + 6 DOC | Extracción temática OK | Sin revisar todas las respuestas |
| Navegador y PDF | Chromium 390/1440 OK | En memoria, sin HTTPS ni móvil físico |
| Caché H/I→J | Simulación OK | Actualización real no comprobada |

**Decisión:** entregar ZIP J como **versión acumulativa de desarrollo**, no declarar terminadas las tareas maestras 01–09. La mayor brecha restante es científica: (a) cotejar los 140 tipos de ejercicios referenciados que aún faltan, (b) leer/validar individualmente los apartados de las 216 hojas y el contenido de los archivos históricos, (c) asignar fuentes específicas comprobadas a los 68 ejemplos. En la siguiente fase hay que priorizar esos cotejos y pruebas HTTPS reales si se dispone de la URL publicada.

### 7. Archivos y reproducibilidad
- `auditoria_J/`: oráculos independientes de 13 bloques, agrupación de 52 problemas, trazabilidad 192 tipos, bibliografía 68 ejemplos, mapa de 216 hojas, 146 miembros de ZIP, muestra textual 40 PDF/6 DOC.
- `tests/increment-J-audit.test.mjs`: 30 nuevas pruebas; `tests/browser_incremento_j.py` inspecciona el nuevo módulo y teclado.
- `MANIFIESTO_FUENTES_J.csv`, `CAMBIOS_INCREMENTO_J.md`, `GUIA_PRUEBAS_INCREMENTO_J.md` y `CONTROL_TAREAS_v1.15.md` permiten continuar sin sustituir el historial.
