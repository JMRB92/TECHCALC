# INFORME CRÍTICO DE AUDITORÍA — TECHCALC v1.15, INCREMENTO G

**Fecha:** 29 de noviembre de 2026. **Objeto:** continuidad acumulativa de la versión F y ampliación didáctica de los 13 bloques. **Estado:** candidato entregable de incremento, no publicación final certificada.

## 1. Resumen ejecutivo

El incremento G incorpora una capa didáctica estructurada en los **68 apartados ya existentes** de los **13 bloques**, con cinco elementos por apartado: desarrollo conceptual original, fórmula/despejes, ejemplo trabajado, unidades/condiciones de validez y error frecuente. Se integraron **13 esquemas SVG**, uno por bloque, y una vista ampliada de los formularios. Las **60 calculadoras** y los **192 tipos de ejercicios** siguen en el proyecto; no se ha sustituido ni eliminado el motor heredado.

El primer test sobre el ZIP F recuperado fue **481/481**. La suite después del incremento G es **536/536**. Las 55 comprobaciones adicionales se distribuyen en verificación por bloques, renderizado, cálculos testigo, caché y cobertura, no en 55 nuevas calculadoras. Las pruebas de navegador recorrieron los 13 bloques a 390 px y 1440 px, tanto teoría como formulario, y no detectaron errores de ejecución ni desplazamiento horizontal de página. También pasaron los recorridos F y v1.14 en Chromium a ambas anchuras.

**Valoración:** avance real en cantidad y organización de contenidos, con pruebas técnicas reproducibles. Sin embargo, NO equivale a una auditoría científica exhaustiva del corpus ni a una validación de la PWA desplegada.

## 2. Material original y procedencia

Se recuperó el archivo histórico `++EJERCICIOS-20261120T111010Z-1-001.zip` (aprox. 344 MB; **492 entradas**, entre ellas **226 PDF** y **111 DOC**). Se extrajeron y revisaron para este incremento **17 documentos PDF seleccionados**. Las fuentes relevantes constan en `MANIFIESTO_FUENTES_G.csv` con SHA-256, número de páginas y disponibilidad de texto. En los documentos de temario.com y algunas series Andalucía se pudo extraer texto para contrastar enfoque, fórmulas y terminología. No se ha revisado íntegramente cada documento o problema.

Los libros **`Libro Ejercicios repaso volumen1.pdf`** y **`...volumen2.pdf`** son fundamentalmente escaneos: la extracción automática no permitió contrastar sistemáticamente su texto. Las referencias a tratamientos térmicos (B6) y transmisión (B7) proceden en parte del contenido anterior auditado, y **su contraste completo con las páginas escaneadas continúa pendiente**. Evitar atribuciones falsas: ninguna fuente externa se copia en el ZIP.

## 3. Cobertura por bloques y limitaciones científicas

- **B1 (7 apartados):** bases, Boolean, puertas, minterminos, Karnaugh, NAND/NOR y redes. Comprobar futuras traducciones de cronogramas físicos.
- **B2 (9):** BCD, codificación, displays, MUX, comparación, sumadores, biestables y contadores. Distinguir activación alta/baja y condiciones prohibidas.
- **B3 (5):** Ohm, Kirchhoff, potencia, mallas/nudos y equivalentes. Modelos concentrados y sistemas singulares.
- **B4 (5):** máquinas CC, excitación, arranque, par y estabilidad. Curvas de par didácticas no equivalen a especificaciones de fabricante.
- **B5 (5):** fases, regla de la palanca, diagramas, Fe–Fe₃C y calor. Gráficos orientativos y composiciones de referencia documentadas.
- **B6 (5):** temple/recocido, TTT, interpolación y tiempos. Transformación parcial sin porcentajes inventados; auditoría visual de libro pendiente.
- **B7 (5):** poleas, engranajes, trenes, potencia y rendimiento. Separación de relación geométrica y factibilidad; libro escaneado pendiente.
- **B8 (5):** presión, caudal, cilindros, válvulas y secuencias. Distinguir presión absoluta/manométrica y áreas de avance/retorno.
- **B9 (5):** tracción, Hooke, dimensionado, dureza y energía. Restricción elástica explícita.
- **B10 (4):** energía, caída de tensión, sección y esquemas. Contenido de fuentes **históricas** que no debe confundirse con REBT vigente ni con instrucciones profesionales.
- **B11 (4):** transferencias, lazo, Routh y error estacionario. Validez de teorema del valor final condicionada a estabilidad.
- **B12 (4):** primer principio, Carnot, COP y motores. Kelvin obligatorio en relaciones termodinámicas.
- **B13 (5):** senoidales, RLC, potencia, trifásica y motor asíncrono. Signo de reactancia y distinción línea/fase.

## 4. Evidencias y alcance de las pruebas

