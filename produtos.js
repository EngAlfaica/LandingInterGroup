// ---------- Dados dos produtos ----------
// Preço vazio ("") = o site mostra "Preço a consultar" e o cliente pergunta no WhatsApp.
// Quando souber o preço, escreva-o entre as aspas: preco: "3.450 MT"
// Caminhos de imagem têm de respeitar exactamente maiúsculas/minúsculas das suas pastas.
// "categoria" é usada pelos filtros de tipo (escreva EXACTAMENTE assim, sem acentos):
//   Fashion → tenis | chinelos | calcado | camisetas | camisas | calcas | calcoes | vestidos | saias
//             | casacos | bolsas | malas | relogios | perfumes | acessorios
//   Tech    → telemoveis | computadores | consolas | jogos | televisao | electrodomesticos
//             | smartwatch | audio | acessorios
//   Os filtros SEM produtos ficam escondidos automaticamente.
// "marca" é usada pelo filtro de marca (dropdown)
// "fotos360" (OPCIONAL) activa a vista 360°. Exemplo — acrescente ao produto, depois de "marca":
//     fotos360: { pasta: "images/360/jordan-1-low-cinza", total: 24, ext: "webp" }
//   As fotos da pasta chamam-se 01.webp, 02.webp ... até ao "total".
// "selo" (OPCIONAL): etiqueta na foto. Ex.: selo: "Novo"  |  "Mais vendido"  |  "Promoção"  |  "Últimas unidades"
// "precoAntigo" (OPCIONAL): preço riscado por cima do actual. Ex.: precoAntigo: "5.000 MT"
//   Exemplo completo (lembre-se das vírgulas entre campos):
//     { nome: "...", preco: "4.200 MT", precoAntigo: "4.800 MT", selo: "Promoção", imagem: "...", categoria: "tenis", marca: "Nike" },
// "cores" (OPCIONAL): bolinhas de cor no cartão. "imagem" de cada cor é opcional (muda a foto ao clicar).
//     cores: [
//       { nome: "Preto",  hex: "#111111", imagem: "images/Fashion/Jordan/jordan7-preto.jpg" },
//       { nome: "Branco", hex: "#f2f2f2", imagem: "images/Fashion/Jordan/jordan7-branco.jpg" }
//     ]
//   Cada cor é uma opção separada no carrinho e na mensagem de WhatsApp: "Nome — Preto".
//   O "nome" do produto não pode mudar depois (é por ele que o site liga o cartão às fotos).

// "descricao": texto curto que o cliente lê no cartão (2 linhas) e completo na visão aumentada.
// "fotos" (OPCIONAL): fotos extra do produto (ficam como miniaturas na visão aumentada).
//     fotos: ["images/Fashion/Zegna/zegna-loafer-castanho-2.webp"]
//
// ===== COMO ACRESCENTAR UM PRODUTO NOVO =====
// 1) Ponha as fotos na pasta certa, ex.: images/Fashion/Marca/modelo-cor.webp
//    (nomes em minúsculas, sem espaços nem acentos, ex.: nike-dunk-preto.webp)
// 2) Copie este bloco para o fim da lista certa (no sítio marcado ">>>"), lembrando a vírgula
//    no bloco anterior, e preencha:
//   {
//     nome: "Nome do Produto",
//     preco: "",                       // vazio = "Preço a consultar"
//     descricao: "Escreva aqui a descrição.",
//     imagem: "images/Fashion/Marca/modelo.webp",
//     categoria: "tenis",
//     marca: "Marca"
//   },
// 3) Guarde o ficheiro: o site actualiza sozinho (cartões, filtros, marcas, pesquisa e SEO).

