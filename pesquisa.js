/* =========================================================
   pesquisa.js — pesquisa em tempo real nas duas lojas
   (carregar DEPOIS do script.js)
   Esconde os cartões que não combinam; não mexe nos dados nem no script.js.
   ========================================================= */
(function () {
  const input = document.getElementById('pesquisa-input');
  const botaoLimpar = document.getElementById('pesquisa-limpar');
  const estado = document.getElementById('pesquisa-estado');
  const semResultados = document.getElementById('pesquisa-sem');
  if (!input) return;

  /* Normalizar: minúsculas e sem acentos ("Calças" encontra "calcas") */
  const normalizar = (t) =>
    (t || '').toString().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

  /* Texto onde pesquisamos, por produto: nome + marca + categoria (vêm do produtos.js) */
  const palheiro = {};
  [typeof produtosFashion !== 'undefined' ? produtosFashion : [],
   typeof produtosTech !== 'undefined' ? produtosTech : []].forEach((lista) =>
    lista.forEach((p) => { palheiro[p.nome] = normalizar(p.nome + ' ' + p.marca + ' ' + p.categoria); }));

  function cartoes() {
    return document.querySelectorAll('#grelha-fashion .fcard, #grelha-tech .tcard');
  }

  function aplicar() {
    const termos = normalizar(input.value).trim().split(/\s+/).filter(Boolean);
    botaoLimpar.hidden = !termos.length;
    let visiveis = 0, total = 0;

    cartoes().forEach((c) => {
      total++;
      const nome = c.querySelector('h3').textContent;
      const texto = palheiro[nome] || normalizar(nome);
      // Todos os termos têm de aparecer ("jordan preto" = jordan E preto)
      const combina = termos.every((t) => texto.includes(t));
      c.classList.toggle('oculto-pesquisa', !combina);
      if (combina) visiveis++;
    });

    // Escreve "1 produto" ou "N produtos" (com negrito no número)
    const n = (v) => '<strong>' + v + '</strong> produto' + (v === 1 ? '' : 's');

    // NOVO: sem pesquisa, mostramos quantos produtos a loja/filtro tem agora
    if (!termos.length) {
      estado.innerHTML = visiveis ? n(visiveis) : '';
      semResultados.hidden = true;
      return;
    }
    if (visiveis) {
      estado.innerHTML = n(visiveis) + ' encontrado' + (visiveis === 1 ? '' : 's');
      semResultados.hidden = true;
    } else {
      estado.textContent = 'Nenhum produto encontrado para "' + input.value.trim() + '".';
      // Link do WhatsApp com a pergunta já escrita
      const wa = document.getElementById('wa-float');
      const base = wa && wa.href && wa.href.indexOf('wa.me') > -1 ? wa.href.split('?')[0] : 'https://wa.me/258873613638';
      semResultados.href = base + '?text=' + encodeURIComponent('Olá! Procuro: ' + input.value.trim() + '. Têm disponível?');
      semResultados.hidden = false;
    }
  }

  /* Ao começar a escrever, repomos os filtros em "Todos"/"Todas as marcas",
     para a pesquisa procurar em TODOS os produtos e não só nos que o filtro mostrava. */
  let filtrosRepostos = false;
  function reporFiltros() {
    // NOVO: também repomos o género (Homem/Mulher) em "Todos"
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
    aplicar();
  });

  // Enter: leva o cliente ao primeiro produto encontrado
  input.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return;
    const primeiro = document.querySelector('#grelha-fashion .fcard:not(.oculto-pesquisa), #grelha-tech .tcard:not(.oculto-pesquisa)');
    if (primeiro) primeiro.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  aplicar(); // NOVO: contador inicial ao abrir a página

  botaoLimpar.addEventListener('click', () => { input.value = ''; filtrosRepostos = false; aplicar(); input.focus(); });

  // Os filtros recriam os cartões: voltamos a aplicar a pesquisa aos novos
  // (NOVO: agora sempre, para o contador acompanhar também os filtros)
  ['grelha-fashion', 'grelha-tech'].forEach((id) => {
    const g = document.getElementById(id);
    if (g) new MutationObserver(aplicar).observe(g, { childList: true });
  });
})();