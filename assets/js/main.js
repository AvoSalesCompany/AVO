/* ==========================================================
   AVO | Interações do site
   ========================================================== */

// Configure aqui os canais de contato e os dados legais da AVO.
// WhatsApp: somente números, com DDI + DDD. Ex.: '5511999999999'
// Razão social, CNPJ e e-mail aparecem no rodapé e na página de
// privacidade assim que forem preenchidos.
const AVO_CONFIG = {
  whatsapp: '',
  instagram: 'https://instagram.com/',
  email: '',
  razaoSocial: '',
  cnpj: '',
  mensagemPadrao: 'Olá, AVO! Vim pelo site e quero saber mais sobre as soluções para o meu negócio.'
};

function whatsappLink(texto) {
  const base = AVO_CONFIG.whatsapp ? `https://wa.me/${AVO_CONFIG.whatsapp}` : 'https://wa.me/';
  return `${base}?text=${encodeURIComponent(texto)}`;
}

// Links de contato
document.querySelectorAll('[data-whatsapp]').forEach((el) => {
  el.href = whatsappLink(AVO_CONFIG.mensagemPadrao);
  el.target = '_blank';
  el.rel = 'noopener';
});
document.querySelectorAll('[data-instagram]').forEach((el) => {
  el.href = AVO_CONFIG.instagram;
});

// Dados legais: rodapé (some se nada estiver preenchido) e campos da página de privacidade
const legais = [
  AVO_CONFIG.razaoSocial,
  AVO_CONFIG.cnpj && `CNPJ ${AVO_CONFIG.cnpj}`,
  AVO_CONFIG.email
].filter(Boolean);
document.querySelectorAll('[data-dados-legais]').forEach((el) => {
  el.textContent = legais.join(' · ');
  el.hidden = legais.length === 0;
});
document.querySelectorAll('[data-campo]').forEach((el) => {
  const valor = AVO_CONFIG[el.dataset.campo];
  if (valor) el.textContent = valor;
});

// Ano no rodapé
const ano = document.getElementById('ano');
if (ano) ano.textContent = new Date().getFullYear();

// Header ao rolar
const header = document.querySelector('.header');
const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 10);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// Menu mobile
const toggle = document.querySelector('.menu-toggle');
const menu = document.getElementById('menu');

function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  menu.classList.toggle('is-open', open);
  header.classList.toggle('menu-open', open);
}

if (toggle && menu) {
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
}

// Links internos (#secao) tratados no JS: funcionam também quando o site
// abre dentro de uma prévia, e "Voltar ao topo" sobe mesmo com o header fixo.
// Telas próprias ([data-tela]): o contato e, no avo-site.html, a privacidade.
// Elas ocupam o lugar da página e o "Voltar ao site" leva ao início do site.
const conteudo = document.getElementById('conteudo');
const rodape = document.querySelector('.footer');
const semAnimacao = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const comportamento = semAnimacao ? 'instant' : 'smooth';
const COBRIR_MS = 150;   // cortina areia sobe e cobre a tela
const LOGO_MS = 150;     // logo AVO sobe letra por letra enquanto a tela é trocada
const REVELAR_MS = 220;  // cortina sai por cima e a nova tela entra subindo
let telaAberta = null;
let emTroca = false;
let cortina = null;

function obterCortina() {
  if (cortina) return cortina;
  cortina = document.createElement('div');
  cortina.className = 'troca';
  cortina.setAttribute('aria-hidden', 'true');
  cortina.innerHTML = `
    <svg class="troca__logo" viewBox="-6 -6 396 138">
      <g fill="none" stroke-width="8.5" stroke-linejoin="miter">
        <path class="logo-a" d="M2 126 L61 4 L120 126"/>
        <path class="logo-v" d="M127 0 L186 122 L245 0"/>
        <circle class="logo-o" cx="319.5" cy="63" r="60"/>
      </g>
    </svg>`;
  document.body.appendChild(cortina);
  return cortina;
}

// Troca com animação: em vez de um corte seco, uma cortina na cor da marca
// cobre a página com o logo subindo, a tela é trocada por trás e a cortina sai.
function trocarTela(acao) {
  if (emTroca) return;
  if (semAnimacao) {
    acao();
    return;
  }
  emTroca = true;
  const el = obterCortina();
  el.classList.remove('revelando');
  void el.offsetWidth; // reinicia a animação
  el.classList.add('cobrindo');

  setTimeout(() => {
    acao();
    const entrando = [telaAberta || conteudo, rodape].filter(Boolean);
    setTimeout(() => {
      el.classList.replace('cobrindo', 'revelando');
      entrando.forEach((parte) => parte.classList.add('tela-entrando'));
      setTimeout(() => {
        el.classList.remove('revelando');
        entrando.forEach((parte) => parte.classList.remove('tela-entrando'));
        emTroca = false;
      }, REVELAR_MS);
    }, LOGO_MS);
  }, COBRIR_MS);
}

function abrirTela(tela) {
  if (telaAberta) telaAberta.hidden = true;
  telaAberta = tela;
  tela.hidden = false;
  document.body.classList.add('ver-tela');
  window.scrollTo({ top: 0, behavior: 'instant' });
  const titulo = tela.querySelector('h1');
  if (titulo) {
    titulo.setAttribute('tabindex', '-1');
    titulo.focus({ preventScroll: true });
  }
}

function fecharTela() {
  if (!telaAberta) return;
  telaAberta.hidden = true;
  telaAberta = null;
  document.body.classList.remove('ver-tela');
}

