// ======= Mobile nav toggle =======
const nav = document.querySelector('.nav');
const toggle = document.querySelector('.nav-toggle');

if (toggle) {
  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });
}

// ======= Smooth scrolling =======
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const targetId = link.getAttribute('href').slice(1);
    const target = document.getElementById(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      nav.classList.remove('open');
      if (toggle) toggle.setAttribute('aria-expanded', 'false');
    }
  });
});

// ======= Contact form (demo) =======
const form = document.getElementById('contact-form');
const statusEl = document.getElementById('form-status');
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    statusEl.textContent = 'Sending... / جاري الإرسال...';
    const data = new FormData(form);
    const name = (data.get('name') || '').toString().trim();
    const email = (data.get('email') || '').toString().trim();
    const message = (data.get('message') || '').toString().trim();

    // basic front-end validation
    if (!name || !email || !message) {
      statusEl.textContent = 'يرجى تعبئة جميع الحقول / Please fill all fields.';
      return;
    }

    // DEMO: no real backend yet — simulate success
    await new Promise(res => setTimeout(res, 600));
    statusEl.textContent = 'تم الإرسال (تجريبي) / Sent (demo).';
    form.reset();
  });
}
