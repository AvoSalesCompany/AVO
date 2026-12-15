/* ==========================================================================
   MAP PERSONAL CAR — configuração única da loja (protótipo AVO Soluções Digitais)
   Usada pelas três páginas: site, whatsapp (demo) e sistema.
   Para trocar preços, serviços, adicionais, durações, horário ou baias,
   edite SÓ este arquivo.
   Dados reais (conferidos em 13/12/2026): nome, endereço, WhatsApp, Instagram,
   "desde 2020", lista de serviços (Instagram, Google e Facebook), nota no Google
   e o lema da própria loja. Horário: resumo do Google, CONFIRMAR com a loja.
   PREÇOS, DURAÇÕES, BAIAS, GARANTIAS, PAGAMENTOS E PLANO SÃO VALORES DE EXEMPLO
   até a loja confirmar.
   ========================================================================== */

/* Nome da pasta da loja. Também é o id da loja no Firestore: lojas/{LOJA_ID} */
var LOJA_ID = '04-map-personal-car';

/* Modo real (login e banco de dados de verdade, grátis no Firebase Spark):
   cole aqui o objeto de configuração do seu app web do Firebase.
   Enquanto estiver null, as páginas funcionam em MODO DEMONSTRAÇÃO
   (dados só neste navegador, no localStorage). Passo a passo no LEIA-ME.md. */
var FIREBASE_CONFIG = null;

