# TECHCALC v1.15 — Incremento U · Auditoría crítica mínima

**Resultado:** 272/386 casillas verificadas en el control histórico (70.5 %). No equivale al porcentaje de producto certificado; las nueve tareas maestras 01–09 siguen abiertas.

## Cerrado (7 actuaciones)
1. Búsqueda de los 192 tipos de ejercicios; coincidencias por nombre, bloque y tildes, resultados agrupados.
2. Enlaces directos por bloque/tipo, selector que actualiza la ruta y conservación del ocultamiento de respuestas.
3. Validación y vista previa del archivo de restauración JSON, con rechazo de estructuras inválidas y de copias que perderían cálculos por truncamiento.
4. Copia transaccional con reversión del estado previo ante fallo de escritura; sin nube ni claves nuevas.
5. Lectura defensiva del almacenamiento e integración de cambios de tema entre pestañas.
6. Pruebas reales de Chromium en 390/1440: búsqueda, enlaces, teclado, impresión en blanco/resuelta, restauración correcta y rechazo seguro; dos PDF A4 de una página.
7. PWA T→U: precarga y navegación offline simuladas, sin borrar cachés de otras apps. Regresión final Node desde ZIP limpio: **2.048/2.048**.

## Pendiente
- Cotejo integral de 153 tipos, 216 hojas y 68 referencias específicas; calidad y licencias del archivo de 492 documentos.
- Instalación y actualización real de PWA en HTTPS, lector de pantalla NVDA/VoiceOver y comprobación en dispositivos reales.
- Las nueve tareas maestras siguen abiertas. Se han preservado los 13 bloques, las 60 calculadoras, los 192 ejercicios y el historial local.

## Límites
- Chromium sobre módulos cargados en memoria **sí** prueba la interfaz real, pero **no** el servidor HTTPS, la PWA instalada ni persistencia real tras cerrar el navegador. La restauración sí se ejecutó sobre almacenamiento simulado, con pruebas unitarias adicionales de rollback.
- Las pruebas de modelo y fuentes de los incrementos anteriores no se repiten ni se interpretan como certificación documental.
- No se ha publicado ni redistribuido material histórico.
