# Registro secuencial de correcciones v1.14

Cada incidencia se corrigió y se verificó con las pruebas indicadas antes de avanzar a la siguiente. El registro es acumulativo sobre v1.13.

## Paso 01. E-01

- **Problema:** Vickers pedía el diámetro de bola de Brinell oculto
- **Corrección:** Corregido: solo se lee D en Brinell; Vickers calcula sin ese campo.
- **Comprobación:** Prueba automatizada audit-fixes y navegador.

## Paso 02. E-02

- **Problema:** Hooke daba un resultado válido sobre el límite elástico
- **Corrección:** Corregido: estado no válido y proyección etiquetada; se bloquean guardar, copiar e imprimir.
- **Comprobación:** Prueba matemática y recorrido de tracción 1000 kN.

## Paso 03. E-03

- **Problema:** Favoritos e historial sin acceso móvil
- **Corrección:** Corregido: sección Guardados accesible en navegación inferior.
- **Comprobación:** Chromium 390 px: navegación a Guardados.

## Paso 04. E-04

- **Problema:** Práctica abierta desde un bloque sin contexto
- **Corrección:** Corregido: enlace #ejercicios/N y selector filtrado al bloque N.
- **Comprobación:** Chromium: Bloque 3 y familia correspondiente.

## Paso 05. E-05

- **Problema:** Acordeón se cerraba tras guardar favorito
- **Corrección:** Corregido: se conserva el estado de cada bloque abierto.
- **Comprobación:** Chromium escritorio y móvil tras pulsar estrella.

## Paso 06. E-06

- **Problema:** Errores lejos del campo problemático
- **Corrección:** Corregido: resumen de validación, identificación y enfoque del campo cuando se detecta.
- **Comprobación:** Pruebas de UI; en errores ambiguos se enfoca el resumen.

## Paso 07. E-07

- **Problema:** Impresión con identificadores internos
- **Corrección:** Corregido: nombres visibles en castellano, unidades, fórmula, pasos y limitaciones; acción denominada Imprimir / Guardar como PDF.
- **Comprobación:** Pruebas del generador de ficha y contenido DOM en Chromium.

## Paso 08. E-08

- **Problema:** Guardado afirmado aun si localStorage falla
- **Corrección:** Corregido: solo se comunica éxito tras escritura correcta; importación validada con intento de reversión.
- **Comprobación:** Revisión de control de retorno y pruebas de almacenamiento.

## Paso 09. E-09

- **Problema:** Recientes e historial se ordenaban por bloque
- **Corrección:** Corregido: recientes en orden de uso, historial por fecha descendente.
- **Comprobación:** Pruebas de estados y revisión del código.

## Paso 10. E-10

- **Problema:** Buscador perdía la consulta y no cubría teoría
- **Corrección:** Corregido: conserva texto, normaliza tildes e incorpora conceptos, fórmulas y glosarios del bloque.
- **Comprobación:** Chromium: búsqueda de Routh conservada.

## Paso 11. E-11

- **Problema:** Decimales de resultado y procedimiento inconsistentes
- **Corrección:** Aclarado y normalizado: decimales configurables para resultado principal; cálculo interno exacto; pasos pueden mostrar más cifras. Notación científica evita mostrar cero falso.
- **Comprobación:** Pruebas específicas de formato y ajustes.

## Paso 12. E-12

- **Problema:** Práctica revelaba respuesta al primer fallo
- **Corrección:** Corregido: Practicar ofrece pista y segundo intento; Aprender revela solución explicada.
- **Comprobación:** Pruebas de autocorrección con reveal=false.

## Reestructuración editorial posterior a las correcciones

Se incorporaron 13 itinerarios de aprendizaje, 52 conceptos de glosario, 13 preguntas de comprensión, referencias documentales y búsqueda de teoría. La auditoría posterior se resume en `AUDITORIA_DE_CONTENIDO_v1.14.md`.

## Resultado global

256 tests Node.js: 256 correctos, 0 fallos; Chromium 1440 px y 390 px con recorridos y 60 calculadoras. Las pruebas PWA en dominio real continúan pendientes.
