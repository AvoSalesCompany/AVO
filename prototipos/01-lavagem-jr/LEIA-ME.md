# Lavagem Automotiva JR — protótipos AVO

**Conceito:** "A lavagem que Porto Alegre aprovou 919 vezes". A prova social é o herói, com a **logo original da loja** (carro e letreiro dourados em fundo grafite, recortada das fotos das placas da JR no Google) e as bolhas azuis da fachada. **Paleta:** grafite `#26272B`, dourado `#FFC328`, azul das bolhas `#3B9BF0`, claro `#F6F6F4`. **Fontes:** Unbounded (títulos e números) + Outfit (texto).

## As três partes
- `landing-page/index.html` (cliente): 919 animado, widget "Hoje a JR abre?" (relógio de POA + botão de chuva que oferece o próximo dia), preços por porte, **agendamento completo** (serviço, extras, porte, dia e horário livre, placa, modelo, nome, telefone, total na hora): salva e abre o WhatsApp com a mensagem pronta. Também tem o antes/depois, o mapa "melhor horário" e a calculadora do plano mensal.
- `whatsapp/index.html` (demo do robô "Jota"): regra de chuva, sugestão de horário com menos fila, plano, aproximação, 6 cenários prontos e o painel Bastidores. O que o Jota agenda vai para a mesma agenda.
- `sistema/index.html` (dono e equipe): login, Hoje, Agenda por box (dia/semana, clicar no livre cria um agendamento de balcão), Pátio com cronômetro e "Avisar cliente", Clientes, Relatórios e Ajustes (só o dono vê faturamento, relatórios e ajustes).
- `comum/config.js` guarda o objeto único da loja (preços, serviços, extras, durações, horário, boxes) e `FIREBASE_CONFIG`. `comum/dados.js` é a camada de dados, igual nos dois modos. `firestore.rules` tem as regras do banco.

## O que é real e o que é exemplo
- **Real (Google, 09/12/2026):** nome, endereço, nota 5,0 com 919 avaliações, horário (seg a sáb, 8h às 17h), "Não abrimos em dias de chuva!", movimento (tardes de qua/sex/sáb, pico às 14h), banheiro, crédito/débito/aproximação e os 3 trechos de avaliação.
- **Exemplo:** todos os preços, durações, extras, o plano mensal, os **2 boxes**, as ilustrações SVG (antes/depois marcado "foto real do seu trabalho aqui"), o mapa de movimento (estimativa qualitativa) e os dados de exemplo do sistema (placas e telefones fictícios).
- **WhatsApp fictício `5551900000000`, marcado como "número da loja aqui".** A loja não tem telefone no Google nem Instagram. Para trocar, edite `whatsapp` e `whatsappExibicao` em `comum/config.js` e o texto "(51) 90000-0000" da landing.

## Como testar (modo demonstração, que é o padrão)
- Os dados ficam no `localStorage` do navegador, na chave `avo-01-lavagem-jr-v1`. As 3 páginas precisam abrir no mesmo navegador e na mesma origem: prefira um servidor local (ex.: Live Server). Abrindo como `file://`, o Firefox separa os dados por arquivo.
- Acesso ao sistema: **dono@demo.com** ou **funcionario@demo.com**, senha **demo1234** (os dois aparecem na tela de login). Em Ajustes, "Carregar dados de exemplo" cria uma semana plausível.

## Ligar o modo real (grátis: Firebase plano Spark, sem cartão)
1. Em console.firebase.google.com, crie o projeto. Ele já nasce no plano Spark.
2. Em Authentication > Método de login, ative **E-mail/senha**.
3. Em Firestore Database, crie o banco em modo produção (região `southamerica-east1`).
4. Em Configurações do projeto > Seus apps > Web, copie o `firebaseConfig` e cole em `comum/config.js` no lugar de `FIREBASE_CONFIG = null`.
5. Em Firestore > Regras, cole o conteúdo de `firestore.rules` e clique em **Publicar**.
6. Em Authentication > Usuários, crie o usuário do dono e copie o UID. No Firestore, crie o documento `lojas/01-lavagem-jr/membros/{UID}` com `{ papel: "dono", nome: "...", email: "..." }`.
7. Funcionários: o dono convida em Sistema > Ajustes > Equipe. A pessoa entra em "Primeiro acesso" com o mesmo e-mail.
8. Hospedagem grátis: Firebase Hosting (`firebase init hosting` e depois `firebase deploy` na pasta da loja). Adicione o domínio em Authentication > Domínios autorizados.

## Falta para produção
Fotos reais (antes/depois e galeria). Confirmar com a JR: preços, durações, extras, plano, número de boxes, se atende por ordem de chegada, se aceita Pix e o número de WhatsApp. Domínio próprio. O Jota na API oficial do WhatsApp Business (num servidor, gravando com permissão de equipe). Aviso de privacidade (LGPD) no formulário. Atualizar de tempos em tempos o número de avaliações.
