/* ============================================
   Comportements partagés : nav mobile, footer, newsletter, WhatsApp
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {
  // Nav mobile toggle
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if(toggle && links){
    toggle.addEventListener('click', () => {
      links.classList.toggle('open');
      toggle.textContent = links.classList.contains('open') ? '✕' : '☰';
    });
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      links.classList.remove('open');
      toggle.textContent = '☰';
    }));
  }

  // Injecte les liens WhatsApp partout où data-wa est présent
  document.querySelectorAll('[data-wa]').forEach(el => {
    const msg = el.getAttribute('data-wa-msg') || undefined;
    el.href = waLink(msg);
    el.target = '_blank';
    el.rel = 'noopener';
  });

  // Injecte téléphone / email si data-config présent
  document.querySelectorAll('[data-config]').forEach(el => {
    const key = el.getAttribute('data-config');
    if(ETS_CONFIG[key]) el.textContent = ETS_CONFIG[key];
  });
  document.querySelectorAll('[data-config-href]').forEach(el => {
    const key = el.getAttribute('data-config-href');
    if(key === 'telephone') el.href = 'tel:' + ETS_CONFIG.telephone.replace(/\s/g,'');
    if(key === 'email') el.href = 'mailto:' + ETS_CONFIG.email;
  });

  // Footer year
  document.querySelectorAll('.js-year').forEach(el => el.textContent = new Date().getFullYear());

  // Newsletter
  const nlForm = document.querySelector('.js-newsletter');
  if(nlForm){
    nlForm.addEventListener('submit', async e => {
      e.preventDefault();
      const email = nlForm.querySelector('input[type=email]').value.trim();
      if(!email) return;
      await ETS_STORE.addNewsletter(email);
      const btn = nlForm.querySelector('button');
      const old = btn.textContent;
      btn.textContent = '✓ Inscrit';
      nlForm.reset();
      setTimeout(() => btn.textContent = old, 2200);
    });
  }

  // Active nav link
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a[href]').forEach(a => {
    if(a.getAttribute('href') === path) a.classList.add('active');
  });
});