**Confirmado con pruebas:** orden de los 13 bloques; 60 herramientas que producen resultados válidos con sus formularios predeterminados; existencia y autocorrección de las 192 familias bajo variantes; conservación de módulos F; 68/68 ampliaciones alineadas con su apartado; presencia de fuentes; 13 esquemas accesibles mediante título y `aria-label`; 13 ejemplos matemáticos testigo independientes; referencias PWA existentes en disco y caché nueva. Son **536/536 tests Node.js**.

**Confirmado visualmente en Chromium en memoria:** 13 teorías y 13 formularios a 390 y 1440 píxeles, navegación por pestañas, detalles desplegables, SVG y ausencia de desbordamiento de página/errores JS. Se inspeccionaron capturas y se corrigieron dimensiones de B8, retorno de B11 y proporcionalidad del gráfico de B5. También se repitieron tests de navegador F y v1.14.

**NO confirmado:** publicación real de GitHub Pages, funcionamiento fuera de línea tras instalación, actualización real de la caché de una PWA previa, navegadores Firefox/Safari, Android, impresión/PDF final desde la web pública, lector de pantalla, pruebas de carga ni auditoría matemática independiente de todos los 68 ejemplos.

## 5. Hallazgos críticos y riesgos ordenados

**ALTO · Verificación incompleta contra corpus original.** El corpus tiene cientos de documentos y los libros de referencia están escaneados. Aunque el contenido nuevo presenta coherencia, no puede declararse fuente verificada página a página. Mitigación: mapa fuente-apartado-página, inspección manual y revisión independiente antes de cerrar la teoría.

**ALTO · PWA publicada no comprobada.** La navegación localhost fue bloqueada por la infraestructura y los tests visuales se realizaron en documento en memoria. El test de service worker comprueba solo la lista de recursos, no su instalación, actualización ni comportamiento sin red. Mitigación: despliegue controlado en GitHub Pages y pruebas de actualización desde F y reinicio offline.

**MEDIO · Auditoría científica no exhaustiva.** La suite incluye cálculos testigo y 192 modelos antiguos, pero **no recalcula de forma independiente los 68 nuevos ejemplos ni contrasta cada relación contra una página original**. Hay riesgo residual de erratas, símbolos ambiguos y convenciones variantes. Mitigación: tabla de revisión editorial con doble verificación.

**MEDIO · Gráficos simplificados y legibilidad.** Los SVG son diagramas instructivos, no diagramas certificados; el TTT es cualitativo y la curva tensión-deformación es esquemática. Se corrigieron errores de cotas/proporciones y superposición de trazos detectados en el incremento. Pendiente comprobar todas las etiquetas con lectores de pantalla y en más tamaños.

**MEDIO · Fórmulas tipográficas.** Las fórmulas usan texto y símbolos Unicode, no MathML con navegación semántica. En pantallas estrechas los diagramas admiten desplazamiento interno. Mitigación: accesibilidad matemática, contraste y alternativa textual completa.

**BAJO · Mantenimiento de tests anteriores.** Una prueba F comprobaba la cadena literal de la caché F y falló correctamente cuando se versionó G. Se actualizó para aceptar cachés F/G conservando todos los módulos F y se añadió una prueba G estricta que exige `techcalc-v115g-20261129`. No se alteró la aplicación para burlar esa prueba.

## 6. Integridad acumulativa comprobada

Se compararon byte a byte todos los archivos del ZIP de Incremento F con el árbol G. El cotejo arroja **151 archivos idénticos**, **6 modificados** y **0 eliminados**; los nuevos archivos se inventarían en `INTEGRIDAD_CODIGO_G.csv`. Permanecen idénticos los módulos de cálculo y catálogo (`js/catalog.js`, `js/calculators.js`, `js/exercises.js`) y todos los repositorios de ejercicios F y anteriores. Los cambios funcionales están contenidos en `js/view.js`, hojas de estilos, capa nueva de teoría/gráficos, caché y pruebas. Esta comparación prueba conservación de archivos; no equivale por sí sola a garantizar ausencia de errores en ejecución.

## 7. Juicio y siguiente incremento recomendado

El incremento G se considera **implementado y técnicamente comprobado** en su alcance: ampliación 68/68, diagramas 13/13, modelos conservados y regresiones correctas. **No se considera cerrado** el desarrollo global de TECHCALC: quedan la auditoría documental de fuentes escaneadas y corpus completo, validación científica/lingüística de los 68 ejemplos, accesibilidad, pruebas de PWA y PDF real. Se mantienen sin tachar las tareas globales que dependen de esas comprobaciones.

**Incremento H sugerido:** contrastar visualmente las páginas correspondientes de los libros escaneados, verificar de manera independiente los 68 ejemplos y despejes (prioridad B5, B6, B7, B10, B11 y B13), mejorar accesibilidad de fórmulas y preparar pruebas de publicación real. No denominar versión final hasta cerrar esas evidencias.
