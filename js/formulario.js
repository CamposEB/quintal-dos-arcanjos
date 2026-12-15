/* formulario.js — formulário de orçamento que monta a mensagem do WhatsApp */
import { buildWhatsAppLink } from './whatsapp.js';

export const initFormularioOrcamento = () => {
  const form = document.querySelector('#form-orcamento');
  if (!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const dados = new FormData(form);
    const nome = String(dados.get('nome') || '').trim();
    const tipo = String(dados.get('tipo') || '').trim();
    const dataBruta = String(dados.get('data') || '').trim();
    const pessoas = String(dados.get('pessoas') || '').trim();
    const detalhes = String(dados.get('detalhes') || '').trim();

    let data = '';
    if (dataBruta) {
      const [ano, mes, dia] = dataBruta.split('-');
      if (ano && mes && dia) data = `${dia}/${mes}/${ano}`;
    }

    const linhas = [
      `Olá!${nome ? ` Meu nome é ${nome}.` : ''} Conheci o Quintal dos Arcanjos pelo site e gostaria de um orçamento.`,
      tipo ? `Procuro: ${tipo}` : '',
      data ? `Data pretendida: ${data}` : '',
      pessoas ? `Pessoas: ${pessoas}` : '',
      detalhes ? `Detalhes: ${detalhes}` : '',
    ].filter(Boolean);

    window.open(buildWhatsAppLink(linhas.join('\n')), '_blank', 'noopener');
  });
};
