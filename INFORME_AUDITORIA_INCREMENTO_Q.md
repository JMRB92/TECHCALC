# TECHCALC v1.15 — Incremento Q
## Informe crítico de auditoría científica y técnica
**Fecha:** 30/11/2026  |  **Estado:** desarrollo acumulativo, no certificación integral  |  **Publicación:** no realizada.

### 1. Alcance y metodología
Se recuperó el ZIP completo del incremento P (393 archivos; CRC correcto). La batería de entrada pasó 1.780/1.780 pruebas. Los dos volúmenes escaneados de *Problemas de tecnología industrial* de Castaño y Morán, CIM Ediciones, se consultaron en el original aportado, sin añadirlos al paquete distribuible. La auditoría Q se apoya en una matriz de 66 variantes base: datos de los escaneos seleccionados, fórmulas independientes en Python, contraste de la respuesta generada en TECHCALC con pruebas Node.js y advertencia visible de las hipótesis. No se usó OCR para simular una transcripción de las 216 hojas.

### 2. Cotejos científicos de Q — 66 tipos, 13 hojas PDF
| Bloque | Tipos | Hojas PDF de procedencia | Alcance |
|---|---:|---|---|
| 5. Diagramas de fases | 21 | I: 64, 82–84 | Tabla líquidus/sólidus, ley de la palanca Fe–C; comprobaciones parciales |
| 6. Tratamientos térmicos | 7 | I: 86–87 | TTT a 600 °C, 1,58 y 8,91 s, logaritmo adimensional y perlita |
| 11. Sistemas de control | 11 | II: 69–70 | Routh y diagrama de bloques; ganancias estáticas inventadas, topología original |
| 12. Máquinas térmicas | 13 | II: 91, 94 | Freno de Prony y balance energético; distinguidas las adaptaciones numéricas |
| 13. Corriente alterna | 14 | II: 101–103 | R, R–L y R–C; reactancia redondeada y signos de potencia reactiva |

**Limitación decisiva:** 66 comprobaciones puntuales de relación física y valor de la variante base NO equivalen a 66 transcripciones certificadas. No se ha certificado integralmente ningún enunciado, figura ni solución del libro en Q. Los 192 tipos totales se mantienen, incluidos 39 generados que no deben atribuirse al libro.

### 3. Hallazgos y adaptaciones justificadas
- **Aleaciones binarias, volumen I, hoja 64:** tabla original con temperaturas líquidus/sólidus para 0, 20, 40, 60, 80 y 100 % de A. Las diez interpolaciones de TECHCALC reproducen la interpolación lineal de los tramos; el enunciado original incluye además la construcción de todo el diagrama.
- **Fe–C, volumen I, hojas 82–84:** el acero al 1,20 % C produce 7,288 % de cementita proeutectoide y 17,744 % de cementita total con C_e=0,77 %, C_α=0,02 %, C_Fe3C=6,67 %. La fundición eutéctica de 4,30 % C produce 48,026 % de cementita eutéctica. Existen redondeos en el libro que no deben convertirse en correcciones espurias de la aplicación.
- **TTT, volumen I, hojas 86–87:** a 600 °C el primer cristal aparece a 1,58 s y el último a 8,91 s; el intervalo es 7,33 s. La expresión físicamente correcta de la coordenada es log10(t / 1 s), sin tomar el logaritmo de una magnitud dimensional. No confundir TTT con CCT.
- **Control, volumen II, hojas 69–70:** la condición de estabilidad para D(s)=s³+3s²+13s+5−k es −34 < k < 5, estrictamente abierta; para k=0 el elemento de Routh en la fila s¹ vale 34/3. Las ganancias G1=2, G2=3, G3=4 y H1=0,25 de TECHCALC son una adaptación numérica: el libro aporta la topología algebraica, no esos números.
- **Prony, volumen II, hoja 91:** m=0,87 kg, brazo=0,955 m, 4000 rpm y 15 % de pérdidas permiten calcular 8,1506385 N·m y 3414,13 W antes de redondeos. El libro redondea el par a 8,15 N·m y obtiene aproximadamente 3413,86 W; no son diferencias de modelo. En dos tiempos no debe introducirse el factor 1/2 propio de los cuatro tiempos.
- **Bombas de calor, volumen II, hoja 94:** el libro aporta un esquema Sankey cualitativo. Los 1000 W, 300 W y 80 W son datos **creados para TECHCALC**, no cifras del libro. Se valida Q_f+W=Q_c+pérdidas y el signo de las pérdidas.
- **Corriente alterna, volumen II, hojas 101–103:** R=10 Ω y U=220 V; para R–L el libro indica L=0,032 H y X_L≈10,053 Ω; para R–C usa C=318 μF y |X_C|≈10,0097 Ω. La variante TECHCALC adopta 10 Ω redondeados, y se comprueba que P>0, Q>0 en R–L, Q<0 en R–C y φ tiene el signo correspondiente.

### 4. Integridad, bibliografía y derechos
Las 216 hojas originales siguen inventariadas técnicamente: en Q se han inspeccionado directamente 13 hojas para los 66 cotejos concretos, sin revisión científica integral de las otras 203 ni certificación de las 13 completas. El corpus histórico contiene 492 entradas: en Q se volvieron a leer los 492 contenidos y sus SHA-256 y tamaños coincidieron con el inventario previo. **Esto no acredita soluciones ni licencias de redistribución**. El ZIP no incluye PDF/DOC originales de terceros. Las 68 referencias bibliográficas continúan como apoyo temático; no se ha atribuido a los ejemplos una cita exacta no demostrada ni un ISBN inventado.

### 5. Funcionalidad, pruebas y límites
Se conserva la aplicación completa de 13 bloques, 60 calculadoras, 192 tipos, capas de auditoría L–P y almacenamiento `techcalc.v101.*`. Se añade el módulo `js/trazabilidad-q.js` con paneles HTML nativos desplegables y foco visible; service worker actualizado P→Q con precarga de dicho módulo. La simulación de caché, borrado de la versión antigua y recuperación offline pasa en Node.js; no certifica el comportamiento de instalación real.

En Q se intentó abrir Chromium a 390 y 1440 px sobre HTTP local, pero respondió `ERR_BLOCKED_BY_ADMINISTRATOR`. No se pudo comprobar visualmente Q en ese navegador ni validar de nuevo su impresión PDF o lectores de pantalla. No hay publicación en GitHub Pages.

La **regresión final desde el ZIP recién extraído** se documenta mediante el archivo `RESULTADOS_PRUEBAS_INCREMENTO_Q.txt`, con **1.855 pruebas superadas, 0 fallos**. Se validó que no faltara ninguno de los 393 archivos del incremento P.

### 6. Próximos cierres, todavía sin tachar
1. Cotejo individual completo del enunciado, figura, unidades, supuestos, pasos y solución de los 153 tipos referenciados, separando las adaptaciones.
2. Revisión científica del contenido íntegro de las 216 hojas, incluidas las soluciones que TECHCALC aún no reproduce.
3. Verificación bibliográfica y de licencias de los 68 ejemplos y del archivo histórico de 492 entradas.
4. Pruebas de accesibilidad NVDA/VoiceOver, PWA en HTTPS real, persistencia restaurada e impresión en navegadores y dispositivos reales.

**Dictamen:** avance científico comprobable, preservación técnica y regresión satisfactoria. **No se declara TECHCALC definitiva ni se autoriza su publicación.** Continuar con el incremento R.
