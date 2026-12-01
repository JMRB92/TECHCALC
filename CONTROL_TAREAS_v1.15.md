# TECHCALC — Control de tareas y mejoras

**Versión objetivo:** v1.15 (ampliación educativa). **Esta entrega:** cierre científico consolidado de lógica y sistemas digitales (bloques 1–2), sin incremento nominal; cotejo directo de hojas originales, corrección de atribuciones bibliográficas y salvaguarda de respuestas. Se preserva todo el historial previo y se distinguen los bloqueos externos. No constituye certificación literal del corpus completo.

## Base conservada

- [x] Conservar los 13 bloques en orden y las 60 herramientas existentes.
- [x] Conservar los arreglos críticos documentados en v1.14.
- [x] Ejecutar la batería de regresión de v1.14 (256/256 grupos correctos).
- [x] Ejecutar la regresión del incremento A (261/261 pruebas correctas).

## Hoja de ruta v1.15 (secuencia obligatoria)

- [ ] **01. Auditoría crítica ampliada:** código, uso real, accesibilidad, PWA, PDFs, fórmulas, errores y diferencias con el corpus. Inventario de prioridades.
- [ ] **02. Corrección de incidencias:** arreglar por prioridad; cada cambio debe tener una prueba específica antes del siguiente.
- [ ] **03. Banco de ejercicios:** inventariar fuentes PDF/Word/ZIP, desduplicar por enunciado, clasificar por bloque/subtema y validar las respuestas antes de publicar.
- [x] **04. Ejercicios mejorados:** variantes básicas, intermedias y avanzadas verificadas en los 153 tipos referenciados; modos practicar y aprender; examen local de 5/10 preguntas con filtros por bloque/procedencia, ocultación de respuestas hasta corregir e impresión; 192 tipos y sus criterios de corrección funcionalmente comprobados. **Esto no certifica el cotejo científico del libro, que pertenece a la tarea 03 y permanece abierta.**
- [ ] **05. Ilustraciones completas:** diagramas Fe–C, puertas lógicas, circuitos, poleas, TTT, neumática, ensayos, control, térmicas y CA. Validar fuentes y precisión gráfica.
- [ ] **06. Teoría ampliada:** reorganizar capítulo a capítulo utilizando las fuentes originales; incluir conceptos, ecuaciones, unidades, esquemas, problemas resueltos, errores frecuentes.
- [x] **07. Interfaz didáctica:** mejorar búsqueda por problema, herramientas recomendadas, fichas visuales, navegación y adaptabilidad móvil. Cerrada en V con cobertura de los 192 tipos y las 60 herramientas en Chromium a 390 y 1440 px.
- [ ] **08. Pruebas integrales:** regresión de las 60 herramientas, ejercicios añadidos, accesibilidad, impresión, caché y datos locales.
- [ ] **09. Auditoría final y publicación:** informe de errores solucionados/pendientes y ZIP final para GitHub Pages.

## Incremento A: soporte visual inicial (realizado y verificado)

- [x] Crear componente reutilizable de ilustraciones SVG en ejercicios.
- [x] Representar gráficamente la regla de la palanca y el corte eutectoide Fe–Fe₃C, con hipótesis expresas.
- [x] Añadir esquema de puerta lógica con entradas sin revelar la salida.
- [x] Añadir descripciones accesibles, adaptación móvil y test de datos inválidos.
- [x] Ejecutar batería de regresión ampliada: **261/261 pruebas correctas**.
- [x] Comprobar los tres SVG aislados en Chromium, a 390 y 1440 píxeles, sin desbordamiento horizontal.
- [ ] Inspección visual real en GitHub Pages (el navegador automatizado bloquea direcciones locales en este entorno).

**Advertencia:** los gráficos añadidos son esquemas didácticos, no reemplazan diagramas científicos completos. La auditoría documental exhaustiva del repositorio y la ampliación de ejercicios todavía están pendientes. No marcar esos apartados como terminados.

## Incremento B: revisión y corrección de la práctica visual (realizado y verificado)

- [x] Reproducir un defecto del generador: semillas consecutivas no diversificaban adecuadamente las primeras variantes.
- [x] Mezclar las semillas antes del generador para ampliar la variedad sin perder reproducibilidad dentro de esta versión.
- [x] Corregir la simbología funcional rectangular de las puertas Y, O, XOR, NAND y NOR, incluida la burbuja de negación.
- [x] Añadir diagramas de resistencias serie/paralelo que no revelan R equivalente.
- [x] Añadir dibujo de transmisión por correa con velocidades, diámetros y advertencia de que no está a escala.
- [x] Añadir eje temporal logarítmico para ejercicios de TTT sin inventar curvas cinéticas.
- [x] Actualizar a v1.15 la etiqueta de los PDF impresos y versionar la nueva caché PWA.
- [x] 267/267 pruebas automáticas aprobadas, incluidas seis pruebas adicionales.
- [x] Inspeccionar nueve esquemas en Chromium a 390 y 1440 píxeles mediante inserción HTML en memoria, sin desbordamiento de la página.
- [ ] Verificar el funcionamiento y la instalación PWA en la URL publicada en GitHub Pages.
- [ ] Auditar e incorporar sistemáticamente los ejercicios originales del repositorio de documentos.
- [ ] Crear representaciones completas y científicamente contrastadas (en particular el diagrama Fe–Fe₃C, no solo el corte de composición).
- [ ] Ampliar las familias con escasa diversidad (por ejemplo, Karnaugh, hierro-carbono y TTT).

**Atención:** las nuevas semillas cambian los datos del ejercicio asociado a un identificador de semilla de versiones anteriores. Durante esta versión los resultados se mantienen deterministas.


## Incremento C — Banco del repositorio (Bloques 1–3, terminado y probado)

- [x] Reabrir las hojas originales de los libros y contrastar los problemas seleccionados (Vol. I, páginas 11, 14–15, 51, 53–55, 57, 61 y 73–77).
- [x] Crear **28 nuevos tipos de ejercicios**: 7 del Bloque 1, 9 del Bloque 2, 12 del Bloque 3; total actual **67 tipos de práctica**.
- [x] Separar **20 subapartados con datos originales reformulados** y **8 adaptaciones didácticas**; no atribuir datos inventados a un problema del libro.
- [x] Mostrar fuente, número de página, nivel y procedencia sin copiar páginas del libro a la app.
- [x] Ofrecer selector de procedencia: todos / libros / generados; mantener el filtro dentro del bloque correspondiente.
- [x] Resolver cada tipo con procedimiento matemático reproducible y autocorrección, con variantes deterministas.
- [x] Documentar y aislar la contradicción RS de la p. 61; mantener NAND activo bajo y NOR activo alto en dos modelos diferentes.
- [x] Dibujar redes originales SVG de tres resistencias en serie, tres en paralelo y circuito mixto, sin revelar resultados.
- [x] Probar **301/301** grupos automáticos, incluido el banco documental y las regresiones antiguas.
- [x] Probar filtros, procedencia, pistas, resultados y esquemas en Chromium a **390 y 1440 px**, sin errores de ejecución ni desplazamiento horizontal de la página.
- [x] Repetir pruebas desde el ZIP descomprimido: 301/301 tests y recorrer en Chromium los 60 formularios y los 13 temarios.
- [ ] Integrar otros problemas del repositorio completo, especialmente Bloques 4–13; los 28 tipos de este incremento NO equivalen a auditar todo el corpus.
- [ ] Auditar diagramas avanzados completos (Fe–Fe₃C, TTT y esquemas temporales) y ampliar teoría.
- [ ] Verificar PWA real, impresión final y navegadores distintos de Chromium en GitHub Pages.

**Próximo paso:** incremento D, ampliación de ejercicios de Bloques 4–6 con verificación individual y gráficos Fe–Fe₃C/TTT revisados. A continuación, Bloques 7–13, teoría y auditoría final.


## Incremento D — Ejercicios de los Bloques 4, 5 y 6 (terminado y probado)

**Bloque 4 — Motor de corriente continua**

- [x] Reabrir las páginas impresas 85–87 y 104–106 del Volumen I; identificar condiciones y operaciones de los problemas 1, 2, 3 y 13.
- [x] Implementar **14 tipos nuevos** con datos originales reformulados y variantes didácticas etiquetadas.
- [x] Corregir el redondeo anticipado de la raíz del problema 13 en la referencia de autocorrección.
- [x] Ejecutar y aprobar la batería independiente de B4 (3 grupos de pruebas).

**Bloque 5 — Diagramas de fases**

- [x] Reabrir las páginas 127 y 163–167: problemas 4, 20 y 21.
- [x] Implementar **21 tipos nuevos**, incluidas 10 interpolaciones tabulares y cálculos de fases/microconstituyentes.
- [x] Detectar y eliminar una adaptación incorrecta: la aleación de 4,30 % C no puede tratarse como eutéctica al cambiar su composición.
- [x] Dibujar gráfico de líquidus y sólidus desde los seis valores tabulados originales.
- [x] Añadir ilustración Fe–Fe₃C con puntos numéricos de referencia y curvas cualitativas claramente diferenciadas.
- [x] Hacer explícitas las dos convenciones de composición del calculador Fe–Fe₃C (anterior y del libro) sin borrar la previa.
- [x] Aprobar las pruebas B5 específicas y de compatibilidad con el motor anterior.

**Bloque 6 — Tratamientos térmicos**

- [x] Reabrir páginas 171–173 y transcribir las **siete isotermas** de inicio y fin del problema 2.
- [x] Implementar **7 tipos nuevos** sin inventar porcentajes de transformación ni confundir TTT con CCT.
- [x] Dibujar curvas TTT desde los puntos originales, en escala logarítmica y con posibilidad de marcar un tiempo e isoterma.
- [x] Añadir botón para cargar la tabla original a las dos calculadoras TTT existentes.
- [x] Aprobar pruebas B6 individuales.

**Integración y calidad**

- [x] Mantener los 13 bloques en orden y las 60 calculadoras previas.
- [x] Total de **109 tipos de ejercicios** (67 anteriores + 42 nuevos).
- [x] **357/357 pruebas Node.js** de la carpeta completa aprobadas.
- [x] Navegación, filtros, gráficos, calculadoras y carga de datos comprobados en Chromium a **390 y 1440 px**, sin errores JavaScript ni desbordamiento de página.
- [x] Mejorar la lectura de los SVG en móvil con desplazamiento horizontal solo en el gráfico.
- [ ] Auditar cada documento y cada problema del ZIP de materiales: solo se ha verificado directamente la selección citada.
- [ ] Verificar actualización PWA, almacenamiento e impresión final en GitHub Pages/Android/Firefox.
- [ ] Validar experimentalmente las fronteras completas del Fe–Fe₃C y curvas cinéticas más detalladas si se pretende lectura cuantitativa del dibujo.
- [ ] Completar los ejercicios restantes de los Bloques 7–13, su teoría extensa y la auditoría final.

**Siguiente incremento E:** ejercicios de los Bloques 7, 8 y 9; mecanismos, neumática/hidráulica y ensayos de materiales, con esquemas originales y pruebas secuenciales.


## Incremento E — Ejercicios de los Bloques 7, 8 y 9 (terminado y probado)

**Bloque 7 — Transmisiones**

- [x] Examinar directamente volumen II, problema 3 (pp. 17–18) y problema 17 (p. 35).
- [x] Incorporar **11 tipos nuevos** de relación de transmisión, velocidad, par, potencia, cambio de diámetro y mecanismo planetario.
- [x] Detectar y corregir el despeje del apartado 2 de p. 18: se pide cambiar el diámetro **motriz**; resultado original **15 cm**, no 20 cm.
- [x] Advertir que el planetario 42/21/12 del libro no satisface la geometría coaxial estándar, aunque su relación de Willis se calcule.
- [x] Aprobar las **4 pruebas específicas** del bloque 7 y variantes/autocorrección.

