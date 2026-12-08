# TECHCALC — versión estable 2.0 (8 de diciembre de 2026)

**Aplicación:** https://jmrb92.github.io/TECHCALC/

**Estado de la aplicación:** funcionalmente estable, integrada y publicada. La versión 2.0 es una denominación de **estabilidad del software**, no una afirmación de exhaustividad del material académico aportado.

- **13 bloques**, **60 herramientas** y **192 modalidades de ejercicios** en el generador, conservadas desde la versión anterior.
- **505 entradas en el Banco de Ejercicios**, de las que **74 son fichas documentales desarrolladas/cotejadas**, **238 son prácticas propias parametrizadas**, **192 son modalidades del corpus con referencia** y **1 es la ficha piloto.** Las 505 entradas NO representan 505 modelos matemáticos diferentes.
- **Nuevos modelos desde el último cierre:** 14 casos de sistemas trifásicos de cuatro grupos (triángulo desequilibrado, estrella con neutro, dos vatímetros y compensación de potencia).
- Resoluciones con enunciado, datos, fórmula, sustitución numérica, resultado y comprobación. En los nuevos casos, comprobación independiente y identificación del PDF/hoja.
- Funciona sin cuentas ni nube; mantiene claves de datos, preferencias e historial local y dispone de caché offline.
- **Revisión documental aún pendiente:** hay hojas escaneadas y documentos anidados que no se han cotejado problema por problema. El inventario automatizado y los tests matemáticos no certifican la cobertura completa. [Informe técnico y límites](CIERRE_TECNICO_2_0_20261208.md).

> Las secciones de versiones anteriores que siguen se conservan como **historial de desarrollo**; las cifras de fichas que aparecen en esos apartados son históricas, no los totales vigentes.

---

## Versión BA — cierre científico verificado (7 diciembre 2026)

**Estado:** cierre funcional y matemático de los ejemplos oficiales, pendiente de acreditar el corpus documental integral. [Ver informe de cierre](auditorias/CIERRE_INTENSIVO_BA_20261207.md).

- **Sin perder datos**: 13 bloques, 60 calculadoras, 192 tipos de ejercicios y 195 entradas del Banco, favoritos e historial local.
- **Resoluciones didácticas**: 99 pasos con fórmula y sustitución verificadas, 42 explicados como algoritmo, 0 pasos sin clasificación en la muestra oficial de 141 pasos de las 60 herramientas. Fuera de esa muestra quedan combinaciones que requieren evaluación propia.
- **Despejes inversos**: 270 de 300 magnitudes recuperadas a partir de otros datos de un conjunto consistente, sin discrepancias; 30 indeterminadas con las relaciones disponibles.
- **Calidad**: comprobación matemática independiente sin `eval`; la app nunca presenta como demostrada una expresión discordante. Pruebas de Node y Chromium para cálculos, biblioteca, interfaz y PWA.
- **Corpus original**: 492 entradas inventariadas, pero sin lectura integral de los originales porque no hay acceso autorizado a los bytes del ZIP desde la Biblioteca. No se afirma que estén incorporados todos los ejercicios de las páginas escaneadas.
- **PWA**: caché `techcalc-v115ba-20261207`, respetando el espacio de almacenamiento y el funcionamiento sin conexión.

## Banco de Ejercicios AZ · navegación simplificada por materias

Las categorías de la biblioteca se obtienen directamente de los títulos oficiales de los 13 bloques en `js/catalog.js`. Los números no se muestran nunca solos: por ejemplo, **«Bloque 01 · Electrónica digital básica»**, **«Bloque 08 · Neumática e hidráulica»** y **«Bloque 13 · Circuitos y motores de corriente alterna»**.

