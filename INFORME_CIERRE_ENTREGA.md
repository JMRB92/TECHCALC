# TECHCALC v1.15 — cierre de entrega verificada (sin publicación)

**Fecha:** 1 de diciembre de 2026. **Estado:** entrega completa del código actual, **NO certificación científica/documental integral**. Se mantiene la versión v1.15 y no se modifica GitHub ni la instalación de producción.

## Cambios correctivos de esta entrega

- **Bloque 9, dureza:** las modalidades no reconocidas ya se rechazan con un error explícito en lugar de producir silenciosamente el resultado Brinell. Los ensayos Brinell, Vickers y Charpy conservan su cálculo independiente.
- **PWA y seguridad de cachés:** aislamiento de la caché propia de TECHCALC y límites al ámbito del servicio. Actualización del identificador `techcalc-v115ai-20261201` a `techcalc-v115aj-20261201`, sin cambiar `techcalc.v101.*`.
- Pruebas heredadas de versión de caché ajustadas a la sucesión real; 5 ensayos de aceptación nuevos (errores de modalidad, conservación de oráculos y aislamiento offline), sin alterar ejercicios originales ni historiales.

## Evidencia ejecutada en este cierre

- Node.js, suite completa después de modificar el servicio offline y el modelo B9: **2.531/2.531 pruebas aprobadas** (`npm test`, ejecución limpia).
- Chromium en dos anchos, **390 y 1440 px**, con módulos reales cargados en memoria: motor con escobillas, explicación autorizada, impresión, calculadora de arranque, 6 tipos B7–B9 por ancho, aislamiento de variantes y ausencia de errores JS y desbordamientos. **No equivale a instalar la PWA en un dispositivo real**.
- PWA: pruebas del servicio simuladas en Node; acceso real por `http://127.0.0.1` bloqueado administrativamente en este entorno. Por ello, no se declara verificación HTTPS/Android/Firefox ni instalación real.
- Integridad frente al ZIP anterior: **625/625 archivos heredados presentes**, **617 idénticos byte a byte**, **8 modificados deliberadamente** y documentados; añadidos 3 archivos (prueba de aceptación, este informe y matriz SHA-256). Recuento final **628 archivos**.
- Inventario conservado: **13 bloques, 60 calculadoras, 192 tipos**. Sin modificaciones de las claves de datos locales ni eliminación de ejercicios, resultados, fuentes o evidencias históricas.

## Estado científico y límites que no se convierten en aprobaciones ficticias

La base conserva los cotejos previos documentados de las páginas originales y los modelos validados matemáticamente de bloques 3 a 13. Los escaneos de los dos volúmenes originales (92 y 124 páginas) no están disponibles en esta sesión; **no se han revisado de nuevo y no se certifica el cotejo integral de 153 tipos ni 216 hojas**. La situación documental previa permanece en **288/399 actuaciones (72,2 %) y 2/9 tareas maestras completas**. Las nuevas correcciones son verdaderas, pero no completan por sí solas ninguno de los criterios científicos aún pendientes.

**Licencias (bloqueo separado):** acreditación/permiso de las 492 entradas históricas, libros y otros contenidos de terceros, sin redistribución de escaneos.

**Verificaciones externas (bloqueo separado):** despliegue HTTPS, instalación real de PWA y revisión humana con NVDA/VoiceOver en dispositivos. Estas validaciones no se han ejecutado.

**Conclusión:** se entrega el **ZIP completo y comprobado** del estado alcanzable, no se publica y no se declara «100 %» o versión científicamente definitiva sin la evidencia pendiente. Véase `INTEGRIDAD_CIERRE_ENTREGA.csv` para hashes y cambios efectivos.
