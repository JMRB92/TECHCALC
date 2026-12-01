# Guía de pruebas del Incremento H

1. Extraer el ZIP en una carpeta nueva.
2. Desde dicha carpeta, ejecutar `npm test` con Node.js; resultado esperado **653/653**.
3. Opcional, con Python + Playwright y Chromium instalado: `python tests/browser_accessibility_h.py`. Comprueba 13 bloques, 68 temas, movilidad en 390/1440 px, contraste oscuro y 13 SVG.
4. Inspeccionar `MANIFIESTO_FUENTES_H.csv`: la procedencia de dos volúmenes escaneados y una doble página por bloque no debe confundirse con revisión documental total.
5. En navegador HTTPS real, comprobar instalación PWA, caché al cambiar de versión, histórico de cálculos, backup, PDF, foco, lectores de pantalla y Firefox/Android **antes de declararlo final**.

NOTA: el script de navegador crea documento en memoria porque en esta sesión no se puede certificar GitHub Pages ni funcionamiento real de la PWA.
