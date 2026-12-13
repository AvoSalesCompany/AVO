/* ==========================================================================
   LAVAGEM DA FAMÍLIA — configuração única da loja (protótipo AVO Soluções Digitais)
   Usada pelas três páginas: site, whatsapp (demo) e sistema.
   Para trocar preços, serviços, adicionais, durações, horário ou boxes,
   edite SÓ este arquivo.
   Dados reais (conferidos em 09/12/2026): nome, endereço, telefone do Google,
   Instagram, aberto 24 horas, nota no Google, descrição da loja e trechos de avaliações.
   PREÇOS, DURAÇÕES, BOXES, PAGAMENTOS, DESCONTO DA MADRUGADA E PLANO SÃO
   VALORES DE EXEMPLO até a loja confirmar.
   ========================================================================== */

/* Nome da pasta da loja. Também é o id da loja no Firestore: lojas/{LOJA_ID} */
var LOJA_ID = '03-lavagem-da-familia';

/* Modo real (login e banco de dados de verdade, grátis no Firebase Spark):
   cole aqui o objeto de configuração do seu app web do Firebase.
   Enquanto estiver null, as páginas funcionam em MODO DEMONSTRAÇÃO
   (dados só neste navegador, no localStorage). Passo a passo no LEIA-ME.md. */
var FIREBASE_CONFIG = null;

