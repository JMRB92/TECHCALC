# Guía mínima de pruebas W

1. `npm test` (2119 pruebas). Probar `python tests/browser_incremento_w.py` con Chromium local: módulos ESM en memoria, 390/1440 px; resultados en `evidencias/W/`.
2. En un ejercicio de deformación unitaria, introducir 0: no debe aceptarlo. Introducir el valor exacto o equivalente con coma decimal: debe aceptarlo.
3. En «Ajustes», exportar una copia válida. Si hay historial JSON dañado, debe avisar sin descargar una copia incompleta ni alterar el historial. Recuperar un archivo válido y repetir.
4. Inspeccionar los dos PDF A4 de una página. No se debe mostrar la solución antes del segundo intento o de activar su explicación.
5. En una URL HTTPS de pruebas autorizada, instalar y actualizar la PWA y ensayar NVDA/VoiceOver en dispositivos reales: PENDIENTE, no simulado como éxito.
