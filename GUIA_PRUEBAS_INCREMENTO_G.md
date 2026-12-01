# Guía de pruebas reproducibles — Incremento G

1. Descomprimir el ZIP conservando la estructura. Abrir la carpeta en una terminal con Node.js moderno.
2. Ejecutar `npm test` (o `node --test tests/*.test.mjs`): se esperan 536 pruebas sin fallos.
3. Ejecutar `python tests/browser_theory_g.py` con Playwright Python y Chromium: comprobar el recorrido de 13 teorías y 13 formularios a 390 y 1440 px.
4. Ejecutar `python tests/browser_repo_f.py` y `python tests/browser_v114.py` para las regresiones de navegador heredadas.
5. Revisar `tests/G_evidencias/RESULTADOS_BROWSER_G.json` y capturas de bloques 1, 5, 6, 8, 11 y 13.
6. **Pendiente:** en una URL real de GitHub Pages verificar actualización de caché, entrada offline, impresiones, persistencia, favoritos, Android y Firefox. No se debe marcar como probado basándose en pruebas de Chromium en memoria.

Nota: el entorno de creación bloqueó el servidor `127.0.0.1`; el script de navegador utiliza importmap/data URL con el JavaScript real y estilo embebido. No simula la red ni instala una PWA.