La pantalla `#banco` comienza ahora con una parrilla de 13 temas identificados por su nombre y el recuento de entradas, seguida de una búsqueda por conceptos y filtros claros («Tema», «Tipo de contenido», «Mi selección»). La lista presenta tarjetas compactas con el nombre de la materia, título del ejercicio, nivel, origen transparente y descripción. Los estados vacíos tienen una salida «Ver todos los ejercicios»; existe un acceso «Limpiar filtros». En cada ficha y problema agrupado se conserva también la denominación del bloque. En las áreas de búsqueda general, práctica y examen se emplea el mismo esquema académico para evitar confusión.

La aplicación sigue manteniendo 195 entradas sin duplicar contenidos, 44 grupos documentales, los 60 calculadores, la solución y trazabilidad previas. Los nombres de materias se importan de una única fuente `js/bank-labels.js`; no se vuelven a introducir copias del currículo ni nombres distintos en otros módulos. Las preferencias de favoritos y el almacenamiento histórico permanecen en las mismas claves. El catálogo no afirma haber importado los documentos del ZIP privado inaccesible.

## Banco de Ejercicios AY — agrupación documental y dos problemas recuperados

**Integrado:** 192 modalidades registradas (153 con referencia a dos volúmenes y 39 generadas), la ficha piloto del cilindro y **2 fichas documentales desarrolladas por separado**: `TC-DOC-II-07-02` (ruedas coaxiales y condiciones estrictas de giro) y `TC-DOC-II-12-03` (bomba de calor doméstica con COP real y balance energético). El índice tiene **195 entradas**, no 195 problemas independientes.

Las 153 modalidades documentales se agrupan navegablemente en **44 problemas** por volumen/bloque/número del problema, para consultar sus apartados con enlaces a las fichas y evitar confundir un subapartado con una obra distinta. Se incluyen pasos, pistas, autocorrección, enunciados reformulados y fichas de impresión según el estado de cada caso. El problema de poleas distingue los radios umbral (`0,30 m` y `0,05 m`) del giro real: hace falta superar estrictamente el par resistente. La bomba de calor usa COP sin redondeo prematuro, `13,17597 kW`, y explica el redondeo de la respuesta impresa.

**Qué NO se ha incorporado:** todo el contenido de los 492 archivos privados de origen. Se confirmó en la Biblioteca un ZIP `++EJERCICIOS-20261201T214819Z-1-001.zip` y un inventario de 492 archivos (326 huellas de contenido distintas, 5.027 páginas PDF en total y 216 páginas de los dos libros escaneados). La materialización de los bytes fue denegada por la capa de archivos, por lo que no se pudieron abrir los enunciados íntegros que no figuran ya en el código. Las 44 agrupaciones cubren referencias situadas en 37 de las 216 hojas; el resto no ha sido leído exhaustivamente y puede contener ejercicios faltantes. **No se publica una falsa certificación de completitud**, ni contenido literal o PDF privados sin autorización. Para completar la extracción es necesaria una copia accesible de los documentos.

No se sustituyen las semillas ni el historial histórico de TECHCALC. Ejecutar `tests/bank-documental-2-plus-44.test.mjs`, `tests/bank-corpus-192.test.mjs` y `tests/browser_bank.py` para comprobar los tipos, la navegación y los cálculos.

## Banco de Ejercicios AX — migración de 192 modalidades existentes

La sección `#banco` incorpora a su índice las **192 modalidades de ejercicios ya programadas en TECHCALC**, además de la ficha didáctica piloto `TC-08-014`. Incluye búsqueda, filtros de bloque, procedencia y favoritos, paginación (24 fichas por tanda), enunciados, pasos originales disponibles, modos Aprender/Practicar/Examen, autocorrección mediante el motor preexistente e impresión sin mostrar respuestas antes de su revelación.

- **153 modalidades con referencia documental**: se presentan como problemas reformulados o adaptados con fuente, no como 153 problemas originales independientes. Un problema de libro puede contener varios subapartados y varias modalidades del programa.
- **39 modalidades generadas por TECHCALC**: ejercicios propios con variantes deterministas. No se atribuyen al libro.
- **1 ficha piloto independiente**: `TC-08-014`, con siete pasos didácticos y comprobación específica.

