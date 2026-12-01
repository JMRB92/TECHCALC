# Guía de pruebas del incremento N

1. `npm test`: ejecutar todos los tests Node.js (heredados + N). Resultado final: consúltese RESULTADOS_PRUEBAS_INCREMENTO_N.txt.
2. `python tests/browser_incremento_n.py`: documento en memoria/Chromium, 13 ejercicios por anchura 390 y 1440 px, apertura L/M/N por teclado, sin desbordamiento de página.
3. `python tests/browser_funcional_n.py`: cálculo, historial, copia JSON, ajustes, generación PDF A4 desde Chromium. Limitado al caso representativo de ley de Ohm.
4. `auditoria_N/SEMILLAS0_192_N.json`: comparativa de los 192 modelos reales con los manifiestos y comprobación independiente parcial de redondeos R-L/R-C.
5. `auditoria_N/HOJAS_216_INTEGRIDAD_N.csv`: las huellas son de imagen de baja resolución; no son cotejo literal de enunciados ni certificación de imágenes.
6. `auditoria_N/HISTORICO_492_N.csv`: CRC/tamaño comparados con ZIP original; no son validación de contenido ni licencia.
7. PWA publicada, almacenamiento multinavegador y NVDA/VoiceOver: NO ejecutados.
