// ============================================================
//  RASTREIO DE PEDIDO — Inter Group
//  Lê uma folha Google publicada como CSV e mostra o estado do pedido.
//  Colunas da folha: codigo | estado | actualizacao | nota
// ============================================================
(function () {
  'use strict';

  // Os estados, por ordem. O que escreveres na folha na coluna "estado" tem de ser um destes
  // (não importam maiúsculas nem acentos).
  const ESTADOS = ['Pedido recebido', 'Pagamento confirmado', 'Em preparação', 'Enviado', 'Entregue'];
  const CANCELADO = 'Cancelado';

  const url = (window.RASTREIO_CSV_URL || '').trim();
  const numeroWa = window.RASTREIO_WHATSAPP || '258873613638';

  const form = document.getElementById('rastreio-form');
  const campo = document.getElementById('rastreio-codigo');
  const botao = document.getElementById('rastreio-botao');
  const saida = document.getElementById('rastreio-resultado');

  // ---------- Utilitários ----------
  // Tira acentos, espaços e símbolos, e põe em maiúsculas: "in-4k7p2 " → "IN4K7P2"
  function normalizar(t) {
    return String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
  }
  function linkWa(texto) {
    return 'https://wa.me/' + numeroWa + '?text=' + encodeURIComponent(texto);
  }
  // Cria um elemento com texto seguro (textContent nunca interpreta HTML)
  function el(tag, classe, texto) {
    const e = document.createElement(tag);
    if (classe) e.className = classe;
    if (texto !== undefined) e.textContent = texto;
    return e;
  }

  // ---------- Ler o CSV (aceita aspas, vírgulas dentro de células e quebras de linha do Windows) ----------
  function lerCSV(texto) {
    texto = texto.replace(/^\uFEFF/, '');
    const linhas = [];
    let linha = [], celula = '', aspas = false;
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

  // Transforma as linhas em objectos {codigo, estado, actualizacao, nota}
  function paraPedidos(linhas) {
    if (!linhas.length) return [];
    const cab = linhas[0].map(function (h) { return normalizar(h).toLowerCase(); });
    const col = function (nomes) {
      for (let i = 0; i < nomes.length; i++) { const k = cab.indexOf(nomes[i]); if (k > -1) return k; }
      return -1;
    };
    const iCod = col(['codigo']), iEst = col(['estado']), iAct = col(['actualizacao', 'atualizacao', 'data']), iNota = col(['nota', 'notas']);
    if (iCod < 0 || iEst < 0) return [];
    return linhas.slice(1).map(function (l) {
      return {
        codigo: (l[iCod] || '').trim(),
        estado: (l[iEst] || '').trim(),
        actualizacao: iAct > -1 ? (l[iAct] || '').trim() : '',
        nota: iNota > -1 ? (l[iNota] || '').trim() : ''
      };
    }).filter(function (p) { return p.codigo; });
  }

  // ---------- Desenhar o resultado ----------
  function limpar() { saida.textContent = ''; }

  function mensagem(classe, titulo, texto, comWhatsApp, codigo) {
    limpar();
    const caixa = el('div', 'rs-caixa ' + classe);
    caixa.appendChild(el('h2', '', titulo));
    if (texto) caixa.appendChild(el('p', '', texto));
    if (comWhatsApp) {
      const a = el('a', 'rs-wa', 'Falar connosco no WhatsApp →');
      a.href = linkWa(codigo ? 'Olá! Quero saber do meu pedido ' + codigo + '.' : 'Olá! Quero saber do meu pedido.');
      a.target = '_blank'; a.rel = 'noopener';
      caixa.appendChild(a);
    }
    saida.appendChild(caixa);
  }

  function mostrarPedido(p) {
    limpar();
    const estadoNorm = normalizar(p.estado);
    const caixa = el('div', 'rs-caixa');
    caixa.appendChild(el('p', 'rs-cod', 'Pedido ' + p.codigo.toUpperCase()));

    if (estadoNorm === normalizar(CANCELADO)) {
      caixa.classList.add('rs-cancelado');
      caixa.appendChild(el('h2', '', 'Pedido cancelado'));
    } else {
      const posicao = ESTADOS.findIndex(function (e) { return normalizar(e) === estadoNorm; });
      caixa.appendChild(el('h2', '', posicao > -1 ? ESTADOS[posicao] : (p.estado || 'Em processamento')));
      if (posicao > -1) {
        const lista = el('ol', 'rs-passos');
        ESTADOS.forEach(function (nome, i) {
          const li = el('li', i < posicao ? 'feito' : (i === posicao ? 'actual' : ''));
          li.appendChild(el('span', 'rs-bola', i < posicao ? '✓' : String(i + 1)));
          li.appendChild(el('span', 'rs-nome', nome));
          lista.appendChild(li);
        });
        caixa.appendChild(lista);
      }
    }
    if (p.actualizacao) caixa.appendChild(el('p', 'rs-data', 'Última actualização: ' + p.actualizacao));
    if (p.nota) caixa.appendChild(el('p', 'rs-nota', p.nota));
    const a = el('a', 'rs-wa', 'Falar sobre este pedido →');
    a.href = linkWa('Olá! Quero saber do meu pedido ' + p.codigo.toUpperCase() + '.');
    a.target = '_blank'; a.rel = 'noopener';
    caixa.appendChild(a);
    saida.appendChild(caixa);
  }

  // ---------- Procurar ----------
  let pedidos = null; // guardados depois da primeira leitura

  async function carregar() {
    // "t=" muda sempre, para o telemóvel não mostrar uma folha antiga
    const sep = url.indexOf('?') > -1 ? '&' : '?';
    const resp = await fetch(url + sep + 't=' + Date.now(), { cache: 'no-store' });
    if (!resp.ok) throw new Error('HTTP ' + resp.status);
    pedidos = paraPedidos(lerCSV(await resp.text()));
  }

  async function procurar(textoCodigo) {
    const cod = normalizar(textoCodigo);
    if (!cod) { mensagem('rs-aviso', 'Escreva o código do pedido', 'É o código que lhe enviámos no WhatsApp, por exemplo IN-4K7P2.', false); return; }
    if (!url) {
      mensagem('rs-aviso', 'Serviço em activação', 'O acompanhamento automático ainda não está activo. Fale connosco no WhatsApp e dizemos-lhe o estado do seu pedido.', true, textoCodigo.trim());
      return;
    }
    botao.disabled = true; mensagem('rs-aviso', 'A procurar…', '', false);
    try {
      await carregar();
      const achado = pedidos.find(function (p) { return normalizar(p.codigo) === cod; });
      if (achado) mostrarPedido(achado);
      else mensagem('rs-aviso', 'Não encontrámos esse código', 'Confira se o escreveu bem. Se o pedido é de hoje, pode ainda não estar na lista.', true, textoCodigo.trim());
    } catch (e) {
      mensagem('rs-erro', 'Não conseguimos consultar agora', 'Tente outra vez daqui a pouco ou fale connosco no WhatsApp.', true, textoCodigo.trim());
    } finally {
      botao.disabled = false;
    }
  }

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    const t = campo.value;
    // Actualiza o endereço para o cliente poder guardar/partilhar o link
    try { history.replaceState(null, '', normalizar(t) ? '?codigo=' + encodeURIComponent(t.trim()) : location.pathname); } catch (e) {}
    procurar(t);
  });

  // Link directo: rastreio.html?codigo=IN-4K7P2 procura logo
  const inicial = new URLSearchParams(location.search).get('codigo');
  if (inicial) { campo.value = inicial; procurar(inicial); }

  // ---------- Menu mobile (esta página não carrega o script.js da loja) ----------
  const burger = document.getElementById('burger');
  const navmobile = document.getElementById('navmobile');
  if (burger && navmobile) {
    burger.addEventListener('click', function () { navmobile.classList.toggle('open'); });
    navmobile.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { navmobile.classList.remove('open'); }); });
  }
  // Ligações de WhatsApp do rodapé
  const wf = document.getElementById('wa-footer-fashion'), wt = document.getElementById('wa-footer-tech'), wfl = document.getElementById('wa-float');
  if (wf) wf.href = linkWa('Olá! Gostaria de saber mais sobre as roupas da Inter Fashion.');
  if (wt) wt.href = linkWa('Olá! Gostaria de saber mais sobre os produtos da Inter Tech.');
  if (wfl) wfl.href = linkWa('Olá! Gostaria de saber mais sobre a Inter Fashion e a Inter Tech.');
})();