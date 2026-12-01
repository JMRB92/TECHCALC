# Informe de auditoría — TECHCALC v1.15 · Incremento F

**Fecha:** 29 de noviembre de 2026  
**Alcance:** código acumulado desde incremento E; nuevos tipos del Bloque 10 al 13; regresión funcional, matemática, pedagógica y gráfica.  
**Naturaleza de esta auditoría:** verificación de una **selección delimitada de ejercicios originales**, no certificación del corpus completo ni de su ejecución en la URL publicada.

## 1. Resultado ejecutivo

| Indicador | Resultado |
|---|---:|
| Bloques ordenados | 13/13 |
| Herramientas conservadas | 60/60 |
| Tipos de práctica existentes antes de F | 144 |
| Tipos nuevos en F | 48 |
| Total de tipos de práctica | 192 |
| Bloque 10 — nuevos tipos | 10 |
| Bloque 11 — nuevos tipos | 11 |
| Bloque 12 — nuevos tipos | 13 |
| Bloque 13 — nuevos tipos | 14 |
| Pruebas automáticas Node.js | 481/481 correctas |
| Revisión en Chromium | 390 px y 1440 px, 48 tipos de F |

**Resultado:** la entrega es apta para una nueva **prueba educativa piloto**, dentro del dominio y las hipótesis de cada herramienta. No se puede considerar versión final auditada de todo el repositorio.

## 2. Contraste con ejercicios originales

### Bloque 10 — Instalaciones de viviendas

Se inspeccionaron directamente pp. 117–121 (problemas 1–5, volumen II): interruptor unipolar, bipolar, punto de luz y enchufe independiente, conmutada de dos puntos, conmutada de tres puntos y cruce. Las soluciones del libro son principalmente **funcionales y gráficas**, por lo que se generaron preguntas conceptuales y se reservaron las posiciones concretas de los contactos para **adaptaciones**. El libro emplea ejemplos históricos de 220 V. **No se ha realizado validación REBT vigente ni deben utilizarse los SVG como planos de instalación profesional.**

### Bloque 11 — Sistemas de control

Se contrastaron problema 10 (pp.137–138) y problema 12 (p.139). Para el primero, el polinomio cerrado es `s³ + 3s² + 13s + 5 − k`: los coeficientes del arreglo de Routh exigen **−34 < k < 5**, extremos excluidos. En el segundo, la topología original es `G₀ = G₁G₂ + G₃`, con realimentación negativa `G₀/(1+H₁G₀)`. El libro no asigna ganancias escalares a este ejemplo; todos los valores numéricos se marcan **ADAPTADO**. No representa simulación temporal ni estabilidad de cualquier planta genérica.

### Bloque 12 — Máquinas térmicas

Se contrastaron problema 19 (p.181, freno de Prony de un motor de dos tiempos) y problema 4 (p.187, balance energético de refrigerador/bomba). Con `m=0,87 kg`, `g=9,81 m/s²`, brazo `0,955 m`, `n=4000 rpm`: par **8,1506385 N·m**, potencia útil **≈3414,13 W**. El libro redondea previamente el peso y el par (p.ej. 8,53 N y 8,15 N·m), por lo que aparece una cifra próxima distinta: no se copia ese redondeo intermedio. La cilindrada se calcula bajo hipótesis estricta de **monocilíndrico 2T**, rendimiento mecánico 85 % y presión media indicada de 12 kgf/cm². El problema 4 es simbólico; los valores numéricos del balance con pérdidas se declaran adaptaciones. La secuencia de un ciclo termodinámico dibujada es conceptual y **no suministra valores p–V**.

### Bloque 13 — Corriente alterna

Se contrastaron pp.201, 203 y 205 del volumen II (problemas 2–4): circuitos R, R–L y R–C con `U=220 V`, `R=10 Ω`, `X=10 Ω` donde procede. Para R puro: `I=22 A`, `P=4840 W`, `Q=0 var`. Para R–L: `|Z|=√200 Ω`, `I=220/√200 A`, `P=2420 W`, `Q=+2420 var`, `φ=+45°`. Para R–C: mismas magnitudes de corriente y potencia activa, pero `Q=−2420 var`, `φ=−45°`. El libro obtiene diferencias pequeñas al usar `I=15,56 A` redondeados; TECHCALC calcula primero con precisión completa. Las ondas y los fasores se rotulan como esquemas cualitativos, no mediciones a escala.

