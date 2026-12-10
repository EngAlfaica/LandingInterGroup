/* =========================================================
   faq.js — liga o botão do FAQ ao WhatsApp (carregar DEPOIS do script.js)
   ========================================================= */
(function () {
  const botao = document.getElementById('wa-faq');
  if (!botao) return;
  const NUMERO = '258873613638';   // 873613638 com o indicativo de Moçambique
  const texto = 'Olá! Tenho uma dúvida sobre os vossos produtos.';
  botao.href = 'https://wa.me/' + NUMERO + '?text=' + encodeURIComponent(texto);
})();