**Bloque 8 — Neumática e hidráulica**

- [x] Examinar directamente volumen II, problemas 1–2 (pp. 61–62).
- [x] Incorporar **12 tipos nuevos**: cilindros simple/doble efecto, fuerza de avance y retorno, volumen, consumo, caudal y potencia media.
- [x] Distinguir presión manométrica de absoluta en consumos referidos a presión atmosférica.
- [x] Reproducir resultados numéricos originales para 30 mm, 8 bar, 8 ciclos/min y rendimiento del 85 %.
- [x] Advertir que `η·p·Q` del libro no representa la potencia neta descontando el trabajo del muelle de retorno.
- [x] Aprobar las **4 pruebas específicas** del bloque 8 y variantes/autocorrección.

**Bloque 9 — Ensayos mecánicos**

- [x] Examinar directamente volumen II, problema 2 (p. 95) y problema 6 (pp. 102–103).
- [x] Incorporar **12 tipos nuevos** de sección, tensión, deformación, alargamiento, resistencia, ductilidad y módulo de resiliencia.
- [x] Limitar la ley de Hooke a cargas situadas en el tramo proporcional especificado.
- [x] Diferenciar tres subapartados derivados didácticamente de los originales y etiquetarlos como **adaptaciones** incluso cuando se conservan los datos originales.
- [x] Documentar discrepancia conceptual en resiliencia del libro (ε=0,016 y σ_y,conv=118,5 MPa): cálculo de área triangular, no energía elástica experimental certificada.
- [x] Aprobar las **4 pruebas específicas** del bloque 9 y variantes/autocorrección.

**Ilustraciones, integración y empaquetado**

- [x] Añadir SVG original de correas/poleas, tren planetario, cilindros de simple y doble efecto, probeta y diagrama tensión-deformación anclado en datos reales.
- [x] Impedir que el dibujo revele la respuesta antes de la autocorrección y señalar cuando no está a escala o es esquemático.
- [x] Mantener los **13 bloques ordenados**, las **60 calculadoras** y los **109 tipos anteriores**; banco total: **144 tipos (35 nuevos)**.
- [x] Superar **409/409 pruebas Node.js** de todo el proyecto, incluidas 5 pruebas de SVG nuevas y 12 de bloques.
- [x] Probar en Chromium los **35 tipos nuevos** en 390 y 1440 px, con filtros, procedencia, gráficos y autocorrección, sin errores JavaScript ni desbordamiento de la página.
- [x] Actualizar versión de caché y precargar los dos nuevos módulos de ejercicios y diagramas.
- [ ] Auditar individualmente todos los ejercicios que aún no se han seleccionado del repositorio de documentos.
- [ ] Comprobar actualización PWA, impresión PDF y persistencia de datos en la URL publicada, en Android y Firefox.
- [ ] Completar los Bloques 10–13, su teoría extensa, nuevos diagramas y auditoría editorial final.

**Siguiente incremento F:** ampliar ejercicios originales de los Bloques 10, 11, 12 y 13; representar esquemas eléctricos, lazos de control, ciclos térmicos y fasores. Continuar tachando solo tareas implementadas y verificadas.

## Incremento F — Bloques 10–13: ejercicios y esquemas (terminado y probado)

**Bloque 10 — Instalaciones eléctricas**
- [x] Examinar directamente volumen II, problemas 1–5, pp.117–121.
- [x] Incorporar **10 tipos** de interpretación y seguridad de circuitos unipolares, bipolares, toma independiente y conmutación doble/triple.
- [x] Documentar explícitamente que 220 V y los esquemas históricos no constituyen conformidad con el REBT actual.
- [x] Aprobar **3 tests específicos**, procedencia y variantes.

**Bloque 11 — Sistemas automáticos y control**
- [x] Contrastar problema 10 (pp.137–138) y problema 12 (p.139).
- [x] Incorporar **11 tipos** con Routh `−34 < k < 5` y reducción de bloques estáticos adaptados.
- [x] Implementar diagramas de lazos y bloques con retorno; etiquetar ganancias numéricas inventadas como adaptaciones.
- [x] Aprobar **4 tests específicos**, fuentes y límites estrictos.

**Bloque 12 — Máquinas térmicas**
- [x] Contrastar problema 19 (p.181, freno de Prony) y problema 4 (p.187, frigorífico/bomba de calor).
- [x] Incorporar **13 tipos** de cálculo de par, potencia, cilindrada y balances/coproductos COP.
- [x] Añadir gráficos de freno de Prony, secuencia 2T y ciclo frigorífico esquemático con advertencias de validez.
- [x] Aprobar **4 tests específicos** y recalcular sin redondeo prematuro.

**Bloque 13 — Corriente alterna**
- [x] Contrastar pp.201, 203 y 205 (problemas 2–4, resistivo, R–L y R–C).
- [x] Incorporar **14 tipos** y corregir el signo de Q (+L/−C) y el ángulo sin perder precisión.
- [x] Añadir SVG de circuitos, triángulos de impedancias y ondas senoidales cualitativas con fase no a escala.
- [x] Aprobar **5 tests específicos**, valores originales y variantes.

**Integración F**
- [x] Conservar los 13 bloques, las 60 calculadoras y los 144 tipos anteriores; **192 tipos** acumulados (48 nuevos).
- [x] Superar **481/481 pruebas Node.js** en la carpeta de desarrollo.
- [x] Comparar los **144 tipos heredados** y sus **288 resultados de dos variantes** con una instantánea independiente de E.
- [x] Comprobar los 48 tipos nuevos y los 4 esquemas en Chromium a 390 y 1440 px, sin errores de ejecución y sin desbordamiento horizontal.
- [x] Repetir pruebas de navegador del incremento E y de v1.14.
- [x] Actualizar versión de caché `techcalc-v115f-20261129` y precargar nuevos archivos JavaScript.
- [ ] Auditar exhaustivamente todos los problemas no seleccionados del repositorio de documentos.
- [ ] Validar en GitHub Pages real la actualización PWA, impresión PDF, datos persistentes y accesibilidad.
- [ ] Ampliar en profundidad la teoría y gráficos de cada bloque, contrastando origen de fórmulas y límites.
- [ ] Realizar auditoría editorial/científica global y cerrar el plan de cobertura previsto.

**Siguiente incremento G propuesto:** teoría expandida y reorganización didáctica completa, con nuevos ejemplos y diagramas, seguidos de auditoría global; mantener la trazabilidad y la comprobación secuencial.


## Incremento G — Teoría ampliada de los 13 bloques (implementación y verificación técnica)

**Alcance real:** se han enriquecido los 68 apartados previos sin eliminar ninguno y sin alterar los 60 motores de cálculo ni los 192 tipos de ejercicios. Cada apartado nuevo incorpora explicación propia, fórmulas y despejes, ejemplo numérico, unidades/hipótesis y error frecuente. Además se incluyen 13 diagramas SVG originales y el formulario muestra relaciones adicionales. La organización por cinco dimensiones se aplica de forma homogénea en todos los capítulos.

**Bloques incorporados y probados individualmente:**

- [x] 01. Electrónica digital básica: 7/7 apartados y gráfico de puerta Y.
- [x] 02. Circuitos combinacionales y secuenciales: 9/9 apartados y multiplexor.
- [x] 03. Circuitos de CC: 5/5 apartados y circuito en serie.
- [x] 04. Motores de CC: 5/5 apartados y balance de potencias.
- [x] 05. Diagramas de fases: 5/5 apartados y regla de la palanca con segmentos proporcionales.
- [x] 06. Tratamientos térmicos: 5/5 apartados y diagrama TTT cualitativo, **no** curvas físicas nuevas.
- [x] 07. Transmisión de movimiento: 5/5 apartados y poleas con transmisión ideal.
- [x] 08. Neumática e hidráulica: 5/5 apartados y cilindro con cotas de diámetro corregidas.
- [x] 09. Ensayos mecánicos: 5/5 apartados y curva σ–ε esquemática.
- [x] 10. Instalaciones eléctricas: 4/4 apartados y gráfico de criterios de seguridad.
- [x] 11. Sistemas automáticos: 4/4 apartados y esquema de realimentación sin cruces sobre el bloque sensor.
- [x] 12. Máquinas térmicas: 4/4 apartados y esquema de balance de calor y trabajo.
- [x] 13. Corriente alterna: 5/5 apartados y triángulo de impedancias ideal (X positiva).

**Regresión y presentación:**

- [x] Importar de nuevo el paquete completo F y superar inicialmente 481/481 pruebas Node.js.
- [x] Verificar la cobertura 68/68 y la correspondencia uno a uno entre contenidos y apartados.
- [x] Ejecutar **536/536 pruebas Node.js** en el código G, incluidas las 60 calculadoras, los 192 modelos de ejercicios y las comprobaciones nuevas.
- [x] Recorrer en Chromium los 13 temas y sus formularios a **390 px y 1440 px**, con 26 rutas de teoría y 26 de formulario, sin errores JavaScript ni desplazamiento horizontal de página.
- [x] Ejecutar las regresiones de navegador F y v1.14 en Chromium a ambas anchuras.
- [x] Corregir la representación del diámetro del cilindro y el trazado de retorno de lazo; inspeccionar los SVG de muestra tras los cambios.
- [x] Incluir los dos módulos G en la caché y validar por test la existencia de todos los archivos precargados.

**Pendientes: no se tachan hasta validar de forma independiente:**

- [ ] Auditar visualmente, página a página, el contenido de los **dos libros originales escaneados** de Vol. I y II y su correspondencia completa con los bloques 6 y 7.
- [ ] Validar científicamente de forma independiente los **68 ejemplos** y todas las nuevas relaciones contra la fuente/página exacta (la prueba actual incorpora cálculos testigo, no 68 validaciones numéricas independientes).
- [ ] Revisar el corpus original completo (492 entradas, incluidos PDF/Word y archivos auxiliares); clasificar contenido no incluido o redundante.
- [ ] Someter los 13 SVG a comprobaciones de accesibilidad por lector de pantalla y revisión gráfica editorial detallada.
- [ ] Probar PWA real y actualización de caché en GitHub Pages, Android y Firefox. El entorno bloquea localhost para esa verificación.
- [ ] Verificar impresión y exportaciones PDF directamente desde el despliegue publicado.
- [ ] Realizar auditoría científica y editorial final de la plataforma, con evidencia de pruebas de usuario y publicación.

**Estado:** incremento G entregable como ZIP acumulativo para revisión, pero no se declara finalizada la tarea global 06 «Teoría ampliada» ni la 08 «Pruebas integrales», porque permanecen las verificaciones documentales y de despliegue citadas. La siguiente etapa recomendada es **Incremento H — Auditoría editorial/científica y comprobación de las fuentes escaneadas**, seguida de accesibilidad, PWA y PDF.


## Incremento H — Auditoría científica/documental y accesibilidad (29/11/2026)

**Recuperación y verificaciones automatizadas**