**Límite de alcance:** la migración reusa el contenido realmente accesible del código de TECHCALC (`js/repository-exercises*.js` y `js/exercises.js`). El ZIP fuente de 492 archivos `++EJERCICIOS-20261201T214819Z-1-001.zip` consta en la Biblioteca personal, pero el intento de materializar sus bytes en el entorno de trabajo fue rechazado por falta de una ruta de acceso autorizada. Por tanto **no se han extraído todos los problemas nuevos de los 492 archivos, ni revisado todas las 216 hojas escaneadas**. Los pasos se conservan según estén documentados; el banco no inventa fórmulas ni afirma certificaciones integrales pendientes. No se publican escaneos ni contenidos íntegros de terceros.

Pruebas: `tests/bank-corpus-192.test.mjs`, `tests/bank-library.test.mjs`, `tests/browser_bank.py` y regresiones existentes de las 60 calculadoras, sus pruebas de UI y PWA. No se modifican las claves locales `techcalc.v101.*` ni los generadores de referencia.

## Banco de Ejercicios · piloto AW

El menú **Banco de Ejercicios** (ruta `#banco`) presenta una primera ficha didáctica original, `TC-08-014`, con enunciado, datos, incógnitas, hipótesis, metadatos, siete pasos matemáticos y comprobación de la fuerza. Se puede acceder desde el inicio, el menú lateral, Practicar y la calculadora `cilindro8`. Ofrece tres modos: Aprender (pasos progresivos), Practicar (pistas y verificación de respuesta) y Examen (sin pistas). Incluye guardar ejercicio en el navegador, impresión con o sin desarrollo y transferencia de datos a la calculadora original.

Los datos del piloto están en `js/bank-data.js` y la interfaz en `js/bank-ui.js`. Es una **demostración funcional de una ficha**, no la migración total de los 192 tipos existentes. No se han importado ni redistribuido documentos protegidos ni alterado las claves locales de datos previas. En el futuro los ejercicios se podrán trasladar a un repositorio independiente manteniendo identificadores estables.

Pruebas: `tests/bank-library.test.mjs`, `tests/browser_bank.py` y regresión de las 60 calculadoras, sus pruebas de UI y PWA.

## Resolución didáctica AU: fórmulas, despejes y sustitución

TECHCALC incorpora una presentación formativa para las 60 calculadoras multivariable. Cada magnitud calculada conserva los datos y la operación utilizados; el panel incluye: **ley general**, **despeje**, **datos con unidades** (conversión cuando proceda), **sustitución numérica**, **resultado**, y **supuestos del modelo**. La impresión y el PDF reproducen el desarrollo. Los ejercicios de práctica muestran sus pasos documentados con el mismo estilo en modo «Aprender», y la ficha imprimible respeta la regla de no mostrar soluciones antes de revelarlas.

**Límite importante:** no todas las reglas complejas de las 60 herramientas ni todas las modalidades de los ejercicios de libro disponen todavía de una fórmula simbólica contrastada. En esos casos TECHCALC indica expresamente que falta documentar el despeje, preserva el cálculo existente y no fabrica ecuaciones ni datos. El sistema pedagógico es una base para completar el contraste matemático individual de cada fórmula.

# TECHCALC — aplicación web de Tecnología de Bachillerato

**Aplicación pública:** https://jmrb92.github.io/TECHCALC/ (una vez fusionado el despliegue aprobado en `main`).

Aplicación gratuita y local de Tecnología de Bachillerato: **13 bloques, 60 calculadoras, 192 tipos de ejercicios**. No requiere cuenta y el historial de usuario permanece en su navegador mediante las claves `techcalc.v101.*`.

## Biblioteca documental de los 492 archivos aportados