## 3. Incidencias detectadas y tratadas

| Incidencia | Tratamiento | Comprobación |
|---|---|---|
| Dos tests heredados suponían exactamente 144 tipos | Actualizados para exigir 192; regresión de los 144 anteriores conservada | Toda la batería pasa |
| SVG de fuente alterna tenía una línea atravesando el símbolo de generador | El conductor ahora se interrumpe en los bornes de la fuente | Inspección Chromium 390/1440 |
| SVG de control trazaba el retorno a través de la caja H₁ | Retorno separado en las conexiones antes y después del bloque | Inspección Chromium 390/1440 |
| Datos históricos y suposiciones añadidas podían confundirse | Metadatos de procedencia por tipo y semilla; restricciones explicitadas | Tests de 48 familias con variantes |
| Redondeo prematuro en ejemplos del libro | Cálculo sin redondear resultados intermedios; explicación de la discrepancia | Pruebas originales de B12 y B13 |

## 4. Pruebas reproducibles

**Node.js:** `node --test tests/*.test.mjs` => **481/481 correctas**. Se prueban las fórmulas, el catálogo (13/60/192), selección documental, 48 variantes por tipo nuevo, autocorrección, determinismo, diagramas, fuentes, procedencia y precache. Además, un test de preservación contrasta con una instantánea independiente de la versión E los 144 tipos anteriores y sus 288 salidas generadas con dos semillas, verificando enunciado, respuesta, unidad y procedencia sin alteraciones.

**Chromium:** con módulos ES incrustados en memoria, `python tests/browser_repo_f.py` comprueba en 390 y 1440 px los 48 tipos, la navegación por cuatro bloques, filtros, pies de figura, SVG y un intento incorrecto de práctica. También se ejecutaron `browser_repo_e.py` y `browser_v114.py` para regresión de funciones antiguas. No se detectaron errores JS ni desbordamiento horizontal de página en esos recorridos. La prueba **no equivale a abrir GitHub Pages ni a instalar la PWA**.

## 5. Riesgos y límites abiertos

1. **Corpus completo sin auditar:** solo se han contrastado directamente los problemas seleccionados, no todos los escaneos y ZIP que componen la biblioteca. Los ejemplos adaptados no sustituyen esa auditoría.
2. **Normativa de instalaciones:** Bloque 10 educativo e histórico; no se ha contrastado la legislación vigente de baja tensión para uso profesional.
3. **Gráficos:** esquemas SVG propios con hipótesis declaradas; ondas de CA, lazo de control y ciclos térmicos son interpretaciones conceptuales, no simulación temporal/fasorial exacta ni diagramas p–V calibrados.
4. **PWA y publicación:** falta inspeccionar `sw.js`, historial y caché en la URL real de GitHub Pages, especialmente actualización desde E sin datos perdidos.
5. **Exportación PDF:** se conserva el sistema de impresión; no se ha inspeccionado el PDF final generado por Chrome/Firefox/Android.
6. **Accesibilidad:** `role=img` y descripciones añadidas, pero no se ha completado una auditoría con lector de pantalla.
7. **Cobertura:** 60 calculadoras y 192 tipos de práctica no equivalen a haber terminado todas las 127 operaciones candidatas ni todas las familias de problemas presentes en los documentos.

## 6. Prioridades siguientes — incremento G

- Extender la **teoría y las ilustraciones** de los 13 bloques en una estructura uniforme, con conceptos, fórmulas, unidades, ejemplos resueltos, condiciones y errores frecuentes.
- Inventariar el material documental por problema/subapartado y cerrar la **brecha de cobertura** con la matriz de 127 operaciones; corregir contradicciones demostradas antes de usar autocorrección.
- Revisar accesibilidad, pruebas de impresión y funcionamiento sin conexión; realizar pruebas finales en el dominio publicado antes de declarar una versión estable definitiva.

**Dictamen:** entrega F verificada como incremento funcional, **no cierre definitivo de TECHCALC**.
