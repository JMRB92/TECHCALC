# TECHCALC v1.15 — Cambios del incremento K

- Restauración acumulativa del ZIP J, sin eliminar archivos previos.
- Oráculos matemáticos independientes para la variante base de 153 tipos citados y 39 generados: 192/192 coinciden.
- Test de estrés con 24 semillas x 192 tipos = 4.608 generaciones y autocorrecciones satisfactorias.
- Matriz de trazabilidad de 52 grupos originales, 153 tipos referenciados, 39 generados y 68 bibliografías temáticas.
- Lectura técnica de 38 documentos adicionales del archivo histórico; 37 con texto extraíble.
- Corrección de afirmaciones demasiado generales sobre la procedencia/verificación científica de ejercicios en interfaz y datos.
- Mejoras de accesibilidad: foco visible y preferencia de movimiento reducido.
- Caché `techcalc-v115k-20261129` y prueba de actualización dinámica de versión.
- Regresión Node.js: 926/926; navegador Chromium en memoria y PDF A4 con escenarios muestreados.

## Límites

La auditoría literal de los 216 escaneos y de los 68 ejemplos no está completada. Los oráculos matemáticos son independientes del motor de TECHCALC, pero no equivalen a certificar todos los enunciados originales. El acceso HTTP local del navegador fue bloqueado; falta prueba PWA en HTTPS real. Ver `INFORME_AUDITORIA_INCREMENTO_K.pdf` y `CONTROL_TAREAS_v1.15.md`.
