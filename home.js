/* =========================================================
   home.js — página inicial: preenche o número de produtos de cada loja
   (carregar DEPOIS do produtos.js)
   Procura elementos com data-conta="fashion" ou "tech" e escreve lá o total.
   ========================================================= */
(function () {
  const listas = {
    fashion: typeof produtosFashion !== 'undefined' ? produtosFashion : [],
    tech: typeof produtosTech !== 'undefined' ? produtosTech : []
  };
  document.querySelectorAll('[data-conta]').forEach((el) => {
    const lista = listas[el.dataset.conta] || [];
    el.textContent = lista.length + ' produtos';
  });
})();
