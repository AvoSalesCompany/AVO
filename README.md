# AVO
Site oficial da AVO: soluções digitais (sites, landing pages, cardápios digitais, agendamento e sistemas de cadastro) para negócios que querem converter mais clientes.

## Estrutura

```
index.html                Página principal (landing page)
privacidade.html          Privacidade e condições (LGPD, condições comerciais, acessibilidade)
assets/css/style.css      Estilos e paleta da marca
assets/js/main.js         Menu, animações, formulário e links de contato
assets/img/               Logo e favicon em SVG
assets/fonts/             Fonte Jost hospedada no próprio site (licença OFL)
avo-site.html             Página principal em um único arquivo (gerado)
avo-privacidade.html      Página de privacidade em um único arquivo (gerado)
tools/gerar-standalone.py Gera os dois arquivos acima
```

Site estático, sem dependências externas: publique a pasta em qualquer hospedagem (GitHub Pages, Netlify, Vercel etc.).

## Abrir direto no navegador

O `avo-site.html` traz CSS, JavaScript, fonte e favicon embutidos. Basta abrir o arquivo no navegador (duplo clique no computador ou "Abrir com" no celular): funciona sem internet e pode ser enviado por WhatsApp ou e-mail.

Depois de editar `index.html`, CSS ou JS, gere o arquivo de novo:

```
python3 tools/gerar-standalone.py
```

## Configuração

Edite o início de `assets/js/main.js`:

```js
const AVO_CONFIG = {
  whatsapp: '5511999999999',              // DDI + DDD + número, só dígitos
  instagram: 'https://instagram.com/avo', // perfil da AVO
  email: 'contato@...',                   // aparece no rodapé e na privacidade
  razaoSocial: '...',                     // idem
  cnpj: '00.000.000/0000-00',             // idem
  ...
};
```

O formulário de contato monta uma mensagem com os dados do cliente e abre o WhatsApp da AVO.

## Paleta (extraída da logo)

| Cor    | Hex       | Uso                              |
|--------|-----------|----------------------------------|
| Areia  | `#E0DABA` | Fundo principal (hero, seções)   |
| Pedra  | `#807A6E` | Letra "A", textos secundários    |
| Bronze | `#977E56` | Letra "V", gradientes            |
| Cobre  | `#B4763B` | Letra "O", destaques e botões    |
| Café   | `#1C1915` | Seções escuras e contraste       |
