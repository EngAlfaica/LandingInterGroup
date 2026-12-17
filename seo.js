/* =========================================================
   seo.js — dados estruturados (JSON-LD) de cada produto, para o Google
   Carregar DEPOIS do produtos.js (pode ser o último script).
   Lê o produtos.js e escreve, no <head>, uma "ficha" por produto.
   ========================================================= */
(function () {
  if (typeof produtosFashion === 'undefined' || typeof produtosTech === 'undefined') return;

  /* Cada página de loja descreve só os seus produtos (<body data-loja="fashion">).
     A página inicial não lista produtos, por isso não escreve nada. */
  const lojaDaPagina = document.body.getAttribute('data-loja');
  if (!lojaDaPagina) return;

  /* "4.200 MT" -> 4200   |   "130.000 MT" -> 130000 */
  function precoEmNumero(texto) {
    return Number(String(texto).replace(/[^\d]/g, ''));
  }

  /* Caminho relativo -> endereço completo (o Google exige endereços completos) */
  function urlCompleto(caminho) {
    return new URL(caminho, document.baseURI).href;
  }

  function ficha(p, loja) {
    const preco = precoEmNumero(p.preco);
    if (!preco) return null;
    const oferta = {
      '@type': 'Offer',
      priceCurrency: 'MZN',
      price: preco,
      availability: p.esgotado ? 'https://schema.org/OutOfStock' : 'https://schema.org/InStock',
      url: urlCompleto(loja + '.html'),
      seller: { '@type': 'Organization', name: loja === 'fashion' ? 'Inter Fashion' : 'Inter Tech' }
    };
    return {
      '@type': 'Product',
      name: p.nome,
      image: urlCompleto(p.imagem),
      brand: { '@type': 'Brand', name: p.marca },
      category: p.categoria,
      offers: oferta
    };
  }

  const lista = lojaDaPagina === 'fashion' ? produtosFashion : produtosTech;
  const itens = lista.map((p) => ficha(p, lojaDaPagina)).filter(Boolean);

  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': itens
  });
  document.head.appendChild(script);
})();