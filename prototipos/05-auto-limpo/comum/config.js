/* ==========================================================================
   AUTO LIMPO — configuração única da loja (protótipo AVO Soluções Digitais)
   Usada pelas três páginas: landing-page, whatsapp (demo) e sistema.
   Para trocar preços, serviços, adicionais, durações, horário ou vagas,
   edite SÓ este arquivo.
   Dados reais (conferidos em 15/12/2026): nome, endereço, WhatsApp, Instagram,
   "desde 2021", horário e nota no Google, trechos de avaliações, serviços dos
   destaques do Instagram e o serviço para carro inundado (post da loja de 15/12/2026).
   PREÇOS, DURAÇÕES, PRAZOS, VAGAS, PAGAMENTOS E PASSOS SÃO VALORES DE EXEMPLO
   até a loja confirmar.
   ========================================================================== */

/* Nome da pasta da loja. Também é o id da loja no Firestore: lojas/{LOJA_ID} */
var LOJA_ID = '05-auto-limpo';

/* Modo real (login e banco de dados de verdade, grátis no Firebase Spark):
   cole aqui o objeto de configuração do seu app web do Firebase.
   Enquanto estiver null, as páginas funcionam em MODO DEMONSTRAÇÃO
   (dados só neste navegador, no localStorage). Passo a passo no LEIA-ME.md. */
var FIREBASE_CONFIG = null;

