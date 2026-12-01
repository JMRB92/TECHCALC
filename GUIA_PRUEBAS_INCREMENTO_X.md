# Pruebas del incremento X

1. Desde extracción limpia, ejecutar `npm test` (2.203 casos).
2. Ejecutar `python tests/browser_incremento_x.py` para Chromium a 390 y 1440 px mediante ESM local en memoria. Comprueba historial corrupto, guardado y recuperación, favoritos, alerta accesible e impresión PDF.
3. Revisar `evidencias/X/chromium_X.json` y ambos PDF A4. No simula la instalación real de PWA HTTPS ni el funcionamiento con lectores de pantalla.
4. No borrar caché ni datos del navegador antes de realizar una copia de seguridad propia. El ZIP no contiene los escaneos originales ajenos.
