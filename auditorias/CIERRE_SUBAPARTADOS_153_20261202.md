# Cierre académico parcial: 153 subapartados, tres problemas omitidos y control de Carnot (02/12/2026)

**Base de la intervención:** `fbe379f37bc71221a531f9a00c36bcce720bae8f`. Trabajo en rama `techcalc-consolidacion-auditoria-20261201`; **no publicar**.

## Comprobación independiente de las 153 modalidades documentales

Se han añadido dos suites separadas:

- `tests/oraculos-subapartados-b3-b13.test.mjs`: **95 resultados** de los bloques 3 y 7–13, calculados con datos y expresiones físicas independientes del generador.
- `tests/oraculos-subapartados-b1-b6.test.mjs`: **58 resultados** de lógica, circuitos digitales, motores CC, Fe–C, interpolación y TTT de los bloques 1, 2, 4, 5 y 6, calculados con operaciones o tablas propias.
- Los 95 y 58 IDs no se solapan y completan los **153 IDs documentales**. Las pruebas comparan **semilla 0** (caso de referencia) y comprueban que cada ID sigue existiendo. Se conservan las comprobaciones anteriores de **32 semillas × 153 tipos = 4896 instancias** para integridad de generación, y las 44 unidades distintas previamente cotejadas.
- **Limitación crucial:** una cuenta independiente de la respuesta en la semilla 0 no equivale a certificar todos los enunciados, los diagramas ni los subapartados de cada fuente, ni a inspeccionar visualmente los 216 folios. Algunas modalidades se declaran como **ADAPTADO** y deben mantenerse separadas de los originales.

## Ejercicios del volumen II no representados anteriormente

Inspección visual directa de los originales escaneados, **página de PDF 95** (impresas 188–189) y **página de PDF 96** (impresas 190–191):

| Ejercicio original | Datos cotejados | Resultado independiente |
|---|---|---|
| p.188, problema 5: tres ciclos de frigorífico, 280–290 K | COP reversible 280/(290−280)=28; ciclo I Qf=2000 kJ, W=500 kJ; ciclo II Qh=4142,86 kJ, Qf=4000 kJ; ciclo III Qh=4100 kJ, W=100 kJ | COP 4 (irreversible); COP aprox.28 (reversible dentro del redondeo); COP 40 (imposible) |
| p.189, problema 6: convertir 300 g de agua a 19 °C en hielo a −18 °C | m=300 g, cagua=1 cal/(g°C), L=80 cal/g, chielo=0,5 cal/(g°C); dibujo Qh=536,70 J y Qf=463,98 J; tiempo 28 min | Q=32400 cal=135432 J; W=72,72 J/ciclo; 291,89 ciclos; potencia aritmética ≈12,635 W, **pero ciclo físicamente imposible con datos de dibujo** |
| pp.190–191, problema 7: refrigeración por compresión | Refrigerante 120 g; evaporador de 20 % a 75 % de vapor (55 % de masa se evapora), Lf=5,6 cal/g; condensador 8 cal/g, cal=4,18 J | Qh=4012,8 J, Qf=1544,928 J y W=2467,872 J |

**Incoherencia científica localizada:** en el problema 6, el diagrama entrega COP=463,98/72,72≈**6,3804** cuando el límite reversible a −18 °C y 23 °C es `(273,15−18)/(23−(−18))`≈**6,2232**. La solución impresa calcula potencia utilizando flujos del diagrama, pero ese supuesto ciclo supera Carnot en ≈2,5 %. No debe presentarse como una máquina posible. Se ha añadido el caso como ejemplo académico **con advertencia**, sin cambiar las respuestas históricas o introducir una solución falsa en una calculadora.

Los tres problemas se muestran en **teoría del bloque 12**, con datos reformulados, y tienen suite de prueba `tests/cotejos-frigorificos-escaneos-originales.test.mjs`. Los PDF originales permanecen en la biblioteca local privada; no se suben al repositorio.

## Dos problemas adicionales identificados en el volumen I (circuitos de CC)

Inspección visual directa del escaneo **PDF hoja 40** (páginas impresas 78–79) y **PDF hoja 41** (páginas impresas 80–81):

