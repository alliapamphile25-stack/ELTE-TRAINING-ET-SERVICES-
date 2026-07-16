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

  // Nav : ombre/compression au scroll
  const header = document.querySelector('.site-header');
  if(header){
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // Animations au scroll (reveal) sur les blocs habituels du design system
  const revealSelectors = '.section-head, .card, .timeline-step, .formation-card, .stat-tile, .testimonial, .hero-card, .cta-band, .form-card';
  const revealEls = document.querySelectorAll(revealSelectors);
  revealEls.forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = (Math.min(i % 4, 3) * 90) + 'ms';
  });
  if('IntersectionObserver' in window && revealEls.length){
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if(entry.isIntersecting){
          entry.target.classList.add('in-view');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in-view'));
  }

  // Compteurs animés (ex: hero-stats avec data-count="4")
  const counters = document.querySelectorAll('[data-count]');
  if(counters.length){
    const animateCount = (el) => {
      const target = parseFloat(el.getAttribute('data-count'));
      const suffix = el.getAttribute('data-suffix') || '';
      const duration = 1200;
      const start = performance.now();
      function tick(now){
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(target * eased) + suffix;
        if(progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    };
    if('IntersectionObserver' in window){
      const ioCount = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if(entry.isIntersecting){ animateCount(entry.target); ioCount.unobserve(entry.target); }
        });
      }, { threshold: 0.5 });
      counters.forEach(el => ioCount.observe(el));
    } else {
      counters.forEach(animateCount);
    }
  }

  // Barre CTA sticky mobile (injectée site-wide, masquée sur desktop via CSS)
  if(!document.querySelector('.mobile-cta-bar')){
    const bar = document.createElement('div');
    bar.className = 'mobile-cta-bar';
    bar.innerHTML = `
      <a href="contact.html#devis" class="btn btn-ghost">Devis</a>
      <a data-wa class="btn btn-gold">💬 WhatsApp</a>
    `;
    document.body.appendChild(bar);
    const waEl = bar.querySelector('[data-wa]');
    waEl.href = waLink();
    waEl.target = '_blank';
    waEl.rel = 'noopener';
  }
});
