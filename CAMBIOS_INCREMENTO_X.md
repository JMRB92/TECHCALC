# Incremento X · Correcciones verificadas

- Se sustituye el guardado destructivo (`[nuevo,...data.history()]`) por `data.appendHistory`: lectura estricta de registros existentes, protección frente a truncamientos al llegar a 100 y aviso sin sobrescritura.
- Verificación de persistencia local en todas las escrituras y protección de favoritos/recientes alterados mediante métodos de mutación seguros.
- Aviso accesible de historial dañado, borrado oculto si existen registros inválidos, y restauración voluntaria mediante copia JSON validada.
- Precarga X de los mismos módulos funcionales y los 500 archivos del ZIP W. Sin cambios en claves históricas.
- 84 pruebas Node adicionales: 24 de seguridad/persistencia y 60 cálculos+impresión; 2.203/2.203 completas. Chromium real 390/1440 px con dos PDF A4 de una página.
- No se publica ni se declara cerrada la certificación documental, PWA HTTPS o accesibilidad de lectores de pantalla.
