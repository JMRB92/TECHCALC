# Cierre académico focalizado — 2 de diciembre de 2026

**Rama:** `techcalc-consolidacion-auditoria-20261201`. **Base:** `9daa0038fd38746eca9e409508bd286fcc63d0e8`.

## Contenido nuevo comprobado y preservación de compatibilidad

Tres ejemplos numéricos **originales y reformulados** se han integrado en la **sección de teoría de los bloques**, mediante `js/theory-h-source-index.js`, sin alterar el catálogo ni las respuestas históricas de ejercicios:

1. **B5, Volumen I, p.126, problema 3:** a 850 °C, C_liq=53 % A, C_sól=63,5 % A y C_global=60 % A. Regla de la palanca: **33⅓ % líquido**, **66⅔ % sólido**.
2. **B11, Volumen II, p.136, problema 9:** `s³+2s²−s−2` con raíces −2, −1, +1; caso singular de Routh y **no estable**.
3. **B11, Volumen II, p.136, problema 8:** `s³−5s+1` con dos raíces reales positivas; caso singular de Routh y **no estable**.

La primera versión de esta intervención sustituyó temporalmente las respuestas generadas para las semillas 0 y 4 de `palanca5` y `routh11`; una regresión histórica lo detectó. **Se han restaurado íntegramente los ejercicios previos** y se han trasladado los ejemplos originales al material teórico, sin nuevas modalidades o rutas. Los resultados por semilla y las 192 modalidades son los anteriores.

## Revisión de procedencia de las 53 referencias

El código anterior presentaba **153 modalidades documentales con 53 referencias de páginas distintas**. Las 53 referencias cumplen los límites físicos de sus volúmenes I (92 hojas de PDF) y II (124 hojas), y la correspondencia página impresa/hoja digitalizada de cada doble página. Sin embargo, **53 referencias de página no equivalen a 53 problemas independientes**. Agrupadas por bloque, volumen y número de problema representan **44 problemas lógicos**, porque **8 problemas** están repartidos en varias páginas; uno de estos continúa en tres páginas. La documentación anterior se ha corregido.

Los **44 problemas lógicos vinculados a las 153 modalidades** se mantienen sin duplicación; además hay **3 ejemplos científicos cotejados directamente** que se muestran en la teoría, pero **no se cuentan como modalidades autocorregibles**. No se afirma que sean todos los del corpus.

## Pruebas independientes

- Un test recorre las **153 modalidades existentes con 32 semillas por modalidad (4.896 casos)** y comprueba respuesta finita o texto válido, procedencia, indicación de adaptación, pasos y tolerancias.
- Otro comprueba **53 referencias / 44 grupos de problemas**, continuaciones, límites de página de los dos escaneos y ausencia de enunciados idénticos entre modalidades.
- Casos numéricos específicos B5 y B11 prueban los nuevos ejemplos teóricos contra datos originales, y comprueban que las respuestas históricas por semilla no cambian. La batería científica original de 13 bloques y los cotejos visuales previos se conservan.
- La regresión integral en Chromium debe verificar la interacción de los cambios; se ha sustituido la instalación de Chromium desde Snap por el navegador oficial de Playwright tras el fallo HTTP 408 de Snapcraft. El error no era del motor matemático.
- No se ha tocado el espacio de datos `techcalc.v101.*` ni los archivos de usuario.

## Pendiente, sin certificación ficticia

El chequeo de 4.896 casos es **integridad de generación**, no validación matemática independiente de todos sus resultados. Faltan aún el cotejo aritmético y gráfico de cada uno de los 44 problemas inicialmente catalogados, la enumeración íntegra de **todos los problemas del resto de las 216 páginas escaneadas**, la revisión del contenido de los otros PDF/DOC de los 492 archivos, los permisos de reutilización de terceros y validación de instalación HTTPS / accesibilidad humana. Ninguno puede declararse completo sobre la base de este incremento.

Los documentos originales se mantienen privados: **no se incorporan a GitHub ni al paquete público**. No fusionar con `main` ni desplegar sin aceptar los límites acreditados.
