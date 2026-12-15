/* =========================================================
   pesquisa.js — caixa de pesquisa e contador das lojas
   (carregar DEPOIS do script.js)
   A pesquisa em si (procurar nos produtos) é feita pelo script.js, porque agora
   a loja tem páginas: só os produtos da página actual existem no ecrã.
   Este ficheiro: lê o que o cliente escreve, entrega ao script.js e mostra o contador.
   ========================================================= */
(function () {
  const input = document.getElementById('pesquisa-input');
  const botaoLimpar = document.getElementById('pesquisa-limpar');
  const estado = document.getElementById('pesquisa-estado');
  const semResultados = document.getElementById('pesquisa-sem');
  if (!input || !window.interLoja) return;

  // "1 produto" / "N produtos" (com o número em negrito)
  const n = (v) => '<strong>' + v + '</strong> produto' + (v === 1 ? '' : 's');

  /* Actualiza o contador. Chamado sempre que a loja desenha os cartões. */
  function mostrarEstado(e) {
    if (!e) return;
    const temTexto = input.value.trim().length > 0;
    botaoLimpar.hidden = !temTexto;
    const infoPagina = e.paginas > 1 ? ' · página ' + e.pagina + ' de ' + e.paginas : '';

    if (e.total > 0) {
      estado.innerHTML = n(e.total) + (temTexto ? ' encontrado' + (e.total === 1 ? '' : 's') : '') + infoPagina;
      semResultados.hidden = true;
    } else if (temTexto) {
      estado.textContent = 'Nenhum produto encontrado para "' + input.value.trim() + '".';
      // Link do WhatsApp com a pergunta já escrita
      const wa = document.getElementById('wa-float');
      const base = wa && wa.href && wa.href.indexOf('wa.me') > -1 ? wa.href.split('?')[0] : 'https://wa.me/258873613638';
      semResultados.href = base + '?text=' + encodeURIComponent('Olá! Procuro: ' + input.value.trim() + '. Têm disponível?');
      semResultados.hidden = false;
    } else {
      estado.textContent = '';
      semResultados.hidden = true;
    }
  }
  document.addEventListener('loja:renderizado', (ev) => mostrarEstado(ev.detail));

  /* Ao começar a escrever, repomos os filtros em "Todos"/"Todas as marcas",
     para a pesquisa procurar em TODOS os produtos e não só nos que o filtro mostrava. */
  let filtrosRepostos = false;
  function reporFiltros() {
    const gTodos = document.querySelector('#generos-fashion .genero-btn[data-genero="todos"]');
    if (gTodos && !gTodos.classList.contains('active')) gTodos.click();
    ['fashion', 'tech'].forEach((loja) => {
      const todos = document.querySelector('#filtros-' + loja + ' .filtro-btn[data-categoria="todos"]');
      const marca = document.getElementById('marca-' + loja);
      const marcaMudou = marca && marca.value !== 'todas';
      const tipoMudou = todos && !todos.classList.contains('active');
      if (marcaMudou) { marca.value = 'todas'; marca.dispatchEvent(new Event('change', { bubbles: true })); }
      if (tipoMudou) todos.click();
    });
  }

  input.addEventListener('input', () => {
    if (input.value.trim() && !filtrosRepostos) { reporFiltros(); filtrosRepostos = true; }
    if (!input.value.trim()) filtrosRepostos = false;
    window.interLoja.definirTexto(input.value);
  });

  // Enter: leva o cliente ao primeiro produto encontrado
  input.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return;
    const primeiro = document.querySelector('#grelha-fashion .fcard, #grelha-tech .tcard');
    if (primeiro) primeiro.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  botaoLimpar.addEventListener('click', () => {
    input.value = ''; filtrosRepostos = false;
    window.interLoja.definirTexto('');
    input.focus();
  });

  // O botão "Limpar filtros" (loja vazia) também esvazia a caixa de texto
  document.addEventListener('loja:limpar-texto', () => { input.value = ''; filtrosRepostos = false; });

  mostrarEstado(window.interLoja.ultimoEstado()); // contador inicial
})();
