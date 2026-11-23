# Informe técnico de validación — TECHCALC v1.07

**Fecha:** 23 de noviembre de 2026.

## 1. Pruebas de unidad y matemáticas

- 48 grupos heredados de la v1.03, incluyendo lógica, circuitos combinacionales, binarios, redes, Karnaugh, transmisión mecánica e interfaz.
- 5 grupos para el Bloque 3: ley de Ohm, resistencias, nudos, dos mallas, conversiones y errores.
- 5 grupos para el Bloque 4: excitaciones, arranque, potencia de eje, equilibrio/par motor y ecuación del problema 13.
- 4 grupos para el Bloque 5: regla de palanca, interpolación de un diagrama de volumen I, microconstituyentes Fe–C y curva temporal.
- 4 grupos para el Bloque 6: tabla TTT, clasificación isotérmica, guía de tratamientos y logaritmos.
- 4 grupos de ejercicios nuevos (12 familias, 120 semillas por familia): **1.440 ejercicios generados y autocorregidos**, deterministas.

**Total: 70 grupos ejecutados y 70 correctos, 0 fallos.** El recuento de casos generados no es equivalente a una auditoría científica de 1.440 problemas originales.

## 2. Prueba de interfaz Chromium

Se abrieron los módulos ES desde un documento con import-map incrustado en memoria, para evitar las restricciones de navegación local de este entorno, con Chromium real a 390 px y 1440 px.

Se comprobaron 18 herramientas nuevas con sus valores iniciales, envío de formulario y procedimiento; cambios de tipo de excitación en motor CC; detección de red de nudos singular; SVG de TTT; orden de los 13 bloques en las páginas Inicio, Bloques, Calculadoras y selector rápido; grupos de ejercicios por número; acordeones accesibles mediante `<details>`; diálogo `window.print()` y presencia del gráfico en el documento de impresión. No se observaron errores de JavaScript ni desbordamientos horizontales de la página.

Las comprobaciones de navegador en memoria **no equivalen** a desplegar en GitHub Pages y navegar en producción.

## 3. Limitaciones explícitas

- **Bloque 3:** nudos R/I/V a tierra y dos mallas definidas; no hay editor topológico general de SPICE, superposición de fuentes dependientes ni fuentes ideales arbitrarias entre nodos. Thévenin admite parámetros ya conocidos.
- **Bloque 4:** excitación según ramas, régimen, arranque ideal y curva lineal de par. No existe simulación térmica, saturación magnética, motores compound arbitrarios ni simulación gráfica no lineal de todos los problemas originales.
- **Bloque 5:** diagramas tabulados e interpolación lineal, no lectura inteligente de cualquier imagen. El acero Fe–C es modelo simplificado de equilibrio, no predice tratamiento industrial.
- **Bloque 6:** TTT isotérmico; no predice CCT, dureza, cinética ni fracciones en tiempos intermedios sin curva de transformación completa. La tabla inicial es de ejemplo, no una transcripción de las tablas originales.
- La fuente documental global contiene problemas todavía pendientes de comprobación exhaustiva, porque se había acordado aplazar esa auditoría.
- No se ha verificado en el entorno la instalación PWA offline en dispositivo, la persistencia real tras actualizaciones en GitHub Pages ni el PDF final generado por Chrome/Firefox/Android. Todo ello forma parte de las pruebas de usuario.

## 4. Criterio de publicación

La versión es apta para un **piloto educativo**, con los modelos delimitados y la validación automatizada descrita. No debe presentarse como solución universal de todos los problemas de Tecnología Industrial ni como instrumento de certificación técnica.