La sección **Biblioteca** (ruta `#biblioteca`) permite seleccionar el ZIP original del usuario, consultar los **492 archivos** en local, buscar por nombres, carpetas, formatos o bloques sugeridos, abrir PDF e imágenes y descargar otros formatos. Al pulsar «Consultar documentos relacionados» en cualquiera de los 13 bloques se aplica un filtro orientativo. Abre `http://localhost:8080/#biblioteca` y selecciona tu ZIP original `++EJERCICIOS-20261201T214819Z-1-001.zip`. El ZIP de 328 MiB se almacena en IndexedDB si el navegador dispone de cuota; en otro caso permanece durante esa sesión. **No se publica el archivo en GitHub**, no modifica el historial de entrenamientos académicos de los alumnos y no convierte automáticamente documentos ajenos en ejercicios autocorregibles. Las 192 familias previas permanecen intactas.

[Inventario verificable del ZIP y condiciones de uso](auditorias/INVENTARIO_ARCHIVO_ENTREGADO.md).

## Cierre académico parcial de originales

Se han verificado las 53 referencias de páginas que sustentan 153 modalidades. **Nueva comprobación**: una muestra numérica o lógica independiente de cada una de las 44 agrupaciones (34 originales reformuladas y 10 adaptaciones identificadas). **Representan 44 problemas distintos**, porque ocho continúan en varias páginas; las otras 39 modalidades son de diseño propio. La batería rápida comprueba 4.896 variantes de las modalidades documentales, sin sustituir el cotejo científico de cada solución. Los datos de otros tres problemas originales contrastados figuran como ejemplos resueltos en las páginas de teoría de los bloques 5 y 11; **no cambian los ejercicios preexistentes ni sus semillas**. Se han localizado y documentado dos problemas antes no representados (Vol. II, p. 16 y p. 186) y **cinco adicionales**: tres en las páginas impresas **188–191** del volumen II y dos en las páginas **78–81** del volumen I, integrados en teoría sin modificar respuestas por semilla. Los **153 tipos documentales disponen ahora de un oráculo independiente de cálculo para su caso de referencia** (95+58 resultados), sin que ello demuestre la revisión exhaustiva de todas las páginas y variantes. En el problema de la página 189 se ha señalado expresamente que el COP del dibujo supera el límite de Carnot. Las pruebas verifican la cobertura exacta, sin repetir identificadores, de las 153 modalidades. [Informe final de esta revisión](auditorias/CIERRE_SUBAPARTADOS_153_20261202.md). Véanse [cotejo de 44 unidades y cobertura de hojas](auditorias/CIERRE44_COTEJOS_Y_HOJAS_20261202.md) y [evidencias previas](auditorias/CIERRE_ACADEMICO_REFERENCIAS_20261202.md).

## Inventario reproducible de los dos escaneos

El comando `node tools/inventario_216.mjs > inventario.csv` genera las **216 hojas** de los libros (92 del volumen I y 124 del II), con bloque aproximado, referencias y estado de revisión. **37 hojas** contienen al menos una modalidad ya referenciada y **179 no tienen esa vinculación**, lo que NO significa que contengan 179 ejercicios pendientes. En este incremento se han cotejado a resolución legible tres hojas previamente sin referencia: volumen I hoja 75 (eutéctico), volumen II hoja 104 (RLC serie) y hoja 108 (mallas R/RL con condensador); sus ejemplos están incorporados a teoría y tienen oráculos independientes. [Evidencia científica y límites](auditorias/CIERRE_SUBAPARTADOS_153_20261202.md).

## Resolver problemas por datos conocidos (60 calculadoras)

Las **60 calculadoras** incorporan, además de su funcionamiento original, un botón **«Resolver problema por datos conocidos»**. El nuevo formulario comienza vacío: selecciona la modalidad (cuando proceda), introduce las magnitudes proporcionadas por el enunciado, escoge sus unidades y marca una o varias **incógnitas del ejercicio**. TECHCALC calcula las variables que quedan matemáticamente determinadas y muestra los datos, los resultados y el procedimiento, avisando si detecta contradicciones, falta información o una restricción del modelo físico.

