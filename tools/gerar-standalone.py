#!/usr/bin/env python3
"""Gera o avo-site.html: o site inteiro em um único arquivo.

CSS, JavaScript, fonte e favicon vão embutidos, então o arquivo abre
direto no navegador (duplo clique), funciona sem internet e pode ser
enviado por WhatsApp, e-mail ou pendrive.

Uso (na raiz do projeto):
    python3 tools/gerar-standalone.py

Rode de novo sempre que editar index.html, CSS ou JS.
"""
import base64
import pathlib
import re

RAIZ = pathlib.Path(__file__).resolve().parent.parent
SAIDA = RAIZ / "avo-site.html"


def data_uri(caminho, mime):
    dados = base64.b64encode((RAIZ / caminho).read_bytes()).decode("ascii")
    return f"data:{mime};base64,{dados}"


def substituir(texto, antigo, novo):
    if antigo not in texto:
        raise SystemExit(f"Trecho não encontrado: {antigo!r}")
    return texto.replace(antigo, novo)


html = (RAIZ / "index.html").read_text(encoding="utf-8")
css = (RAIZ / "assets/css/style.css").read_text(encoding="utf-8")
js = (RAIZ / "assets/js/main.js").read_text(encoding="utf-8")

css = substituir(css, 'url("../fonts/jost-latin.woff2")',
                 f'url("{data_uri("assets/fonts/jost-latin.woff2", "font/woff2")}")')

html = re.sub(r'\s*<link rel="preload"[^>]*jost-latin\.woff2[^>]*>', "", html)
html = substituir(html, 'href="assets/img/favicon.svg"',
                  f'href="{data_uri("assets/img/favicon.svg", "image/svg+xml")}"')
html = substituir(html, '<link rel="stylesheet" href="assets/css/style.css">',
                  f"<style>\n{css}</style>")
html = substituir(html, '<script src="assets/js/main.js"></script>',
                  f"<script>\n{js}</script>")

restante = re.findall(r'(?:src|href)="(assets/[^"]+)"', html)
if restante:
    raise SystemExit(f"Arquivos locais ainda referenciados: {restante}")

SAIDA.write_text(html, encoding="utf-8")
print(f"Gerado {SAIDA.name} ({SAIDA.stat().st_size // 1024} KB)")
