/* =========================================================
   marcas.js — clicar numa marca leva à loja já filtrada por essa marca
   (carregar DEPOIS do script.js)
   Na página inicial não há produtos: abrimos fashion.html ou tech.html com
   ?marca=Nike no endereço. O script.js lê esse parâmetro e aplica o filtro.
   ========================================================= */
(function () {
  const faixa = document.querySelector('.marcas-faixa');
  if (!faixa) return;

  // Delegação: um só ouvinte serve a lista original e a duplicada
  faixa.addEventListener('click', (e) => {
    const b = e.target.closest('.marca-item');
    if (!b) return;
    const loja = b.dataset.loja;     // "fashion" ou "tech"
    const marca = b.dataset.marca;   // texto igual ao campo "marca" do produtos.js
    window.location.href = loja + '.html?marca=' + encodeURIComponent(marca) + '#' + loja;
  });
})();
