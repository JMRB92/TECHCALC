# TECHCALC v1.15 — Incremento S

**Informe crítico de auditoría científica y funcional.** 30 de noviembre de 2026. **No publicado.**

## Dictamen
Se recuperó el ZIP R acumulativo con 432 archivos y CRC íntegro. La regresión de entrada superó 1.897/1.897 pruebas. Se contrastaron globalmente cuatro problemas originales (volumen II), de los que tres se consideran cerrados **en su modelo matemático explícito**, pero **cero** reciben certificación literal o de reutilización. En el cuarto se documentó una discrepancia de modelo sin resolver. El catálogo permanece en 13 bloques, 60 calculadoras, 192 tipos y todo el historial.

## Fuente y método
Fuente original: Castaño y Morán, *Problemas de tecnología industrial*, CIM Ediciones, volumen II, hojas PDF 9–10 (p. impresa 17–18), 31–32 (pp. 61–62) y 48–49 (pp. 95–96); la curva del acero se contextualiza además con p. 94. No se distribuyen scans por falta de autorización acreditada. Se recalcularon 37 valores con una rutina independiente Python en `auditoria_S/recalcular_oraculos_S.py`: 35 cotejos frente a los números redondeados impresos y 2 resultados críticos alternativos. Se declararon tolerancias por redondeo y supuestos.

## Resultados por familia

| Familia | Resultados | Dictamen |
|---|---:|---|
| B7 problema 3, poleas | 7 | Modelo matemático completo; dos diámetros 15 cm, motor y conducida distintos. |
| B8 problema 1, cilindro simple | 8 | Modelo matemático completo; ηpQ no equivale a potencia neta con muelle. |
| B8 problema 2, cilindro doble | 9 | Modelo matemático completo; se añade explicación de potencia total ~6,05 W que no era tipo propio. |
| B9 problema 2, tracción | 13 | Cotejo amplio **abierto** por discrepancia de descarga elástica. |
| **Total** | **37** | **3 cierres de modelos, 1 familia abierta; 0 certificaciones literales**. |

## Discrepancia científica relevante
En el problema 2 de tracción del acero (p. 96), para carga 263 kN el libro usa deformación total aproximada 0,001 y resta la deformación elástica asociada al límite de 130 MPa, obteniendo deformación residual ~0,11 mm. Una descarga con pendiente E=207.000 MPa desde la tensión aplicada de ~165 MPa produce **~0,0603 mm**, no el mismo valor. No son resultados intercambiables; TECHCALC mantiene la distinción de modelos y **no declara cerrado el problema de materiales**.

## Conservación, seguridad y accesibilidad
Los 432 archivos de R permanecen en S (algunos modificados con cambio documentado); se mantienen las fichas anteriores, el historial y `techcalc.v101.*`. Se añadió `js/trazabilidad-s.js` a la precarga del service worker (R→S), sin nuevas dependencias y sin redistribuir fuentes históricas. Las nuevas tablas tienen `caption`, cabeceras explícitas, región desplazable accesible por teclado, foco visible y reglas de impresión. **Sólo pruebas estáticas y simuladas**: Chromium devolvió `ERR_BLOCKED_BY_ADMINISTRATOR` tanto a 390 como a 1440 px. No se ha certificado lector de pantalla, instalación PWA real, exportación PDF ni persistencia en dispositivo.

## Alcance no cubierto
Las seis hojas examinadas en S corresponden a problemas concretos: no se revisaron las 216 hojas completas, ni las soluciones de los 153 tipos, ni las 68 fuentes individuales de teoría, ni el contenido y licencias de las 492 entradas históricas. Las 492 comprobaciones de integridad heredadas no certifican contenido o derechos. Se conserva la auditoría del ZIP R.

## Veredicto
**Incremento S listo como versión interna acumulativa**, no como aplicación final. Las tres familias cerradas matemáticamente no implican validación jurídica, literal, de todas las figuras o de todos los modelos físicos. Priorizar en T: confirmar el gráfico de descarga de materiales, revisar resiliencia y terminar problemas adicionales por familia; completar accesibilidad/PWA/impresión en entorno autorizado.
