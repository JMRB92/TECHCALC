# TECHCALC v1.15

Aplicación de Tecnología de Bachillerato con **13 bloques, 60 calculadoras y 192 tipos de ejercicios**. Gratuita, en español, sin registro; almacena los datos en el navegador.

## Acceso rápido

- [Documentación unificada](DOCUMENTACION_CONSOLIDADA.md): uso, registros históricos y cambios.
- [Auditoría unificada](AUDITORIAS_CONSOLIDADAS.md): revisión funcional estática, evidencia previa, límites y pendientes.
- [Control maestro](CONTROL_TAREAS_v1.15.md): seguimiento detallado de tareas.

## Pruebas

Ejecutar `npm test` con Node.js; para desarrollo local, `python3 -m http.server 8080` y abrir `http://localhost:8080`. La última suite documentada antes de la limpieza fue **2.531/2.531**, pero no se ha repetido en esta reorganización. Las verificaciones HTTPS/PWA real, accesibilidad y cotejo científico integral siguen pendientes. **No declarar el 100 % ni publicar como versión certificada.**

## Limpieza documental

Los informes Markdown repetidos se retiraron del árbol activo, conservándose completos en el historial Git del commit anterior. Los módulos de la aplicación, tests y datos estructurados se mantienen sin cambios. La simplificación de los PDF, CSV y registros de versiones requiere comprobar sus diferencias antes de reducirlos sin pérdida de evidencia.
