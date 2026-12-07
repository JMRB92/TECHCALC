# TECHCALC — revisión documental y ampliación del banco (8/12/2026)

## Fuentes recibidas
ZIP `++EJERCICIOS-20261201T214819Z-1-001(1).zip`: 492 miembros, 226 PDF y 111 DOC entre otros formatos. Los volúmenes fundamentales son `Libro Ejercicios repaso volumen1.pdf` (92 hojas PDF) y `Libro Ejercicios repaso volumen2.pdf` (124 hojas PDF); ambos son imágenes escaneadas sin capa de texto utilizable.

Distribución de archivos en carpetas principales:
- `0 Examenes de oposición`: 131 archivos (78 PDF).
- `Selectividad _ EBAU`: 77 archivos (52 PDF).
- `Teoría problemas temario.com`: 35 archivos (32 PDF).
- `Problemas Andalucía`: 23 archivos (22 PDF).
- `Ejercicios selectividad Victor`: 15 archivos (7 PDF).
- `+Exámenes pruebas de acceso a grado superior tecnológia industrial`: 14 archivos (13 PDF).
- `16 Esfuerzos en vigas y dimensionado. Isostática`: 30 archivos (6 PDF).

## Estado contrastado con el repositorio
La versión BA anterior mantiene 192 modalidades registradas (153 con referencia documental y 39 generadas), dos casos documentales adicionales y una ficha piloto: 195 entradas. Las 153 modalidades documentales se agrupan en 44 problemas, y no deben confundirse con 153 problemas independientes.

## Incremento introducido en esta rama
- `js/bank-expanded.js`: 34 modelos físicos/matemáticos, 7 situaciones diferentes por modelo y 238 ejercicios parametrizados con respuestas numéricas contrastadas por relación inversa/identidad.
- Reutilización de las fichas y modos de aprendizaje existentes, con fórmulas, sustitución, desarrollo, soluciones y comprobación; favoritos y búsqueda conservados.
- 195 entradas existentes + 238 casos propios + 14 apartados documentales cotejados directamente = **447 entradas**. De las 433, 238 son **creaciones propias de TECHCALC**: NO son ejercicios atribuidos a los libros originales.
- Cobertura por bloque de los casos nuevos: 1=7, 2=7, 3=28, 4=21, 5=14, 6=7, 7=28, 8=21, 9=21, 10=21, 11=14, 12=21, 13=28.
- `js/bank-book-verified.js`: 14 apartados contrastados directamente con seis problemas de los volúmenes I y II (motor en derivación, fases, epicicloidal, Charpy, RC y Stirling). Referencias exactas de página y número de problema.
- Filtro «Cotejados directamente con libros»: 16 casos (14 nuevos y 2 previos) diferenciados de las 153 modalidades solo referenciadas.
- Pruebas automáticas y nueva verificación Chromium desktop/móvil en GitHub Actions; caché PWA actualizada en rama separada.

## Límites aún abiertos — no declarar cierre integral
1. Se han renderizado las 216 hojas como miniaturas y se han examinado a tamaño legible muestras de ambos volúmenes; **no** se han leído ni cotejado individualmente todos los enunciados, subapartados y diagramas. No se declara cerrado el corpus documental integral.
2. Los 238 casos nuevos cubren **34 familias**, no 238 tipos conceptuales diferentes ni 238 problemas originales adicionales.
3. Falta cotejar exhaustivamente las fuentes auxiliares (oposición, EBAU, Andalucía, grados superiores, mecánica de vigas), detectar otros procedimientos y problemas no representados y añadirlos con su localización exacta.
4. La regresión automatizada comprueba cálculos, campos, procedencia y unicidad. Se ha incorporado una prueba real de navegador Chromium para las vistas desktop y móvil; se requiere evidencia verde antes del merge.

## Regla de trazabilidad
Una ficha propia debe indicar `CREACION_PROPIA`. Una ficha `REFERENCIA_DOCUMENTAL` precisa una página o problema real previamente cotejado. No asignar referencias inventadas a contenido generado; no inflar el contador de tipos confundiendo variantes numéricas con problemas distintos.


## Muestras visualizadas y casos nuevos cotejados
| Fuente | Hoja PDF | Página impresa | Problema | Apartados añadidos |
|---|---:|---:|---|---:|
| Volumen I | 47 | 92–93 | 5 | 2: motor CC, velocidad en vacío y regulación |
| Volumen I | 63 | 124–125 | 2 | 2: regla de la palanca, fracciones sólida y líquida |
| Volumen II | 18 | 34–35 | 17 | 2: tren epicicloidal, reducción y multiplicación |
| Volumen II | 55 | 108–109 | 12 | 1: energía de impacto/resiliencia Charpy |
| Volumen II | 103 | 204–205 | 4 | 4: reactancia, corriente, potencia activa y reactiva de RC serie |
| Volumen II | 88–89 | 175–176 | 15 | 3: rendimiento, trabajo y potencia Stirling |

Se han visualizado además páginas de capítulos de lógica, neumática, circuitos CC y transmisión. La visualización de una muestra no demuestra haber cotejado el capítulo completo.

**Importante:** 447 es el total de fichas de práctica y modalidades indexadas, no el número de problemas originales independientes. Los dos libros contienen sistemas y gráficos que requieren problemas multietapa; queda trabajo de transcripción/reformulación y control didáctico integral.
