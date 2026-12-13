# Lavagem da Família — protótipo AVO Soluções Digitais

**Conceito:** "24 horas, com cara de casa". A noite da cidade (marinho, neon azul, lua, prédios com janelas acesas) com o calor de família no âmbar da janela acesa. Motivo gráfico: o telhado cromado da casa, repetido em títulos, cards e ilustrações.
**Paleta:** marinho #0A1A33 (fundo) · marinho profundo #050D1C · azul elétrico #1F8BFF · azul claro #5CC8FF · cromado #C9D6E3 (gradiente #F4F8FC → #C9D6E3 → #7F93AB → #E3EBF3) · branco · âmbar #FFB547 (com parcimônia).
**Fontes (Google):** Exo 2 (títulos 700–800, efeito cromado) + Nunito Sans (texto).
**Logo:** a original da loja, em `comum/logo-instagram.jpg` (foto de perfil, recortada em círculo). Enquanto o arquivo não estiver lá, aparece o selo `comum/marca.svg`.

## As três partes
- `site/index.html`: site do cliente. Tem herói com selo "Aberto agora" e relógio de Porto Alegre ao vivo (a frase muda com a hora), serviços e preços por porte e agendamento em 6 passos (lavagem, adicionais, porte, dia e horário livre, placa/modelo/nome/telefone, confirmação), com o desconto da madrugada aplicado sozinho. Traz ainda a calculadora do Plano Família para vários carros, "Por que lavar de madrugada" com gráfico de movimento, antes/depois arrastável, sobre, avaliações, dúvidas e como chegar. Ao confirmar, o agendamento fica salvo (origem "site") e abre o WhatsApp real da loja com a mensagem pronta.
- `whatsapp/index.html`: demo do atendimento automático, que também salva o que agenda.
- `sistema/index.html`: sistema da loja para dono e funcionários (hoje, agenda, pátio, clientes, relatórios).
As três usam `comum/config.js` (dados, preços, horários, boxes) e `comum/dados.js` (mesma interface no modo demonstração e no real).

## Real × exemplo
- **Real (Google, conferido em 09/12/2026):** nome, endereço (Av. Assis Brasil, 4141, Passo d'Areia), WhatsApp (51) 99191-3041, Instagram @lavagemdafamilia11, aberto 24 horas, nota 4,8 com 481 avaliações, a descrição da própria loja e os dois trechos de avaliação (atribuídos a "cliente no Google").
- **Exemplo (marcado no site):** preços, durações, adicionais, 2 boxes, formas de pagamento, desconto da madrugada (10%, das 22h às 6h), Plano Família, tolerância de atraso, movimento por horário e as ilustrações de antes/depois (o espaço é para fotos reais).

## Acessos de demonstração (sistema)
`dono@demo.com` ou `funcionario@demo.com`, senha `demo1234`. No modo demonstração os dados ficam só neste navegador (localStorage `avo-03-lavagem-da-familia-v1`).

## Ligar login e banco de dados de verdade (grátis: Firebase, plano Spark, sem cartão)
1. Em console.firebase.google.com, crie um projeto no plano Spark e adicione um app Web.
2. Authentication → Método de login → ative **E-mail/senha**.
3. Firestore Database → Criar banco (modo produção, região `southamerica-east1`).
4. Copie o objeto `firebaseConfig` do app e cole em `comum/config.js` no lugar de `FIREBASE_CONFIG = null`. O `LOJA_ID` já é `"03-lavagem-da-familia"`.
5. Firestore → Regras: cole o conteúdo de `firestore.rules` e publique. Antes, confira se a lista `servico.tipo` das regras bate com os ids do config (`simples`, `completa`, `trato`).
6. Authentication → Usuários → adicione o e-mail do dono. Depois copie o UID dele e crie no Firestore o documento `lojas/03-lavagem-da-familia/membros/{UID}` com `{ papel: "dono", nome: "..." }`. Os funcionários, o dono convida pelo próprio sistema.
7. Hospedagem grátis: Firebase Hosting (plano Spark), com `firebase init hosting` e `firebase deploy` publicando a pasta da loja.

## O que a loja precisa confirmar
- Preços, serviços e durações de verdade, e quantos carros lavam ao mesmo tempo.
- Formas de pagamento e regra de atraso ou encaixe.
- Se topa o desconto da madrugada e o Plano Família (e com quais valores).
- Fotos reais de antes/depois (com autorização dos donos dos carros), domínio próprio e o número para a API oficial do WhatsApp Business.
