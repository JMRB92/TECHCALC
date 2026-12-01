# INFORME CRÍTICO DE AUDITORÍA — TECHCALC v1.15 / Incremento N
**Fecha:** 29 de noviembre de 2026. **Estado:** candidato acumulativo de desarrollo, no versión definitiva.

## 1. Alcance y recuperación
Se recuperó el ZIP completo M: 326 archivos y CRC íntegro. Regresión de entrada **1461/1461**. La nueva versión mantiene **13 bloques, 60 calculadoras y 192 tipos**, sin borrar las fuentes, evidencias ni informes anteriores. Se conserva el namespace `techcalc.v101.` de almacenamiento.

## 2. Cotejo con las fuentes: qué se ha demostrado
El corpus de libros consta de dos PDF escaneados de **92 y 124 hojas (216)**. Se comprobó su integridad estructural y se generaron huellas de baja resolución para cada hoja; **eso no significa haber leído científicamente las 216 hojas**.

Las 153 referencias de ejercicios están ligadas a **52 familias originales**. En N se hizo inspección visual/documental **parcial nueva de 14 familias (38 tipos asociados)**. De los 26 tipos que seguían sin cotejo visual específico en L, 12 pertenecen a esas familias revisadas directamente en N y **14 continúan sin revisión directa nueva** (aunque tienen inventario e inspección de familia heredados de M). **0/153 tipos están certificados como equivalencia literal íntegra de enunciado, figura, condiciones y solución**, porque una revisión de familia, una fórmula verificada o la coincidencia del resultado no lo acreditan.

Los 39 tipos autónomos y los 68 ejemplos de teoría son elaboraciones de TECHCALC; no deben presentarse como citas textuales de los libros. Las portadas permiten atribuir *Problemas de tecnología industrial*, volúmenes I y II, a **Rubén G. Castaño y José Ramón F. Morán, CIM Ediciones**; año, edición exacta e ISBN no quedan verificados.

## 3. Hallazgos científicos específicos y correcciones
1. **R–L inductivo — volumen II, hoja 102 (página impresa 203, problema 3):** el libro da U=220 V, R=10 Ω, f=50 Hz y L=0,032 H, y aproxima X_L a 10 Ω. Cálculo sin aproximar: X_L=2π·50·0,032≈10,053096 Ω y P≈2407,185 W; con X=10 Ω resulta P=2420 W. El libro usa I≈15,56 A y obtiene ≈2421,14 W tras redondeo temprano. No son exactamente el mismo nivel de precisión. TECHCALC conserva X=10 Ω pero lo **explicita en enunciado y pasos**, sin cambiar la respuesta.
2. **R–C capacitivo — volumen II, hoja 103 (página impresa 204-205, problema 4):** el libro da C=318 µF a f=50 Hz y aproxima |X_C| a 10 Ω. Con C sin redondear, |X_C|≈10,009745 Ω y P≈2417,643 W; el modelo con |X_C|=10 Ω arroja 2420 W. TECHCALC ahora explicita la adaptación; la potencia reactiva capacitiva tiene signo negativo.
3. **RS — volumen I, hoja 31 (página impresa 61):** se mantiene la advertencia de mezcla de convenciones activas-bajas con esquema NOR. NOR activo alto y NAND activo bajo quedan diferenciados, y los ejercicios no presumen copia literal de la tabla problemática.
4. **Instalaciones domésticas — volumen II, hojas 59-61 (páginas impresas 117-121):** comprobados esquemas de punto de luz, bipolar, toma independiente, dos y tres puntos de mando (familias F40-F44). Se indica expresamente que son fuentes históricas de 220 V: no son instrucciones normativas de instalación actual.
5. **Calefacción/refrigeración — volumen II, hoja 94 (página impresa 187, problema 4):** el original es un balance energético simbólico. Las magnitudes 1000/300/80 W de TECHCALC son adaptación didáctica, no datos del enunciado.
6. **Serie CC — volumen I, hojas 37-38 (página impresa 73-74):** R1=4 Ω, R2=5 Ω, R3=1 Ω, U=12 V, I=1,2 A, carga de una hora 4320 C. La solución continúa en hoja posterior; se conserva esa advertencia documental.

Los hallazgos se registran en `auditoria_N/DISCREPANCIAS_CIENTIFICAS_N.csv`; no se detecta un motivo para alterar las respuestas de los 192 tipos en el modelo ya declarado. No se ha asumido que el original carece de errores.

## 4. Auditoría histórica y derechos
Se cotejaron las **492 entradas** frente al ZIP original por CRC y tamaño y la lectura de integridad del contenedor fue satisfactoria. No se borraron duplicados. **Es una verificación de bytes**, no una evaluación de la calidad científica o permisos de redistribución. No se incorporan las páginas de libros ni los archivos originales al paquete GitHub Pages.

## 5. Código, regresión y pruebas del navegador
El módulo `js/trazabilidad-n.js` incorpora estados individuales y cautelas de procedencia en la interfaz. `js/repository-exercises-f13.js` explica la diferencia entre redondeos del libro y valores físicos. El SW cambia de caché M a N y precarga el nuevo JS; almacenamiento histórico intacto.

La batería de regresión **antes de empaquetar** es **1725/1725** pruebas Node.js aprobadas. En Chromium en memoria se recorrieron **13 tipos x 2 anchuras (390 y 1440 px)**, abriendo por teclado las fichas y sin errores JS. También se ensayaron en ambas anchuras cálculo, guardado en historial, copia JSON y **PDF A4 de una página** para la calculadora Ohm. Esto son pruebas de muestra en Chromium, **no** certificación de las 60 calculadoras/192 tipos en navegadores reales ni instalación pública PWA.

## 6. Pendientes y veredicto
- Cotejar de forma literal y científica, uno a uno, **153/153 tipos** y sus figuras, hipótesis y soluciones, empezando por el subconjunto de 14 sin revisión directa nueva en N.
- Leer científicamente las 216 hojas, incluyendo continuaciones y los problemas no convertidos en ejercicio digital.
- Contrastar referencias temáticas de los 68 ejemplos con bibliografía específica cuando proceda; no se puede atribuir a los libros una cita literal que no existe.
- Auditar científicamente y por derechos las 492 entradas del archivo histórico.
- Validar implantación/actualización PWA en GitHub Pages HTTPS, Firefox/Android y accesibilidad con lector de pantalla real.

**Veredicto:** la auditoría N resuelve imprecisiones de redondeo y añade trazabilidad comprobable, pero continúa siendo una entrega acumulativa de desarrollo. Las tareas integrales permanecen abiertas.
