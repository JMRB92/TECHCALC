# TECHCALC v1.15 — Auditoría del incremento D

**Alcance:** incorporación de ejercicios de los Bloques 4, 5 y 6, y gráficos de equilibrio y transformación isotérmica. No sustituye una auditoría de todos los documentos del repositorio.

## 1. Referencias examinadas directamente

Se inspeccionaron las imágenes del PDF original «Libro Ejercicios repaso volumen1.pdf», con dos páginas impresas por hoja PDF:

| Bloque | Páginas impresas | Hojas PDF | Qué se ha contrastado |
|---|---|---|---|
| 4 | 85–87, 104–106 | 43–44, 53–54 | Problemas 1, 2, 3 y 13: f.c.e.m. geométrica, potencia, arranque y ecuación cuadrática |
| 5 | 127, 163–167 | 64, 82–84 | Tabla con seis pares de líquidus/sólidus; acero al 1,20 % C; fundición eutéctica al 4,30 % C |
| 6 | 171–173 | 86–87 | Procedimiento TTT; tabla de siete isotermas del problema 2 y su representación en tiempos logarítmicos |

No se han copiado páginas, dibujos ni párrafos enteros del manual a la web; los ejercicios son enunciados reformulados y gráficos originales. Se indican datos originales o valores adaptados.

## 2. Resultados y controles independientes

- **Bloque 4:** 14 tipos. Problema 1: 105 V para flujo de 600.000 Mx, 700 conductores y 1.500 rpm. Problema 2: 3.450 W absorbidos, 3.300 W convertidos, 3.050 W útiles y 150 W de pérdidas Joule. Problema 3: 16,666… A nominales, 733,333… A de arranque sin resistencia, 6,3 Ω de resistencia externa en el modelo sin escobillas. Problema 13: raíces de 0,3 I²−150 I+2.400=0; se selecciona la de menor intensidad bajo la hipótesis del libro. **No se reutiliza el redondeo 16,67 A como solución exacta.**
- **Bloque 5:** 21 tipos. Las seis parejas de datos de la tabla de la p.127 se utilizan literalmente; las lecturas intermedias son interpolación lineal. La cementita proeutectoide del 1,20 % C se obtiene con (1,20−0,77)/(6,67−0,77). La fracción de cementita eutéctica de la fundición de 4,30 % C se obtiene con (4,30−2,11)/(6,67−2,11). La fundición sigue siendo del 4,30 % C en todas las variantes.
- **Bloque 6:** 7 tipos. Se han transcrito los pares (T °C; inicio s; fin s): (700;199,5;31623), (650;7,94;125,9), (600;1,58;8,91), (560;0,63;6,31), (500;1;15,85), (400;5,01;158,5), (300;100;2818,4). Se prueban inicio, fin, diferencia de tiempos, coordenadas logarítmicas y posición de una permanencia. No se asignan porcentajes transformados ni dureza sin datos cinéticos.

**Cobertura:** 42 tipos nuevos (14 + 21 + 7), total **109**. El manifiesto CSV contiene los 42 nombres, origen, respuestas y una variante de datos.

## 3. Gráficos y precisión

1. **Fe–Fe₃C**: dibujo original. Señala las composiciones 0,02; 0,77; 2,11; 4,30; 6,67 % C y las isotermas 727 y 1148 °C. Las líneas discontinuas A3/Acm y liquidus son ORIENTATIVAS: no se han digitalizado del libro ni deben leerse cuantitativamente.
2. **Líquidus/sólidus**: grafica exactamente los seis valores tabulares del problema 4 de la p.127, con líneas que unen puntos. Las temperaturas de composiciones intermedias son interpolaciones de la tabla, no mediciones adicionales.
3. **TTT**: las curvas unen los siete pares de tiempos originales y están sobre el eje logarítmico de segundos. Entre puntos hay trazos de interpolación visual; NO son una cinética de transformación medida ni representan enfriamiento continuo (CCT).
4. **Móvil**: los diagramas se desplazan dentro del contenedor, conservando tamaño de letra legible sin desplazar toda la página.

## 4. Incoherencia previa corregida sin ruptura de compatibilidad

La calculadora heredada de aceros utilizaba C_e=0,76 % y C_α=0,022 %, mientras que los ejercicios originales 20–21 trabajan con 0,77 % y aproximadamente 0,02 %. Se mantiene la convención anterior y se ofrece un selector explícito «Volumen I» con diagrama ilustrativo. No se mezclan los dos modelos sin avisar.

## 5. Validación técnica

- **357/357 pruebas Node.js**, 0 fallos; incluye las pruebas originales y las nuevas pruebas independientes B4, B5, B6 y SVG.
- **Chromium 390 y 1440 px:** navegación por bloque, selector de libros, 14/21/7 tipos visibles respectivamente, origen, autocorrección, cambio de modelo Fe–C, gráficos, carga de la tabla TTT del libro y cálculo de permanencia; sin errores JavaScript ni scroll lateral de página.
- Ensayos matemáticos independientes: casos base y 36–90 semillas según módulo; se comprueba que las variantes no produzcan NaN ni mezclen datos con otra composición.

## 6. Riesgos y pendientes (sin marcar como completados)

- La auditoría documental exhaustiva del ZIP y el resto de capítulos del libro no está hecha.
- Los diagramas Fe–Fe₃C no justifican lecturas precisas de fronteras no tabuladas: para ello se requiere una digitalización documentada y verificada.
- Los tipos nuevos son subapartados y familias de práctica, no 42 problemas originales diferentes. Varios proceden de una sola fuente multipartes.
- No se ha comprobado el despliegue HTTPS real, la instalación/actualización de PWA ni la impresión final en Android, Chrome y Firefox.
- La selección por raíz de motor es dependiente del modelo, no una prueba de equilibrio electromecánico completo.
- La validación docente presencial, un control de accesibilidad completo y el material de Bloques 7–13 quedan pendientes.

**Siguiente incremento propuesto:** E, Bloques 7–9.
