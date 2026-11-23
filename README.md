# TECHCALC v1.13 — Tecnología de Bachillerato

Aplicación educativa web íntegramente en castellano. **13 bloques con herramientas operativas** y un catálogo de **60 calculadoras/herramientas**, de las que 26 son nuevas respecto de v1.07. Las fórmulas se muestran con procedimiento y validaciones. Sin registro ni base de datos; favoritos e historial locales.

## Versión y contenido

- Bloques 1, 2 y 7: lógica básica, combinacional/secuencial y transmisión de movimiento; se conservan de v1.07.
- Bloque 3: circuitos de corriente continua; bloque 4: motores de CC; bloque 5: diagramas de fases; bloque 6: tratamientos térmicos; se conservan de v1.07.
- **Bloque 8**: leyes de gases, cilindros, caudal/potencia, válvulas OR/AND y secuencias espacio-fase.
- **Bloque 9**: tracción elástica, dimensionamiento, Brinell/Vickers/Charpy y curvas σ–ε.
- **Bloque 10**: consumo, caída de tensión, sección teórica y lógica de conmutación.
- **Bloque 11**: bloques, realimentación, Routh (grados 2–3) y error estacionario de escalón.
- **Bloque 12**: primer principio, Carnot, máquina frigorífica y motor 2/4 tiempos.
- **Bloque 13**: senoide, RLC serie, trifásica equilibrada, motor asíncrono y transformador ideal.

El estado de los bloques está **ordenado del 1 al 13** en Inicio, Bloques, Calculadoras, selector rápido, búsqueda, favoritos, historial y optgroups de ejercicios. Los menús de bloques son desplegables.

Las 60 herramientas no abarcan necesariamente todas las variantes de los 127 procedimientos identificados en la planificación. Cada modelo indica sus hipótesis y límites. Hay 12 tipos nuevos de ejercicios variables autocorregibles y se conservan los anteriores.

## Publicación en GitHub Pages

1. Extrae el ZIP completo. Copia su contenido (no una carpeta contenedora) a la raíz del repositorio.
2. Confirma que `index.html`, `manifest.webmanifest`, `sw.js`, `js/`, `css/`, `assets/` están en la raíz.
3. En **Settings → Pages** selecciona rama `main` y carpeta `/ (root)`.
4. Abre la dirección HTTPS del sitio. Tras actualizar desde v1.07, recarga; si el navegador conserva la versión anterior, cierra todas las pestañas del sitio y vuelve a abrirlo o borra la caché del sitio sin eliminar deliberadamente el almacenamiento si quieres conservar tu historial.

Para servir localmente:

```sh
python3 -m http.server 8080
```

Abrir `http://localhost:8080/`. Para las pruebas automáticas con Node.js:

```sh
node --test tests/*.test.mjs
```

## Cómo funciona

- Cada bloque dispone de pestañas **Teoría, Formulario, Calculadoras y Ejercicios**.
- Las calculadoras presentan datos, fórmula, procedimiento, resultados y advertencias; algunas aportan tablas y diagramas SVG.
- Los ejercicios son generados con datos variables y autocorregidos localmente.
- Las funciones **Guardar en historial**, **Favoritos**, **Copiar**, **Exportar respaldo JSON** y **Imprimir → Guardar como PDF** se mantienen.
- PWA con caché de recursos básicos cuando el navegador admite Service Workers.
- El motor utiliza números sin redondeo intermedio. Los decimales finales configurados afectan a los resultados mostrados.

## Límites esenciales

- Instalaciones eléctricas: los cálculos de conductores son **didácticos**, no certificaciones; no sustituyen el REBT ni la intervención profesional.
- Gases: se usan temperaturas en kelvin y presiones absolutas.
- Cilindros: las fuerzas estáticas y el consumo de aire requieren suposiciones de carga, presión y rendimiento explícitas.
- Tracción y dureza: no simular deformación plástica mediante Hooke ni presentar dureza calculada como ensayo certificado.
- Routh: órdenes 2 y 3 regulares; casos singulares requieren métodos adicionales.
- Termodinámica: en primer principio W es positivo si lo efectúa el sistema; Carnot aporta límites ideales.
- CA: RLC **serie ideal**, trifásica **equilibrada**, asíncrono **en modo motor**, sin armónicos/desequilibrios ni motores con curvas reales.

**Fuentes:** se ha utilizado el temario de los dos volúmenes de *Problemas de Tecnología Industrial* aportados por el usuario y las fichas de auditoría. Los ejemplos y enunciados generados de TECHCALC son nuevos y no reproducen literalmente los libros.

Consulta `VALIDACION_Y_LIMITES.md` y `GUIA_PRUEBAS_v1.13.md` para los resultados y pruebas manuales.
