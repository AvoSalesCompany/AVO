# MAP Personal Car: protótipo da AVO Soluções Digitais

Isto é uma demonstração. Não é o site oficial da loja e não aparece no Google.

## O que tem aqui

| Parte | Onde abrir | Para quem |
|---|---|---|
| Site com agendamento | `site/index.html` | Clientes |
| Demo do atendimento automático no WhatsApp | `whatsapp/index.html` | Você ver como o robô responde |
| Sistema da loja (agenda, pátio, relatórios) | `sistema/index.html` | Dono e equipe |

As três partes usam os mesmos dados. Um horário marcado no site aparece no sistema, no mesmo navegador.

**Entrar no sistema (demonstração):** `dono@demo.com` ou `funcionario@demo.com`, senha `demo1234`.

## O visual

- A logo é a original do seu Instagram (hoje com o gorro de Natal). Nada foi redesenhado.
- As cores saíram dela: preto, branco e o vermelho da pincelada.
- As imagens são ilustrações. O "antes e depois" já tem o lugar certo para as suas fotos.

## O que é real

- Nome, endereço, WhatsApp, Instagram e "desde 2020".
- A nota 5,0 com 210 avaliações no Google, conferida em 13/12/2026.
- A lista de serviços e adicionais, e as frases da própria MAP.
- O horário é o que está no Google. **Confirme se está certo.**

## O que é exemplo (você confirma)

- Preços, tempo de cada serviço e prazos de entrega.
- Garantia da vitrificação e formas de pagamento.
- Três baias, ou seja, três carros ao mesmo tempo.
- O plano Manutenção MAP, que é uma sugestão nossa.
- O laudo de vistoria mostrado no site.

Para trocar qualquer um desses valores, mude só o arquivo `comum/config.js`. As três partes se atualizam. A exceção é o laudo, que é uma ilustração do site.

## Como ligar o login e o banco de dados de verdade (grátis)

Usamos o Firebase, do Google, no plano Spark. Ele é gratuito e não pede cartão.

1. Entre em `console.firebase.google.com` e crie um projeto. Fique no plano **Spark**.
2. Em **Authentication**, ative o login por **E-mail/senha**.
3. Em **Firestore Database**, crie o banco em modo de produção.
4. Na aba **Regras** do Firestore, cole o conteúdo do arquivo `firestore.rules` e publique.
5. Em **Configurações do projeto**, adicione um app da Web e copie o `firebaseConfig`.
6. Em `comum/config.js`, troque `FIREBASE_CONFIG = null` por esse `firebaseConfig`.
7. Em **Authentication > Usuários**, crie o usuário do dono e copie o **UID** dele.
8. No Firestore, crie o documento `lojas/04-map-personal-car/membros/UID_DO_DONO` com os campos de texto `papel` = `dono`, `nome` e `email`.
9. Entre no sistema com esse usuário. Dali, o dono convida os funcionários.
10. Para publicar, use o **Firebase Hosting**, que também tem faixa gratuita no plano Spark.

O plano gratuito tem limites diários de uso. Se um dia passar do limite, o Firebase pausa até o dia seguinte. Não chega cobrança.

## O que falta para virar o site oficial

- Você confirmar horário, preços, prazos, garantias, pagamentos e número de baias.
- Fotos reais de carros do estúdio, antes e depois.
- A logo em tamanho maior, se tiver. A do Instagram tem só 150 x 150.
- Um endereço de site (domínio), se quiser um próprio. O domínio é pago por ano.
- Retirar o aviso de demonstração e a linha `noindex` do site.
- Ligar o atendimento automático ao número da loja, pela API oficial do WhatsApp Business. A Meta pode cobrar por esse canal, então vemos isso à parte.
- Confirmar os feriados. Hoje o site, o robô e o sistema não marcam em feriado; a lista fica em `comum/config.js`.
