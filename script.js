// ---------- Configuração ----------
const NUMERO_WHATSAPP = "258873613638"; // 258 = código de Moçambique, sem o "+" nem espaços

function linkWhatsApp(mensagem) {
  return "https://wa.me/" + NUMERO_WHATSAPP + "?text=" + encodeURIComponent(mensagem);
}

// ---------- Carrinho: estado, guardado no localStorage ----------
function lerCarrinho() {
  const guardado = localStorage.getItem('interCarrinho');
  return guardado ? JSON.parse(guardado) : [];
}

function guardarCarrinho(carrinho) {
  localStorage.setItem('interCarrinho', JSON.stringify(carrinho));
}

let carrinho = lerCarrinho();

function estaNoCarrinho(nome) {
  return carrinho.some(function (item) {
    return item.nome === nome;
  });
}

function alternarNoCarrinho(nome, preco, loja) {
  if (estaNoCarrinho(nome)) {
    carrinho = carrinho.filter(function (item) {
      return item.nome !== nome;
    });
  } else {
    carrinho.push({ nome: nome, preco: preco, loja: loja });
  }
  guardarCarrinho(carrinho);
  actualizarInterfaceCarrinho();
}

function removerDoCarrinho(nome) {
  carrinho = carrinho.filter(function (item) {
    return item.nome !== nome;
  });
  guardarCarrinho(carrinho);
  actualizarInterfaceCarrinho();
}

// ---------- Animações: entrada ao rolar (scroll reveal) ----------
// Só activamos se o browser suporta IntersectionObserver E a pessoa não pediu
// "menos animações" no sistema. Se não, o site funciona igual, sem animar.
// Este bloco tem de vir ANTES de desenhar os cartões, porque a função
// renderizar() (mais abaixo) já a usa.
const reduzirMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const animacoesActivas = ('IntersectionObserver' in window) && !reduzirMovimento;

if (animacoesActivas) {
  document.documentElement.classList.add('anim');
}

const observadorReveal = animacoesActivas
  ? new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
          entrada.target.classList.add('visivel');
          observadorReveal.unobserve(entrada.target); // anima só uma vez
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' })
  : null;

// Marca os elementos que correspondem ao seletor (dentro do contentor) para
// entrarem a animar. Cada um espera um pouco mais que o anterior (efeito cascata).
function activarReveal(contentor, seletor) {
  if (!animacoesActivas || !contentor) return; // sem contentor = esta página não tem essa secção

  contentor.querySelectorAll(seletor).forEach(function (elemento, indice) {
    elemento.classList.add('reveal');
    elemento.style.setProperty('--delay', (indice % 4) * 90 + 'ms');
    observadorReveal.observe(elemento);
  });
}

// ---------- Animações: barra de progresso de leitura ----------
const barraProgresso = document.createElement('div');
barraProgresso.id = 'barra-progresso';
document.body.appendChild(barraProgresso);

let barraPendente = false;

function actualizarBarraProgresso() {
  const alturaTotal = document.documentElement.scrollHeight - window.innerHeight;
  const progresso = alturaTotal > 0 ? window.scrollY / alturaTotal : 0;
  barraProgresso.style.transform = 'scaleX(' + progresso + ')';
  barraPendente = false;
}

// requestAnimationFrame junta vários eventos de scroll numa só actualização por
// imagem desenhada — evita trabalho a mais em telemóveis mais modestos.
window.addEventListener('scroll', function () {
  if (!barraPendente) {
    barraPendente = true;
    requestAnimationFrame(actualizarBarraProgresso);
  }
}, { passive: true });

actualizarBarraProgresso();

// ---------- Cores: cada cor é uma opção própria no carrinho ----------
// A "chave" junta o nome e a cor: "Air Jordan 1 Low Cinza — Preto".
// Sem cores, a chave é só o nome (tudo funciona como antes).
function chaveProduto(nome, cor) {
  return cor ? nome + ' — ' + cor : nome;
}

// Preço em texto: se o produto não tiver preço (ou estiver vazio), mostra "Preço a consultar"
const SEM_PRECO = 'Preço a consultar';
function textoPreco(produto) {
  const p = produto.preco === undefined || produto.preco === null ? '' : String(produto.preco).trim();
  return p ? p : SEM_PRECO;
}

// Selo no canto da foto ("Novo", "Promoção"...) e aviso "Esgotado" (vêm da folha de preços e stock)
function criarSelo(produto) {
  if (produto.esgotado) return '<span class="selo selo-esgotado">Esgotado</span>';
  if (produto.selo) return `<span class="selo">${produto.selo}</span>`;
  return '';
}
// Preço antigo riscado, por cima do preço actual (só quando existe "precoAntigo")
function criarPrecoAntigo(produto) {
  return produto.precoAntigo && !produto.esgotado ? `<p class="preco-antigo">Antes: <s>${produto.precoAntigo}</s></p>` : '';
}
// Mensagem de WhatsApp de um item: encomendar, pedir preço, ou perguntar quando chega (esgotado)
function mensagemItem(item, preco, esgotado) {
  if (esgotado) return `Olá! O produto "${item}" está esgotado. Quando chega mais?`;
  return preco === SEM_PRECO
    ? `Olá! Gostaria de saber o preço de: ${item}.`
    : `Olá! Quero encomendar: ${item} (${preco}).`;
}