const produtosFashion = [
  // ---------- Novos ----------
  {
    nome: "Conjunto Camiseta + Calça",
    preco: "3.450 MT",
    descricao: "Conjunto de duas peças em tecido macio e confortável: camiseta de manga curta e calça com cordão na cintura. Combina bem entre si ou separadas. Disponível em 12 cores.",
    imagem: "images/Fashion/Conjuntos/conjunto-camiseta-calca-branco.webp",
    categoria: "casacos",
    marca: "Outras marcas",
    cores: [
      { nome: "Branco", hex: "#f2f2f2", imagem: "images/Fashion/Conjuntos/conjunto-camiseta-calca-branco.webp" },
      { nome: "Creme", hex: "#efe6cf", imagem: "images/Fashion/Conjuntos/conjunto-camiseta-calca-creme.webp" },
      { nome: "Vermelho", hex: "#e02020", imagem: "images/Fashion/Conjuntos/conjunto-camiseta-calca-vermelho.webp" },
      { nome: "Turquesa", hex: "#3fd0c9", imagem: "images/Fashion/Conjuntos/conjunto-camiseta-calca-turquesa.webp" },
      { nome: "Azul", hex: "#1e9bd7", imagem: "images/Fashion/Conjuntos/conjunto-camiseta-calca-azul.webp" },
      { nome: "Verde militar", hex: "#4a5238", imagem: "images/Fashion/Conjuntos/conjunto-camiseta-calca-verde-militar.webp" },
      { nome: "Rosa", hex: "#f4a6b0", imagem: "images/Fashion/Conjuntos/conjunto-camiseta-calca-rosa.webp" },
      { nome: "Preto", hex: "#111111", imagem: "images/Fashion/Conjuntos/conjunto-camiseta-calca-preto.webp" },
      { nome: "Bordô", hex: "#7b1424", imagem: "images/Fashion/Conjuntos/conjunto-camiseta-calca-bordo.webp" },
      { nome: "Cinzento", hex: "#8a8d91", imagem: "images/Fashion/Conjuntos/conjunto-camiseta-calca-cinzento.webp" },
      { nome: "Caqui", hex: "#6f6a2f", imagem: "images/Fashion/Conjuntos/conjunto-camiseta-calca-caqui.webp" },
      { nome: "Azul claro", hex: "#a9c7e3", imagem: "images/Fashion/Conjuntos/conjunto-camiseta-calca-azul-claro.webp" }
    ]
  },
  {
    nome: "Conjunto Regata + Calções",
    preco: "3.450 MT",
    descricao: "Conjunto de verão: regata larga sem mangas e calções com cordão ajustável. Leve, fresco e confortável para o dia a dia. Disponível em 10 cores.",
    imagem: "images/Fashion/Conjuntos/conjunto-regata-calcoes-amarelo.webp",
    categoria: "casacos",
    marca: "Outras marcas",
    cores: [
      { nome: "Amarelo", hex: "#f2e24a", imagem: "images/Fashion/Conjuntos/conjunto-regata-calcoes-amarelo.webp" },
      { nome: "Branco", hex: "#f2f2f2", imagem: "images/Fashion/Conjuntos/conjunto-regata-calcoes-branco.webp" },
      { nome: "Cinzento", hex: "#8a8d91", imagem: "images/Fashion/Conjuntos/conjunto-regata-calcoes-cinzento.webp" },
      { nome: "Azul claro", hex: "#a9c7e3", imagem: "images/Fashion/Conjuntos/conjunto-regata-calcoes-azul-claro.webp" },
      { nome: "Creme", hex: "#efe6cf", imagem: "images/Fashion/Conjuntos/conjunto-regata-calcoes-creme.webp" },
      { nome: "Turquesa", hex: "#3fd0c9", imagem: "images/Fashion/Conjuntos/conjunto-regata-calcoes-turquesa.webp" },
      { nome: "Preto", hex: "#111111", imagem: "images/Fashion/Conjuntos/conjunto-regata-calcoes-preto.webp" },
      { nome: "Verde militar", hex: "#4a5238", imagem: "images/Fashion/Conjuntos/conjunto-regata-calcoes-verde-militar.webp" },
      { nome: "Castanho", hex: "#6b4226", imagem: "images/Fashion/Conjuntos/conjunto-regata-calcoes-castanho.webp" },
      { nome: "Bordô", hex: "#7b1424", imagem: "images/Fashion/Conjuntos/conjunto-regata-calcoes-bordo.webp" }
    ]
  },
  {
    nome: "Conjunto T-shirt + Calções",
    preco: "3.450 MT",
    descricao: "Conjunto casual de duas peças: t-shirt de manga curta e calções com cordão. Tecido confortável, ideal para lazer e passeio. Disponível em 10 cores.",
    imagem: "images/Fashion/Conjuntos/conjunto-tshirt-calcoes-creme.webp",
    categoria: "casacos",
    marca: "Outras marcas",
    cores: [
      { nome: "Creme", hex: "#efe6cf", imagem: "images/Fashion/Conjuntos/conjunto-tshirt-calcoes-creme.webp" },
      { nome: "Turquesa", hex: "#3fd0c9", imagem: "images/Fashion/Conjuntos/conjunto-tshirt-calcoes-turquesa.webp" },
      { nome: "Branco", hex: "#f2f2f2", imagem: "images/Fashion/Conjuntos/conjunto-tshirt-calcoes-branco.webp" },
      { nome: "Vermelho", hex: "#e02020", imagem: "images/Fashion/Conjuntos/conjunto-tshirt-calcoes-vermelho.webp" },
      { nome: "Rosa", hex: "#f4a6b0", imagem: "images/Fashion/Conjuntos/conjunto-tshirt-calcoes-rosa.webp" },
      { nome: "Azul", hex: "#1e9bd7", imagem: "images/Fashion/Conjuntos/conjunto-tshirt-calcoes-azul.webp" },
      { nome: "Preto", hex: "#111111", imagem: "images/Fashion/Conjuntos/conjunto-tshirt-calcoes-preto.webp" },
      { nome: "Verde militar", hex: "#4a5238", imagem: "images/Fashion/Conjuntos/conjunto-tshirt-calcoes-verde-militar.webp" },
      { nome: "Bordô", hex: "#7b1424", imagem: "images/Fashion/Conjuntos/conjunto-tshirt-calcoes-bordo.webp" },
      { nome: "Cinzento", hex: "#8a8d91", imagem: "images/Fashion/Conjuntos/conjunto-tshirt-calcoes-cinzento.webp" }
    ]
  },
  {
    nome: "Chinelos Slide Camurça",
    preco: "",
    descricao: "Chinelos slide com cinta em camurça e palmilha acolchoada. Estilo elegante e confortável. Disponível em várias cores.",
    imagem: "images/Fashion/Chinelos/slide-camurca-rosa.webp",
    categoria: "chinelos",
    marca: "Outras marcas",
    cores: [
      { nome: "Rosa", hex: "#d99aa0", imagem: "images/Fashion/Chinelos/slide-camurca-rosa.webp" },
      { nome: "Preto", hex: "#111111", imagem: "images/Fashion/Chinelos/slide-camurca-preto.webp" },
      { nome: "Laranja", hex: "#f26a21", imagem: "images/Fashion/Chinelos/slide-camurca-laranja.webp" },
      { nome: "Camel", hex: "#b8742f", imagem: "images/Fashion/Chinelos/slide-camurca-camel.webp" }
    ]
  },
  {
    nome: "Chinelos Slide com Fita",
    preco: "",
    descricao: "Chinelos slide em camurça com detalhe bordado na lateral e sola branca. Acabamento cuidado e muito confortáveis.",
    imagem: "images/Fashion/Chinelos/slide-fita-preto.webp",
    categoria: "chinelos",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Chinelos/slide-fita-castanho2.webp"],
    cores: [
      { nome: "Preto", hex: "#111111", imagem: "images/Fashion/Chinelos/slide-fita-preto.webp" },
      { nome: "Castanho", hex: "#8a4b27", imagem: "images/Fashion/Chinelos/slide-fita-castanho.webp" }
    ]
  },
  {
    nome: "Chinelos Slide Pele Verde",
    preco: "",
    descricao: "Chinelos slide em pele verde com palmilha laranja. Um modelo diferente, para quem gosta de se destacar.",
    imagem: "images/Fashion/Chinelos/slide-pele-verde.webp",
    categoria: "chinelos",
    marca: "Outras marcas"
  },
  {
    nome: "Calções Nike Tech",
    preco: "",
    descricao: "Calções desportivos com cordão e bolso com fecho, em tecido macio. Perfeitos para treino ou para o dia a dia. Disponível em 5 cores.",
    imagem: "images/Fashion/Roupa/calcoes-nike-cinzento.webp",
    categoria: "calcoes",
    marca: "Nike",
    cores: [
      { nome: "Cinzento", hex: "#8a8d91", imagem: "images/Fashion/Roupa/calcoes-nike-cinzento.webp" },
      { nome: "Vermelho", hex: "#e02020", imagem: "images/Fashion/Roupa/calcoes-nike-vermelho.webp" },
      { nome: "Azul petróleo", hex: "#0f6e7a", imagem: "images/Fashion/Roupa/calcoes-nike-petroleo.webp" },
      { nome: "Preto", hex: "#111111", imagem: "images/Fashion/Roupa/calcoes-nike-preto.webp" },
      { nome: "Turquesa", hex: "#3fd0c9", imagem: "images/Fashion/Roupa/calcoes-nike-turquesa.webp" }
    ]
  },
  {
    nome: "Calças de Treino Nike com Riscas",
    preco: "",
    descricao: "Calças jogger com risca lateral branca e punhos nos tornozelos. Confortáveis para treinar e para usar no dia a dia.",
    imagem: "images/Fashion/Roupa/calca-riscas-preto.webp",
    categoria: "calcas",
    marca: "Nike",
    cores: [
      { nome: "Preto", hex: "#111111", imagem: "images/Fashion/Roupa/calca-riscas-preto.webp" },
      { nome: "Azul", hex: "#2f4a8a", imagem: "images/Fashion/Roupa/calca-riscas-azul.webp" },
      { nome: "Verde", hex: "#1f8a4c", imagem: "images/Fashion/Roupa/calca-riscas-verde.webp" },
      { nome: "Cinzento", hex: "#5d6575", imagem: "images/Fashion/Roupa/calca-riscas-cinzento.webp" }
    ]
  },
  {
    nome: "Calças de Treino com Fecho no Tornozelo",
    preco: "",
    descricao: "Calças de treino de corte direito, com fecho na barra para vestir com facilidade. Disponível em preto e azul marinho.",
    imagem: "images/Fashion/Roupa/calca-zip-preto.webp",
    categoria: "calcas",
    marca: "Nike",
    cores: [
      { nome: "Preto", hex: "#111111", imagem: "images/Fashion/Roupa/calca-zip-preto.webp" },
      { nome: "Azul marinho", hex: "#1b2a52", imagem: "images/Fashion/Roupa/calca-zip-azul-marinho.webp" }
    ]
  },
  {
    nome: "Calças Jogger Preto",
    preco: "",
    descricao: "Calças jogger pretas com cintura elástica e cordão, simples e versáteis.",
    imagem: "images/Fashion/Roupa/calca-jogger-preto.webp",
    categoria: "calcas",
    marca: "Nike"
  },
  {
    nome: "Calças Largas de Cordão",
    preco: "",
    descricao: "Calças largas e confortáveis, com cintura de cordão. Um visual descontraído e moderno.",
    imagem: "images/Fashion/Roupa/calca-larga-preto.webp",
    categoria: "calcas",
    marca: "Outras marcas",
    cores: [
      { nome: "Preto", hex: "#111111", imagem: "images/Fashion/Roupa/calca-larga-preto.webp" },
      { nome: "Branco", hex: "#f2f2f2", imagem: "images/Fashion/Roupa/calca-larga-branco.webp" }
    ]
  },
  {
    nome: "Air Jordan 1 Low",
    preco: "3.560 MT",
    descricao: "Icónico modelo de cano baixo da linha Jordan, com solado robusto e design intemporal. Combina com tudo. Disponível em várias cores.",
    imagem: "images/Fashion/Jordan/jordan1-low-preto-branco.webp",
    categoria: "tenis",
    marca: "Nike",
    cores: [
      { nome: "Preto e branco", hex: "#111111", imagem: "images/Fashion/Jordan/jordan1-low-preto-branco.webp" },
      { nome: "Cinzento", hex: "#9a9ea5", imagem: "images/Fashion/Jordan/jordan1-low-cinza.webp" },
      { nome: "Bordô", hex: "#7b1424", imagem: "images/Fashion/Jordan/jordan1-low-bordo.webp" },
      { nome: "Azul marinho", hex: "#1b2a52", imagem: "images/Fashion/Jordan/jordan1-low-azul-marinho.webp" },
      { nome: "Preto e vermelho", hex: "#c8102e", imagem: "images/Fashion/Jordan/jordan1-low-bred.webp" }
    ]
  },
  {
    nome: "Nike Dunk Low",
    preco: "3.560 MT",
    descricao: "Sapatilhas Dunk de cano baixo: estilo de rua clássico, conforto e muita personalidade. Disponível em 4 cores.",
    imagem: "images/Fashion/Nike/dunk-low-preto.webp",
    categoria: "tenis",
    marca: "Nike",
    cores: [
      { nome: "Preto", hex: "#111111", imagem: "images/Fashion/Nike/dunk-low-preto.webp" },
      { nome: "Bordô e rosa", hex: "#7b1424", imagem: "images/Fashion/Nike/dunk-low-bordo.webp" },
      { nome: "Castanho", hex: "#6b4226", imagem: "images/Fashion/Nike/dunk-low-castanho.webp" },
      { nome: "Azul marinho", hex: "#1b2a52", imagem: "images/Fashion/Nike/dunk-low-azul-marinho.webp" }
    ]
  },
  {
    nome: "Loro Piana Camurça",
    preco: "8.550 MT",
    descricao: "Mocassins em camurça com sola de borracha branca, leves e muito confortáveis. Elegantes para ocasiões formais ou casuais. Várias cores.",
    imagem: "images/Fashion/LoroPiana/loro-piana-camurca-azul-claro.webp",
    categoria: "calcado",
    marca: "Loro Piana",
    cores: [
      { nome: "Azul claro", hex: "#7d9bc0", imagem: "images/Fashion/LoroPiana/loro-piana-camurca-azul-claro.webp" },
      { nome: "Preto", hex: "#111111", imagem: "images/Fashion/LoroPiana/loro-piana-camurca-preto.webp" },
      { nome: "Azul marinho", hex: "#1b2a52", imagem: "images/Fashion/LoroPiana/loro-piana-camurca-azul-marinho.webp" },
      { nome: "Verde", hex: "#2f4a33", imagem: "images/Fashion/LoroPiana/loro-piana-camurca-verde.webp" },
      { nome: "Castanho", hex: "#4a2e1f", imagem: "images/Fashion/LoroPiana/loro-piana-camurca-castanho.webp" },
      { nome: "Bege", hex: "#d7c7a5", imagem: "images/Fashion/LoroPiana/loro-piana-camurca-bege.webp" }
    ]
  },
  {
    nome: "Loro Piana Napa",
    preco: "8.550 MT",
    descricao: "Mocassins em pele texturada com sola branca e forro em amarelo. Acabamento premium para um visual sofisticado.",
    imagem: "images/Fashion/LoroPiana/loro-piana-napa-castanho.webp",
    categoria: "calcado",
    marca: "Loro Piana",
    fotos: ["images/Fashion/LoroPiana/loro-piana-napa-castanho-lado.webp"],
    cores: [
      { nome: "Castanho", hex: "#4a2e1f", imagem: "images/Fashion/LoroPiana/loro-piana-napa-castanho.webp" },
      { nome: "Camel", hex: "#b8742f", imagem: "images/Fashion/LoroPiana/loro-piana-napa-camel.webp" },
      { nome: "Preto", hex: "#111111", imagem: "images/Fashion/LoroPiana/loro-piana-napa-preto.webp" }
    ]
  },
  {
    nome: "Zegna Loafers Camurça",
    preco: "8.550 MT",
    descricao: "Mocassins em camurça com palmilha amarela e sola clara. Vêm na caixa original Zegna. Um clássico do vestir bem.",
    imagem: "images/Fashion/Zegna/zegna-loafer-castanho.webp",
    categoria: "calcado",
    marca: "Zegna",
    fotos: ["images/Fashion/Zegna/zegna-loafer-castanho-2.webp", "images/Fashion/Zegna/zegna-loafer-verde-2.webp"],
    cores: [
      { nome: "Castanho", hex: "#4a2e1f", imagem: "images/Fashion/Zegna/zegna-loafer-castanho.webp" },
      { nome: "Verde", hex: "#4a5238", imagem: "images/Fashion/Zegna/zegna-loafer-verde.webp" },
      { nome: "Camel", hex: "#b8742f", imagem: "images/Fashion/Zegna/zegna-loafer-camel.webp" },
      { nome: "Azul", hex: "#1e4fa8", imagem: "images/Fashion/Zegna/zegna-loafer-azul.webp" },
      { nome: "Preto", hex: "#111111", imagem: "images/Fashion/Zegna/zegna-loafer-preto.webp" }
    ]
  },
  {
    nome: "Mocassins Camurça ALDO",
    preco: "",
    descricao: "Mocassins em camurça com sola branca e interior macio. Confortáveis e fáceis de combinar. Disponível em castanho, azul e bege.",
    imagem: "images/Fashion/Mocassins/mocassim-camurca-castanho.webp",
    categoria: "calcado",
    marca: "ALDO",
    fotos: ["images/Fashion/Mocassins/mocassim-camurca-grupo.webp"],
    cores: [
      { nome: "Castanho", hex: "#4a2e1f", imagem: "images/Fashion/Mocassins/mocassim-camurca-castanho.webp" },
      { nome: "Azul", hex: "#1b3a8a", imagem: "images/Fashion/Mocassins/mocassim-camurca-azul.webp" },
      { nome: "Bege", hex: "#d7c7a5", imagem: "images/Fashion/Mocassins/mocassim-camurca-bege.webp" }
    ]
  },
  {
    nome: "ASICS Gel-Kayano 14",
    preco: "",
    descricao: "Sapatilhas de corrida com visual retro-futurista e amortecimento Gel para maior conforto. Várias cores.",
    imagem: "images/Fashion/Asics/asics-gel-rosa.webp",
    categoria: "tenis",
    marca: "ASICS",
    cores: [
      { nome: "Rosa", hex: "#f4a6b0", imagem: "images/Fashion/Asics/asics-gel-rosa.webp" },
      { nome: "Cinzento e azul", hex: "#8fa3b8", imagem: "images/Fashion/Asics/asics-gel-cinza-azul.webp" },
      { nome: "Azul claro", hex: "#a9c7e3", imagem: "images/Fashion/Asics/asics-gel-azul-claro.webp" },
      { nome: "Prata", hex: "#c9ccd1", imagem: "images/Fashion/Asics/asics-gel-prata.webp" }
    ]
  },
  {
    nome: "Sapatilhas Louis Vuitton",
    preco: "",
    descricao: "Sapatilhas em malha com sola robusta e detalhes de design de luxo. Vêm na caixa laranja. Várias cores.",
    imagem: "images/Fashion/LouisVuitton/lv-sapatilha-castanho.webp",
    categoria: "tenis",
    marca: "Louis Vuitton",
    fotos: ["images/Fashion/LouisVuitton/lv-sapatilha-grupo.webp"],
    cores: [
      { nome: "Castanho", hex: "#4a2e1f", imagem: "images/Fashion/LouisVuitton/lv-sapatilha-castanho.webp" },
      { nome: "Azul", hex: "#1b2a8a", imagem: "images/Fashion/LouisVuitton/lv-sapatilha-azul.webp" },
      { nome: "Cinzento", hex: "#8a8d91", imagem: "images/Fashion/LouisVuitton/lv-sapatilha-cinzento.webp" },
      { nome: "Bege", hex: "#c8b08a", imagem: "images/Fashion/LouisVuitton/lv-sapatilha-bege.webp" }
    ]
  },
  {
    nome: "Sapatilhas New Balance",
    preco: "",
    descricao: "Sapatilhas de cano baixo com visual skate, ideais para o dia a dia. Disponível em 4 cores.",
    imagem: "images/Fashion/NewBalance/new-balance-castanho.webp",
    categoria: "tenis",
    marca: "New Balance",
    cores: [
      { nome: "Castanho", hex: "#6b4f3a", imagem: "images/Fashion/NewBalance/new-balance-castanho.webp" },
      { nome: "Cinzento", hex: "#8a8d91", imagem: "images/Fashion/NewBalance/new-balance-cinzento.webp" },
      { nome: "Azul", hex: "#1b3a8a", imagem: "images/Fashion/NewBalance/new-balance-azul.webp" },
      { nome: "Preto", hex: "#111111", imagem: "images/Fashion/NewBalance/new-balance-preto.webp" }
    ]
  },
  {
    nome: "Prada America's Cup",
    preco: "",
    descricao: "Sapatilhas desportivas de luxo com painéis em tom brilhante, linha vermelha Prada e sola branca. Vêm com saco e caixa Prada. Em 8 cores.",
    imagem: "images/Fashion/Prada/prada-branco.webp",
    categoria: "tenis",
    marca: "Prada",
    cores: [
      { nome: "Branco", hex: "#f2f2f2", imagem: "images/Fashion/Prada/prada-branco.webp" },
      { nome: "Preto", hex: "#111111", imagem: "images/Fashion/Prada/prada-preto.webp" },
      { nome: "Laranja", hex: "#f26a21", imagem: "images/Fashion/Prada/prada-laranja.webp" },
      { nome: "Bege", hex: "#d7c7a5", imagem: "images/Fashion/Prada/prada-bege.webp" },
      { nome: "Azul marinho", hex: "#1b2a52", imagem: "images/Fashion/Prada/prada-azul-marinho.webp" },
      { nome: "Vermelho", hex: "#e02020", imagem: "images/Fashion/Prada/prada-vermelho.webp" },
      { nome: "Verde", hex: "#2f6b3c", imagem: "images/Fashion/Prada/prada-verde.webp" },
      { nome: "Amarelo", hex: "#f2e24a", imagem: "images/Fashion/Prada/prada-amarelo.webp" }
    ]
  },
  {
    nome: "Macacão Feminino Modelo 1",
    preco: "",
    descricao: "Macacão feminino leve, com alças e calça larga. Disponível em várias cores — veja as fotos e escolha a sua.",
    imagem: "images/Fashion/Mulheres/macacao-1-1.webp",
    categoria: "vestidos",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Mulheres/macacao-1-2.webp"]
  },
  {
    nome: "Macacão Feminino Modelo 2",
    preco: "",
    descricao: "Macacão feminino leve, com alças e calça larga. Disponível em várias cores — veja as fotos e escolha a sua.",
    imagem: "images/Fashion/Mulheres/macacao-2-1.webp",
    categoria: "vestidos",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Mulheres/macacao-2-2.webp", "images/Fashion/Mulheres/macacao-2-3.webp"]
  },
  {
    nome: "Macacão Feminino Modelo 3",
    preco: "",
    descricao: "Macacão feminino leve, com alças e calça larga. Disponível em várias cores — veja as fotos e escolha a sua.",
    imagem: "images/Fashion/Mulheres/macacao-3-1.webp",
    categoria: "vestidos",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Mulheres/macacao-3-2.webp", "images/Fashion/Mulheres/macacao-3-3.webp"]
  },
  {
    nome: "Macacão Feminino Modelo 4",
    preco: "",
    descricao: "Macacão feminino leve, com alças e calça larga. Disponível em várias cores — veja as fotos e escolha a sua.",
    imagem: "images/Fashion/Mulheres/macacao-4-1.webp",
    categoria: "vestidos",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Mulheres/macacao-4-2.webp", "images/Fashion/Mulheres/macacao-4-3.webp"]
  },
  {
    nome: "Macacão Feminino Modelo 5",
    preco: "",
    descricao: "Macacão feminino leve, com alças e calça larga. Disponível em várias cores — veja as fotos e escolha a sua.",
    imagem: "images/Fashion/Mulheres/macacao-5-1.webp",
    categoria: "vestidos",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Mulheres/macacao-5-2.webp", "images/Fashion/Mulheres/macacao-5-3.webp"]
  },
  {
    nome: "Vestido Longo Modelo 1",
    preco: "",
    descricao: "Vestido longo feminino, leve e fluido, perfeito para passeios e ocasiões especiais. Disponível em várias cores — veja as fotos.",
    imagem: "images/Fashion/Mulheres/vestido-1-1.webp",
    categoria: "vestidos",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Mulheres/vestido-1-2.webp", "images/Fashion/Mulheres/vestido-1-3.webp"]
  },
  {
    nome: "Vestido Longo Modelo 2",
    preco: "",
    descricao: "Vestido longo feminino, leve e fluido, perfeito para passeios e ocasiões especiais. Disponível em várias cores — veja as fotos.",
    imagem: "images/Fashion/Mulheres/vestido-2-1.webp",
    categoria: "vestidos",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Mulheres/vestido-2-2.webp", "images/Fashion/Mulheres/vestido-2-3.webp"]
  },
  {
    nome: "Vestido Longo Modelo 3",
    preco: "2.870 MT",
    descricao: "Vestido longo feminino, leve e fluido, perfeito para passeios e ocasiões especiais. Disponível em várias cores — veja as fotos.",
    imagem: "images/Fashion/Mulheres/vestido-3-1.webp",
    categoria: "vestidos",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Mulheres/vestido-3-2.webp", "images/Fashion/Mulheres/vestido-3-3.webp"]
  },
  {
    nome: "Vestido Longo Modelo 4",
    preco: "2,870 MT",
    descricao: "Vestido longo feminino, leve e fluido, perfeito para passeios e ocasiões especiais. Disponível em várias cores — veja as fotos.",
    imagem: "images/Fashion/Mulheres/vestido-4-1.webp",
    categoria: "vestidos",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Mulheres/vestido-4-2.webp", "images/Fashion/Mulheres/vestido-4-3.webp"]
  },
  {
    nome: "Vestido Longo Modelo 5",
    preco: "2.870 MT",
    descricao: "Vestido longo feminino, leve e fluido, perfeito para passeios e ocasiões especiais. Disponível em várias cores — veja as fotos.",
    imagem: "images/Fashion/Mulheres/vestido-5-1.webp",
    categoria: "vestidos",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Mulheres/vestido-5-2.webp", "images/Fashion/Mulheres/vestido-5-3.webp"]
  },
  {
    nome: "Vestido Longo Modelo 6",
    preco: "2.870 MT",
    descricao: "Vestido longo feminino, leve e fluido, perfeito para passeios e ocasiões especiais. Disponível em várias cores — veja as fotos.",
    imagem: "images/Fashion/Mulheres/vestido-6-1.webp",
    categoria: "vestidos",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Mulheres/vestido-6-2.webp", "images/Fashion/Mulheres/vestido-6-3.webp"]
  },
  {
    nome: "Vestido Longo Modelo 7",
    preco: "",
    descricao: "Vestido longo feminino, leve e fluido, perfeito para passeios e ocasiões especiais. Disponível em várias cores — veja as fotos.",
    imagem: "images/Fashion/Mulheres/vestido-7-1.webp",
    categoria: "vestidos",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Mulheres/vestido-7-2.webp", "images/Fashion/Mulheres/vestido-7-3.webp"]
  },
  {
    nome: "Vestido Longo Modelo 8",
    preco: "",
    descricao: "Vestido longo feminino, leve e fluido, perfeito para passeios e ocasiões especiais. Disponível em várias cores — veja as fotos.",
    imagem: "images/Fashion/Mulheres/vestido-8-1.webp",
    categoria: "vestidos",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Mulheres/vestido-8-2.webp", "images/Fashion/Mulheres/vestido-8-3.webp"]
  },
  {
    nome: "Vestido Longo Modelo 9",
    preco: "",
    descricao: "Vestido longo feminino, leve e fluido, perfeito para passeios e ocasiões especiais. Disponível em várias cores — veja as fotos.",
    imagem: "images/Fashion/Mulheres/vestido-9-1.webp",
    categoria: "vestidos",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Mulheres/vestido-9-2.webp", "images/Fashion/Mulheres/vestido-9-3.webp"]
  },
  // ---------- Anteriores ----------
  {
    nome: "Air Jordan 1 Low Cinza",
    preco: "3.560 MT",
    descricao: "Air Jordan 1 Low: cano baixo clássico da linha Jordan, conforto e estilo para o dia a dia. Modelo: Cinza.",
    imagem: "images/Fashion/Jordan/jordan1.jpg",
    categoria: "tenis",
    marca: "Nike"
  },
  {
    nome: "Air Jordan 1 Low Verde Militar",
    preco: "3.560 MT",
    descricao: "Air Jordan 1 Low: cano baixo clássico da linha Jordan, conforto e estilo para o dia a dia. Modelo: Verde Militar.",
    imagem: "images/Fashion/Jordan/jordan2.jpg",
    categoria: "tenis",
    marca: "Nike"
  },
  {
    nome: "Air Jordan 1 Low Preto Camuflado",
    preco: "3.560 MT",
    descricao: "Air Jordan 1 Low: cano baixo clássico da linha Jordan, conforto e estilo para o dia a dia. Modelo: Preto Camuflado.",
    imagem: "images/Fashion/Jordan/jordan3.jpg",
    categoria: "tenis",
    marca: "Nike"
  },
  {
    nome: "Air Jordan 1 Low Verde Oliva",
    preco: "3.560 MT",
    descricao: "Air Jordan 1 Low: cano baixo clássico da linha Jordan, conforto e estilo para o dia a dia. Modelo: Verde Oliva.",
    imagem: "images/Fashion/Jordan/jordan4.jpg",
    categoria: "tenis",
    marca: "Nike"
  },
  {
    nome: "Air Jordan 1 Low Preto/Amarelo",
    preco: "3.560 MT",
    descricao: "Air Jordan 1 Low: cano baixo clássico da linha Jordan, conforto e estilo para o dia a dia. Modelo: Preto/Amarelo.",
    imagem: "images/Fashion/Jordan/jordan5.jpg",
    categoria: "tenis",
    marca: "Nike"
  },
  {
    nome: "Air Jordan 1 Low Bred",
    preco: "3.560 MT",
    descricao: "Air Jordan 1 Low: cano baixo clássico da linha Jordan, conforto e estilo para o dia a dia. Modelo: Bred.",
    imagem: "images/Fashion/Jordan/jordan6.jpg",
    categoria: "tenis",
    marca: "Nike"
  },
  {
    nome: "Air Jordan 1 Low Azul Marinho",
    preco: "3.560 MT",
    descricao: "Air Jordan 1 Low: cano baixo clássico da linha Jordan, conforto e estilo para o dia a dia. Modelo: Azul Marinho.",
    imagem: "images/Fashion/Jordan/jordan-low.jpg",
    categoria: "tenis",
    marca: "Nike"
  },
  {
    nome: "Sapatilhas On Cloud",
    preco: "4.500 MT",
    descricao: "Sapatilhas leves e macias, com amortecimento CloudTec pensado para o conforto ao andar e correr.",
    imagem: "images/Fashion/On/cloud.jpg",
    categoria: "tenis",
    marca: "On"
  },
  {
    nome: "Chinelos ALDO (várias cores)",
    preco: "2.500 MT",
    descricao: "Chinelos ALDO confortáveis e elegantes, disponíveis em várias cores. Ideais para o dia a dia.",
    imagem: "images/Fashion/Aldo/chinelo-aldo.jpg",
    categoria: "chinelos",
    marca: "ALDO"
  },
  {
    nome: "Chinelos Estilo H",
    preco: "5.500 MT",
    descricao: "Chinelos de estilo clássico com correia larga, confortáveis e fáceis de combinar.",
    imagem: "images/Fashion/Outros/chinelo-hermes.jpg",
    categoria: "chinelos",
    marca: "Outras marcas"
  },
  {
    nome: "Casaco Camurça Camel ZARA",
    preco: "2.800 MT",
    descricao: "Casaco em camurça cor camel, estilo ZARA. Quente, elegante e versátil para a estação fria.",
    imagem: "images/Fashion/Roupa/casaco-zara.jpg",
    categoria: "casacos",
    marca: "Outras marcas"
  },
  {
    nome: "Conjunto Blusão + Calça Terracota",
    preco: "5.500 MT",
    descricao: "Conjunto de blusão e calça em tom terracota. Visual moderno e confortável, de duas peças.",
    imagem: "images/Fashion/Roupa/conjunto.jpg",
    categoria: "casacos",
    marca: "Outras marcas"
  },
  {
    nome: "Calças Caqui (várias cores)",
    preco: "1.200 MT",
    descricao: "Calças caqui de corte clássico, confortáveis e versáteis. Disponíveis em várias cores.",
    imagem: "images/Fashion/Roupa/calca-caqui.jpg",
    categoria: "calcas",
    marca: "Outras marcas"
  },
  {
    nome: "T-shirt Básica (várias cores)",
    preco: "1.250 MT",
    descricao: "T-shirt básica em tecido macio, essencial para qualquer guarda-roupa. Várias cores.",
    imagem: "images/Fashion/Roupa/camiseta-simples.jpg",
    categoria: "camisetas",
    marca: "Outras marcas"
  }
  // >>> NOVOS PRODUTOS INTER FASHION: acrescente aqui (vírgula no bloco de cima!)
];

