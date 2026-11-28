"""Los bancos públicos de autoevaluación son válidos y usan solo LaTeX estándar."""
import re
import sys
from pathlib import Path

import pytest
import yaml

RAIZ = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(RAIZ / "herramientas"))
import autoevaluacion as ae  # noqa: E402

BANCOS = sorted((RAIZ / "autoevaluacion" / "banco").glob("s*.yml"))
# Macros que solo existen en las presentaciones (presentaciones/setup/katex.ts): el sitio no las conoce.
MACROS = [m.replace("\\\\", "\\") for m in re.findall(r"'(\\\\\w+)':", (RAIZ / "presentaciones/setup/katex.ts").read_text())]


def _ejemplo_del_readme() -> dict:
    texto = (RAIZ / "autoevaluacion" / "README.md").read_text(encoding="utf-8")
    return yaml.safe_load(re.search(r"```yaml\n(.*?)```", texto, re.S).group(1))


def test_el_ejemplo_del_readme_es_valido():
    ae.validar(_ejemplo_del_readme(), "s04")


@pytest.mark.parametrize("ruta", BANCOS, ids=lambda p: p.stem)
def test_banco_valido(ruta):
    ae.cargar(ruta.stem)


@pytest.mark.parametrize("ruta", BANCOS, ids=lambda p: p.stem)
def test_sin_macros_de_las_presentaciones(ruta):
    texto = ruta.read_text(encoding="utf-8")
    usadas = [m for m in MACROS if re.search(re.escape(m) + r"(?![A-Za-z])", texto)]
    assert not usadas, f"{ruta.name} usa macros de las presentaciones: {usadas}"


def test_validar_detecta_errores():
    malo = {"titulo": "x", "preguntas": [{"id": "s01-p1", "tipo": "opcion", "enunciado": "¿?", "opciones": [{"texto": "a"}, {"texto": "b"}]}]}
    with pytest.raises(ae.ErrorBanco):
        ae.validar(malo, "s01")
