# TECHCALC v1.15 — Informe mínimo de continuidad científica

**Fecha:** 01/12/2026. **Estado:** entrega interna en ZIP, sin publicación. **Base efectiva:** consolidación B3–B13 de 622 archivos, sucesora íntegra del ZIP B1–B2 de 610 archivos.

## Trabajo efectivo en este lote

- **B3–B6:** verificados por oráculos internos Ohm/Kirchhoff, motor CC, Fe–Fe₃C y TTT. Validación explícita de la convención Fe–Fe₃C sin perder el modo tradicional por defecto.
- **B7–B9:** comprobados conservación mecánica, geometría planetaria imposible (42 ≠ 21 + 2×12), presiones absolutas, balance de cilindros, Hooke y límite proporcional. Se conservan las 35 comprobaciones numéricas de seis familias documentadas en el cotejo anterior.
- **B10–B13:** comprobados caída de tensión/sección, realimentación, Routh, balances térmicos, RLC, potencia trifásica y transformador. Rechazo explícito de modalidades no reconocidas en válvulas, interruptores, reducción de bloques, realimentación, Routh y sistema trifásico para impedir resultados científicamente mal etiquetados. Corregida la expresión de potencia de fluido: la potencia **útil** es η·Δp·Q, no «potencia de eje ideal».
- Cambio de versión de caché offline `techcalc-v115ah-20261201` → `techcalc-v115ai-20261201`. No cambia las claves locales ni el catálogo.

## Evidencia ejecutada y conservación

- **Regresión focalizada:** 462/462 pruebas aprobadas (incluye 13 grupos nuevos; no se ha repetido la suite completa). Los 2.513 resultados históricos de la base son antecedentes documentales **no reejecutados** en esta entrega.
- **Integridad:** ZIP de 610 archivos íntegramente contenido en el de 622; se conservan **los 622 archivos heredados**, 614 byte a byte y 8 actualizados deliberadamente. Nuevas entradas: prueba de aceptación, este informe y matriz SHA-256 de integridad. Revisar `INTEGRIDAD_CIERRE_FOCALIZADO_B3_B13.csv`.
- **Inventario probado:** 13 bloques en orden, 60 calculadoras, 192 tipos. Continuidad del almacenamiento `techcalc.v101.*`. Sin despliegue ni publicación.

## Fuente original y cierre de criterios

Los escaneos `Volumen_1_original.pdf` (92 hojas, SHA-256 `aab7897e256c9deecb4562a54f14ea0fcc84a2d9ccd539b6889bdb71ef0eaa1a`) y `Volumen_2_original.pdf` (124 hojas, SHA-256 `a84148f07873375e9c36153e803c3618c1c302a2bb64963fc8f0cbb07d95075f`) **no están disponibles para inspección directa nueva en este entorno** y no se adjuntan por derechos no acreditados. Se conservan sin modificación los cotejos y referencias de páginas originales heredados (`COTEJO_CIENTIFICO_B1_B2.csv`, `COTEJO_CIENTIFICO_B7_B9.csv`, `COTEJO_CIENTIFICO_CC_CONSOLIDADO.csv`), pero **ninguna de las verificaciones matemáticas nuevas se declara cotejo literal directo con esos PDF**. No se cierran casillas documentales sin esa evidencia. Estado de control maestro: **288/399 (72,2 %) y 2/9 tareas maestras completas**, sin incremento ficticio ni declaración del 100 %.

## Pendientes independientes

**Científicos/documentales:** cotejo integral de 153 tipos referenciados, 216 hojas, 68 ejemplos y controversias del ensayo de tracción; requieren reinspección de fuentes originales.

**Licencias:** verificación de derechos de las 492 entradas históricas, libros y otros contenidos de terceros, independiente del cálculo matemático.

**Verificaciones externas:** instalación HTTPS real y pruebas de PWA en dispositivo; validación humana con NVDA/VoiceOver. No ejecutadas ni marcadas como superadas. No se ha tocado producción.
