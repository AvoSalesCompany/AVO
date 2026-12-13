# AVO
Site oficial da AVO Soluções Digitais.

## Estrutura

- `index.html`: site institucional da AVO (arquivo único, sem build).
- `prototipos/`: protótipos feitos para apresentar a lojas de estética automotiva da Grande Porto Alegre.
  - `prototipos/index.html`: painel com as 7 lojas, o andamento de cada uma (%) e os botões para cada entrega.
  - `prototipos/0N-loja/`: uma pasta por loja, com a parte do cliente (`landing-page/` ou `site/`),
    a demo do atendimento automático (`whatsapp/`), o sistema da loja (`sistema/`), a base comum
    (`comum/`) e o `LEIA-ME.md`.
- `robots.txt`: tira `/prototipos/` dos buscadores.
- `.nojekyll`: o GitHub Pages serve os arquivos como estão, sem processar.

## Publicação

O site está no GitHub Pages: https://avosalescompany.github.io/AVO/

Os protótipos usam o nome, a logo e os dados públicos de empresas reais que ainda não contrataram a AVO.
Todas as páginas de `/prototipos/` têm `noindex`, para não aparecerem no Google. Quem tiver o link consegue abrir.
