# Pruebas TECHCALC v1.15 — Incremento I

Desde la carpeta descomprimida, ejecutar:

```bash
npm test
python tests/browser_accessibility_h.py
python tests/browser_incremento_i.py
```

La primera instrucción ejecuta 687 tests Node.js (incluidos 34 nuevos desde H). Las pruebas de navegador requieren Chromium y Playwright, se ejecutan en documento con módulos en memoria y `localStorage` simulado; **NO** prueban servicio worker real ni persistencia del navegador tras reinicio. La prueba `increment-I-pwa.test.mjs` reproduce el ciclo del service worker en un entorno VM, no un navegador con HTTPS.

La impresión local ha generado PDFs A4 de una página. En GitHub Pages queda pendiente validar diálogo de impresión PDF, actualización G→H→I, caches SW, uso offline y retención real de los datos. El inventario de fuentes se puede reproducir con los scripts de auditoría externos; el archivo ZIP original de ~344 MB no se redistribuye con la web.
