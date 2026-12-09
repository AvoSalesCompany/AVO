/* ==========================================================================
   LAVAGEM AUTOMOTIVA JR — configuração única da loja (protótipo AVO)
   Usada pelas três páginas: landing-page, whatsapp (demo) e sistema.
   Para trocar preços, serviços, extras, durações, horário ou boxes,
   edite SÓ este arquivo.
   Dados reais (conferidos no Google em 09/12/2026): nome, endereço, horário,
   nota, regra de chuva, pagamentos. PREÇOS, DURAÇÕES, BOXES E PLANO SÃO
   VALORES DE EXEMPLO até a loja confirmar.
   ========================================================================== */

/* Nome da pasta da loja. Também é o id da loja no Firestore: lojas/{LOJA_ID} */
var LOJA_ID = '01-lavagem-jr';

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
  armazenamento: 'avo-01-lavagem-jr-v1',          // chave do localStorage no modo demonstração
  nome: 'Lavagem Automotiva JR',
  nomeCurto: 'Lavagem JR',
  whatsapp: '5551900000000',                       // NÚMERO DA LOJA AQUI (fictício: a loja não tem telefone público)
  whatsappExibicao: '(51) 90000-0000',
  endereco: 'Av. Protásio Alves, 3654 - Petrópolis, Porto Alegre - RS, 90410-007',
  google: { nota: '5,0', avaliacoes: 919, conferidoEm: '09/12/2026' },

  horario: {
    dias: [1, 2, 3, 4, 5, 6],                      // 0 = domingo ... 6 = sábado (segunda a sábado)
    abre: '08:00',
    fecha: '17:00',
    intervaloMin: 30,                              // grade da agenda
    fechaComChuva: true                            // "Não abrimos em dias de chuva!" (aviso da loja)
  },

  boxes: ['Box 1', 'Box 2'],                       // EXEMPLO: confirmar quantos carros a JR lava ao mesmo tempo

  pagamentos: [
    { id: 'credito', nome: 'Crédito' },
    { id: 'debito', nome: 'Débito' },
    { id: 'aproximacao', nome: 'Aproximação (NFC)' }
  ],

  portes: {
    P: { nome: 'Hatch / compacto', curto: 'hatch', ex: 'Ex.: Gol, Onix, HB20, Kwid' },
    M: { nome: 'Sedã / médio', curto: 'sedã', ex: 'Ex.: Virtus, Corolla, Cronos' },
    G: { nome: 'SUV / picape', curto: 'SUV/picape', ex: 'Ex.: Compass, Creta, Hilux' }
  },

  /* Serviços — VALORES E DURAÇÕES DE EXEMPLO */
  servicos: [
    { id: 'externa', nome: 'Lavagem externa', curto: 'externa', duracaoMin: 30,
      preco: { P: 40, M: 45, G: 55 },
      desc: 'Pro carro que só precisa tirar o pó da semana.',
      resumo: 'carroceria, vidros por fora, rodas e pretinho',
      inclui: ['Carroceria e vidros por fora', 'Rodas e caixas de roda', 'Pretinho nos pneus'] },
    { id: 'completa', nome: 'Lavagem completa', curto: 'completa', duracaoMin: 60,
      preco: { P: 60, M: 70, G: 85 }, destaque: 'Melhor custo-benefício',
      desc: 'Por fora e por dentro, com o capricho que virou nota 5,0.',
      resumo: 'externa + aspiração, painel, portas, porta-copos e vidros por dentro',
      inclui: ['Tudo da externa', 'Aspiração de bancos e tapetes', 'Painel, portas, porta-copos e freio de mão', 'Vidros por dentro'] },
    { id: 'cera', nome: 'Completa com cera', curto: 'completa com cera', duracaoMin: 90,
      preco: { P: 90, M: 100, G: 120 },
      desc: 'Brilho que dura mais e proteção pra pintura encarar sol e chuva.',
      resumo: 'tudo da completa + cera protetora na pintura',
      inclui: ['Tudo da completa', 'Cera protetora na pintura', 'Acabamento nos plásticos externos'] }
  ],

  /* Extras — VALORES E DURAÇÕES DE EXEMPLO */
  extras: [
    { id: 'motor', nome: 'Lavagem de motor', preco: 50, duracaoMin: 30 },
    { id: 'bancos', nome: 'Higienização dos bancos', preco: 150, duracaoMin: 90 },
    { id: 'aroma', nome: 'Aromatização', preco: 15, duracaoMin: 0 }
  ],

  /* Plano mensal sugerido — EXEMPLO */
  plano: {
    descontos: { 2: 0.10, 3: 0.15, 4: 0.20, 5: 0.20, 6: 0.25, 7: 0.25, 8: 0.25 },
    nomes: { 2: 'Plano Quinzenal', 4: 'Plano Semanal', 8: 'Plano Duas por Semana' }
  },

  /* Movimento (Google): mais cheio nas tardes de quarta, sexta e sábado; pico perto das 14h.
     Pesos qualitativos usados para sugerir "horário com menos fila" (estimativa). */
  movimento: {
    dia: { 1: 0.30, 2: 0.35, 3: 0.75, 4: 0.50, 5: 0.75, 6: 0.85 },
    hora: { 8: 0.20, 9: 0.30, 10: 0.40, 11: 0.45, 12: 0.50, 13: 0.70, 14: 1.00, 15: 0.85, 16: 0.60 }
  }
};
