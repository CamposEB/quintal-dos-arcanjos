/* main.js — inicialização da aplicação */
import { initHeader, initMobileMenu, initActiveLink } from './navigation.js';
import { initGallery } from './gallery.js';
import { initRevealAnimations } from './animations.js';
import { initWhatsAppLinks } from './whatsapp.js';

const renderIcons = () => {
  if (typeof window.lucide !== 'undefined') {
    // Ícones são decorativos: o texto/aria-label do botão vizinho nomeia a ação.
    window.lucide.createIcons({ attrs: { 'aria-hidden': 'true', focusable: 'false' } });
  }
};

const init = () => {
  renderIcons();
  window.addEventListener('load', renderIcons, { once: true });
  initWhatsAppLinks();
  initHeader();
  initMobileMenu();
  initActiveLink();
  initRevealAnimations();
  initGallery();
  document.querySelector('.site-footer .year').textContent = new Date().getFullYear();
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
