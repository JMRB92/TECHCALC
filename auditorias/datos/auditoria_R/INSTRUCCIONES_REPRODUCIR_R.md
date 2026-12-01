# Reproducibilidad de los 35 cotejos R

1. Desde el directorio raíz de TECHCALC R, ejecutar `python auditoria_R/recalcular_oraculos_R.py` para regenerar `ORACULOS_35_R.json` y `COTEJOS_INDEPENDIENTES_35_R.csv`. No precisa los libros para operar con los datos ya transcritos y contrastados; para volver a verificar la lectura visual debe consultarse el original externo.
2. Ejecutar `npm test` para verificar el resultado del generador y el autocorrector de la aplicación contra los oráculos.
3. Para contrastar la fuente, inspeccionar las hojas PDF 9, 10, 18, 31, 32, 48 y 52 del volumen II original (no se redistribuye). Puede colocarse el PDF externo en `originales_no_distribuidos/Libro_volumen_2.pdf` para comprobar también su huella si se desea.

**Límite:** los datos extraídos son un cotejo puntual, no una copia literal íntegra ni autorización de uso de las figuras.
