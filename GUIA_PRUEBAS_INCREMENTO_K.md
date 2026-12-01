# Pruebas TECHCALC v1.15 — Incremento K

## Node.js

Desde la carpeta del ZIP ya extraído, ejecutar: `node --test tests/*.test.mjs`.
Resultado observado en entorno local de K: 926 aprobadas, 0 fallidas. El test de 24 semillas/192 tipos está en `tests/increment-K-stress.test.mjs`, los 192 oráculos independientes en `tests/increment-K-independence.test.mjs`.

## Navegador

Las pruebas Chromium en memoria de `tests/browser_incremento_j.py`, `tests/browser_incremento_i.py` y `tests/browser_accessibility_h.py` comprobaron recorridos de navegación, cálculos, almacenamiento local, exportación JSON y PDF A4 en 390 y 1440 px. No son sustituto de una prueba real publicada en GitHub Pages.

La prueba `tests/browser_incremento_k_real.py` intentó servidor HTTP local y falló con `ERR_BLOCKED_BY_ADMINISTRATOR`. La PWA real, actualización de Service Worker y acceso sin red siguen pendientes.

## Auditoría documental

Los JSON y CSV reproducibles están en `auditoria_K/`: variantes, oráculos, grupos, trazabilidad, clasificación de 68 bibliografías y lectura histórica. No debe inferirse literalidad del libro de una coincidencia matemática calculada sobre un enunciado reformulado.
