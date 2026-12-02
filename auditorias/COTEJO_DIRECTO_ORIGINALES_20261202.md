# TECHCALC — cotejos directos contra ZIP original (02/12/2026)

**Alcance de este incremento:** verificaciones directas de enunciados, soluciones y modelos extraídas de los originales privados del usuario, no de resúmenes ni de la matriz secundaria. La batería reproducible está en `tests/cotejos-literales-zip-original.test.mjs`, y el flujo de GitHub Actions la ejecuta junto con las pruebas independientes de los 13 bloques. No se distribuye ningún PDF, página, gráfico ni ejercicio literal.

## Evidencias efectivamente revisadas

| Fuente real en ZIP (página) | Área | Resultado de cotejo científico | Incidencia del original |
|---|---:|---|---|
| `problemas de circuitos de corriente continua.PDF` (1/12) | B3 | Sistema de 3 ecuaciones, corrientes 4/7 A, −5/14 A y 13/14 A; potencia Joule 24,2857 W | Redondeo impreso 24,28 W |
| `problemas de motores de corriente continua.pdf` (1/8) | B4 | Con la resistencia auxiliar de la **solución** (0,02 Ω) se obtiene arranque 442,3077 A, nominal 19,2308 A, FCEM 220 V | **Errata relevante:** el **enunciado** indica 0,2 Ω para esa resistencia. Los datos del enunciado dan 328,5714 A de arranque, no 442,31 A |
| Volumen I escaneado, página impresa 126 (captura de PDF página 64) | B5 | Composición global 60 % A a partir de 53 % líquido A, 63,5 % sólido A, con fracciones 1/3 y 2/3 | Modelo de palanca confirmado, sin copiar figura |
| Volumen I escaneado, página impresa 127 (PDF página 64) | B5 | Seis pares originales líquidus/sólidus comprobados contra `DIAGRAM_DEFAULT` | Tabla de TECHCALC sí corresponde al original de esta página |
| `problemas ensayos y propiedades tecnologicas.PDF` (1/5) | B9 | Fuerza 8500 kp, E 2,1·10⁶ kp/cm², L 400 mm y alargamiento **0,05 mm** requieren diámetro ≈ **64,21 mm** | **Errata grave:** la solución emplea **0,5 mm** y da ≈20,3 mm; no respeta el dato del enunciado |
| `problemas de instalaciones electricas en lavivienda.PDF` (1/8) | B10 | 4000 W/220 V = 18,1818 A; resistencia ida/vuelta 0,056667 Ω; caída 1,0303 V | El original usa redondeos intermedios que dan 1,02 V. El modelo no sustituye REBT |
| `problemas de sistemas automaticos.PDF` (1/12) | B11 | Routh para 2s³ +7s² +3s +18K: estabilidad asintótica si **0 < K < 7/12** | Fronteras requieren un procedimiento especial |
| Volumen II escaneado, páginas impresas 136-137 (PDF 69) | B11 | Problema 9: caso singular P(s)=s³+2s²−s−2, fila de ceros; problema 10: P(s)=s³+3s²+13s+(5−K), estabilidad **−34<K<5** | Las fronteras se excluyen y se conserva la advertencia de procedimiento especial |
| `problemas de maquinas termicas.PDF` (1/12) | B12 | COP frigorífico ideal = 263,16/35 ≈7,51886; COP real ≈1,87971; con Qh=2600 J, W≈902,867 J y Qf≈1697,133 J | En el original aparece mal el numerador de una fórmula (se muestra T caliente donde corresponde T fría); resultados redondeados no coinciden exactamente con cálculo sin redondear |
| `problemas de corriente alterna.PDF` (1/10) | B13 | Pulsación 314,16 rad/s ≈50 Hz; Uef=100 V; valor de pico 100√2 V y fase 30° | Modelo sinusoidal comprobado |
| `problemas de sistemas trifasicos.PDF` (1/14) | B13 | Triángulo equilibrado a 110 V línea con |Z|=5 Ω: I de fase 22 A e I de línea ≈38,105 A. Potencia del modelo expresada en kW | Ángulos de fasores no comprobados exhaustivamente |

