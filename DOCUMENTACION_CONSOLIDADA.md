# TECHCALC — Documentación consolidada

Fecha: 01/12/2026. La versión de trabajo mantiene 13 bloques, 60 calculadoras y 192 tipos. Los documentos históricos completos siguen disponibles en el commit anterior `b6558d552d0e3e84b8abd3a92f17887dcc3c0d76` y mediante sus identificadores blob. La retirada de documentos Markdown repetitivos **no afecta al código ni al historial local**.

## Uso

- Ejecutar en servidor local con `python3 -m http.server 8080`, o desplegar tras validar HTTPS.
- `npm test` para regresión automatizada Node.js; revisar por separado flujos reales en navegadores.
- Acceso a Bloques, Teoría, Formulario, Calculadoras, Ejercicios, Examen, Favoritos, Historial y Ajustes.
- Exportar copia de seguridad JSON antes de actualizar la instalación.

## Historia documental retirada de raíz

- `CAMBIOS_INCREMENTO_AA.md` (blob `a1473eb8fed1d77ebc3109d0e312e7162535a4f3`)
- `CAMBIOS_INCREMENTO_AB.md` (blob `7472971b9755f7116a3ad7424ef1e4d4bc67e788`)
- `CAMBIOS_INCREMENTO_AC.md` (blob `99c2eacb9d9428c52d91ffbf13336fc9094bdde0`)
- `CAMBIOS_INCREMENTO_AD.md` (blob `e247748ef7320d8070026dbcfa1c3b020d956c0e`)
- `CAMBIOS_INCREMENTO_AE.md` (blob `44cb23d0950e7b1650ae7d6df957311dd5b7cc33`)
- `CAMBIOS_INCREMENTO_D.md` (blob `6afa5021760b2d994e445038c481de2af9ea5f1f`)
- `CAMBIOS_INCREMENTO_E.md` (blob `16aa63d433220efd5f0b58cd8a200c061f9557a7`)
- `CAMBIOS_INCREMENTO_F.md` (blob `c0c419acb84646598ff7d40b7e5c7abea210f74c`)
- `CAMBIOS_INCREMENTO_G.md` (blob `9755305c73f5292a041b9a9b6ef812eaf6775879`)
- `CAMBIOS_INCREMENTO_H.md` (blob `14dfd7faf0b757f3b33627a9b18e316257b60c84`)
- `CAMBIOS_INCREMENTO_I.md` (blob `2a51262d8b40d31f34f08e44073c0a2c274fc2fc`)
- `CAMBIOS_INCREMENTO_J.md` (blob `367ce9a6ac1f6beec9ba8a69ff0f97611a6c756f`)
- `CAMBIOS_INCREMENTO_K.md` (blob `3cf2f50b4223c070ea53c7e469d7f3c602057044`)
- `CAMBIOS_INCREMENTO_L.md` (blob `49a9fde798eadba38965b67824e196490e6f4930`)
- `CAMBIOS_INCREMENTO_M.md` (blob `6cc8ca8cdc4549769f44839e4608f8bdd46e8875`)
- `CAMBIOS_INCREMENTO_N.md` (blob `5d5ec3b50e56e619d5d15f16095211731a7ed103`)
- `CAMBIOS_INCREMENTO_O.md` (blob `a9db063fa766fc74655645cfd22432d7c156e8c9`)
- `CAMBIOS_INCREMENTO_P.md` (blob `950cef49cef819670acb8b2ecc20969ce707a0f5`)
- `CAMBIOS_INCREMENTO_Q.md` (blob `11e771dc62b0ba6e11000cb9e731336838a0b763`)
- `CAMBIOS_INCREMENTO_R.md` (blob `d7f4339261c43e80033f61ff54ee7b1141055995`)
- `CAMBIOS_INCREMENTO_S.md` (blob `a30e45927c471d5cfb7272241db9b200d84981aa`)
- `CAMBIOS_INCREMENTO_T.md` (blob `dfff223b1a29899bf94878b01728d5411a2ed53f`)
- `CAMBIOS_INCREMENTO_U.md` (blob `6933a47bcb3f408116e619abdab716facd25da52`)
- `CAMBIOS_INCREMENTO_V.md` (blob `c39c8ec6235505ba796cc867d4b3d069f266c2af`)
- `CAMBIOS_INCREMENTO_W.md` (blob `c6d2d22c490148b608857156953041d0ec4a895f`)
- `CAMBIOS_INCREMENTO_X.md` (blob `379379f87b8e42a0c250e8057ccfadb636830517`)
- `CAMBIOS_INCREMENTO_Y.md` (blob `a46337b339d48a5f141f1e857098ef61635c8f4d`)
- `CAMBIOS_INCREMENTO_Z.md` (blob `aea39c0adacf44e6d728aeffe734986f11e5b3c8`)
- `CAMBIOS_v1.03.md` (blob `bcf21291498955b7c1ce6bab45f249ef891152ce`)
- `CAMBIOS_v1.07.md` (blob `d669e0f868878c993dbdd181c8c56ef101e46dbb`)
- `CAMBIOS_v1.13.md` (blob `f627dfb4077415b40e6b012bcc2bea0d0e2fa54a`)
- `CAMBIOS_v1.14.md` (blob `06f274742804be2bb0e90adec014e4053c9ead5a`)
- `CAMBIOS_v1.15.md` (blob `a995c0efb3d26aabed29f8cd0dbf1100ddae53ab`)
- `GUIA_PRUEBAS_INCREMENTO_AA.md` (blob `7f20d45d26afa7d91c6c15fae3dd5cc276605a11`)
- `GUIA_PRUEBAS_INCREMENTO_AC.md` (blob `78626be93e483ed2e89f4a19c9f23bbfdfc85443`)
- `GUIA_PRUEBAS_INCREMENTO_AD.md` (blob `e7e532a8ba895494e6e3c5cca4e885894c9c00e1`)
- `GUIA_PRUEBAS_INCREMENTO_D.md` (blob `4084f57f3d27ce4bf9cb2b5c9c5fa4a8055d4507`)
- `GUIA_PRUEBAS_INCREMENTO_F.md` (blob `55a8d19cc70f6e5a6e09c6ead96706b24982381d`)
- `GUIA_PRUEBAS_INCREMENTO_G.md` (blob `9e7e68ae22af15a42808795ff9b5ba37c4a7c1dd`)
- `GUIA_PRUEBAS_INCREMENTO_H.md` (blob `960a472f220bbbe39ab78c05e72785cd03ed3c09`)
- `GUIA_PRUEBAS_INCREMENTO_I.md` (blob `764f00394fae99d4559b43aa9da021e34acbab5a`)
- `GUIA_PRUEBAS_INCREMENTO_J.md` (blob `1091996d4e43f45f83c9c6dba6c0a29fdfec474a`)
- `GUIA_PRUEBAS_INCREMENTO_K.md` (blob `677efbc0e8ea83b6e8de86132957940a99345782`)
- `GUIA_PRUEBAS_INCREMENTO_L.md` (blob `ce0694308ee959456eb93d18a5695d92cebe6ba5`)
- `GUIA_PRUEBAS_INCREMENTO_M.md` (blob `5b898088166f67537fe6a5f98fdfed5a66abc6dc`)
- `GUIA_PRUEBAS_INCREMENTO_N.md` (blob `2889a1ff5b3a8ae85eaa9056248b39c5375449ae`)
- `GUIA_PRUEBAS_INCREMENTO_O.md` (blob `5e2a4d3af23fa1cdeab76744755c441940650f8f`)
- `GUIA_PRUEBAS_INCREMENTO_P.md` (blob `a8720349637bbda6a7b2d7ec571c4e848945b537`)
- `GUIA_PRUEBAS_INCREMENTO_Q.md` (blob `cc69f0d1b4d87878e3a4477b1475c1822ffbc8c2`)
- `GUIA_PRUEBAS_INCREMENTO_R.md` (blob `969a2bf9c02176eaacc614f3cb4ae078057dddb9`)
- `GUIA_PRUEBAS_INCREMENTO_S.md` (blob `f84fb4c9ef35e38d4b26535e99c5450d722312b4`)
- `GUIA_PRUEBAS_INCREMENTO_T.md` (blob `cebbf0a621b281c026a7579fddb033dfd10844f6`)
- `GUIA_PRUEBAS_INCREMENTO_U.md` (blob `fd4a20373adc6f84a095a95fe751871453017494`)
- `GUIA_PRUEBAS_INCREMENTO_V.md` (blob `b87d541107f97ade2c86b0611e96c254b7b3ed5b`)
- `GUIA_PRUEBAS_INCREMENTO_W.md` (blob `c899addef7c16f13be53b9a42e8b9961e54992cd`)
- `GUIA_PRUEBAS_INCREMENTO_X.md` (blob `f78731b31a059a0885cc482d21baaf84eab91431`)
- `GUIA_PRUEBAS_INCREMENTO_Y.md` (blob `64045ffd0879849d47ab2fead8cf2a0a00a89175`)
- `GUIA_PRUEBAS_INCREMENTO_Z.md` (blob `6bc77d9ef9bcb3bb1cf87279fc1d5832553c8e1f`)
- `GUIA_PRUEBAS_USUARIO.md` (blob `ced96bcb5e087326d42e1a4aa553a30155e7346b`)
- `GUIA_PRUEBAS_v1.07.md` (blob `0b8e1e75226fb8d17c3ba0cc6daaf4b6b087d8dc`)
- `GUIA_PRUEBAS_v1.13.md` (blob `7f5d722f0bb3053e3c65bca4aa244be5c9b76855`)
- `GUIA_PRUEBAS_v1.14.md` (blob `e82c8002ae04b46afcdb990956ee28bd703e047e`)
- `REGISTRO_CORRECCIONES_v1.14.md` (blob `11f02123aac9b8cc3dcfe1c9b40202af76c5f6e2`)
- `SIGUIENTE_HITO.md` (blob `33b2d26f459f57d0b7da7fe1265247f169680ca3`)

Se conservan los ficheros CSV/JSON estructurados, evidencias gráficas, pruebas y ficheros binarios en esta etapa para no perder sus formatos o trazabilidad.
