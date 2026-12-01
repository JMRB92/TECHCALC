# TECHCALC — Auditoría consolidada

Fecha: 01/12/2026. **Revisión documental y estática**, no certificación total ni batería de pruebas reejecutada.

## Situación contrastada

El árbol de GitHub anterior contiene 646 archivos, incluyendo 59 módulos JavaScript, 165 elementos de tests, 13 bloques, 60 calculadoras y 192 tipos según la última evidencia documental. El último informe afirma 2.531/2.531 pruebas Node aprobadas y revisión Chromium a 390/1440 px. Estas pruebas son **históricas**, no verificadas en esta consolidación. La prueba HTTPS/PWA en dispositivo y accesibilidad NVDA/VoiceOver siguen pendientes.

La cobertura científica y documental sigue parcial: 288/399 actuaciones (72,2 %) y 2/9 tareas maestras; cotejo integral pendiente de 153 tipos, 216 hojas, 68 ejemplos y derechos de 492 entradas históricas. Las fuentes escaneadas originales no están actualmente disponibles para cotejo nuevo. No se declaran completos los apartados pendientes.

## Revisión estática

- `index.html`: carga stylesheet y único módulo `js/app.js`; rutas locales y manifest.
- `js/app.js`: importa catálogo, cálculos, ejercicios, examen, impresión, presentación, herramientas de cotejo y almacenamiento.
- `js/storage.js`: utiliza prefijo estable `techcalc.v101.`, validación estricta de importación y protección contra sobrescritura de colecciones corruptas.
- `sw.js`: manifiesto de precaché de los módulos usados, separación por ámbito y eliminación selectiva de cachés TECHCALC; pendiente validación de instalación real.
- `package.json`: `npm test` ejecuta `node --test tests/*.test.mjs`; **no se ejecutó en este entorno GitHub remoto**.
- **Riesgos pendientes**: comportamiento real navegador/dispositivo, persistencia tras actualización de dominio, resultados matemáticos aún no contrastados con libros originales y permisos de terceros. No confundir existencia de tests con ejecución reciente.

## Documentos auditados retirados del árbol activo

Los documentos históricos completos permanecen recuperables en el historial Git anterior a esta limpieza, commit `b6558d552d0e3e84b8abd3a92f17887dcc3c0d76`. Se retiran solo los múltiples informes Markdown de versiones, no los datos científicos CSV, JSON, PDF o pruebas.

