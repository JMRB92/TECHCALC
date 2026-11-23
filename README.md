# TECHCALC v1.03 — Tecnología de Bachillerato

Aplicación web educativa en **castellano**, sin cuentas de usuario ni servidor, lista para alojar en **GitHub Pages**. Mantiene las herramientas de los bloques 1 y 7 e incorpora el **Bloque 2: Circuitos combinacionales y secuenciales**.

## Alcance real

- **13 bloques** organizados siguiendo los dos volúmenes de *Problemas de Tecnología Industrial* aportados para el proyecto.
- **3 bloques con herramientas activas** (1, 2 y 7) y 10 pendientes.
- **16 herramientas/pantallas operativas**: cinco del Bloque 1, siete del Bloque 2 y cuatro del Bloque 7.
- Los bloques que faltan aparecen con estado «contenido en preparación»; no se simulan resultados inexistentes.

### Bloque 2: siete herramientas

1. **BCD, codificadores y siete segmentos:** decimal ↔ BCD 8421, codificador decimal 10→4, decodificador 4→10 y salida a–g con representación «según el libro» o convencional. Nivel activo alto/bajo. Códigos BCD 1010–1111 rechazados.
2. **Multiplexores y demultiplexores:** MUX 2→1 y 4→1, DEMUX 1→2 y 1→4; selector, rama activa y esquema educativo.
3. **Sumadores y restadores:** semisumador, sumador completo, semirrestador y restador completo; operaciones binarias sin signo de 1–8 bits, con acarreos, préstamos, resultados por posición y advertencias.
4. **Comparadores binarios:** señales A>B, A=B y A<B para palabras de 1–8 bits sin signo.
5. **Biestables RS, D, JK y T:** RS NOR activo alto y RS NAND activo bajo como modelos independientes, estado Q anterior, estados prohibidos y flancos ideales para D/JK/T.
6. **Simulador de cronogramas:** muestras 0/1, disparo ascendente/descendente, estado anterior, tabla temporal y representación por niveles. Máximo 32 muestras.
7. **Contadores y registros:** contadores ascendentes/descendentes con módulo configurable (2–256), de 2–8 bits; registros de desplazamiento con entrada serie en ambas direcciones.

### Funcionalidades transversales

- Teoría y formulario de los tres bloques activos.
- Resolución paso a paso, tablas de verdad, esquemas y cronogramas.
- Búsqueda general, favoritos, últimas herramientas e historial local.
- Ejercicios autocorregibles y generados con datos variables: **15 familias** en total, siete nuevas del Bloque 2.
- Tema claro/oscuro, móvil y escritorio, navegación en castellano.
- **Exportación PDF mediante `Imprimir → Guardar como PDF`**, no generación automática en servidor.
- PWA con caché de recursos para funcionamiento sin conexión *después* de la primera carga desde HTTPS. No se han podido verificar instalación y actualizaciones en un dispositivo real.

## Instalación en GitHub Pages

1. Descomprime el archivo `TECHCALC_v1.03_GitHub_Pages.zip`.
2. Sube **su contenido** al repositorio, con `index.html` en la raíz.
3. Ve a **Settings → Pages**, selecciona la rama principal (`main`) y carpeta raíz (`/(root)`).
4. Accede a la dirección HTTPS publicada. Para evitar que el navegador use recursos viejos, recarga la página tras actualizar y verifica que indica `v1.03`.

Para ejecutar localmente desde esta carpeta:

```bash
python3 -m http.server 8080
```

Después abre `http://localhost:8080/` en un navegador. No abras `index.html` por `file://`, porque la aplicación utiliza módulos JavaScript.

## Pruebas

Instala Node.js si deseas repetir las pruebas matemáticas:

```bash
node --test tests/*.test.mjs
```

Resultado verificado en esta entrega: **48 grupos superados, 0 fallos**. Incluye verificación exhaustiva de aritmética binaria hasta 4 bits, tablas BCD originales y siete familias de ejercicios con semillas variables.

El script `tests/browser_memory.py` permite comprobar la UI en Chromium con Playwright, cargando los módulos en memoria cuando la navegación local está bloqueada; el resultado documentado es correcto a 390 px y 1440 px. No sustituye un ensayo en GitHub Pages.

Lee **GUIA_PRUEBAS_USUARIO.md** para las pruebas que puedes realizar en un navegador normal.

## Limitaciones educativas

- **RS NOR vs NAND:** el libro original mezcla un dibujo NOR con una tabla NAND en el problema de la página 61. TECHCALC presenta ambos modelos por separado y no asigna salida arbitraria al estado prohibido.
- La simulación es de **lógica ideal y estados discretos**. No calcula tiempos de propagación, riesgos eléctricos, comportamiento analógico, rebotes ni la oscilación física de biestables sensibles a nivel.
- Los contadores asíncronos muestran estados estables tras cada impulso, **no** sus transitorios.
- Los resultados, ejemplos y ejercicios autocorregibles son originales de TECHCALC. No todos los ejercicios originales de la documentación están aprobados para autocorrección.
- La numeración de 127 operaciones corresponde al **plan global**, no a calculadoras desarrolladas.

## Archivos principales

- `index.html`: entrada web.
- `css/styles.css`: diseño y cronogramas.
- `js/catalog.js`: bloques, herramientas y teoría.
- `js/digital2.js`: motor digital puro del Bloque 2.
- `js/digital2-ui.js`: formularios y visualización del Bloque 2.
- `js/calculators.js`, `js/exercises.js`: integración con calculadoras y ejercicios.
- `sw.js`: caché PWA v1.03.
- `tests/`: pruebas matemáticas y de interfaz.
