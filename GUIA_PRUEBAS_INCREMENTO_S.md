# Cómo verificar TECHCALC v1.15 — Incremento S

1. Desde la raíz extraída: `npm test` (sin instalar dependencias).
2. Recalcular el modelo de las cuatro familias: `python auditoria_S/recalcular_oraculos_S.py`.
3. Abrir la aplicación en navegador HTTPS o localhost autorizado; ir a ejercicios B7/B8/B9, seleccionar tipos referenciados y desplegar «Auditoría integral del modelo». Antes de resolver sólo deben verse advertencias; tras dos intentos o activar «Mostrar explicación completa» debe aparecer la tabla con todos los resultados.
4. Inspeccionar a 390 y 1440 px, usar teclado para activar el resumen y navegar horizontalmente por la tabla cuando sea necesario. Comprobar que no hay desbordamiento de la página completa. **No certificado en este entorno (ERR_BLOCKED_BY_ADMINISTRATOR)**.
5. Exportar PDF A4 con el apartado expandido y cerrado, importar/exportar copia local, reiniciar y validar actualización de PWA en HTTPS. **Pendiente de pruebas reales**.
6. Revisar `auditoria_S/ESTADO_FAMILIAS_4_S.csv`, `COTEJO_SUBAPARTADOS_37_S.csv` y `DISCREPANCIAS_MODELO_S.csv`. Las fuentes escaneadas no se distribuyen.

Regresión automatizada final: 1.969/1.969 (sin sustitución de prueba de navegador).