var CONFIG_LOJA = {
  id: LOJA_ID,
  armazenamento: 'avo-03-lavagem-da-familia-v1',     // chave do localStorage no modo demonstração
  nome: 'Lavagem da Família',
  nomeCurto: 'Família',
  tagline: 'Lavagem e Estética Automotiva 24h',
  slogan: 'A lavagem e estética mais completa da Zona Norte de Porto Alegre!', // descrição da própria loja no Google
  whatsapp: '5551991913041',                         // real: telefone da ficha do Google
  whatsappExibicao: '(51) 99191-3041',
  instagram: 'lavagemdafamilia11',
  endereco: "Av. Assis Brasil, 4141 - Passo d'Areia, Porto Alegre - RS, 91010-004",
  bairro: "Passo d'Areia · Zona Norte",
  google: { nota: '4,8', avaliacoes: 481, conferidoEm: '09/12/2026' },
  avaliacaoReal: 'Pessoal gente fina e dão aquele trato no carro!',
  avaliacoesReais: [
    'Pessoal gente fina e dão aquele trato no carro!',
    'Ótimo custo-benefício, dono da lavagem gente boa 👍'
  ],

  horario: {
    dias: [0, 1, 2, 3, 4, 5, 6],                     // 0 = domingo ... 6 = sábado
    abre: '00:00',
    fecha: '24:00',                                  // ABERTA 24 HORAS (real, ficha do Google)
    aberto24h: true,
    intervaloMin: 30                                 // grade da agenda
  },

  boxes: ['Box 1', 'Box 2'],                         // EXEMPLO: confirmar quantos carros lavam ao mesmo tempo

  /* Madrugada com desconto (sugestão para a loja validar): carro na madrugada não tem fila. */
  madrugada: { inicio: '22:00', fim: '06:00', desconto: 0.10, rotulo: 'Madrugada sem fila' },

  encaixe: { permite: true, toleranciaMin: 15 },

  pagamentos: [                                       // EXEMPLO: confirmar formas aceitas
    { id: 'pix', nome: 'Pix' },
    { id: 'credito', nome: 'Crédito' },
    { id: 'debito', nome: 'Débito' },
    { id: 'dinheiro', nome: 'Dinheiro' }
  ],

  portes: {
    P: { nome: 'Hatch / compacto', curto: 'hatch', ex: 'Onix, HB20, Gol, Mobi, Kwid' },
    M: { nome: 'Sedã / SUV compacto', curto: 'sedã/SUV compacto', ex: 'Prisma, Virtus, Creta, Renegade' },
    G: { nome: 'SUV grande / picape / van', curto: 'SUV/picape/van', ex: 'Compass, Hilux, S10, Spin, Doblò' }
  },

  /* Serviços — VALORES E DURAÇÕES DE EXEMPLO (custo-benefício é ponto forte nas avaliações).
     peso = frequência nos dados de exemplo do sistema */
  servicos: [
    { id: 'simples', nome: 'Lavagem Simples', curto: 'simples', duracaoMin: 30, peso: 0.35,
      preco: { P: 35, M: 40, G: 50 },
      desc: 'Por fora, rapidinha, pra tirar a poeira do dia a dia.',
      resumo: 'carroceria, rodas, vidros por fora e pretinho',
      inclui: ['Carroceria com shampoo neutro', 'Rodas e caixas de roda', 'Vidros por fora', 'Pretinho nos pneus'] },
    { id: 'completa', nome: 'Lavagem Completa', curto: 'completa', duracaoMin: 60, peso: 0.45,
      preco: { P: 60, M: 70, G: 85 }, destaque: 'A mais pedida',
      desc: 'Por dentro e por fora, do jeito que a família gosta de entrar no carro.',
      resumo: 'simples + aspiração, painel, portas e vidros por dentro',
      inclui: ['Tudo da Simples', 'Aspiração de bancos, tapetes e porta-malas', 'Painel, portas e console', 'Vidros por dentro'] },
    { id: 'trato', nome: 'Trato Completo', curto: 'trato completo', duracaoMin: 120, peso: 0.20,
      preco: { P: 130, M: 150, G: 180 }, incluiExtras: ['cera'],
      desc: 'Aquele trato no carro: detalhe por detalhe, com cera protetora.',
      resumo: 'completa + cera, frisos, soleiras e plásticos renovados',
      inclui: ['Tudo da Completa', 'Cera protetora na pintura', 'Frisos, soleiras e emblemas no pincel', 'Plásticos externos renovados'] }
  ],

  /* Adicionais — VALORES E DURAÇÕES DE EXEMPLO. preco pode ser número ou {P, M, G}. */
  extras: [
    { id: 'cera', nome: 'Cera protetora', preco: { P: 30, M: 35, G: 45 }, duracaoMin: 20, chance: 0.22,
      desc: 'Brilho e proteção contra sol e chuva.' },
    { id: 'aroma', nome: 'Aromatização', preco: 12, duracaoMin: 0, chance: 0.25,
      desc: 'Cheirinho de carro limpo por dias.' },
    { id: 'motor', nome: 'Lavagem de motor', preco: 45, duracaoMin: 30, chance: 0.10,
      desc: 'Desengraxe e proteção dos plásticos do cofre.' },
    { id: 'farois', nome: 'Polimento de faróis', preco: 80, duracaoMin: 40, chance: 0.07,
      desc: 'Tira o amarelado e devolve a luz.' },
    { id: 'higienizacao', nome: 'Higienização interna', preco: { P: 200, M: 230, G: 270 }, duracaoMin: 180, chance: 0.06,
      desc: 'Bancos, carpete e teto: tira mancha, cheiro e ácaro. Ideal pra quem anda com criança e cachorro.' },
    { id: 'polimento', nome: 'Polimento de pintura', preco: { P: 260, M: 310, G: 370 }, duracaoMin: 180, chance: 0.05,
      desc: 'Remove riscos leves e devolve o brilho.' }
  ],

  /* Plano Família (sugerido) — EXEMPLO, calculado sobre a Lavagem Completa.
     Cada carro a mais da mesma família ganha desconto extra. */
  plano: {
    nome: 'Plano Família',
    servico: 'completa',
    opcoes: [
      { id: 'quinzenal', nome: 'Quinzenal', lavagens: 2, desconto: 0.10 },
      { id: 'semanal', nome: 'Semanal', lavagens: 4, desconto: 0.20 }
    ],
    descontoCarroAdicional: 0.10,
    maxCarros: 4
  },

  /* Movimento estimado (sem dado público detalhado): fim de tarde e fim de semana mais cheios,
     madrugada vazia. Usado nos dados de exemplo do sistema e para sugerir horário sem fila. */
  movimento: {
    dia: { 0: 0.80, 1: 0.45, 2: 0.45, 3: 0.55, 4: 0.60, 5: 0.90, 6: 1.00 },
    hora: { 0: 0.15, 1: 0.10, 2: 0.08, 3: 0.06, 4: 0.06, 5: 0.10, 6: 0.20, 7: 0.35, 8: 0.50, 9: 0.60,
            10: 0.75, 11: 0.70, 12: 0.55, 13: 0.60, 14: 0.75, 15: 0.80, 16: 0.80, 17: 0.85, 18: 0.90,
            19: 0.80, 20: 0.60, 21: 0.45, 22: 0.30, 23: 0.20 }
  }
};
