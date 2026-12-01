# TECHCALC v1.15 — Incremento F (29/11/2026)

Se parte **sin eliminar funciones** del ZIP completo del incremento E. Esta entrega amplía la práctica de los cuatro bloques finales con **48 tipos nuevos**, hasta **192 tipos acumulados**, y añade cuatro familias de gráficos SVG accesibles. Se mantienen los **13 bloques y 60 herramientas**.

## Bloques incorporados por orden y validados individualmente

1. **B10 (10 tipos):** cinco problemas de instalaciones de viviendas, vol. II pp.117–121. Lectura e interpretación de unipolar/bipolar, toma independiente, conductor de protección y conmutadas de dos y tres puntos. Se evita convertir dibujos históricos en instrucciones profesionales de cableado. Tres tests específicos pasan.
2. **B11 (11 tipos):** problema 10, pp.137–138, condición de estabilidad de Routh **−34 < k < 5**, y problema 12, p.139, topología G1·G2+G3 con retorno H1. Los valores numéricos añadidos a la topología simbólica son adaptaciones explícitas. Cuatro tests específicos pasan.
3. **B12 (13 tipos):** problema 19, p.181, freno de Prony y motor 2T; problema 4, p.187, balances de frigorífico/bomba de calor con pérdidas. Los balances numéricos son adaptaciones del esquema simbólico. Cuatro tests específicos pasan.
4. **B13 (14 tipos):** pp.201, 203, 205, circuitos R, R–L y R–C con 220 V y R=10 Ω. Cálculo sin redondeo prematuro, Q positiva para inductivo y negativa para capacitivo. Cinco tests específicos pasan.

## Ilustraciones nuevas

- Instalación: mando unipolar/bipolar, conmutación y toma independiente (esquema funcional, no plano de montaje).
- Control: lazo negativo, reducción serie-paralelo y retorno.
- Máquinas térmicas: freno de Prony, esquema conceptual 2T y balance/ciclo frigorífico conceptual.
- Corriente alterna: circuitos R/RL/RC, triángulo de impedancias y ondas senoidales cualitativas; el desfase dibujado **no está a escala**.

Las ilustraciones muestran los datos de partida, nunca un resultado numérico de referencia. Los cuatro tipos de dibujo tienen `role="img"`, descripción y pie; se desplazan horizontalmente en móvil cuando sea necesario.

## Correcciones surgidas durante el trabajo

- Actualizadas dos pruebas heredadas que exigían exactamente 144 tipos de ejercicios.
- Reparados un conductor que atravesaba el símbolo de fuente de alterna y un cable que cruzaba indebidamente el bloque H.
- Todos los módulos nuevos incluidos en el precache PWA con versión `techcalc-v115f-20261129`.

**Regresión de preservación:** 144 tipos anteriores y 288 resultados de dos variantes comparados con una instantánea independiente de E, sin cambios.

**Resultados finales de desarrollo:** 481/481 tests Node.js, Chromium a 390/1440 px para los 48 tipos y regresión de navegación v1.14 + ejercicios E sin fallos detectados. **Pendiente:** validación en URL real de GitHub Pages, impresión PDF final, instalación y actualización PWA en teléfono; tampoco se ha auditado el corpus documental completo.
