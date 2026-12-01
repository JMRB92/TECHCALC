# Informe crítico de auditoría — TECHCALC v1.15, Incremento H

**Fecha:** 29 de noviembre de 2026. **Base:** `TECHCALC_v1.15_INCREMENTO_G_GitHub_Pages.zip`. **Resultado:** incremento H técnicamente integrable y verificable; **NO** se declara cerrada la auditoría científica integral ni validada la publicación real.

## 1. Dictamen ejecutivo

La versión G recuperada supera inicialmente **536/536 pruebas**. Se mantiene una estructura única de **13 bloques**, **60 herramientas de cálculo** y **192 tipos de ejercicios**. La capa de teoría amplía **68 apartados**; H revisa todos sus ejemplos mediante pruebas individualizadas, corrige imprecisiones técnicas y añade trazabilidad más precisa a las fuentes.

Después de las correcciones, la suite Node.js acumulativa obtiene **653/653 pruebas aprobadas (0 fallos)**, es decir, **117 casos adicionales respecto a G**: 68 comprobaciones de ejemplos, 20 pruebas cruzadas de propiedades/despejes, 26 de trazabilidad y alternativas textuales (dos por bloque) y 3 de integración/accesibilidad. Esta es verificación técnica reproducible de respuestas bajo hipótesis explícitas, no una revisión por pares ni ensayos de laboratorio. Un ejemplo cualitativo no puede certificarse científicamente solo por pasar una expresión booleana.

Chromium, bajo pruebas locales en un documento HTML en memoria, recorre los 13 bloques en dos tamaños (390 y 1440 px). Verifica los 68 apartados y sus formularios, descripciones de SVG, trazabilidad, navegación, ausencia de errores JS y anchura de página. Se corrige un fallo visual de contraste oscuro detectado gracias a esta revisión. La publicación HTTPS/PWA real sigue sin probarse.

## 2. Hallazgos críticos y correcciones

| Ref. | Severidad | Hallazgo en G | Corrección H | Verificación |
|---|---|---|---|---|
| H-01 | Alta | Un ejemplo TTT a 600 °C contenía tiempos hipotéticos (8 y 800 s) que podían confundirse con los del libro. | Se sustituyen por **1,58 s y 8,91 s**, fuente impresa Vol. I, pp. 172–173, y se comprueba la permanencia a 4 s. | Página 87 del PDF escaneado, test individual 6.2 y 6.4. |
| H-02 | Media | Ejemplo de poleas de origen didáctico sin vinculación al problema histórico. | Se usa el problema original de Vol. II, p. 17: diámetros **10 y 30 cm**, velocidad **3000 a 1000 rpm**, sin aplicar el 90 % de rendimiento a las velocidades. | Página 9 del PDF, test individual 7.1. |
| H-03 | Alta conceptual | La fórmula del error estacionario podía confundir error de comparación R−HY con error de seguimiento R−Y. | Se declara que ambos coinciden en lazo unitario H=1 y se contrasta el caso H≠1. | Sustituciones algebraicas cruzadas y test de control. |
| H-04 | Media | Se decía «par de polos» junto a una fórmula donde p representa el total de polos. | Se especifican p polos totales y la alternativa q pares: n_s=120 f/p=60 f/q. | Test de motores a 50 Hz. |
| H-05 | Media | La energía elástica de la curva de tracción podía asociarse a una tensión de fluencia fuera del régimen lineal. | Se utiliza σ_el limitado al tramo proporcional. | Cálculo energético testigo. |
| H-06 | Media | El modelo de par de motor M(ω)=20−0,1ω no mostraba unidad del coeficiente. | Se añade N·m·s/rad y se mantiene el equilibrio 150 rad/s. | Test 4.5. |
| H-07 | Media | La fuerza de cilindro en avance no distinguía las presiones de ambas cámaras. | Se fijan p_A=5 bar manométricos, p_B=0 y rozamientos excluidos. | Test 8.3, ≈982 N. |
| H-08 | Media | Nomenclatura de tiempos TTT poco legible y posible interpretación como CCT. | t_inicio/t_fin y advertencia de transformación isotérmica. | Revisión B6 y tests. |
| H-09 | Alta accesibilidad | Tarjetas principales conservaban texto oscuro en modo oscuro, con contraste insuficiente. | Color explícito, contraste medido **≥15:1** en las tarjetas muestreadas. | Chromium 390/1440 px. |
| H-10 | Media accesibilidad | Diagramas móviles tenían lectura recortada sin indicación clara del desplazamiento. | Región de scroll horizontal accesible con teclado, instrucción visible y 13 descripciones textuales en SVG y figcaption. | Chromium y tests de estructura. |
| H-11 | Media accesibilidad | Enlaces de sección usaban `role=tab` sin implementar interacción de pestañas. | Se cambian por enlaces de navegación con `aria-current=page`, foco visible y salto al contenido. | DOM y navegación Chromium. |
| H-12 | Media documental | Fuente bibliográfica por bloque sin página de muestra precisa. | Se incorpora una nota de contraste parcial y manifiesto de procedencia por capítulo. | Dos índices escaneados, 13 dobles páginas y 11 documentos complementarios. |

