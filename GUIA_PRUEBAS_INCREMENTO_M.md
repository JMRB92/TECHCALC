# Pruebas de TECHCALC M

- `npm test` en carpeta extraída: regresión Node.
- `python tests/browser_incremento_m.py`: 13 tipos en dos tamaños, teclado, fichas, desbordamiento. Navegador en memoria.
- `python tests/browser_incremento_i.py`: cálculo, historial, backup JSON e impresión A4 de un caso. Navegador en memoria.
- `auditoria_M/ORACULOS_M.json`: 29 valores científicos puntuales, no identidad literal de cada subapartado.
- `auditoria_M/HOJAS_COTEJADAS_M.csv`: 42 filas de familias asociadas a 29 hojas distintas y huellas SHA256 del render; las imágenes originales no se redistribuyen.
- Para instalación PWA real es necesario HTTPS (GitHub Pages), dispositivo/navegador accesible y prueba offline entre versiones publicadas. Sigue pendiente.
