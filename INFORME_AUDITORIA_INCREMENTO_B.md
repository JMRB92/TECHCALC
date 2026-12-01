# TECHCALC v1.15 — Auditoría incremental B

## Alcance
Revisión directa del código de la primera entrega v1.15 y de su generador de ejercicios, simbología y exportación. No equivale a una auditoría exhaustiva de los 13 bloques ni del corpus escaneado.

## Hallazgo reproducido y corregido

**Error de diversidad en «Otro ejercicio».** El generador lineal congruente inicializaba su estado directamente con el número de semilla. Semillas consecutivas generaban primeros valores muy próximos; una prueba de 499 semillas consecutivas solo encontraba dos de los cinco tipos de puertas. El alumno podía recibir ejercicios casi iguales durante numerosos clics. Se ha añadido una función de mezcla de la semilla. La nueva batería exige las cinco puertas en las semillas de prueba y variación de circuitos.

## Errores de representación corregidos

- Puertas: se han separado los símbolos funcionales rectangulares `&`, `≥1` y `=1`; NAND/NOR incorporan burbuja de negación visible y las cinco opciones se prueban.
- Resistencias: esquemas en serie y paralelo con rotulación de los elementos, sin revelar el resultado al estudiante.
- Poleas: dibujo de transmisión por correa con magnitudes conocidas y `n₂=?`; escala física expresamente no representativa.
- TTT: eje de tiempo logarítmico real entre 1 y 10.000 segundos; evita presentar curvas cinéticas inventadas.
- Impresión: corregida etiqueta de versión antigua en el documento impreso.

## Resultados de pruebas

- **267/267 pruebas automáticas, 0 fallos.** Las 261 anteriores y 6 de regresión nuevas.
- Se han inspeccionado nueve ejemplos SVG en Chromium con ancho de 390 y 1440 px, usando `set_content` por la restricción de abrir URLs; no se detectó desbordamiento horizontal en la galería.
- La prueba de navegador fue una **galería de diagramas**, no una comprobación completa de navegación ni un despliegue en GitHub Pages.

## Riesgos y deudas comprobadas

1. Las **39 familias** de ejercicios variables no equivalen a los cientos de ejercicios originales del repositorio. Estos siguen pendientes de integración y revisión por enunciado.
2. En un muestreo de 30 semillas consecutivas, varios ejercicios ofrecen pocas variantes distintas: `karnaugh` (3), `hierro5` (3), `tiempo6` (4) y `estancia6` (3). Se necesita mejorar su diversidad real, no solo las semillas.
3. El gráfico de hierro-carbono existente es un **corte esquemático**, no el diagrama de equilibrio Fe–Fe₃C completo solicitado. Pendiente de ilustración a escala y validación por fuentes.
4. Persisten pruebas pendientes en la instalación PWA real, exportación PDF del sistema, accesibilidad avanzada y validación del corpus.

## Próximo incremento recomendado

**Incremento C: banco documentado de ejercicios.** Empezar por Bloques 1–3 y registrar, para cada enunciado original elegible: obra/página, datos, esquema, solución recalculada independientemente, tolerancia, hipótesis y estado de publicación. Añadir a la app únicamente los casos verificados.
