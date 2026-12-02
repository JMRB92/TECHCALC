# Cierre científico focalizado 44 unidades — 02/12/2026

**Base:** `aadef085f37518304e57795d72d08d6e1fb9888f`. Rama de pruebas, no producción.

## Trabajo efectivo
- `tests/44-unidades-oraculos-numericos.test.mjs`: 44 grupos distintos identificados por bloque, volumen y número de problema. Un resultado por grupo se calcula mediante operación **independiente** de la respuesta generada en TECHCALC. En estos 44 testigos, **34 tienen datos originales reformulados y 10 son adaptaciones declaradas**, por lo que no se atribuyen los datos de las adaptaciones a la página del libro.
- `tests/soluciones-originales-omitidas.test.mjs`: dos problemas que no estaban representados en las 44 unidades: **volumen II p.16, problema 2**, equilibrio de dos ruedas coaxiales (40 y 60 N·m; radio grande >0,30 m para 900 N o radio pequeño <0,05 m para 1200 N) y **volumen II p.186, problema 3**, bomba de calor (8 °C y 22 °C, 6000 MJ/día; COP reversible 21,08214; COP real 5,27054; potencia de entrada ≈13,17597 kW). Se incorporaron como ejemplos derivados y atribuidos al bloque 7 y 12, respectivamente, **sin tocar las 192 modalidades previas**.
- El libro imprime ≈13.177,31 W porque usa COP redondeado a 5,27; la solución independiente sin redondeo prematuro es ≈13.175,97 W, una discrepancia menor, documentada.
- La biblioteca privada conserva los 492 archivos originales; ninguno de sus PDF se publica ni se replica en este repositorio.

## Cobertura exacta, sin confundir hojas con problemas
Las **153 modalidades documentales** citan **53 referencias de páginas** que representan **44 agrupaciones** por bloque, volumen y número de problema, con continuaciones repartidas en varias páginas. En conjunto esas referencias anclan **37 hojas de los 216 folios PDF escaneados** (20 del volumen I y 17 del II). Las otras **179 hojas no tienen una referencia de modalidad**: esto **no implica** que todas contengan problemas nuevos, pero sí que no se ha demostrado una cobertura completa. Los dos problemas encontrados como omitidos estaban incluso en hojas ya ancladas por otros problemas, por lo que una coincidencia de hoja no acredita inventario completo.

## Qué está y qué no está validado
- **Sí:** operaciones independientes de una muestra por cada una de las 44 agrupaciones; preservación de identificadores, procedencias, respuestas históricas por semilla, acceso offline local y seguridad del ZIP; fuente exacta y cálculo de dos nuevos problemas explicativos.
- **No:** resolución independiente de **cada subapartado de las 153 modalidades**; lectura y cotejo de todos los enunciados de las 216 hojas; totalidad de los otros PDF/DOC de la colección de 492 archivos; licencia pública de distribución; PWA de esta rama instalada por HTTPS en teléfonos reales.

Para cerrar académicamente, comparar cada subapartado con la fuente real, catalogar los ejercicios de las hojas sin referencia, no crear duplicados y documentar autorización de reutilización. Hasta entonces **no integrar en `main` ni certificar el 100 %**.