- [x] Partir del ZIP G original sin reconstruir el proyecto ni borrar archivos históricos. Regresión de entrada **536/536**.
- [x] Auditar individualmente **68 ejemplos** con 68 pruebas independientes de consistencia numérica, lógica o cualitativa y mantener 68/68 unidades visibles.
- [x] Verificar **20 relaciones algebraicas y comprobaciones cruzadas** (7 de la primera batería H más 13 nuevas pruebas, una por bloque), incluida distinción de error de seguimiento, polos y pares, presiones y signos.
- [x] Corregir y probar los ejemplos TTT del Bloque 6 frente al **volumen I, pp. 172–173**: 600 °C, **inicio 1,58 s y fin 8,91 s**.
- [x] Corregir y probar el ejemplo de poleas del Bloque 7 frente al **volumen II, problema 3, p. 17**: 10/30 cm y 3.000/1.000 rpm; rendimiento separado de relación cinemática.
- [x] Precisar interpretaciones de Hooke, error de comparación/seguimiento, número total de polos, hipótesis de neumática, motor y enfriamiento TTT/CCT.
- [x] Examinar visualmente los **dos índices originales** y **una doble página seleccionada por cada uno de los 13 bloques** (26 páginas impresas); consignar posiciones e identificadores de PDF.
- [x] Localizar terminología relacionada en **11 documentos PDF complementarios** y generar manifiesto por bloque con SHA-256 de los dos libros y documentos de apoyo; comprobar integridad ZIP histórico (**492 entradas; 226 PDF; testzip correcto**).
- [x] Añadir a la interfaz de teoría la trazabilidad por volumen, capítulo y página de muestra, separando la revisión muestral de la auditoría íntegra.

**Accesibilidad y regresión**

- [x] Añadir descripción semántica y alternativa textual visible a **13 SVG**, con zona de desplazamiento lateral accesible por teclado en móvil.
- [x] Sustituir `role="tab"` indebido por navegación semántica con `aria-current="page"`; añadir enlace para saltar al contenido principal y foco visible.
- [x] Corregir el defecto de contraste en **modo oscuro** descubierto en las tarjetas; comprobar relación de contraste superior a 4,5:1 en las muestras medidas de Chromium.
- [x] Incorporar soporte `prefers-reduced-motion` y contraste de SVG sobre fondo oscuro.
- [x] Superar **653/653 pruebas de Node.js** en la carpeta completa, incluidos 68 casos específicos y preservación de 13 bloques, 60 calculadoras y 192 tipos.
- [x] Recorrer 13 rutas de teoría y 13 formularios en Chromium a **390 y 1440 px**, con 68 temas, SVG, fuente, navegación, descripciones, modo oscuro y sin errores de ejecución ni desbordamiento de página.
- [x] Crear caché `techcalc-v115h-20261129`, precargar módulo de trazabilidad y verificar integridad de recursos locales.

**Pendientes: no se tachan hasta verificación**

- [ ] Leer y contrastar **todas** las páginas de ambos volúmenes escaneados (92+124 páginas PDF) y los problemas no muestreados, más allá de los dos índices y 13 dobles páginas inspeccionadas.
- [ ] Auditar por completo el corpus de 492 entradas, incluidas las **111 DOC** y formatos auxiliares, desduplicando y clasificando los ejercicios originales no incorporados.
- [ ] Validación humana detallada y externa de TODAS las relaciones científicas, condiciones y soluciones en todos los contenidos de la plataforma, con bibliografía/páginas exactas para cada subapartado; las 68 pruebas no equivalen a revisión por pares ni a comprobación experimental.
- [ ] Realizar pruebas con lector de pantalla real (NVDA/VoiceOver), navegación íntegra por teclado y contrastes de todos los componentes, no solo muestras.
- [ ] Probar sobre **GitHub Pages real** la instalación y actualización PWA, datos persistentes, exportaciones PDF y almacenamiento en Android/Firefox.
- [ ] Cerrar la auditoría editorial/científica global y el plan maestro 01–09; no declarar versión final hasta las verificaciones pendientes.

**Siguiente incremento I propuesto:** auditoría documental página por página de los dos volúmenes, ampliación de la matriz de evidencias y verificación de accesibilidad y publicación real; mantener el control de tareas verificadas.

## Incremento I — Inventario, trazabilidad corregida y PWA/PDF (29/11/2026)

**Verificaciones realizadas:**

- [x] ~~Recuperar íntegramente el ZIP H y comprobar su regresión de entrada (653/653).~~
- [x] ~~Inventariar las 492 entradas del archivo histórico con CRC y SHA-256; detectar 105 grupos de duplicados exactos y 166 entradas repetidas, sin eliminar originales.~~
- [x] ~~Crear inventario técnico página a página de 216 hojas escaneadas (92 + 124), con dimensiones, prueba de imagen no vacía, hash y ausencia de texto extraíble.~~
- [x] ~~Muestrear accesibilidad textual de 226 PDF y 111 DOC y registrar los 16 ZIP anidados y sus 146 miembros; clasificar como tentativas, no bibliografía validada.~~
- [x] ~~Corregir cinco emparejamientos erróneos entre hoja PDF y página impresa en el índice H (bloques 1–5); actualizar aviso en interfaz y manifiesto I.~~
- [x] ~~Crear trazabilidad de los 192 tipos (153 con referencia, 39 sin ella), sin atribuir coincidencia científica no comprobada; inventariar los 68 ejemplos con fuente exacta marcada pendiente.~~
- [x] ~~Ejecutar seis variantes por cada uno de los 192 tipos (1.152 casos de autocorrección) y una respuesta errónea por tipo, con pruebas específicas.~~
- [x] ~~Probar importación/exportación de historial, favoritos y ajustes; simular actualización del service worker H→I y navegación offline de emergencia.~~
- [x] ~~Corregir impresión A4: ocultar notificaciones flotantes y evitar la última fila en página suelta; inspeccionar PDF generado en Chromium móvil y escritorio.~~
- [x] ~~Superar 687/687 tests Node.js y la navegación de teoría/formulario de 13 bloques en dos tamaños sin errores de ejecución.~~

**Pendientes que NO se tachan:**

- [ ] Leer y contrastar científicamente **todas las 216 hojas**, y cotejar físicamente los enunciados, datos y respuestas de los 153 tipos ligados a libro. El inventario técnico no cumple este objetivo.
- [ ] Auditar el contenido íntegro de los **226 PDF, 111 DOC, 16 ZIP anidados y demás material**, revisando problemas concretos, similitudes por enunciado y licencias; SHA-256 solo detecta duplicados binarios.
- [ ] Corroborar de modo independiente las **68 explicaciones y fórmulas** con las páginas específicas de fuente; el test interno no demuestra correspondencia bibliográfica.
- [ ] Validar todos los flujos de accesibilidad con NVDA/VoiceOver, teclado y dispositivos móviles reales.
- [ ] Validar instalación y actualización de PWA y conservación real de datos, offline e impresión/guardado PDF **en HTTPS de GitHub Pages**, Android y Firefox. Las pruebas actuales son locales/simuladas.
- [ ] Revisar de forma integral los 192 tipos con originales, casos límite y autocorrección científica externa; cerrar el plan maestro 01–09 solo tras verificarlo.

**Estado:** I acumulativo probado, no versión definitiva. Siguiente paso: incremento J, contraste científico dirigido de las 52 agrupaciones de problemas originales y revisión por lotes de hojas escaneadas; pruebas de despliegue real cuando sea posible.


## Incremento J — cotejo documental por grupos y bibliografía (29/11/2026)

- [x] Recuperar el ZIP acumulativo del incremento I y superar la regresión de entrada **687/687**.
- [x] Mantener 13 bloques, 60 calculadoras, 192 tipos y formatos históricos de exportación, comprobados en tests automatizados.
- [x] Construir un mapa de **216 hojas** (92+124) y miniaturas de inventario; generar páginas ampliadas para las **37 hojas** que reciben referencias de ejercicios.
- [x] Agrupar los **153 tipos referenciados** en **52 grupos de problema/página impresa**, registrando 39 tipos sin cita del libro.
- [x] Contrastar visual y numéricamente **13 tipos concretos**, uno por bloque, con hoja PDF, página impresa, número de problema y resultado, con oráculos independientes en pruebas.
- [x] Leer y comprobar CRC/SHA-256 de los **146 miembros** de los **16 ZIP anidados**; documentar el alcance de esta revisión técnica.
- [x] Extraer y clasificar preliminarmente el texto de **40 PDF y 6 DOC** seleccionados por su relevancia temática.
- [x] Identificar para los **68 ejemplos** una bibliografía temática accesible desde cada ficha; explicar expresamente que NO equivale a una cita literal.
- [x] Ejecutar y superar **717/717** pruebas Node.js tras los cambios, incluida actualización de caché H/I→J simulada.
- [x] Inspeccionar en Chromium los 13 bloques, 68 bibliografías, navegación con teclado y ausencia de desbordamiento en 390/1440 px; repetir guardado/exportación e impresión de cálculo A4.
- [ ] **Revisar científicamente una por una las 216 hojas:** el mapa y las miniaturas no son revisión semántica integral.
- [ ] Cotejar exhaustivamente los otros **140 tipos** relacionados con páginas de libro (153−13); no tachar hasta comparar enunciados, respuestas y condiciones.
- [ ] Verificar literal y bibliográficamente cada uno de los **68 ejemplos** frente a la publicación concreta; ahora solo tienen bibliografía conceptual y pruebas de coherencia.
- [ ] Revisar por enunciado/solución los PDF, DOC y los 146 miembros del corpus ZIP; sus hashes y lectura textual no garantizan exactitud de resultados.
- [ ] Validar publicación, actualización PWA, datos persistentes, desconexión y PDF desde HTTPS real y navegadores distintos.
- [ ] Probar con NVDA/VoiceOver y personas usuarias, además de ampliar controles de contraste y navegación compleja.

**Estado:** incremento J acumulativo validado en pruebas locales, **NO es la versión definitiva**. Ninguna tarea maestra 01–09 se tacha por la sola mejora parcial de J.

## Incremento K — Oráculos matemáticos, claridad de procedencia y nueva regresión

- [x] Recuperar el ZIP acumulativo J y superar la regresión inicial: **717/717** pruebas.
- [x] Elaborar un oráculo independiente para la **variante de semilla 0 de los 153 tipos referenciados**: 153/153 coincidentes. El nivel de contraste está documentado: 98 con datos visuales, 5 con topología de origen y números adaptados, y 50 recalculados desde enunciados TECHCALC.
- [x] Elaborar un oráculo independiente para **39 tipos generados** (semilla 0): 39/39 coincidentes.
- [x] Probar **24 semillas por cada uno de los 192 tipos**: 4.608 casos de integridad, valores finitos y autocorrección. **No** equivalen a 4.608 cotejos científicos externos.
- [x] Ampliar extracción técnica del corpus histórico con 26 PDF y 12 DOC adicionales; 37 con texto extraíble, 1 pendiente de inspección visual.
- [x] Distinguir en la propia interfaz que la cita de un libro no garantiza identidad literal ni cotejo exhaustivo de subapartados.
- [x] Incorporar preferencias `prefers-reduced-motion` y foco de teclado visible en estilos claro y oscuro.
- [x] Cambiar la caché a K manteniendo `techcalc.v101.` para datos y adaptar el test heredado de actualización a la versión efectiva.
- [x] Regresión ampliada **926/926** y pruebas Chromium en memoria para navegación de 13 bloques y 68 apartados a 390/1440 px.
- [x] Comprobar cálculo, historial, copia JSON y PDF A4 de 1 página en Chromium (390/1440) en entorno local de memoria.
- [x] Intentar prueba HTTP de PWA real y documentar el bloqueo `ERR_BLOCKED_BY_ADMINISTRATOR` sin marcarla como superada.
- [ ] **Confirmar coincidencia literal y solución completa** de todos los enunciados y subapartados de las 52 familias de problemas con el material escaneado, especialmente 50 oráculos calculados solamente desde el enunciado de la app.
- [ ] Auditar visualmente y científicamente las **216 hojas** completas; haberlas inventariado no equivale a examinarlas.
- [ ] Asociar una cita de página o sección **comprobada específicamente a los 68 ejemplos** (0/68 citas literales acreditadas).
- [ ] Validar científicamente de extremo a extremo las **492 entradas históricas**; la extracción de texto, hashes y CRC solo avalan lectura e integridad.
- [ ] Verificar accesibilidad con NVDA/VoiceOver y la PWA en GitHub Pages/HTTPS y móviles reales; el servidor HTTP local ha sido bloqueado.
- [ ] Cerrar el roadmap maestro 01–09: no se considera finalizada la auditoría científica integral ni la publicación.

