/* animations.js — animações de entrada das seções */
import { $$, onElementVisible, prefersReducedMotion } from './utils.js';

export const initRevealAnimations = () => {
  const items = $$('[data-reveal]');
  if (!items.length) return;
  if (prefersReducedMotion()) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  onElementVisible(items, (el) => el.classList.add('is-visible'));
};
