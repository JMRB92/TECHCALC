#!/usr/bin/env python3
"""Consolidación reproducible y conservadora de TECHCALC.
Los originales permanecen en el commit previo de Git y en índices de trazabilidad.
No modifica motores, contenido curricular, datos de usuario ni service worker.
"""
from pathlib import Path
import csv
import hashlib
import json
import re
import shutil
import zipfile

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "auditorias"
DATA = OUT / "datos"
OUT.mkdir(exist_ok=True)
DATA.mkdir(exist_ok=True)
# Idempotencia: las siguientes ejecuciones CI no reescriben el manifiesto
# ni generan cambios en el árbol si ya se consolidó esta misma base.
if (OUT/"MANIFIESTO_CONSOLIDACION.json").exists() and (OUT/"AUDITORIAS_HISTORICAS.pdf").exists() and not list(ROOT.glob("INFORME_*.pdf")) and not any(ROOT.glob("auditoria_*")):
    print("Consolidación existente verificada; no hay nuevos informes ni carpetas para trasladar.")
    raise SystemExit(0)
sha256 = lambda p: hashlib.sha256(p.read_bytes()).hexdigest()
original_index = []
def record(p):
    original_index.append({"ruta": p.relative_to(ROOT).as_posix(), "bytes": p.stat().st_size, "sha256": sha256(p)})

# Agrupar informes PDF de incrementos en un PDF con tabla de contenidos.
pdfs = sorted(ROOT.glob("INFORME_*.pdf"))
if pdfs:
    import fitz
    merged = fitz.open()
    toc = []
    pdf_meta = []
    for p in pdfs:
        record(p)
        item = fitz.open(p)
        begin = merged.page_count + 1
        toc.append([1,p.name,begin])
        pdf_meta.append({"origen":p.name,"pagina_inicio":begin,"paginas":item.page_count,"sha256":sha256(p)})
        merged.insert_pdf(item)
        item.close()
    merged.set_toc(toc)
    target=OUT/"AUDITORIAS_HISTORICAS.pdf"
    merged.save(target,garbage=4,deflate=True)
    total=merged.page_count
    merged.close()
    assert fitz.open(target).page_count == total
    (OUT/"INDICE_PDF.json").write_text(json.dumps(pdf_meta,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
    for p in pdfs: p.unlink()

# Reubicar los datos de auditorías sin cambiar ni un byte.
audit_dirs = sorted(p for p in ROOT.iterdir() if p.is_dir() and re.fullmatch(r"auditoria_[A-Za-z0-9]+",p.name))
for old in audit_dirs:
    for p in old.rglob("*"):
        if p.is_file(): record(p)
    shutil.move(str(old),str(DATA/old.name))

# Actualizar referencias de scripts y pruebas que leían esas rutas.
# Se sustituyen tanto literales /auditoria_X como nombres de carpeta en Path().
extensions={".mjs",".js",".py",".html",".json",".yml"}
changed_references=[]
if audit_dirs:
    for folder in (ROOT/"tests",ROOT/"js",ROOT/"tools"):
        if not folder.exists(): continue
        for p in folder.rglob("*"):
            if not p.is_file() or p.suffix not in extensions or p.name=="consolidar_repositorio.py":continue
            try: s=p.read_text(encoding="utf-8")
            except UnicodeDecodeError:continue
            new=s
            for old in audit_dirs:
                name=old.name
                new=re.sub(r"(?<![A-Za-z0-9_])"+re.escape(name)+r"(?=/|['\"])", "auditorias/datos/"+name,new)
            if new!=s:
                p.write_text(new,encoding="utf-8")
                changed_references.append(p.relative_to(ROOT).as_posix())

# ZIP sin pérdidas para informes de texto / CSV / JSON históricos de raíz
# que NO sean consumidos directamente por código o pruebas.
source_files=[p for base in (ROOT/"js",ROOT/"tests",ROOT/"tools") if base.exists()
    for p in base.rglob("*") if p.is_file() and p.suffix in {".js",".mjs",".py",".html"}]
source_text="\n".join(p.read_text(encoding="utf-8",errors="replace") for p in source_files)
candidates=[]
for p in ROOT.iterdir():
    if not p.is_file(): continue
    if p.name.startswith("RESULTADO") and p.suffix in {".log",".txt",".json"}:
        candidates.append(p)
    elif p.name.startswith("INTEGRIDAD_") and p.suffix==".csv":
        candidates.append(p)
    elif p.name.startswith("MANIFIESTO_") and p.suffix==".csv":
        candidates.append(p)
    elif p.name=="SHA256_ARCHIVOS.txt":
        candidates.append(p)
    elif p.name.startswith("COTEJO_CIENTIFICO_") and p.suffix==".csv":
        candidates.append(p)
safe=[]
retained=[]
for p in sorted(candidates):
    # No retirar un dato usado por tests; incluso los ficheros de auditoría
    # deben poder reproducirse sin descomprimir manualmente archivos ZIP.
    if p.name in source_text:
        retained.append(p.name)
    else:
        safe.append(p)
if safe:
    target=OUT/"REGISTROS_HISTORICOS.zip"
    with zipfile.ZipFile(target,"w",compression=zipfile.ZIP_DEFLATED,compresslevel=8) as z:
        for p in safe:
            record(p)
            z.write(p,p.relative_to(ROOT).as_posix())
    with zipfile.ZipFile(target) as z:
        for p in safe:
            assert hashlib.sha256(z.read(p.name)).hexdigest()==sha256(p)
    for p in safe: p.unlink()

# Índice verificable de fuentes conservadas y reubicadas.
index={
    "proceso":"TECHCALC consolidación documental 2026-12-01",
    "archivos_pdf_fusionados":len(pdfs),
    "archivos_registros_archivados":len(safe),
    "archivos_raiz_retenidos_por_pruebas":retained,
    "carpetas_auditoria_reubicadas":[p.name for p in audit_dirs],
    "referencias_codigo_actualizadas":changed_references,
    "archivos_de_origen":[*original_index],
    "notas":"Los archivos individuales originales son recuperables en el historial Git. No certifica modelos ni PWA en dispositivos."
}
(OUT/"MANIFIESTO_CONSOLIDACION.json").write_text(json.dumps(index,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
print(json.dumps({k:v for k,v in index.items() if k!="archivos_de_origen"},ensure_ascii=False))
