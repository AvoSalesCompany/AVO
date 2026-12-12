# Lave No Forte — protótipo AVO Soluções Digitais

**Conceito visual: "premium com fogo".** Visual de garagem escura com a chama dourado→laranja da logo correndo em linhas de velocidade. Cortes diagonais, botões em paralelogramo e etapas com nomes de pit stop. Paleta: preto `#0A0A0A`, dourado `#F7B733`, laranja `#F0661A` (gradiente), branco. Fontes: **Anton** (títulos condensados) e **Barlow** (texto). O emblema e o favicon são uma releitura em SVG da logo.

## O que tem em cada pasta
- `landing-page/`: herói, prova (nota 4,6 com 799 avaliações e um trecho real), tabela de valores com abas por porte, **agendamento em 5 passos**, comparador antes/depois, Clube Forte (plano mensal), FAQ, horário "aberto agora" e mapa. O agendamento segue esta ordem: lavagem e porte → adicionais com sugestão (upsell) → dia e horário livre de verdade → nome, WhatsApp, modelo e placa (validada) → resumo com total. Ao confirmar, **salva pela camada de dados** (origem `site`) e abre o WhatsApp da loja com a mensagem pronta e um protocolo.
- `whatsapp/`: demo do atendimento automático com o assistente **Forte**. Ele agenda e confirma, oferece adicionais, manda lembrete na véspera e tem cenários prontos ("lavar agora sem horário", "abre domingo?"). Os Bastidores mostram a agenda. **Salva o que agenda** (origem `whatsapp`).
- `sistema/`: painel da loja com login de **dono** e **funcionário**: hoje, agenda, pátio, clientes, relatórios e equipe.
- `comum/config.js`: o **único** lugar com preços, serviços, adicionais, durações, horário, boxes e pagamentos. As três páginas leem daqui.
- `comum/dados.js`: camada de dados (mesma base testada da JR, `LOJA_ID = "02-lave-no-forte"`). Funciona em modo demonstração (localStorage) ou real (Firebase). Ganhou `util.precoExtra` e `util.extrasValidos`: adicional com preço por porte e adicional já incluso (a Detalhada já vem com cera).
- `firestore.rules`: o público só cria agendamento "agendado" válido e lê a ocupação (sem dado pessoal). A equipe lê e atualiza. Só o dono gerencia a equipe.

## Real × exemplo
- **Real** (conferido em 09/12/2026): nome, endereço, WhatsApp `5551995081533` (link da bio), Instagram @lavenoforte_, nota 4,6 com 799 avaliações, horário do Instagram (todos os dias, 8h–18h), o slogan "A TOP 1 DE PORTO ALEGRE, LAVE NO FORTE!" e o trecho de avaliação.
- **Exemplo**: todos os preços e durações, a lista de adicionais, 3 boxes, as formas de pagamento, o Clube Forte, a regra de encaixe (quem tem horário marcado tem prioridade) e as ilustrações no lugar de fotos (estão marcadas na página).

## A loja precisa confirmar
1. **Horário de fechamento**: o Instagram diz 18h e o Google, 17h30 (`horario.fecha` no config).
2. Tabela real de preços por porte, o que cada lavagem inclui, os adicionais e os tempos.
3. Quantos carros lavam ao mesmo tempo (boxes), as formas de pagamento, a regra para quem chega sem horário e se querem plano mensal.
4. Se o número da bio é o que deve receber os agendamentos. Também fotos reais (antes/depois, fachada), com autorização.

## Acessos de demonstração
Sistema: `dono@demo.com` ou `funcionario@demo.com`, senha `demo1234`. Os dados ficam no navegador (localStorage, chave `avo-02-lave-no-forte-v1`). Abra as três páginas no **mesmo navegador** para que conversem: um agendamento feito na landing ou pelo robô aparece no sistema.

## Ligar o modo real de graça (Firebase, plano Spark, sem cartão)
1. Em console.firebase.google.com, crie um projeto. O plano Spark é o padrão.
2. Authentication → Método de login → ative **E-mail/senha**.
3. Firestore Database → criar banco (modo produção, região `southamerica-east1`).
4. Configurações do projeto → Seus apps → app **Web**. Copie o `firebaseConfig` e cole em `comum/config.js`, no lugar de `FIREBASE_CONFIG = null`.
5. Firestore → Regras → cole o conteúdo de `firestore.rules` e clique em **Publicar**.
6. Authentication → Usuários → adicione o e-mail e a senha do dono e copie o UID. No Firestore, crie o documento `lojas/02-lave-no-forte/membros/{UID}` com `papel: "dono"`, `nome` e `email`. Os funcionários o dono convida pelo sistema.
7. Hospedagem grátis: Firebase Hosting (`firebase init hosting` e depois `firebase deploy`) publicando esta pasta. Se usar domínio próprio, autorize-o em Authentication → Configurações.

**Para produção:** fotos e preços reais, domínio próprio e a API oficial do WhatsApp Business. Ela liga o Forte ao número da loja, com IA, a mesma agenda e lembretes automáticos na véspera.