**Próximo paso:** incremento L, lectura sistemática y cotejo semántico problema por problema, pruebas de lectores de pantalla y PWA sobre URL pública cuando exista, sin aumentar la base de ejercicios antes de cerrar las discrepancias.



## Incremento L — cotejo documental por familia y procedencia transparente (29/11/2026)

**Realizado y verificado:**

- [x] Recuperar el ZIP acumulativo completo K, comprobar su integridad CRC y ejecutar la regresión de entrada **926/926**.
- [x] Reabrir las portadas escaneadas y comprobar **nombres de autoría y editorial**: Rubén G. Castaño, José Ramón F. Morán, *Problemas de tecnología industrial*, CIM Ediciones, volúmenes I y II. **No se han inventado año ni ISBN**.
- [x] Generar un inventario técnico nuevo de **216 hojas escaneadas** (92+124) con dimensiones, contraste, huellas digitales de representación y presencia de texto extraíble. Este inventario NO certifica su contenido científico.
- [x] Mapear y conservar **52 familias originales**, **153 tipos referenciados** y **39 tipos propios** con CSV por tipo y familia.
- [x] Documentar en imágenes **10 familias** de problemas concretos (**31 tipos asociados**), registrando fuentes, valores contrastados, fórmulas, peculiaridades y limitaciones; no extender su dictamen a las otras 42 familias.
- [x] Verificar en los originales los resultados específicos de lógica OR/AND, sumador, Willis (2.666,67 y 6.000 rpm), tracción (8.250 MPa, 157,5 MPa, 6,50 %, 27,48 %), Routh (−34<k<5), función de bloques y balance simbólico de bomba de calor. Distinguir resultados de origen y ejemplos numéricos inventados.
- [x] Registrar las **cinco derivaciones de control** con topología de libro y valores nuevos, sin atribuirlos al documento original.
- [x] Actualizar **68 fichas bibliográficas** diferenciando autoría editorial verificada de bibliografía temática y dejando las páginas exactas del ejemplo **sin atribución literal (0/68)**.
- [x] Incorporar **fichas documentales accesibles en cada ejercicio de libro** (153 referencias), explicando cotejo visual, adaptación y riesgos, sin tocar motores de ejercicios ni autocorrección.
- [x] Leer técnicamente **38 documentos históricos adicionales** (27 PDF y 11 DOC): 37 con texto extraíble, 1 para revisión visual; registrar sin pretender revisión científica de todos sus resultados.
- [x] Ampliar test de rollback de datos cuando falla un guardado, restauración de copia y validación de estructuras de importación.
- [x] Simular instalación del service worker L, migración K→L, limpieza de caché previa y carga sin red de página y recurso estático. **No prueba instalación real en HTTPS**.
- [x] Validar mediante Chromium en memoria la vista de 13 bloques y bibliografía 68/68 y las fichas de 4 tipos a 390 y 1440 px, con apertura por teclado y sin desbordamiento horizontal en estos recorridos.
- [x] Superar regresión final desde ZIP limpio y comprobar que ninguno de los archivos K se pierde en la entrega L.

**Pendientes: NO se tachan:**

- [ ] Cotejo visual y científico integral de las **42 familias no revisadas específicamente en L**, incluida equivalencia de datos, hipótesis, esquemas, unidades y respuestas de todos sus subapartados. La lectura parcial K no sustituye esta validación.
- [ ] Leer y verificar semánticamente las **216 hojas**, incluidos problemas de los libros no representados en TECHCALC. Una hoja inventariada no equivale a una hoja leída y evaluada.
- [x] Atribuir para cada uno de los **68 ejemplos** una sección/página comprobada o declarar que es elaboración original sin correlato literal. **68/68 declarados como elaboración original en `auditoria_AA/PROCEDENCIA_68_EJEMPLOS_AA.csv`; 0/68 citas literales acreditadas**. Esta casilla acredita la declaración de procedencia, no la bibliografía exacta ni el cotejo integral.
- [ ] Auditar científica y jurídicamente las **492 entradas históricas**: las lecturas técnicas, nombres y hashes no validan ni resuelven licencias o soluciones.
- [ ] Probar PWA en GitHub Pages HTTPS/Android/Firefox, offline, migración y restauración real, sin sustituir el ensayo con simulación del worker.
- [ ] Pasar las vistas completas y componentes con NVDA/VoiceOver y personas usuarias, analizar impresión y exportaciones PDF en servicio publicado, y cerrar la auditoría editorial externa.
- [ ] Dar por finalizado el roadmap 01–09: siguen pendientes las auditorías globales y la publicación.

**Próximo paso:** incremento M. Priorizar las 42 familias sin cotejo visual científico L, citas de los 68 ejemplos y pruebas reales en GitHub Pages si se dispone de acceso al despliegue. Mantener el proyecto acumulativo.


## Incremento M — inspección visual de familias, procedencia y pruebas (29/11/2026)

**Hecho y probado en M:**

- [x] Recuperar el ZIP completo L y superar la regresión inicial **1.172/1.172**.
- [x] Abrir las hojas originales de las **42 familias** pendientes en L (**29 hojas PDF distintas**) y registrar un alcance individual, sin afirmar cotejo literal completo.
- [x] Verificar **29 resultados/relaciones matemáticas concretos** con oráculos independientes vinculados a **18 familias** y a sus páginas visibles; NO es revisión de todos los subapartados.
- [x] Revisar las páginas asociadas a los **26 tipos** señalados como pendientes de cotejo en L y registrar limitaciones; **7 de esos 26** tienen verificación independiente numérica adicional.
- [x] Actualizar las 52 filas de familia, las 192 fichas por tipo y las 68 referencias bibliográficas de apoyo, identificando el material elaborado en TECHCALC y 0/68 citas literales acreditadas.
- [x] Repetir CRC del archivo de **492 entradas** y cotejarlo con inventario histórico, sin pérdidas ni discrepancias.
- [x] Inspeccionar técnicamente **12 PDF adicionales** (10 textos extraíbles y 2 escaneados), sin validar sus soluciones.
- [x] Integrar advertencias M en las 153 fichas de ejercicios de libro, conservando el motor de ejercicios, las 60 calculadoras, 13 bloques y almacenamiento histórico.
- [x] Ejecutar las **1.461/1.461** pruebas en desarrollo, Chromium para 13 tipos a 390 y 1440 px, y cálculo/historial/backup/PDF A4 del recorrido funcional.
- [x] Simular la migración de caché L→M, incluir el nuevo JS en precarga y comprobar rollback de la copia en pruebas existentes; NO PWA HTTPS real.
- [x] Comparar por hash todos los archivos del ZIP L con M y comprobar conservación, antes de empaquetar y validar desde ZIP limpio.

**Pendientes: NO se tachan:**

- [ ] Certificar literalidad, figuras, unidades, todas las soluciones e hipótesis de las **52 familias y los 153 tipos**. La inspección visual parcial M no basta.
- [ ] Revisar científicamente las **216 hojas**, incluyendo todas las cuestiones omitidas en TECHCALC.
- [ ] Localizar y acreditar citas exactas para los 68 ejemplos cuando exista correspondencia; declarar sin fuente literal en caso contrario.
- [ ] Auditar por completo la exactitud científica y licencias de los **492 archivos históricos**.
- [ ] Probar PWA en HTTPS real, actualización offline, persistencia real y migración multidispositivo.
- [ ] Ejecutar pruebas NVDA, VoiceOver y revisión WCAG con usuarios; comprobar impresión universal.
- [ ] Considerar terminada la auditoría global y el roadmap maestro 01–09: siguen pendientes los criterios de aceptación.

**Siguiente incremento N:** priorizar casos sin cotejo literal exhaustivo, citar cada subapartado y corregir problemas científicos verificables.


## Incremento N — Verificación científica individual y trazabilidad (29/11/2026)

### Recuperación y preservación
- [x] Extraer el ZIP acumulativo del incremento M, comprobar CRC y partir de sus 326 archivos, sin reconstrucción.
- [x] Ejecutar la batería de entrada: 1461/1461 pruebas Node.js.
- [x] Conservar los 13 bloques, 60 calculadoras, 192 tipos y las claves de almacenamiento existentes; pruebas estructurales y de regresión N.
- [x] Crear la nueva capa `js/trazabilidad-n.js`, con 153 tipos referenciados, sin etiquetar como literal ningún ejercicio no certificado.

### Fuentes, comprobaciones científicas y archivo histórico
- [x] Generar matriz de 192 variantes base desde el motor vivo: enunciados, respuestas, unidades y pasos.
- [x] Relacionar 153 tipos referenciados con las 52 familias y registrar estados de cotejo en CSV.
- [x] Realizar inspección visual **parcial** en 14 familias (38 tipos relacionados), incluidas cinco familias de instalaciones y 12 tipos del subconjunto prioritario de 26; registrar detalles y páginas. No se acredita literalidad integral.
- [x] Detectar y explicar las aproximaciones del libro en R–L (L=0,032 H) y R–C (C=318 μF), usadas como X=10 Ω; actualizar sus enunciados y soluciones.
- [x] Recalcular corriente y potencias en los modelos simplificados de CA con pruebas independientes de signo Q y redondeos.
- [x] Inventariar 216 hojas escaneadas con hash de imagen y metadatos de los dos PDF. **No equivale a lectura científica íntegra**.
- [x] Reconfirmar la integridad de las 492 entradas del archivo histórico mediante CRC y tamaño, sin eliminar duplicados.
- [x] Clasificar los 68 ejemplos como elaboración didáctica TECHCALC y conservar apoyo bibliográfico temático sin atribuirles citas literales inventadas.
- [ ] Comprobar de forma literal, ejercicio por ejercicio, los 153 enunciados completos, todos sus diagramas y soluciones (0/153 con certificación integral N).
- [ ] Completar auditoría científica integral de las 216 hojas y páginas de continuación.
- [ ] Verificar edición, ISBN y ubicación bibliográfica exacta de los 68 ejemplos; son propios y no constituyen citas literales.
- [ ] Auditar científicamente las 492 entradas, su procedencia y sus derechos o licencias de redistribución.

### Software, accesibilidad y publicación
- [x] Comprobar la nueva ficha N con teclado y la ficha M existente en 13 casos por tamaño: 390 y 1440 px, 26 recorridos Chromium sin errores JS detectados.
- [x] Comprobar cálculo, historial, copia JSON y PDF de impresión desde Chromium en 390 y 1440 px (caso de la ley de Ohm).
- [x] Migrar precarga del service worker a caché `techcalc-v115n-20261129`, conservando el namespace de datos.
- [x] Ejecutar regresión final Node y revalidación desde una extracción limpia del ZIP N (ver informe y resultados adjuntos).
- [ ] Verificar publicación real en GitHub Pages/HTTPS y ciclo de instalación/actualización PWA real.
- [ ] Ejecutar pruebas de accesibilidad con NVDA/VoiceOver y dispositivos/navegadores adicionales.
- [ ] Verificar todas las calculadoras y exportaciones PDF en navegadores reales; los recorridos realizados son muestras.