## 3. Auditoría de los 68 ejemplos y sus relaciones

**Método empleado.** Cada ejemplo de `PROFUNDIZACION_G` tiene un test H propio que busca la conclusión publicada y la compara con una expresión o condición independiente del motor de TECHCALC: conversiones de bases, tablas lógicas exhaustivas de pocos bits, circuitos ideales, relaciones mecánicas, balances termodinámicos, valores eficaces, impedancias y unidades. Se añaden 20 verificaciones cruzadas por sustitución de leyes o despejes. Los resultados están en `tests/theory-H-independent.test.mjs` y `tests/theory-H-algebra.test.mjs`.

**Limitación necesaria.** Algunos ejemplos, como displays de siete segmentos, válvulas de distribución, secuencias de actuadores o esquemas de mando, son **cualitativos**. Sus tests comprueban coherencia y texto, pero no sustituyen un montaje, tabla de funcionamiento original ni validación de ingeniería. Los 68/68 tests no acreditan por sí solos todos los valores de 192 generadores de ejercicios, ni equivalencia completa con los enunciados históricos.

| Bloque | Ejemplos H | Aspecto auditado | Limitación relevante |
|---|---:|---|---|
| B1. Digital básica | 7 | Bases, Boole, minterminos, Karnaugh, NAND y tablas. | No analiza retardos físicos y glitches. |
| B2. Combinacional/secuencial | 9 | BCD, decodificación, MUX, sumadores y biestables. | Polaridades y tablas completas de chips concretos pendientes. |
| B3. Circuitos CC | 5 | Ohm, Kirchhoff, Joule, equivalentes, nudos. | Dispositivos no lineales fuera del alcance. |
| B4. Motores CC | 5 | FEM, excitación, arranque, par/velocidad. | La estabilidad real requiere parámetros del motor/carga. |
| B5. Fases | 5 | Balance de masa, palanca, interpolación y calor. | Los puntos del diagrama Fe-C requieren referencia precisa de aleación. |
| B6. TTT | 5 | Inicio/fin del libro, logaritmos y enfriamiento. | No derivar fracciones de transformación sin cinética. |
| B7. Transmisión | 5 | Poleas originales, engranajes, trenes, potencia. | Geometrías planetarias del banco conservan advertencias previas. |
| B8. Fluidos | 5 | Presión absoluta/manométrica, áreas, caudal. | No equivale al funcionamiento real de válvulas o a una instalación segura. |
| B9. Ensayos | 5 | Tensión, Hooke, sección, Charpy y energía. | Elasticidad solo en tramo proporcional; dureza depende del método. |
| B10. Instalaciones | 4 | Potencia, caída de tensión y secciones ideales. | **No acredita cumplimiento de REBT** ni dimensionado profesional. |
| B11. Control | 4 | Serie/paralelo, lazo cerrado, Routh y error. | Ganancia estática no garantiza estabilidad dinámica. |
| B12. Térmicas | 4 | Primer principio, Carnot, COP y cilindrada. | Límites reversibles y máquinas reales no son equivalentes. |
| B13. CA | 5 | Senoides, RLC, P/Q/S, trifásica y motor. | Sinusoidal/triásica equilibrada requieren hipótesis explícitas. |
| **Total** | **68** | **68 casos propios + 20 propiedades/despejes** | **No certificación experimental ni documental exhaustiva.** |

## 4. Contraste de fuentes originales

Se recuperó el archivo histórico `++EJERCICIOS-20261120T111010Z-1-001.zip`. Sus **492 entradas (226 PDF)** pasan el control de integridad ZIP. Los dos libros principales son escaneos: volumen I **92 páginas PDF**, volumen II **124 páginas PDF**; cada página digitalizada suele reunir dos páginas impresas. No se realizó OCR masivo ni se incorporaron estos originales al ZIP de la aplicación.

Se **inspeccionaron visualmente los índices de los dos libros** y, **por bloque**, una doble página elegida para confirmar el área temática y alguna operación o esquema. Eso supone **13 dobles páginas de muestra (26 páginas impresas)**, NO 216 páginas PDF verificadas una a una. Se localizaron además anclas textuales relacionadas en **11 documentos PDF complementarios**; se comprobó su hash SHA-256 y una página representativa. El manifiesto `MANIFIESTO_FUENTES_H.csv` contiene rutas, archivos, páginas y hashes para reproducir este contraste.

