const WA_NUMBER = '595991720505';

const nav = document.getElementById('navbar');
addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 20), { passive: true });

const burger = document.getElementById('burger');
const links = document.getElementById('navLinks');
burger.addEventListener('click', () => {
  burger.setAttribute('aria-expanded', String(links.classList.toggle('open')));
});

/* Aparición suave al hacer scroll */
const items = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.08 });
  items.forEach(el => io.observe(el));
} else {
  items.forEach(el => el.classList.add('in'));
}

/* Postulación: mostrar formulario con el cargo elegido */
document.querySelectorAll('[data-cargo]').forEach(btn => btn.addEventListener('click', () => {
  const section = document.getElementById('formulario');
  document.getElementById('cargo').value = btn.dataset.cargo;
  section.hidden = false;
  section.scrollIntoView({ behavior: 'smooth' });
}));

/* Formularios: arman el mensaje y abren WhatsApp */
document.querySelectorAll('form[data-titulo]').forEach(form => form.addEventListener('submit', e => {
  e.preventDefault();
  const lines = [...new FormData(form)]
    .filter(([, v]) => v.trim())
    .map(([k, v]) => `*${k}:* ${v.trim()}`);
  const text = `*${form.dataset.titulo}*\n\n${lines.join('\n')}`;
  window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
}));