document.addEventListener('click', (e) => {
  const link = e.target.closest('a[href^="#"]');
  if (!link) return;
  const id = link.getAttribute('href').slice(1);
  const destino = id && document.getElementById(id);

  if (destino && destino.hasAttribute('data-tela')) {
    e.preventDefault();
    if (destino !== telaAberta) trocarTela(() => abrirTela(destino));
    return;
  }
  if (id === 'voltar') {
    e.preventDefault();
    trocarTela(() => {
      fecharTela();
      window.scrollTo({ top: 0, behavior: 'instant' });
    });
    return;
  }

  const topo = id === '' || id === 'topo';
  if (!topo && !destino) return;
  e.preventDefault();

  const irPara = (rolagem) => {
    if (topo) {
      window.scrollTo({ top: 0, behavior: rolagem });
      return;
    }
    destino.scrollIntoView({ behavior: rolagem });
    if (destino === conteudo) {
      conteudo.setAttribute('tabindex', '-1');
      conteudo.focus({ preventScroll: true });
    }
  };

  // Saindo de uma tela para uma seção da página: troca animada e já posicionada
  if (telaAberta) {
    trocarTela(() => {
      fecharTela();
      irPara('instant');
    });
  } else {
    irPara(comportamento);
  }
});

// Abrir direto numa tela pelo endereço (ex.: privacidade.html → index.html#contato)
const telaInicial = location.hash && document.getElementById(location.hash.slice(1));
if (telaInicial && telaInicial.hasAttribute('data-tela')) abrirTela(telaInicial);

// Carrosséis do celular: focáveis pelo teclado só quando rolam de lado
const carrosseis = document.querySelectorAll('[data-carrossel]');
function ajustarCarrosseis() {
  carrosseis.forEach((el) => {
    const rola = el.scrollWidth > el.clientWidth + 1;
    if (rola) {
      el.setAttribute('tabindex', '0');
      if (el.tagName !== 'OL') el.setAttribute('role', 'region'); // lista mantém a semântica de lista
      el.setAttribute('aria-label', el.dataset.carrossel);
    } else {
      ['tabindex', 'role', 'aria-label'].forEach((a) => el.removeAttribute(a));
    }
  });
}
if (carrosseis.length) {
  ajustarCarrosseis();
  window.addEventListener('resize', ajustarCarrosseis);
}

// Animação de entrada: só anima o que ainda está abaixo da dobra,
// então o primeiro quadro da página já aparece completo.
const reduzMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if ('IntersectionObserver' in window && !reduzMovimento) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const siblings = Array.from(el.parentElement.children).filter((c) => c.classList.contains('reveal'));
      el.style.transitionDelay = `${Math.min(siblings.indexOf(el), 5) * 70}ms`;
      el.classList.remove('is-pending');
      io.unobserve(el);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach((el) => {
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.classList.add('is-pending');
    io.observe(el);
  });
}

// Formulário: valida e abre o WhatsApp com a mensagem pronta
const form = document.getElementById('lead-form');

if (form) {
  const erro = form.querySelector('.form__error');
  const pronto = form.querySelector('.form__done');
  const enviar = document.getElementById('wa-enviar');
  const tel = form.querySelector('input[name="whatsapp"]');

  // Máscara simples de telefone
  tel.addEventListener('input', () => {
    const d = tel.value.replace(/\D/g, '').slice(0, 11);
    let v = d;
    if (d.length > 2) v = `(${d.slice(0, 2)}) ${d.slice(2)}`;
    if (d.length > 7) v = `(${d.slice(0, 2)}) ${d.slice(2, d.length - 4)}-${d.slice(-4)}`;
    tel.value = v;
  });

  // Tratado no clique do botão e no submit: dentro de prévias (iframe com
  // sandbox) o navegador bloqueia o submit, mas o clique continua chegando.
  const enviarFormulario = (e) => {
    e.preventDefault();

    const obrigatorios = form.querySelectorAll('[required]');
    let valido = true;
    obrigatorios.forEach((campo) => {
      const ok = campo.value.trim() !== '' && (campo.name !== 'whatsapp' || campo.value.replace(/\D/g, '').length >= 10);
      campo.classList.toggle('is-invalid', !ok);
      campo.setAttribute('aria-invalid', String(!ok));
      if (!ok) valido = false;
    });

    erro.hidden = valido;
    if (!valido) {
      form.querySelector('.is-invalid').focus();
      return;
    }

    const dados = new FormData(form);
    const interesses = dados.getAll('interesse');
    const linhas = [
      'Olá, AVO! Vim pelo site e quero uma proposta.',
      '',
      `*Nome:* ${dados.get('nome')}`,
      `*WhatsApp:* ${dados.get('whatsapp')}`,
      `*Negócio:* ${dados.get('empresa')}`,
      `*Segmento:* ${dados.get('segmento')}`
    ];
    if (interesses.length) linhas.push(`*Interesse:* ${interesses.join(', ')}`);
    if (dados.get('mensagem').trim()) linhas.push(`*Mensagem:* ${dados.get('mensagem').trim()}`);

    // Link real como garantia: alguns navegadores bloqueiam a janela automática
    const link = whatsappLink(linhas.join('\n'));
    enviar.href = link;
    pronto.hidden = false;
    window.open(link, '_blank', 'noopener');
  };
  form.querySelector('button[type="submit"]').addEventListener('click', enviarFormulario);
  form.addEventListener('submit', enviarFormulario);

  form.addEventListener('input', (e) => {
    if (e.target.classList.contains('is-invalid') && e.target.value.trim()) {
      e.target.classList.remove('is-invalid');
      e.target.removeAttribute('aria-invalid');
    }
  });
}
