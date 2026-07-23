document.addEventListener('DOMContentLoaded', () => {

  /* ============ SPLASH SCREEN ============ */
  const splash = document.getElementById('splash');
  window.addEventListener('load', () => {
    setTimeout(() => splash.classList.add('is-hidden'), 1200);
  });
  // Fallback in case 'load' already fired
  setTimeout(() => splash.classList.add('is-hidden'), 2600);

  /* ============ NAVBAR: scroll shadow + mobile toggle ============ */
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('is-open');
  });
  navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navMenu.classList.remove('is-open'));
  });

  /* ============ CATALOG DATA (built from DOM) ============ */
  const products = Array.from(document.querySelectorAll('.product'));

  /* ============ TABS FILTER ============ */
  const tabs = document.querySelectorAll('.tab');
  const catalogEmpty = document.getElementById('catalogEmpty');

  function filterByCategory(cat){
    let visibleCount = 0;
    products.forEach(p => {
      const match = p.dataset.cat === cat;
      p.style.display = match ? '' : 'none';
      if (match) visibleCount++;
    });
    catalogEmpty.hidden = visibleCount !== 0;
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('is-active'));
      tab.classList.add('is-active');
      filterByCategory(tab.dataset.cat);
    });
  });

  /* ============ SEARCH ============ */
  const searchForm = document.getElementById('searchForm');
  const searchInput = document.getElementById('searchInput');
  const searchResults = document.getElementById('searchResults');

  function runSearch(term){
    searchResults.innerHTML = '';
    const clean = term.trim().toLowerCase();
    if (!clean) return;

    const matches = products.filter(p => p.dataset.name.toLowerCase().includes(clean));
    matches.slice(0, 6).forEach(p => {
      const a = document.createElement('a');
      a.href = '#catalogo';
      a.innerHTML = `<span>${p.querySelector('.product__tag').textContent}</span> ${p.dataset.name}`;
      a.addEventListener('click', () => {
        searchResults.innerHTML = '';
        searchInput.value = '';
        // activate the right tab
        const cat = p.dataset.cat;
        tabs.forEach(t => {
          t.classList.toggle('is-active', t.dataset.cat === cat);
        });
        filterByCategory(cat);
        setTimeout(() => {
          p.style.outline = '2px solid #C9A227';
          p.scrollIntoView({ behavior: 'smooth', block: 'center' });
          setTimeout(() => { p.style.outline = ''; }, 1800);
        }, 300);
      });
      searchResults.appendChild(a);
    });

    if (matches.length === 0) {
      const none = document.createElement('div');
      none.style.padding = '14px 18px';
      none.style.fontSize = '.86rem';
      none.style.color = '#6B7269';
      none.textContent = 'Sin resultados. Intenta con otro término.';
      searchResults.appendChild(none);
    }
  }

  searchInput.addEventListener('input', () => runSearch(searchInput.value));
  searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    runSearch(searchInput.value);
  });
  document.addEventListener('click', (e) => {
    if (!searchForm.contains(e.target)) searchResults.innerHTML = '';
  });

  /* ============ CONTACT FORM (mailto handoff) ============ */
  const contactForm = document.getElementById('contactForm');
  const contactNote = document.getElementById('contactNote');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const message = document.getElementById('message').value.trim();

    const subject = encodeURIComponent(`Contacto desde la web — ${name}`);
    const body = encodeURIComponent(
      `Nombre: ${name}\nCorreo: ${email}\nTeléfono: ${phone}\n\nMensaje:\n${message}`
    );
    window.location.href = `mailto:grc.servicios@gmail.com?subject=${subject}&body=${body}`;

    contactNote.hidden = false;
    contactForm.reset();
  });

  /* ============ YEAR ============ */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* ============ SCROLL REVEAL ============ */
  const revealTargets = document.querySelectorAll(
    '.valor, .product, .reason, .mv__card, .info-card, .nosotros__meaning, .timeline__item'
  );
  revealTargets.forEach(el => el.classList.add('reveal'));

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealTargets.forEach(el => io.observe(el));

});
