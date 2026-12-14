/* =========================================================
   topo.js — botão "↑ Topo" (carregar em todas as páginas)
   Aparece quando o cliente desce a página e leva-o de volta ao início.
   Cria o próprio botão, por isso não é preciso mexer no HTML.
   ========================================================= */
(function () {
  const botao = document.createElement('button');
  botao.id = 'btn-topo';
  botao.type = 'button';
  botao.setAttribute('aria-label', 'Voltar ao topo da página');
  botao.innerHTML = '<span aria-hidden="true">↑</span> Topo';
  document.body.appendChild(botao);

  const reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Mostra o botão depois de descer um ecrã e meio (e esconde quando voltamos ao início)
  function actualizar() {
    botao.classList.toggle('visivel', window.scrollY > window.innerHeight * 1.5);
  }
  window.addEventListener('scroll', actualizar, { passive: true });
  actualizar();

  botao.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reduzir ? 'auto' : 'smooth' });
  });
  // Altura do cabeçalho -> CSS (a barra de filtros cola-se logo por baixo dele)
  const cabecalho = document.querySelector('header');
  function medirCabecalho() {
    if (cabecalho) document.documentElement.style.setProperty('--alt-header', cabecalho.offsetHeight + 'px');
  }
  medirCabecalho();
  window.addEventListener('resize', medirCabecalho);
})();
