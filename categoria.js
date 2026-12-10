/* =========================================================
   categorias.js — esconde os filtros que ainda não têm produtos
   (carregar DEPOIS do produtos.js e do script.js)
   ========================================================= */
(function () {
  function esconderVazios(idFiltros, produtos) {
    const barra = document.getElementById(idFiltros);
    if (!barra || !Array.isArray(produtos)) return;
    const usadas = new Set(produtos.map((p) => p.categoria));
    barra.querySelectorAll('.filtro-btn').forEach((btn) => {
      const cat = btn.dataset.categoria;
      if (cat === 'todos') return;                       // "Todos" fica sempre
      btn.classList.toggle('sem-produtos', !usadas.has(cat));
    });
  }
  if (typeof produtosFashion !== 'undefined') esconderVazios('filtros-fashion', produtosFashion);
  if (typeof produtosTech !== 'undefined') esconderVazios('filtros-tech', produtosTech);
})();