const produtosTech = [
  // ---------- Novos ----------
  {
    nome: "iPhone Duo",
    preco: "",
    descricao: "Telemóvel dobrável com ecrã que abre para um formato maior. Disponível connosco — contacte-nos para saber o preço e as cores em stock.",
    imagem: "images/Tech/Apple/iphone-duo.webp",
    categoria: "telemoveis",
    marca: "Apple"
  },
  {
    nome: "Samsung Galaxy Z Fold 5",
    preco: "",
    descricao: "Telemóvel dobrável da Samsung: ecrã grande que se abre como um tablet e se fecha para caber no bolso. Caixa original.",
    imagem: "images/Tech/Samsung/galaxy-z-fold5.webp",
    categoria: "telemoveis",
    marca: "Samsung"
  },
  {
    nome: "Impressora Canon PIXMA G2410",
    preco: "",
    descricao: "Impressora multifuncional com depósito de tinta recarregável: imprime, copia e digitaliza com baixo custo por página.",
    imagem: "images/Tech/Impressoras/canon-pixma-g2410.webp",
    categoria: "impressoras",
    marca: "Canon"
  },
  {
    nome: "Impressora Epson EcoTank L3252",
    preco: "",
    descricao: "Impressora multifuncional Wi-Fi com sistema EcoTank de tinta recarregável. Imprime, copia e digitaliza.",
    imagem: "images/Tech/Impressoras/epson-ecotank-l3252.webp",
    categoria: "impressoras",
    marca: "Epson"
  },
  {
    nome: "Impressora HP DeskJet",
    preco: "",
    descricao: "Impressora multifuncional compacta da HP: imprime, copia e digitaliza. Ideal para casa e pequeno escritório.",
    imagem: "images/Tech/Impressoras/hp-deskjet.webp",
    categoria: "impressoras",
    marca: "HP"
  },
  {
    nome: "Portátil HP Modelo 1",
    preco: "",
    descricao: "Portátil HP com Windows, pronto a usar. Para trabalho, estudo e uso diário. Contacte-nos para saber as especificações e o preço.",
    imagem: "images/Tech/Portateis/portatil-1.webp",
    categoria: "computadores",
    marca: "HP"
  },
  {
    nome: "Portátil HP Modelo 2",
    preco: "",
    descricao: "Portátil HP com Windows, pronto a usar. Para trabalho, estudo e uso diário. Contacte-nos para saber as especificações e o preço.",
    imagem: "images/Tech/Portateis/portatil-2.webp",
    categoria: "computadores",
    marca: "HP"
  },
  {
    nome: "Portátil HP Modelo 3",
    preco: "",
    descricao: "Portátil HP com Windows, pronto a usar. Para trabalho, estudo e uso diário. Contacte-nos para saber as especificações e o preço.",
    imagem: "images/Tech/Portateis/portatil-3.webp",
    categoria: "computadores",
    marca: "HP"
  },
  {
    nome: "Portátil HP Modelo 4",
    preco: "",
    descricao: "Portátil HP com Windows, pronto a usar. Para trabalho, estudo e uso diário. Contacte-nos para saber as especificações e o preço.",
    imagem: "images/Tech/Portateis/portatil-4.webp",
    categoria: "computadores",
    marca: "HP"
  },
  {
    nome: "Portátil Lenovo ThinkPad Modelo 1",
    preco: "",
    descricao: "Portátil Lenovo com Windows, pronto a usar. Para trabalho, estudo e uso diário. Contacte-nos para saber as especificações e o preço.",
    imagem: "images/Tech/Portateis/portatil-5.webp",
    categoria: "computadores",
    marca: "Lenovo"
  },
  {
    nome: "Portátil Lenovo ThinkPad Modelo 2",
    preco: "",
    descricao: "Portátil Lenovo com Windows, pronto a usar. Para trabalho, estudo e uso diário. Contacte-nos para saber as especificações e o preço.",
    imagem: "images/Tech/Portateis/portatil-6.webp",
    categoria: "computadores",
    marca: "Lenovo"
  },
  {
    nome: "Portátil Dell Latitude",
    preco: "",
    descricao: "Portátil Dell com Windows, pronto a usar. Para trabalho, estudo e uso diário. Contacte-nos para saber as especificações e o preço.",
    imagem: "images/Tech/Portateis/portatil-7.webp",
    categoria: "computadores",
    marca: "Dell",
    fotos: ["images/Tech/Portateis/portatil-8.webp"]
  },
  {
    nome: "Portátil Dell Inspiron",
    preco: "",
    descricao: "Portátil Dell com Windows, pronto a usar. Para trabalho, estudo e uso diário. Contacte-nos para saber as especificações e o preço.",
    imagem: "images/Tech/Portateis/portatil-9.webp",
    categoria: "computadores",
    marca: "Dell"
  },
  // ---------- Anteriores ----------
  {
    nome: "iPhone 11 (64GB)",
    preco: "18.500 MT",
    descricao: "iPhone 11 com 64GB de armazenamento. Câmara dupla, ecrã Liquid Retina e ótima bateria.",
    imagem: "images/Tech/Apple/iphone11.jpg",
    categoria: "telemoveis",
    marca: "Apple"
  },
  {
    nome: "iPhone 12 (64GB)",
    preco: "23.500 MT",
    descricao: "iPhone 12 com 64GB, ecrã OLED, 5G e câmara dupla. Desempenho rápido e design moderno.",
    imagem: "images/Tech/Apple/iphone12.jpg",
    categoria: "telemoveis",
    marca: "Apple"
  },
  {
    nome: "iPhone 13 (128GB)",
    preco: "28.800 MT",
    descricao: "iPhone 13 com 128GB: bateria que dura o dia todo, câmara melhorada e ecrã OLED.",
    imagem: "images/Tech/Apple/iphone13.jpg",
    categoria: "telemoveis",
    marca: "Apple"
  },
  {
    nome: "iPhone 17 (256GB)",
    preco: "89.000 MT",
    descricao: "iPhone 17 com 256GB de armazenamento. A geração mais recente da Apple.",
    imagem: "images/Tech/Apple/iphone17.jpg",
    categoria: "telemoveis",
    marca: "Apple"
  },
  {
    nome: "Samsung Galaxy A07",
    preco: "8.800 MT",
    descricao: "Samsung Galaxy A07: telemóvel acessível para o dia a dia, ecrã grande e boa bateria.",
    imagem: "images/Tech/Samsung/samsung-17.jpg",
    categoria: "telemoveis",
    marca: "Samsung"
  },
  {
    nome: "Samsung Galaxy A37 5G",
    preco: "24.500 MT",
    descricao: "Samsung Galaxy A37 5G: ligação 5G, ecrã vibrante e câmara versátil para o dia a dia.",
    imagem: "images/Tech/Samsung/samsung-a53.jpg",
    categoria: "telemoveis",
    marca: "Samsung"
  },
  {
    nome: "PlayStation 4 Slim 500GB",
    preco: "17.500 MT",
    descricao: "Consola PlayStation 4 Slim com 500GB. Milhares de jogos disponíveis para toda a família.",
    imagem: "images/Tech/Consolas/ps4.jpg",
    categoria: "consolas",
    marca: "Sony"
  },
  {
    nome: "iMac 24\" (Apple Silicon)",
    preco: "130.000 MT",
    descricao: "iMac de 24 polegadas com chip Apple Silicon: ecrã Retina 4.5K, design finíssimo e muito silencioso.",
    imagem: "images/Tech/Apple/imac.jpg",
    categoria: "computadores",
    marca: "Apple"
  }
  // >>> NOVOS PRODUTOS INTER TECH: acrescente aqui (vírgula no bloco de cima!)
];