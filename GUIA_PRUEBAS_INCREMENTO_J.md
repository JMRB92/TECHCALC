# Guía reproducible — Incremento J

1. Descomprimir el ZIP en carpeta independiente.
2. Ejecutar `npm test` o `node --test tests/*.test.mjs` desde esa carpeta. Resultado esperado: **717/717**.
3. Opcional, con Python + Playwright/Chromium: `python tests/browser_incremento_i.py` para cálculo, copia JSON y PDF A4 de prueba, y `python tests/browser_incremento_j.py` para bibliografía y teclado. Ambos usan módulos en memoria; no certifican HTTPS ni PWA instalada.
4. Inspeccionar `auditoria_J/COTEJO_MANUAL_13_BLOQUES_J.csv`, `GRUPOS_52_PROBLEMAS_J.csv`, `TRAZABILIDAD_192_TIPOS_J.csv` y `BIBLIOGRAFIA_68_EJEMPLOS_J.csv` antes de considerar cualquiera de las actividades como «verificada».
5. Las pruebas contra libros originales requieren que el docente tenga su ejemplar legítimo; no se incluyen páginas originales en el ZIP.
6. Después de subir el paquete a GitHub Pages, probar en HTTPS real, instalación PWA, caché nueva, restauración de historial, persistencia tras reinicio y PDF en Android/Firefox y con lector de pantalla.
