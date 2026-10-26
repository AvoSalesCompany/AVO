#!/usr/bin/env python3
"""Gera as páginas do site em arquivos únicos, que abrem direto no navegador.

  index.html       -> avo-site.html
  privacidade.html -> avo-privacidade.html

CSS, JavaScript, fonte e favicon vão embutidos, então cada arquivo abre
com duplo clique, funciona sem internet e pode ser enviado por WhatsApp,
e-mail ou pendrive.

O avo-site.html também leva a privacidade como uma tela interna
(#privacidade), para o link funcionar mesmo quando o arquivo abre sozinho,
por exemplo numa prévia no celular.

Uso (na raiz do projeto):
    python3 tools/gerar-standalone.py

Rode de novo sempre que editar o HTML, o CSS ou o JS.
"""
import base64
import pathlib
import re

RAIZ = pathlib.Path(__file__).resolve().parent.parent
PAGINAS = {"index.html": "avo-site.html", "privacidade.html": "avo-privacidade.html"}


def data_uri(caminho, mime):
    dados = base64.b64encode((RAIZ / caminho).read_bytes()).decode("ascii")
    return f"data:{mime};base64,{dados}"


def substituir(texto, antigo, novo):
    if antigo not in texto:
        raise SystemExit(f"Trecho não encontrado: {antigo!r}")
    return texto.replace(antigo, novo)


def tela_privacidade():
    """O <main> da privacidade.html como uma seção oculta do avo-site.html."""
    html = (RAIZ / "privacidade.html").read_text(encoding="utf-8")
    miolo = re.search(r'<main id="conteudo" class="legal">(.*?)</main>', html, re.S)
    if not miolo:
        raise SystemExit("privacidade.html: <main> não encontrado")
    miolo = miolo.group(1).replace('href="index.html#', 'href="#').replace('href="index.html"', 'href="#voltar"')
    return ('<section class="legal" id="privacidade" data-tela hidden '
            f'aria-label="Privacidade e condições">{miolo}</section>')


css = (RAIZ / "assets/css/style.css").read_text(encoding="utf-8")
css = substituir(css, 'url("../fonts/jost-latin.woff2")',
                 f'url("{data_uri("assets/fonts/jost-latin.woff2", "font/woff2")}")')
js = (RAIZ / "assets/js/main.js").read_text(encoding="utf-8")
favicon = data_uri("assets/img/favicon.svg", "image/svg+xml")

for origem, destino in PAGINAS.items():
    html = (RAIZ / origem).read_text(encoding="utf-8")
    html = re.sub(r'\s*<link rel="preload"[^>]*jost-latin\.woff2[^>]*>', "", html)
    html = substituir(html, 'href="assets/img/favicon.svg"', f'href="{favicon}"')
    html = substituir(html, '<link rel="stylesheet" href="assets/css/style.css">',
                      f"<style>\n{css}</style>")
    html = substituir(html, '<script src="assets/js/main.js"></script>',
                      f"<script>\n{js}</script>")
    if origem == "index.html":
        html = substituir(html, "  <!-- ========== RODAPÉ ========== -->",
                          tela_privacidade() + "\n\n  <!-- ========== RODAPÉ ========== -->")
        html = html.replace('href="privacidade.html"', 'href="#privacidade"')
    else:
        html = re.sub(r'href="index\.html(#[^"]*)?"', r'href="avo-site.html\1"', html)

    restante = re.findall(r'(?:src|href)="(assets/[^"]+)"', html)
    if restante:
        raise SystemExit(f"{origem}: arquivos locais ainda referenciados: {restante}")

    saida = RAIZ / destino
    saida.write_text(html, encoding="utf-8")
    print(f"Gerado {destino} ({saida.stat().st_size // 1024} KB)")
