# TECHCALC — pruebas del incremento Y

Desde el directorio extraído ejecutar `node --test tests/*.test.mjs` y `python tests/browser_incremento_y.py` (requiere Playwright y Chromium). Los resultados de la segunda prueba son pruebas de interfaz en Chromium con módulos ESM cargados en memoria, **no** una instalación PWA real. Ver `evidencias/Y` para JSON y cuatro PDF A4.

Se verifican la autenticidad del ZIP y conservación del catálogo (13/60/192), el banco de 19.200 ejercicios, calificación de exámenes, protección de copias JSON, borrado de historial, precisión de respuestas diminutas, caché simulada y regresiones anteriores.

Pendiente: HTTPS público, Firefox/Android, lector de pantalla con usuario, y cotejo documental científico y legal individual.
