# Cierre académico focalizado — 2 de diciembre de 2026

**Rama:** `techcalc-consolidacion-auditoria-20261201`. **Base:** `9daa0038fd38746eca9e409508bd286fcc63d0e8`.

## Cambios funcionales comprobables

1. **B5, Volumen I, página impresa 126 (PDF hoja 64), problema 3.** Incorporado en la modalidad existente `palanca5` para semilla múltiplo de 4. Los datos originales son 53 % A en fase líquida, 63,5 % A en fase sólida, 60 % A composición global y 850 °C. El cálculo de regla de la palanca produce **33⅓ % líquido** y **66⅔ % sólido**. Otros casos del generador siguen siendo propios y variables; los datos originales llevan `sourcePage` y `sourceType=ORIGINAL_REFORMULADO`.
2. **B11, Volumen II, página impresa 136 (PDF hoja 69), problema 9.** Integrado como caso de la modalidad existente `routh11` (semilla 0), polinomio `s³+2s²−s−2`, raíces **−2, −1, +1**, no estable asintóticamente. La fila nula de Routh exige caso singular y no se introduce una división por cero.
3. **B11, Volumen II, página impresa 136 (PDF hoja 69), problema 8.** Integrado también en `routh11` (semilla 4), polinomio `s³−5s+1`. Dos raíces reales positivas, no estable; se explica el caso singular de la primera columna cero. Se han cotejado página e imagen originales.
   
No se ha añadido ninguna nueva modalidad, calculadora ni interfaz: **192 tipos** y **60 herramientas** conservados.

## Revisión de procedencia de las 53 referencias

El código anterior presentaba **153 modalidades documentales con 53 referencias de páginas distintas**. Las 53 referencias cumplen los límites físicos de sus volúmenes I (92 hojas de PDF) y II (124 hojas), y la correspondencia página impresa/hoja digitalizada de cada doble página. Sin embargo, **53 referencias de página no equivalen a 53 problemas independientes**. Agrupadas por bloque, volumen y número de problema representan **44 problemas lógicos**, porque **8 problemas** están repartidos en varias páginas; uno de estos continúa en tres páginas. La documentación anterior se ha corregido.

Con los tres casos originales nuevos incorporados dentro de dos tipos existentes, hay **47 problemas lógicos localizados** en estos subconjuntos, sin inflar la lista de 192 tipos. No se afirma que sean todos los del corpus.

## Pruebas independientes

- Un test recorre las **153 modalidades existentes con 32 semillas por modalidad (4.896 casos)** y comprueba respuesta finita o texto válido, procedencia, indicación de adaptación, pasos y tolerancias.
- Otro comprueba **53 referencias / 44 grupos de problemas**, continuaciones, límites de página de los dos escaneos y ausencia de enunciados idénticos entre modalidades.
- Casos numéricos específicos B5 y B11 prueban los nuevos contenidos contra datos originales. La batería científica original de 13 bloques y los cotejos visuales previos se conservan.
- La regresión integral en Chromium debe verificar la interacción de los cambios; se ha sustituido la instalación de Chromium desde Snap por el navegador oficial de Playwright tras el fallo HTTP 408 de Snapcraft. El error no era del motor matemático.
- No se ha tocado el espacio de datos `techcalc.v101.*` ni los archivos de usuario.

## Pendiente, sin certificación ficticia

El chequeo de 4.896 casos es **integridad de generación**, no validación matemática independiente de todos sus resultados. Faltan aún el cotejo aritmético y gráfico de cada uno de los 44 problemas inicialmente catalogados, la enumeración íntegra de **todos los problemas del resto de las 216 páginas escaneadas**, la revisión del contenido de los otros PDF/DOC de los 492 archivos, los permisos de reutilización de terceros y validación de instalación HTTPS / accesibilidad humana. Ninguno puede declararse completo sobre la base de este incremento.

Los documentos originales se mantienen privados: **no se incorporan a GitHub ni al paquete público**. No fusionar con `main` ni desplegar sin aceptar los límites acreditados.