// Descrição curta do cartão (só se o produto tiver "descricao" no produtos.js)
// No cartão mostramos só o 1.º parágrafo; o texto completo (versões e preços, etc.) aparece na visão aumentada.
function criarDescricao(produto) {
  if (!produto.descricao) return '';
  const primeiroParagrafo = produto.descricao.split('\n\n')[0];
  return `<p class="desc">${primeiroParagrafo}</p>`;
}

// Bolinhas de cor do cartão (só se o produto tiver "cores" no produtos.js)
function criarBolinhasCor(produto) {
  if (!produto.cores || produto.cores.length === 0) return '';
  const bolinhas = produto.cores.map(function (cor, indice) {
    return `<button type="button" class="cor-bolinha ${indice === 0 ? 'activa' : ''}"
              data-cor="${cor.nome}" data-imagem="${cor.imagem || ''}"
              style="--cor:${cor.hex || '#888'}" title="${cor.nome}" aria-label="Cor ${cor.nome}"></button>`;
  }).join('');
  return `
      <div class="cores" data-base="${produto.nome}">
        <span class="cor-rotulo">Cor: <strong class="cor-nome">${produto.cores[0].nome}</strong></span>
        <div class="cor-lista">${bolinhas}</div>
      </div>`;
}

// ---------- Cartões: Inter Fashion ----------
function criarCartaoFashion(produto) {
  const cor0 = produto.cores && produto.cores[0];
  const chave = chaveProduto(produto.nome, cor0 ? cor0.nome : '');
  const imagemInicial = cor0 && cor0.imagem ? cor0.imagem : produto.imagem;
  const jaAdicionado = estaNoCarrinho(chave);
  return `
    <article class="fcard${produto.esgotado ? ' esgotado' : ''}">
      <div class="art">
        <img src="${imagemInicial}" alt="${produto.nome}" loading="lazy">${criarSelo(produto)}
      </div>
      <h3>${produto.nome}</h3>${criarDescricao(produto)}
      ${criarPrecoAntigo(produto)}<p class="price ${produto.preco ? '' : 'sem-preco'}">${textoPreco(produto)}</p>${criarBolinhasCor(produto)}
      <a class="wa-mini" href="#" data-wa-item="${chave}" data-wa-price="${textoPreco(produto)}"${produto.esgotado ? ' data-wa-esgotado="1"' : ''}>
        ${produto.esgotado ? 'Avise-me quando chegar →' : 'Pedir no WhatsApp →'}
      </a>
      <button class="add-carrinho ${jaAdicionado ? 'no-carrinho' : ''}"${produto.esgotado ? ' disabled' : ''}
              data-nome="${chave}" data-preco="${textoPreco(produto)}" data-loja="Fashion">
        ${produto.esgotado ? 'Esgotado' : (jaAdicionado ? '✓ No carrinho' : '+ Adicionar ao carrinho')}
      </button>
    </article>
  `;
}

// ---------- Cartões: Inter Tech ----------
function criarCartaoTech(produto) {
  const cor0 = produto.cores && produto.cores[0];
  const chave = chaveProduto(produto.nome, cor0 ? cor0.nome : '');
  const imagemInicial = cor0 && cor0.imagem ? cor0.imagem : produto.imagem;
  const jaAdicionado = estaNoCarrinho(chave);
  return `
    <article class="tcard${produto.esgotado ? ' esgotado' : ''}">
      <div class="art">
        <img src="${imagemInicial}" alt="${produto.nome}" loading="lazy">${criarSelo(produto)}
      </div>
      <h3>${produto.nome}</h3>${criarDescricao(produto)}
      ${criarPrecoAntigo(produto)}<p class="price ${produto.preco ? '' : 'sem-preco'}">${textoPreco(produto)}</p>${criarBolinhasCor(produto)}
      <a class="wa-mini" href="#" data-wa-item="${chave}" data-wa-price="${textoPreco(produto)}"${produto.esgotado ? ' data-wa-esgotado="1"' : ''}>
        ${produto.esgotado ? 'Avise-me quando chegar →' : 'Pedir no WhatsApp →'}
      </a>
      <button class="add-carrinho ${jaAdicionado ? 'no-carrinho' : ''}"${produto.esgotado ? ' disabled' : ''}
              data-nome="${chave}" data-preco="${textoPreco(produto)}" data-loja="Tech">
        ${produto.esgotado ? 'Esgotado' : (jaAdicionado ? '✓ No carrinho' : '+ Adicionar ao carrinho')}
      </button>
    </article>
  `;
}

