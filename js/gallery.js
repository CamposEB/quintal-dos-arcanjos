/* gallery.js — galeria e lightbox com navegação por teclado e toque */
import { $, $$ } from './utils.js';

export const initGallery = () => {
  const items = $$('.gallery__item');
  const lightbox = $('.lightbox');
  if (!items.length || !lightbox) return;

  const img = $('.lightbox__img', lightbox);
  const caption = $('.lightbox__caption', lightbox);
  const counter = $('.lightbox__counter', lightbox);
  const btnPrev = $('.lb-btn--prev', lightbox);
  const btnNext = $('.lb-btn--next', lightbox);
  const btnClose = $('.lb-close', lightbox);

  let current = 0;
  let lastFocused = null;

  const data = items.map((item) => ({
    src: item.dataset.full || item.querySelector('img')?.src || '',
    alt: item.querySelector('img')?.alt || '',
    caption: item.dataset.caption || item.querySelector('img')?.alt || '',
  }));

  const render = () => {
    const item = data[current];
    img.src = item.src;
    img.alt = item.alt;
    caption.textContent = item.caption;
    counter.textContent = `${current + 1} de ${data.length}`;
  };
  const open = (index) => {
    current = index;
    lastFocused = document.activeElement;
    render();
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('menu-open');
    btnClose.focus();
  };
  const close = () => {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('menu-open');
    img.src = '';
    lastFocused?.focus?.();
  };
  const step = (delta) => {
    current = (current + delta + data.length) % data.length;
    render();
  };

  items.forEach((item, index) => item.addEventListener('click', () => open(index)));
  btnPrev.addEventListener('click', () => step(-1));
  btnNext.addEventListener('click', () => step(1));
  btnClose.addEventListener('click', close);
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) close(); });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });

  let touchX = null;
  lightbox.addEventListener('touchstart', (e) => { touchX = e.touches[0].clientX; }, { passive: true });
  lightbox.addEventListener('touchend', (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 48) step(dx < 0 ? 1 : -1);
    touchX = null;
  }, { passive: true });
};
