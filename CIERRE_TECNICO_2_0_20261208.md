# TECHCALC 2.0 — cierre técnico y control académico (8/12/2026)

## Dictamen de liberación

**Software:** apto para publicar como **versión estable de uso educativo 2.0** tras ejecutar las suites Node, Chromium y el despliegue de Pages en `main`.

**Corpus académico:** **no certificado como exhaustivo**. Hay 5.270 páginas PDF en el inventario histórico contando archivos anidados; el indexado por texto no equivale a comprobar cada problema. No se debe afirmar que «todos los tipos de ejercicios del ZIP» están incorporados.

## Estado de módulos sin pérdida de datos

- 13 bloques y 60 herramientas existentes, sin modificar algoritmos ni las claves persistentes de `js/storage.js`.
- 192 tipos de ejercicios en el generador y 505 fichas indexadas en la biblioteca.
- Desglose: 192 referencias documentales de modalidades, 74 casos desarrollados cotejados directamente, 238 prácticas parametrizadas generadas y 1 ficha piloto. Las prácticas NO son modelos originales extraídos de libros.
- La PWA usa versión `techcalc-v115be-20261208` con `techcalc-v115bd-20261208` anterior y precarga los módulos documentales nuevos.
- Se conservan los módulos de ejercicios anteriores y el historial de fuentes, funciones y pruebas; no se ha modificado la política local de datos ni se ha incorporado Firebase.

## Cierre académico realizado en esta fase

Se volvió a abrir **el archivo exacto aportado por el usuario** y se inspeccionó visualmente el PDF `++EJERCICIOS/Teoría problemas temario.com/problemas de sistemas trifasicos.PDF`. Se cotejaron las hojas PDF 3, 4, 5, 6, 7, 8 y 9. Se documentaron y recalcularon 14 apartados de cuatro familias en `js/bank-closure-phasors.js`:

| PDF hojas | Problema | Modelo y método |
|---|---|---|
| 3–4 | 3 | Triángulo desequilibrado: corrientes complejas de rama y de línea, argumentos y LKC |
| 4–5 | 4 | Estrella desequilibrada de cuatro hilos: intensidades de fase y neutro por suma fasorial |
| 5–6 | 5 | Método de los dos vatímetros: P, Q, cosφ, corriente, impedancia y ángulo |
| 7–9 | 6 | Instalación con varias cargas: suma de P/Q y corrección de cosφ mediante tres condensadores en estrella o triángulo |

### Erratas verificadas y corregidas

1. **Problema 3, PDF hoja 3:** algunas sustituciones muestran 110 V en ramas de una carga alimentada a 240 V entre líneas; se utiliza 240 V, coherente con la corriente de 24 A que indica el propio documento.
2. **Problema 4, PDF hoja 4:** la fuente da `I_S=20∠−90°` a pesar de que `V_S=120∠30°` y `Z_S=6∠30°`, por lo que corresponde `I_S=20∠0°`. Se recalcula el neutro en forma rectangular y se distingue el sentido de retorno.
3. **Problema 5, PDF hoja 6:** un renglón sustituye `15432` por `12432` en la potencia reactiva. Se conserva el dato original del enunciado, `W2=15432 W`, y se comprueba `P=W1+W2` y `Q=√3(W2−W1)` sin usar redondeos como datos exactos.
4. **Problema 6, PDF hoja 8:** para un motor con `cosφ=1`, aparece la expresión incorrecta `Q2=8000·1=8000 var`; la fuente también escribe `Q1=12000 var` cuando el dato correcto resulta 9000 var. El balance coherente es `P_total=25000 W` y `Q_total=14000 var`.
5. **Problema 6, PDF hoja 9:** tres condensadores de estrella a 380 V y 50 Hz precisan `C≈308,61 µF` por fase para compensar 14 kvar, mientras que en triángulo serían `C≈102,87 µF` por fase. Se diferencia explícitamente la conexión.

Cada ficha tiene enunciado propio, datos, fórmula, sustitución, resultado, comprobación y localización de la fuente. La nueva suite `tests/bank-closure-phasors.test.mjs` usa identidades de Kirchhoff, polar/rectangular, potencias y balance reactivo independientes de las respuestas almacenadas.

## Puertas de calidad antes de llamar estable a una publicación

1. Ejecutar `TECHCALC — pruebas de funcionamiento`: todas las pruebas Node, incluida `bank-closure-phasors.test.mjs`.
2. Ejecutar `TECHCALC — interfaz real Chromium`: escritorio y Pixel 7, sin errores JavaScript, comprobando biblioteca, filtros y desarrollo paso a paso.
3. Ejecutar `TECHCALC — calculadoras multivariable`: 60 herramientas, operaciones de banco, navegador y PWA.
4. Confirmar que `pages build and deployment` concluye correctamente para el commit publicado en `main`.
5. Conservar almacenamiento local, rutas públicas y archivos de la PWA.

El estado de cada ejecución se consulta en `https://github.com/JMRB92/TECHCALC/actions`. **No es suficiente que un test previo a la publicación aparezca en verde; deben pasar las ejecuciones del propio commit de producción.**

## Trabajo no certificado como concluido

- Comparar uno por uno los problemas de los dos volúmenes escaneados y los demás PDF, DOC y ZIP anidados frente a todos los modelos implementados.
- Comprobar visualmente las 1.353 páginas de PDF sin texto extraíble dentro de los 144 PDF físicos únicos indexados en la segunda revisión, más los anexos del inventario.
- Realizar las evaluaciones académicas por apartado, con trazabilidad de «ya existe / nuevo / descartado» y resolver todas las erratas del material original que se detecten.
- La cobertura completa y la ausencia de nuevos modelos **no pueden darse por demostradas** a partir de las 505 fichas actuales.

## Decisión

La versión puede quedar cerrada **técnicamente como 2.0 estable** para su uso y ampliación posterior; **no** debe etiquetarse como «biblioteca definitiva y completa del corpus original» hasta que el cotejo académico sea exhaustivo.
