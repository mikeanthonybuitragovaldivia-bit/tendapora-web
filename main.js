const WA_NUMBER = '59177052675';

/* ── Navbar scroll ── */
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  if(nav) nav.classList.toggle('scrolled', window.scrollY > 50);
});

/* ── Menú mobile ── */
function toggleMenu() {
  const links = document.getElementById('navLinks');
  const btn   = document.getElementById('hamburger');
  if (!links || !btn) return;
  
  links.classList.toggle('open');
  btn.classList.toggle('open');
}

/* ── Dropdown ── */
function toggleDropdown(e) {
  e.preventDefault();
  const li = e.currentTarget.closest('.nav-dropdown');
  li.classList.toggle('open');
}

/* ── TRABAJA: Lógica del Formulario ── */
function mostrarFormulario(cargo) {
  const seccion = document.getElementById('formulario');
  const badge   = document.getElementById('cargoBadge');
  
  if (!seccion) return;

  // Actualizar el título del cargo
  if (badge) badge.innerHTML = `<strong>Cargo seleccionado:</strong> ${cargo}`;

  // Mostrar con animación suave
  seccion.style.display = 'block';
  seccion.style.opacity = '0';
  
  setTimeout(() => {
    seccion.style.transition = 'opacity 0.6s ease';
    seccion.style.opacity = '1';
    seccion.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 50);
}

function ocultarFormulario() {
  const seccion = document.getElementById('formulario');
  if (!seccion) return;
  
  seccion.style.opacity = '0';
  setTimeout(() => {
    seccion.style.display = 'none';
    const hero = document.querySelector('.page-hero');
    if(hero) hero.scrollIntoView({ behavior: 'smooth' });
  }, 400);
}

function enviarPostulacion(e) {
  e.preventDefault();

  const nombre   = document.getElementById('nombre')?.value.trim();
  const telefono = document.getElementById('telefono')?.value.trim();
  const ciudad   = document.getElementById('ciudad')?.value.trim();
  const mensaje  = document.getElementById('mensaje')?.value.trim();
  const badgeText = document.getElementById('cargoBadge')?.innerText || '';
  const cargo    = badgeText.split(': ')[1] || 'General';

  if (!nombre || !telefono || !ciudad) {
    alert("Por favor completa los campos obligatorios.");
    return;
  }

  // Formato para WhatsApp
  const texto =
    `📄 *NUEVA POSTULACIÓN — TERRENO PORÃ*\n\n` +
    `👤 *Nombre:* ${nombre}\n` +
    `📞 *WhatsApp:* ${telefono}\n` +
    `📍 *Ciudad:* ${ciudad}\n` +
    `💼 *Cargo:* ${cargo}\n` +
    `📝 *Sobre mí:* ${mensaje || '—'}`;

  window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(texto)}`, '_blank');

  // Feedback en el botón
  const btn = document.getElementById('btnSubmitForm');
  if (btn) {
    btn.textContent = '✅ ¡Abriendo WhatsApp...';
    btn.style.background = '#9ad4ab';
    
    setTimeout(() => {
      btn.textContent = 'Enviar';
      btn.style.background = '#ffffff';
      e.target.reset();
      ocultarFormulario();
    }, 3000);
  }
}

/* ── WhatsApp Widget (Si lo tienes en el index) ── */
function toggleWaPopup() {
  document.getElementById('waPopup')?.classList.toggle('open');
}
function closeWaPopup() {
  document.getElementById('waPopup')?.classList.remove('open');
}