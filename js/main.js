document.addEventListener('DOMContentLoaded', () => {
  // Dynamic copyright year
  const yearSpan = document.getElementById('current-year');
  if (yearSpan) yearSpan.textContent = new Date().getFullYear();

  // Mobile nav toggle
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.querySelector('nav.nav-links');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.textContent = open ? '\u2715' : '\u2630';
    });
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.textContent = '\u2630';
      });
    });
  }

  // Filter buttons
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = Array.from(document.querySelectorAll('[data-gallery-card]'));

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      cards.forEach(card => {
        const categories = (card.dataset.category || '').split(',').map(c => c.trim().toLowerCase());
        const show = filter === 'all' || categories.includes(filter.toLowerCase());
        card.hidden = !show;
      });
    });
  });

  // Lightbox modal with prev/next + keyboard navigation
  const modal = document.getElementById('lightbox-modal');
  if (!modal) return;

  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalCategory = document.getElementById('modal-category');
  const modalTools = document.getElementById('modal-tools');
  const modalExif = document.getElementById('modal-exif');
  const modalMedia = document.getElementById('modal-media');
  const modalImg = document.getElementById('modal-img');
  const modalCounter = document.getElementById('modal-counter');
  const modalClose = document.getElementById('modal-close');
  const prevBtn = document.getElementById('modal-prev');
  const nextBtn = document.getElementById('modal-next');
  const prevInline = document.getElementById('modal-prev-inline');
  const nextInline = document.getElementById('modal-next-inline');

  let activeIndex = 0;

  function visibleCards() {
    return cards.filter(c => !c.hidden);
  }

  function renderModal(index) {
    const list = visibleCards();
    if (!list.length) return;
    activeIndex = (index + list.length) % list.length;
    const card = list[activeIndex];

    const title = card.dataset.title || card.querySelector('h3')?.textContent || '';
    const desc = card.dataset.desc || card.querySelector('p')?.textContent || '';
    const category = card.dataset.badge || card.querySelector('.card-badge')?.textContent || '';
    const tools = card.dataset.tools || card.querySelector('.card-tools')?.textContent || '';
    const exif = card.dataset.exif || '';
    const fullSrc = card.dataset.full || card.querySelector('img')?.getAttribute('src') || '';

    if (modalTitle) modalTitle.textContent = title;
    if (modalDesc) modalDesc.textContent = desc;
    if (modalCategory) {
      modalCategory.textContent = category;
      modalCategory.style.display = category ? 'inline' : 'none';
    }
    if (modalTools) {
      modalTools.textContent = tools;
      modalTools.style.display = tools ? 'inline' : 'none';
    }
    if (modalExif) {
      modalExif.textContent = exif;
      modalExif.style.display = exif ? 'block' : 'none';
    }

    if (modalMedia && modalImg) {
      if (fullSrc) {
        modalImg.src = fullSrc;
        modalImg.alt = title;
        modalMedia.classList.add('has-image');
      } else {
        modalImg.removeAttribute('src');
        modalImg.alt = '';
        modalMedia.classList.remove('has-image');
      }
    }

    if (modalCounter) modalCounter.textContent = `${activeIndex + 1} / ${list.length}`;

    const multi = list.length > 1;
    if (prevBtn) prevBtn.classList.toggle('visible', multi);
    if (nextBtn) nextBtn.classList.toggle('visible', multi);
    if (prevInline) prevInline.style.display = multi ? 'inline-flex' : 'none';
    if (nextInline) nextInline.style.display = multi ? 'inline-flex' : 'none';
  }

  function openModalForCard(card) {
    const list = visibleCards();
    const idx = list.indexOf(card);
    if (idx === -1) return;
    renderModal(idx);
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  cards.forEach(card => {
    card.addEventListener('click', () => openModalForCard(card));
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModalForCard(card);
      }
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  [prevBtn, prevInline].forEach(el => el && el.addEventListener('click', () => renderModal(activeIndex - 1)));
  [nextBtn, nextInline].forEach(el => el && el.addEventListener('click', () => renderModal(activeIndex + 1)));

  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('active')) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowLeft') renderModal(activeIndex - 1);
    if (e.key === 'ArrowRight') renderModal(activeIndex + 1);
  });
});
