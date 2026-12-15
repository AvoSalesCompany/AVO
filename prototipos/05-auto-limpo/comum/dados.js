/* ==========================================================================
   AUTO LIMPO — camada de dados (protótipo AVO Soluções Digitais)
   (mesma base testada da Lavagem JR; adaptada: preço de adicional por porte,
   adicionais já incluídos no serviço, dados de exemplo lidos do config
   e expediente diferente por dia da semana: C.horario.porDia)
   A MESMA interface (window.Dados) funciona em dois modos:
   • DEMONSTRAÇÃO (FIREBASE_CONFIG = null, padrão): localStorage, chave
     CONFIG_LOJA.armazenamento = { agendamentos: [...], config: {...}, membros: [...] }.
     Login de demonstração: dono@demo.com / funcionario@demo.com, senha demo1234.
   • REAL (FIREBASE_CONFIG preenchido em comum/config.js): Firebase Auth (e-mail
     e senha) + Cloud Firestore, plano gratuito Spark. O SDK compat é carregado
     por <script> dinâmico só neste modo.
   Firestore: lojas/{LOJA_ID}/agendamentos/{id}   (dados completos, só equipe lê)
              lojas/{LOJA_ID}/ocupacao/{data_hhmm_box} (só data, hora e box: leitura pública)
              lojas/{LOJA_ID}/membros/{uid}        ({papel, nome, email})
              lojas/{LOJA_ID}/convites/{email}     (convite do dono para funcionário)
   Carregar com <script src="../comum/config.js"> e depois <script src="../comum/dados.js">.
   ========================================================================== */
