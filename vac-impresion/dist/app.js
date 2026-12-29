(() => {
  window.dataLayer = window.dataLayer || [];
  document.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link) return;
    const intent = link.id === 'send' ? 'quote_whatsapp_open' :
      link.hostname === 'wa.me' ? 'whatsapp_click' :
      link.protocol === 'tel:' ? 'phone_click' :
      link.protocol === 'mailto:' ? 'email_click' : '';
    if (intent) window.dataLayer.push({event: intent});
  });

  const nav = document.querySelector('#navigation');
  const toggle = document.querySelector('#open-nav');
  const products = document.querySelector('#open-products');
  const links = document.querySelector('#product-links');
  const header = document.querySelector('.site-header');
  const compact = window.matchMedia('(max-width: 1030px)');

  function showProducts(open) {
    products.setAttribute('aria-expanded', String(open));
    links.hidden = !open;
  }

  function showMenu(open) {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    toggle.querySelector('use').setAttribute('href', '/assets/icons.svg#' + (open ? 'x' : 'menu'));
    if (!open) showProducts(false);
  }

  products.addEventListener('click', () => showProducts(links.hidden));
  toggle.addEventListener('click', () => showMenu(!nav.classList.contains('open')));
  compact.addEventListener('change', () => showMenu(false));
  document.addEventListener('click', event => {
    if (event.target.closest('a') || !header.contains(event.target)) showMenu(false);
  });
  document.addEventListener('focusin', event => {
    if (!header.contains(event.target)) showMenu(false);
    else if (!event.target.closest('.menu-products')) showProducts(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (!links.hidden) {
      showProducts(false);
      products.focus();
    } else if (nav.classList.contains('open')) {
      showMenu(false);
      toggle.focus();
    }
  });

  const filters = document.querySelectorAll('.filters button');
  const catalog = document.querySelectorAll('.catalog article');
  function filterCatalog(category) {
    for (const btn of filters) btn.setAttribute('aria-pressed', String(btn.dataset.filter === category));
    for (const card of catalog) card.hidden = category !== 'todos' && category !== card.dataset.category;
    document.querySelector('.extras').hidden = !['todos', 'formato'].includes(category);
  }
  for (const btn of document.querySelectorAll('[data-filter]')) {
    btn.addEventListener('click', () => filterCatalog(btn.dataset.filter));
  }
  for (const btn of document.querySelectorAll('.product-quote, .extra')) {
    btn.addEventListener('click', () => window.cotizarProducto(btn.closest('[data-product]').dataset.product));
  }

  document.querySelector('#year').textContent = new Date().getFullYear();
  if (!document.querySelector('.hero')) return;
  const category = new URLSearchParams(location.search).get('categoria');
  if ([...filters].some(btn => btn.dataset.filter === category)) filterCatalog(category);
  const sections = [...nav.querySelectorAll('.nav-link')].map(link => ({
    link, section: document.querySelector(link.getAttribute('href') || '#productos')
  }));
  function updateCurrentLink() {
    const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3;
    const active = atEnd ? sections.at(-1) : sections.filter(item =>
      item.section.getBoundingClientRect().top <= header.offsetHeight + 60
    ).at(-1);
    for (const item of sections) {
      item.link.classList.toggle('active', item === active);
      if (item === active) item.link.setAttribute('aria-current', 'location');
      else item.link.removeAttribute('aria-current');
    }
  }
  window.addEventListener('scroll', updateCurrentLink, { passive: true });
  updateCurrentLink();
})();