| B | Fuente original | Primera página impresa según índice | Doble página inspeccionada | Página real del PDF |
|---:|---|---:|---|---:|
| 1 | Volumen I | 9 | 10–11 | 7 |
| 2 | Volumen I | 47 | 48–49 | 26 |
| 3 | Volumen I | 67 | 69–70 | 36 |
| 4 | Volumen I | 83 | 86–87 | 45 |
| 5 | Volumen I | 119 | 120–121 | 62 |
| 6 | Volumen I | 169 | 172–173 | 87 |
| 7 | Volumen II | 11 | 16–17 | 9 |
| 8 | Volumen II | 51 | 60–61 | 31 |
| 9 | Volumen II | 91 | 94–95 | 48 |
| 10 | Volumen II | 113 | 116–117 | 59 |
| 11 | Volumen II | 125 | 136–137 | 69 |
| 12 | Volumen II | 156 | 180–181 | 91 |
| 13 | Volumen II | 195 | 200–201 | 101 |

**Riesgo documental:** el índice y una página de muestra por capítulo no bastan para afirmar que todas las fórmulas nuevas derivan de ese libro ni que 492 documentos están clasificados. La aplicación muestra expresamente que la procedencia es parcial y que el desarrollo didáctico es original. Los archivos históricos externos no se redistribuyen, respetando posibles derechos de autor.

## 5. Pruebas y preservación del producto

| Comprobación | Resultado | Alcance |
|---|---|---|
| ZIP G recuperado sin alteraciones | 536/536 | Prueba de entrada. |
| Suite completa H de Node.js | **653/653** | 0 fallos; carpeta de trabajo, después repetida desde ZIP extraído. |
| Inventario técnico | **13 / 60 / 192** | Conteos de bloques, motores de cálculo y tipos, incluidas pruebas heredadas. |
| Navegación Chromium | **2 anchos × 13 bloques × 2 rutas = 52 recorridos** | 68 unidades, formularios, SVG, fuente y estado de navegación. |
| SVG | **13/13 con descripciones** | `role=img`, `<desc>`, texto alternativo visible y scroll de teclado. |
| Contraste oscuro | **Muestras > 4,5:1** | Tarjetas principales y botón principal; no auditoría de todos los pares color/fondo. |
| Precarga PWA H | Correcta por test local | Recursos presentes y sin duplicados; no valida instalación/actualización en HTTPS. |
| Integridad del ZIP de entrega | Correcta | Descompresión, listado de archivos y ejecutabilidad de pruebas. |

**Limitación de navegador:** se construyó un documento en memoria con importaciones locales. No está certificado el comportamiento de service worker o almacenamiento persistente en el dominio real. Los tests tampoco sustituyen pruebas manuales en NVDA, VoiceOver, Android ni Firefox.

## 6. Riesgos pendientes y prioridad

**Críticos para publicación final:** verificación en GitHub Pages real de instalación y actualización PWA (versión G→H), exportación/impresión PDF y persistencia de ajustes/cálculos; auditoría de accesibilidad con herramientas asistivas y teclado en todos los flujos; revisión científica y de seguridad editorial final por bloques, especialmente B10 instalaciones y datos materiales.

**Altos:** revisión completa de los dos libros escaneados y comparación página/problema, inventario y desduplicación del corpus 492 entradas, auditoría de variantes y autocorrección de los 192 tipos. Los controles previos están conservados, pero no justifican calificar como «completado» el plan maestro 01–09.

**Medios:** mejorar trazabilidad en cada uno de los 68 subapartados con página concreta y ejemplo asociado, extender pruebas de contraste a todos los componentes, validar el diseño de SVG también con lector de pantalla y dejar evidencia de pruebas de usuario.

## 7. Recomendación y siguiente incremento

**Decisión:** entregar H como **incremento acumulativo comprobado en desarrollo**, sin declarar TECHCALC v1.15 definitiva. Mantener sin tachar los objetivos maestros pendientes y la validación real de publicación. Para el **incremento I** priorizar lectura página a página de los volúmenes I/II y trazabilidad exacta por problema; a continuación auditar los flujos PWA, PDF y accesibilidad sobre el dominio desplegado y dispositivos reales.

**Evidencias incluidas:** control de tareas, manifiesto de fuentes, manifiesto de correcciones, tests nuevos, log de 653 pruebas, registros de Chromium, capturas de la aplicación y recursos del incremento G. **No se adjuntan los documentos originales escaneados de terceros.**
