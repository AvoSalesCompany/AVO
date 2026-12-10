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

## Atenção antes de publicar

Os protótipos usam o nome e os dados públicos de empresas reais que ainda não contrataram a AVO.
O site institucional tem o link "Protótipos" no menu e no rodapé, e a pasta está fora dos buscadores. Antes de deixar `/prototipos/`
acessível ao público, combine com cada loja, ou publique só o site institucional.
