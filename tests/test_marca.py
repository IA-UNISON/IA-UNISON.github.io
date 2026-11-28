"""Los colores institucionales son los mismos en el sitio y en las presentaciones."""
import re
from pathlib import Path

import pytest

RAIZ = Path(__file__).resolve().parents[1]
# Paleta institucional de la Universidad de Sonora (la misma de ml-unison)
PALETA = {
    "azul": "#24398A", "dorado": "#E1B73D", "ambar": "#EBA93B", "rojo": "#D5433C", "verde": "#5CA847",
    "cafe": "#946721", "azul-marino": "#20305A", "azul-medio": "#496EA5", "azul-claro": "#8DA3C9",
    "azul-tenue": "#C0CEE3", "gris": "#C5C5C5", "gris-claro": "#F1F1F1",
}
OFICIALES = {v.upper() for v in PALETA.values()}
INSTITUCIONALES = {"azul", "marino", "azul-medio", "azul-claro", "azul-tenue", "dorado", "rojo", "verde"}
HOJAS = [RAIZ / "sitio/src/estilos/global.css", RAIZ / "presentaciones/styles/tema.css"]
MOTIVOS = [RAIZ / "presentaciones/components/MotivoGrafo.vue", RAIZ / "sitio/src/components/MotivoGrafo.astro"]


@pytest.mark.parametrize("hoja", HOJAS, ids=lambda p: p.parent.parent.name)
def test_css_usa_colores_oficiales(hoja):
    variables = dict(re.findall(r"--([\w-]+):\s*(#[0-9A-Fa-f]{6})", hoja.read_text(encoding="utf-8")))
    revisadas = INSTITUCIONALES & variables.keys()
    assert revisadas, f"{hoja.name} no define colores institucionales"
    for nombre in revisadas:
        assert variables[nombre].upper() in OFICIALES, f"{hoja.name}: --{nombre} = {variables[nombre]} no es un color oficial"


@pytest.mark.parametrize("archivo", MOTIVOS, ids=lambda p: p.name)
def test_motivo_usa_colores_oficiales(archivo):
    for color in re.findall(r"#[0-9A-Fa-f]{6}", archivo.read_text(encoding="utf-8")):
        assert color.upper() in OFICIALES, f"{archivo.name}: {color} no es un color oficial"
