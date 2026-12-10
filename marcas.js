/* =========================================================
   marcas.js — clicar numa marca filtra a loja (carregar DEPOIS do script.js)
   Reaproveita o dropdown de marca que já existe: mudamos o valor
   e disparamos o evento "change", como se o cliente o tivesse feito.
   ========================================================= */
(function () {
  const faixa = document.querySelector('.marcas-faixa');
  if (!faixa) return;

  function escolher(botao) {
    const loja = botao.dataset.loja;     // "fashion" ou "tech"
    const marca = botao.dataset.marca;   // texto igual ao campo "marca" do produtos.js
    const select = document.getElementById('marca-' + loja);
    const seccao = document.getElementById(loja);
    if (!select || !seccao) return;

    // 1) Voltar ao filtro "Todos" do tipo, para a marca não ficar escondida
    const todos = seccao.querySelector('.filtro-btn[data-categoria="todos"]');
    if (todos && !todos.classList.contains('active')) todos.click();

    // 2) Escolher a marca no dropdown e avisar o script.js
    select.value = marca;
    select.dispatchEvent(new Event('change', { bubbles: true }));

    // 3) Levar o cliente até à loja
    seccao.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }

  // Delegação: um só ouvinte serve a lista original e a duplicada
  faixa.addEventListener('click', (e) => {
    const b = e.target.closest('.marca-item');
    if (b) escolher(b);
  });
})();