**Próximo paso:** incremento O. Priorizar el examen individual de los tipos todavía sin comparación literal completa, empezando por los 14 del subconjunto L que no recibieron una revisión directa nueva en N, y cerrar la equivalencia documental de cada familia antes de tacharla.


## Incremento O — Auditoría parcial y conservación (30/11/2026)

### Verificaciones realizadas en O
- [x] Recuperar el ZIP acumulativo N, comprobar integridad ZIP y preservar las 355 entradas originales (comprobación de contenido antes del cambio).
- [x] Identificar individualmente los 14 tipos sin nueva revisión visual directa en N, inspeccionar sus fuentes escaneadas y describir adaptaciones, resultados o discrepancias concretos.
- [x] Recalcular de forma independiente las 14 variantes base prioritarias, incluyendo la ecuación cuadrática del motor mixto y sus consecuencias.
- [x] Marcar como **no acreditada** la literalidad integral de los 14 tipos y registrar las diferencias respecto al libro sin atribuirles certificación falsa.
- [x] Rasterizar técnicamente las 216 hojas originales y registrar cuáles recibieron inspección directa O.
- [x] Releer las 492 entradas históricas con CRC y SHA-256 e identificar los duplicados exactos sin borrar originales.
- [x] Registrar las 68 referencias bibliográficas como temáticas, sin inventar una página exacta ni ISBN.
- [x] Integrar fichas O en el navegador y probar teclado, ausencia de errores JS y anchuras 390/1440 px (14 tipos en cada tamaño).
- [x] Comprobar cálculo, historial, copia JSON e impresión A4 de los casos locales ensayados, sin extrapolar a todos los dispositivos.
- [x] Actualizar la caché O preservando claves y comprobar simulaciones de precarga y regresiones automatizadas.
- [x] Ejecutar la regresión completa en una copia recién extraída del ZIP O y comprobar la preservación de archivos anteriores (confirmado en la extracción limpia del ZIP O).

### Tareas que siguen abiertas (no tachar)
- [ ] Cotejar literalmente, uno a uno y con todas sus figuras/soluciones, los 153 tipos referenciados con los originales.
- [ ] Revisar científicamente el contenido íntegro de las 216 hojas, no solo raster e índices.
- [ ] Comprobar bibliografía y equivalencia de cifras por cada uno de los 68 ejemplos; identificar derechos de reproducción.
- [ ] Certificar soluciones, derechos y licencias de los 492 archivos del histórico.
- [ ] Prueba real de instalación y actualización PWA en GitHub Pages/HTTPS, Android y Firefox.
- [ ] Validación de accesibilidad con NVDA/VoiceOver y personas usuarias reales.
- [ ] Verificar exportación/impresión PDF y persistencia en varios dispositivos y con datos históricos reales.


## Incremento P — Cotejos documentales puntuales y licencias (30/11/2026)

### Verificaciones realizadas en P
- [x] Recuperar el ZIP acumulativo del incremento O, comprobar su CRC y extraerlo conservando los 377 archivos.
- [x] Ejecutar la regresión de entrada sobre O: 1.743/1.743 pruebas aprobadas.
- [x] Cotejar directamente 30 variantes base de los ejercicios referenciados (15 familias; 8 hojas PDF distintas) frente a las páginas originales, verificando el dato, modelo o resultado concreto registrado. **No se ha certificado su literalidad integral.**
- [x] Recalcular esas 30 variantes con oráculos independientes y comprobar el autocorrector de TECHCALC.
- [x] Incorporar las 30 fichas de contraste parcial y la identificación explícita de redacción reformulada o de subapartado didáctico.
- [x] Conservar y actualizar 192 filas del manifiesto de tipos, 68 filas bibliográficas y 216 filas de hojas, manteniendo las tareas científicas completas pendientes.
- [x] Elaborar una clasificación conservadora de derechos para las 492 entradas: ninguna autorización de redistribución consta acreditada en la evidencia revisada; originales no incluidos en el ZIP.
- [x] Añadir navegación nativa `details/summary`, foco visible y contraste de la nueva ficha en CSS, y comprobar su estructura mediante pruebas automatizadas. **No equivalen a pruebas NVDA/VoiceOver.**
- [x] Comprobar mediante simulación la precarga P, borrado de la caché O y respuesta offline sin alterar la persistencia histórica.
- [x] Ejecutar la batería automatizada ampliada, preservando los 13 bloques, 60 calculadoras, 192 tipos y las claves de almacenamiento.
- [x] Registrar los intentos de Chromium en esta ejecución: HTTP local, HTTPS interceptado y `file://` bloqueados por el entorno con `ERR_BLOCKED_BY_ADMINISTRATOR`; no atribuir un resultado visual ficticio.
- [x] Comparar los archivos de O con P mediante SHA-256, empaquetar y repetir las pruebas desde la extracción limpia del ZIP P.

### Tareas pendientes — NO TACHAR
- [ ] Cotejo literal y científico **integral** de los 153 tipos referenciados: figuras, enunciado completo, hipótesis, soluciones del libro y calidad didáctica.
- [ ] Revisión científica exhaustiva de todas las cuestiones incluidas en las 216 hojas; el cotejo P abarca aspectos puntuales de solo 8 hojas distintas.
- [ ] Verificar individualmente la bibliografía exacta y el origen de los 68 ejemplos, sin inventar citas textuales de ejercicios propios.
- [ ] Revisar contenido científico y permisos reales de reproducción y publicación para las 492 entradas históricas.
- [ ] Prueba funcional real de la app en navegador, instalación y actualización PWA sobre HTTPS/GitHub Pages, impresión PDF y restauración en dispositivo.
- [ ] Validación de accesibilidad con lectores de pantalla (NVDA/VoiceOver), navegación completa con usuarios y contraste visual con dispositivos reales.

**Siguiente incremento Q:** concentrar el cotejo individual en familias no examinadas en P, priorizar discrepancias físicas y datos adaptados; ensayar PWA y navegadores en un entorno que permita ejecutar las pruebas.



## Incremento Q — Cotejo científico independiente, control, fases y térmicas (30/11/2026)

### Verificaciones realizadas en Q
- [x] Recuperar el ZIP acumulativo P de 393 archivos, sin errores, y ejecutar las 1.780 pruebas de entrada.
- [x] Recalcular **66 variantes base** de tipos referenciados con fórmulas independientes (21 del bloque 5; 7 del bloque 6; 11 del bloque 11; 13 del bloque 12; 14 del bloque 13). Cada relación se cotejó con datos de las hojas originales renderizadas, sin declarar certificación integral.
- [x] Identificar las 13 hojas originales concretas que sustentan los cotejos Q: seis del volumen I y siete del II. Mantener el inventario técnico de las 216 hojas, marcando las no inspeccionadas científicamente en Q.
- [x] Contrastar interpolaciones líquidus/sólidus, balance Fe–C, TTT, Routh, Prony, COP de máquina térmica y potencias R/R–L/R–C, especificando unidades, signos, aproximaciones y desgloses didácticos.
- [x] Documentar explícitamente en la interfaz los 66 resultados de cotejos parciales y su fuente, mediante fichas `details/summary`; conservar todas las capas históricas de procedencia L–P.
- [x] Comprobar de nuevo las 492 entradas del archivo original frente al inventario P mediante SHA-256 binario y tamaño. Ninguna autorización de redistribución resulta acreditada; ninguno de los documentos históricos originales está incluido en el ZIP.
- [x] Revisar el estado de las 68 referencias bibliográficas: no atribuir citas literales exactas sin evidencia.
- [x] Preservar el código y los archivos previos, el catálogo de 13 bloques y 60 calculadoras, los 192 tipos y las claves de almacenamiento `techcalc.v101.*`.
- [x] Probar actualización y respuesta offline **simuladas** de PWA P→Q; comprobar precarga del nuevo módulo, rutas existentes y estilos de enfoque mediante pruebas automatizadas.
- [x] Intentar navegador real con Chromium en 390/1440 px y dejar constancia del bloqueo HTTP local `ERR_BLOCKED_BY_ADMINISTRATOR`, sin atribuir pruebas visuales o de impresión aprobadas.
- [x] Ejecutar la regresión final automatizada desde una copia recién extraída del ZIP Q: 1.855/1.855 pruebas superadas, sin fallos.

### Pendientes que NO se tachan
- [ ] Certificación individual literal y científica **integral** de los 153 tipos referenciados, sus figuras, enunciados, hipótesis y soluciones completas. Los 66 cotejos Q son parciales.
- [ ] Revisión científica integral de las 216 hojas originales y las cuestiones que no están modeladas en TECHCALC.
- [ ] Citas bibliográficas exactas y licencias verificadas individualmente para los 68 ejemplos.
- [ ] Auditoría científica y acreditación de derechos de las 492 entradas históricas; la coincidencia SHA-256 no prueba calidad o permisos.
- [ ] Prueba real de navegador en HTTPS/GitHub Pages, instalación/actualización PWA, persistencia histórica e impresión de todas las calculadoras.
- [ ] Pruebas con lectores de pantalla NVDA/VoiceOver y dispositivos reales.

**Siguiente incremento R:** cotejo visual y científico detallado de enunciados y soluciones completas de las familias aún no certificadas, con prioridad para casos divergentes; comprobar en navegador real cuando esté disponible. No publicar todavía.


## Incremento R — Cotejos independientes de mecanismos, neumática y materiales (30/11/2026)

### Comprobaciones REALIZADAS (solo su alcance literal)
- [x] Recuperar el ZIP acumulativo completo Q, comprobar CRC y ejecutar 1.855 pruebas de entrada sin fallos.
- [x] Inspeccionar visualmente 7 hojas PDF del volumen II (9, 10, 18, 31, 32, 48 y 52), de donde se extrajeron los datos de las 35 variantes verificadas. No se han certificado páginas completas.
- [x] Recalcular **35 variantes base** independientemente en Python y compararlas con el generador y autocorrector de TECHCALC (11 del bloque 7, 12 del 8 y 12 del 9).
- [x] Documentar las diferencias entre potencia neumática ηpQ y potencia mecánica neta tras descontar muelle; entre el régimen proporcional y una fuerza admisible con coeficiente de seguridad; y entre la resiliencia triangular idealizada y un límite convencional de fluencia.
- [x] Conservar los 13 bloques, 60 calculadoras, 192 tipos y las fichas anteriores de auditoría L–Q; integrar la evidencia R con detalles accesibles.
- [x] Releer los 492 archivos históricos y comparar SHA-256/tamaño con el inventario Q (492/492 coincidencias); **sin** certificar contenido ni licencias.
- [x] Mantener los 68 ejemplos como elaboración didáctica sin cita literal atribuida; actualizar manifiestos de 192 tipos y 216 hojas.
- [x] Ejecutar pruebas de código, fórmulas, precarga PWA Q→R, rutas, preservación de claves locales y regresión acumulativa.
- [x] Documentar intentos reales de Chromium a 390 y 1440 px bloqueados con `ERR_BLOCKED_BY_ADMINISTRATOR`, sin atribuirles resultados visuales exitosos.

### Pendientes SIN TACHAR
- [ ] Certificar uno por uno los 153 tipos referenciados con todos sus datos, figuras, hipótesis, soluciones y adaptación documentada; los 35 cotejos R no cierran esta tarea.
- [ ] Revisar científicamente las 216 hojas completas (en R únicamente 7 hojas con comprobaciones parciales).
- [ ] Acreditar bibliografía exacta y permisos de los 68 ejemplos.
- [ ] Evaluar contenido científico y licencias/autorizaciones de los 492 documentos históricos.
- [ ] Validar en un navegador sin bloqueo las fichas R, lector de pantalla, persistencia, PWA HTTPS e impresión PDF.