**Una incógnita no siempre tiene solución única**. En lógica y electrónica digital se deduce una entrada únicamente si los datos la determinan; las redes nodales, cronogramas, tablas de equilibrio/TTT, curvas y guías de tratamiento conservan sus modelos propios y no extrapolan datos ausentes. No debe interpretarse la existencia de un nuevo formulario como prueba de que cualquier variable puede despejarse de cualquier conjunto de datos, ni como validación científica exhaustiva. La calculadora original continúa disponible en cada herramienta.

El historial de cálculos multivariable utiliza el esquema y las claves locales históricas `techcalc.v101.*`, sin reemplazar los registros existentes. Se han añadido pruebas automáticas por cada una de las 60 herramientas y una prueba de integración Chromium en móvil/escritorio; véanse `tests/problem-solver-60.test.mjs`, `tests/browser_problem_solver.py` y `.github/workflows/calculadoras-multivariable.yml`.

## Ejecutar y probar

- `npm test`: batería completa Node para modelos, ejercicios, integridad científica y seguridad de copias locales. Última regresión integral validada: 2.602/2.602 (GitHub Actions [46855301722](https://github.com/JMRB92/TECHCALC/actions/runs/46855301722)).
- `node --test tests/oraculos-13-bloques-independientes.test.mjs tests/matriz-etapa6-contrastes.test.mjs`: 20 grupos de contraste independientes, incluye casos de la matriz documental de etapa 6.
- `python3 -m http.server 8080`: acceso local `http://localhost:8080`, para pruebas HTTP/PWA con navegador.
- El flujo `.github/workflows/techcalc-consolidar.yml` ejecuta Node, Chromium móvil/escritorio, examen, historial, importación/exportación, calculadoras y PWA offline local. Incluye una comprobación adicional de accesibilidad automatizada, que no sustituye pruebas humanas.

## Documentación y auditoría

- [Uso y documentación consolidada](DOCUMENTACION_CONSOLIDADA.md).
- [Auditorías y trazabilidad](AUDITORIAS_CONSOLIDADAS.md).
- [Estado científico, licencias y verificaciones externas](auditorias/ESTADO_CIENTIFICO_Y_LIMITES.md).
- [Control maestro](CONTROL_TAREAS_v1.15.md).
- `auditorias/AUDITORIAS_HISTORICAS.pdf`: 31 informes PDF fusionados con índice.
- `auditorias/REGISTROS_HISTORICOS.zip`: 58 registros originales, hashes SHA-256 en `auditorias/MANIFIESTO_CONSOLIDACION.json`.
- `auditorias/datos/`: evidencias únicas de 15 antiguas carpetas, conservadas byte a byte; los archivos históricos también se recuperan mediante Git.

## Publicación y actualización segura

GitHub Pages sirve la aplicación desde `main`. No se redistribuye el ZIP de 492 archivos: la biblioteca lo abre únicamente desde el dispositivo del usuario. La versión de caché del service worker avanza de `techcalc-v115am-20261203` a `techcalc-v115an-20261203`; no cambian claves ni estructuras del historial local. Si una versión instalada sigue mostrando la interfaz antigua, recarga la página con conexión para activar el service worker actualizado, sin borrar datos del navegador.

## Límites importantes

**No está certificado el 100 %.** Quedan abiertos el cotejo íntegro de las 216 páginas escaneadas originales y la correspondencia de los 192 tipos de ejercicio, los derechos de uso del corpus histórico, pruebas públicas HTTPS de *esta rama* y auditoría humana con lectores de pantalla/dispositivos. No confundir la prueba satisfactoria de PWA con HTTP local con instalación de un despliegue nuevo. Ninguna evidencia de terceras partes se considera licenciada automáticamente.

**No desplegar ni fusionar esta rama hasta resolver los bloqueos obligatorios.** La rama `main` conserva la última versión pública anterior, sin sobrescribir historial local.
