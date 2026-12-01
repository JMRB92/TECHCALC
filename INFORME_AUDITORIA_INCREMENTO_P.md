# TECHCALC v1.15 — Informe crítico de auditoría · Incremento P

**Fecha:** 30/11/2026. **Estado:** incremento técnico acumulativo, NO versión científica ni funcional definitiva. **Publicación:** no realizada.

## Resumen ejecutivo

Se recuperó el ZIP completo del incremento O (377 entradas; integridad ZIP correcta). En origen superó 1.743/1.743 pruebas. El incremento P añade cotejos visuales parciales de **30 tipos de ejercicio**, que pertenecen a **15 familias y ocho hojas PDF diferentes** de los volúmenes I y II de *Problemas de tecnología industrial* (Castaño y Morán, CIM Ediciones). Para cada tipo se registró un dato, fórmula o resultado contrastado con el original, más una segunda comprobación matemática independiente sobre la variante base. Ningún tipo se declara reproducción literal integralmente certificada.

El proyecto conserva sus **13 bloques, 60 calculadoras y 192 tipos de ejercicios**. Los 153 tipos referenciados siguen sujetos a auditoría documental individual completa; 39 son generados y no deben atribuirse al libro. El código mantiene la distinción entre cálculo correcto, datos del original y adaptación didáctica.

## Nuevas comprobaciones científicas (30)

- **Lógica digital (5):** NOT, NOR, NAND, XOR y XNOR. Se han cotejado las tablas lógicas de la hoja PDF 8, volumen I. La aplicación cambia X/Y por A/B y pide los bits en una secuencia compacta.
- **Electrónica y aritmética (5):** BCD 8421, siete segmentos para 9, suma binaria 10001₂+11011₂, sumador total (suma y acarreo); cotejo en hojas PDF 26 y 29, volumen I. Los valores elegidos del sumador constituyen un caso particular y no el enunciado íntegro.
- **Circuitos de corriente continua (12):** cinco resultados de circuito serie, cuatro de paralelo y tres de mixto; cotejo de hojas PDF 37–39, volumen I. Comprobados R, U, I, Q y P con unidades. Cada tipo subdivide un problema más amplio del libro.
- **Motor de corriente continua (6):** balance de potencias, rendimiento eléctrico e industrial, potencia útil y pérdidas de Joule; cotejo de la hoja PDF 44, volumen I. El motor usa η como porcentaje en la salida de TECHCALC y proporción en algunos desarrollos del libro.
- **Poleas (2):** diámetro motriz de 15 cm para 1.500 rpm y diámetro conducido de 15 cm para 675 N·m; cotejo de hoja PDF 10, volumen II. En la segunda relación debe incluirse el rendimiento 0,90 al calcular el par.

**Aclaración decisiva:** revisar una relación numérica o una tabla de una página no demuestra que todos los enunciados, figuras, supuestos, desarrollos y soluciones coincidan. Las 30 revisiones son parciales, con 0 certificaciones literales completas.

## Bibliografía y contenido histórico

Se conservan 68 ejemplos de elaboración didáctica propia de TECHCALC. Las referencias a Castaño y Morán son apoyos temáticos, **no citas textuales exactas**: 0/68 citas literales nuevas certificadas en P. No se asigna ISBN, año o ubicación exacta sin evidencia.

El inventario histórico original comprende **492 entradas**: 226 PDF, 111 DOC, 57 COLLAB, 26 JPG, 25 INI, 24 GIF, 16 ZIP y 7 de otras extensiones. Sus hashes identifican **326 contenidos únicos** y **166 duplicados adicionales** en 105 grupos. Ni poseer una copia ni encontrar metadatos de autor prueba una licencia de redistribución. No se incorpora ningún PDF ni Word original escaneado al ZIP de la aplicación. Las 492 autorizaciones de redistribución siguen no acreditadas.

## Desarrollo y regresión

Se ha integrado `js/trazabilidad-p.js` para mostrar las 30 fichas como paneles accesibles mediante `details/summary`, preservando las fichas anteriores (L, M, N y O). Se ha actualizado la precarga PWA para incluir el módulo P, con simulación del ciclo instalación/activación, eliminación de caché O y navegación sin red. Se mantienen claves de persistencia `techcalc.v101.*`.

Se compararon los 377 archivos de O con el directorio de trabajo: **371 sin cambios y 6 modificados**, sin ausencias; se añadieron manifiestos, pruebas e informe. La ejecución inicial de cambios detectó dos pruebas antiguas que comparaban rígidamente el número de versión N/O; se corrigieron para conservar su comprobación histórica sin bloquear nuevas versiones. Las pruebas nuevas verifican 30 modelos independientes, integridad de manifiestos, accesibilidad estática y PWA simulada.

**Limitación funcional real de P:** los tres intentos de abrir Chromium mediante servidor local, rutas HTTPS interceptadas y archivo local devolvieron `ERR_BLOCKED_BY_ADMINISTRATOR`. Por tanto, no es legítimo afirmar una nueva prueba visual, NVDA/VoiceOver, impresión PDF de la aplicación ni instalación/actualización real de PWA en esta ejecución. Las evidencias de navegador de incrementos anteriores son históricas, no pruebas nuevas de P.

## Riesgos y pendientes prioritarios

1. Acreditar individualmente enunciados completos, diagramas, hipótesis, unidades y desarrollo de los 153 tipos referenciados; no extrapolar los 30 cotejos de P.
2. Revisar científicamente las 216 hojas (no solo indexarlas y rasterizarlas); comprobar los ejercicios adicionales que TECHCALC todavía no utiliza.
3. Verificar los apoyos bibliográficos exactos de los 68 ejemplos y obtener derechos de publicación si procede.
4. Auditar contenido científico y permisos de las 492 entradas del archivo histórico.
5. Ejecutar pruebas de navegador y PWA reales en HTTPS, persistencia histórica y exportación A4 con el software instalado, además de NVDA/VoiceOver.

## Criterio de aceptación

Se tachan únicamente: recuperación e integridad, 30 verificaciones parciales identificadas, pruebas automatizadas, simulaciones de PWA y preservación de archivos. Permanecen abiertas las tareas de certificación documental completa, bibliografía, licencias y validación real de navegador. Recomendación: **continuar con incremento Q, sin publicar la versión definitiva**.
