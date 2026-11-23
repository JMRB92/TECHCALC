# TECHCALC v1.13 — Informe de validación

Fecha: 23/11/2026.

## Pruebas realizadas en el entorno de desarrollo

- `node --test tests/*.test.mjs`: **104 grupos de pruebas superados, 0 fallos**. Incluye 70 pruebas heredadas y 34 nuevas, entre ellas 6 grupos de autocorrección de ejercicios (1.440 generaciones con semilla para los bloques 8–13).
- Comprobaciones directas de los 26 motores nuevos: valores de referencia, unidades, errores de entrada, señales de válvulas, estados de secuencia, elasticidad, cargas, Routh, COP, circuitos RLC y máquinas de CA.
- Recorridos en Chromium headless usando módulos cargados en memoria a **390 px y 1440 px**: orden completo de 1 a 13, teoría/formulario, cálculo por defecto de todas las 26 herramientas, selectores, entradas erróneas, ejercicios, impresión solicitada y ausencia de errores de JavaScript y desbordamiento horizontal global en los recorridos verificados.
- Las pruebas matemáticas de los nuevos motores utilizan modelos explícitos y algunos ejemplos asociados a problemas históricos, pero **no equivalen a una revisión exhaustiva de todos los problemas del ZIP original**.

## Pruebas aún pendientes en el dominio publicado del usuario

- Despliegue real de GitHub Pages y actualización desde v1.07, incluidas rutas en un repositorio con subruta.
- Instalación, actualización y trabajo sin conexión de PWA en Android/iOS.
- Comportamiento real de imprimir/guardar PDF en Chrome, Firefox y Android; solo se ha verificado apertura del diálogo y contenido preparado para impresión.
- Accesibilidad integral con lectores de pantalla, teclado, zoom y orientación.
- Confirmación de persistencia del historial y favoritos tras una actualización real del dominio.

## Limitaciones explícitas por bloques nuevos

8. Modelos de gas ideal, fluido ideal incompresible y secuencias discretas de dos cilindros. No hay simulación física de distribuidores y retardos.
9. Tracción elástica lineal, secciones circulares y escalas Brinell/Vickers/Charpy simplificadas; no se simula plasticidad ni se certifican ensayos.
10. Cálculos docentes de consumo y caída de tensión monofásica resistiva. No se seleccionan secciones o protecciones reglamentarias.
11. Ganancias escalares, Routh de grados 2–3 regulares; no se simulan polos ocultos o funciones de transferencia arbitrarias.
12. Balance de primer principio, Carnot reversible, COP y motor con presión media especificada. No se simulan ciclos reales con combustión/pérdidas detalladas.
13. Señal senoidal, RLC serie ideal, trifásica equilibrada, motor asíncrono en régimen motor y transformador simplificado. No se modelan armónicos, cargas desequilibradas ni reactancias del transformador real.

**Estado:** versión lista para **pruebas piloto educativas**, no certificación técnica ni auditoría científica completa de 127 operaciones originalmente planificadas.
