"""Genera docs/data/curso.js con el catálogo de cuadernos de la web del curso.

Uso (desde cualquier sitio):  python scripts/generar_catalogo.py

- La estructura del curso (orden de bloques y puntos de control con laboratorios
  y proyectos intercalados) se define en ESTRUCTURA.
- Los títulos se leen del primer encabezado de cada cuaderno.
- Un cuaderno se marca automáticamente como "ML4legos" cuando alguna celda de
  código instala o importa la librería ML4legos.
- Los nombres de archivo del repositorio están en Unicode NFD (acentos
  descompuestos): aquí se comparan en NFC, pero los enlaces usan el nombre real.
"""
import fnmatch, json, os, re, unicodedata
from urllib.parse import quote

REPO = "jmsocuellamos/Curso_ML4legos"
RAMA = "main"
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# Dificultad de cada cuaderno, de 1 (muy fácil) a 5 (muy difícil), por su código.
# Los que no aparezcan se muestran como "dificultad por definir".
DIFICULTAD = {
    "A-01": 1,
    "A-02": 1,
    "B-01": 1,
    "B-02": 2,
    "B-03": 1,
    "C-01": 2,
    "C-03": 3,
    "C-04": 2,
    "C-05": 3,
    "C-06": 2,
    "C-07": 3,
    "C-08": 3,
    "D-01": 2,
    "D-02": 2,
    "D-03": 2,
    "D-04": 3,
    "D-05": 2,
    "D-06": 2,
    "D-07": 2,
    "D-08": 3,
    "D-09": 3,
    "D-10": 3,
    "E-01": 3,
    "E-02": 3,
    "E-03": 3,
    "F-01": 3,
    "F-02": 3,
    "F-03": 3,
    "F-04": 3,
    "F-05": 3,
}

# tipo "bloque": cuadernos del temario (cuentan para el progreso).
# tipo "laboratorio" / "proyecto": puntos de control. Se desbloquean al terminar
# los bloques anteriores y se superan completando al menos `requiere` elementos.
# Cuadernos que siguen en el repositorio pero no se muestran en la web (por código).
# C-02: su contenido está incluido en la sección final del C-01.
EXCLUIR = {"C-02"}

ESTRUCTURA = [
    dict(id="b1", corto="Fundamentos", tipo="bloque", numero=1, carpeta="Bloque 01*", icono="sigma", color="indigo",
         titulo="Fundamentos de matemáticas y aprendizaje automático",
         resumen="Las bases matemáticas y conceptuales que necesitas antes de entrenar modelos."),
    dict(id="b2", corto="ML4legos", tipo="bloque", numero=2, carpeta="Bloque 02*", icono="blocks", color="sky",
         titulo="Introducción a ML4legos",
         resumen="Primeros pasos con el ecosistema de Python para machine learning."),
    dict(id="b3", corto="No supervisado", tipo="bloque", numero=3, carpeta="Bloque 03*", icono="chart-scatter", color="teal",
         titulo="Aprendizaje no supervisado",
         resumen="Reducción de la dimensión (PCA, MDS) y modelos de agrupación."),
    dict(id="lab-ns", corto="No supervisado", tipo="laboratorio", carpeta="Laboratorios de casos prácticos/Aprendizaje no supervisado",
         patron="LAB0[1-5]*", requiere=1, icono="flask-conical", color="amber",
         titulo="Laboratorio de aprendizaje no supervisado",
         resumen="Aplica lo aprendido a un caso real. Elige y completa al menos un laboratorio."),
    dict(id="b4", corto="Supervisado inicial", tipo="bloque", numero=4, carpeta="Bloque 04*", icono="target", color="green",
         titulo="Aprendizaje supervisado inicial",
         resumen="Modelos clásicos de clasificación: de la regresión logística a los árboles."),
    dict(id="b5", corto="Supervisado avanzado", tipo="bloque", numero=5, carpeta="Bloque 05*", icono="trees", color="lime",
         titulo="Aprendizaje supervisado avanzado",
         resumen="Métodos de ensamblado: bosques aleatorios, boosting y detección de anomalías."),
    dict(id="lab-s", corto="Supervisado", tipo="laboratorio", carpeta="Laboratorios de casos prácticos/Aprendizaje supervisado",
         patron="AS_*", requiere=1, icono="flask-conical", color="amber",
         titulo="Laboratorio de aprendizaje supervisado",
         resumen="Construye, compara y despliega un clasificador. Elige y completa al menos un caso."),
    dict(id="b6", corto="Ética y despliegue", tipo="bloque", numero=6, carpeta="Bloque 06*", icono="rocket", color="pink",
         titulo="Complementos: ética y despliegue",
         resumen="IA responsable y cómo poner tus modelos en producción con Streamlit, Gradio y Dash.",
         recursos=[("Bloque 06*", "streamlit_colab_ngrok*"),
                   ("Laboratorios de casos prácticos/Aprendizaje no supervisado", "LAB06*")]),
    dict(id="proy", corto="Core Analytics", tipo="proyecto", carpeta="Proyectos Core analytics", patron="*.csv", requiere=1,
         dosier="*.ipynb", recursos=[("Proyectos Core analytics", "*.ipynb"), ("Proyectos Core analytics", "*.docx")],
         icono="trophy", color="rose",
         titulo="Proyecto final: Core Analytics",
         resumen="Resuelve un encargo de cliente de principio a fin. Cada brick es un encargo del dosier, con su banco de datos."),
]


def nfc(s):
    return unicodedata.normalize("NFC", s)


