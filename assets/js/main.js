/* ==========================================================
   AVO | Interações do site
   ========================================================== */

// Configure aqui os canais de contato da AVO.
// WhatsApp: somente números, com DDI + DDD. Ex.: '5511999999999'
const AVO_CONFIG = {
  whatsapp: '',
  instagram: 'https://instagram.com/',
  mensagemPadrao: 'Olá, AVO! Vim pelo site e quero saber mais sobre as soluções para o meu negócio.'
};

document.documentElement.classList.remove('no-js');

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

toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

// Animação de entrada
const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const siblings = Array.from(el.parentElement.children).filter((c) => c.classList.contains('reveal'));
      el.style.transitionDelay = `${Math.min(siblings.indexOf(el), 5) * 70}ms`;
      el.classList.add('is-visible');
      io.unobserve(el);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add('is-visible'));
}

// Máscara simples de telefone
const tel = document.querySelector('input[name="whatsapp"]');
tel.addEventListener('input', () => {
  const d = tel.value.replace(/\D/g, '').slice(0, 11);
  let v = d;
  if (d.length > 2) v = `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length > 7) v = `(${d.slice(0, 2)}) ${d.slice(2, d.length - 4)}-${d.slice(-4)}`;
  tel.value = v;
});

// Formulário: valida e abre o WhatsApp com a mensagem pronta
const form = document.getElementById('lead-form');
const erro = form.querySelector('.form__error');

form.addEventListener('submit', (e) => {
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

  window.open(whatsappLink(linhas.join('\n')), '_blank', 'noopener');
});

form.addEventListener('input', (e) => {
  if (e.target.classList.contains('is-invalid') && e.target.value.trim()) {
    e.target.classList.remove('is-invalid');
    e.target.removeAttribute('aria-invalid');
  }
});