// ---------- Ligar os links de WhatsApp — só dentro da grelha indicada ----------
function ligarLinksWhatsAppProdutos(elementoGrelha) {
  elementoGrelha.querySelectorAll('[data-wa-item]').forEach(function (link) {
    const item = link.getAttribute('data-wa-item');
    const preco = link.getAttribute('data-wa-price');
    link.href = linkWhatsApp(mensagemItem(item, preco, link.hasAttribute('data-wa-esgotado')));
  });
}

// ---------- Ligar os botões "+ Adicionar ao carrinho" — só dentro da grelha indicada ----------
function ligarBotoesCarrinho(elementoGrelha) {
  elementoGrelha.querySelectorAll('.add-carrinho').forEach(function (botao) {
    botao.addEventListener('click', function () {
      const nome = botao.getAttribute('data-nome');
      const preco = botao.getAttribute('data-preco');
      const loja = botao.getAttribute('data-loja');
      alternarNoCarrinho(nome, preco, loja);

      const agoraNoCarrinho = estaNoCarrinho(nome);
      botao.classList.toggle('no-carrinho', agoraNoCarrinho);
      botao.textContent = agoraNoCarrinho ? '✓ No carrinho' : '+ Adicionar ao carrinho';
    });
  });
}

// ---------- Ligar as bolinhas de cor — só dentro da grelha indicada ----------
function ligarCores(elementoGrelha) {
  elementoGrelha.querySelectorAll('.cores').forEach(function (bloco) {
    const cartao = bloco.closest('.fcard, .tcard');
    const base = bloco.getAttribute('data-base');
    const botaoCarrinho = cartao.querySelector('.add-carrinho');
    const linkWa = cartao.querySelector('[data-wa-item]');
    const imagem = cartao.querySelector('.art img');

    bloco.querySelectorAll('.cor-bolinha').forEach(function (bolinha) {
      bolinha.addEventListener('click', function () {
        const cor = bolinha.getAttribute('data-cor');
        const chave = chaveProduto(base, cor);

        bloco.querySelectorAll('.cor-bolinha').forEach(function (b) { b.classList.remove('activa'); });
        bolinha.classList.add('activa');
        bloco.querySelector('.cor-nome').textContent = cor;

        // foto da cor (se existir)
        const novaImagem = bolinha.getAttribute('data-imagem');
        if (novaImagem) imagem.src = novaImagem;

        // o botão e o link de WhatsApp passam a falar desta cor
        botaoCarrinho.setAttribute('data-nome', chave);
        linkWa.setAttribute('data-wa-item', chave);
        const precoCor = linkWa.getAttribute('data-wa-price');
        linkWa.href = linkWhatsApp(mensagemItem(chave, precoCor, linkWa.hasAttribute('data-wa-esgotado')));

        // estado do botão: esta cor já está no carrinho?
        if (botaoCarrinho.disabled) return;   // esgotado: o botão não muda
        const noCarrinho = estaNoCarrinho(chave);
        botaoCarrinho.classList.toggle('no-carrinho', noCarrinho);
        botaoCarrinho.textContent = noCarrinho ? '✓ No carrinho' : '+ Adicionar ao carrinho';
      });
    });
  });
}

// ---------- Função genérica: filtra uma lista por categoria, marca E/OU género ----------
// "genero" (só Fashion): 'todos' | 'homem' | 'mulher'.
// Produtos "unissexo" aparecem tanto em Homem como em Mulher.
function filtrarProdutos(lista, categoria, marca, genero) {
  return lista.filter(function (produto) {
    const passaCategoria = categoria === 'todos' || produto.categoria === categoria;
    const passaMarca = marca === 'todas' || produto.marca === marca;
    const passaGenero = !genero || genero === 'todos' || produto.genero === genero || produto.genero === 'unissexo' || !produto.genero;
    return passaCategoria && passaMarca && passaGenero;
  });
}

// ---------- Ordem dos grupos na vista "Todos" ----------
// Assim, em "Todos" os produtos do mesmo tipo ficam juntos (capas com capas, fogões com fogões…).
// Categorias que não estejam nesta lista (novas) vão para o fim.
const ORDEM_CATEGORIAS = [
  // Tech
  'telemoveis', 'computadores', 'impressoras', 'consolas', 'comandos', 'jogos', 'televisao', 'smartwatch', 'audio',
  'fogoes', 'electrodomesticos', 'capas', 'carregadores', 'acessorios',
  // Fashion
  'tenis', 'calcado', 'chinelos', 'camisetas', 'camisas', 'calcas', 'calcoes', 'vestidos', 'saias',
  'casacos', 'bolsas', 'malas', 'relogios', 'perfumes'
];
function ordenarPorCategoria(lista) {
  const pos = function (p) {
    const i = ORDEM_CATEGORIAS.indexOf(p.categoria);
    return i === -1 ? 999 : i;
  };
  return lista.slice().sort(function (a, b) {
    if (pos(a) !== pos(b)) return pos(a) - pos(b);
    return compararMarcas(a, b);
  }); // ordenação estável: dentro da mesma marca mantém a ordem do produtos.js
}

