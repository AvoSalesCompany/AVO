/* ==========================================================================
   LAVE NO FORTE — configuração única da loja (protótipo AVO Soluções Digitais)
   Usada pelas três páginas: landing-page, whatsapp (demo) e sistema.
   Para trocar preços, serviços, adicionais, durações, horário ou boxes,
   edite SÓ este arquivo.
   Dados reais (conferidos em 09/12/2026): nome, endereço, WhatsApp da bio,
   Instagram, horário do Instagram, nota no Google, slogan.
   PREÇOS, DURAÇÕES, BOXES, PAGAMENTOS E PLANO SÃO VALORES DE EXEMPLO
   até a loja confirmar.
   ========================================================================== */

/* Nome da pasta da loja. Também é o id da loja no Firestore: lojas/{LOJA_ID} */
var LOJA_ID = '02-lave-no-forte';

/* Modo real (login e banco de dados de verdade, grátis no Firebase Spark):
   cole aqui o objeto de configuração do seu app web do Firebase, por exemplo:
   var FIREBASE_CONFIG = {
     apiKey: '...', authDomain: '....firebaseapp.com', projectId: '...',
     storageBucket: '....appspot.com', messagingSenderId: '...', appId: '...'
   };
   Enquanto estiver null, as páginas funcionam em MODO DEMONSTRAÇÃO
   (dados só neste navegador, no localStorage). Passo a passo no LEIA-ME.md. */
var FIREBASE_CONFIG = null;

