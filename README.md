# TECHCALC v1.07 — Tecnología de Bachillerato

Aplicación web educativa **íntegramente en castellano**, sin registro y sin servidor, lista para GitHub Pages. Esta versión conserva las funciones de v1.03 y añade, en cuatro incrementos comprobados por separado, los bloques 3–6.

## Alcance real de esta entrega

- **13 bloques** visibles siempre por número, en orden **01 → 13**. Menús «Inicio», «Bloques» y «Calculadoras» presentan desplegables semánticos `<details>` y un selector rápido numerado. El selector de ejercicios agrupa los tipos por bloque 1–7 en orden. Favoritos y búsquedas ordenan por bloque.
- **7 bloques con herramientas operativas**: 1, 2, 3, 4, 5, 6 y 7. Bloques 8–13 en preparación.
- **34 herramientas disponibles**: 16 heredadas de v1.03 y 18 nuevas.
- **12 familias adicionales de ejercicios autocorregibles con datos variables**: tres de B3, tres de B4, tres de B5 y tres de B6.
- Teoría y formulario de los bloques activados; resolución matemática paso a paso, gráficas SVG en los modelos compatibles, favoritos, historial local, modo oscuro e impresión «Guardar como PDF» desde el navegador.

## Desarrollo secuencial comprobado

| Versión | Bloque añadido | Herramientas nuevas | Estado |
|---|---|---:|---|
| v1.04 | 3. Circuitos de corriente continua | 5 | Módulo y pruebas incluidos |
| v1.05 | 4. Motores de corriente continua | 5 | Módulo y pruebas incluidos |
| v1.06 | 5. Diagramas de equilibrio de fases | 4 | Módulo y pruebas incluidos |
| v1.07 | 6. Tratamientos térmicos | 4 | Módulo y pruebas incluidos |

## Herramientas de cada bloque nuevo

### Bloque 3 — Circuitos de corriente continua

1. Ley de Ohm: cálculo de U, I o R, más potencia y energía.
2. Resistencias en serie/paralelo: equivalente, voltajes, corrientes y potencias.
3. Nudos con resistores `R a b Ω`, fuentes de corriente `I origen destino A` y tensiones de nudo impuestas `V nudo V`. El nudo `0` es tierra. **No es un editor SPICE ni analiza cualquier combinación de fuentes ideales entre nodos**.
4. Dos mallas horarias con resistencia común, FEM firmadas y balance de potencia.
5. Transformaciones estrella/triángulo; carga de un equivalente Thévenin **previamente calculado**.

### Bloque 4 — Motores de corriente continua

1. Motor con excitación serie, derivación o independiente: corriente de línea, inducido, excitación y fuerza contraelectromotriz.
2. Reóstato de arranque para limitar la corriente inicial ideal.
3. Potencia de eje, pérdidas globales deducidas y rendimiento global.
4. Intersección de curvas **lineales** de par; distingue equilibrio estable e inestable y posibilidad ideal de autoarranque.
5. Resolución de una ecuación cuadrática de corriente con selección por intervalo y advertencia de admisibilidad física. No se deduce estabilidad de las raíces exclusivamente por su valor.

### Bloque 5 — Diagramas de equilibrio de fases

1. Regla de la palanca con fracciones, masas y balance de composición.
2. Diagrama binario tabulado de líquidus/sólidus, interpolación lineal acotada y gráfica.
3. Modelo simplificado de equilibrio Fe–Fe₃C (aceros) diferenciando ferrita, cementita, perlita y constituyentes proeutectoides.
4. Curva tiempo-temperatura y tasas de enfriamiento a partir de datos introducidos; no se asignan fases automáticamente.

### Bloque 6 — Tratamientos térmicos

1. Gráfica TTT de comienzo/fin según isotermas, con eje logarítmico.
2. Clasificación de una permanencia isotérmica respecto a sus tiempos de comienzo y fin, con interpolación **logarítmica acotada**.
3. Guía cualitativa de recocido, normalizado, temple y revenido sin predicción de porcentajes o durezas.
4. Conversión entre tiempo positivo y coordenada logarítmica.

**Atención:** los datos TTT precargados son un *ejemplo didáctico original*, no una transcripción verificada del libro. Deben reemplazarse por los puntos adecuados al material cuando se quiera estudiar otro diagrama. TTT es isotermo y no debe confundirse con CCT.

## Instalación en GitHub Pages

1. Descomprime `TECHCALC_v1.07_GitHub_Pages.zip`.
2. Copia **todos los archivos y carpetas** a la raíz de tu repositorio, reemplazando los de v1.03. Deben quedar `index.html`, `js/`, `css/`, `assets/`, `sw.js`, etc. en la raíz.
3. En el repositorio, `Settings → Pages`: publicar desde la rama `main`, carpeta `/ (root)`.
4. Abre la URL de Pages. Actualiza con **Ctrl+Mayús+R** en ordenador o cierra y vuelve a abrir la pestaña en móvil. Si persistiera una versión antigua, vuelve a cargar después de activarse el service worker nuevo.
5. Los favoritos e historial conservan la clave de almacenamiento de v1.03. Haz copia de seguridad desde Ajustes antes de sustituir archivos si te preocupan tus datos locales.

No hace falta compilar. Para probar localmente: `python3 -m http.server 8080` y abre `http://localhost:8080/`.

## Pruebas y límites

Ejecutar `node --test tests/*.test.mjs`. Esta versión final supera **70 grupos de pruebas** (incluyendo generaciones con 1.440 semillas). Se probó también la interfaz en Chromium en memoria a 390 y 1440 px: apertura y cálculo de las 18 herramientas, casos de error, formularios, desplegables, orden y disparo de impresión. **No equivale a una prueba en tu dominio publicado**.

No se han comprobado completamente la instalación PWA y el uso sin conexión reales ni el PDF producido por la impresora del dispositivo. La aplicación no sustituye un proyecto técnico ni una certificación profesional. Los libros contienen errores detectados durante el análisis; los modelos de TECHCALC incorporan las hipótesis y limitaciones indicadas, no copias automáticas de soluciones conflictivas.