(function (global) {
  'use strict';

  var C = global.CONFIG_LOJA;
  var LOJA = global.LOJA_ID || C.id;
  var KEY = C.armazenamento;
  var SKEY = KEY + '-sessao';
  var FB = global.FIREBASE_CONFIG;
  var MODO = FB && FB.apiKey ? 'real' : 'demo';
  var SDK = 'https://www.gstatic.com/firebasejs/10.12.2/';
  var SENHA_DEMO = 'demo1234';
  var MEMBROS_DEMO = [
    { id: 'demo-dono', email: 'dono@demo.com', nome: 'Dono da Auto Limpo', papel: 'dono' },
    { id: 'demo-func', email: 'funcionario@demo.com', nome: 'Equipe da lavagem', papel: 'funcionario' }
  ];
  var STATUS = ['agendado', 'em_servico', 'pronto', 'entregue', 'cancelado'];

  /* ---------------- utilidades ---------------- */
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function hm2min(h) { var p = String(h).split(':'); return (+p[0]) * 60 + (+(p[1] || 0)); }
  function min2hm(m) { return pad(Math.floor(m / 60)) + ':' + pad(m % 60); }
  function agoraPOA() { return new Date(Date.now() - 3 * 3600e3); } // Porto Alegre: UTC-3, sem horário de verão
  function hojeISO() { return agoraPOA().toISOString().slice(0, 10); }
  function agoraMin() { var d = agoraPOA(); return d.getUTCHours() * 60 + d.getUTCMinutes(); }
  function diaSemana(iso) { return new Date(iso + 'T12:00:00Z').getUTCDay(); }
  function somaDias(iso, n) { var d = new Date(iso + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
  function isoPOA(data, hora) { return new Date(data + 'T' + hora + ':00-03:00').toISOString(); }
  function servico(id) { for (var i = 0; i < C.servicos.length; i++) if (C.servicos[i].id === id) return C.servicos[i]; return null; }
  function extra(id) { for (var i = 0; i < C.extras.length; i++) if (C.extras[i].id === id) return C.extras[i]; return null; }
  /* adicionais válidos e que ainda não estão incluídos no serviço (ex.: a Detalhada já tem cera) */
  function extrasValidos(tipo, extras) {
    var s = servico(tipo), inc = (s && s.incluiExtras) || [], vistos = {};
    return (extras || []).filter(function (x) { if (!extra(x) || inc.indexOf(x) > -1 || vistos[x]) return false; vistos[x] = 1; return true; });
  }
  function precoExtra(id, porte) {
    var e = typeof id === 'string' ? extra(id) : id;
    if (!e) return 0;
    return typeof e.preco === 'object' ? (e.preco[porte] != null ? e.preco[porte] : e.preco.M) : e.preco;
  }
  function duracao(tipo, extras) {
    var s = servico(tipo), d = s ? s.duracaoMin : 30;
    if (s && s.duracaoFixa) return s.duracaoMin;   /* serviço de mais de um dia: os adicionais cabem no prazo, sem aumentar a vaga */
    extrasValidos(tipo, extras).forEach(function (x) { d += extra(x).duracaoMin; });
    return Math.max(C.horario.intervaloMin, d);
  }
  function valor(tipo, porte, extras) {
    var s = servico(tipo), v = s && s.preco[porte] != null ? s.preco[porte] : 0;
    extrasValidos(tipo, extras).forEach(function (x) { v += precoExtra(x, porte); });
    return v;
  }
  function blocos(hora, dur) {
    var ini = hm2min(hora), passo = C.horario.intervaloMin, n = Math.max(1, Math.ceil((dur || passo) / passo)), out = [];
    for (var i = 0; i < n; i++) out.push(min2hm(ini + i * passo));
    return out;
  }
  function ocupacoesDe(lista, ignorarId) {
    var out = [];
    (lista || []).forEach(function (a) {
      if (!a || a.status === 'cancelado' || a.id === ignorarId || !a.box) return;
      blocos(a.hora, a.duracaoMin).forEach(function (h) { out.push({ data: a.data, hora: h, box: a.box, agendamentoId: a.id }); });
    });
    return out;
  }
  /* Horários de início livres num dia, para uma duração. Retorna [{hora:'HH:MM', box:n}].
     opts.agoraMin: minutos "agora" (para hoje); -1 ignora o relógio. opts.box: só esse box. */
  /* Expediente do dia: {abre, fecha} (C.horario.porDia[dia] sobrepõe abre/fecha padrão) ou null se fechado (dia sem atendimento ou feriado do config) */
  function feriado(data) { return (data && C.horario.feriados && C.horario.feriados[data.slice(5)]) || null; }
  function expediente(data) {
    if (!data || feriado(data)) return null;
    var dow = diaSemana(data);
    if (C.horario.dias.indexOf(dow) < 0) return null;
    var p = (C.horario.porDia && C.horario.porDia[dow]) || {};
    return { abre: p.abre || C.horario.abre, fecha: p.fecha || C.horario.fecha };
  }
  function calcularLivres(data, dur, ocupacoes, opts) {
    opts = opts || {};
    var ex = expediente(data);
    if (!ex) return [];
    var hoje = hojeISO();
    if (data < hoje && opts.agoraMin == null) return [];
    var ini = hm2min(ex.abre), fim = hm2min(ex.fecha), passo = C.horario.intervaloMin;
    var limite = opts.agoraMin != null ? opts.agoraMin : (data === hoje ? agoraMin() : -1);
    var busy = {};
    (ocupacoes || []).forEach(function (o) { if (o.data === data && o.agendamentoId !== opts.ignorarId) busy[o.hora + '|' + o.box] = true; });
    var out = [];
    for (var t = ini; t + dur <= fim; t += passo) {
      if (t <= limite) continue;
      var bl = blocos(min2hm(t), dur);
      for (var b = 1; b <= C.boxes.length; b++) {
        if (opts.box && opts.box !== b) continue;
        var livre = true;
        for (var k = 0; k < bl.length; k++) if (busy[bl[k] + '|' + b]) { livre = false; break; }
        if (livre) { out.push({ hora: min2hm(t), box: b }); break; }
      }
    }
    return out;
  }
  function soDigitos(t) { return String(t || '').replace(/\D/g, ''); }
  function formatarPlaca(p) {
    var s = String(p || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (/^[A-Z]{3}[0-9]{4}$/.test(s)) return s.slice(0, 3) + '-' + s.slice(3);   // padrão antigo AAA-9999
    if (/^[A-Z]{3}[0-9][A-Z][0-9]{2}$/.test(s)) return s;                       // Mercosul AAA9A99
    return null;
  }
  function formatarTelefone(t) {
    var d = soDigitos(t);
    if (d.length >= 12 && d.indexOf('55') === 0) d = d.slice(2);
    if (d.length === 11) return '(' + d.slice(0, 2) + ') ' + d.slice(2, 7) + '-' + d.slice(7);
    if (d.length === 10) return '(' + d.slice(0, 2) + ') ' + d.slice(2, 6) + '-' + d.slice(6);
    return t || '';
  }
  function linkWhats(tel, msg) {
    var d = soDigitos(tel);
    if (d.length === 10 || d.length === 11) d = '55' + d;
    if (!d) d = C.whatsapp;
    return 'https://wa.me/' + d + '?text=' + encodeURIComponent(msg || '');
  }
  function erro(msg, codigo) { var e = new Error(msg); e.codigo = codigo || 'erro'; return e; }
  function seguro(cb, arg) { try { cb(arg); } catch (e) { if (global.console) console.error(e); } }
  function novoId() { return 'ag' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
  function copia(o) { return JSON.parse(JSON.stringify(o)); }

  /* Monta um agendamento completo no formato combinado */
  function montar(d) {
    var agora = new Date().toISOString();
    var sv = d.servico || {}, cr = d.carro || {}, cl = d.cliente || {}, pg = d.pagamento || {};
    var tipo = sv.tipo || (C.servicos[1] || C.servicos[0]).id, porte = cr.porte || 'M', extras = extrasValidos(tipo, sv.extras);
    var desconto = Math.max(0, +sv.desconto || 0);
    var total = sv.valorTotal != null && sv.valorTotal !== '' ? +sv.valorTotal : Math.max(0, valor(tipo, porte, extras) - desconto);
    var status = STATUS.indexOf(d.status) > -1 ? d.status : 'agendado';
    var o = {
      id: d.id || novoId(),
      criadoEm: d.criadoEm || agora,
      origem: ['site', 'whatsapp', 'balcao'].indexOf(d.origem) > -1 ? d.origem : 'balcao',
      cliente: { nome: String(cl.nome || '').trim().slice(0, 80), telefone: soDigitos(cl.telefone).slice(0, 13) },
      carro: { placa: formatarPlaca(cr.placa) || '', modelo: String(cr.modelo || '').trim().slice(0, 40), porte: porte },
      servico: { tipo: tipo, extras: extras, desconto: desconto, valorTotal: total },
      data: d.data, hora: d.hora,
      duracaoMin: d.duracaoMin || duracao(tipo, extras),
      box: d.box ? +d.box : null,
      status: status,
      pagamento: { forma: pg.forma || null, pago: !!pg.pago },
      obs: String(d.obs || '').slice(0, 500),
      historicoStatus: d.historicoStatus || [{ status: status, em: agora }]
    };
    /* checklist do passo a passo, preenchido só pela equipe no sistema: { 'nome do passo': 'data ISO em que foi feito' } */
    if (d.passos && typeof d.passos === 'object') { o.passos = {}; Object.keys(d.passos).slice(0, 20).forEach(function (k) { if (d.passos[k]) o.passos[String(k).slice(0, 60)] = String(d.passos[k]).slice(0, 30); }); }
    return o;
  }
  function validar(a) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(a.data || '')) throw erro('Escolha o dia.', 'dia');
    if (!/^\d{2}:\d{2}$/.test(a.hora || '')) throw erro('Escolha o horário.', 'hora');
    if (!servico(a.servico.tipo)) throw erro('Escolha o tipo de lavagem.', 'servico');
    if (!C.portes[a.carro.porte]) throw erro('Escolha o porte do carro.', 'porte');
    if (a.cliente.nome.length < 2) throw erro('Informe o nome do cliente.', 'nome');
  }
  /* Escolhe o box (ou confere o escolhido) olhando as ocupações já salvas */
  function atribuirBox(a, ocupacoes, publico) {
    var opts = { ignorarId: a.id };
    if (!publico) opts.agoraMin = -1;
    if (a.box) opts.box = a.box;
    var livres = calcularLivres(a.data, a.duracaoMin, ocupacoes, opts);
    for (var i = 0; i < livres.length; i++) if (livres[i].hora === a.hora) { a.box = livres[i].box; return a; }
    throw erro('Esse horário acabou de ser ocupado. Escolha outro, por favor.', 'ocupado');
  }

  /* ---------------- ouvintes ---------------- */
  var ouvAg = [], ouvOc = [], ouvUser = [], usuario = null, okArmaz = true;

  /* ---------------- MODO DEMONSTRAÇÃO (localStorage) ---------------- */
  var mem = null;
  function ler() {
    if (mem) return mem;
    var obj = null;
    try { var raw = global.localStorage.getItem(KEY); obj = raw ? JSON.parse(raw) : null; } catch (e) { okArmaz = false; }
    mem = obj && typeof obj === 'object' ? obj : {};
    if (!Array.isArray(mem.agendamentos)) mem.agendamentos = [];
    if (!mem.config || typeof mem.config !== 'object') mem.config = { versao: 1, boxes: C.boxes.length };
    if (!Array.isArray(mem.membros)) mem.membros = MEMBROS_DEMO.slice();
    return mem;
  }
  function gravar() {
    try { global.localStorage.setItem(KEY, JSON.stringify(mem)); } catch (e) { okArmaz = false; }
    emitirDemo();
  }
  function emitirDemo() {
    var lista = copia(ler().agendamentos), oc = ocupacoesDe(lista);
    ouvAg.slice().forEach(function (cb) { seguro(cb, lista); });
    ouvOc.slice().forEach(function (cb) { seguro(cb, oc); });
  }
  function lerSessao() {
    try { var s = global.sessionStorage.getItem(SKEY) || global.localStorage.getItem(SKEY); return s ? JSON.parse(s) : null; } catch (e) { return null; }
  }
  function gravarSessao(u, lembrar) {
    try {
      global.sessionStorage.removeItem(SKEY); global.localStorage.removeItem(SKEY);
      if (u) (lembrar ? global.localStorage : global.sessionStorage).setItem(SKEY, JSON.stringify(u));
    } catch (e) { /* sessão só em memória */ }
  }
  if (MODO === 'demo') {
    global.addEventListener('storage', function (e) { if (e.key === KEY) { mem = null; emitirDemo(); } });
    try { global.localStorage.setItem(KEY + '-teste', '1'); global.localStorage.removeItem(KEY + '-teste'); } catch (e) { okArmaz = false; }
  }

  /* ---------------- MODO REAL (Firebase) ---------------- */
  var fb = { auth: null, db: null };
  function script(src) {
    return new Promise(function (res, rej) {
      var s = document.createElement('script');
      s.src = src; s.async = false;
      s.onload = res; s.onerror = function () { rej(erro('Não foi possível carregar o Firebase. Confira a internet.', 'rede')); };
      document.head.appendChild(s);
    });
  }
  function col(nome) { return fb.db.collection('lojas').doc(LOJA).collection(nome); }
  function idOcup(data, hora, box) { return data + '_' + hora.replace(':', '') + '_' + box; }
  function perfilReal(u) {
    return col('membros').doc(u.uid).get().then(function (s) {
      if (s.exists) { var d = s.data(); return { uid: u.uid, email: u.email, nome: d.nome || u.email, papel: d.papel }; }
      var email = String(u.email || '').toLowerCase();
      return col('convites').doc(email).get().then(function (c) {
        if (!c.exists) return { uid: u.uid, email: u.email, nome: u.email, papel: null };
        var cv = c.data();
        var membro = { papel: cv.papel, nome: cv.nome || u.email, email: email };
        return col('membros').doc(u.uid).set(membro).then(function () { return { uid: u.uid, email: u.email, nome: membro.nome, papel: membro.papel }; });
      });
    }).catch(function () { return { uid: u.uid, email: u.email, nome: u.email, papel: null }; });
  }
  function msgAuth(e) {
    var c = e && e.code || '';
    if (/invalid-credential|wrong-password|user-not-found|invalid-login/.test(c)) return 'E-mail ou senha incorretos.';
    if (/too-many-requests/.test(c)) return 'Muitas tentativas. Espere um pouco e tente de novo.';
    if (/email-already-in-use/.test(c)) return 'Este e-mail já tem conta. Use "Entrar" ou "Esqueci a senha".';
    if (/weak-password/.test(c)) return 'A senha precisa ter pelo menos 6 caracteres.';
    if (/invalid-email/.test(c)) return 'E-mail inválido.';
    if (/network/.test(c)) return 'Sem conexão. Confira a internet.';
    return e && e.message ? e.message : 'Algo deu errado. Tente de novo.';
  }
  function msgFirestore(e) {
    if (e && e.codigo) return e;
    if (e && /permission-denied/.test(e.code || '')) return erro('Esse horário acabou de ser ocupado ou você não tem permissão. Tente outro horário.', 'ocupado');
    return erro('Não foi possível salvar agora. Confira a internet e tente de novo.', 'rede');
  }

  var pronto;
  if (MODO === 'real') {
    pronto = script(SDK + 'firebase-app-compat.js')
      .then(function () { return Promise.all([script(SDK + 'firebase-auth-compat.js'), script(SDK + 'firebase-firestore-compat.js')]); })
      .then(function () {
        var fbg = global.firebase;
        if (!fbg.apps.length) fbg.initializeApp(FB);
        fb.auth = fbg.auth(); fb.db = fbg.firestore();
        return new Promise(function (res) {
          var primeira = true;
          fb.auth.onAuthStateChanged(function (u) {
            (u ? perfilReal(u) : Promise.resolve(null)).then(function (p) {
              usuario = p && p.papel ? p : null;
              ouvUser.slice().forEach(function (cb) { seguro(cb, usuario); });
              if (primeira) { primeira = false; res(); }
            });
          });
        });
      });
  } else {
    usuario = lerSessao();
    pronto = Promise.resolve();
  }

  /* ---------------- dados de exemplo ---------------- */
  function gerarExemplo(ocupBase) {
    var nomes = ['Ana Paula', 'Bruno', 'Carla', 'Diego', 'Eduarda', 'Felipe', 'Gabriela', 'Henrique', 'Isabela', 'João Pedro', 'Juliana', 'Leonardo',
      'Mariana', 'Natália', 'Otávio', 'Patrícia', 'Rafael', 'Renata', 'Sérgio', 'Tatiane', 'Vinícius', 'Larissa', 'Marcelo', 'Camila'];
    var sobren = ['Silva', 'Souza', 'Oliveira', 'Pereira', 'Costa', 'Rodrigues', 'Almeida', 'Nunes', 'Machado', 'Rocha', 'Becker', 'Schmidt'];
    var modelos = C.modelosExemplo || { P: ['Onix', 'HB20', 'Gol', 'Argo', 'Kwid', 'Polo', 'Mobi'], M: ['Virtus', 'Corolla', 'Cronos', 'Civic', 'Onix Plus', 'HB20S'],
      G: ['Compass', 'Creta', 'T-Cross', 'Tracker', 'Hilux', 'Renegade', 'Toro'] };
    var L = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    function r(n) { return Math.floor(Math.random() * n); }
    function pick(a) { return a[r(a.length)]; }
    function placa() {
      var s = (Math.random() < 0.6 ? 'I' : pick(L.split(''))) + pick(L.split('')) + pick(L.split('')) + r(10);
      s += Math.random() < 0.7 ? pick(L.split('')) : String(r(10));
      return formatarPlaca(s + r(10) + r(10));
    }
    var pool = [];
    for (var i = 0; i < 16; i++) {
      var porte = pick(['P', 'P', 'M', 'M', 'G']);
      pool.push({ nome: pick(nomes) + ' ' + pick(sobren), telefone: '5190000' + (1000 + r(9000)), placa: placa(), modelo: pick(modelos[porte]), porte: porte });
    }
    var hoje = hojeISO(), agora = agoraMin(), oc = (ocupBase || []).slice(), lista = [];
    for (var off = -7; off <= 5; off++) {
      var data = somaDias(hoje, off), dow = diaSemana(data);
      if (C.horario.dias.indexOf(dow) < 0) continue;
      var alvo = Math.round((C.movimento.dia[dow] || 0.4) * 12) + 3 - (off > 0 ? Math.round(off * 1.2) : 0);
      var feitos = 0;
      for (var tent = 0; tent < alvo * 4 && feitos < alvo; tent++) {
        var rr = Math.random(), tipo = C.servicos[0].id;
        for (var si = 0; si < C.servicos.length; si++) { rr -= (C.servicos[si].peso || 1 / C.servicos.length); if (rr <= 0) { tipo = C.servicos[si].id; break; } }
        var extras = C.extras.filter(function (e) { return Math.random() < (e.chance || 0.1); }).map(function (e) { return e.id; });
        extras = extrasValidos(tipo, extras);
        var dur = duracao(tipo, extras);
        var livres = calcularLivres(data, dur, oc, { agoraMin: -1 });
        if (!livres.length) continue;
        var pesos = livres.map(function (l) { return (C.movimento.hora[+l.hora.slice(0, 2)] || 0.3) + 0.15; });
        var soma = pesos.reduce(function (a, b) { return a + b; }, 0), alvoP = Math.random() * soma, esc = livres[0];
        for (var k = 0; k < livres.length; k++) { alvoP -= pesos[k]; if (alvoP <= 0) { esc = livres[k]; break; } }
        var cli = Math.random() < 0.55 ? pick(pool) : (function () {
          var p = pick(['P', 'M', 'G']);
          return { nome: pick(nomes) + ' ' + pick(sobren), telefone: '5190000' + (1000 + r(9000)), placa: placa(), modelo: pick(modelos[p]), porte: p };
        })();
        var ini = hm2min(esc.hora), fim = ini + dur, status, hist = [];
        var criado = isoPOA(somaDias(data, -1 - r(3)), pad(9 + r(9)) + ':' + pad(r(2) * 30));
        hist.push({ status: 'agendado', em: criado });
        if (off < 0 || (off === 0 && fim + 20 <= agora)) {
          status = Math.random() < 0.05 ? 'cancelado' : 'entregue';
          if (status === 'entregue') {
            hist.push({ status: 'em_servico', em: isoPOA(data, esc.hora) });
            hist.push({ status: 'pronto', em: isoPOA(data, min2hm(Math.min(fim, 1439))) });
            hist.push({ status: 'entregue', em: isoPOA(data, min2hm(Math.min(fim + 10 + r(30), 1439))) });
          } else hist.push({ status: 'cancelado', em: isoPOA(data, min2hm(Math.max(0, ini - 60))) });
        } else if (off === 0 && ini <= agora && agora < fim) {
          status = 'em_servico'; hist.push({ status: 'em_servico', em: isoPOA(data, esc.hora) });
        } else if (off === 0 && fim <= agora) {
          status = 'pronto'; hist.push({ status: 'em_servico', em: isoPOA(data, esc.hora) }); hist.push({ status: 'pronto', em: isoPOA(data, min2hm(fim)) });
        } else status = 'agendado';
        var rO = Math.random();
        var a = montar({
          origem: rO < 0.3 ? 'site' : rO < 0.7 ? 'whatsapp' : 'balcao',
          cliente: { nome: cli.nome, telefone: cli.telefone },
          carro: { placa: cli.placa, modelo: cli.modelo, porte: cli.porte },
          servico: { tipo: tipo, extras: extras },
          data: data, hora: esc.hora, box: esc.box, status: status,
          pagamento: status === 'entregue' ? { forma: pick(C.pagamentos.map(function (p) { return p.id; }).concat([C.pagamentos[0].id])), pago: true } : { forma: null, pago: false },
          obs: '', historicoStatus: hist, criadoEm: criado
        });
        lista.push(a);
        oc = oc.concat(ocupacoesDe([a]));
        feitos++;
      }
    }
    return lista;
  }

  /* ---------------- API pública ---------------- */
  var Dados = {
    modo: MODO,
    lojaId: LOJA,
    config: C,
    STATUS: STATUS,
    pronto: function () { return pronto; },
    armazenamentoOk: function () { return MODO === 'real' ? true : (ler(), okArmaz); },
    util: {
      pad: pad, hm2min: hm2min, min2hm: min2hm, hojeISO: hojeISO, agoraMin: agoraMin, diaSemana: diaSemana, somaDias: somaDias,
      servico: servico, extra: extra, duracao: duracao, valor: valor, blocos: blocos, ocupacoesDe: ocupacoesDe,
      calcularLivres: calcularLivres, expediente: expediente, feriado: feriado, formatarPlaca: formatarPlaca, precoExtra: precoExtra, extrasValidos: extrasValidos, formatarTelefone: formatarTelefone, soDigitos: soDigitos, linkWhats: linkWhats
    },

    /* ----- login ----- */
    usuarioAtual: function () { return usuario; },
    aoMudarUsuario: function (cb) {
      ouvUser.push(cb);
      pronto.then(function () { seguro(cb, usuario); }, function () { seguro(cb, null); });
      return function () { ouvUser = ouvUser.filter(function (f) { return f !== cb; }); };
    },
    login: function (email, senha, lembrar) {
      email = String(email || '').trim().toLowerCase();
      if (MODO === 'demo') {
        var m = ler().membros.filter(function (x) { return x.email.toLowerCase() === email; })[0];
        if (!m || senha !== SENHA_DEMO) return Promise.reject(erro('E-mail ou senha incorretos. No modo demonstração, a senha é demo1234.', 'login'));
        usuario = { uid: m.id, email: m.email, nome: m.nome, papel: m.papel };
        gravarSessao(usuario, lembrar);
        ouvUser.slice().forEach(function (cb) { seguro(cb, usuario); });
        return Promise.resolve(usuario);
      }
      return pronto.then(function () {
        var P = global.firebase.auth.Auth.Persistence;
        return fb.auth.setPersistence(lembrar ? P.LOCAL : P.SESSION);
      }).then(function () { return fb.auth.signInWithEmailAndPassword(email, senha); })
        .then(function (cred) { return perfilReal(cred.user); })
        .then(function (p) {
          if (!p.papel) { fb.auth.signOut(); throw erro('Este e-mail ainda não faz parte da equipe do ' + C.nomeCurto + '. Peça um convite ao dono.', 'membro'); }
          usuario = p; return p;
        }, function (e) { if (e && e.codigo) throw e; throw erro(msgAuth(e), 'login'); });
    },
    criarConta: function (email, senha) {
      if (MODO === 'demo') return Promise.reject(erro('No modo demonstração não precisa criar conta: use os usuários de exemplo.', 'demo'));
      email = String(email || '').trim().toLowerCase();
      return pronto.then(function () { return fb.auth.createUserWithEmailAndPassword(email, senha); })
        .then(function (cred) {
          return perfilReal(cred.user).then(function (p) {
            if (!p.papel) return cred.user.delete().then(function () { throw erro('Não achamos convite para este e-mail. Peça ao dono do ' + C.nomeCurto + ' para te convidar no sistema.', 'convite'); });
            usuario = p; return p;
          });
        }, function (e) { throw erro(msgAuth(e), 'conta'); });
    },
    recuperarSenha: function (email) {
      if (MODO === 'demo') return Promise.resolve('Modo demonstração: a senha dos usuários de exemplo é demo1234. Na versão final, chega um e-mail para criar uma nova senha.');
      return pronto.then(function () { return fb.auth.sendPasswordResetEmail(String(email || '').trim()); })
        .then(function () { return 'Pronto! Se o e-mail estiver cadastrado, chega um link para criar uma nova senha.'; }, function (e) { throw erro(msgAuth(e), 'senha'); });
    },
    sair: function () {
      if (MODO === 'demo') {
        usuario = null; gravarSessao(null);
        ouvUser.slice().forEach(function (cb) { seguro(cb, null); });
        return Promise.resolve();
      }
      return pronto.then(function () { return fb.auth.signOut(); });
    },

    /* ----- agendamentos ----- */
    listarAgendamentos: function (filtro) {
      filtro = filtro || {};
      var p = MODO === 'demo' ? Promise.resolve(copia(ler().agendamentos))
        : pronto.then(function () { return col('agendamentos').get(); }).then(function (q) { return q.docs.map(function (d) { return d.data(); }); });
      return p.then(function (l) {
        return l.filter(function (a) {
          if (filtro.data && a.data !== filtro.data) return false;
          if (filtro.de && a.data < filtro.de) return false;
          if (filtro.ate && a.data > filtro.ate) return false;
          if (filtro.status && a.status !== filtro.status) return false;
          if (filtro.busca) {
            var b = String(filtro.busca).toLowerCase().replace(/[^a-z0-9à-ÿ ]/g, '');
            var alvo = (a.carro.placa + ' ' + a.cliente.nome).toLowerCase().replace(/[^a-z0-9à-ÿ ]/g, '');
            if (alvo.indexOf(b) < 0) return false;
          }
          return true;
        }).sort(function (x, y) { return (x.data + x.hora).localeCompare(y.data + y.hora); });
      });
    },
    ouvirMudancas: function (cb) {
      if (MODO === 'demo') {
        ouvAg.push(cb); seguro(cb, copia(ler().agendamentos));
        return function () { ouvAg = ouvAg.filter(function (f) { return f !== cb; }); };
      }
      var cancel = null, ativo = true;
      pronto.then(function () {
        if (!ativo) return;
        cancel = col('agendamentos').onSnapshot(function (q) { seguro(cb, q.docs.map(function (d) { return d.data(); })); },
          function (e) { if (global.console) console.error(e); });
      });
      return function () { ativo = false; if (cancel) cancel(); };
    },
    ouvirOcupacao: function (cb) {
      if (MODO === 'demo') {
        ouvOc.push(cb); seguro(cb, ocupacoesDe(ler().agendamentos));
        return function () { ouvOc = ouvOc.filter(function (f) { return f !== cb; }); };
      }
      var cancel = null, ativo = true;
      pronto.then(function () {
        if (!ativo) return;
        cancel = col('ocupacao').where('data', '>=', hojeISO()).onSnapshot(function (q) { seguro(cb, q.docs.map(function (d) { return d.data(); })); },
          function (e) { if (global.console) console.error(e); });
      });
      return function () { ativo = false; if (cancel) cancel(); };
    },
    horariosOcupados: function (data) {
      if (MODO === 'demo') return Promise.resolve(ocupacoesDe(ler().agendamentos).filter(function (o) { return o.data === data; }));
      return pronto.then(function () { return col('ocupacao').where('data', '==', data).get(); })
        .then(function (q) { return q.docs.map(function (d) { return d.data(); }); });
    },
    horariosLivres: function (data, dur) {
      return Dados.horariosOcupados(data).then(function (oc) { return calcularLivres(data, dur, oc); });
    },
    criarAgendamento: function (dados) {
      var a;
      try { a = montar(dados); a.historicoStatus = [{ status: a.status, em: a.criadoEm }]; validar(a); } catch (e) { return Promise.reject(e); }
      var publico = a.origem !== 'balcao';
      if (MODO === 'demo') {
        try { atribuirBox(a, ocupacoesDe(ler().agendamentos), publico); } catch (e) { return Promise.reject(e); }
        ler().agendamentos.push(a); gravar();
        return Promise.resolve(copia(a));
      }
      return Dados.horariosOcupados(a.data).then(function (oc) {
        atribuirBox(a, oc, publico);
        var batch = fb.db.batch();
        batch.set(col('agendamentos').doc(a.id), a);
        blocos(a.hora, a.duracaoMin).forEach(function (h) {
          batch.set(col('ocupacao').doc(idOcup(a.data, h, a.box)), { data: a.data, hora: h, box: a.box, agendamentoId: a.id });
        });
        return batch.commit().then(function () { return a; });
      }).catch(function (e) { throw msgFirestore(e); });
    },
    atualizarAgendamento: function (id, campos) {
      function mesclar(atual) {
        var novo = montar(Object.assign({}, atual, campos, {
          id: atual.id, criadoEm: atual.criadoEm,
          cliente: Object.assign({}, atual.cliente, campos.cliente || {}),
          carro: Object.assign({}, atual.carro, campos.carro || {}),
          servico: Object.assign({}, atual.servico, campos.servico || {}),
          pagamento: Object.assign({}, atual.pagamento, campos.pagamento || {}),
          historicoStatus: (atual.historicoStatus || []).slice()
        }));
        if (campos.servico && (campos.servico.tipo || campos.servico.extras || campos.carro) && campos.duracaoMin == null) novo.duracaoMin = duracao(novo.servico.tipo, novo.servico.extras);
        if (campos.status && campos.status !== atual.status) novo.historicoStatus.push({ status: campos.status, em: new Date().toISOString() });
        validar(novo);
        return novo;
      }
      function mudouAgenda(a, n) { return a.data !== n.data || a.hora !== n.hora || a.box !== n.box || a.duracaoMin !== n.duracaoMin || (a.status === 'cancelado') !== (n.status === 'cancelado'); }
      if (MODO === 'demo') {
        var lista = ler().agendamentos, i = -1;
        for (var k = 0; k < lista.length; k++) if (lista[k].id === id) i = k;
        if (i < 0) return Promise.reject(erro('Agendamento não encontrado.', 'nao-achou'));
        try {
          var n = mesclar(lista[i]);
          if (mudouAgenda(lista[i], n) && n.status !== 'cancelado') atribuirBox(n, ocupacoesDe(lista), false);
          lista[i] = n; gravar();
          return Promise.resolve(copia(n));
        } catch (e) { return Promise.reject(e); }
      }
      var ref;
      return pronto.then(function () { ref = col('agendamentos').doc(id); return ref.get(); }).then(function (s) {
        if (!s.exists) throw erro('Agendamento não encontrado.', 'nao-achou');
        var atual = s.data(), n = mesclar(atual), batch = fb.db.batch();
        if (!mudouAgenda(atual, n)) { batch.set(ref, n); return batch.commit().then(function () { return n; }); }
        return Dados.horariosOcupados(n.data).then(function (oc) {
          if (n.status !== 'cancelado') atribuirBox(n, oc, false);
          return col('ocupacao').where('agendamentoId', '==', id).get();
        }).then(function (q) {
          q.forEach(function (d) { batch.delete(d.ref); });
          batch.set(ref, n);
          if (n.status !== 'cancelado') blocos(n.hora, n.duracaoMin).forEach(function (h) {
            batch.set(col('ocupacao').doc(idOcup(n.data, h, n.box)), { data: n.data, hora: h, box: n.box, agendamentoId: n.id });
          });
          return batch.commit().then(function () { return n; });
        });
      }).catch(function (e) { throw msgFirestore(e); });
    },
    atualizarStatus: function (id, status) {
      if (STATUS.indexOf(status) < 0) return Promise.reject(erro('Status inválido.', 'status'));
      var campos = { status: status };
      if (status === 'entregue') campos.pagamento = {};
      return Dados.atualizarAgendamento(id, campos);
    },
    cancelarAgendamento: function (id) { return Dados.atualizarStatus(id, 'cancelado'); },

    /* ----- equipe ----- */
    listarMembros: function () {
      if (MODO === 'demo') return Promise.resolve(copia(ler().membros));
      return pronto.then(function () { return Promise.all([col('membros').get(), col('convites').get()]); }).then(function (r) {
        var m = r[0].docs.map(function (d) { return Object.assign({ id: d.id }, d.data()); });
        var c = r[1].docs.map(function (d) { return Object.assign({ id: d.id, convite: true }, d.data()); });
        return m.concat(c.filter(function (x) { return !m.some(function (y) { return (y.email || '').toLowerCase() === x.id; }); }));
      });
    },
    salvarMembro: function (m) {
      var email = String(m.email || '').trim().toLowerCase();
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return Promise.reject(erro('E-mail inválido.', 'email'));
      var papel = m.papel === 'dono' ? 'dono' : 'funcionario', nome = String(m.nome || '').trim() || email;
      if (MODO === 'demo') {
        var l = ler().membros;
        if (l.some(function (x) { return x.email.toLowerCase() === email; })) return Promise.reject(erro('Esse e-mail já está na equipe.', 'dup'));
        l.push({ id: 'm' + Date.now().toString(36), email: email, nome: nome, papel: papel }); gravar();
        return Promise.resolve('Adicionado. No modo demonstração, entra com este e-mail e a senha demo1234.');
      }
      return pronto.then(function () { return col('convites').doc(email).set({ email: email, nome: nome, papel: papel, criadoEm: new Date().toISOString() }); })
        .then(function () { return 'Convite criado. Peça para a pessoa abrir o sistema, tocar em "Primeiro acesso" e criar a senha com este e-mail.'; });
    },
    removerMembro: function (m) {
      if (MODO === 'demo') { var d = ler(); d.membros = d.membros.filter(function (x) { return x.id !== m.id; }); gravar(); return Promise.resolve(); }
      return pronto.then(function () { return m.convite ? col('convites').doc(m.id).delete() : col('membros').doc(m.id).delete(); });
    },

    /* ----- demonstração: exemplo e limpeza ----- */
    carregarExemplo: function () {
      if (MODO === 'demo') {
        var d = ler(), novos = gerarExemplo(ocupacoesDe(d.agendamentos));
        d.agendamentos = d.agendamentos.concat(novos); gravar();
        return Promise.resolve(novos.length);
      }
      return pronto.then(function () { return col('ocupacao').get(); }).then(function (q) {
        var novos = gerarExemplo(q.docs.map(function (x) { return x.data(); }));
        var batch = fb.db.batch();
        novos.forEach(function (a) {
          batch.set(col('agendamentos').doc(a.id), a);
          if (a.status !== 'cancelado') blocos(a.hora, a.duracaoMin).forEach(function (h) {
            batch.set(col('ocupacao').doc(idOcup(a.data, h, a.box)), { data: a.data, hora: h, box: a.box, agendamentoId: a.id });
          });
        });
        return batch.commit().then(function () { return novos.length; });
      });
    },
    limparDados: function () {
      if (MODO === 'demo') { ler().agendamentos = []; gravar(); return Promise.resolve(); }
      function apagar(nome) {
        return col(nome).get().then(function (q) {
          var lotes = [], b = fb.db.batch(), n = 0;
          q.forEach(function (d) { b.delete(d.ref); n++; if (n % 400 === 0) { lotes.push(b.commit()); b = fb.db.batch(); } });
          lotes.push(b.commit());
          return Promise.all(lotes);
        });
      }
      return pronto.then(function () { return Promise.all([apagar('agendamentos'), apagar('ocupacao')]); });
    }
  };

  global.Dados = Dados;
})(window);