**Próximo incremento S:** cerrar grupos de ejercicios completos y no solo variantes base, empezando por la neumática de dos efectos, la resiliencia idealizada y los mecanismos; conservar la diferenciación entre matemática y fuente literal.


## Incremento S — Cotejo global de familias de problemas (30/11/2026)

### Comprobaciones REALIZADAS y verificadas
- [x] Recuperar el ZIP acumulativo completo R (432 entradas), verificar su CRC, extraerlo en entorno limpio y ejecutar 1.897/1.897 pruebas de entrada.
- [x] Cotejar el **problema 3 de poleas** del volumen II (pp. 17–18, hojas PDF 9–10): todas sus preguntas y siete magnitudes bajo las hipótesis de correa sin deslizamiento y rendimiento 90 %. Cierre **matemático**, no literal ni jurídico.
- [x] Cotejar el **problema 1 de neumática** (p. 61, hoja 31): fuerzas ideal y real, volumen, consumo, normalización a 1 bar absoluto y potencias; distinguir el resultado editorial ηpQ de una potencia neta alternativa. Cierre **del modelo matemático**, no certificación física universal.
- [x] Cotejar el **problema 2 de neumática** (p. 62, hoja 32): avance y retroceso, rendimientos, consumo y también la potencia del ciclo completo que faltaba explicar de forma conjunta. Cierre **del modelo matemático**; sin añadir tipos nuevos.
- [x] Contrastar los cinco apartados del **problema 2 de ensayos de materiales** (pp. 95–96, hojas PDF 48–49) y registrar explícitamente la discrepancia entre descarga elástica desde 165 MPa y simplificación del libro. **No se tacha su cierre científico integral:** controversia de modelo pendiente.
- [x] Recalcular **37 magnitudes individuales**, de ellas 35 con resultados/redondeos del libro y dos modelos críticos alternativos, mediante script Python independiente y pruebas Node.js.
- [x] Integrar ficha de solución global en **25 tipos de ejercicios** preservando los 192 originales y ocultando resultados hasta la resolución, la guía o modo aprender.
- [x] Comprobar estáticamente roles, celdas, encabezados, navegación y foco de las nuevas tablas; conservar `techcalc.v101.*` y registrar transición de precarga PWA R→S por simulación.
- [x] Repetir la regresión acumulativa tras los cambios, incluida la prueba del script de oráculos y comprobar el ZIP en una carpeta limpia.
- [x] Registrar los intentos de Chromium a 390 y 1440 píxeles: `ERR_BLOCKED_BY_ADMINISTRATOR` en ambos. **No** afirmar validación visual superada.

### Pendientes SIN TACHAR
- [ ] Resolver la discrepancia física de descarga del acero bajo las hipótesis completas del diagrama original y cotejar todos los problemas de materiales (incluida resiliencia).
- [ ] Certificar literal y científicamente cada uno de los 153 tipos referenciados, con enunciados, figuras y soluciones integrales. Los tres cierres S son cierres de **modelos**, no una certificación completa de los 153 tipos.
- [ ] Leer y validar científica y visualmente las 216 hojas originales. En S se analizaron científicamente relaciones de seis hojas, no páginas completas ni las 210 restantes.
- [ ] Precisar las 68 referencias bibliográficas de los ejemplos con edición y páginas individuales contrastadas.
- [ ] Revisar el contenido y acreditar permisos de reproducción de las 492 entradas del archivo histórico. **Los SHA anteriores verifican integridad, no derechos**.
- [ ] Ejecutar pruebas de navegador y dispositivos reales: lector de pantalla, instalación/actualización PWA HTTPS, restauración persistente y exportación/impresión completa.

**Próximo incremento T:** resolver la discrepancia de descarga del acero con tratamiento gráfico y científico, revisar el problema 6 de resiliencia y después continuar familias completas de mecanismos, neumática, materiales y otras materias. Sin publicar.


## Incremento T — Finalización intensiva (30/11/2026)

### Tareas CERRADAS mediante comprobación
- [x] **T-01.** Distinguir y recalcular la descarga desde la tensión aplicada de 263 kN y el procedimiento del libro desde 130 MPa, incluyendo dominio físico y diferencias cuantificadas.
- [x] **T-02.** Corregir el cálculo del triángulo truncado de resiliencia y advertir que un límite convencional no identifica por sí mismo el límite proporcional ni certifica energía recuperable.
- [x] **T-03.** Integrar comparadores de materiales en los 12 tipos referenciados del bloque 9, sin mostrar los valores de solución antes del intento o modo aprender.
- [x] **T-04.** Añadir las hipótesis, cálculos, limitaciones y páginas originales de los problemas 2 y 6 a la teoría existente del bloque 9 sin atribuir derechos de redistribución.
- [x] **T-05.** Incorporar impresión de ejercicios en dos modalidades: ficha en blanco y ficha resuelta solo cuando procede. Los datos se escapan contra HTML inyectado.
- [x] **T-06.** Recuperar el foco de teclado y el aviso tras comprobar una respuesta, sin alterar los 192 tipos ni sus respuestas.
- [x] **T-07.** Probar de forma agrupada las funcionalidades nuevas, los casos de error, la preservación de 60 calculadoras, 13 bloques, 192 tipos y caché PWA S→T; 2.000/2.000 pruebas Node superadas.
- [x] **T-08.** Comprobar realmente DOM, teclado, foco, teoría, fichas e impresión de un caso en Chromium a 390 y 1440 píxeles mediante módulos cargados en memoria; dos PDF A4 de una página, sin errores JavaScript.

### Tareas que NO se declaran terminadas
- [ ] **T-P1.** La descarga real del acero depende de una curva de descarga no aportada; la diferencia de los modelos queda resuelta como explicación y cálculo, no experimentalmente.
- [ ] **T-P2.** Certificación literal-científica integral de los 153 tipos, de las 216 hojas y de la bibliografía exacta de los 68 ejemplos.
- [ ] **T-P3.** Licencias y calidad científica de las 492 entradas históricas.
- [ ] **T-P4.** Instalación y actualización PWA HTTPS en GitHub Pages; lectores de pantalla NVDA/VoiceOver y dispositivos reales.

**Estado:** no publicar; las nueve tareas maestras 01–09 permanecen abiertas porque sus criterios completos no están acreditados. No confundir simulación de PWA con instalación real.


## Incremento U — Finalización intensiva: búsqueda, respaldo y continuidad local (30/11/2026)

### Actuaciones cerradas y comprobadas
- [x] **U-01.** Incorporar a la búsqueda general los **192 tipos de ejercicios**, con coincidencia por título, bloque, identificador y tildes; resultados limitados y ordenados, sin revelar soluciones.
- [x] **U-02.** Abrir un ejercicio desde el buscador mediante enlace compartible `#ejercicios/bloque/tipo` y conservar la selección al cambiar de tipo, sin perder los filtros ni las rutas anteriores.
- [x] **U-03.** Validar el esquema de las copias JSON v1 antes de pedir confirmación, mostrar una vista previa de la cantidad de cálculos/favoritos y rechazar estructuras anidadas, claves inseguras y datos excesivos.
- [x] **U-04.** Restaurar transaccionalmente la copia local: si falla una escritura, intentar recuperar las cadenas originales; rechazar las copias de más de 100 cálculos en vez de truncar silenciosamente el historial.
- [x] **U-05.** Evitar fallos de interfaz al leer estructuras locales dañadas y sincronizar el tema entre pestañas sin sobreescribir formularios en edición.
- [x] **U-06.** Verificar búsqueda, enlaces, teclado, importación válida/inválida, sincronización entre pestañas e impresión de fichas en Chromium real a 390 y 1440 px, con dos PDF A4 de una página, 0 errores JS.
- [x] **U-07.** Actualizar la precarga PWA T→U, probar por simulación recursos nuevos y anteriores sin conexión y conservar cachés ajenas y claves de almacenamiento. Superar la regresión acumulativa completa desde ZIP limpio: 2.048/2.048 pruebas Node.

### Pendientes existentes; ninguna tarea maestra cerrada
- Certificación científica y literal **integral** de los 153 tipos referenciados, las 216 hojas y las 68 referencias bibliográficas exactas.
- Revisión de contenido y **licencias acreditadas** de los 492 archivos históricos.
- PWA instalada y actualizada en HTTPS real, NVDA/VoiceOver y dispositivos reales. Chromium en memoria no acredita esas pruebas.

**Estado:** sin publicación. Se conservan 13 bloques, 60 calculadoras, 192 tipos y las claves `techcalc.v101.*`. Los siete cierres U son funcionales y verificables; no implican certificar el corpus.


## Incremento V — Finalización intensiva de interfaz y continuidad local (30/11/2026)

### Actuaciones cerradas y verificadas
- [x] **V-01.** Recomendar calculadoras existentes desde cada uno de los 192 tipos de ejercicios, siempre del mismo bloque, sin confundirlas con la solución exacta.
- [x] **V-02.** Recomendar ejercicios desde las 60 calculadoras, con enlaces directos y sin inventar nuevos tipos ni herramientas.
- [x] **V-03.** Corregir el enlace accesible «Saltar al contenido» (ya no altera el enrutado SPA), trasladar el foco al contenido después de navegar y tolerar URL hash mal codificadas.
- [x] **V-04.** Rechazar copias JSON con más de ocho recientes o decimales inválidos en vez de truncar datos o sustituir ajustes silenciosamente. Mantener el formato de copia v1 y la reversión de importación.
- [x] **V-05.** Añadir respuesta HTTP 503 comprensible cuando un recurso no está precargado y no existe red, y migración de caché U→V sin cambiar las claves `techcalc.v101.*`.
- [x] **V-06.** Ejecutar regresión Node acumulativa y Chromium real en memoria a 390 y 1440 px: 13 bloques, 60 herramientas, 192 tipos, teclado, enlaces recíprocos, importaciones e impresión de dos PDF A4 de una página, 0 errores JS. Validar el ZIP acumulativo desde extracción limpia.

### Criterios originales todavía abiertos
- **Pendiente:** Certificación individual literal-científica integral de los 153 tipos de ejercicios referenciados, las 216 hojas escaneadas y la equivalencia bibliográfica de los 68 ejemplos.
- **Pendiente:** Derechos verificables de reproducción del corpus histórico de 492 archivos y validación científica completa de su contenido.
- **Pendiente:** Instalación y actualización PWA real en GitHub Pages/HTTPS y accesibilidad con NVDA/VoiceOver y personas usuarias. Las pruebas Chromium en memoria no sustituyen este ensayo.

**Estado:** se cierra exclusivamente la tarea maestra 07; quedan abiertas 8 tareas maestras. No publicar.


## Incremento W — Finalización intensiva: exactitud, copias completas y accesibilidad (30/11/2026)