# Índice de todos los archivos: ruta NFC -> ruta real (NFD) relativa a la raíz
ARCHIVOS = {}
for base, dirs, files in os.walk(RAIZ):
    dirs[:] = [d for d in dirs if not d.startswith(".") and d not in ("docs", "scripts")]
    for f in files:
        rel = os.path.relpath(os.path.join(base, f), RAIZ)
        ARCHIVOS[nfc(rel)] = rel


def buscar(carpeta, patron):
    """Archivos que casan con carpeta/patron (comparando en NFC), sin entrar en subcarpetas."""
    patron_completo = nfc(carpeta) + "/" + nfc(patron)
    return sorted((real for n, real in ARCHIVOS.items()
                   if fnmatch.fnmatch(n, patron_completo)
                   and n.count("/") == patron_completo.count("/")), key=nfc)


def leer(ruta):
    try:
        return json.load(open(os.path.join(RAIZ, ruta), encoding="utf-8"))
    except Exception:
        return None


def titulo_de(nb):
    for c in (nb or {}).get("cells", []):
        if c.get("cell_type") == "markdown":
            for linea in "".join(c["source"]).splitlines():
                if linea.strip().startswith("#"):
                    t = re.sub(r"<[^>]+>", "", linea).strip("# *").strip()
                    t = re.sub(r"\s+", " ", t)
                    if t:
                        return t
    return None


def usa_ml4legos(nb):
    for c in (nb or {}).get("cells", []):
        if c.get("cell_type") == "code" and re.search(r"(pip install|import|from)\s+.*ml4legos",
                                                       "".join(c["source"]), re.I):
            return True
    return False


def codigo_de(nombre):
    m = re.match(r"([A-Z]+)[-_ ]?(\d+)", nombre)
    if m:
        return f"{m.group(1)}-{m.group(2)}"
    return re.split(r"[_\W]+", nombre)[0].upper()


def item(ruta, tipo):
    nombre = nfc(os.path.basename(ruta))
    cod = codigo_de(nombre)
    nb = leer(ruta)
    url = quote(ruta)
    return dict(
        id=cod.lower(), codigo=cod, tipo=tipo,
        titulo=titulo_de(nb) or ("Dosier de encargos (documento Word)" if nombre.endswith(".docx")
                                  else nombre.rsplit(".", 1)[0]),
        archivo=nfc(ruta),
        colab=f"https://colab.research.google.com/github/{REPO}/blob/{RAMA}/{url}" if nb else None,
        github=f"https://github.com/{REPO}/blob/{RAMA}/{url}",
        ml4legos=usa_ml4legos(nb),
        dificultad=DIFICULTAD.get(cod),
        sin_extension=not ruta.endswith(".ipynb"),
    )


def encargos(ruta_dosier):
    """Nombre de cada encargo según el índice del dosier: {archivo.csv: (código, título)}."""
    nb = leer(ruta_dosier) or {}
    texto = "".join("".join(c["source"]) for c in nb.get("cells", []) if c.get("cell_type") == "markdown")
    return {m.group(3): (m.group(1), m.group(2).strip()) for m in
            re.finditer(r"\[([A-Z]*-?\d+) · ([^\]]+)\]\([^)]*\) · `([^`]+\.csv)`", texto)}


def item_csv(ruta, nombres):
    nombre = nfc(os.path.basename(ruta))
    cod, titulo = nombres.get(nombre, (nombre.split("_")[0], nombre.rsplit(".", 1)[0]))
    url = quote(ruta)
    return dict(id=cod.lower(), codigo=cod, tipo="proyecto", titulo=titulo, archivo=nfc(ruta),
                colab=None, github=f"https://github.com/{REPO}/blob/{RAMA}/{url}",
                ml4legos=False, dificultad=DIFICULTAD.get(cod), sin_extension=False)


secciones = []
for s in ESTRUCTURA:
    s = dict(s)
    recursos = [p for c, pat in s.pop("recursos", []) for p in buscar(c, pat)]
    s_carpeta = s.pop("carpeta")
    rutas = [p for p in buscar(s_carpeta, s.pop("patron", "*"))
             if p not in recursos and (p.endswith((".ipynb", ".csv")) or leer(p))
             and codigo_de(p.rsplit("/", 1)[-1]) not in EXCLUIR]
    s["carpeta_url"] = (f"https://github.com/{REPO}/tree/{RAMA}/" + quote(rutas[0].rsplit("/", 1)[0])
                        if rutas and s["tipo"] != "bloque" else None)
    tipo_item = {"bloque": "cuaderno", "laboratorio": "laboratorio", "proyecto": "proyecto"}[s["tipo"]]
    dosier = s.pop("dosier", None)
    if dosier:  # proyecto: un brick por encargo (CSV) del dosier
        nombres = encargos(buscar(s_carpeta, dosier)[0])
        s["items"] = [item_csv(p, nombres) for p in rutas]
    else:
        s["items"] = [item(p, tipo_item) for p in rutas]
    s["recursos"] = [item(p, "recurso") for p in recursos]
    secciones.append(s)

salida = os.path.join(RAIZ, "docs", "data", "curso.js")
os.makedirs(os.path.dirname(salida), exist_ok=True)
with open(salida, "w", encoding="utf-8") as f:
    f.write("// Archivo generado por scripts/generar_catalogo.py: no editar a mano.\n")
    f.write("window.CURSO = ")
    json.dump(dict(titulo="Machine Learning con ML4legos", curso="2026-2027", repo=REPO,
                   secciones=secciones), f, ensure_ascii=False, indent=1)
    f.write(";\n")
total = sum(len(s["items"]) for s in secciones if s["tipo"] == "bloque")
print(f"Generado {os.path.relpath(salida, RAIZ)}: {total} cuadernos, "
      f"{sum(len(s['items']) for s in secciones if s['tipo'] != 'bloque')} laboratorios/proyectos")
