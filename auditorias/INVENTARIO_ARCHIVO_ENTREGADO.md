# Fuente ZIP incorporada a la biblioteca local — 01/12/2026

**Archivo recibido del usuario:** `++EJERCICIOS-20261201T214819Z-1-001.zip`

**SHA-256 del archivo comprimido:** `8ce6ac75e965f5e5a67aae8dbdd21a948fb7a0daa77404429b1858ce645f56a1`

## Inventario real verificado

- **492 archivos**, 396.011.912 bytes descomprimidos; 343.664.213 bytes de archivo ZIP.
- **326 contenidos distintos por SHA-256**, **166 copias exactas** (mismo SHA-256).
- **226 PDF** con **5.027 páginas en total** y sin errores de apertura en PyMuPDF.
- **111 DOC**, **57 COLLAB**, **26 JPG**, **24 GIF**, **25 INI**, **16 ZIP**, **2 TXT**, **1 RAR**, **1 HTM**, **1 XML**, **1 LNK** y **1 MSI**.
- Los dos ficheros `Libro Ejercicios repaso volumen1.pdf` (92 páginas) y `Libro Ejercicios repaso volumen2.pdf` (124 páginas) están efectivamente incluidos y suman **216 páginas escaneadas sin texto extraíble**. Sus diagramas requieren inspección visual; no se ha aplicado OCR ni se han convertido a problemas interactivos por su sola presencia.
- Se incluyen también materiales de selectividad/EBAU, oposiciones, Andalucía, electrónica digital, teoría y grabaciones de clases. Algunas páginas contienen información de terceros que exige revisión antes de reproducirla públicamente.

## Incorporación a TECHCALC

La nueva pantalla **Biblioteca** (ruta `#biblioteca`) importa el ZIP original directamente en el navegador mediante File API. El índice ZIP completo se obtiene sin descomprimirlo íntegramente en memoria. Una transacción de IndexedDB guarda los datos cuando hay cuota disponible. Cada extracción comprueba tamaño y **CRC32**; PDF e imágenes se muestran en TECHCALC y otros archivos quedan disponibles como descarga local. El módulo permite consultar los ZIP internos compatibles, y no ejecuta archivos `.msi` ni `.lnk`.

La búsqueda por carpeta, formato o bloque sugerido **no acredita** que un archivo concreto pertenezca a ese bloque; la inferencia utiliza únicamente el nombre. Los vínculos de los 13 bloques llevan a esa biblioteca. Los documentos se conservan en su idioma y formato original: **no se crean falsas soluciones ni se mezclan automáticamente con las 192 familias autocorregibles**.

La carga de un ZIP es una acción local del usuario. **Los 328 MiB originales no se han subido al repositorio GitHub público** ni se han incorporado a la PWA de distribución. Esto preserva la privacidad del usuario y evita publicar material ajeno sin derechos acreditados. La biblioteca local puede borrarse sin borrar el historial ni los favoritos.

## Límites aún abiertos

- La existencia de los originales **desbloquea la consulta**, pero **no certifica** sus 216 páginas, 5.027 páginas PDF o todas las soluciones científicas. La auditoría literal y las familias autocorregibles requieren interpretación y contraste por ejercicios.
- Sin licencia acreditada de los materiales ajenos, no publicar sus bytes en GitHub Pages ni ofrecer copias públicas.
- Los archivos RAR, DOC y formatos no visualizables se descargan; la aplicación no promete renderizarlos sin software compatible.
- La persistencia del ZIP depende de la cuota de IndexedDB disponible en el dispositivo. Si falla, el ZIP se mantiene durante la sesión y el usuario debe conservar el archivo original.

No altera los 13 bloques, 60 calculadoras, 192 tipos, claves de historial ni datos personales de TECHCALC.

## Prueba real de los 492 archivos (sin reconstruir contenido)

Se ejecutó directamente el módulo `js/archive-local.js` contra el ZIP original de 343.664.213 bytes utilizando `openAsBlob` (lectura perezosa sin copiar todo el ZIP a RAM):

- `inspectZip`: **492/492 entradas** reconocidas, sin rutas ni métodos ZIP rechazados.
- `readArchiveEntry`: **492/492 descompresiones y CRC32 correctos**; 396.011.912 bytes recuperados.
- **Ambos libros originales**: SHA-256 del documento extraído coincide con el inventario; cobertura de bloques 1–6 y 7–13 respectivamente.
- Las pruebas GitHub Actions en Chromium confirman la importación, persistencia IndexedDB, búsqueda, vista previa y conservación del historial para un ZIP real sintético de 4 archivos en móvil y escritorio. El acceso al servidor local de Chromium de este contenedor está bloqueado por la infraestructura, por lo que **no se atribuye una prueba de IndexedDB de 328 MiB en navegador real**; sigue dependiendo de cuota del dispositivo.

Esto valida la lectura íntegra del ZIP y su integridad de transporte, **no** el contenido científico de cada página o los permisos de reutilización.