// ---------- NOVO: ordem das marcas dentro de um grupo ----------
// Ordem alfabética (Apple, Samsung, Xiaomi…) e "Outras marcas" sempre no fim.
function compararMarcas(a, b) {
  const ma = a.marca === 'Outras marcas' ? 'zzz' : (a.marca || 'zzz');
  const mb = b.marca === 'Outras marcas' ? 'zzz' : (b.marca || 'zzz');
  return ma.localeCompare(mb, 'pt');
}

// ---------- NOVO: títulos de grupo ("Telemóveis · 48", "Apple · 17"…) ----------
// Em "Todos" separa por tipo de produto; num tipo com muitos produtos, separa por marca.
function criarTituloGrupo(texto, quantidade) {
  return '<h3 class="grupo-titulo"><span>' + texto + '</span><em>' + quantidade + '</em></h3>';
}

// "pagina" = só os produtos desta página; "todos" = todos os que passam nos filtros
// (a contagem do título, ex.: "Telemóveis 48", conta todas as páginas).
function montarGrelhaComGrupos(pagina, todos, categoria, nomesCategorias, funcaoCriarCartao) {
  let chaveDe, rotuloDe;
  if (categoria === 'todos') {
    chaveDe = function (p) { return p.categoria; };
    rotuloDe = function (p) { return nomesCategorias[p.categoria] || p.categoria; };
  } else if (todos.length > 12) {
    chaveDe = function (p) { return p.marca; };
    rotuloDe = function (p) { return p.marca; };
  } else {
    return pagina.map(funcaoCriarCartao).join(''); // poucos produtos: sem títulos
  }

  const contagem = {};
  todos.forEach(function (p) { contagem[chaveDe(p)] = (contagem[chaveDe(p)] || 0) + 1; });

  let html = '', ultimo = null;
  pagina.forEach(function (p) {
    const chave = chaveDe(p);
    if (chave !== ultimo) {
      html += criarTituloGrupo(rotuloDe(p), contagem[chave]);
      ultimo = chave;
    }
    html += funcaoCriarCartao(p);
  });
  return html;
}

