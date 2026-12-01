# Guía de pruebas reproducibles — Incremento Q

1. Extraer el ZIP en una carpeta vacía y ejecutar `node --test tests/*.test.mjs` desde ella.
2. Verificar 13 bloques / 60 calculadoras / 192 tipos y `auditoria_Q/ORACULOS_INDEPENDIENTES_66_Q.json`.
3. Revisar las 66 relaciones puntuales en `auditoria_Q/COTEJO_CIENTIFICO_66_TIPOS_Q.csv` y regenerarlas con `python auditoria_Q/build_q_audit.py` (requiere matriz P incluida).
4. Para cotejo visual buscar las páginas (I: 64,82,83,84,86,87; II: 69,70,91,94,101,102,103) en **originales del usuario**, no incluidos por derechos.
5. En navegador HTTPS real, elegir un ejercicio Q (por ejemplo `libro-f-b12-prony-potencia`) y abrir el resumen «Incremento Q». Comprobar foco, contraste y ausencia de desbordamiento en 390 y 1440 px.
6. Verificar persistencia histórica, importación/copia JSON, impresión PDF, instalación/actualización real PWA, lectores de pantalla y dispositivos. **No se certifican en este entorno Q**.
7. Los PDF/DOC de terceros no deben subirse sin autorización: SHA-256 e inventario no equivalen a permisos de reproducción.
