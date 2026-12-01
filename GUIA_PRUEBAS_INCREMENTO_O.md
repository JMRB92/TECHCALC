# Pruebas reproducibles — Incremento O

Desde la carpeta raíz del ZIP descomprimido:

```bash
node --test tests/*.test.mjs
python tests/browser_incremento_o.py
python tests/browser_incremento_m.py
python tests/browser_incremento_n.py
python tests/browser_incremento_i.py
python tests/browser_incremento_k_real.py
```

La última prueba (`browser_incremento_k_real.py`) intenta acceso a servidor HTTP local; en este entorno ha sido bloqueado (`ERR_BLOCKED_BY_ADMINISTRATOR`), por lo que NO certifica una PWA pública. Los otros ensayos de navegador usan módulos ES cargados en memoria y no acreditan despliegue. Los informes CSV de auditoría técnica no reemplazan la lectura científica integral.

`tests/increment-O-science.test.mjs` verifica 14 variantes base mediante cálculos independientes, las referencias de origen y el estado no literal; la batería global cubre 13 bloques, 60 herramientas y 192 tipos.