// ---------- NOVO: texto de pesquisa (sem acentos e em minúsculas) ----------
function normalizarTexto(t) {
  return (t || '').toString().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

// Todos os termos escritos têm de aparecer no nome, marca ou categoria ("jordan preto" = jordan E preto)
function filtrarPorTexto(lista, texto) {
  const termos = normalizarTexto(texto).trim().split(/\s+/).filter(Boolean);
  if (!termos.length) return lista;
  return lista.filter(function (p) {
    const palheiro = normalizarTexto(p.nome + ' ' + p.marca + ' ' + p.categoria);
    return termos.every(function (t) { return palheiro.indexOf(t) !== -1; });
  });
}

// ---------- NOVO: quantos produtos por página (depende do ecrã: 2, 4 ou 6 colunas) ----------
function produtosPorPagina() {
  if (window.innerWidth < 640) return 12;    // telemóvel: 2 colunas x 6 filas
  if (window.innerWidth < 1100) return 16;   // tablet: 4 colunas x 4 filas
  return 24;                                 // portátil: 6 colunas x 4 filas
}

// ---------- NOVO: botões de páginas ("‹ Anterior 1 … 4 5 6 … 9 Seguinte ›") ----------
function numerosDePagina(actual, total) {
  const lista = [];
  for (let n = 1; n <= total; n++) {
    if (n === 1 || n === total || Math.abs(n - actual) <= 1) lista.push(n);
    else if (lista[lista.length - 1] !== '…') lista.push('…');
  }
  return lista;
}

function desenharPaginacao(nav, actual, total, aoMudar) {
  if (total <= 1) { nav.innerHTML = ''; return; }
  let html = '<button class="pag-btn pag-seta" data-pag="' + (actual - 1) + '"' + (actual === 1 ? ' disabled' : '') + '>‹ Anterior</button>';
  numerosDePagina(actual, total).forEach(function (n) {
    if (n === '…') html += '<span class="pag-reticencias">…</span>';
    else html += '<button class="pag-btn' + (n === actual ? ' active' : '') + '" data-pag="' + n + '"' + (n === actual ? ' aria-current="page"' : '') + '>' + n + '</button>';
  });
  html += '<button class="pag-btn pag-seta" data-pag="' + (actual + 1) + '"' + (actual === total ? ' disabled' : '') + '>Seguinte ›</button>';
  nav.innerHTML = html;
  nav.querySelectorAll('[data-pag]').forEach(function (b) {
    b.addEventListener('click', function () { aoMudar(parseInt(b.getAttribute('data-pag'), 10)); });
  });
}

// ---------- Extrai a lista de marcas únicas de um array de produtos ----------
function extrairMarcasUnicas(lista) {
  const marcas = lista.map(function (produto) {
    return produto.marca;
  });
  return Array.from(new Set(marcas)).sort();
}

// ---------- Preenche um <select> com as marcas disponíveis ----------
function preencherDropdownMarcas(elementoSelect, listaProdutos) {
  const marcas = extrairMarcasUnicas(listaProdutos);
  marcas.forEach(function (marca) {
    const opcao = document.createElement('option');
    opcao.value = marca;
    opcao.textContent = marca;
    elementoSelect.appendChild(opcao);
  });
}

// ---------- Mensagem mostrada quando nenhum produto corresponde aos filtros ----------
function criarMensagemVazia() {
  return `
    <div class="grelha-vazia">
      <span class="grelha-vazia-titulo">Sem produtos nesta combinação</span>
      <span class="grelha-vazia-texto">Experimente outra categoria ou outra marca.</span>
      <button class="limpar-filtros">Limpar filtros</button>
    </div>
  `;
}

// ---------- Função genérica: liga filtros de categoria + marca a uma grelha ----------
function configurarFiltros(seletorFiltros, seletorMarca, listaProdutos, elementoGrelha, funcaoCriarCartao, seletorGenero) {
  const botoesCategoria = document.querySelectorAll(seletorFiltros + ' .filtro-btn');
  const selectMarca = document.querySelector(seletorMarca);
  const botoesGenero = seletorGenero ? document.querySelectorAll(seletorGenero + ' .genero-btn') : [];

  preencherDropdownMarcas(selectMarca, listaProdutos);

  // Vindo de outra página (ex.: clicar numa marca na página inicial):
  // lemos ?marca=Nike e ?categoria=tenis do endereço e aplicamos antes de desenhar.
  const parametros = new URLSearchParams(window.location.search);
  const marcaUrl = parametros.get('marca');
  const categoriaUrl = parametros.get('categoria');
  if (marcaUrl && extrairMarcasUnicas(listaProdutos).indexOf(marcaUrl) !== -1) {
    selectMarca.value = marcaUrl;
  }
  if (categoriaUrl) {
    const botaoUrl = document.querySelector(seletorFiltros + ' .filtro-btn[data-categoria="' + categoriaUrl + '"]');
    if (botaoUrl) {
      botoesCategoria.forEach(function (b) { b.classList.remove('active'); });
      botaoUrl.classList.add('active');
    }
  }

  // Género vindo do endereço (?genero=mulher) — só na Fashion
  const generoUrl = parametros.get('genero');
  if (generoUrl && botoesGenero.length) {
    const botaoG = document.querySelector(seletorGenero + ' .genero-btn[data-genero="' + generoUrl + '"]');
    if (botaoG) {
      botoesGenero.forEach(function (b) { b.classList.remove('active'); });
      botaoG.classList.add('active');
    }
  }

  function generoActivo() {
    const b = botoesGenero.length ? document.querySelector(seletorGenero + ' .genero-btn.active') : null;
    return b ? b.getAttribute('data-genero') : 'todos';
  }

  // Esconde os filtros de tipo que não têm produtos para o género escolhido
  // (ex.: em "Mulher" desaparecem os Calções). Se o filtro activo ficar vazio, volta a "Todos".
  function actualizarFiltrosVisiveis() {
    const usadas = {};
    filtrarProdutos(listaProdutos, 'todos', 'todas', generoActivo()).forEach(function (p) { usadas[p.categoria] = true; });
    botoesCategoria.forEach(function (b) {
      const cat = b.getAttribute('data-categoria');
      if (cat === 'todos') return;
      b.classList.toggle('sem-produtos', !usadas[cat]);
      if (!usadas[cat] && b.classList.contains('active')) {
        b.classList.remove('active');
        document.querySelector(seletorFiltros + ' .filtro-btn[data-categoria="todos"]').classList.add('active');
      }
    });
  }

  // NOVO: nome bonito de cada tipo, lido dos próprios botões ("capas" -> "Capas e películas")
  const nomesCategorias = {};
  botoesCategoria.forEach(function (b) { nomesCategorias[b.getAttribute('data-categoria')] = b.textContent.trim(); });

  // ----- NOVO: estado da pesquisa e da página -----
  let textoPesquisa = '';
  let pagina = parseInt(parametros.get('pagina'), 10) || 1;
  let tamanhoActual = produtosPorPagina();
  const navPaginas = document.createElement('nav');
  navPaginas.className = 'paginacao';
  navPaginas.setAttribute('aria-label', 'Páginas de produtos');
  elementoGrelha.insertAdjacentElement('afterend', navPaginas);

  // Guarda filtros e página no endereço (para partilhar, recarregar e para o botão "voltar" funcionar)
  function actualizarEndereco(criarEntrada) {
    const p = new URLSearchParams();
    if (categoriaActiva() !== 'todos') p.set('categoria', categoriaActiva());
    if (selectMarca.value !== 'todas') p.set('marca', selectMarca.value);
    if (generoActivo() !== 'todos') p.set('genero', generoActivo());
    if (pagina > 1) p.set('pagina', pagina);
    const url = window.location.pathname + (p.toString() ? '?' + p.toString() : '');
    if (criarEntrada) window.history.pushState({}, '', url);
    else window.history.replaceState({}, '', url);
  }

  function categoriaActiva() {
    const botaoActivo = document.querySelector(seletorFiltros + ' .filtro-btn.active');
    return botaoActivo.getAttribute('data-categoria');
  }

  function limparFiltros() {
    botoesCategoria.forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-categoria') === 'todos');
    });
    selectMarca.value = 'todas';
    botoesGenero.forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-genero') === 'todos'); });
    textoPesquisa = '';
    document.dispatchEvent(new Event('loja:limpar-texto')); // a pesquisa esvazia a caixa de texto
    renderizarDoInicio();
  }

  // criarEntrada = true quando o cliente muda de página (assim o botão "voltar" volta à página anterior)
  function renderizar(criarEntrada) {
    actualizarFiltrosVisiveis();
    let produtosFiltrados = filtrarProdutos(listaProdutos, categoriaActiva(), selectMarca.value, generoActivo());
    produtosFiltrados = ordenarPorCategoria(produtosFiltrados);
    produtosFiltrados = filtrarPorTexto(produtosFiltrados, textoPesquisa);

    const total = produtosFiltrados.length;
    tamanhoActual = produtosPorPagina();
    const totalPaginas = Math.max(1, Math.ceil(total / tamanhoActual));
    if (pagina > totalPaginas) pagina = totalPaginas;
    if (pagina < 1) pagina = 1;
    actualizarEndereco(criarEntrada === true);

    if (total === 0) {
      elementoGrelha.innerHTML = criarMensagemVazia();
      elementoGrelha.querySelector('.limpar-filtros').addEventListener('click', limparFiltros);
      activarReveal(elementoGrelha, '.grelha-vazia');
      navPaginas.innerHTML = '';
    } else {
      const inicio = (pagina - 1) * tamanhoActual;
      const dessaPagina = produtosFiltrados.slice(inicio, inicio + tamanhoActual);
      elementoGrelha.innerHTML = montarGrelhaComGrupos(dessaPagina, produtosFiltrados, categoriaActiva(), nomesCategorias, funcaoCriarCartao);
      ligarLinksWhatsAppProdutos(elementoGrelha);
      ligarBotoesCarrinho(elementoGrelha);
      ligarCores(elementoGrelha);
      activarReveal(elementoGrelha, '.fcard, .tcard'); // cartões entram em cascata
      desenharPaginacao(navPaginas, pagina, totalPaginas, irParaPagina);
    }

    // Avisa a pesquisa (contador "N produtos · página 1 de 4")
    ultimoEstado = { total: total, pagina: pagina, paginas: totalPaginas, texto: textoPesquisa };
    document.dispatchEvent(new CustomEvent('loja:renderizado', { detail: ultimoEstado }));
  }

  function irParaPagina(n) {
    pagina = n;
    renderizar(true);
    // sobe até ao início dos produtos (descontando só o menu, que é o que fica fixo)
    const desconto = (document.querySelector('header') ? document.querySelector('header').offsetHeight : 0) + 12;
    window.scrollTo({ top: elementoGrelha.getBoundingClientRect().top + window.scrollY - desconto, behavior: 'smooth' });
  }

  // Mudar de filtro volta sempre à página 1
  function renderizarDoInicio() { pagina = 1; renderizar(); }

  botoesCategoria.forEach(function (botao) {
    botao.addEventListener('click', function () {
      botoesCategoria.forEach(function (b) {
        b.classList.remove('active');
      });
      botao.classList.add('active');
      renderizarDoInicio();
    });
  });

  botoesGenero.forEach(function (botao) {
    botao.addEventListener('click', function () {
      botoesGenero.forEach(function (b) { b.classList.remove('active'); });
      botao.classList.add('active');
      renderizarDoInicio();
    });
  });

  selectMarca.addEventListener('change', renderizarDoInicio);

  // Botão "voltar" do navegador: lê a página do endereço e desenha de novo
  window.addEventListener('popstate', function () {
    pagina = parseInt(new URLSearchParams(window.location.search).get('pagina'), 10) || 1;
    renderizar();
  });

  // Se o ecrã mudar de tamanho (ex.: rodar o telemóvel), recalcula quantos cabem por página
  let temporizador;
  window.addEventListener('resize', function () {
    clearTimeout(temporizador);
    temporizador = setTimeout(function () {
      if (produtosPorPagina() !== tamanhoActual) renderizar();
    }, 250);
  });

  // Ponte para a pesquisa.js: ela chama definirTexto() e lê o último estado
  let ultimoEstado = null;
  window.interLoja = {
    definirTexto: function (texto) { textoPesquisa = texto; pagina = 1; renderizar(); },
    ultimoEstado: function () { return ultimoEstado; }
  };

  renderizar(); // estado inicial (já respeita ?pagina= do endereço)
}

