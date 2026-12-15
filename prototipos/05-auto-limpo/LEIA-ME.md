# Auto Limpo: protótipo feito pela AVO Soluções Digitais

## O que foi feito
- **Landing page** (`landing-page/`): o cliente vê os preços, confere o passo a passo e reserva o horário. No fim, a ficha é carimbada e vira comprovante para mandar no WhatsApp da loja.
- **Atendimento automático** (`whatsapp/`): o robô "Rodo" responde, agenda e avisa o dono na hora. A tela mostra os dois celulares, o do cliente e o da loja.
- **Sistema da loja** (`sistema/`): fila do dia, ficha do carro com o passo a passo para marcar, agenda, carros inundados, clientes, caixa e equipe.
- As três partes usam a mesma agenda. Um horário reservado em uma some nas outras.

**O visual:** é uma ficha de serviço. Papel branco, visto à caneta, carimbo e fita crepe, a mesma que vocês usam no polimento de faróis. As duas barras `//` da logo viraram o rodo que limpa a página. A logo é a original do Instagram, sem mudança.

## O que é real (conferido em 15/12/2026)
Nome, logo, endereço, WhatsApp, Instagram, horário, "desde 2021", nota 5,0 com 203 avaliações, os três trechos de avaliações, os nomes dos serviços e o atendimento a carro inundado.

## O que é exemplo
Preços, tempos, prazos, duas vagas ao mesmo tempo, formas de pagamento, lista de passos e a orientação para carro inundado.

## O que precisamos confirmar com a loja
1. Preço de cada serviço e adicional, por porte do carro.
2. Quanto tempo leva cada serviço e quantos carros cabem por vez.
3. Se abrem em algum feriado. Hoje todos aparecem como fechados.
4. Se a orientação por altura da água está certa: tapete, banco ou acima do banco.
5. Se podemos usar fotos reais dos trabalhos.

Tudo isso se troca em um arquivo só: `comum/config.js`.

## Como entrar no sistema (demonstração)
- Dono: `dono@demo.com`
- Funcionário: `funcionario@demo.com`
- Senha dos dois: `demo1234`

Na demonstração, os dados ficam só no navegador de quem está usando.

## Como ligar o modo real, sem pagar nada
1. Crie um projeto em https://console.firebase.google.com. O plano grátis é o **Spark** e não pede cartão.
2. Em *Authentication*, ative o login por **e-mail e senha**.
3. Em *Firestore Database*, crie o banco.
4. Nas configurações do projeto, crie um app da Web. Copie a configuração e cole em `FIREBASE_CONFIG`, no arquivo `comum/config.js`.
5. Na aba *Regras* do Firestore, cole o conteúdo de `firestore.rules` e publique.
6. Em *Authentication*, crie o usuário do dono e copie o UID dele.
7. No Firestore, crie o documento `lojas/05-auto-limpo/membros/UID-DO-DONO` com `papel: "dono"`, `nome` e `email`.
8. Publique as pastas no **Firebase Hosting**, que também é grátis no plano Spark.

Antes de publicar como site oficial, tire a faixa "Demonstração", os avisos "valores de exemplo" e a linha `noindex` da página.