var CONFIG_LOJA = {
  id: LOJA_ID,
  armazenamento: 'avo-02-lave-no-forte-v1',         // chave do localStorage no modo demonstração
  nome: 'Lave No Forte',
  nomeCurto: 'Lave No Forte',
  tagline: 'Lavagem Premium Automotiva',
  slogan: 'A TOP 1 DE PORTO ALEGRE, LAVE NO FORTE!',  // frase usada pela própria loja num post
  whatsapp: '5551995081533',                         // real: link da bio do Instagram
  whatsappExibicao: '(51) 99508-1533',
  instagram: 'lavenoforte_',
  endereco: 'R. Pq. dos Nativos, 101 - Vila Ipiranga, Porto Alegre - RS, 91370-360',
  google: { nota: '4,6', avaliacoes: 799, conferidoEm: '09/12/2026' },
  avaliacaoReal: 'Atendimento ótimo, produtos top e bem rápidos!',

  horario: {
    dias: [0, 1, 2, 3, 4, 5, 6],                     // 0 = domingo ... 6 = sábado (todos os dias, conforme o Instagram)
    abre: '08:00',
    fecha: '18:00',                                  // Instagram: 18h. O Google mostra 17h30: CONFIRMAR com a loja
    fechaNoGoogle: '17:30',
    intervaloMin: 30                                 // grade da agenda
  },

  boxes: ['Box 1', 'Box 2', 'Box 3'],                // EXEMPLO: confirmar quantos carros lavam ao mesmo tempo

  /* Regra da casa (sugestão para a loja validar): horário marcado tem prioridade;
     quem chega sem hora entra no encaixe, conforme a fila do dia. */
  encaixe: { permite: true, toleranciaMin: 15 },

  pagamentos: [                                       // EXEMPLO: confirmar formas aceitas
    { id: 'pix', nome: 'Pix' },
    { id: 'credito', nome: 'Crédito' },
    { id: 'debito', nome: 'Débito' },
    { id: 'dinheiro', nome: 'Dinheiro' }
  ],

  portes: {
    P: { nome: 'Hatch / compacto', curto: 'hatch', ex: 'Onix, HB20, Gol, Polo, Argo' },
    M: { nome: 'Sedã / SUV compacto', curto: 'sedã/SUV compacto', ex: 'Corolla, Virtus, Creta, T-Cross' },
    G: { nome: 'SUV grande / picape', curto: 'SUV/picape', ex: 'Compass, SW4, Hilux, S10, Toro' }
  },

  /* Serviços — VALORES E DURAÇÕES DE EXEMPLO. peso = frequência nos dados de exemplo do sistema */
  servicos: [
    { id: 'expressa', nome: 'Lavagem Expressa', curto: 'expressa', duracaoMin: 30, peso: 0.30,
      preco: { P: 45, M: 55, G: 65 },
      desc: 'Por fora, rápida e bem feita. Pra tirar a poeira da semana sem perder tempo.',
      resumo: 'carroceria, vidros por fora, rodas e pretinho nos pneus',
      inclui: ['Carroceria com shampoo neutro', 'Rodas e caixas de roda', 'Vidros por fora', 'Pretinho nos pneus'] },
    { id: 'premium', nome: 'Lavagem Premium', curto: 'premium', duracaoMin: 60, peso: 0.50,
      preco: { P: 75, M: 85, G: 100 }, destaque: 'Recomendada',
      desc: 'O carro-chefe da casa: por dentro e por fora, com acabamento de quem leva a sério.',
      resumo: 'expressa + aspiração, painel, portas e vidros por dentro',
      inclui: ['Tudo da Expressa', 'Aspiração de bancos, tapetes e porta-malas', 'Painel, portas e console', 'Vidros por dentro'] },
    { id: 'detalhada', nome: 'Detalhada Forte', curto: 'detalhada', duracaoMin: 120, peso: 0.20,
      preco: { P: 150, M: 170, G: 200 }, incluiExtras: ['cera'],
      desc: 'Pra quem quer o carro no ponto de vitrine: detalhe em cada fresta e cera protetora.',
      resumo: 'premium + cera protetora, frisos, emblemas e plásticos renovados',
      inclui: ['Tudo da Premium', 'Cera protetora na pintura', 'Frisos, emblemas e soleiras no pincel', 'Plásticos externos renovados'] }
  ],

  /* Adicionais — VALORES E DURAÇÕES DE EXEMPLO. preco pode ser número ou {P, M, G}.
     chance = frequência nos dados de exemplo do sistema */
  extras: [
    { id: 'cera', nome: 'Cera protetora', preco: { P: 35, M: 40, G: 50 }, duracaoMin: 20, chance: 0.22,
      desc: 'Brilho molhado e proteção contra sol e chuva.' },
    { id: 'aroma', nome: 'Aromatização', preco: 15, duracaoMin: 0, chance: 0.25,
      desc: 'Cheirinho de carro bem cuidado por dias.' },
    { id: 'motor', nome: 'Lavagem de motor', preco: 50, duracaoMin: 30, chance: 0.10,
      desc: 'Desengraxe e proteção dos plásticos do cofre.' },
    { id: 'farois', nome: 'Polimento de faróis', preco: 90, duracaoMin: 40, chance: 0.08,
      desc: 'Tira o amarelado e devolve a luz.' },
    { id: 'higienizacao', nome: 'Higienização interna', preco: { P: 220, M: 250, G: 290 }, duracaoMin: 180, chance: 0.06,
      desc: 'Bancos, carpete e teto extraídos: tira mancha, odor e ácaro.' },
    { id: 'polimento', nome: 'Polimento de pintura', preco: { P: 280, M: 330, G: 390 }, duracaoMin: 180, chance: 0.05,
      desc: 'Remove riscos leves e devolve o brilho de fábrica.' }
  ],

  /* Clube Forte (plano mensal sugerido) — EXEMPLO, calculado sobre a Lavagem Premium */
  plano: {
    nome: 'Clube Forte',
    servico: 'premium',
    opcoes: [
      { id: 'quinzenal', nome: 'Quinzenal', lavagens: 2, desconto: 0.10 },
      { id: 'semanal', nome: 'Semanal', lavagens: 4, desconto: 0.20 }
    ]
  },

  /* Movimento estimado (sem dado público da loja): fim de semana mais cheio.
     Usado só para os dados de exemplo do sistema e para sugerir horário com menos fila. */
  movimento: {
    dia: { 0: 0.75, 1: 0.35, 2: 0.40, 3: 0.50, 4: 0.55, 5: 0.85, 6: 1.00 },
    hora: { 8: 0.35, 9: 0.55, 10: 0.80, 11: 0.75, 12: 0.45, 13: 0.60, 14: 0.85, 15: 0.90, 16: 0.70, 17: 0.40 }
  }
};
