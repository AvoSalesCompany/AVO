# AVO
Site oficial da AVO: soluções digitais (sites, landing pages, cardápios digitais, agendamento e sistemas de cadastro) para negócios que querem converter mais clientes.

## Estrutura

```
index.html            Página única (landing page)
assets/css/style.css  Estilos e paleta da marca
assets/js/main.js     Menu, animações, formulário e links de contato
assets/img/           Logo e favicon em SVG
```

Site estático, sem build: basta abrir o `index.html` ou publicar a pasta em qualquer hospedagem (GitHub Pages, Netlify, Vercel etc.).

## Configuração

Edite o início de `assets/js/main.js`:

```js
const AVO_CONFIG = {
  whatsapp: '5511999999999',              // DDI + DDD + número, só dígitos
  instagram: 'https://instagram.com/avo', // perfil da AVO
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
