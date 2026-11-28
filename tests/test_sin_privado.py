"""Nada privado llega a este repositorio público.

Las soluciones, las pruebas ocultas, el banco de quizzes presenciales, los exámenes y las
calificaciones viven en el repositorio privado IA-UNISON/profesores.
"""
import subprocess
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[1]
PROHIBIDOS = ("solucion", "soluciones", "pruebas_ocultas", "calificaciones", "alumnos", "defensas", "clave")
MARCAS = ("BEGIN SOLUTION", "# SOLUCION", "# SOLUCIÓN")


def _archivos() -> list[Path]:
    salida = subprocess.run(["git", "ls-files", "--cached", "--others", "--exclude-standard"],
                            cwd=RAIZ, capture_output=True, text=True, check=True).stdout
    return [RAIZ / f for f in salida.splitlines() if f]


def test_sin_rutas_privadas():
    malos = [str(p.relative_to(RAIZ)) for p in _archivos()
             if any(t in part.lower() for part in p.relative_to(RAIZ).parts for t in PROHIBIDOS)]
    assert not malos, f"Archivos que parecen privados: {malos}"


def test_sin_carpeta_de_quizzes_presenciales():
    assert not (RAIZ / "quizzes").exists(), "Los quizzes presenciales van en IA-UNISON/profesores"


def test_sin_marcas_de_solucion():
    malos = []
    for p in _archivos():
        if p.suffix in {".py", ".md", ".yml", ".ipynb"} and p.name != "test_sin_privado.py" and p.exists():
            texto = p.read_text(encoding="utf-8", errors="ignore")
            if any(m in texto for m in MARCAS):
                malos.append(str(p.relative_to(RAIZ)))
    assert not malos, f"Archivos con marcas de solución: {malos}"
