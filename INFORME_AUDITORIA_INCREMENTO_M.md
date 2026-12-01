# TECHCALC v1.15 — Incremento M
## Informe crítico de auditoría científica, documental y funcional

**Fecha:** 29 de noviembre de 2026  
**Estado:** incremento acumulativo de desarrollo, comprobado localmente; **NO es una auditoría científica integral ni una publicación definitiva**.

### 1. Dictamen ejecutivo
Se recuperó el ZIP acumulativo del incremento L y se ejecutó sin cambios la regresión inicial: **1.172/1.172 pruebas**. Se conservaron los **13 bloques**, las **60 calculadoras**, los **192 tipos de ejercicios** y los sistemas anteriores de datos. El incremento M amplía el registro documental por familia y añade observaciones verificables dentro de las 153 fichas de ejercicios referenciados. No se incluyen los dos libros escaneados ni el archivo histórico de terceros.

**Resultado:** las **42 familias** que en L constaban solo como localizadas han tenido en M una **inspección visual de sus hojas originales**. Corresponden a **29 hojas PDF distintas**, algunas con dos páginas impresas y con soluciones extendidas a hojas contiguas. La inspección **no acredita** equivalencia literal de cada enunciado, diagrama, fórmula y solución. Dieciocho familias cuentan ahora con al menos un **oráculo concreto de contraste científico**, con **29 relaciones/resultados específicos** comprobados para la variante de semilla 0. No se confunde esto con certificar integralmente esas familias.

### 2. Cotejo frente a los libros originales
Originales usados: Rubén G. Castaño y José Ramón F. Morán, *Problemas de tecnología industrial*, CIM Ediciones, volúmenes I y II; la edición, fecha e ISBN siguen sin prueba bibliográfica. Los PDF tienen **92 y 124 hojas** respectivamente, **216 hojas en total**, sin texto seleccionable; se inspeccionaron visualmente las 29 hojas utilizadas por las familias antes pendientes. Las **216 hojas** siguen solamente inventariadas a nivel técnico y **no** leídas científicamente una por una.

Algunos casos con datos específicos cotejados:

- **Vol. I, PDF 8, pp. impresas 14–15:** NOT, NOR, NAND, XOR y XNOR; tablas de verdad `10`, `1000`, `1110`, `0110` y `1001`, respectivamente. Las variables de la app pueden estar renombradas.
- **Vol. I, PDF 37–38, pp. 73–75:** tres resistencias en serie de 4, 5 y 1 Ω con fuente de 12 V; resistencia total 10 Ω, corriente 1,2 A, carga de una hora 4.320 C y potencia total 14,4 W. En paralelo, 5, 10 y 5 Ω a 24 V: equivalente 2 Ω e intensidad total 12 A.
- **Vol. I, PDF 43–44, pp. 85–87:** motor CC con f.c.e.m. de 105 V y balance de potencias 3.450 W absorbida, 3.300 W electromagnética, 3.050 W útil, 150 W en Joule. Las condiciones de escobillas en el siguiente problema se presentan como hipótesis distintas.
- **Vol. I, PDF 87, pp. 172–173:** a 600 °C en la curva TTT, inicio en 1,58 s y fin en 8,91 s. No puede inferirse porcentaje transformado solo con los tiempos límite.
- **Vol. II, PDF 9–10, pp. 17–19:** poleas de diámetros 10 y 30 cm, relación 3:1, velocidad conducida 1.000 rpm y par 1.350 N·m en el caso dado; los reajustes de diámetro son ejercicios derivados.
- **Vol. II, PDF 31–32, pp. 61–63:** cilindros de 30 mm con presión de 8 bar manométricos; en doble efecto hay que descontar el área del vástago para retroceso y convertir a presión absoluta en consumo normal.
- **Vol. II, PDF 91, p. 181:** freno de Prony con masa 0,87 kg, brazo 0,955 m y giro de 4.000 rpm; se contrasta F=m·g y el modelo M=F·brazo.
- **Vol. II, PDF 101, p. 201:** circuito resistivo de CA, 220 V eficaces, resistencia 10 Ω, intensidad 22 A, potencia activa 4.840 W, potencia reactiva nula.

**Discrepancias y precauciones:** `libro-suma` usa valores binarios didácticos diferentes de los del problema impreso y no se marca como transcripción; el libro de biestables RS mezcla una descripción de activación que requiere fijar convención; el tren planetario 42/21/12 no satisface la geometría coaxial estándar, aunque la relación cinemática formal pueda calcularse; los bloques de realimentación y la bomba de calor incluyen **valores numéricos añadidos** que no proceden del documento simbólico. El registro M advierte del alcance sin cambiar los datos históricos o motores anteriores.