// ---------- Configurar as lojas que existem nesta página ----------
// Cada página só tem uma das lojas (fashion.html ou tech.html): configuramos a que existir.
if (document.getElementById('grelha-fashion')) {
  configurarFiltros('#filtros-fashion', '#marca-fashion', produtosFashion, document.getElementById('grelha-fashion'), criarCartaoFashion, '#generos-fashion');
}
if (document.getElementById('grelha-tech')) {
  configurarFiltros('#filtros-tech', '#marca-tech', produtosTech, document.getElementById('grelha-tech'), criarCartaoTech);
}

// ---------- Animações: elementos fixos da página (hero, sobre nós, títulos) ----------
activarReveal(document.querySelector('.hero'), '.eyebrow, h1, .sub, .split-cta');
activarReveal(document.getElementById('sobre'), '.sobre-conteudo, .sobre-visao');
activarReveal(document.querySelector('.sobre-valores'), '.valor-card');
activarReveal(document.getElementById('fashion'), 'h2, .filtros-linha');
activarReveal(document.getElementById('tech'), 'h2, .filtros-linha');

// ---------- Links de WhatsApp do rodapé ----------
const mensagemFashion = "Olá! Gostaria de saber mais sobre as roupas da Inter Fashion.";
const mensagemTech = "Olá! Gostaria de saber mais sobre os produtos da Inter Tech.";

