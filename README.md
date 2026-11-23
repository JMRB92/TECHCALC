# TECHCALC v1.14 — Tecnología de Bachillerato

Aplicación web educativa gratuita, sin cuentas ni servidor y **íntegramente en castellano**, diseñada para ordenadores y móviles. Mantiene los 13 bloques originales de los dos volúmenes de *Problemas de Tecnología Industrial* y 60 herramientas de cálculo implementadas.

## Empezar a utilizarla

1. Abre **Inicio** y describe el problema en la búsqueda: «fuerza de un cilindro», «caída de tensión», «Karnaugh», etc.
2. También puedes ir a **Bloques**, desplegar uno de los bloques 1–13 y elegir **Teoría, Formulario, Calculadoras o Ejercicios**.
3. En **Teoría** encontrarás método, temario desplegable, glosario, tabla de magnitudes y unidades, ejemplo guiado, errores frecuentes, preguntas y fuentes.
4. En una calculadora selecciona los datos conocidos y, cuando exista, la incógnita; pulsa **Calcular y explicar**. Lee condiciones y advertencias antes de utilizar el resultado.
5. Para practicar abre **Practicar** desde el bloque: en modo Practicar tienes una pista antes de revelar la solución; modo Aprender muestra la explicación.
6. **Guardados** reúne favoritos e historial. Ajustes permite cambiar tema, precisión visible y exportar/restaurar datos en JSON.

## Publicación en GitHub Pages

1. Descarga `TECHCALC_v1.14_GitHub_Pages.zip` y descomprímelo.
2. Copia **el contenido**, no la carpeta contenedora, a la raíz del repositorio. Deben estar `index.html`, `sw.js`, `manifest.webmanifest`, `js/`, `css/` y `assets/` en la raíz.
3. En Settings → Pages publica `main` y `/ (root)` (o la rama que uses). Abre la URL con HTTPS.
4. Si vienes de v1.13, reemplaza todos los archivos, recarga y verifica que la nueva interfaz muestra **«¿Qué necesitas resolver?»**. Si se conserva la versión anterior, cierra la pestaña, vuelve a abrir y fuerza la actualización de la caché en el navegador.
5. **Antes de actualizar, exporta tus datos** desde Ajustes → Copia de seguridad para prevenir pérdidas ante errores locales o limpieza del sitio.

Para trabajar localmente puedes usar `python3 -m http.server 8080` desde la carpeta descomprimida y abrir `http://localhost:8080`.

## Impresión y PDF

En un resultado válido pulsa **Imprimir / Guardar como PDF** y elige «Guardar como PDF» en el diálogo del navegador. No existe generación de PDF mediante servidor. Los resultados fuera del dominio del modelo no pueden exportarse como soluciones válidas.

## Pruebas

Ejecuta `node --test tests/*.test.mjs` desde la raíz. Se superaron **256 pruebas automatizadas**, y se comprobaron 60 calculadoras y 13 apartados teóricos en Chromium a 390 y 1440 px. La comprobación en tu GitHub Pages sigue pendiente para PWA, caché y generación final de PDF.

## Referencias y límite de uso

Los textos didácticos son síntesis originales basadas en material aportado; no son transcripciones. El expediente de auditoría `AUDITORIA_DE_CONTENIDO_v1.14.md` distingue cobertura implementada, referencias verificadas y brechas pendientes. TECHCALC no sustituye un dimensionamiento profesional ni una comprobación normativa.
