/* whatsapp.js — construção dos links de contato com mensagens personalizadas */
import { $$ } from './utils.js';

export const WHATSAPP_NUMBER = '5521985288105';

export const buildWhatsAppLink = (message = '') => {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  const text = message.trim();
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
};

export const initWhatsAppLinks = () => {
  $$('[data-whatsapp]').forEach((link) => {
    const message = link.dataset.whatsapp || '';
    link.href = buildWhatsAppLink(message);
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  });
};
