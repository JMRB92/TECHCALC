# Guía de pruebas reproducibles — Incremento P

1. Desde el directorio extraído del ZIP: `node --test tests/*.test.mjs` o `npm test`.
2. Comprobar que hay 13 bloques, 60 calculadoras, 192 tipos y 153 tipos referenciados.
3. Cotejos individuales: `auditoria_P/COTEJO_DIRECTO_30_TIPOS_P.csv`; libros originales no redistribuidos en el ZIP.
4. Simulación PWA: `tests/increment-P-pwa-accessibility.test.mjs`; prueba de caché P sin navegador público.
5. En navegador compatible y entorno que lo permita, cargar el directorio desde un servidor HTTPS real, abrir `#ejercicios`, seleccionar `libro-serie-r` y desplegar «Incremento P» con Enter o espacio. No se ha certificado este paso en el entorno P por bloqueo del navegador.
6. Verificar exportación/impresión A4, importación de datos y actualización real de PWA; tareas pendientes de aceptación externas.
7. Los originales deben consultarse solo con derechos adecuados. No distribuir los escaneos para verificar datos.
