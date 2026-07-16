/* ==========================================================================
   SCRIPT.JS — Vanilla JavaScript only, no external libraries.
   Handles: mobile menu, dropdown, hero slider, category/product data,
   product search + filter, gallery lightbox, floating buttons content,
   footer year, and the demo contact form.
   ========================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------------ */
  /* 0. GLOBAL SETTINGS — edit these two lines to update every WhatsApp  */
  /*    and call button across the whole site from one place.           */
  /* ------------------------------------------------------------------ */
  // REPLACE WHATSAPP NUMBER HERE (country code + number, no + or spaces)
  const WHATSAPP_NUMBER = '918838724760';
  // REPLACE PHONE NUMBER HERE
  const CALL_NUMBER = '+918838724760';

  function waLink(message) {
    return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message);
  }

  /* ------------------------------------------------------------------ */
  /* 1. MOBILE MENU + DROPDOWN                                          */
  /* ------------------------------------------------------------------ */
  function initNav() {
    const hamburger = document.querySelector('.hamburger');
    const nav = document.querySelector('.main-nav');
    if (hamburger && nav) {
      hamburger.addEventListener('click', function () {
        const isOpen = nav.classList.toggle('open');
        hamburger.setAttribute('aria-expanded', String(isOpen));
        document.body.style.overflow = isOpen ? 'hidden' : '';
      });
    }

    document.querySelectorAll('.has-dropdown > .dropdown-toggle').forEach(function (toggle) {
      toggle.addEventListener('click', function (e) {
        // Only intercept tap-to-open behaviour on small screens; on desktop
        // the dropdown already opens on hover via CSS.
        if (window.innerWidth <= 940) {
          e.preventDefault();
          const parent = toggle.closest('.has-dropdown');
          const isOpen = parent.classList.toggle('open');
          toggle.setAttribute('aria-expanded', String(isOpen));
        }
      });
    });

    // Close mobile menu when a plain link is clicked
    document.querySelectorAll('.main-nav a.nav-link:not(.dropdown-toggle)').forEach(function (link) {
      link.addEventListener('click', function () {
        if (nav.classList.contains('open')) {
          nav.classList.remove('open');
          hamburger.setAttribute('aria-expanded', 'false');
          document.body.style.overflow = '';
        }
      });
    });

    // Close mobile menu on Escape
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
        hamburger.focus();
      }
    });
  }

  /* ------------------------------------------------------------------ */
  /* 3. PRODUCT DATA                                                     */
  /*    Beginner-friendly: add or edit products by editing this array.   */
  /*    Each product needs: id, name, category, categoryLabel, image,    */
  /*    description, features (3 strings), price (optional).             */
  /* ------------------------------------------------------------------ */
  const PRODUCTS = [
    { id: 'p1', name: 'Jac Max F7', category: 'all', image: 'images/products/product-1.jpg', description: 'New generation single-needle lockstitch machine with built-in, energy-saving motor. Open oil pan and bartack lever.', features: ['Integrated Keys', 'Speed up to 5000 rpm', 'Safety Lock'] },
    { id: 'p2', name: 'Jaken', category: 'all', image: 'images/products/product-2.jpg', description: 'Single-needle industrial lockstitch sewing machine. Manual bartack lever, knee-operated presser foot lift, open oil pan.', features: ['Extreme Adaptability', 'Computerized Integrated Panel', 'LED Light'] }
  ];

  function productCardHTML(p) {
    const enquiryMsg = 'Hello, I found your website and would like more information about ' + p.name + '.';
    return (
      '<article class="product-card" data-category="' + p.category + '" data-name="' + p.name.toLowerCase() + '">' +
        '<div class="thumb"><img src="' + p.image + '" alt="' + p.name + '" loading="lazy" width="400" height="300"></div>' +
        '<div class="body">' +
          '<h3>' + p.name + '</h3>' +
          '<p class="desc">' + p.description + '</p>' +
          '<ul class="feature-points">' +
            p.features.map(function (f) { return '<li>' + f + '</li>'; }).join('') +
          '</ul>' +
          '<div class="card-actions">' +
            '<a class="btn btn--whatsapp btn--sm" href="' + waLink(enquiryMsg) + '" target="_blank" rel="noopener" aria-label="Enquire about ' + p.name + ' on WhatsApp">Enquire on WhatsApp</a>' +
            '<a class="btn btn--dark btn--sm" href="tel:' + CALL_NUMBER + '" aria-label="Call for details about ' + p.name + '">Call for Details</a>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  /* ------------------------------------------------------------------ */
  /* 4. HOMEPAGE — FEATURED PRODUCTS                                     */
  /* ------------------------------------------------------------------ */
  function renderFeaturedProducts() {
    const wrap = document.querySelector('[data-featured-products]');
    if (!wrap) return;
    wrap.innerHTML = PRODUCTS.map(productCardHTML).join('');
  }

  /* ------------------------------------------------------------------ */
  /* 5. PRODUCTS PAGE — FILTER + SEARCH                                  */
  /* ------------------------------------------------------------------ */
  function initProductsPage() {
    const grid = document.querySelector('[data-products-grid]');
    if (!grid) return;

    grid.innerHTML = PRODUCTS.map(productCardHTML).join('');

    const filterBtns = document.querySelectorAll('.filter-btn');
    const searchInput = document.querySelector('#product-search');
    const emptyState = document.querySelector('.empty-state');
    let activeFilter = 'all';

    function applyFilters() {
      const query = (searchInput && searchInput.value || '').trim().toLowerCase();
      let visibleCount = 0;
      grid.querySelectorAll('.product-card').forEach(function (card) {
        const matchesCategory = activeFilter === 'all' || card.dataset.category === activeFilter;
        const matchesSearch = !query || card.dataset.name.indexOf(query) !== -1;
        const show = matchesCategory && matchesSearch;
        card.style.display = show ? '' : 'none';
        if (show) visibleCount++;
      });
      if (emptyState) emptyState.classList.toggle('visible', visibleCount === 0);
    }

    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
        btn.setAttribute('aria-pressed', 'true');
        activeFilter = btn.dataset.filter;
        applyFilters();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', applyFilters);
    }

    applyFilters();
  }

  /* ------------------------------------------------------------------ */
  /* 6. GALLERY LIGHTBOX (homepage preview + gallery.html)               */
  /* ------------------------------------------------------------------ */
  function initGalleryLightbox() {
    const items = Array.from(document.querySelectorAll('.gallery-item'));
    const lightbox = document.querySelector('.lightbox');
    if (!items.length || !lightbox) return;

    const imgEl = lightbox.querySelector('img');
    const capEl = lightbox.querySelector('figcaption');
    const closeBtn = lightbox.querySelector('.lightbox-close');
    const prevBtn = lightbox.querySelector('.lightbox-prev');
    const nextBtn = lightbox.querySelector('.lightbox-next');
    let index = 0;
    let lastFocused = null;

    function open(i) {
      index = i;
      const img = items[index].querySelector('img');
      imgEl.src = img.src;
      imgEl.alt = img.alt;
      capEl.textContent = img.alt;
      lastFocused = document.activeElement;
      lightbox.classList.add('open');
      closeBtn.focus();
      document.body.style.overflow = 'hidden';
    }
    function close() {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
      if (lastFocused) lastFocused.focus();
    }
    function show(delta) {
      index = (index + delta + items.length) % items.length;
      const img = items[index].querySelector('img');
      imgEl.src = img.src;
      imgEl.alt = img.alt;
      capEl.textContent = img.alt;
    }

    items.forEach(function (item, i) {
      item.setAttribute('tabindex', '0');
      item.setAttribute('role', 'button');
      item.setAttribute('aria-label', 'Open image: ' + item.querySelector('img').alt);
      item.addEventListener('click', function () { open(i); });
      item.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(i); }
      });
    });

    closeBtn.addEventListener('click', close);
    prevBtn.addEventListener('click', function () { show(-1); });
    nextBtn.addEventListener('click', function () { show(1); });
    lightbox.addEventListener('click', function (e) { if (e.target === lightbox) close(); });

    document.addEventListener('keydown', function (e) {
      if (!lightbox.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(-1);
      if (e.key === 'ArrowRight') show(1);
    });
  }

  /* ------------------------------------------------------------------ */
  /* 7. FLOATING WHATSAPP / CALL BUTTONS                                 */
  /* ------------------------------------------------------------------ */
  function initFloatingButtons() {
    const waBtn = document.querySelector('.float-btn.whatsapp');
    const callBtn = document.querySelector('.float-btn.call');
    const genericMsg = 'Hello, I found your website and would like to know more about your products.';
    if (waBtn) waBtn.href = waLink(genericMsg);
    if (callBtn) callBtn.href = 'tel:' + CALL_NUMBER;
  }

  /* ------------------------------------------------------------------ */
  /* 8. HERO BUTTONS (generic WhatsApp link) + any [data-wa-generic]     */
  /* ------------------------------------------------------------------ */
  function initGenericWhatsAppLinks() {
    const genericMsg = 'Hello, I found your website and would like to know more about your products.';
    document.querySelectorAll('[data-wa-generic]').forEach(function (el) {
      el.href = waLink(genericMsg);
    });
    document.querySelectorAll('[data-call-generic]').forEach(function (el) {
      el.href = 'tel:' + CALL_NUMBER;
    });
  }

  /* ------------------------------------------------------------------ */
  /* 9. FOOTER YEAR                                                      */
  /* ------------------------------------------------------------------ */
  function initFooterYear() {
    document.querySelectorAll('[data-current-year]').forEach(function (el) {
      el.textContent = new Date().getFullYear();
    });
  }

  /* ------------------------------------------------------------------ */
  /* 10. CONTACT FORM (static site — no backend)                         */
  /*     NOTE: To make this form actually send email, connect it to a    */
  /*     free form backend such as Formspree (https://formspree.io) or   */
  /*     Web3Forms (https://web3forms.com). See README.md for steps.     */
  /* ------------------------------------------------------------------ */
  function initContactForm() {
    const form = document.querySelector('#contact-form');
    if (!form) return;
    const successBox = document.querySelector('.form-success');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      // REPLACE: this demo just shows a confirmation message locally.
      // Once connected to Formspree/Web3Forms, this handler can be removed
      // and the form's normal "action" submission can be used instead.
      if (successBox) {
        successBox.classList.add('visible');
        successBox.setAttribute('tabindex', '-1');
        successBox.focus();
      }
      form.reset();
    });
  }

  /* ------------------------------------------------------------------ */
  /* INIT                                                                */
  /* ------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', function () {
    initNav();
    renderFeaturedProducts();
    initProductsPage();
    initGalleryLightbox();
    initFloatingButtons();
    initGenericWhatsAppLinks();
    initFooterYear();
    initContactForm();
  });
})();