document.getElementById('wa-footer-fashion').href = linkWhatsApp(mensagemFashion);
document.getElementById('wa-footer-tech').href = linkWhatsApp(mensagemTech);

// ---------- Menu mobile (hambúrguer) ----------
const burger = document.getElementById('burger');
const navmobile = document.getElementById('navmobile');
const infoPanel = document.getElementById('info-panel');

burger.addEventListener('click', function () {
  navmobile.classList.toggle('open');
  infoPanel.classList.remove('open');
});

navmobile.querySelectorAll('a').forEach(function (link) {
  link.addEventListener('click', function () {
    navmobile.classList.remove('open');
  });
});

// ---------- Painel "Informações" (desktop e mobile) ----------
const botoesInfo = document.querySelectorAll('.info-toggle');

botoesInfo.forEach(function (botao) {
  botao.addEventListener('click', function () {
    infoPanel.classList.toggle('open');
    navmobile.classList.remove('open');
  });
});

// ---------- Painel do Carrinho ----------
const carrinhoFloat = document.getElementById('carrinho-float');
const carrinhoContador = document.getElementById('carrinho-contador');
const carrinhoPanel = document.getElementById('carrinho-panel');
const carrinhoLista = document.getElementById('carrinho-lista');
const carrinhoVazio = document.getElementById('carrinho-vazio');
const carrinhoEnviar = document.getElementById('carrinho-enviar');
const carrinhoLimpar = document.getElementById('carrinho-limpar');
const carrinhoFechar = document.getElementById('carrinho-fechar');

// ---------- Código do pedido (rastreio automático) ----------
// Sem I, L, O, 0 e 1 para não se confundirem quando o cliente os escreve.
function gerarCodigoPedido() {
  const letras = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  const bytes = new Uint8Array(6);
  (window.crypto || window.msCrypto).getRandomValues(bytes);
  let codigo = 'IN-';
  for (let i = 0; i < bytes.length; i++) codigo += letras.charAt(bytes[i] % letras.length);
  return codigo;
}

// Envia o código à folha de rastreio. Nunca bloqueia nem estraga o pedido se falhar.
function registarPedido(codigo) {
  try {
    const nLojas = {};
    carrinho.forEach(function (item) { nLojas[item.loja] = true; });
    const nota = 'Site · ' + Object.keys(nLojas).join(' + ') + ' · ' + carrinho.length + (carrinho.length === 1 ? ' item' : ' itens');
    const corpo = new URLSearchParams({ chave: window.PEDIDOS_CHAVE || '', codigo: codigo, nota: nota }).toString();
    if (navigator.sendBeacon && navigator.sendBeacon(window.PEDIDOS_URL, new Blob([corpo], { type: 'application/x-www-form-urlencoded' }))) return;
    fetch(window.PEDIDOS_URL, { method: 'POST', mode: 'no-cors', keepalive: true, headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: corpo }).catch(function () {});
  } catch (e) { /* o pedido segue para o WhatsApp mesmo assim */ }
}

