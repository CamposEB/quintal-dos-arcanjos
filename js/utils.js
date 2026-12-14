/* utils.js — funções auxiliares reutilizáveis */
export const $ = (selector, scope = document) => scope.querySelector(selector);
export const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

export const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const onElementVisible = (elements, callback, threshold = 0.15) => {
  if (!('IntersectionObserver' in window)) {
    elements.forEach(callback);
    return null;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        callback(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold, rootMargin: '0px 0px -40px 0px' });
  elements.forEach((el) => observer.observe(el));
  return observer;
};
