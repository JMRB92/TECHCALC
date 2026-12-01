# TECHCALC v1.15 — Incremento R

## Dictamen técnico
ZIP Q recuperado y verificado (413 archivos); regresión inicial 1.855/1.855. Se añaden 35 verificaciones puntuales de semilla 0 con oráculos independientes Python en siete hojas del volumen II: 9, 10, 18, 31, 32, 48, 52. Los resultados coinciden con la app. Sin certificaciones literales completas nuevas.

## Hallazgos científicos
- Poleas: distinguir 0,15 m del diámetro expresado como 15 cm en el campo respuesta.
- Planetarios: con Z_corona=42, Z_solar=21, Z_sat=12 la geometría estándar exigiría 45 dientes; la fórmula de Willis se usa idealmente.
- Neumática: 8 bar manométricos ≈ 9 bar absolutos para conversión de aire. La potencia ηpQ del libro ≈3,20442 W no descuenta de nuevo el trabajo del muelle; una potencia neta mecánica ≈2,92109 W corresponde a otro modelo.
- Tracción: F proporcional = 89 MPa · sección; el coeficiente 1,8 aparece en otro apartado y no puede aplicarse automáticamente. El valor de resiliencia triangular simplificada corresponde a una extrapolación lineal ideal por encima de σ_0,2=118,5 MPa.

## Integridad
- Q: 413/413 archivos preservados, con solo ocho archivos antiguos modificados por razones identificadas, sin borrar ninguno.
- Estructura: 13 bloques, 60 calculadoras, 192 tipos y claves de almacenamiento intactos.
- Histórico 492/492: contenido SHA-256 y tamaño coinciden con inventario Q. No valida licencias ni contenido científico.
- Bibliografía 68 ejemplos: referencia temática, no se imputa cita exacta del libro a los ejemplos originales de TECHCALC.

## Pruebas
- Regresión R en desarrollo: 1.897/1.897; 0 fallos.
- Chromium a 390 y 1440 px: `ERR_BLOCKED_BY_ADMINISTRATOR`, no hubo inspección visual real de R.
- PWA: migración de caché Q→R y recursos precargados verificados en pruebas simuladas. El despliegue HTTPS, lectores de pantalla y PDF real siguen abiertos.

## Riesgos pendientes
Certificar enunciado/figuras/hipótesis/solución completa de 153 tipos, leer científicamente las 216 hojas completas, cotejar citas de 68 ejemplos, analizar derechos de 492 archivos, probar navegadores reales y persistencia/impresión.

**Estado:** incremento acumulativo de desarrollo; no publicar. **Siguiente paso:** incremento S, priorizando cierre de problemas completos.