- **Problema 4, pp.78–79:** circuito serie con ocho resistencias cuya suma es 24 Ω, generadores con signos −24, +36 y +12 V. Corriente de malla **1 A**; diferencias originales **33 V**, **1 V** y **−43 V** según orientación.
- **Problema 5, pp.79–81:** mallas acopladas con ecuaciones `10 IA − 5 IB = 36` y `−5 IA + 8 IB = 6`. Cálculo por Cramer: IA=**318/55 A**, IB=**240/55 A**, rama común **78/55 A**, tensión AB **78/11 V**. La solución impresa redondea las intensidades y la tensión.

Ambos se han añadido como **ejemplos no literales en la teoría del bloque 3**. Se verifican con cálculo independiente y `solveSystem` en `tests/cotejos-circuitos-vol1-p78-81.test.mjs`, sin duplicar modalidades ni variar respuestas históricas.

## Hallazgos confirmados por inspección visual de hojas sin referencia (este incremento)

Se ha recuperado directamente el ZIP privado del usuario y abierto sin OCR el libro I (92 hojas escaneadas) y el libro II (124 hojas). El inventario reproducible `tools/inventario_216.mjs` cruza las **216 hojas** con `TYPES[].sourcePage`: **37 hojas tienen al menos una modalidad referenciada y 179 carecen de esa referencia**. Esto NO identifica 179 hojas con ejercicios pendientes: también existen teoría, divisores, formularios y hojas vacías. La revisión de contacto a baja resolución no se equipara a lectura científica individual. Las tres hojas que se han inspeccionado a resolución suficiente y cotejado matemáticamente ahora son:

- **Volumen I, PDF hoja 75, páginas impresas 148–149, problema 13.** Diagrama eutéctico: eutéctico a **300 °C y 40 % A**, puntos de líquidus (100 % A, 625 °C), (70 % A, 430 °C), (40 % A, 300 °C), (20 % A, 380 °C), (0 % A, 500 °C). Por regla de la palanca a **70 % A** inmediatamente por encima de la isoterma eutéctica, la fracción de líquido es **50 %**. Ejemplo reformulado agregado a teoría B5 y cotejado en `tests/cotejo-eutectico-original-p148.test.mjs`.
- **Volumen II, PDF hoja 104, páginas impresas 206–207, problema 5.** Serie RLC a 220 V eficaces, 50 Hz, R=15 Ω, L=25 mH, C=200 µF. Cálculo sin redondeo prematuro: X_L≈7,85398 Ω, X_C≈15,91549 Ω, I≈12,91911 A, φ≈−28,255°, **P≈2503,55 W y Q≈−1345,49 var**; resonancia **f₀≈71,176 Hz**. Ejemplo reformulado añadido a teoría B13 y cotejado por `tests/cotejo-rlc-original-p206.test.mjs` contra el modelo existente.
- **Volumen II, PDF hoja 108, páginas impresas 214–215, problema 9.** Dos ramas en paralelo (R=10 Ω, y R=5 Ω con X_L=5√3 Ω) y condensador serie X_C=10/√3 Ω, corriente medida de rama 10 A. La suma fasorial da I_total=**10√3 A**, tensión de generador **100 V** y potencia compleja **1500−j500√3 VA**: P=1500 W, Q≈−866,03 var capacitiva. Ejemplo agregado a teoría B13 y cotejado independientemente en `tests/cotejo-ac-original-p214.test.mjs`.

El inventario puede generarse con `node tools/inventario_216.mjs > inventario.csv` o visualizarse como JSON con `node tools/inventario_216.mjs --json`. Solo marca como verificadas en detalle las tres hojas anteriores. **Los nuevos ejemplos no crean modalidades, no alteran las 192 familias ni las respuestas históricas por semilla y no incorporan las páginas originales al repositorio.**

## Integridad y bloqueo de publicación

No se ha cambiado `js/exercises.js`, ni las 192 modalidades, ni los generadores por semilla, ni el esquema de historial `techcalc.v101.*`. La actualización modifica únicamente teoría/documentación/pruebas/CI. No se han retirado archivos.

**Pendiente de cierre integral:** revisión visual y listado exhaustivo de ejercicios de las hojas restantes, cotejo completo de las soluciones de todas las variantes numéricas y de gráficos, derechos de terceros, verificación final de migración sobre instalación real HTTPS. **No certificar el 100 % ni integrar en `main`**.