### Actuaciones originales completadas con pruebas
- [x] **W-01.** Corregir la autocorrección de resultados físicos menores que 0,5: las tolerancias heredadas de ±0,005 no admiten el cero ante deformaciones positivas de unas diezmilésimas; conservar la tolerancia explícita en las magnitudes de escala normal y advertir del redondeo.
- [x] **W-02.** Aceptar coma decimal y notación científica real; rechazar formatos no numéricos (hexadecimal, infinito, expresiones) y mostrar cifras significativas sin convertir pequeñas soluciones en 0.
- [x] **W-03.** Impedir que el exportador de copias JSON pierda silenciosamente registros locales dañados o más numerosos de lo admitido: verificar el almacenamiento bruto antes de generar la copia, sin modificarlo ni descartarlo.
- [x] **W-04.** Dar un aviso visible al usuario ante errores de exportación; mantener la versión 1 compatible, la importación segura y la reversión introducidas en U y V.
- [x] **W-05.** Mejorar el teclado móvil de ejercicios numéricos mediante `inputmode=decimal`; notificar el fallo real al registrar la PWA sin bloquear el resto de la aplicación.
- [x] **W-06.** Ejecutar pruebas de regresión de 2.119/2.119 casos, incluidos 43 nuevos ensayos funcionales en Node, conservando el catálogo (13/60/192), el almacenamiento `techcalc.v101.*` y la precarga W.
- [x] **W-07.** Confirmar en Chromium 390/1440 px: respuesta 0 incorrecta ante deformación pequeña, respuesta exacta aceptada, copia corrupta rechazada, copia válida exportable, sin errores JavaScript, 2 PDF A4 de una página.

### Pendientes originales (sin nueva subdivisión)
**Pendientes:** ocho tareas maestras; certificación integral de 153 tipos referenciados, revisión científica de 216 hojas, 68 bibliografías exactas y autorizaciones de las 492 entradas históricas. Instalar y actualizar PWA real en GitHub Pages/HTTPS y validar NVDA/VoiceOver y móviles reales aún no está acreditado.

**Bloqueos:** faltan un entorno de publicación de pruebas HTTPS real y dispositivos/lectores de pantalla. La app no se ha publicado. Las pruebas Chromium con ESM en memoria no equivalen a probar la instalación PWA real.


## Incremento X — Seguridad de persistencia, recuperación y PDF (30/11/2026)

**Correcciones realizadas y verificadas dentro de los requisitos de persistencia, seguridad e impresión ya existentes (no son requisitos nuevos):**

- Escritura de cálculos nuevos sin sobrescribir un historial corrupto o ilegible. Si alcanza 100 registros, no elimina el más antiguo: pide exportar una copia antes de vaciar. Los límites de importación/exportación JSON v1 siguen vigentes.
- Se preservan los bytes originales de favoritos y recientes corruptos. Se evitan escrituras de listas inválidas y truncamientos de favoritos.
- Verificación de lectura posterior a la escritura para detectar almacenamiento que no confirmó el dato; importación con reversión conservada.
- Aviso accesible en la página Historial; el borrado se oculta ante datos dañados. Restauración voluntaria desde copia JSON validada disponible.
- Chromium real 390/1440 px sobre módulos en memoria: recuperación de un cálculo sano, rechazo de almacenamiento dañado, confirmación de favoritos, PDF A4 de una página, 0 errores JS.
- 60 calculadoras recalculadas con los valores por defecto y sus 60 fichas imprimibles validadas. Regresión agrupada total: **2.203/2.203**. PWA caché X con claves de usuario `techcalc.v101.*` invariantes.

**Control maestro invariable:** antes y después, **286/399 casillas verificadas (71,7 %)**; **113 casillas abiertas** y **8/9 tareas maestras pendientes**. Las mejoras X verifican y refuerzan áreas ya contempladas, pero NO cierran de forma autónoma una tarea maestra ni se añaden casillas ficticias para elevar el porcentaje.

**Pendientes reales:** auditoría científica integral de 153 tipos / 216 hojas / 68 bibliografías, autorización y calidad de 492 archivos históricos, PWA HTTPS publicada, NVDA/VoiceOver y pruebas multidispositivo. Ninguna de ellas está certificada aquí. No se publica.


## Incremento Y — Finalización intensiva de ejercicios, protección y autocorrección (30/11/2026)

**Cierre original verificado:** tarea maestra **04. Ejercicios mejorados**, conforme a su alcance funcional. Los tres niveles están representados en el banco referenciado (52 básicos, 76 intermedios, 25 avanzados); se conservan los 39 tipos propios. Los 192 tipos permiten autocorrección y explicación guiada; los exámenes de 5/10 preguntas utilizan los tipos existentes, se corrigen conjuntamente y no transmiten respuestas. Se mantiene la declaración de procedencia y adaptación y no se atribuyen citas literales inexistentes.

**Correcciones de requisitos existentes:**
- Ajustar tolerancias para respuestas físicas no nulas inferiores a 1e-8, sin admitir el cero por un suelo absoluto de error.
- Rechazar copias JSON v1 que contengan ajustes no soportados, sin importar perdiendo campos ni alterar el historial.
- Validar los cambios de decimales locales y bloquear el borrado desde controles obsoletos cuando otra pestaña ha corrompido el historial; restauración explícita de copia válida se conserva.
- Imprimir examen sin respuestas antes de su entrega; impresión explicada tras corrección.
- Mantener las 60 calculadoras, 13 bloques, 192 tipos, claves `techcalc.v101.*` y precarga PWA Y.

**Evidencias:** regresión desde el ZIP limpio (2.247/2.247 Node); generación autocorregida de 19.200 variantes; pruebas reales Chromium 390/1440 px, 2 PDF de calculadora y 2 PDF de examen A4, recuperación/errores de copias locales, 0 errores JS. La PWA se comprueba por simulación, no instalación real.

**Bloqueos reales:** certificación literal/científica completa de 153 tipos, revisión semántica de 216 hojas, bibliografía exacta de 68 ejemplos, permisos/licencias de 492 archivos históricos; instalación real HTTPS y NVDA/VoiceOver. Sin publicación.

**Progreso de casillas del mismo control:** 287/399 = 71,9 %, 112 abiertas; tareas maestras 2/9 cerradas. No se crean nuevas casillas para inflar el porcentaje. Cierres funcionales no equivalen a certificaciones bibliográficas.


## Incremento Z — Gráficos didácticos, impresión y copias seguras (30/11/2026)

### Actuaciones implementadas y verificadas dentro de requisitos existentes
- **Comprobado Z-01.** Incorporar diagramas originales de apoyo conceptual a los tipos sin ilustración, con distinción explícita respecto a figuras literales de los libros. Cobertura funcional 192/192; los modelos nuevos no calculan ni muestran soluciones.
- **Comprobado Z-02.** Integrar en fichas de práctica y examen impresos los mismos SVG didácticos que se muestran en pantalla; solución oculta hasta su autorización. Se conserva el formato original de examen de 5/10 ejercicios.
- **Comprobado Z-03.** Bloquear la importación de copias JSON con secciones superiores desconocidas o fecha inválida, sin borrar datos locales. Compatibilidad con el formato válido versión 1 intacta.
- **Comprobado Z-04.** Verificar mediante tests 192 tipos × cuatro semillas, dos modos de impresión, 5 y 10 preguntas y la precarga PWA Y→Z. Regresión completa: 2.252/2.252 casos Node.
- **Comprobado Z-05.** Probar de forma real en Chromium con ES modules en memoria, a 390 y 1440 px, impresión A4 de fichas de una página, exámenes de cinco páginas, rechazo de backup incompatible y restauración válida: 0 errores JS.

### Criterios originales todavía abiertos
- Pendiente: certificación científica y literal **integral** de 153 tipos de ejercicios, incluidas figuras, hipótesis y soluciones completas.
- Pendiente: lectura y cotejo semántico de las 216 hojas escaneadas y referencias bibliográficas exactas de los 68 ejemplos.
- Pendiente: contenido y licencias/acreditaciones de los 492 archivos históricos; los hash previos acreditan integridad, no derechos.
- Pendiente: validación de instalación y actualización PWA por HTTPS y pruebas con NVDA/VoiceOver en dispositivos reales.

**Estado:** no se publicará. Los nuevos gráficos son esquemas conceptuales propios, no copias certificadas; la tarea maestra 05 sigue abierta hasta validar precisión gráfica integral. Ninguna de las 7 tareas maestras restantes se marca artificialmente como cerrada.


## Incremento AB — Cierre funcional de fuentes eléctricas y datos seguros (30/11/2026)

**Actuaciones verificadas dentro de criterios originales, sin aumentar artificialmente las 399 casillas del control:**

- Los **cinco problemas funcionales** de instalaciones del Volumen II, páginas impresas **117–121**, hojas PDF **59–61**, se han cotejado visualmente en cuanto a mandos, topología y listados históricos de materiales. Se han corregido los diagramas de los **10 tipos existentes** del bloque 10: circuito unipolar; interruptor bipolar de dos polos sobre L1/L2; alumbrado y toma en ramales distintos; dos conmutadores enlazados por viajeros; dos conmutadores con cruce intermedio. Se conservan enunciados, respuestas, historial y prohibición de revelar la respuesta en la ficha inicial. Los esquemas son redibujos conceptuales, NO reproducciones literales ni proyectos de montaje.
- Las explicaciones incluyen las relaciones de materiales que figuran en las páginas originales y advierten que los ejemplos históricos de 220 V y secciones de conductor NO constituyen instrucciones de instalación ni certificación normativa.
- Las entradas numéricas vacías, nulas, booleanas y cadenas no numéricas ya NO se convierten en cero; se conservan coma decimal, punto y notación científica. Las unidades desconocidas y propiedades heredadas no se admiten como conversiones válidas.
- La precarga PWA AB sucede a AA; la eliminación de cachés no afecta a entradas fuera del patrón esperado del historial TECHCALC y mantiene las claves persistentes `techcalc.v101.*`. **No es una verificación de instalación HTTPS real.**
- Node.js: **2337/2337** pruebas correctas (50 nuevas, las 2287 anteriores intactas). Chromium real en memoria: 390 y 1440 px, 10 tipos B10 por tamaño, lectura didáctica y dos PDF A4 de una página, sin desbordamientos ni errores JavaScript.
- Se preservan **554/554 archivos de AA**, los **13 bloques, 60 calculadoras, 192 tipos** y el catálogo de 68 ejemplos.

**No cerrados:** certificación literal y científica de los 153 tipos de origen, revisión científica exhaustiva de las 216 hojas, citas editoriales específicas de los 68 ejemplos originales y derechos de los 492 archivos históricos. Tampoco se verifican instalación/actualización PWA real en GitHub Pages, NVDA/VoiceOver y dispositivos de terceros.

**Control sin inflación:** **288/399 (72,2 %) verificadas; 111 abiertas; 2/9 tareas maestras completas**. No publicar.


## Incremento AC — Cierre de siete modelos físicos y de control (01/12/2026)

**Trabajo integrado y comprobado:**
- Siete familias científicas cotejadas con el volumen II original, problemas de Routh (p.137–138), bloques (p.139), Prony (p.181), bomba de calor (p.187), R (p.201–202), R–L (p.203) y R–C (p.204–205), hojas PDF 69, 70, 91, 94, 101, 102 y 103.
- Los **38 tipos de ejercicios** de esas familias conservan sus respuestas, pero ahora permiten consultar resultados globales y límites físicos en una tabla accesible. Las cifras del libro solo aparecen para semillas con sus datos; las adaptaciones se identifican claramente.
- Recalcular de modo independiente el intervalo −34<k<5, el freno Prony sin redondeo, el balance con pérdidas y las magnitudes fasoriales con componente físico frente al redondeo editorial. No se declaran idénticos los valores distintos por redondeo.
- Fichas imprimibles: resultados de origen únicamente en la **versión resuelta** autorizada; la ficha en blanco no presenta tablas ni respuesta. Tablas legibles en móvil.
- Precache PWA AB→AC, conservación del espacio `techcalc.v101.*` y protecciones de versiones anteriores. Instalación HTTPS real NO comprobada.
- Regresión desde el ZIP limpio: **2.387/2.387 pruebas Node.js correctas** (50 nuevas), 38 tipos en Chromium real a 390 y 1440 píxeles, sin desbordamientos ni errores de JavaScript, 2 PDF A4 correctos.

