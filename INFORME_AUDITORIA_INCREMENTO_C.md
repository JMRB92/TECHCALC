# TECHCALC v1.15 — Auditoría del incremento C

**Alcance:** incorporación incremental del banco documental a las prácticas de los Bloques 1, 2 y 3. No constituye la auditoría exhaustiva de todas las fuentes del proyecto.

## Fuentes inspeccionadas directamente

- *Problemas de Tecnología Industrial*, Volumen I, ejemplar PDF aportado. Electrónica digital: páginas impresas **11, 14 y 15** (hojas PDF 6 y 8). Incluye las tablas originales de OR, AND, NOT, NOR, NAND, XOR y XNOR.
- Circuitos combinacionales y secuenciales: páginas impresas **51, 53, 54, 55, 57 y 61** (hojas PDF 26, 27, 28, 29 y 31). Se contrastaron el multiplexor, la suma binaria, el sumador completo y el caso RS.
- Circuitos de corriente continua: páginas impresas **73–77** (hojas PDF 37–39). Se revisaron las tres resistencias en serie (4, 5 y 1 Ω a 12 V), las tres ramas en paralelo (5, 10 y 5 Ω a 24 V) y la red mixta (1 Ω + (100 Ω || 25 Ω) + 3 Ω, a 24 V).

El inventario maestro anterior se utilizó como apoyo, pero los datos de estos casos se contrastaron con las imágenes de las páginas originales. No se ha revisado todavía el resto del corpus ZIP de forma exhaustiva.

## Banco integrado

| Bloque | Nuevos tipos | Con datos originales reformulados | Adaptaciones | Ejemplo de comprobación |
|---|---:|---:|---:|---|
| 1. Electrónica digital básica | 7 | 7 | 0 | OR=0111, AND=0001, XOR=0110 |
| 2. Combinacionales y secuenciales | 9 | 1 | 8 | 10001₂ + 11011₂ = 101100₂ |
| 3. Corriente continua | 12 | 12 | 0 | Serie: 10 Ω, 1,2 A, 14,4 W; paralelo: 2 Ω, 12 A; mixto: 24 Ω, 1 A |
| **Total** | **28** | **20** | **8** | |

*Con datos originales reformulados* significa que se conservan los datos de un problema o subapartado del libro y se redacta de nuevo la pregunta. Una *adaptación* utiliza el mismo modelo explicado en la fuente pero define datos o convenciones específicos de TECHCALC. Una pregunta original de varias partes cuenta como varios tipos solo si pide magnitudes diferentes y aplica una comprobación individual.

**Importante:** en el Bloque 2, el problema 1 de circuitos secuenciales, p.61, mezcla convenciones del biestable RS. El editor presenta **dos adaptaciones** con hipótesis distintas y explicadas; no reproduce el error del libro como si fuera una verdad comprobada. El display utiliza patrón convencional explícito y no se equipara al patrón particular del libro para los dígitos 6/9.

## Correcciones e interfaz

1. Conservación de los 13 bloques en orden y de las 60 herramientas existentes.
2. Selector de ejercicios «Todos / Libros / Generados», con opciones agrupadas por bloque.
3. Procedencia, página del PDF y distinción entre datos originales y adaptaciones visibles antes de responder.
4. Aritmética de redes en serie, paralelo y mixtas con resultados recalculados y dibujo de todos los elementos. No se desvelan los resultados en el esquema ni en la primera pista.
5. Enunciados adaptados con semillas repetibles, sin necesidad de conexión ni acceso al archivo PDF original para practicar.
6. Actualización de la lista de recursos de PWA y versión de caché para incluir `repository-exercises.js`.

## Resultados de pruebas

- **301/301 pruebas Node.js correctas** con el banco nuevo. Se comprobaron los 28 tipos durante 60 semillas, sus soluciones, la reproducibilidad, procedencia, casos singulares y dibujos válidos.
- Chromium en memoria a **390 px y 1440 px**: 28 tipos visibles bajo el filtro de libros, navegación por bloque, entrada correcta e incorrecta, pista sin revelar, caso RS y circuitos SVG, sin errores JavaScript ni desbordamiento horizontal.
- **ZIP completo descomprimido y comprobado**: integridad del archivo, 301/301 pruebas Node.js y repetición de la prueba de Chromium a 390/1440 px. También se recorrieron los 60 formularios de calculadoras y los 13 temarios en Chromium, sin errores JavaScript en esos escenarios.

## Deuda pendiente: NO marcar como terminada

1. Bancos originales restantes: bloques 4–13, múltiples documentos adjuntos, duplicados y ejercicios con figuras o soluciones dudosas.
2. Ejercicios de mayor diversidad real, niveles de dificultad y simuladores gráficos extensos: Fe–Fe₃C, TTT, lógica temporal y circuitos complejos.
3. Auditoría matemática exhaustiva del conjunto documental y validación didáctica presencial.
4. Instalación/actualización PWA real, caché offline, impresión final, accesibilidad completa y despliegue de producción.

**Próxima entrega recomendada: Incremento D**, empezando por los Bloques 4, 5 y 6 y los diagramas de equilibrio Fe–Fe₃C y TTT, con la misma secuencia fuente → implementación → pruebas → informe.
