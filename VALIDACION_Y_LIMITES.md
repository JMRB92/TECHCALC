# TECHCALC v1.03 — Informe de validación

## 1. Pruebas realizadas

**48 grupos automáticos correctos; 0 fallos** con `node --test tests/*.test.mjs`.

Incluyen los 35 grupos de la v1.02 y 13 grupos nuevos que revisan:

- BCD 8421 y decodificador: diez dígitos válidos; códigos no válidos rechazados.
- Diez patrones exactos de siete segmentos del volumen I, incluyendo las variantes de 6 y 9 y la inversión de polaridad.
- Multiplexores de 2 y 4 canales con todas las combinaciones y selectores; demultiplexores.
- Semisumador, sumador completo, semirrestador y restador completo de un bit.
- **Suma y resta exhaustiva de hasta cuatro bits** (con/sin acarreo y préstamo de entrada) cotejadas con aritmética entera, incluida condición de desbordamiento.
- Comparadores, biestables RS NOR/NAND, JK/D/T y flancos de reloj.
- Cronogramas de flancos, conservación y recuperación de estados RS prohibidos.
- Contadores módulo N y registros de desplazamiento.
- Inicialización y renderizado de todas las calculadoras existentes.
- **Siete familias de ejercicios del Bloque 2**, 80 semillas por familia con autocorrección.

**Prueba gráfica en Chromium:** interfaz cargada en memoria, sin servidor, a 1440 px (escritorio) y 390 px (móvil). Comprobados cálculo de BCD, cambio de RS NOR a NAND, condición prohibida, cronogramas, aritmética, historial, generación de ejercicios y ausencia de desplazamiento horizontal de página.

## 2. Restricciones de entorno / pendientes en equipo real

- El navegador disponible en el entorno bloquea visitas a URL locales (`ERR_BLOCKED_BY_ADMINISTRATOR`). Se utilizó la versión embebida en memoria para las pruebas visuales, no un sitio desplegado.
- **No** se ha validado la publicación final en GitHub Pages ni los caminos relativos en ese dominio.
- **No** se ha validado la instalación, actualización y funcionamiento sin red de la PWA en Android/iOS.
- **No** se ha inspeccionado un PDF final creado mediante el diálogo del sistema; solo el procedimiento de impresión diseñado.
- **No** se ha realizado auditoría integral de accesibilidad con lector de pantalla.
- Persistencia de historial/favoritos con almacenamiento del dominio real pendiente de comprobar.
- No hay simulación de hardware a nivel físico; cronogramas, contadores y biestables son modelos discretos académicos.

## 3. Alcance documental

El bloque está basado en las familias de problemas de *Problemas de Tecnología Industrial*, volumen I, páginas 47–66, con la auditoría de sus 12 problemas combinacionales y 4 secuenciales. Los ejemplos utilizados en pruebas son independientes o provienen de las tablas verificadas. **No** se afirma una comprobación exhaustiva de cada circuito, cronograma o transitorio físico de las fuentes históricas.

Especial atención a:

1. RS de la página 61: el esquema y la tabla emplean convenciones distintas; la app las separa.
2. Siete segmentos de la página 51: el 6 sin segmento a y el 9 sin segmento d son patrones del libro; puede escogerse el convencional.
3. Códigos BCD inválidos, entradas no seleccionadas en MUX y estados indiferentes de Karnaugh son situaciones conceptualmente diferentes.

## 4. Criterio de uso

Esta versión se puede usar como **piloto didáctico** para comprobar los módulos implementados. No debe presentarse como simulador temporal de hardware electrónico real ni como aplicación completa de los trece bloques.