- `AUDITORIA_DE_CONTENIDO_v1.14.md` (blob `c2cb1f2f8fa858e19aa23e68363069178593b8f8`)
- `CIERRE_CIENTIFICO_B3_B13.md` (blob `3a7bd1501953ffd7bd4cfb49920338ba3b92c0cc`)
- `COTEJO_CIENTIFICO_B1_B2.md` (blob `07f210dd8fc735e3655001bff27a46108dc2066d`)
- `FUENTES_ORIGINALES_COTEJO_AB.md` (blob `f5a27bd471deb027258bf723526f645e54ce3ce1`)
- `INFORME_AUDITORIA_INCREMENTO_AA.md` (blob `9dd5d97e7946fd8e22648829e8b3e56c36deb3fa`)
- `INFORME_AUDITORIA_INCREMENTO_AB.md` (blob `5ce3a985d708ad4b07740d262b710bd61cbe6eaf`)
- `INFORME_AUDITORIA_INCREMENTO_AC.md` (blob `bde9b5417c12c3b06ba10f5726165b75fef66d34`)
- `INFORME_AUDITORIA_INCREMENTO_AD.md` (blob `93272bb0d57da47a7a1d27ac21751aa84983b774`)
- `INFORME_AUDITORIA_INCREMENTO_AE.md` (blob `15f604bce459ede2fc9cc4dd94a87133be0b2835`)
- `INFORME_AUDITORIA_INCREMENTO_B.md` (blob `9f9cdb20443c7d8e84d9813186c34686c6cb50a3`)
- `INFORME_AUDITORIA_INCREMENTO_C.md` (blob `bfa2b5eb9a91f0598b01b7f7aba38538d7773f94`)
- `INFORME_AUDITORIA_INCREMENTO_D.md` (blob `5ded83f8cab311646dad646f433d35084308e025`)
- `INFORME_AUDITORIA_INCREMENTO_E.md` (blob `dbb60d367d8a5967bb08d2531e8851743c016bf7`)
- `INFORME_AUDITORIA_INCREMENTO_F.md` (blob `6f2ba82be234b612cbb1ffb9591871d90bbcb024`)
- `INFORME_AUDITORIA_INCREMENTO_G.md` (blob `e1179588ba08ff49b8a6066cc57ef14a7bcb67eb`)
- `INFORME_AUDITORIA_INCREMENTO_H.md` (blob `2341beb33503f5c07d9e1afcad35bf14a514213c`)
- `INFORME_AUDITORIA_INCREMENTO_I.md` (blob `525ffec7afcffa8876e782fe4d0bb9fc0329ac3b`)
- `INFORME_AUDITORIA_INCREMENTO_J.md` (blob `2de425435843c62e4a2ba7c3f65e7125970277c0`)
- `INFORME_AUDITORIA_INCREMENTO_K.md` (blob `b7924cd9257fd5684720a9f01f5b70256b90bd63`)
- `INFORME_AUDITORIA_INCREMENTO_L.md` (blob `433c5f3d38ac69aff6da26fade72957cfe127890`)
- `INFORME_AUDITORIA_INCREMENTO_M.md` (blob `05808a0ff1e655a22a139893d174c9f2ef2247e6`)
- `INFORME_AUDITORIA_INCREMENTO_N.md` (blob `4beeae775e398d6303eb16eac08cacf2c49a5f3c`)
- `INFORME_AUDITORIA_INCREMENTO_O.md` (blob `e7a25e768240703aa342512a9866f03df8e884e7`)
- `INFORME_AUDITORIA_INCREMENTO_P.md` (blob `a88c1600ca17c0af004e60c47adf8b0ae308235a`)
- `INFORME_AUDITORIA_INCREMENTO_Q.md` (blob `367200d9a05f8e567db452cac352fb0d946252fb`)
- `INFORME_AUDITORIA_INCREMENTO_R.md` (blob `4573743d880cba3497b04d531e1d139fe7c1af75`)
- `INFORME_AUDITORIA_INCREMENTO_S.md` (blob `4d1d7ae38209928b0e1656ade9d9db5df9529bb0`)
- `INFORME_AUDITORIA_INCREMENTO_T.md` (blob `b3d655582bf4395f83ba9c25270d342a34636995`)
- `INFORME_AUDITORIA_INCREMENTO_U.md` (blob `308ef8cca14794ccc78676c85633a27d2b722fc1`)
- `INFORME_AUDITORIA_INCREMENTO_V.md` (blob `dda2b92bce66c2e0558eabf75d1b8162b9982d3f`)
- `INFORME_AUDITORIA_INCREMENTO_W.md` (blob `dcf7df9a4afe7102233a02475ea0b8d2e5540018`)
- `INFORME_AUDITORIA_INCREMENTO_X.md` (blob `a3a231be58575815d2a18b49b327321fb1510250`)
- `INFORME_AUDITORIA_INCREMENTO_Y.md` (blob `0427eef2506e68ef0bb75fcf9a9fd4ce78f26810`)
- `INFORME_AUDITORIA_INCREMENTO_Z.md` (blob `ca7429f23463196dae3168928063d46c913f5903`)
- `INFORME_CIERRE_CIENTIFICO_B1_B2.md` (blob `5e3fa7a91313220328d3c11c185144a884d85d4e`)
- `INFORME_CIERRE_CONSOLIDADO.md` (blob `9039ce88769d2466d1ded6555e960e8645ecd0d4`)
- `INFORME_CIERRE_ENTREGA.md` (blob `8cc173867a67975864bd92aa95330e40294c6e34`)
- `INFORME_MINIMO_CIERRE_FOCALIZADO_B3_B13.md` (blob `4903b96903bec55a24faaabea9c0106875a250ad`)
- `VALIDACION_Y_LIMITES.md` (blob `25505ea084d056e7070ac96a4490d55a1d1dc536`)

## Veredicto

**Apta para revisión funcional pilotada, no certificada como versión definitiva.** La limpieza documental no altera motor, almacenamiento ni funciones visibles. Para certificar son necesarias pruebas reales y cotejo de fuentes.