var CONFIG_LOJA = {
  id: LOJA_ID,
  armazenamento: 'avo-04-map-personal-car-v1',       // chave do localStorage no modo demonstração
  nome: 'MAP Personal Car',
  nomeCurto: 'MAP',
  tagline: 'Estética Automotiva Premium',
  desde: 2020,
  slogan: 'Referência em cuidados automotivos desde 2020',          // bio real do Instagram
  lema: 'Cuidamos do seu carro como se fosse nosso!',               // frase real da página no Facebook
  conceito: 'O novo conceito em cuidar bem de seu carro',            // frase real da página no Facebook
  whatsapp: '5551981828722',                          // real: link da bio do Instagram e ficha do Google
  whatsappExibicao: '(51) 98182-8722',
  instagram: 'mappersonalcar',
  instagramSeguidores: '3,1 mil',
  endereco: 'Av. Nemoto, 316 - São Sebastião, Porto Alegre - RS, 91060-140',
  bairro: 'São Sebastião · Zona Norte',
  perto: ['Jardim Lindóia', 'Cristo Redentor', 'Jardim São Pedro'],
  google: { nota: '5,0', avaliacoes: 210, conferidoEm: '13/12/2026' },
  /* Sem trechos de avaliações conferidos: não inventar depoimentos. */
  avaliacoesReais: [],

  horario: {
    dias: [1, 2, 3, 4, 5, 6],                         // 0 = domingo ... 6 = sábado (domingo fechado)
    abre: '07:30',
    fecha: '17:30',                                   // seg a sex 7h30–17h30 (Google, confirmar)
    porDia: { 6: { abre: '08:00', fecha: '12:00' } }, // sábado 8h–12h (Google, confirmar)
    intervaloMin: 30,                                 // grade da agenda
    /* Feriados de data fixa: fechado no site, no robô e no sistema (CONFIRMAR com a loja).
       Se a loja abrir em algum, é só apagar a data daqui. */
    feriados: {
      '01-01': 'Ano-Novo', '02-02': 'Navegantes', '04-21': 'Tiradentes', '05-01': 'Dia do Trabalho',
      '09-07': 'Independência', '09-20': 'Revolução Farroupilha', '10-12': 'Nossa Senhora Aparecida',
      '11-02': 'Finados', '11-15': 'Proclamação da República', '11-20': 'Consciência Negra', '12-25': 'Natal'
    },
    resumo: 'Seg a sex, 7h30 às 17h30 · Sáb, 8h às 12h'
  },

  /* Estúdio com baias (EXEMPLO: confirmar quantos carros trabalham ao mesmo tempo) */
  boxes: ['Baia 1', 'Baia 2', 'Baia 3'],
  rotuloBox: 'Baia',

  encaixe: { permite: false, toleranciaMin: 15 },     // estética premium: só com horário marcado

  pagamentos: [                                       // EXEMPLO: confirmar formas aceitas
    { id: 'pix', nome: 'Pix' },
    { id: 'credito', nome: 'Crédito (até 6x)' },
    { id: 'debito', nome: 'Débito' },
    { id: 'dinheiro', nome: 'Dinheiro' }
  ],

  portes: {
    P: { nome: 'Hatch / compacto', curto: 'hatch', ex: 'Polo, HB20, Onix, 208, Mini Cooper' },
    M: { nome: 'Sedã / SUV médio', curto: 'sedã/SUV médio', ex: 'Corolla, Civic, Compass, BMW 320i, Audi A3' },
    G: { nome: 'SUV grande / picape', curto: 'SUV grande/picape', ex: 'Hilux, SW4, Ranger, Commander, Volvo XC60' }
  },

  /* Modelos usados só nos dados de exemplo do sistema (público de estética premium) */
  modelosExemplo: {
    P: ['Polo GTS', 'Mini Cooper', 'HB20', 'Onix', '208 GT', 'Golf GTI', 'Fiat Pulse'],
    M: ['Corolla', 'Civic', 'Compass', 'BMW 320i', 'Audi A3', 'Mercedes C200', 'Taos', 'Corolla Cross'],
    G: ['Hilux', 'SW4', 'Ranger', 'Commander', 'Volvo XC60', 'Amarok V6', 'BMW X5']
  },

  /* Serviços reais da loja — VALORES, DURAÇÕES E GARANTIAS DE EXEMPLO.
     peso = frequência nos dados de exemplo do sistema.
     entrega: quando o carro volta para o cliente (texto exibido). */
  servicos: [
    { id: 'detalhada', nome: 'Lavagem Detalhada', curto: 'detalhada', duracaoMin: 120, peso: 0.34,
      preco: { P: 120, M: 140, G: 170 }, entrega: 'no mesmo dia',
      desc: 'A lavagem feita com técnica: pincel em cada detalhe, produto certo em cada superfície.',
      resumo: 'carroceria, rodas, caixas de roda, frisos, interior aspirado e plásticos',
      inclui: ['Pré-lavagem com espuma ativa', 'Lavagem técnica com luva e dois baldes', 'Rodas, pneus e caixas de roda', 'Frisos, emblemas e soleiras no pincel', 'Interior aspirado e painel limpo', 'Vidros por dentro e por fora'] },
    { id: 'higienizacao', nome: 'Higienização Interna', curto: 'higienização', duracaoMin: 240, peso: 0.20,
      preco: { P: 280, M: 330, G: 390 }, entrega: 'no mesmo dia',
      desc: 'Bancos, carpete, teto e portas limpos a fundo: tira mancha, cheiro e ácaro.',
      resumo: 'extração de bancos e carpete, teto, portas, painel e dutos',
      inclui: ['Extração de bancos e carpetes', 'Limpeza de teto, portas e colunas', 'Painel, console e saídas de ar', 'Secagem controlada'] },
    { id: 'polimento', nome: 'Polimento Técnico', curto: 'polimento', duracaoMin: 420, peso: 0.16,
      preco: { P: 550, M: 650, G: 790 }, entrega: 'no mesmo dia',
      desc: 'Correção da pintura em etapas: tira riscos, marcas de lavagem e devolve a profundidade do brilho.',
      resumo: 'descontaminação, correção em etapas e refino',
      inclui: ['Descontaminação química e com clay bar', 'Medição de camada da pintura', 'Correção (corte) e refino', 'Proteção final com selante'] },
    { id: 'vitrificacao', nome: 'Vitrificação de Pintura', curto: 'vitrificação', duracaoMin: 480, peso: 0.10,
      preco: { P: 1200, M: 1400, G: 1650 }, entrega: 'no dia seguinte (cura do produto)', garantia: 'até 3 anos',
      incluiExtras: ['vitrificacaoPlasticos'],
      desc: 'Proteção cerâmica sobre a pintura já polida: brilho de vitrine, água escorrendo e lavagem bem mais fácil.',
      resumo: 'polimento técnico + vitrificação de pintura e plásticos',
      inclui: ['Tudo do Polimento Técnico', 'Vitrificação cerâmica da pintura', 'Vitrificação dos plásticos externos', 'Cura em ambiente coberto', 'Certificado de garantia'] },
    { id: 'martelinho', nome: 'Martelinho de Ouro', curto: 'martelinho', duracaoMin: 120, peso: 0.12,
      preco: { P: 200, M: 200, G: 250 }, aPartirDe: true, entrega: 'no mesmo dia (conforme o amassado)',
      desc: 'Desamassa sem pintar e sem massa: a pintura original do carro fica intacta.',
      resumo: 'reparo de amassados sem repintura (valor por avaliação)',
      inclui: ['Avaliação do amassado na hora', 'Reparo sem massa e sem pintura', 'Preserva a pintura original'] },
    { id: 'vistoria', nome: 'Vistoria de Compra', curto: 'vistoria', duracaoMin: 60, peso: 0.08,
      preco: { P: 150, M: 150, G: 180 }, entrega: 'laudo na hora',
      desc: 'Vai comprar um carro? A gente olha pintura, repintura, batidas e estado geral antes de você fechar negócio.',
      resumo: 'medição de pintura, estrutura aparente e estado geral',
      inclui: ['Medição de camada em todas as peças', 'Sinais de batida e repintura', 'Estado de interior, pneus e vidros', 'Relatório com fotos'] }
  ],

  /* Adicionais reais da loja — VALORES E DURAÇÕES DE EXEMPLO. preco pode ser número ou {P, M, G}. */
  extras: [
    { id: 'motor', nome: 'Lavagem técnica de motor', preco: 90, duracaoMin: 40, chance: 0.15,
      desc: 'Desengraxe seguro e proteção dos plásticos do cofre.' },
    { id: 'farois', nome: 'Restauração de faróis', preco: 150, duracaoMin: 60, chance: 0.10,
      desc: 'Tira o amarelado, devolve a luz e protege com verniz.' },
    { id: 'vidros', nome: 'Cristalização dos vidros', preco: 120, duracaoMin: 40, chance: 0.10,
      desc: 'A chuva escorre sozinha: mais visibilidade dirigindo.' },
    { id: 'chuvaAcida', nome: 'Remoção de chuva ácida', preco: { P: 180, M: 210, G: 250 }, duracaoMin: 90, chance: 0.06,
      desc: 'Tira as manchas de chuva ácida e respingos da pintura e dos vidros.' },
    { id: 'couro', nome: 'Hidratação de couro', preco: 160, duracaoMin: 60, chance: 0.08,
      desc: 'Limpeza e hidratação dos bancos de couro, sem ressecar.' },
    { id: 'oxi', nome: 'Oxi-sanitização', preco: 90, duracaoMin: 30, chance: 0.10,
      desc: 'Ozônio no interior: elimina odores, fungos e bactérias.' },
    { id: 'filtroAr', nome: 'Troca do filtro do ar-condicionado', preco: 80, duracaoMin: 20, chance: 0.10,
      desc: 'Ar mais limpo e sem cheiro de mofo.' },
    { id: 'vitrificacaoPlasticos', nome: 'Vitrificação de plásticos', preco: 220, duracaoMin: 60, chance: 0.04,
      desc: 'Plásticos externos pretinhos e protegidos do sol por muito mais tempo.' }
  ],

  /* Motos: a loja atende (destaque real no Instagram); orçamento pelo WhatsApp. */
  motos: { atende: true, comoAgendar: 'orçamento pelo WhatsApp' },

  /* Plano de manutenção (sugestão para a loja validar) — EXEMPLO, sobre a Lavagem Detalhada.
     Ideia: quem vitrificou volta para manter a proteção. */
  plano: {
    nome: 'Manutenção MAP',
    servico: 'detalhada',
    opcoes: [
      { id: 'mensal', nome: 'Mensal', lavagens: 1, desconto: 0.10 },
      { id: 'quinzenal', nome: 'Quinzenal', lavagens: 2, desconto: 0.15 }
    ],
    obs: 'Recomendado para carros vitrificados: mantém a garantia em dia.'
  },

  /* Movimento estimado (sem dado público detalhado): manhã cedo é a entrada dos carros,
     sábado só manhã. Usado nos dados de exemplo do sistema. */
  movimento: {
    dia: { 1: 0.70, 2: 0.65, 3: 0.70, 4: 0.75, 5: 0.90, 6: 0.80 },
    hora: { 7: 0.90, 8: 1.00, 9: 0.80, 10: 0.60, 11: 0.50, 12: 0.30, 13: 0.50, 14: 0.55, 15: 0.40, 16: 0.25, 17: 0.10 }
  }
};
