# TECHCALC — Cierre intensivo BA (7 de diciembre de 2026)

## Alcance e invariantes

Versión BA sobre el repositorio JMRB92/TECHCALC. Se conservan 13 bloques de contenido, las 60 herramientas originales, las 192 modalidades de ejercicios anteriores, 2 casos documentales añadidos y la ficha piloto TC-08-014 (195 entradas de banco). No se altera el generador de semillas, los resultados históricos ni las claves de almacenamiento local (\`techcalc.v101.*\`). Se conservan teoría, favoritos, PWA e impresión.

## Etapa 2. Cálculo y resolución académica

- Nuevo intérprete de expresiones docentes \`js/math-expression-check.js\`, sin \`eval\` ni ejecución de código arbitrario. Soporta operaciones, raíces, funciones trigonométricas y mínimos/máximos con validación de dominio.
- Catálogo contrastable \`js/pedagogy-formulas-extended.js\`: despejes y sustituciones específicos de CC, cilindros, Carnot, motores de dos y cuatro tiempos, control, diagramas, aceros, CA, termodinámica y otros bloques.
- Las expresiones propuestas solo se muestran como **fórmulas verificadas** cuando coinciden numéricamente con la regla científica para ese caso. Una expresión inexistente o discrepante se declara pendiente de contraste y no se atribuye como demostración.
- Guías \`js/pedagogy-procedures.js\` para funciones no algebraicas: puertas, mapas de Karnaugh, binario, nudos, diagramas, TTT y secuencias. Se enseña un **algoritmo**, no un despeje ficticio.
- La resolución mantiene datos conocidos, unidades, conversiones, sustitución y resultado. Se reutiliza en impresión y PDF. Los valores calculados están disponibles al motor de pruebas para verificar inversas.
- **Cobertura de los ejemplos oficiales**: 141 pasos observados de 60 herramientas; 99 con fórmula cotejada y 42 con guía de procedimiento, sin casos pendientes en esa muestra. No significa que todas las combinaciones y variantes posibles hayan sido verificadas.
- **Prueba de inversión en conjunto de referencia consistente**: 300 incógnitas ensayadas, 270 reconstruidas, 30 matemáticamente no determinadas con los demás datos según las relaciones implementadas; 0 discrepancias entre las inversas reconstruidas. La falta de determinación no siempre es un defecto: se diferencian relaciones no invertibles de variables insuficientemente acotadas.
- Las 153 modalidades documentales anteriores conservan sus oráculos matemáticos de referencia. No se afirma que todas sus variantes estén plenamente documentadas con desarrollo simbólico.

## Etapa 3. Banco documental: situación y bloqueo

- Banco navegable: 153 modalidades con referencia documental, 39 generadas, 2 fichas adicionales y 1 ficha didáctica original. Las 153 modalidades documentales se agrupan en 44 problemas y sus apartados.
- Localizado inventario \`TECHCALC_inventario_fuentes_492.json\`, con 492 entradas, 326 SHA-256 únicos, 166 duplicados, 226 PDF y 216 páginas de los dos libros escaneados.
- El inventario permite **identificar archivos**, no extraer y validar enunciados, imágenes y soluciones de archivos PDF o DOC.
- **BLOQUEO REAL:** los bytes del ZIP completo no tienen acceso autorizado a la carpeta de trabajo desde la Biblioteca personal. Se solicitó materialización y el proveedor respondió: “This Project file does not have an authorized raw-byte materialization path.”
- No se importaron problemas nuevos de páginas no accesibles, no se distribuyeron PDF privados y **no se certifica que los 492 archivos estén totalmente representados**. Para cerrar esta dependencia se requiere que el ZIP original se adjunte como archivo accesible a la conversación o al repositorio de trabajo con permiso de lectura.

## Etapa 4. Integración, interfaz y publicación

- Se conserva la nueva navegación por nombres de materia, búsqueda de la biblioteca, filtros y ficha \`TC-08-014\`.
- Actualizada la caché PWA a \`techcalc-v115ba-20261207\`, con precarga de los tres módulos matemáticos nuevos y aislamiento de las claves de datos.
- Se ejecutan pruebas automáticas de Node y Chromium para navegación móvil/escritorio, fórmulas, inversas, validación verde/roja, edición, impresión y funcionamiento sin conexión.
- El flujo de CI añade comprobación de sintaxis de todos los módulos docentes. La verificación pública de GitHub Pages debe registrarse por separado: un commit exitoso o un CI verde no garantizan la propagación de Pages.

## Requisitos para declarar cierre académico integral

1. Abrir la copia completa y autorizada del corpus documental.
2. Inventariar cada problema, apartado, figura y solución de las páginas aún no cotejadas, sin confundir archivo, página, problema y modalidad.
3. Completar los despejes de variantes que queden por documentar y probar casos límite con oráculos independientes.
4. Confirmar la versión BA desde GitHub Pages y comprobar el comportamiento sin conexión en una instalación limpia.

**Estado:** cierre funcional BA sujeto a CI; **cierre académico documental integral pendiente por imposibilidad de acceso a originales**. No usar la expresión «todos los ejercicios incorporados» hasta verificar esos archivos.