**Procedencia:** identificación exacta de cada documento disponible en `auditorias/INVENTARIO_ARCHIVO_ENTREGADO.md`; hashes SHA-256 de archivos originales obtenidos de los bytes del ZIP. Se conservan en el archivo privado del usuario y no se vuelcan a GitHub.

## Matriz de los 13 bloques

| Bloque | Situación |
|---|---|
| B1 y B2 | Hay oráculos lógicos de la batería previa; falta cotejo literal integral de problemas originales |
| B3 | Cotejo directo del PDF de Kirchhoff, más oráculos previos |
| B4 | Cotejo directo del PDF de motores y errata documentada |
| B5 | Dos problemas cotejados directamente en volumen I escaneado; oráculos anteriores |
| B6 | Oráculos TTT y matriz secundaria; falta cotejo literal de todas las curvas |
| B7 | Oráculos de transmisión, falta contraste integral de originales |
| B8 | Oráculos de neumática/hidráulica, falta contraste integral de originales |
| B9 | Caso literal de tracción, con discrepancia sustantiva detectada |
| B10 | Caso literal de caída de tensión; pendiente validación normativa aplicada |
| B11 | Caso literal del criterio Routh; casos dinámicos adicionales pendientes |
| B12 | Caso literal COP y errata; ciclos reales pendientes |
| B13 | Dos casos literales de AC y trifásica; variantes restantes pendientes |

## Auditoría estructural de las 192 modalidades

El catálogo real de `js/exercises.js` contiene **192 identificadores únicos** en los 13 bloques: **153 modalidades documentales** con `sourcePage`, correspondientes a **53 referencias de problema** diferentes de los volúmenes I/II, y **39 modalidades didácticas propias** sin atribución documental. Se han verificado expresiones y límites de hojas PDF (I: 92, II: 124), inexistencia de IDs repetidos y separación entre ejercicios generados y documentales con `tests/audit-procedencia-192-tipos.test.mjs`. Es **un control de estructura**, no certificación numérica de las 153 variantes. Un problema puede dar lugar a varias modalidades (incógnitas distintas); 153 ≠ 153 problemas independientes.

## Qué certifican y qué no

- **Cerrado:** que las doce familias de contraste documentadas corresponden a problemas identificados en el archivo y que sus modelos numéricos pueden verificarse independientemente; no se han generado ejercicios ficticios ni copias literales para publicar.
- **No cerrado:** correspondencia **ejercicio por ejercicio** de 216 páginas escaneadas y de los restantes 5.027 folios PDF (226 referencias, 144 PDF distintos por SHA-256). Las dos primeras páginas de 50 referencias PDF tienen texto extraíble nulo o casi nulo, por lo que su automatización requeriría inspección visual; la ausencia de OCR no demuestra ausencia de ejercicio.
- **Licencias:** la posesión del ZIP no equivale a derecho a redistribuir los libros. La búsqueda pública no aportó permisos concretos verificables; se mantienen en biblioteca privada, no en la distribución web.
- **Funcional:** ningún algoritmo matemático se ha modificado para que reproduzca errores de los libros. Se preservan los 13 bloques, 60 calculadoras, 192 tipos, claves `techcalc.v101.*` y todos los archivos previos. **No se publica ni se declara certificación académica completa.**

## Pruebas y próximos requisitos de aceptación

La batería científica rápida incorpora los cotejos originales; una regresión integral en Chromium debe seguir verificando que no hay daños colaterales. Para marcar el contenido del ZIP como *terminado* se exige enumerar cada problema, adjudicarle modelo o demostrar que ya está duplicado, cotejar resultado/figura/tolerancia y registrar una prueba o estado no resoluble. Sin ello, el inventario documental y la biblioteca privada **no son equivalentes a una base autocorregible íntegra**.