### 3. Los 26 tipos prioritarios
En L existían **26 tipos** cuyo estado decía «cotejo literal y diagramas pendiente». En M se ha abierto su página original y registrado una observación documental; **7 de esos 26** cuentan además con una comprobación numérica independiente específica M. Para el resto sigue disponible la verificación matemática base de K, que no debe confundirse con cotejo literal. Ninguno se considera automáticamente certificado por pertenecer a una familia inspeccionada. El manifiesto `auditoria_M/TIPOS_192_M.csv` conserva el estado exacto de cada identificador.

### 4. Bibliografía y 68 ejemplos de teoría
Se han actualizado las **68 entradas** con localizaciones de **apoyo temático** en los volúmenes y con autoría/editorial constatadas. Todos los ejemplos de TECHCALC permanecen identificados como **elaboración didáctica**: **0/68 citas literales acreditadas**, no se atribuyen los números de estos ejemplos al libro. Se han verificado las secciones de apoyo de OpenStax §9.4 (ley de Ohm), §12.3 (elasticidad), §4.2 (máquinas térmicas) y §15.4 (potencia en CA) como referencias conceptuales, no como fuentes textuales de un ejemplo de TECHCALC.

### 5. Archivo histórico de 492 entradas
El ZIP aportado contiene **492 entradas**. Se ha repetido `testzip()` y el contraste de **tamaños y CRC de las 492** frente al manifiesto I, con **0 discrepancias y 0 fallos de lectura**. El historial de 166 duplicados exactos en 105 grupos se mantiene sin borrados. Adicionalmente se extrajeron muestras de texto de **12 PDF** distintos no incluidos en las selecciones de J/K/L: **10 muestras con texto extraíble y 2 escaneadas**, que todavía requieren revisión visual. **No se ha realizado** una auditoría científica ni de licencias individual para estas 492 entradas; la integridad no avala la solución.

### 6. Cambios del programa
- Se añadió `js/trazabilidad-m.js` y la integración en `js/trazabilidad-l.js`: todas las **153 fichas referenciadas** muestran observación adicional y advertencia de ausencia de certificación literal; las 39 propias mantienen identidad propia.
- Se reforzaron estilos de legibilidad, foco y reducción de movimiento de las fichas; no se modificaron los motores de cálculo ni el almacenamiento.
- La caché se actualizó de `techcalc-v115l-20261129` a `techcalc-v115m-20261129`, precargando el módulo adicional; el prefijo `techcalc.v101.` permanece. Las pruebas de migración, offline y eliminación de caché son **simuladas** salvo navegación visual en Chromium: **no se certifica una instalación real**.
- Los manifiestos de familia, tipo, hoja, bibliografía y archivo se incluyen con evidencia y límites. No se distribuye material escaneado de terceros.

### 7. Pruebas ejecutadas
- Regresión base L sin cambios: **1.172/1.172** aprobadas.
- Regresión M sobre la carpeta de desarrollo: **1.461/1.461** tests aprobados, sin fallos; incluyen 29 aserciones matemáticas del cotejo M, conservación de 192 tipos y fichas, 52 familias, 68 referencias, 492 entradas, PWA simulada y pruebas anteriores.
- Chromium real de presentación en memoria: **13 tipos representativos** a 390 y 1440 px, 26 recorridos; fichas y apertura por teclado, sin errores JavaScript ni desbordamiento horizontal. Esto no es una prueba con lector de pantalla.
- Recorrido funcional heredado repetido en Chromium a ambos tamaños: cálculo, historial, copia de seguridad e **impresión A4 de una página** en un caso de calculadora. No se ha certificado imprimir todos los tipos de ejercicio.
- El paquete final se extrae de nuevo y se repite regresión en una carpeta limpia. Los 301 archivos del ZIP L permanecen; 293 conservan hash exacto, **8 están modificados con justificación** y ninguno se elimina.

### 8. Pendientes que NO se tachan
1. Auditoría exhaustiva y correspondencia literal integral de **52 familias** y **153 tipos**: los 42 nuevos están localizados e inspeccionados visualmente, no revisados íntegramente solución por solución.
2. Revisión científica **página a página de las 216 hojas** originales, incluidos problemas sin representación en TECHCALC.
3. Bibliografía **exacta individual** de los 68 ejemplos y resolución de derechos de autor (todavía 0/68 correspondencias literales acreditadas).
4. Análisis por enunciado y solución de las **492 entradas históricas** y comprobación de licencias; inspección parcial de documentos sin certificar fórmulas.
5. Publicación/instalación real de PWA en GitHub Pages HTTPS, migraciones offline entre dispositivos y pruebas de almacenamiento en navegadores distintos.
6. Accesibilidad con NVDA/VoiceOver y personas usuarias, auditoría WCAG integral e impresión de todos los bloques y tipos.

### 9. Veredicto
**M es un avance reproducible de documentación, calidad de interfaz, regresión y oráculos numéricos**, pero no una versión definitiva. El incremento **N** debe continuar con cotejo literal problema por problema, corregir discrepancias demostradas y validar las fuentes citadas antes de certificar cada ejercicio. Las casillas se tachan exclusivamente para pruebas realizadas.
