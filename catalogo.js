// ============================================================
//  CATÁLOGO — Folha de preços e stock (Google Sheets)
//  1) Vai buscar a folha (CSV) e aplica ao produtos.js: preço, preço antigo, selo e "Esgotado".
//  2) Só depois arranca o resto dos scripts da página (lista em data-scripts).
//  Se a folha falhar ou demorar mais de 3 segundos, usa a última cópia guardada
//  ou, na falta dela, o produtos.js. O site nunca fica vazio.
// ============================================================
(function () {
  'use strict';
  window.__catalogoArrancou = true;

  const tag = document.currentScript;
  const scripts = ((tag && tag.getAttribute('data-scripts')) || '').split(',').map(function (s) { return s.trim(); }).filter(Boolean);
  const url = (window.CATALOGO_CSV_URL || '').trim();
  const CHAVE_CACHE = 'interCatalogo';
  const ESPERA_MAX = 3000; // milissegundos

  // Arranca os outros scripts, pela mesma ordem (async = false mantém a ordem)
  function arrancar() {
    scripts.forEach(function (src) {
      const s = document.createElement('script');
      s.src = src; s.async = false;
      document.body.appendChild(s);
    });
  }

  // ---------- Utilitários ----------
  function normalizar(t) { return String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, ''); }
  // Texto vindo da folha nunca pode trazer HTML
  function limpo(t, max) { return String(t || '').replace(/[<>"&`]/g, '').trim().slice(0, max || 60); }

  // "12500", "12.500", "12 500 MT" → "12.500 MT" · "consultar" → "" · "A partir de 9.800 MT" fica como está
  function formatarPreco(valor) {
    const v = limpo(valor, 60);
    if (!v) return null;                                   // célula vazia: não mexe
    const n = normalizar(v);
    if (n === 'consultar' || n === 'aconsultar' || n === 'precoaconsultar') return '';
    if (/^[\d\s.,]+(mt|mzn)?$/i.test(v)) {
      const inteiro = v.replace(/,\d{1,2}\s*(mt|mzn)?$/i, '').replace(/[^\d]/g, '');
      if (!inteiro || Number(inteiro) === 0) return null;
      return inteiro.replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' MT';
    }
    return v;
  }

  // ---------- Ler o CSV ----------
  function lerCSV(texto) {
    texto = texto.replace(/^\uFEFF/, '');
    const linhas = []; let linha = [], celula = '', aspas = false;
    for (let i = 0; i < texto.length; i++) {
      const c = texto[i];
      if (aspas) {
        if (c === '"' && texto[i + 1] === '"') { celula += '"'; i++; }
        else if (c === '"') aspas = false;
        else celula += c;
      } else if (c === '"') aspas = true;
      else if (c === ',') { linha.push(celula); celula = ''; }
      else if (c === '\n' || c === '\r') {
        if (c === '\r' && texto[i + 1] === '\n') i++;
        linha.push(celula); celula = '';
        if (linha.some(function (x) { return x.trim() !== ''; })) linhas.push(linha);
        linha = [];
      } else celula += c;
    }
    linha.push(celula);
    if (linha.some(function (x) { return x.trim() !== ''; })) linhas.push(linha);
    return linhas;
  }

  // Linhas → { "Nome do produto": {preco, precoAntigo, selo, esgotado} }
  function paraMapa(linhas) {
    if (!linhas.length) return null;
    const cab = linhas[0].map(normalizar);
    const col = function (n) { return cab.indexOf(n); };
    const iNome = col('nome'); if (iNome < 0) return null;
    const iPreco = col('preco'), iAnt = col('precoantigo'), iSelo = col('selo'), iEstado = col('estado');
    const mapa = {};
    linhas.slice(1).forEach(function (l) {
      const nome = (l[iNome] || '').trim(); if (!nome) return;
      const estado = iEstado > -1 ? normalizar(l[iEstado]) : '';
      mapa[nome] = {
        preco: iPreco > -1 ? formatarPreco(l[iPreco]) : null,
        precoAntigo: iAnt > -1 ? (formatarPreco(l[iAnt]) || '') : undefined,
        selo: iSelo > -1 ? limpo(l[iSelo], 24) : undefined,
        esgotado: iEstado > -1 ? (estado === 'esgotado' || estado === 'indisponivel' || estado === 'semstock') : undefined
      };
    });
    return mapa;
  }

  // ---------- Aplicar ao produtos.js ----------
  function aplicar(mapa) {
    const listas = [];
    if (typeof produtosFashion !== 'undefined') listas.push(produtosFashion);
    if (typeof produtosTech !== 'undefined') listas.push(produtosTech);
    const usados = {};
    listas.forEach(function (lista) {
      lista.forEach(function (p) {
        const r = mapa[p.nome]; if (!r) return;
        usados[p.nome] = true;
        if (r.preco !== null && r.preco !== undefined) p.preco = r.preco;   // célula de preço vazia = mantém o do ficheiro
        if (r.precoAntigo !== undefined) { if (r.precoAntigo) p.precoAntigo = r.precoAntigo; else delete p.precoAntigo; }
        if (r.selo !== undefined) { if (r.selo) p.selo = r.selo; else delete p.selo; }
        if (r.esgotado !== undefined) p.esgotado = r.esgotado;
      });
    });
    Object.keys(mapa).forEach(function (n) {
      if (!usados[n]) console.warn('[catalogo] Linha da folha sem produto correspondente (nome diferente?):', n);
    });
  }

  function lerCache() { try { return JSON.parse(localStorage.getItem(CHAVE_CACHE) || 'null'); } catch (e) { return null; } }
  function guardarCache(mapa) { try { localStorage.setItem(CHAVE_CACHE, JSON.stringify(mapa)); } catch (e) {} }

  // ---------- Fluxo principal ----------
  if (!url) { arrancar(); return; }               // sem folha ligada: tudo como antes, sem esperar

  const controlo = new AbortController();
  const relogio = setTimeout(function () { controlo.abort(); }, ESPERA_MAX);
  const sep = url.indexOf('?') > -1 ? '&' : '?';
  fetch(url + sep + 't=' + Date.now(), { cache: 'no-store', signal: controlo.signal })
    .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); })
    .then(function (t) {
      const mapa = paraMapa(lerCSV(t));
      if (!mapa) throw new Error('Folha sem a coluna "nome"');
      aplicar(mapa); guardarCache(mapa);
    })
    .catch(function (e) {
      console.warn('[catalogo] Não foi possível ler a folha; a usar a última cópia ou o produtos.js.', e && e.message);
      const copia = lerCache(); if (copia) aplicar(copia);
    })
    .then(function () { clearTimeout(relogio); arrancar(); });
})();