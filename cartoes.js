/* =========================================================
   cartoes.js — inclinação 3D + Visão aumentada (carregar DEPOIS do script.js)
   Usa "delegação de eventos": um único ouvinte na página inteira que
   funciona para cartões criados ou recriados pelos filtros.
   ========================================================= */
(function () {
  const reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const temRato = window.matchMedia('(hover: hover)').matches;

  /* ---------- 0. Dados 360° (vêm do produtos.js) ---------- */
  // Categorias da Fashion que têm tamanho (roupa e calçado) — bolsas, relógios e perfumes não
  const CATEGORIAS_COM_TAMANHO = ['tenis','chinelos','calcado','camisetas','camisas','calcas','calcoes','vestidos','saias','casacos'];

  function dadosDoProduto(nome) {
    const listas = [];
    if (typeof produtosFashion !== 'undefined') listas.push(produtosFashion);
    if (typeof produtosTech !== 'undefined') listas.push(produtosTech);
    for (const l of listas) {
      const p = l.find((x) => x.nome === nome);
      if (p) return p;
    }
    return null;
  }
  function tem360(card) {
    const p = dadosDoProduto(card.querySelector('h3').textContent);
    return p && p.fotos360 ? p.fotos360 : null;
  }

  /* ---------- 1. Etiqueta "Ver de perto" em cada imagem ---------- */
  function marcarCartoes(raiz) {
    raiz.querySelectorAll('.fcard .art, .tcard .art').forEach((art) => {
      if (art.querySelector('.ver-perto')) return;
      const t = document.createElement('span');
      t.className = 'ver-perto';
      t.textContent = '🔍 Ver de perto';
      art.appendChild(t);
      const cartao = art.closest('.fcard, .tcard');
      const dados = dadosDoProduto(cartao.querySelector('h3').textContent);
      if (dados && dados.selo) {                       // selo: "Novo", "Mais vendido", "Promoção"...
        const s = document.createElement('span');
        s.className = 'selo selo-' + dados.selo.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, '-');
        s.textContent = dados.selo;
        art.appendChild(s);
      }
      if (dados && dados.precoAntigo) {                // preço riscado antes do preço actual
        const preco = cartao.querySelector('.price');
        if (preco && !cartao.querySelector('.preco-antigo')) {
          const r = document.createElement('s');
          r.className = 'preco-antigo';
          r.textContent = dados.precoAntigo;
          preco.parentNode.insertBefore(r, preco);
        }
      }
      if (tem360(cartao)) {
        const b = document.createElement('span');
        b.className = 'badge360';
        b.textContent = '360°';
        art.appendChild(b);
      }
    });
  }
  marcarCartoes(document);
  // Os filtros apagam e recriam os cartões: observamos as grelhas e marcamos de novo.
  ['grelha-fashion', 'grelha-tech'].forEach((id) => {
    const g = document.getElementById(id);
    if (g) new MutationObserver(() => marcarCartoes(g)).observe(g, { childList: true });
  });

  /* ---------- 2. Inclinação 3D + reflexo (só com rato) ---------- */
  if (!reduzir && temRato) {
    let ocupado = false;
    document.addEventListener('mousemove', (e) => {
      const card = e.target.closest && e.target.closest('.fcard, .tcard');
      if (!card || ocupado) return;
      ocupado = true;
      requestAnimationFrame(() => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;   // 0 a 1
        const y = (e.clientY - r.top) / r.height;
        card.style.setProperty('--ry', ((x - 0.5) * 10) + 'deg');
        card.style.setProperty('--rx', ((0.5 - y) * 10) + 'deg');
        card.style.setProperty('--gx', (x * 100) + '%');
        card.style.setProperty('--gy', (y * 100) + '%');
        ocupado = false;
      });
    });
    document.addEventListener('mouseout', (e) => {
      const card = e.target.closest && e.target.closest('.fcard, .tcard');
      if (card && !card.contains(e.relatedTarget)) {
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
      }
    });
  }

  /* ---------- 3. Visão aumentada (modal) ---------- */
  const qv = document.createElement('div');
  qv.className = 'qv';
  qv.setAttribute('role', 'dialog');
  qv.setAttribute('aria-modal', 'true');
  qv.setAttribute('aria-label', 'Vista aumentada do produto');
  qv.innerHTML = `
    <div class="qv-caixa">
      <button class="qv-fechar" aria-label="Fechar">✕</button>
      <button class="qv-nav ant" aria-label="Produto anterior">‹</button>
      <button class="qv-nav seg" aria-label="Produto seguinte">›</button>
      <div class="qv-media">
        <div class="qv-tabs" hidden>
          <button class="qv-tab activo" data-modo="foto">Foto</button>
          <button class="qv-tab" data-modo="360">360°</button>
        </div>
        <div class="qv-zoom"><img alt=""><span class="qv-dica">🔍 Clique para ampliar</span></div>
        <div class="qv-360" hidden>
          <img alt="" draggable="false">
          <span class="qv-carregar">A carregar 360°…</span>
          <span class="qv-dica360">↔ Arraste para rodar</span>
        </div>
      </div>
      <div class="qv-info">
        <span class="qv-loja"></span>
        <h3 class="qv-nome"></h3>
        <p class="qv-preco"></p>
        <p class="qv-desc"></p>
        <p class="qv-tam" hidden></p>
        <ul class="qv-garantias">
          <li>🚚 Entrega grátis na Cidade de Maputo (1-2 dias) · Resto do país 3-7 dias, com custo de transporte</li>
          <li>💳 Pague por M-Pesa, e-Mola ou BIM</li>
          <li>💬 Atendimento directo no WhatsApp</li>
        </ul>
        <div class="qv-acoes">
          <button class="qv-btn qv-carrinho"></button>
          <a class="qv-btn qv-wa" target="_blank" rel="noopener">Encomendar no WhatsApp →</a>
        </div>
      </div>
    </div>`;
  const caixaMinis = document.createElement('div');
  caixaMinis.className = 'qv-minis';
  caixaMinis.hidden = true;
  qv.querySelector('.qv-media').appendChild(caixaMinis);
  document.body.appendChild(qv);

  const el = {
    zoom: qv.querySelector('.qv-zoom'),
    tabs: qv.querySelector('.qv-tabs'),
    p360: qv.querySelector('.qv-360'),
    img360: qv.querySelector('.qv-360 img'),
    carregar: qv.querySelector('.qv-carregar'),
    img: qv.querySelector('.qv-zoom img'),
    loja: qv.querySelector('.qv-loja'),
    nome: qv.querySelector('.qv-nome'),
    preco: qv.querySelector('.qv-preco'),
    desc: qv.querySelector('.qv-desc'),
    tam: qv.querySelector('.qv-tam'),
    minis: qv.querySelector('.qv-minis'),
    carrinho: qv.querySelector('.qv-carrinho'),
    wa: qv.querySelector('.qv-wa'),
  };

  let lista = [], indice = 0, cartaoActual = null;

  /* ---------- 3.1 Visualizador 360° ---------- */
  let frames = [], frameActual = 0, timer = null, a360 = null;

  function nomeFrame(cfg, i) {
    return cfg.pasta + '/' + String(i).padStart(2, '0') + '.' + (cfg.ext || 'webp');
  }
  function mostrarFrame(i) {
    frameActual = (i + frames.length) % frames.length;
    el.img360.src = frames[frameActual].src;
  }
  function parar360() { clearInterval(timer); timer = null; }

  function iniciar360(cfg) {
    parar360();
    frames = [];
    let prontos = 0;
    el.carregar.style.display = '';
    for (let i = 1; i <= cfg.total; i++) {
      const im = new Image();
      im.onload = () => {
        prontos++;
        el.carregar.textContent = 'A carregar 360°… ' + Math.round(prontos / cfg.total * 100) + '%';
        if (prontos === cfg.total) {
          el.carregar.style.display = 'none';
          mostrarFrame(0);
          if (!reduzir) timer = setInterval(() => mostrarFrame(frameActual + 1), 110);
        }
      };
      im.src = nomeFrame(cfg, i);
      frames.push(im);
    }
  }

  function modo(m) {
    qv.querySelectorAll('.qv-tab').forEach((b) => b.classList.toggle('activo', b.dataset.modo === m));
    if (m === '360' && a360) {
      el.zoom.hidden = true; el.p360.hidden = false;
      iniciar360(a360);
    } else {
      parar360();
      el.zoom.hidden = false; el.p360.hidden = true;
    }
  }
  qv.querySelectorAll('.qv-tab').forEach((b) => b.addEventListener('click', () => modo(b.dataset.modo)));

  // Arrastar para rodar (rato e dedo): cada 10px = 1 imagem
  let arrastando = false, xInicio = 0, frameInicio = 0;
  el.p360.addEventListener('pointerdown', (e) => {
    if (!frames.length) return;
    arrastando = true; parar360();
    xInicio = e.clientX; frameInicio = frameActual;
    el.p360.setPointerCapture(e.pointerId);
    el.p360.classList.add('a-rodar');
  });
  el.p360.addEventListener('pointermove', (e) => {
    if (!arrastando) return;
    mostrarFrame(frameInicio - Math.round((e.clientX - xInicio) / 10));
  });
  ['pointerup', 'pointercancel'].forEach((ev) =>
    el.p360.addEventListener(ev, () => { arrastando = false; el.p360.classList.remove('a-rodar'); }));

  function mostrar(card) {
    cartaoActual = card;
    const botao = card.querySelector('.add-carrinho');
    const wa = card.querySelector('.wa-mini');
    const imagem = card.querySelector('.art img');
    el.img.src = imagem.currentSrc || imagem.src;
    el.img.alt = imagem.alt;
    const corActual = card.querySelector('.cor-nome');
    el.nome.textContent = card.querySelector('h3').textContent + (corActual ? ' — ' + corActual.textContent : '');
    el.preco.textContent = card.querySelector('.price').textContent;
    el.loja.textContent = card.classList.contains('fcard') ? 'Inter Fashion' : 'Inter Tech';
    el.wa.href = wa ? wa.href : '#';
    sincronizarBotao(botao);
    el.zoom.classList.remove('zoom');
    const dados = dadosDoProduto(card.querySelector('h3').textContent);
    el.desc.textContent = dados && dados.descricao ? dados.descricao : '';
    el.desc.hidden = !el.desc.textContent;
    // Tamanhos: só roupa e calçado da Inter Fashion
    const temTam = !!(dados && card.classList.contains('fcard') && CATEGORIAS_COM_TAMANHO.indexOf(dados.categoria) > -1);
    el.tam.hidden = !temTam;
    el.tam.textContent = temTam ? '📏 Tamanhos: todos os tamanhos e números disponíveis. Diga-nos o seu no WhatsApp.' : '';
    montarMiniaturas(el.img.src, dados && dados.fotos);
    a360 = tem360(card);
    el.tabs.hidden = !a360;
    modo('foto');
  }

  // Miniaturas: foto principal + "fotos" extra do produtos.js (só se houver extras)
  function montarMiniaturas(principal, extras) {
    el.minis.innerHTML = '';
    el.minis.hidden = !(extras && extras.length);
    if (el.minis.hidden) return;
    [principal].concat(extras).forEach(function (src, i) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'qv-mini' + (i === 0 ? ' activa' : '');
      b.setAttribute('aria-label', 'Foto ' + (i + 1));
      const im = document.createElement('img');
      im.src = src; im.alt = '';
      b.appendChild(im);
      b.addEventListener('click', function () {
        el.img.src = src;
        el.minis.querySelectorAll('.qv-mini').forEach((x) => x.classList.toggle('activa', x === b));
      });
      el.minis.appendChild(b);
    });
  }

  // Copia o texto e o estado ("no carrinho") do botão do cartão para o botão do modal
  function sincronizarBotao(botao) {
    if (!botao) { el.carrinho.style.display = 'none'; return; }
    el.carrinho.style.display = '';
    el.carrinho.textContent = botao.textContent.trim();
    el.carrinho.disabled = botao.disabled;
    el.carrinho.classList.toggle('no-carrinho', botao.classList.contains('no-carrinho'));
  }

  function abrir(card) {
    lista = Array.from(card.parentElement.querySelectorAll('.fcard, .tcard'));
    indice = lista.indexOf(card);
    mostrar(card);
    qv.classList.add('aberto');
    document.body.style.overflow = 'hidden';
    qv.querySelector('.qv-fechar').focus();
  }
  function fechar() {
    parar360();
    qv.classList.remove('aberto');
    document.body.style.overflow = '';
  }
  function navegar(passo) {
    if (!lista.length) return;
    indice = (indice + passo + lista.length) % lista.length;
    mostrar(lista[indice]);
  }

  // Clique na imagem de qualquer cartão abre a visão aumentada
  document.addEventListener('click', (e) => {
    const art = e.target.closest && e.target.closest('.fcard .art, .tcard .art');
    if (art) abrir(art.closest('.fcard, .tcard'));
  });

  // Botões e fundo do modal
  qv.addEventListener('click', (e) => {
    if (e.target === qv || e.target.closest('.qv-fechar')) return fechar();
    if (e.target.closest('.ant')) return navegar(-1);
    if (e.target.closest('.seg')) return navegar(1);
    if (e.target.closest('.qv-carrinho') && cartaoActual) {
      // Reaproveita a lógica que já existe: "clica" no botão do cartão
      const b = cartaoActual.querySelector('.add-carrinho');
      b.click();
      sincronizarBotao(b);
    }
  });

  // Lupa: clique alterna o zoom; com o zoom activo a imagem acompanha o dedo/rato
  el.zoom.addEventListener('click', () => el.zoom.classList.toggle('zoom'));
  el.zoom.addEventListener('pointermove', (e) => {
    if (!el.zoom.classList.contains('zoom')) return;
    const r = el.zoom.getBoundingClientRect();
    el.img.style.transformOrigin =
      ((e.clientX - r.left) / r.width * 100) + '% ' + ((e.clientY - r.top) / r.height * 100) + '%';
  });
  el.zoom.addEventListener('mouseleave', () => el.zoom.classList.remove('zoom'));

  // Teclado: Esc fecha, setas navegam
  document.addEventListener('keydown', (e) => {
    if (!qv.classList.contains('aberto')) return;
    if (e.key === 'Escape') fechar();
    if (e.key === 'ArrowLeft') navegar(-1);
    if (e.key === 'ArrowRight') navegar(1);
  });
})();