var CONFIG_LOJA = {
  id: LOJA_ID,
  armazenamento: 'avo-05-auto-limpo-v1',              // chave do localStorage no modo demonstração
  nome: 'Auto Limpo',
  nomeCurto: 'Auto Limpo',
  tagline: 'Estética e Lavagem',                      // nome do perfil no Instagram
  desde: 2021,
  selo: '5 anos atendendo com excelência',            // selo real usado nos posts da loja
  whatsapp: '5551983460065',                          // real: ficha do Google e posts da loja
  whatsappExibicao: '(51) 98346-0065',
  instagram: 'auto_limpo',
  endereco: 'Av. Bernardino Silveira Amorim, 3885 - Rubem Berta, Porto Alegre - RS, 91170-680',
  bairro: 'Rubem Berta · Zona Norte',
  google: { nota: '5,0', avaliacoes: 203, conferidoEm: '15/12/2026' },
  /* Trechos reais de avaliações do Google (atribuir a "cliente no Google") */
  avaliacoesReais: [
    'Serviço executado com perfeição, limpeza de todos os detalhes do veículo.',
    'Ótimo atendimento dos funcionários, com ótimos serviços!',
    'O carro ficou realmente muito limpo, capricharam nos detalhes.'
  ],

  horario: {
    dias: [1, 2, 3, 4, 5, 6],                         // 0 = domingo ... 6 = sábado (domingo fechado, real)
    abre: '08:00',
    fecha: '18:00',                                   // segunda a sábado, 8h–18h (real, ficha do Google)
    intervaloMin: 30,                                 // grade da agenda
    /* Feriados de data fixa: fechado no site, no robô e no sistema (CONFIRMAR com a loja).
       Se a loja abrir em algum, é só apagar a data daqui. */
    feriados: {
      '01-01': 'Ano-Novo', '02-02': 'Navegantes', '04-21': 'Tiradentes', '05-01': 'Dia do Trabalho',
      '09-07': 'Independência', '09-20': 'Revolução Farroupilha', '10-12': 'Nossa Senhora Aparecida',
      '11-02': 'Finados', '11-15': 'Proclamação da República', '11-20': 'Consciência Negra', '12-25': 'Natal'
    },
    resumo: 'Segunda a sábado, das 8h às 18h'
  },

  boxes: ['Vaga 1', 'Vaga 2'],                        // EXEMPLO: confirmar quantos carros ao mesmo tempo
  rotuloBox: 'Vaga',

  encaixe: { permite: true, toleranciaMin: 15 },

  pagamentos: [                                       // EXEMPLO: confirmar formas aceitas
    { id: 'pix', nome: 'Pix' },
    { id: 'credito', nome: 'Crédito' },
    { id: 'debito', nome: 'Débito' },
    { id: 'dinheiro', nome: 'Dinheiro' }
  ],

  portes: {
    P: { nome: 'Hatch / compacto', curto: 'hatch', ex: 'Gol, Onix, HB20, Palio, Ka' },
    M: { nome: 'Sedã / SUV compacto', curto: 'sedã/SUV compacto', ex: 'Prisma, Voyage, Logan, Creta, Duster' },
    G: { nome: 'SUV grande / picape / van', curto: 'SUV/picape/van', ex: 'S10, Hilux, Spin, Doblò, Strada dupla' }
  },

  /* Modelos usados só nos dados de exemplo do sistema */
  modelosExemplo: {
    P: ['Gol', 'Onix', 'HB20', 'Palio', 'Ka', 'Sandero', 'Fox'],
    M: ['Prisma', 'Voyage', 'Logan', 'Creta', 'Duster', 'Siena', 'Corolla'],
    G: ['S10', 'Hilux', 'Spin', 'Doblò', 'Strada', 'Toro', 'Compass']
  },

  /* Serviços — VALORES E DURAÇÕES DE EXEMPLO.
     peso = frequência nos dados de exemplo. passos = o "passo a passo" (a loja tem um destaque
     com esse nome no Instagram): aparece na landing e vira checklist no sistema. */
  servicos: [
    { id: 'geral', nome: 'Lavagem Geral', curto: 'lavagem geral', duracaoMin: 60, peso: 0.40,
      preco: { P: 60, M: 70, G: 85 }, entrega: 'no mesmo dia',
      desc: 'Por fora e por dentro, para o carro voltar limpo para a semana.',
      resumo: 'lataria, rodas, vidros, aspiração e painel',
      passos: ['Enxágue e shampoo', 'Rodas e caixas de roda', 'Aspiração', 'Painel e portas', 'Vidros', 'Pretinho nos pneus'] },
    { id: 'detalhada', nome: 'Lavagem Detalhada', curto: 'lavagem detalhada', duracaoMin: 150, peso: 0.32, destaque: 'A especialidade da casa',
      preco: { P: 130, M: 150, G: 180 }, entrega: 'no mesmo dia',
      desc: 'Detalhe por detalhe: canto, friso, dobradiça e saída de ar, no pincel.',
      resumo: 'lavagem geral + cantos no pincel, portas, plásticos e acabamento',
      passos: ['Enxágue e shampoo', 'Rodas e caixas de roda', 'Frisos e emblemas no pincel', 'Dobradiças e batentes', 'Aspiração completa', 'Painel e saídas de ar no pincel', 'Vidros por dentro e por fora', 'Plásticos e pretinho', 'Conferência final'] },
    { id: 'higienizacao', nome: 'Higienização Interna', curto: 'higienização', duracaoMin: 240, peso: 0.18,
      preco: { P: 250, M: 290, G: 340 }, entrega: 'no mesmo dia ou no dia seguinte, conforme a secagem',
      desc: 'Bancos, carpete, teto e portas lavados a fundo: tira mancha, cheiro e sujeira antiga.',
      resumo: 'bancos, carpete, teto, portas e painel',
      passos: ['Aspiração completa', 'Bancos', 'Carpete e tapetes', 'Teto e colunas', 'Portas e painel', 'Secagem', 'Conferência final'] },
    { id: 'enchente', nome: 'Carro inundado', curto: 'recuperação de carro inundado', duracaoMin: 480, duracaoFixa: true, peso: 0.10, prioridade: true, aPartirDe: true,
      preco: { P: 700, M: 800, G: 950 }, entrega: '2 a 3 dias, conforme a secagem', incluiExtras: ['carpete', 'couro'],
      desc: 'Entrou água da chuva? A gente desmonta, lava o carpete, troca os feltros e faz a lavagem geral.',
      resumo: 'lavagem de carpete, troca dos feltros, lavagem geral e hidratação do couro',
      passos: ['Retirada de bancos e carpete', 'Extração da água', 'Lavagem do carpete', 'Troca dos feltros', 'Lavagem geral', 'Limpeza e hidratação do couro', 'Secagem', 'Montagem', 'Conferência final'] }
  ],

  /* Triagem do carro inundado (usada na landing e no robô) — ORIENTAÇÃO DE EXEMPLO, conferir com a loja */
  enchente: {
    niveis: [
      { id: 'tapete', nome: 'Só molhou o tapete', orientacao: 'Costuma resolver com a lavagem do carpete e a secagem. Quanto antes trouxer, menor a chance de cheiro.' },
      { id: 'banco', nome: 'Chegou no banco', orientacao: 'Aqui entram o carpete, os feltros e os bancos. Traga o quanto antes.' },
      { id: 'painel', nome: 'Passou do banco', orientacao: 'Não ligue o carro. Primeiro um mecânico ou eletricista precisa liberar; depois a limpeza é com a gente.' }
    ],
    aviso: 'Não ligue o carro se a água passou do assoalho.'
  },

  /* Adicionais (destaques reais do Instagram e fotos do Google) — VALORES E DURAÇÕES DE EXEMPLO. */
  extras: [
    { id: 'motor', nome: 'Lavagem de motor', preco: 70, duracaoMin: 40, chance: 0.15,
      desc: 'Cofre do motor limpo e com os plásticos protegidos.' },
    { id: 'selante', nome: 'Selante na lataria', preco: { P: 80, M: 95, G: 120 }, duracaoMin: 40, chance: 0.14,
      desc: 'Brilho e proteção: a água escorre e a sujeira gruda menos.' },
    { id: 'farois', nome: 'Polimento de faróis', preco: 100, duracaoMin: 60, chance: 0.12,
      desc: 'Com a fita protegendo a pintura, tira o amarelado e devolve a luz.' },
    { id: 'revitalizacao', nome: 'Revitalização de plásticos', preco: 60, duracaoMin: 30, chance: 0.12,
      desc: 'Plástico cinza e queimado de sol volta a ficar escuro.' },
    { id: 'couro', nome: 'Limpeza e hidratação de couro', preco: 120, duracaoMin: 60, chance: 0.08,
      desc: 'Limpa e hidrata para o couro não ressecar nem rachar.' },
    { id: 'carpete', nome: 'Limpeza de carpete', preco: 110, duracaoMin: 60, chance: 0.08,
      desc: 'Só o carpete e os tapetes, para quem não precisa da higienização toda.' }
  ],

  /* Movimento estimado (sem dado público detalhado): sábado e fim de tarde mais cheios. */
  movimento: {
    dia: { 1: 0.50, 2: 0.50, 3: 0.55, 4: 0.60, 5: 0.85, 6: 1.00 },
    hora: { 8: 0.70, 9: 0.85, 10: 0.90, 11: 0.70, 12: 0.45, 13: 0.60, 14: 0.75, 15: 0.75, 16: 0.65, 17: 0.45 }
  }
};