**Pendientes originales no tachados:** certificación literal y científica de los 153 tipos, lectura semántica y verificación completa de las 216 hojas, bibliografía individual exacta y permisos de las 492 entradas históricas, instalación PWA HTTPS, pruebas NVDA/VoiceOver y dispositivos reales. Dos de nueve tareas maestras siguen cerradas; siete abiertas.

**Control sin inflación:** **288/399 = 72,2 %**, **111 abiertas**. La cobertura de siete familias es comprobación de modelos y no certificación literal del corpus completo. No publicar.


## Incremento AD - Cotejo numérico por familias completas (01/12/2026)

**Implementado y verificado, sin marcar tareas maestras generales como cerradas:**

- Ocho familias cotejadas con el volumen I escaneado, hojas PDF 43-45, 53-54, 64, 82-84 y 87: motores CC (problemas 1, 2, 3 y 13); diagramas de fases (problemas 4, 20 y 21); TTT (problema 2).
- 41 tipos ya existentes vinculados a nuevos contrastes independientes: respuesta original, hipótesis, unidades, límites y lectura conceptual; las variantes numéricas no reutilizan tablas del libro.
- Para Fe-C 1,20 % se diferencia la operación con C_alfa=0,02 %, el rótulo impreso 0,022 % y el redondeo editorial de 17,76 % de cementita. No se altera en silencio la respuesta escolar.
- Fichas y vista de práctica con tablas inicialmente ocultas; impresión con solución y sin solución. No se incorporan las páginas escaneadas ni otras obras protegidas.
- 54 pruebas nuevas y regresión total 2441/2441; Chromium en memoria a 390 y 1440 px, 41 tipos por tamaño, PDF A4 correcto, 0 errores JS. No acreditar por ello PWA HTTPS.

**No cerrados:** cotejo literal integral de todos los subapartados y de los 153 tipos; 216 hojas; 68 citas exactas; 492 archivos históricos/licencias; pruebas PWA HTTPS y NVDA/VoiceOver en dispositivos. En el problema de motor CC 3, la otra rama con escobillas no está modelada.

**Control sin incremento ficticio:** 288/399 verificadas = 72,2 %; 111 abiertas; 2/9 tareas maestras cerradas. No publicar.


## Cierre intensivo AE — dos incidencias científicas resueltas (01/12/2026)

**Cambios de código probados dentro de criterios originales, sin sumar casillas ficticias:**

- **Motores CC (vol. I, problema 3, páginas 87–89, hojas PDF 44–45):** cierre de las dos ramas, con caída total de escobillas 0 V / 2 V. Rama sin caída: 16,6667 A nominal; 733,333 A arranque; 6,3 ohm de resistencia de limitación a 2 veces nominal. Rama con 2 V TOTALES (1 V por escobilla): 10 A nominal; 726,6667 A al arranque; 10,6 ohm externos para limitar a 20 A. Mantener el generador y los 192 tipos, y no reutilizar la tabla de origen en semillas adaptadas.
- **Ecuaciones de segundo grado:** reemplazar la evaluación directa de b^2−4ac, que desbordaba con coeficientes grandes, por escalado estable y una fórmula de raíces que limita cancelación catastrófica. Rechazar coeficientes mal condicionados, raíces no finitas y dominios físicamente incompatibles.
- **Interfaz:** la caída de escobillas en motores CC y arranque se identifica como caída TOTAL, no valor por contacto. Las respuestas de los ejercicios y los datos de usuario heredados no se alteran.
- **Regresión:** 2.484/2.484 pruebas Node.js correctas, 43 nuevas; Chromium real a 390/1440 px, solución oculta/revelada, cálculo nominal y resistencia de arranque, dos PDF A4 de una página, 0 errores JS. PWA precargada AD→AE, sin variaciones en `techcalc.v101.*`. Pruebas desde ZIP limpio.
- **Proveniencia:** lectura directa de las páginas 87–89 del volumen I recuperadas del archivo fuente. Los dos libros no se redistribuyen y las otras 216 hojas no se consideran certificadas.

**Control maestro SIN inflación:** 288/399 = 72,2 %; 111 actuaciones abiertas; 2/9 tareas maestras completas. Las incidencias AE ya están resueltas dentro de tareas abiertas más amplias, no justifican cerrar 03/05/06/08/09.

**Pendientes y bloqueos:** certificación científico-documental integral de 153 tipos y 216 hojas, 68 referencias bibliográficas (ejemplos didácticos propios), acreditación de derechos de 492 archivos históricos, PWA instalada y actualizada en HTTPS real, accesibilidad con NVDA/VoiceOver y dispositivos. Sin publicación.


## Cierre consolidado — fuente directa y circuitos CC (01/12/2026)

**Resultados técnicos comprobados dentro del requisito 03, aún abierto:**

- **Comprobación documental ya registrada:** Cotejo numérico DIRECTO de los problemas originales 1, 2 y 3 del volumen I: serie (pp. 73–74), paralelo (pp. 75–76), serie–paralelo (pp. 76–77); 12 subtipos comprobados con oráculos independientes de los generadores.
- **Comprobación documental ya registrada:** Ley de Ohm, Kirchhoff, potencia y carga cotejadas con los valores base originales: 10 Ω, 1,2 A, 6 V, 4320 C, 14,4 W; 2 Ω, 12 A, 2,4 A, 288 W; 24 Ω, 1 A y 20 V.
- **Comprobación documental ya registrada:** Visibilidad condicionada a autorización de las respuestas de referencia, tanto en pantalla como en impresión; ninguna variante didáctica recibe tablas numéricas del libro.
- **Comprobación documental ya registrada:** Presentación sin artefactos de coma flotante en los pasos afectados (por ejemplo 14,4 W, no 14,399999999999999 W). Se conserva la precisión interna de la corrección.
- **Comprobación documental ya registrada:** Regresión automatizada completa y comprobación con Chromium en 390 y 1440 px, 12 subtipos por anchura, fuentes y PDF imprimible.
- **Comprobación documental ya registrada:** Actualización de precaché AE→cierre consolidado, sin modificar claves de almacenamiento ni publicar. Se conservan las 588 rutas/archivos de AE: 579 intactos y 9 actualizados; ninguno eliminado.

**No cerrados:** los siete criterios maestros 01/02/03/05/06/08/09 y la validación literal/científica global de los 153 tipos referenciados. Los cotejos de esta entrega no acreditan el contenido de las 216 hojas ni derechos sobre los 492 archivos históricos. HTTPS real, NVDA y VoiceOver siguen sin prueba.

**Control comprobable conservado:** 288/399 actuaciones = 72,2 %; 111 abiertas; 2 de 9 tareas maestras completas. Los subtipos cotejados forman parte de tareas amplias existentes: no se crean actuaciones artificiales ni se tacha una tarea incompleta.


## Cierre científico consolidado de los bloques 1–2 (01/12/2026)

**Familias cotejadas directamente con el Volumen I:** 16 tipos de ejercicio, hojas PDF 6, 8, 26, 27, 28, 29 y 31 (páginas impresas 11, 14–15, 51, 53–57 y 61).

**Actuaciones verificadas dentro de criterios originales, sin crear casillas adicionales:**

- Puertas OR, AND, NOT, NOR, NAND, XOR, XNOR: siete tablas de verdad cotejadas en las fuentes y verificadas exhaustivamente contra los generadores; variables renombradas y símbolos no copiados.
- MUX 2:1, MUX 4:1, sumador completo, BCD 8421, decodificador de siete segmentos y RS: relaciones lógicas y condiciones de entrada contrastadas. **No se presentan los ejemplos numéricos adaptados como transcripciones del problema original.**
- La referencia de «siete segmentos» se corrige al **problema 4** de la página 51, hoja PDF 26; el ejercicio BCD se vincula al **problema 3**, cuya finalidad original incluye un tren temporal de pulsos que el ejercicio de TECHCALC no reproduce.
- Patrón de dígito 9: distinguir fuente `1110011` de modelo convencional de TECHCALC `1111011`. También se documenta el caso del 6. No se asignan falsamente esos resultados al otro modelo.
- Suma del libro: mantener la anchura original de **seis bits** para `010001 + 011011 = 101100`, sin alterar la respuesta almacenada ni la corrección.
- Biestable RS de la p.61: incompatibilidad entre texto activo bajo y circuito NOR del original; mantener dos modelos independientes y advertir expresamente que no son equivalentes literales.
- La evidencia numérica anterior del incremento P se oculta en pantalla hasta revelar la solución. Las variantes adaptadas no reciben los resultados del libro.
- Regresión Node.js: **2.506/2.506**; 16 tipos en Chromium × dos anchuras (390 y 1440 px), cero errores JavaScript, sin desbordamientos, dos fichas PDF A4 de una página.
- Se preservan los 13 bloques, 60 calculadoras, 192 tipos, almacenamiento local `techcalc.v101.*`, gratuidad y 597 archivos anteriores. La cache precargada se versiona de `af` a `ag`.

**Progreso oficial de tareas maestras:** 288/399 actuaciones = 72,2 %; siete de nueve tareas maestras abiertas. La discrepancia entre ese total y seis marcas históricas duplicadas del cierre de corriente continua se regulariza convirtiéndolas en anotaciones documentales, sin borrar su contenido ni añadir nuevas tareas. No se interpreta el cotejo funcional como certificación literal global.

**Bloqueos:** siguen pendientes la validación científico-documental de los 153 tipos y 216 hojas como conjunto, la procedencia exacta de los 68 ejemplos didácticos, la acreditación de derechos de las 492 entradas históricas, instalación/actualización en HTTPS y validación NVDA/VoiceOver en dispositivos. Fuentes escaneadas excluidas del ZIP. **Sin publicación**.


## Cierre científico consolidado de los bloques 3 a 13 (diciembre de 2026)

**Familias con oráculo matemático independiente incorporado ahora:** 6 familias del volumen II, con
35 subtipos de los bloques 7, 8 y 9. Oráculos originales, unidades en español, impresión, ocultación de resultados,
y variantes adaptadas separadas. Fuentes visuales consultadas: Vol. II, hojas 9–10, 18, 31–32, 48, 52;
páginas impresas 17–18, 35, 61–62, 95 y 102–103. Registro: `COTEJO_CIENTIFICO_B7_B9.csv`.
La conservación de potencias, balances de neumática y límites de Hooke se prueban independientemente
con 7 casos automáticos de aceptación; el control funcional contiene una prueba por subtipo y múltiples semillas.
Los demás bloques conservan sus cotejos anteriores sin fingir nueva certificación integral.

**Regresión acumulada:** 2.513/2.513 tests superados, verificados desde extracción limpia de ZIP;
Chromium: seis casos representativos por tamaño de pantalla (390/1440 px), ficha A4 correcta,
sin atribución de datos originales a variantes. Se conserva la gratuidad, los 13 bloques, las
60 calculadoras, 192 tipos y el almacenamiento `techcalc.v101.*`.

**Criterios no cerrados:** cotejo literal/integral 153 tipos y 216 hojas; validación externa científica de
corpus histórico de 492 archivos y licencias; referencia literal de 68 ejemplos originales;
PWA desplegada en HTTPS/Android/Firefox y pruebas humanas con NVDA/VoiceOver. Por tanto **288/399
(72,2 %)** y 2/9 tareas maestras; no publicar ni atribuirse el 100 %.
