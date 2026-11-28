"""Valida los bancos públicos de autoevaluación (autoevaluacion/banco/sNN.yml).

Uso:
    uv run python herramientas/autoevaluacion.py            # todos los bancos
    uv run python herramientas/autoevaluacion.py s04 s05    # algunos
"""

from __future__ import annotations

import sys
from pathlib import Path

import yaml

RAIZ = Path(__file__).resolve().parents[1]
BANCO = RAIZ / "autoevaluacion" / "banco"
TIPOS = {"opcion", "multiple", "vf", "numerica"}
LETRAS = "abcdefghij"


class ErrorBanco(ValueError):
    pass


def cargar(nombre: str, carpeta: Path = BANCO) -> dict:
    with (carpeta / f"{nombre}.yml").open(encoding="utf-8") as f:
        banco = yaml.safe_load(f)
    validar(banco, nombre)
    return banco


def validar(banco: dict, nombre: str) -> None:
    errores: list[str] = []
    if not isinstance(banco, dict) or "preguntas" not in banco:
        raise ErrorBanco(f"{nombre}: falta la lista 'preguntas'")
    if not banco.get("titulo"):
        errores.append("falta 'titulo'")
    vistos: set[str] = set()
    for i, p in enumerate(banco["preguntas"], 1):
        pid = p.get("id") or f"#{i}"
        pref = f"{nombre}/{pid}"
        if not p.get("id"):
            errores.append(f"{pref}: falta 'id'")
        elif not str(p["id"]).startswith(nombre + "-"):
            errores.append(f"{pref}: el id debe empezar con '{nombre}-'")
        if pid in vistos:
            errores.append(f"{pref}: id repetido")
        vistos.add(pid)
        tipo = p.get("tipo", "opcion")
        if tipo not in TIPOS:
            errores.append(f"{pref}: tipo '{tipo}' no válido")
            continue
        if not str(p.get("enunciado", "")).strip():
            errores.append(f"{pref}: enunciado vacío")
        if tipo in {"opcion", "multiple"}:
            ops = p.get("opciones") or []
            correctas = sum(bool(o.get("correcta")) for o in ops)
            if len(ops) < 2:
                errores.append(f"{pref}: necesita al menos 2 opciones")
            if tipo == "opcion" and correctas != 1:
                errores.append(f"{pref}: 'opcion' requiere exactamente 1 correcta (tiene {correctas})")
            if tipo == "multiple" and correctas < 1:
                errores.append(f"{pref}: 'multiple' requiere al menos 1 correcta")
        elif tipo == "vf":
            if not isinstance(p.get("respuesta"), bool):
                errores.append(f"{pref}: 'vf' requiere respuesta true/false")
        elif tipo == "numerica":
            if not isinstance(p.get("respuesta"), (int, float)):
                errores.append(f"{pref}: 'numerica' requiere respuesta numérica")
            if not isinstance(p.get("tolerancia", 0), (int, float)):
                errores.append(f"{pref}: tolerancia debe ser numérica")
    if errores:
        raise ErrorBanco("\n".join(errores))


def main(argv: list[str]) -> int:
    nombres = argv or sorted(p.stem for p in BANCO.glob("s*.yml"))
    fallas = 0
    for n in nombres:
        try:
            b = cargar(n)
            print(f"✓ {n}: {len(b['preguntas'])} preguntas")
        except (ErrorBanco, OSError, yaml.YAMLError) as e:
            fallas += 1
            print(f"✗ {n}\n{e}", file=sys.stderr)
    return 1 if fallas else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