// Ao tocar em "Enviar pedido": cria o código, regista-o e põe-no na mensagem
if (carrinhoEnviar) {
  carrinhoEnviar.addEventListener('click', function () {
    if (carrinho.length === 0 || !window.PEDIDOS_URL) return; // sem endereço configurado: comportamento antigo
    const codigo = gerarCodigoPedido();
    registarPedido(codigo);
    const linkRastreio = new URL('rastreio.html?codigo=' + codigo, location.href).href;
    carrinhoEnviar.href = linkWhatsApp(
      montarMensagemCarrinho().replace(/\n\nObrigado!$/, '') +
      '\n\nCódigo do pedido: ' + codigo +
      '\nAcompanhe aqui: ' + linkRastreio +
      '\n\nObrigado!'
    );
  });
}

function criarLinhaCarrinho(item) {
  return `
    <div class="carrinho-item">
      <div>
        <div class="carrinho-item-nome">${item.nome}</div>
        <div class="carrinho-item-preco">${item.preco} · ${item.loja}</div>
      </div>
      <button class="carrinho-item-remover" data-remover="${item.nome}">Remover</button>
    </div>
  `;
}

function montarMensagemCarrinho() {
  const linhas = carrinho.map(function (item) {
    return `- ${item.nome} (${item.preco})`;
  });
  // Se houver roupa ou calçado da Fashion no carrinho, pedimos já o tamanho
  const catTam = ['tenis','chinelos','calcado','camisetas','camisas','calcas','calcoes','vestidos','saias','casacos'];
  const precisaTamanho = typeof produtosFashion !== 'undefined' && carrinho.some(function (item) {
    return produtosFashion.some(function (p) { return catTam.indexOf(p.categoria) > -1 && item.nome.indexOf(p.nome) === 0; });
  });
  return "Olá! Gostaria de encomendar os seguintes produtos:\n\n" +
    linhas.join('\n') +
    (precisaTamanho ? "\n\nTamanho(s) / número(s): " : "") +
    "\n\nObrigado!";
}

function actualizarInterfaceCarrinho() {
  carrinhoContador.textContent = carrinho.length;
  carrinhoLista.innerHTML = carrinho.map(criarLinhaCarrinho).join('');
  carrinhoVazio.classList.toggle('visivel', carrinho.length === 0);
  carrinhoEnviar.href = carrinho.length > 0 ? linkWhatsApp(montarMensagemCarrinho()) : '#';

  document.querySelectorAll('[data-remover]').forEach(function (botao) {
    botao.addEventListener('click', function () {
      removerDoCarrinho(botao.getAttribute('data-remover'));

      document.querySelectorAll('.add-carrinho').forEach(function (btnProduto) {
        if (btnProduto.getAttribute('data-nome') === botao.getAttribute('data-remover')) {
          btnProduto.classList.remove('no-carrinho');
          btnProduto.textContent = '+ Adicionar ao carrinho';
        }
      });
    });
  });
}

carrinhoFloat.addEventListener('click', function () {
  carrinhoPanel.classList.toggle('open');
  infoPanel.classList.remove('open');
});

carrinhoFechar.addEventListener('click', function () {
  carrinhoPanel.classList.remove('open');
});

carrinhoLimpar.addEventListener('click', function () {
  carrinho = [];
  guardarCarrinho(carrinho);
  actualizarInterfaceCarrinho();

  document.querySelectorAll('.add-carrinho').forEach(function (botao) {
    botao.classList.remove('no-carrinho');
    botao.textContent = '+ Adicionar ao carrinho';
  });
});

// ---------- Fecha os painéis (Info / Carrinho) ao clicar fora deles ----------
document.addEventListener('click', function (evento) {
  const clicouNoBotaoInfo = evento.target.closest('.info-toggle');
  const clicouNoPainelInfo = evento.target.closest('#info-panel');
  const clicouNoBotaoCarrinho = evento.target.closest('#carrinho-float');
  const clicouNoPainelCarrinho = evento.target.closest('#carrinho-panel');

  if (!clicouNoBotaoInfo && !clicouNoPainelInfo) {
    infoPanel.classList.remove('open');
  }
  if (!clicouNoBotaoCarrinho && !clicouNoPainelCarrinho) {
    carrinhoPanel.classList.remove('open');
  }
});

actualizarInterfaceCarrinho(); // estado inicial, ao carregar a página

// ---------- Botão flutuante do WhatsApp ----------
// Cada página sabe de que loja é (<body data-loja="fashion"> ou "tech"); na página inicial
// o texto é geral.
const waFloat = document.getElementById('wa-float');
const waFloatLabel = document.getElementById('wa-float-label');
const lojaDaPagina = document.body.getAttribute('data-loja');

if (lojaDaPagina === 'tech') {
  waFloat.href = linkWhatsApp(mensagemTech);
  waFloatLabel.textContent = 'Falar sobre Tecnologia';
} else if (lojaDaPagina === 'fashion') {
  waFloat.href = linkWhatsApp(mensagemFashion);
  waFloatLabel.textContent = 'Falar sobre Moda';
} else {
  waFloat.href = linkWhatsApp('Olá! Gostaria de saber mais sobre a Inter Fashion e a Inter Tech.');
  waFloatLabel.textContent = 'Falar no WhatsApp';
}