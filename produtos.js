// ---------- Dados dos produtos ----------
// Preço vazio ("") = o site mostra "Preço a consultar" e o cliente pergunta no WhatsApp.
// Quando souber o preço, escreva-o entre as aspas: preco: "3.450 MT"
// Caminhos de imagem têm de respeitar exactamente maiúsculas/minúsculas das suas pastas.
// "categoria" é usada pelos filtros de tipo (escreva EXACTAMENTE assim, sem acentos):
//   Fashion → tenis | chinelos | calcado | camisetas | camisas | calcas | calcoes | vestidos | saias
//             | casacos | bolsas | malas | relogios | perfumes | acessorios
//   Tech    → telemoveis | computadores | impressoras | consolas | jogos | televisao | smartwatch | audio
//             | comandos (comandos e joysticks) | fogoes (fogões e micro-ondas) | electrodomesticos (pequenos) | capas (capas e películas)
//             | carregadores | acessorios (outros)
// "genero" (só Fashion): homem | mulher | unissexo.  "unissexo" aparece nas duas abas (Homem e Mulher).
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
//     genero: "unissexo",            // só Fashion: homem | mulher | unissexo
//     marca: "Marca"
//   },
// 3) Guarde o ficheiro: o site actualiza sozinho (cartões, filtros, marcas, pesquisa e SEO).

const produtosFashion = [
  // ---------- Novos ----------
  {
    nome: "Calções de Banho com Estampa Vertical",
    preco: "1.200 MT",
    descricao: "Calções de banho em tecido leve de secagem rápida, com estampa grande na perna, cordão ajustável, bolsos e rede interior. Disponíveis em verde, azul, azul marinho, branco, vermelho e preto.",
    imagem: "images/Fashion/Calcoes/banho-estampa.webp",
    categoria: "calcoes",
    genero: "homem",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Calcoes/banho-estampa-2.webp"]
  },
  {
    nome: "Calções de Banho Lisos com Logo Bordado",
    preco: "1.200 MT",
    descricao: "Calções de banho lisos com pequeno logo bordado, cordão ajustável, bolsos e rede interior. Muitas cores: azul, preto, rosa, vermelho, bege, azul claro, laranja e turquesa.",
    imagem: "images/Fashion/Calcoes/banho-liso.webp",
    categoria: "calcoes",
    genero: "homem",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Calcoes/banho-liso-2.webp", "images/Fashion/Calcoes/banho-liso-3.webp"]
  },
  {
    nome: "Calções de Banho com Estampa Total",
    preco: "1.200 MT",
    descricao: "Calções de banho com estampa por todo o tecido, cordão ajustável, bolsos e rede interior. Rosa, azul marinho, verde, branco, vermelho e preto.",
    imagem: "images/Fashion/Calcoes/banho-estampa-total.webp",
    categoria: "calcoes",
    genero: "homem",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Calcoes/banho-estampa-total-2.webp"]
  },
  {
    nome: "Calças Largas Femininas de Cordão",
    preco: "1.200 MT",
    descricao: "Calças largas femininas de cintura alta com elástico e cordão, em tecido leve e fluido. Confortáveis para o calor e fáceis de combinar. Disponíveis em 6 cores.",
    imagem: "images/Fashion/Mulheres/calcas-largas-14-p1.webp",
    categoria: "calcas",
    genero: "mulher",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Mulheres/calcas-largas-cores.webp"],
    cores: [
      { nome: "Laranja", hex: "#f26a21", imagem: "images/Fashion/Mulheres/calcas-largas-14-p1.webp" },
      { nome: "Branco", hex: "#f2f2f2", imagem: "images/Fashion/Mulheres/calcas-largas-14-p2.webp" },
      { nome: "Verde lima", hex: "#9bbd2f", imagem: "images/Fashion/Mulheres/calcas-largas-14-p3.webp" },
      { nome: "Castanho", hex: "#6b3a22", imagem: "images/Fashion/Mulheres/calcas-largas-15-p1.webp" },
      { nome: "Creme", hex: "#efe6cf", imagem: "images/Fashion/Mulheres/calcas-largas-15-p2.webp" },
      { nome: "Azul claro", hex: "#6fa8e6", imagem: "images/Fashion/Mulheres/calcas-largas-15-p3.webp" }
    ]
  },
  {
    nome: "Calções de Algodão Básicos",
    preco: "1.200 MT",
    descricao: "Calções de algodão macio com cordão na cintura, simples e confortáveis. Disponíveis em tamanhos M a 3XL e em muitas cores. Veja as fotos e escolha.",
    imagem: "images/Fashion/Calcoes/algodao-basicos.webp",
    categoria: "calcoes",
    genero: "homem",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Calcoes/algodao-basicos-2.webp", "images/Fashion/Calcoes/algodao-basicos-3.webp", "images/Fashion/Calcoes/algodao-basicos-4.webp", "images/Fashion/Calcoes/algodao-basicos-5.webp", "images/Fashion/Calcoes/algodao-basicos-6.webp"]
  },
  {
    nome: "Calções com Estrelas",
    preco: "1.200 MT",
    descricao: "Calções de algodão com pequenos desenhos de estrelas, cordão na cintura e corte solto. Várias cores.",
    imagem: "images/Fashion/Calcoes/estrelas.webp",
    categoria: "calcoes",
    genero: "homem",
    marca: "Outras marcas"
  },
  {
    nome: "Calções com Riscas",
    preco: "1.200 MT",
    descricao: "Calções de algodão com três riscas pequenas na perna e cordão na cintura. Azul, cinzento e preto.",
    imagem: "images/Fashion/Calcoes/riscas.webp",
    categoria: "calcoes",
    genero: "homem",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Calcoes/riscas-2.webp"]
  },
  {
    nome: "Calções com Estampa Gráfica",
    preco: "1.200 MT",
    descricao: "Calções com estampa gráfica na perna, cordão e corte confortável. Preto, azul, cinzento e verde-lima.",
    imagem: "images/Fashion/Calcoes/estampa.webp",
    categoria: "calcoes",
    genero: "homem",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Calcoes/estampa-2.webp"]
  },
  {
    nome: "Calções Lisos com Cordão",
    preco: "1.550 MT",
    descricao: "Calções lisos de algodão grosso, com cordão e bolsos. Branco, preto, rosa, azul e cinzento escuro.",
    imagem: "images/Fashion/Calcoes/lisos.webp",
    categoria: "calcoes",
    genero: "homem",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Calcoes/lisos-2.webp", "images/Fashion/Calcoes/lisos-3.webp"]
  },
  {
    nome: "Calções com Relevo Bege",
    preco: "1.550 MT",
    descricao: "Calções de algodão com desenho em relevo, em bege e preto. Cordão na cintura.",
    imagem: "images/Fashion/Calcoes/relevo.webp",
    categoria: "calcoes",
    genero: "homem",
    marca: "Outras marcas"
  },
  {
    nome: "T-shirt de Malha Fina",
    preco: "2.850 MT",
    descricao: "T-shirt de malha fina e macia, de gola redonda e manga curta. Caimento elegante, para usar sozinha ou por baixo de um casaco. Disponível em 7 cores.",
    imagem: "images/Fashion/Camisetas/malha-fina-cinza.webp",
    categoria: "camisetas",
    genero: "homem",
    marca: "Outras marcas",
    cores: [
      { nome: "Cinza lilás", hex: "#b9b6c9", imagem: "images/Fashion/Camisetas/malha-fina-cinza.webp" },
      { nome: "Branco", hex: "#f2f2f2", imagem: "images/Fashion/Camisetas/malha-fina-branco.webp" },
      { nome: "Creme", hex: "#efe6cf", imagem: "images/Fashion/Camisetas/malha-fina-creme.webp" },
      { nome: "Azul ardósia", hex: "#4d5a70", imagem: "images/Fashion/Camisetas/malha-fina-azul-ardosia.webp" },
      { nome: "Verde sálvia", hex: "#9bb08a", imagem: "images/Fashion/Camisetas/malha-fina-verde.webp" },
      { nome: "Castanho", hex: "#6b4226", imagem: "images/Fashion/Camisetas/malha-fina-castanho.webp" },
      { nome: "Azul acinzentado", hex: "#6f86a6", imagem: "images/Fashion/Camisetas/malha-fina-azul.webp" }
    ]
  },
  {
    nome: "Polo de Malha Texturada",
    preco: "1.850 MT",
    descricao: "Polo de malha com textura às riscas e gola com botões. Leve e elegante. Várias cores.",
    imagem: "images/Fashion/Camisetas/polo-textura.webp",
    categoria: "camisetas",
    genero: "homem",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Camisetas/polo-textura-2.webp"]
  },
  {
    nome: "Polo de Malha com Gola Contrastante",
    preco: "",
    descricao: "Polo de malha fina com gola e mangas em tom contrastante. Visual clássico e moderno. Várias cores.",
    imagem: "images/Fashion/Camisetas/polo-gola.webp",
    categoria: "camisetas",
    genero: "homem",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Camisetas/polo-gola-2.webp"]
  },
  {
    nome: "Polo com Fecho e Riscas",
    preco: "1.850 MT",
    descricao: "Polo de malha com fecho na gola e riscas horizontais. Branco, preto e verde.",
    imagem: "images/Fashion/Camisetas/polo-fecho.webp",
    categoria: "camisetas",
    genero: "homem",
    marca: "Outras marcas"
  },
  {
    nome: "Polo Branco com Gola Bege",
    preco: "1.850 MT",
    descricao: "Polo de malha branca com gola bege e acabamento texturado. Simples e elegante.",
    imagem: "images/Fashion/Camisetas/polo-branco-gola-bege.webp",
    categoria: "camisetas",
    genero: "homem",
    marca: "Outras marcas"
  },
  {
    nome: "T-shirt de Malha às Riscas",
    preco: "1.850 MT",
    descricao: "T-shirt de malha com riscas verticais. Preto, creme, cinzento claro e outras cores.",
    imagem: "images/Fashion/Camisetas/malha-riscas.webp",
    categoria: "camisetas",
    genero: "homem",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Camisetas/malha-riscas-2.webp"]
  },
  {
    nome: "Camisa de Linho Manga Comprida",
    preco: "3.650 MT",
    descricao: "Camisa de linho de manga comprida, fresca e elegante, com caimento solto. Perfeita para o calor sem perder o estilo. Disponível em várias cores.",
    imagem: "images/Fashion/Linho/camisa-manga-comprida-branco.webp",
    categoria: "camisas",
    genero: "homem",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Linho/camisa-manga-comprida-branco-2.webp", "images/Fashion/Linho/camisa-manga-comprida-creme-2.webp", "images/Fashion/Linho/camisa-manga-comprida-creme-3.webp"],
    cores: [
      { nome: "Branco", hex: "#f2f2f2", imagem: "images/Fashion/Linho/camisa-manga-comprida-branco.webp" },
      { nome: "Azul petróleo", hex: "#1f5f6e", imagem: "images/Fashion/Linho/camisa-manga-comprida-petroleo.webp" },
      { nome: "Verde escuro", hex: "#1f4a33", imagem: "images/Fashion/Linho/camisa-manga-comprida-verde.webp" },
      { nome: "Azul marinho", hex: "#1b2a52", imagem: "images/Fashion/Linho/camisa-manga-comprida-marinho.webp" },
      { nome: "Bege", hex: "#d7c7a5", imagem: "images/Fashion/Linho/camisa-manga-comprida-bege.webp" },
      { nome: "Azul claro", hex: "#a9c7e3", imagem: "images/Fashion/Linho/camisa-manga-comprida-azul-claro.webp" }
    ]
  },
  {
    nome: "Camisa de Linho às Riscas",
    preco: "3.650 MT",
    descricao: "Camisa de linho de manga comprida com riscas azuis e brancas. Leve e fresca.",
    imagem: "images/Fashion/Linho/camisa-riscas.webp",
    categoria: "camisas",
    genero: "homem",
    marca: "Outras marcas"
  },
  {
    nome: "Calças de Linho",
    preco: "3.850 MT",
    descricao: "Calças de linho de corte direito, frescas e elegantes. Disponíveis em várias cores: bege, castanho, azul marinho, laranja e verde.",
    imagem: "images/Fashion/Linho/calcas-linho.webp",
    categoria: "calcas",
    genero: "homem",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Linho/calcas-linho-2.webp"]
  },
  {
    nome: "Conjunto de Linho Camisa Manga Curta + Calça",
    preco: "",
    descricao: "Conjunto de duas peças em linho: camisa de manga curta e calça de corte direito. Elegante e fresco. Disponível em 5 cores.",
    imagem: "images/Fashion/Linho/conjunto-curta-calca-bege.webp",
    categoria: "casacos",
    genero: "homem",
    marca: "Outras marcas",
    cores: [
      { nome: "Bege", hex: "#d7c7a5", imagem: "images/Fashion/Linho/conjunto-curta-calca-bege.webp" },
      { nome: "Terracota", hex: "#a8472a", imagem: "images/Fashion/Linho/conjunto-curta-calca-terracota.webp" },
      { nome: "Preto", hex: "#111111", imagem: "images/Fashion/Linho/conjunto-curta-calca-preto.webp" },
      { nome: "Branco", hex: "#f2f2f2", imagem: "images/Fashion/Linho/conjunto-curta-calca-branco.webp" },
      { nome: "Azul claro", hex: "#a9c7e3", imagem: "images/Fashion/Linho/conjunto-curta-calca-azul-claro.webp" }
    ]
  },
  {
    nome: "Conjunto de Linho Camisa Manga Comprida + Calça",
    preco: "5.850 MT",
    descricao: "Conjunto de duas peças em linho: camisa de manga comprida e calça. Visual elegante para o dia a dia ou para sair. Disponível em 5 cores.",
    imagem: "images/Fashion/Linho/conjunto-comprida-calca-branco.webp",
    categoria: "casacos",
    genero: "homem",
    marca: "Outras marcas",
    cores: [
      { nome: "Branco", hex: "#f2f2f2", imagem: "images/Fashion/Linho/conjunto-comprida-calca-branco.webp" },
      { nome: "Preto", hex: "#111111", imagem: "images/Fashion/Linho/conjunto-comprida-calca-preto.webp" },
      { nome: "Azul claro", hex: "#a9c7e3", imagem: "images/Fashion/Linho/conjunto-comprida-calca-azul-claro.webp" },
      { nome: "Terracota", hex: "#a8472a", imagem: "images/Fashion/Linho/conjunto-comprida-calca-terracota.webp" },
      { nome: "Bege", hex: "#d7c7a5", imagem: "images/Fashion/Linho/conjunto-comprida-calca-bege.webp" }
    ]
  },
  {
    nome: "Conjunto de Linho Camisa + Bermuda",
    preco: "4.850 MT",
    descricao: "Conjunto de verão em linho: camisa de manga curta com bermuda de cordão. Fresco e confortável. Disponível em 5 cores.",
    imagem: "images/Fashion/Linho/conjunto-bermuda-branco.webp",
    categoria: "casacos",
    genero: "homem",
    marca: "Outras marcas",
    cores: [
      { nome: "Branco", hex: "#f2f2f2", imagem: "images/Fashion/Linho/conjunto-bermuda-branco.webp" },
      { nome: "Azul claro", hex: "#a9c7e3", imagem: "images/Fashion/Linho/conjunto-bermuda-azul-claro.webp" },
      { nome: "Bege", hex: "#d7c7a5", imagem: "images/Fashion/Linho/conjunto-bermuda-bege.webp" },
      { nome: "Preto", hex: "#111111", imagem: "images/Fashion/Linho/conjunto-bermuda-preto.webp" },
      { nome: "Terracota", hex: "#a8472a", imagem: "images/Fashion/Linho/conjunto-bermuda-terracota.webp" }
    ]
  },
  {
    nome: "Conjunto de Linho Camisa + Bermuda (Cores Suaves)",
    preco: "4.850 MT",
    descricao: "Conjunto de verão em linho: camisa de manga curta e bermuda de cordão, em cores suaves. Fresco e confortável. Disponível em 4 cores.",
    imagem: "images/Fashion/Linho/conjunto-bermuda-b-branco.webp",
    categoria: "casacos",
    genero: "homem",
    marca: "Outras marcas",
    cores: [
      { nome: "Branco", hex: "#f2f2f2", imagem: "images/Fashion/Linho/conjunto-bermuda-b-branco.webp" },
      { nome: "Azul marinho", hex: "#1b2a52", imagem: "images/Fashion/Linho/conjunto-bermuda-b-marinho.webp" },
      { nome: "Verde sálvia", hex: "#9bb08a", imagem: "images/Fashion/Linho/conjunto-bermuda-b-verde.webp" },
      { nome: "Bege", hex: "#d7c7a5", imagem: "images/Fashion/Linho/conjunto-bermuda-b-bege.webp" }
    ]
  },
  {
    nome: "Calças de Linho com Cordão",
    preco: "3.850 MT",
    descricao: "Calças de linho com cintura de cordão e corte direito. Leves e confortáveis para o calor. Disponível em 4 cores.",
    imagem: "images/Fashion/Linho/calcas-cordao-marinho.webp",
    categoria: "calcas",
    genero: "homem",
    marca: "Outras marcas",
    cores: [
      { nome: "Azul marinho", hex: "#1b2a52", imagem: "images/Fashion/Linho/calcas-cordao-marinho.webp" },
      { nome: "Branco", hex: "#f2f2f2", imagem: "images/Fashion/Linho/calcas-cordao-branco.webp" },
      { nome: "Bege", hex: "#d7c7a5", imagem: "images/Fashion/Linho/calcas-cordao-bege.webp" },
      { nome: "Verde sálvia", hex: "#9bb08a", imagem: "images/Fashion/Linho/calcas-cordao-verde.webp" }
    ]
  },
  {
    nome: "Conjuntos de Linho Combinados",
    preco: "7.850 MT",
    descricao: "Camisas de linho de manga comprida combinadas com calças em tons diferentes. Veja as fotos e escolha a sua combinação.",
    imagem: "images/Fashion/Linho/combinados.webp",
    categoria: "casacos",
    genero: "homem",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Linho/combinados-2.webp", "images/Fashion/Linho/combinados-3.webp", "images/Fashion/Linho/combinados-4.webp"]
  },
  {
    nome: "Conjuntos de Linho Casuais",
    preco: "8.850 MT",
    descricao: "Conjuntos de camisa de manga curta e calça em linho, com bolsos. Bege e azul acinzentado.",
    imagem: "images/Fashion/Linho/casuais.webp",
    categoria: "casacos",
    genero: "homem",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Linho/casuais-2.webp"]
  },
  {
    nome: "Conjunto de Linho Colete + Calça",
    preco: "8.850 MT",
    descricao: "Conjunto de colete, camisa e calça em tons de castanho. Um visual sofisticado.",
    imagem: "images/Fashion/Linho/colete-calca.webp",
    categoria: "casacos",
    genero: "homem",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Linho/colete-calca-2.webp", "images/Fashion/Linho/colete-calca-3.webp"]
  },
  {
    nome: "Blazer de Linho",
    preco: "14.850 MT",
    descricao: "Blazer de linho leve, de corte clássico. Perfeito para ocasiões formais e para dar um toque elegante ao dia a dia. Disponível em 3 cores.",
    imagem: "images/Fashion/Linho/blazer-branco.webp",
    categoria: "casacos",
    genero: "unissexo",
    marca: "Outras marcas",
    cores: [
      { nome: "Branco", hex: "#f2f2f2", imagem: "images/Fashion/Linho/blazer-branco.webp" },
      { nome: "Bege", hex: "#d7c7a5", imagem: "images/Fashion/Linho/blazer-bege.webp" },
      { nome: "Azul marinho", hex: "#1b2a52", imagem: "images/Fashion/Linho/blazer-marinho.webp" }
    ]
  },
  {
    nome: "Mochila Camuflada com Estampa de Tubarão",
    preco: "1.999 MT",
    descricao: "Mochila camuflada com estampa de tubarão, bolsos com fecho e alças acolchoadas. Ideal para escola, trabalho e passeio. 3 cores.",
    imagem: "images/Fashion/Mochilas/tubarao-cinzento.webp",
    categoria: "malas",
    genero: "unissexo",
    marca: "Outras marcas",
    cores: [
      { nome: "Cinzento", hex: "#8a8d91", imagem: "images/Fashion/Mochilas/tubarao-cinzento.webp" },
      { nome: "Azul", hex: "#1e6fd0", imagem: "images/Fashion/Mochilas/tubarao-azul.webp" },
      { nome: "Preto", hex: "#111111", imagem: "images/Fashion/Mochilas/tubarao-preto-vermelho.webp" }
    ]
  },
  {
    nome: "Mochila Camuflada com Fecho",
    preco: "1.999 MT",
    descricao: "Mochila camuflada com compartimento principal de fecho e alças ajustáveis. Disponível em azul e rosa.",
    imagem: "images/Fashion/Mochilas/camuflada-fecho-azul.webp",
    categoria: "malas",
    genero: "unissexo",
    marca: "Outras marcas",
    cores: [
      { nome: "Azul", hex: "#1e6fd0", imagem: "images/Fashion/Mochilas/camuflada-fecho-azul.webp" },
      { nome: "Rosa", hex: "#e56a9a", imagem: "images/Fashion/Mochilas/camuflada-fecho-rosa.webp" }
    ]
  },
  {
    nome: "Mochila Camuflada de Abas",
    preco: "1.999 MT",
    descricao: "Mochila camuflada de abas com fivelas e correias, de estilo urbano. Disponível em 4 cores.",
    imagem: "images/Fashion/Mochilas/camuflada-abas-amarelo.webp",
    categoria: "malas",
    genero: "unissexo",
    marca: "Outras marcas",
    cores: [
      { nome: "Amarelo", hex: "#d9b84a", imagem: "images/Fashion/Mochilas/camuflada-abas-amarelo.webp" },
      { nome: "Rosa", hex: "#e56a9a", imagem: "images/Fashion/Mochilas/camuflada-abas-rosa.webp" },
      { nome: "Verde", hex: "#4f7a3a", imagem: "images/Fashion/Mochilas/camuflada-abas-verde.webp" },
      { nome: "Azul", hex: "#1e6fd0", imagem: "images/Fashion/Mochilas/camuflada-abas-azul.webp" }
    ]
  },
  {
    nome: "Mochila Preta com Padrão Gravado",
    preco: "1.999 MT",
    descricao: "Mochila preta em pele sintética com padrão gravado e bolso frontal com fecho. Elegante e espaçosa.",
    imagem: "images/Fashion/Mochilas/preta-gravado.webp",
    categoria: "malas",
    genero: "unissexo",
    marca: "Outras marcas"
  },
  {
    nome: "Mochila Xadrez Cinzento",
    preco: "",
    descricao: "Mochila em pele sintética com padrão xadrez em tons de cinzento e preto, com fecho frontal.",
    imagem: "images/Fashion/Mochilas/xadrez-cinzento.webp",
    categoria: "malas",
    genero: "unissexo",
    marca: "Outras marcas"
  },
  {
    nome: "Mochila de Abas Preta",
    preco: "1.999 MT",
    descricao: "Mochila preta de abas, com fecho magnético e acabamento elegante. Disponível em dois modelos.",
    imagem: "images/Fashion/Mochilas/abas-preta.webp",
    categoria: "malas",
    genero: "unissexo",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Mochilas/abas-preta-2.webp"]
  },
  {
    nome: "Mochila Preta com Rebites",
    preco: "",
    descricao: "Mochila preta com rebites vermelhos por toda a frente. Um visual ousado.",
    imagem: "images/Fashion/Mochilas/rebites.webp",
    categoria: "malas",
    genero: "unissexo",
    marca: "Outras marcas"
  },
  {
    nome: "Mochila Acolchoada com Letras",
    preco: "1.999 MT",
    descricao: "Mochila acolchoada com letras estampadas e bolso frontal. Disponível em preto e vermelho.",
    imagem: "images/Fashion/Mochilas/acolchoada-preto.webp",
    categoria: "malas",
    genero: "unissexo",
    marca: "Outras marcas",
    cores: [
      { nome: "Preto", hex: "#111111", imagem: "images/Fashion/Mochilas/acolchoada-preto.webp" },
      { nome: "Vermelho", hex: "#d62828", imagem: "images/Fashion/Mochilas/acolchoada-vermelho.webp" }
    ]
  },
  {
    nome: "Perfume Pendora Femme Noir",
    preco: "5.550 MT",
    descricao: "Perfume feminino árabe, em frasco vermelho. Fragrância marcante e duradoura.",
    imagem: "images/Fashion/Perfumes/pendora-femme-noir.webp",
    categoria: "perfumes",
    genero: "mulher",
    marca: "Árabes"
  },
  {
    nome: "Perfumes Árabes Atlas",
    preco: "",
    descricao: "Trio de fragrâncias da linha Atlas, em frascos transparentes com tampas coloridas. Frescos e elegantes.",
    imagem: "images/Fashion/Perfumes/atlas.webp",
    categoria: "perfumes",
    genero: "unissexo",
    marca: "Árabes",
    fotos: ["images/Fashion/Perfumes/atlas-2.webp", "images/Fashion/Perfumes/atlas-3.webp"]
  },
  {
    nome: "Perfumes Árabes Coloridos",
    preco: "5.550 MT",
    descricao: "Colecção de perfumes árabes em frascos coloridos e divertidos, com fragrâncias doces e frutadas. Pergunte-nos qual está disponível.",
    imagem: "images/Fashion/Perfumes/coloridos.webp",
    categoria: "perfumes",
    genero: "unissexo",
    marca: "Árabes",
    fotos: ["images/Fashion/Perfumes/coloridos-2.webp", "images/Fashion/Perfumes/coloridos-3.webp", "images/Fashion/Perfumes/coloridos-4.webp", "images/Fashion/Perfumes/coloridos-5.webp"]
  },
  {
    nome: "Perfumes Árabes Invicto",
    preco: "5.550 MT",
    descricao: "Perfumes masculinos em frascos escuros com tampa colorida, com fragrâncias intensas e modernas.",
    imagem: "images/Fashion/Perfumes/invicto.webp",
    categoria: "perfumes",
    genero: "homem",
    marca: "Árabes"
  },
  {
    nome: "Perfumes Árabes Ajwaa e Orientais",
    preco: "5.550 MT",
    descricao: "Perfumes árabes de estilo oriental, em frascos elegantes. Notas ricas e duradouras.",
    imagem: "images/Fashion/Perfumes/ajwaa.webp",
    categoria: "perfumes",
    genero: "unissexo",
    marca: "Árabes",
    fotos: ["images/Fashion/Perfumes/ajwaa-2.webp"]
  },
  {
    nome: "Perfumes Árabes Proud",
    preco: "5.550 MT",
    descricao: "Perfumes árabes em frascos dourados e coloridos, com ótima fixação.",
    imagem: "images/Fashion/Perfumes/proud.webp",
    categoria: "perfumes",
    genero: "unissexo",
    marca: "Árabes"
  },
  {
    nome: "Perfumes Árabes Qaa'ed",
    preco: "",
    descricao: "Dois perfumes árabes de luxo, em frascos decorados em preto e branco com dourado.",
    imagem: "images/Fashion/Perfumes/qaaed.webp",
    categoria: "perfumes",
    genero: "unissexo",
    marca: "Árabes"
  },
  {
    nome: "Conjunto Camiseta + Calça",
    preco: "3.450 MT",
    descricao: "Conjunto de duas peças em tecido macio e confortável: camiseta de manga curta e calça com cordão na cintura. Combina bem entre si ou separadas. Disponível em 12 cores.",
    imagem: "images/Fashion/Conjuntos/conjunto-camiseta-calca-branco.webp",
    categoria: "casacos",
    genero: "homem",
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
    genero: "homem",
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
    genero: "homem",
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
    preco: "3.450 MT",
    descricao: "Chinelos slide com cinta em camurça e palmilha acolchoada. Estilo elegante e confortável. Disponível em várias cores.",
    imagem: "images/Fashion/Chinelos/slide-camurca-rosa.webp",
    categoria: "chinelos",
    genero: "homem",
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
    preco: "3.450 MT",
    descricao: "Chinelos slide em camurça com detalhe bordado na lateral e sola branca. Acabamento cuidado e muito confortáveis.",
    imagem: "images/Fashion/Chinelos/slide-fita-preto.webp",
    categoria: "chinelos",
    genero: "homem",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Chinelos/slide-fita-castanho2.webp"],
    cores: [
      { nome: "Preto", hex: "#111111", imagem: "images/Fashion/Chinelos/slide-fita-preto.webp" },
      { nome: "Castanho", hex: "#8a4b27", imagem: "images/Fashion/Chinelos/slide-fita-castanho.webp" }
    ]
  },
  {
    nome: "Chinelos Slide Pele Verde",
    preco: "3.450 MT",
    descricao: "Chinelos slide em pele verde com palmilha laranja. Um modelo diferente, para quem gosta de se destacar.",
    imagem: "images/Fashion/Chinelos/slide-pele-verde.webp",
    categoria: "chinelos",
    genero: "homem",
    marca: "Outras marcas"
  },
  {
    nome: "Calções Nike Tech",
    preco: "2.350 MT",
    descricao: "Calções desportivos com cordão e bolso com fecho, em tecido macio. Perfeitos para treino ou para o dia a dia. Disponível em 5 cores.",
    imagem: "images/Fashion/Roupa/calcoes-nike-cinzento.webp",
    categoria: "calcoes",
    genero: "homem",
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
    preco: "3.850 MT",
    descricao: "Calças jogger com risca lateral branca e punhos nos tornozelos. Confortáveis para treinar e para usar no dia a dia.",
    imagem: "images/Fashion/Roupa/calca-riscas-preto.webp",
    categoria: "calcas",
    genero: "unissexo",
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
    preco: "3.450 MT",
    descricao: "Calças de treino de corte direito, com fecho na barra para vestir com facilidade. Disponível em preto e azul marinho.",
    imagem: "images/Fashion/Roupa/calca-zip-preto.webp",
    categoria: "calcas",
    genero: "unissexo",
    marca: "Nike",
    cores: [
      { nome: "Preto", hex: "#111111", imagem: "images/Fashion/Roupa/calca-zip-preto.webp" },
      { nome: "Azul marinho", hex: "#1b2a52", imagem: "images/Fashion/Roupa/calca-zip-azul-marinho.webp" }
    ]
  },
  {
    nome: "Calças Jogger Preto",
    preco: "3.450 MT",
    descricao: "Calças jogger pretas com cintura elástica e cordão, simples e versáteis.",
    imagem: "images/Fashion/Roupa/calca-jogger-preto.webp",
    categoria: "calcas",
    genero: "unissexo",
    marca: "Nike"
  },
  {
    nome: "Calças Largas de Cordão",
    preco: "",
    descricao: "Calças largas e confortáveis, com cintura de cordão. Um visual descontraído e moderno.",
    imagem: "images/Fashion/Roupa/calca-larga-preto.webp",
    categoria: "calcas",
    genero: "unissexo",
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
    genero: "unissexo",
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
    genero: "unissexo",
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
    genero: "homem",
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
    genero: "homem",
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
    genero: "homem",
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
    preco: "6.550 MT",
    descricao: "Mocassins em camurça com sola branca e interior macio. Confortáveis e fáceis de combinar. Disponível em castanho, azul e bege.",
    imagem: "images/Fashion/Mocassins/mocassim-camurca-castanho.webp",
    categoria: "calcado",
    genero: "homem",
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
    preco: "3.850 MT",
    descricao: "Sapatilhas de corrida com visual retro-futurista e amortecimento Gel para maior conforto. Várias cores.",
    imagem: "images/Fashion/Asics/asics-gel-rosa.webp",
    categoria: "tenis",
    genero: "unissexo",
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
    preco: "5.550 MT",
    descricao: "Sapatilhas em malha com sola robusta e detalhes de design de luxo. Vêm na caixa laranja. Várias cores.",
    imagem: "images/Fashion/LouisVuitton/lv-sapatilha-castanho.webp",
    categoria: "tenis",
    genero: "unissexo",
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
    preco: "3.450 MT",
    descricao: "Sapatilhas de cano baixo com visual skate, ideais para o dia a dia. Disponível em 4 cores.",
    imagem: "images/Fashion/NewBalance/new-balance-castanho.webp",
    categoria: "tenis",
    genero: "unissexo",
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
    genero: "unissexo",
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
    preco: "2.850 MT",
    descricao: "Macacão feminino leve, com alças e calça larga. Disponível em várias cores — veja as fotos e escolha a sua.",
    imagem: "images/Fashion/Mulheres/macacao-1-1.webp",
    categoria: "vestidos",
    genero: "mulher",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Mulheres/macacao-1-2.webp"]
  },
  {
    nome: "Macacão Feminino Modelo 2",
    preco: "2.850 MT",
    descricao: "Macacão feminino leve, com alças e calça larga. Disponível em várias cores — veja as fotos e escolha a sua.",
    imagem: "images/Fashion/Mulheres/macacao-2-1.webp",
    categoria: "vestidos",
    genero: "mulher",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Mulheres/macacao-2-2.webp", "images/Fashion/Mulheres/macacao-2-3.webp"]
  },
  {
    nome: "Macacão Feminino Modelo 3",
    preco: "2.850 MT",
    descricao: "Macacão feminino leve, com alças e calça larga. Disponível em várias cores — veja as fotos e escolha a sua.",
    imagem: "images/Fashion/Mulheres/macacao-3-1.webp",
    categoria: "vestidos",
    genero: "mulher",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Mulheres/macacao-3-2.webp", "images/Fashion/Mulheres/macacao-3-3.webp"]
  },
  {
    nome: "Macacão Feminino Modelo 4",
    preco: "2.850 MT",
    descricao: "Macacão feminino leve, com alças e calça larga. Disponível em várias cores — veja as fotos e escolha a sua.",
    imagem: "images/Fashion/Mulheres/macacao-4-1.webp",
    categoria: "vestidos",
    genero: "mulher",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Mulheres/macacao-4-2.webp", "images/Fashion/Mulheres/macacao-4-3.webp"]
  },
  {
    nome: "Macacão Feminino Modelo 5",
    preco: "2.850 MT",
    descricao: "Macacão feminino leve, com alças e calça larga. Disponível em várias cores — veja as fotos e escolha a sua.",
    imagem: "images/Fashion/Mulheres/macacao-5-1.webp",
    categoria: "vestidos",
    genero: "mulher",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Mulheres/macacao-5-2.webp", "images/Fashion/Mulheres/macacao-5-3.webp"]
  },
  {
    nome: "Vestido Longo Modelo 1",
    preco: "2.850 MT",
    descricao: "Vestido longo feminino, leve e fluido, perfeito para passeios e ocasiões especiais. Disponível em várias cores — veja as fotos.",
    imagem: "images/Fashion/Mulheres/vestido-1-1.webp",
    categoria: "vestidos",
    genero: "mulher",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Mulheres/vestido-1-2.webp", "images/Fashion/Mulheres/vestido-1-3.webp"]
  },
  {
    nome: "Vestido Longo Modelo 2",
    preco: "2.850 MT",
    descricao: "Vestido longo feminino, leve e fluido, perfeito para passeios e ocasiões especiais. Disponível em várias cores — veja as fotos.",
    imagem: "images/Fashion/Mulheres/vestido-2-1.webp",
    categoria: "vestidos",
    genero: "mulher",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Mulheres/vestido-2-2.webp", "images/Fashion/Mulheres/vestido-2-3.webp"]
  },
  {
    nome: "Vestido Longo Modelo 3",
    preco: "2.850 MT",
    descricao: "Vestido longo feminino, leve e fluido, perfeito para passeios e ocasiões especiais. Disponível em várias cores — veja as fotos.",
    imagem: "images/Fashion/Mulheres/vestido-3-1.webp",
    categoria: "vestidos",
    genero: "mulher",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Mulheres/vestido-3-2.webp", "images/Fashion/Mulheres/vestido-3-3.webp"]
  },
  {
    nome: "Vestido Longo Modelo 4",
    preco: "2.850 MT",
    descricao: "Vestido longo feminino, leve e fluido, perfeito para passeios e ocasiões especiais. Disponível em várias cores — veja as fotos.",
    imagem: "images/Fashion/Mulheres/vestido-4-1.webp",
    categoria: "vestidos",
    genero: "mulher",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Mulheres/vestido-4-2.webp", "images/Fashion/Mulheres/vestido-4-3.webp"]
  },
  {
    nome: "Vestido Longo Modelo 5",
    preco: "2.850 MT",
    descricao: "Vestido longo feminino, leve e fluido, perfeito para passeios e ocasiões especiais. Disponível em várias cores — veja as fotos.",
    imagem: "images/Fashion/Mulheres/vestido-5-1.webp",
    categoria: "vestidos",
    genero: "mulher",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Mulheres/vestido-5-2.webp", "images/Fashion/Mulheres/vestido-5-3.webp"]
  },
  {
    nome: "Vestido Longo Modelo 6",
    preco: "2.850 MT",
    descricao: "Vestido longo feminino, leve e fluido, perfeito para passeios e ocasiões especiais. Disponível em várias cores — veja as fotos.",
    imagem: "images/Fashion/Mulheres/vestido-6-1.webp",
    categoria: "vestidos",
    genero: "mulher",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Mulheres/vestido-6-2.webp", "images/Fashion/Mulheres/vestido-6-3.webp"]
  },
  {
    nome: "Vestido Longo Modelo 7",
    preco: "2.850 MT",
    descricao: "Vestido longo feminino, leve e fluido, perfeito para passeios e ocasiões especiais. Disponível em várias cores — veja as fotos.",
    imagem: "images/Fashion/Mulheres/vestido-7-1.webp",
    categoria: "vestidos",
    genero: "mulher",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Mulheres/vestido-7-2.webp", "images/Fashion/Mulheres/vestido-7-3.webp"]
  },
  {
    nome: "Vestido Longo Modelo 8",
    preco: "2.850 MT",
    descricao: "Vestido longo feminino, leve e fluido, perfeito para passeios e ocasiões especiais. Disponível em várias cores — veja as fotos.",
    imagem: "images/Fashion/Mulheres/vestido-8-1.webp",
    categoria: "vestidos",
    genero: "mulher",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Mulheres/vestido-8-2.webp", "images/Fashion/Mulheres/vestido-8-3.webp"]
  },
  {
    nome: "Vestido Longo Modelo 9",
    preco: "2.850 MT",
    descricao: "Vestido longo feminino, leve e fluido, perfeito para passeios e ocasiões especiais. Disponível em várias cores — veja as fotos.",
    imagem: "images/Fashion/Mulheres/vestido-9-1.webp",
    categoria: "vestidos",
    genero: "mulher",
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
    genero: "unissexo",
    marca: "Nike"
  },
  {
    nome: "Air Jordan 1 Low Verde Militar",
    preco: "3.560 MT",
    descricao: "Air Jordan 1 Low: cano baixo clássico da linha Jordan, conforto e estilo para o dia a dia. Modelo: Verde Militar.",
    imagem: "images/Fashion/Jordan/jordan2.jpg",
    categoria: "tenis",
    genero: "unissexo",
    marca: "Nike"
  },
  {
    nome: "Air Jordan 1 Low Preto Camuflado",
    preco: "3.560 MT",
    descricao: "Air Jordan 1 Low: cano baixo clássico da linha Jordan, conforto e estilo para o dia a dia. Modelo: Preto Camuflado.",
    imagem: "images/Fashion/Jordan/jordan3.jpg",
    categoria: "tenis",
    genero: "unissexo",
    marca: "Nike"
  },
  {
    nome: "Air Jordan 1 Low Verde Oliva",
    preco: "3.560 MT",
    descricao: "Air Jordan 1 Low: cano baixo clássico da linha Jordan, conforto e estilo para o dia a dia. Modelo: Verde Oliva.",
    imagem: "images/Fashion/Jordan/jordan4.jpg",
    categoria: "tenis",
    genero: "unissexo",
    marca: "Nike"
  },
  {
    nome: "Air Jordan 1 Low Preto/Amarelo",
    preco: "3.560 MT",
    descricao: "Air Jordan 1 Low: cano baixo clássico da linha Jordan, conforto e estilo para o dia a dia. Modelo: Preto/Amarelo.",
    imagem: "images/Fashion/Jordan/jordan5.jpg",
    categoria: "tenis",
    genero: "unissexo",
    marca: "Nike"
  },
  {
    nome: "Air Jordan 1 Low Bred",
    preco: "3.560 MT",
    descricao: "Air Jordan 1 Low: cano baixo clássico da linha Jordan, conforto e estilo para o dia a dia. Modelo: Bred.",
    imagem: "images/Fashion/Jordan/jordan6.jpg",
    categoria: "tenis",
    genero: "unissexo",
    marca: "Nike"
  },
  {
    nome: "Air Jordan 1 Low Azul Marinho",
    preco: "3.560 MT",
    descricao: "Air Jordan 1 Low: cano baixo clássico da linha Jordan, conforto e estilo para o dia a dia. Modelo: Azul Marinho.",
    imagem: "images/Fashion/Jordan/jordan-low.jpg",
    categoria: "tenis",
    genero: "unissexo",
    marca: "Nike"
  },
  {
    nome: "Sapatilhas On Cloud",
    preco: "4.700 MT",
    descricao: "Sapatilhas leves e macias, com amortecimento CloudTec pensado para o conforto ao andar e correr.",
    imagem: "images/Fashion/On/cloud.jpg",
    categoria: "tenis",
    genero: "unissexo",
    marca: "On"
  },
  {
    nome: "Chinelos ALDO (várias cores)",
    preco: "2.500 MT",
    descricao: "Chinelos ALDO confortáveis e elegantes, disponíveis em várias cores. Ideais para o dia a dia.",
    imagem: "images/Fashion/Aldo/chinelo-aldo.jpg",
    categoria: "chinelos",
    genero: "mulher",
    marca: "ALDO"
  },
  {
    nome: "Chinelos Hermes (várias cores)",
    preco: "5.500 MT",
    descricao: "Chinelos de estilo clássico com correia larga, confortáveis e fáceis de combinar.",
    imagem: "images/Fashion/Outros/chinelo-hermes.jpg",
    categoria: "chinelos",
    genero: "homem",
    marca: "Hermes"
  },
  {
    nome: "Casaco Camurça Camel ZARA",
    preco: "7.500 MT",
    descricao: "Casaco em camurça cor camel, estilo ZARA. Quente, elegante e versátil para a estação fria.",
    imagem: "images/Fashion/Roupa/casaco-zara.jpg",
    categoria: "casacos",
    genero: "homem",
    marca: "Outras marcas"
  },
  {
    nome: "Conjunto Blusão + Calça Terracota",
    preco: "6.500 MT",
    descricao: "Conjunto de blusão e calça em tom terracota. Visual moderno e confortável, de duas peças.",
    imagem: "images/Fashion/Roupa/conjunto.jpg",
    categoria: "casacos",
    genero: "homem",
    marca: "Outras marcas"
  },
  {
    nome: "Calças Caqui (várias cores)",
    preco: "1.250 MT",
    descricao: "Calças caqui de corte clássico, confortáveis e versáteis. Disponíveis em várias cores.",
    imagem: "images/Fashion/Roupa/calca-caqui.jpg",
    categoria: "calcas",
    genero: "homem",
    marca: "Outras marcas"
  },
  {
    nome: "T-shirt Básica (várias cores)",
    preco: "1.850 MT",
    descricao: "T-shirt básica em tecido macio, essencial para qualquer guarda-roupa. Várias cores.",
    imagem: "images/Fashion/Roupa/camiseta-simples.jpg",
    categoria: "camisetas",
    genero: "unissexo",
    marca: "Outras marcas"
  },
  {
    nome: "Camisa Social Manga Comprida (várias cores)",
    preco: "1.220 MT",
    descricao: "Camisa social de manga comprida com colarinho clássico, embalada individualmente. Escolha entre 26 cores: dos tons clássicos (branco, azul, preto e cinzento) aos mais vivos (vermelho, verde, coral e amarelo).",
    imagem: "images/Fashion/Camisas/camisa-social-branco.webp",
    categoria: "camisas",
    genero: "homem",
    marca: "Outras marcas",
    cores: [
      { nome: "Branco", hex: "#f1f1ef", imagem: "images/Fashion/Camisas/camisa-social-branco.webp" },
      { nome: "Azul claro", hex: "#8fb3e6", imagem: "images/Fashion/Camisas/camisa-social-azul-claro.webp" },
      { nome: "Azul médio", hex: "#6b9be0", imagem: "images/Fashion/Camisas/camisa-social-azul-medio.webp" },
      { nome: "Azul royal", hex: "#1f3a9e", imagem: "images/Fashion/Camisas/camisa-social-azul-royal.webp" },
      { nome: "Azul marinho", hex: "#1d2547", imagem: "images/Fashion/Camisas/camisa-social-azul-marinho.webp" },
      { nome: "Preto", hex: "#1c1c1c", imagem: "images/Fashion/Camisas/camisa-social-preto.webp" },
      { nome: "Cinzento claro", hex: "#b5b7ba", imagem: "images/Fashion/Camisas/camisa-social-cinzento-claro.webp" },
      { nome: "Cinzento", hex: "#8f9094", imagem: "images/Fashion/Camisas/camisa-social-cinzento.webp" },
      { nome: "Bege", hex: "#c9b79a", imagem: "images/Fashion/Camisas/camisa-social-bege.webp" },
      { nome: "Caramelo", hex: "#8a5a2c", imagem: "images/Fashion/Camisas/camisa-social-caramelo.webp" },
      { nome: "Castanho avermelhado", hex: "#6f3f3d", imagem: "images/Fashion/Camisas/camisa-social-castanho-avermelhado.webp" },
      { nome: "Bordô", hex: "#791225", imagem: "images/Fashion/Camisas/camisa-social-bordo.webp" },
      { nome: "Vermelho", hex: "#c30e27", imagem: "images/Fashion/Camisas/camisa-social-vermelho.webp" },
      { nome: "Rosa", hex: "#e58f8e", imagem: "images/Fashion/Camisas/camisa-social-rosa.webp" },
      { nome: "Coral", hex: "#d9937a", imagem: "images/Fashion/Camisas/camisa-social-coral.webp" },
      { nome: "Amarelo claro", hex: "#efe4a6", imagem: "images/Fashion/Camisas/camisa-social-amarelo-claro.webp" },
      { nome: "Verde menta", hex: "#a8dcb8", imagem: "images/Fashion/Camisas/camisa-social-verde-menta.webp" },
      { nome: "Verde claro", hex: "#6fb083", imagem: "images/Fashion/Camisas/camisa-social-verde-claro.webp" },
      { nome: "Verde esmeralda", hex: "#2f9c86", imagem: "images/Fashion/Camisas/camisa-social-verde-esmeralda.webp" },
      { nome: "Verde escuro", hex: "#234d3e", imagem: "images/Fashion/Camisas/camisa-social-verde-escuro.webp" },
      { nome: "Verde água", hex: "#6fc9bd", imagem: "images/Fashion/Camisas/camisa-social-verde-agua.webp" },
      { nome: "Azul gelo", hex: "#a9d8e6", imagem: "images/Fashion/Camisas/camisa-social-azul-gelo.webp" },
      { nome: "Azul piscina", hex: "#62c3e8", imagem: "images/Fashion/Camisas/camisa-social-azul-piscina.webp" },
      { nome: "Azul vivo", hex: "#2f86c8", imagem: "images/Fashion/Camisas/camisa-social-azul-vivo.webp" },
      { nome: "Azul petróleo", hex: "#2d5d7c", imagem: "images/Fashion/Camisas/camisa-social-azul-petroleo.webp" },
      { nome: "Azul aço", hex: "#5c6f8c", imagem: "images/Fashion/Camisas/camisa-social-azul-aco.webp" }
    ]
  },
  {
    nome: "Calça de Pano Slim (várias cores)",
    preco: "1.550 MT",
    descricao: "Calça de pano de corte slim, justa ao corpo mas confortável. Fica bem com camisa social ou camisa simples. Disponível em 8 cores.",
    imagem: "images/Fashion/Calcas/calca-pano-slim-preto.webp",
    categoria: "calcas",
    genero: "homem",
    marca: "Outras marcas",
    cores: [
      { nome: "Preto", hex: "#1a1a1a", imagem: "images/Fashion/Calcas/calca-pano-slim-preto.webp" },
      { nome: "Azul marinho", hex: "#1f2f6b", imagem: "images/Fashion/Calcas/calca-pano-slim-azul-marinho.webp" },
      { nome: "Azul noite", hex: "#162247", imagem: "images/Fashion/Calcas/calca-pano-slim-azul-noite.webp" },
      { nome: "Castanho", hex: "#4a3427", imagem: "images/Fashion/Calcas/calca-pano-slim-castanho.webp" },
      { nome: "Cinzento lilás", hex: "#7f7685", imagem: "images/Fashion/Calcas/calca-pano-slim-cinzento-lilas.webp" },
      { nome: "Bordô", hex: "#6a1426", imagem: "images/Fashion/Calcas/calca-pano-slim-bordo.webp" },
      { nome: "Vermelho", hex: "#b3122e", imagem: "images/Fashion/Calcas/calca-pano-slim-vermelho.webp" },
      { nome: "Mostarda", hex: "#c08a35", imagem: "images/Fashion/Calcas/calca-pano-slim-mostarda.webp" }
    ]
  },
  {
    nome: "Calça de Pano Sem Regulador (várias cores)",
    preco: "1.550 MT",
    descricao: "Calça de pano de corte recto e elegante, sem regulador na cintura, com vinco à frente. Ideal para o trabalho e para ocasiões formais. Disponível em 9 cores.",
    imagem: "images/Fashion/Calcas/calca-pano-sem-regulador-preto.webp",
    categoria: "calcas",
    genero: "homem",
    marca: "Outras marcas",
    cores: [
      { nome: "Preto", hex: "#151515", imagem: "images/Fashion/Calcas/calca-pano-sem-regulador-preto.webp" },
      { nome: "Azul royal", hex: "#1b62b3", imagem: "images/Fashion/Calcas/calca-pano-sem-regulador-azul-royal.webp" },
      { nome: "Azul claro", hex: "#9bb8e6", imagem: "images/Fashion/Calcas/calca-pano-sem-regulador-azul-claro.webp" },
      { nome: "Bege", hex: "#cdb98f", imagem: "images/Fashion/Calcas/calca-pano-sem-regulador-bege.webp" },
      { nome: "Camel", hex: "#b08a64", imagem: "images/Fashion/Calcas/calca-pano-sem-regulador-camel.webp" },
      { nome: "Castanho", hex: "#4e3426", imagem: "images/Fashion/Calcas/calca-pano-sem-regulador-castanho.webp" },
      { nome: "Verde lima", hex: "#9bc93a", imagem: "images/Fashion/Calcas/calca-pano-sem-regulador-verde-lima.webp" },
      { nome: "Rosa escuro", hex: "#a7485f", imagem: "images/Fashion/Calcas/calca-pano-sem-regulador-rosa-escuro.webp" },
      { nome: "Vinho", hex: "#5c1426", imagem: "images/Fashion/Calcas/calca-pano-sem-regulador-vinho.webp" }
    ]
  },
  {
    nome: "Bolsa Tote com Estampa de Cavalinhos (várias cores)",
    preco: "3.500 MT",
    descricao: "Bolsa tote grande com estampa de cavalinhos, duas alças e pequena etiqueta pendurada. Cabe o essencial do dia a dia. Disponível em branco, bege e castanho escuro.",
    imagem: "images/Fashion/Bolsas/tote-cavalinhos-branco.webp",
    categoria: "bolsas",
    genero: "mulher",
    marca: "Outras marcas",
    cores: [
      { nome: "Branco", hex: "#f3eadf", imagem: "images/Fashion/Bolsas/tote-cavalinhos-branco.webp" },
      { nome: "Bege", hex: "#b9a08a", imagem: "images/Fashion/Bolsas/tote-cavalinhos-bege.webp" },
      { nome: "Castanho escuro", hex: "#3b2f2a", imagem: "images/Fashion/Bolsas/tote-cavalinhos-castanho.webp" }
    ]
  },
  {
    nome: "Bolsa de Ombro Castanha com Alças Longas",
    preco: "3.500 MT",
    descricao: "Bolsa de ombro castanha com duas alças longas atadas com nó e etiqueta. Elegante e prática para o dia a dia.",
    imagem: "images/Fashion/Bolsas/ombro-castanha-alcas-longas.webp",
    categoria: "bolsas",
    genero: "mulher",
    marca: "Outras marcas"
  },
  {
    nome: "Bolsa de Mão com Fivelas e Placa Triangular (várias cores)",
    preco: "3.500 MT",
    descricao: "Bolsa de mão alongada com duas fivelas douradas, placa triangular e acabamento brilhante. Disponível em rosa e preto.",
    imagem: "images/Fashion/Bolsas/mao-fivelas-rosa.webp",
    categoria: "bolsas",
    genero: "mulher",
    marca: "Outras marcas",
    cores: [
      { nome: "Rosa", hex: "#e7b3b3", imagem: "images/Fashion/Bolsas/mao-fivelas-rosa.webp" },
      { nome: "Preto", hex: "#151515", imagem: "images/Fashion/Bolsas/mao-fivelas-preto.webp" }
    ]
  },
  {
    nome: "Bolsa de Ombro com Fecho de Argola Dourada (várias cores)",
    preco: "3.500 MT",
    descricao: "Bolsa de ombro de aba com fecho de argola dourada e alça fina. Disponível em creme e castanho.",
    imagem: "images/Fashion/Bolsas/ombro-argola-creme.webp",
    categoria: "bolsas",
    genero: "mulher",
    marca: "Outras marcas",
    cores: [
      { nome: "Creme", hex: "#efe6d4", imagem: "images/Fashion/Bolsas/ombro-argola-creme.webp" },
      { nome: "Castanho", hex: "#8a4f2a", imagem: "images/Fashion/Bolsas/ombro-argola-castanho.webp" }
    ]
  },
  {
    nome: "Bolsa de Ombro com Flores e Corrente Dourada",
    preco: "3.500 MT",
    descricao: "Bolsa de ombro pequena, branca com flores, com corrente dourada e alça de ombro. Vem com alça longa para usar a tiracolo.",
    imagem: "images/Fashion/Bolsas/ombro-flores-corrente.webp",
    categoria: "bolsas",
    genero: "mulher",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Bolsas/ombro-flores-corrente-2.webp", "images/Fashion/Bolsas/ombro-flores-corrente-3.webp"]
  },
  {
    nome: "Bolsa de Ombro com Borboletas e Corrente Dourada",
    preco: "3.500 MT",
    descricao: "Bolsa de ombro pequena, branca com borboletas e flores, e corrente dourada.",
    imagem: "images/Fashion/Bolsas/ombro-borboletas-corrente.webp",
    categoria: "bolsas",
    genero: "mulher",
    marca: "Outras marcas"
  },
  {
    nome: "Bolsa de Ombro Castanha com Corrente Dourada",
    preco: "3.500 MT",
    descricao: "Bolsa de ombro castanha com padrão geométrico, pormenores em caramelo e corrente dourada.",
    imagem: "images/Fashion/Bolsas/ombro-castanha-corrente.webp",
    categoria: "bolsas",
    genero: "mulher",
    marca: "Outras marcas"
  },
  {
    nome: "Bolsa de Mão Branca com Flores Bordadas",
    preco: "3.500 MT",
    descricao: "Bolsa de mão branca com flores e borboletas coloridas aplicadas e rebordo rosa.",
    imagem: "images/Fashion/Bolsas/mao-branca-flores.webp",
    categoria: "bolsas",
    genero: "mulher",
    marca: "Outras marcas"
  },
  {
    nome: "Bolsa de Mão Castanha com Flores Bordadas",
    preco: "3.500 MT",
    descricao: "Bolsa de mão castanha com padrão geométrico e flores coloridas aplicadas.",
    imagem: "images/Fashion/Bolsas/mao-castanha-flores.webp",
    categoria: "bolsas",
    genero: "mulher",
    marca: "Outras marcas"
  },
  {
    nome: "Conjunto de 2 Bolsas Tote (várias cores)",
    preco: "3.500 MT",
    descricao: "Conjunto de duas bolsas tote, uma grande e uma pequena, com alças a condizer e detalhes dourados. Disponível em creme (alças caramelo, castanhas ou pretas) e rosa.",
    imagem: "images/Fashion/Bolsas/conjunto-tote-creme-caramelo.webp",
    categoria: "bolsas",
    genero: "mulher",
    marca: "Outras marcas",
    cores: [
      { nome: "Creme, alças caramelo", hex: "#b8742f", imagem: "images/Fashion/Bolsas/conjunto-tote-creme-caramelo.webp" },
      { nome: "Creme, alças castanhas", hex: "#5a3320", imagem: "images/Fashion/Bolsas/conjunto-tote-creme-castanho.webp" },
      { nome: "Creme, alças pretas", hex: "#1a1a1a", imagem: "images/Fashion/Bolsas/conjunto-tote-creme-preto.webp" },
      { nome: "Rosa, alças caramelo", hex: "#e8b4b0", imagem: "images/Fashion/Bolsas/conjunto-tote-rosa-caramelo.webp" }
    ]
  },
  {
    nome: "Saia Plissada de Tule com Barra Floral",
    preco: "1.199 MT",
    descricao: "Saia plissada midi de tule, com barra estampada com flores. Várias cores: preta, azul, bege e creme.",
    imagem: "images/Fashion/Saias/plissada-tule-barra-floral.webp",
    categoria: "saias",
    genero: "mulher",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Saias/plissada-tule-barra-floral-2.webp", "images/Fashion/Saias/plissada-tule-barra-floral-3.webp"]
  },
  {
    nome: "Saia Plissada de Tule com Flores",
    preco: "1.199 MT",
    descricao: "Saia plissada midi de tule com flores. Disponível em creme, azul e caramelo.",
    imagem: "images/Fashion/Saias/plissada-tule-flores.webp",
    categoria: "saias",
    genero: "mulher",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Saias/plissada-tule-flores-2.webp"]
  },
  {
    nome: "Saia Plissada Midi de Tule e Bolinhas",
    preco: "1.199 MT",
    descricao: "Saia plissada midi com camada de tule. Disponível em rosa, castanho com bolinhas e preto degradé com bolinhas.",
    imagem: "images/Fashion/Saias/plissada-tule-bolinhas.webp",
    categoria: "saias",
    genero: "mulher",
    marca: "Outras marcas"
  },
  {
    nome: "Mini Saia Jeans Cargo com Fenda (várias cores)",
    preco: "1.199 MT",
    descricao: "Mini saia de ganga com bolsos cargo e fenda atrás. Disponível em preto, azul escuro, azul claro e cinzento.",
    imagem: "images/Fashion/Saias/mini-jeans-cargo-preto.webp",
    categoria: "saias",
    genero: "mulher",
    marca: "Outras marcas",
    cores: [
      { nome: "Preto", hex: "#1a1a1a", imagem: "images/Fashion/Saias/mini-jeans-cargo-preto.webp" },
      { nome: "Azul escuro", hex: "#1d2f55", imagem: "images/Fashion/Saias/mini-jeans-cargo-azul-escuro.webp" },
      { nome: "Azul claro", hex: "#6fa3d8", imagem: "images/Fashion/Saias/mini-jeans-cargo-azul-claro.webp" },
      { nome: "Cinzento", hex: "#4a4d52", imagem: "images/Fashion/Saias/mini-jeans-cargo-cinzento.webp" }
    ]
  },
  {
    nome: "Mini Saia Jeans com Bolsos Cargo e Cordões",
    preco: "1.199 MT",
    descricao: "Mini saia de ganga com bolsos cargo e cordões à frente. Disponível em azul, preto e cinzento.",
    imagem: "images/Fashion/Saias/mini-jeans-cordoes.webp",
    categoria: "saias",
    genero: "mulher",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Saias/mini-jeans-cordoes-2.webp"]
  },
  {
    nome: "Saia Longa Justa com Barra Larga (várias cores)",
    preco: "1.199 MT",
    descricao: "Saia longa justa ao corpo com a barra mais larga. Muitas cores: preto, caramelo, castanho, verde, azul marinho, bege e vermelho.",
    imagem: "images/Fashion/Saias/longa-justa.webp",
    categoria: "saias",
    genero: "mulher",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Saias/longa-justa-2.webp", "images/Fashion/Saias/longa-justa-3.webp", "images/Fashion/Saias/longa-justa-4.webp"]
  },
  {
    nome: "Saia Plissada de Bolinhas (várias cores)",
    preco: "1.199 MT",
    descricao: "Saia plissada longa com bolinhas e cintura elástica. Disponível em vermelho, preto, branco, azul e castanho.",
    imagem: "images/Fashion/Saias/plissada-bolinhas.webp",
    categoria: "saias",
    genero: "mulher",
    marca: "Outras marcas"
  },
  {
    nome: "Saia Midi Transpassada (várias cores)",
    preco: "1.199 MT",
    descricao: "Saia midi justa com efeito transpassado e fenda. Disponível em rosa, verde, bege, verde escuro, azul petróleo e castanho.",
    imagem: "images/Fashion/Saias/midi-transpassada.webp",
    categoria: "saias",
    genero: "mulher",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Saias/midi-transpassada-2.webp"]
  },
  {
    nome: "Saia Plissada Estampada (várias cores)",
    preco: "1.199 MT",
    descricao: "Saia plissada longa com estampas coloridas e cintura elástica. Quatro estampas disponíveis.",
    imagem: "images/Fashion/Saias/plissada-estampada.webp",
    categoria: "saias",
    genero: "mulher",
    marca: "Outras marcas"
  },
  {
    nome: "Saia Plissada às Riscas (várias cores)",
    preco: "1.199 MT",
    descricao: "Saia plissada longa às riscas finas e cintura elástica. Disponível em vermelho, verde lima, castanho e azul.",
    imagem: "images/Fashion/Saias/plissada-riscas.webp",
    categoria: "saias",
    genero: "mulher",
    marca: "Outras marcas"
  },
  {
    nome: "Conjunto de Relógio e Pulseiras em Caixa (várias cores)",
    preco: "",
    descricao: "Relógios masculinos apresentados em caixa, com pulseiras a combinar. Vários modelos e cores. Fale connosco para escolher o seu.",
    imagem: "images/Fashion/Acessorios/relogio-conjunto-caixa.webp",
    categoria: "relogios",
    genero: "homem",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Acessorios/relogio-conjunto-caixa-2.webp"]
  },
  {
    nome: "Pulseiras Rígidas Douradas e Prateadas (vários modelos)",
    preco: "",
    descricao: "Pulseiras rígidas em dourado e prateado, com pormenores de strass e esmalte. Muitos modelos: veja as fotos e diga-nos qual lhe agrada.",
    imagem: "images/Fashion/Acessorios/pulseira-rigida-1.webp",
    categoria: "acessorios",
    genero: "mulher",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Acessorios/pulseira-rigida-2.webp", "images/Fashion/Acessorios/pulseira-rigida-3.webp", "images/Fashion/Acessorios/pulseira-rigida-4.webp", "images/Fashion/Acessorios/pulseira-rigida-5.webp", "images/Fashion/Acessorios/pulseira-rigida-6.webp", "images/Fashion/Acessorios/pulseira-rigida-7.webp", "images/Fashion/Acessorios/pulseira-rigida-8.webp", "images/Fashion/Acessorios/pulseira-rigida-9.webp", "images/Fashion/Acessorios/pulseira-rigida-10.webp"]
  },
  {
    nome: "Camisa de Linho Manga Comprida (várias cores)",
    preco: "3.850 MT",
    descricao: "Camisa de linho de manga comprida, fresca e elegante, de corte solto e acabamento fino. Ideal para o calor, para o trabalho ou para sair.\n\nTamanhos disponíveis: M, L, XL, 2XL, 3XL.",
    imagem: "images/Fashion/Camisas/camisa-linho-loja-1.webp",
    categoria: "camisas",
    genero: "homem",
    marca: "Outras marcas",
    cores: [{"nome": "Azul-marinho", "hex": "#1F2A44", "imagem": "images/Fashion/Camisas/camisa-linho-loja-cor-azul-marinho.webp"}, {"nome": "Bege", "hex": "#CDBBA0", "imagem": "images/Fashion/Camisas/camisa-linho-loja-cor-bege.webp"}, {"nome": "Azul-claro", "hex": "#9DBBD8", "imagem": "images/Fashion/Camisas/camisa-linho-loja-cor-azul-claro.webp"}, {"nome": "Amarelo", "hex": "#E9D04A", "imagem": "images/Fashion/Camisas/camisa-linho-loja-cor-amarelo.webp"}]
  },
  {
    nome: "Camisa de Linho Larga (várias cores)",
    preco: "3.850 MT",
    descricao: "Camisa de linho de corte largo e confortável, em tons neutros e riscas subtis. Tecido leve e respirável.\n\nTamanhos disponíveis: M, L, XL, 2XL, 3XL.",
    imagem: "images/Fashion/Camisas/camisa-linho-larga-1.webp",
    categoria: "camisas",
    genero: "homem",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Camisas/camisa-linho-larga-2.webp", "images/Fashion/Camisas/camisa-linho-larga-3.webp", "images/Fashion/Camisas/camisa-linho-larga-4.webp"],
    cores: [{"nome": "Branco", "hex": "#F3F1EA", "imagem": "images/Fashion/Camisas/camisa-linho-larga-cor-branco.webp"}, {"nome": "Bege", "hex": "#D9D2C0", "imagem": "images/Fashion/Camisas/camisa-linho-larga-cor-bege.webp"}, {"nome": "Cinzento", "hex": "#8D8A86", "imagem": "images/Fashion/Camisas/camisa-linho-larga-cor-cinzento.webp"}, {"nome": "Cinza-escuro", "hex": "#5E5A5A", "imagem": "images/Fashion/Camisas/camisa-linho-larga-cor-cinza-escuro.webp"}, {"nome": "Azul-acinzentado", "hex": "#5F7B93", "imagem": "images/Fashion/Camisas/camisa-linho-larga-cor-azul-acinzentado.webp"}, {"nome": "Rosa", "hex": "#E8C3C3", "imagem": "images/Fashion/Camisas/camisa-linho-larga-cor-rosa.webp"}]
  },
  {
    nome: "Calça de Linho com Cordão (várias cores)",
    preco: "3.950 MT",
    descricao: "Calça de linho leve com cintura elástica e cordão, bolsos práticos e corte confortável. Perfeita para o dia a dia no calor.\n\nTamanhos disponíveis: vários — diga-nos o seu no WhatsApp.",
    imagem: "images/Fashion/Calcas/calca-linho-cordao-1.webp",
    categoria: "calcas",
    genero: "homem",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Calcas/calca-linho-cordao-2.webp"],
    cores: [{"nome": "Branco", "hex": "#F2F0EA", "imagem": "images/Fashion/Calcas/calca-linho-cordao-cor-branco.webp"}, {"nome": "Preto", "hex": "#1D1D1F", "imagem": "images/Fashion/Calcas/calca-linho-cordao-cor-preto.webp"}, {"nome": "Azul-marinho", "hex": "#253558", "imagem": "images/Fashion/Calcas/calca-linho-cordao-cor-azul-marinho.webp"}]
  },
  {
    nome: "Calça de Pano com Regulador (várias cores)",
    preco: "1.650 MT",
    descricao: "Calça de pano de cintura alta, com reguladores laterais e fivela, corte elegante e justo. Ideal para trabalho, eventos e ocasiões formais.\n\nTamanhos disponíveis: 30, 31, 32, 33, 34, 35, 36.",
    imagem: "images/Fashion/Calcas/calca-pano-regulador-1.webp",
    categoria: "calcas",
    genero: "homem",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Calcas/calca-pano-regulador-2.webp", "images/Fashion/Calcas/calca-pano-regulador-3.webp", "images/Fashion/Calcas/calca-pano-regulador-4.webp", "images/Fashion/Calcas/calca-pano-regulador-5.webp", "images/Fashion/Calcas/calca-pano-regulador-6.webp"],
    cores: [{"nome": "Branco", "hex": "#F1EFE9", "imagem": "images/Fashion/Calcas/calca-pano-regulador-cor-branco.webp"}, {"nome": "Bordeaux", "hex": "#6B1E2E", "imagem": "images/Fashion/Calcas/calca-pano-regulador-cor-bordeaux.webp"}, {"nome": "Bege", "hex": "#CDB99B", "imagem": "images/Fashion/Calcas/calca-pano-regulador-cor-bege.webp"}, {"nome": "Amarelo", "hex": "#E6C95A", "imagem": "images/Fashion/Calcas/calca-pano-regulador-cor-amarelo.webp"}, {"nome": "Verde-petróleo", "hex": "#0F5A55", "imagem": "images/Fashion/Calcas/calca-pano-regulador-cor-verde-petróleo.webp"}, {"nome": "Azul-marinho", "hex": "#1E2A47", "imagem": "images/Fashion/Calcas/calca-pano-regulador-cor-azul-marinho.webp"}, {"nome": "Cinza-escuro", "hex": "#3C4250", "imagem": "images/Fashion/Calcas/calca-pano-regulador-cor-cinza-escuro.webp"}, {"nome": "Castanho-claro", "hex": "#A08A6E", "imagem": "images/Fashion/Calcas/calca-pano-regulador-cor-castanho-claro.webp"}, {"nome": "Laranja", "hex": "#C8641F", "imagem": "images/Fashion/Calcas/calca-pano-regulador-cor-laranja.webp"}, {"nome": "Castanho", "hex": "#4A3328", "imagem": "images/Fashion/Calcas/calca-pano-regulador-cor-castanho.webp"}]
  },
  {
    nome: "Fato Terno Duplo-Peito (blazer + calça)",
    preco: "10.850 MT",
    descricao: "Fato de duas peças: blazer de abotoamento duplo com lapela de cetim e calça a combinar. Para casamentos, cerimónias e eventos de gala.\n\nTamanhos (blazer/calça): 44/30, 46/31, 48/33, 50/34, 52/36, 54/38.",
    imagem: "images/Fashion/Fatos/fato-terno-1.webp",
    categoria: "casacos",
    genero: "homem",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Fatos/fato-terno-2.webp", "images/Fashion/Fatos/fato-terno-3.webp", "images/Fashion/Fatos/fato-terno-4.webp", "images/Fashion/Fatos/fato-terno-5.webp", "images/Fashion/Fatos/fato-terno-6.webp", "images/Fashion/Fatos/fato-terno-7.webp", "images/Fashion/Fatos/fato-terno-8.webp"],
    cores: [{"nome": "Branco", "hex": "#F4F2EC", "imagem": "images/Fashion/Fatos/fato-terno-cor-branco.webp"}, {"nome": "Preto", "hex": "#17171A", "imagem": "images/Fashion/Fatos/fato-terno-cor-preto.webp"}, {"nome": "Azul-marinho", "hex": "#1B2A52", "imagem": "images/Fashion/Fatos/fato-terno-cor-azul-marinho.webp"}]
  },
  {
    nome: "Fato de Treino com Capuz Estilo Basquetebol (várias cores)",
    preco: "4.850 MT",
    descricao: "Fato de treino de 2 peças: casaco com capuz e calça a condizer, em tecido macio e quente. Estilo desportivo.\n\nTamanhos disponíveis: M, L, XL, 2XL.",
    imagem: "images/Fashion/Treino/fato-treino-capuz-1.webp",
    categoria: "casacos",
    genero: "homem",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Treino/fato-treino-capuz-2.webp", "images/Fashion/Treino/fato-treino-capuz-3.webp", "images/Fashion/Treino/fato-treino-capuz-4.webp"],
    cores: [{"nome": "Azul-marinho", "hex": "#1E2A44", "imagem": "images/Fashion/Treino/fato-treino-capuz-cor-azul-marinho.webp"}, {"nome": "Verde", "hex": "#1F4D3A", "imagem": "images/Fashion/Treino/fato-treino-capuz-cor-verde.webp"}, {"nome": "Cinzento", "hex": "#B9BBBE", "imagem": "images/Fashion/Treino/fato-treino-capuz-cor-cinzento.webp"}, {"nome": "Preto", "hex": "#18181A", "imagem": "images/Fashion/Treino/fato-treino-capuz-cor-preto.webp"}, {"nome": "Cinza-claro", "hex": "#D9D9D6", "imagem": "images/Fashion/Treino/fato-treino-capuz-cor-cinza-claro.webp"}]
  },
  {
    nome: "Fato de Treino Tech (casaco + calça, várias cores)",
    preco: "4.850 MT",
    descricao: "Fato de treino de duas peças, com casaco de capuz e fecho, bolsos com fecho e calça de punhos. Tecido grosso e confortável.\n\nTamanhos disponíveis: M, L, XL, 2XL.",
    imagem: "images/Fashion/Treino/fato-treino-tech-1.webp",
    categoria: "casacos",
    genero: "homem",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Treino/fato-treino-tech-2.webp"],
    cores: [{"nome": "Branco", "hex": "#F1F0EC", "imagem": "images/Fashion/Treino/fato-treino-tech-cor-branco.webp"}, {"nome": "Vermelho", "hex": "#C4161C", "imagem": "images/Fashion/Treino/fato-treino-tech-cor-vermelho.webp"}, {"nome": "Verde", "hex": "#44564B", "imagem": "images/Fashion/Treino/fato-treino-tech-cor-verde.webp"}, {"nome": "Preto", "hex": "#18181A", "imagem": "images/Fashion/Treino/fato-treino-tech-cor-preto.webp"}]
  },
  {
    nome: "Fato de Treino Desportivo (casaco + calça, várias cores)",
    preco: "4.850 MT",
    descricao: "Fato de treino desportivo de duas peças, com casaco de capuz e calça larga a combinar, em cores suaves.\n\nTamanhos disponíveis: M, L, XL, 2XL.",
    imagem: "images/Fashion/Treino/fato-treino-desportivo-1.webp",
    categoria: "casacos",
    genero: "homem",
    marca: "Outras marcas",
    cores: [{"nome": "Azul-claro", "hex": "#A9CFEA", "imagem": "images/Fashion/Treino/fato-treino-desportivo-cor-azul-claro.webp"}, {"nome": "Preto", "hex": "#18181A", "imagem": "images/Fashion/Treino/fato-treino-desportivo-cor-preto.webp"}]
  },
  {
    nome: "Conjunto Casaco e Calções (várias cores)",
    preco: "3.850 MT",
    descricao: "Conjunto leve de casaco com capuz e fecho e calções a combinar, com bolsos de fecho. Para treinar ou para o dia a dia.\n\nTamanhos disponíveis: M, L, XL, 2XL, 3XL.",
    imagem: "images/Fashion/Treino/conjunto-casaco-calcoes-1.webp",
    categoria: "casacos",
    genero: "homem",
    marca: "Outras marcas",
    cores: [{"nome": "Vermelho", "hex": "#C4161C", "imagem": "images/Fashion/Treino/conjunto-casaco-calcoes-cor-vermelho.webp"}, {"nome": "Preto", "hex": "#18181A", "imagem": "images/Fashion/Treino/conjunto-casaco-calcoes-cor-preto.webp"}, {"nome": "Branco", "hex": "#F1F0EC", "imagem": "images/Fashion/Treino/conjunto-casaco-calcoes-cor-branco.webp"}]
  },
  {
    nome: "Calções Tech com Bolsos de Fecho (várias cores)",
    preco: "1.850 MT",
    descricao: "Calções de tecido grosso e confortável, com bolsos de fecho e cordão na cintura. Para treinar ou usar no dia a dia.\n\nTamanhos disponíveis: M, L, XL, 2XL.",
    imagem: "images/Fashion/Calcoes/calcoes-tech-1.webp",
    categoria: "calcoes",
    genero: "homem",
    marca: "Outras marcas",
    cores: [{"nome": "Branco", "hex": "#EFEFEC", "imagem": "images/Fashion/Calcoes/calcoes-tech-cor-branco.webp"}, {"nome": "Vermelho", "hex": "#C4161C", "imagem": "images/Fashion/Calcoes/calcoes-tech-cor-vermelho.webp"}, {"nome": "Verde", "hex": "#1F4A3B", "imagem": "images/Fashion/Calcoes/calcoes-tech-cor-verde.webp"}, {"nome": "Preto", "hex": "#18181A", "imagem": "images/Fashion/Calcoes/calcoes-tech-cor-preto.webp"}, {"nome": "Cinzento", "hex": "#B7B9BC", "imagem": "images/Fashion/Calcoes/calcoes-tech-cor-cinzento.webp"}]
  },
  {
    nome: "Calções de Fato de Treino (várias cores)",
    preco: "1.250 MT",
    descricao: "Calções de fato de treino com cintura de cordão e pormenores bordados. Muito leves e confortáveis, em cores vivas.\n\nTamanhos disponíveis: M, L, XL, 2XL.",
    imagem: "images/Fashion/Calcoes/calcoes-treino-1.webp",
    categoria: "calcoes",
    genero: "homem",
    marca: "Outras marcas",
    cores: [{"nome": "Amarelo", "hex": "#EBDD6B", "imagem": "images/Fashion/Calcoes/calcoes-treino-cor-amarelo.webp"}, {"nome": "Preto", "hex": "#18181A", "imagem": "images/Fashion/Calcoes/calcoes-treino-cor-preto.webp"}, {"nome": "Azul-claro", "hex": "#A9CFEA", "imagem": "images/Fashion/Calcoes/calcoes-treino-cor-azul-claro.webp"}, {"nome": "Branco", "hex": "#F1F0EC", "imagem": "images/Fashion/Calcoes/calcoes-treino-cor-branco.webp"}, {"nome": "Roxo", "hex": "#8C6BD6", "imagem": "images/Fashion/Calcoes/calcoes-treino-cor-roxo.webp"}]
  },
  {
    nome: "Calções de Praia Estampados (vários padrões)",
    preco: "1.150 MT",
    descricao: "Calções de praia leves e de secagem rápida, com cordão e estampados variados: folhas, flores e padrões tropicais. Cores sortidas.\n\nTamanhos disponíveis: S até 2XL (mistos).",
    imagem: "images/Fashion/Calcoes/calcoes-praia-1.webp",
    categoria: "calcoes",
    genero: "homem",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Calcoes/calcoes-praia-2.webp", "images/Fashion/Calcoes/calcoes-praia-3.webp", "images/Fashion/Calcoes/calcoes-praia-4.webp", "images/Fashion/Calcoes/calcoes-praia-5.webp", "images/Fashion/Calcoes/calcoes-praia-6.webp"]
  },
  {
    nome: "Boné Aba Curva com Bordado Pequeno (várias cores)",
    preco: "999 MT",
    descricao: "Boné de aba curva em algodão, com pequeno bordado no frontal e fecho ajustável atrás. Confortável e fácil de combinar.\n\nTamanho único (ajustável).",
    imagem: "images/Fashion/Bones/bone-bordado-pequeno-1.webp",
    categoria: "acessorios",
    genero: "unissexo",
    marca: "Outras marcas",
    cores: [{"nome": "Vermelho", "hex": "#C4161C", "imagem": "images/Fashion/Bones/bone-bordado-pequeno-cor-vermelho.webp"}, {"nome": "Verde", "hex": "#6F7F4A", "imagem": "images/Fashion/Bones/bone-bordado-pequeno-cor-verde.webp"}, {"nome": "Bege", "hex": "#CDB48C", "imagem": "images/Fashion/Bones/bone-bordado-pequeno-cor-bege.webp"}, {"nome": "Preto", "hex": "#1C1C20", "imagem": "images/Fashion/Bones/bone-bordado-pequeno-cor-preto.webp"}]
  },
  {
    nome: "Boné com Letras Bordadas (várias cores)",
    preco: "999 MT",
    descricao: "Boné de aba curva em tecido texturado, com letras bordadas em relevo no frontal. Várias cores suaves.\n\nTamanho único (ajustável).",
    imagem: "images/Fashion/Bones/bone-letras-1.webp",
    categoria: "acessorios",
    genero: "unissexo",
    marca: "Outras marcas",
    cores: [{"nome": "Bege", "hex": "#D9C8A3", "imagem": "images/Fashion/Bones/bone-letras-cor-bege.webp"}, {"nome": "Rosa", "hex": "#E3B2AB", "imagem": "images/Fashion/Bones/bone-letras-cor-rosa.webp"}, {"nome": "Branco", "hex": "#EFECE5", "imagem": "images/Fashion/Bones/bone-letras-cor-branco.webp"}, {"nome": "Camel", "hex": "#B9803F", "imagem": "images/Fashion/Bones/bone-letras-cor-camel.webp"}]
  },
  {
    nome: "Sapatilhas Cano Baixo Bicolor (3 cores)",
    preco: "8.870 MT",
    descricao: "Sapatilhas de cano baixo em couro bicolor, de estilo clássico de basquetebol, com sola de borracha. Embaladas em caixa.\n\nDiga-nos o seu número no WhatsApp.",
    imagem: "images/Fashion/Tenis/sapatilha-bicolor-1.webp",
    categoria: "tenis",
    genero: "unissexo",
    marca: "Outras marcas",
    cores: [{"nome": "Castanho e mostarda", "hex": "#B8691F", "imagem": "images/Fashion/Tenis/sapatilha-bicolor-cor-castanho-e-mostarda.webp"}, {"nome": "Rosa e cinza", "hex": "#D9B3B5", "imagem": "images/Fashion/Tenis/sapatilha-bicolor-cor-rosa-e-cinza.webp"}, {"nome": "Verde-oliva", "hex": "#6B7348", "imagem": "images/Fashion/Tenis/sapatilha-bicolor-cor-verde-oliva.webp"}]
  },
  {
    nome: "T-shirt Lisa com Bordado Pequeno (várias cores)",
    preco: "1.950 MT",
    descricao: "T-shirt de algodão liso, corte largo, com pequeno bordado no peito. Muitas cores à escolha: veja as fotos.\n\nTamanhos disponíveis: S até 2XL.",
    imagem: "images/Fashion/Camisetas/tee-lisa-1.webp",
    categoria: "camisetas",
    genero: "homem",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Camisetas/tee-lisa-2.webp", "images/Fashion/Camisetas/tee-lisa-3.webp", "images/Fashion/Camisetas/tee-lisa-4.webp", "images/Fashion/Camisetas/tee-lisa-5.webp", "images/Fashion/Camisetas/tee-lisa-6.webp", "images/Fashion/Camisetas/tee-lisa-7.webp", "images/Fashion/Camisetas/tee-lisa-8.webp", "images/Fashion/Camisetas/tee-lisa-9.webp", "images/Fashion/Camisetas/tee-lisa-10.webp", "images/Fashion/Camisetas/tee-lisa-11.webp", "images/Fashion/Camisetas/tee-lisa-12.webp"]
  },
  {
    nome: "Pólo com Bordado no Peito (várias cores)",
    preco: "1.950 MT",
    descricao: "Pólo de algodão com colarinho e pequeno bordado no peito. Várias cores à escolha.\n\nTamanhos disponíveis: S até 2XL.",
    imagem: "images/Fashion/Camisetas/polo-bordado-1.webp",
    categoria: "camisetas",
    genero: "homem",
    marca: "Outras marcas"
  },
  {
    nome: "T-shirt Estampada Pequenos Autocolantes",
    preco: "1.950 MT",
    descricao: "T-shirt branca com estampado de pequenos rótulos nas costas ou peito. Corte largo, algodão macio.\n\nTamanhos disponíveis: S até 2XL.",
    imagem: "images/Fashion/Camisetas/tee-rotulos-1.webp",
    categoria: "camisetas",
    genero: "homem",
    marca: "Outras marcas"
  },
  {
    nome: "T-shirt Estampada Linhas Coloridas",
    preco: "1.950 MT",
    descricao: "T-shirt em tom creme com estampado geométrico colorido. Corte largo, algodão macio.\n\nTamanhos disponíveis: S até 2XL.",
    imagem: "images/Fashion/Camisetas/tee-linhas-1.webp",
    categoria: "camisetas",
    genero: "homem",
    marca: "Outras marcas"
  },
  {
    nome: "T-shirt Estampada Grande Risca",
    preco: "1.950 MT",
    descricao: "T-shirt com grande desenho gráfico em traço contínuo e texto pequeno. Disponível em branco, preto e outras cores.\n\nTamanhos disponíveis: S até 2XL.",
    imagem: "images/Fashion/Camisetas/tee-risca-1.webp",
    categoria: "camisetas",
    genero: "homem",
    marca: "Outras marcas"
  },
  {
    nome: "T-shirt Estampada Basquetebol",
    preco: "1.950 MT",
    descricao: "T-shirt com ilustração de jogador de basquetebol e letras em estilo manuscrito. Várias cores.\n\nTamanhos disponíveis: S até 2XL.",
    imagem: "images/Fashion/Camisetas/tee-basquetebol-1.webp",
    categoria: "camisetas",
    genero: "homem",
    marca: "Outras marcas"
  },
  {
    nome: "T-shirt Estampada Sapatilhas",
    preco: "1.950 MT",
    descricao: "T-shirt em tom creme com estampado de caixas de sapatilhas, e versões lisas em branco e preto.\n\nTamanhos disponíveis: S até 2XL.",
    imagem: "images/Fashion/Camisetas/tee-sapatilhas-1.webp",
    categoria: "camisetas",
    genero: "homem",
    marca: "Outras marcas"
  },
  {
    nome: "T-shirt Estampada Cidades",
    preco: "1.950 MT",
    descricao: "T-shirt com nomes de cidades do mundo em letras suaves. Disponível em preto e branco.\n\nTamanhos disponíveis: S até 2XL.",
    imagem: "images/Fashion/Camisetas/tee-cidades-1.webp",
    categoria: "camisetas",
    genero: "homem",
    marca: "Outras marcas"
  },
  {
    nome: "T-shirt Estampada Colorida",
    preco: "1.950 MT",
    descricao: "T-shirt branca com grande estampado colorido no peito. Também em preto.\n\nTamanhos disponíveis: S até 2XL.",
    imagem: "images/Fashion/Camisetas/tee-colorida-1.webp",
    categoria: "camisetas",
    genero: "homem",
    marca: "Outras marcas"
  },
  {
    nome: "T-shirt com Letras Grandes",
    preco: "1.950 MT",
    descricao: "T-shirt branca com letras grandes no peito e tiras gráficas nas mangas. Também em preto e cinza.\n\nTamanhos disponíveis: S até 2XL.",
    imagem: "images/Fashion/Camisetas/tee-letras-1.webp",
    categoria: "camisetas",
    genero: "homem",
    marca: "Outras marcas"
  },
  {
    nome: "T-shirt Verde com Letras Brilhantes",
    preco: "1.950 MT",
    descricao: "T-shirt verde-menta com letras em tom fluorescente no peito. Também em preto, branco e outras cores.\n\nTamanhos disponíveis: S até 2XL.",
    imagem: "images/Fashion/Camisetas/tee-verde-1.webp",
    categoria: "camisetas",
    genero: "homem",
    marca: "Outras marcas"
  },
  {
    nome: "T-shirt Estampada Contorno",
    preco: "1.950 MT",
    descricao: "T-shirt em tom creme com desenho em contorno e letras no peito. Também em branco e preto.\n\nTamanhos disponíveis: S até 2XL.",
    imagem: "images/Fashion/Camisetas/tee-contorno-1.webp",
    categoria: "camisetas",
    genero: "homem",
    marca: "Outras marcas"
  },
  {
    nome: "T-shirt Estampada Arco-íris",
    preco: "1.950 MT",
    descricao: "T-shirt em tom creme com estampado colorido de impressão digital. Também em preto e branco.\n\nTamanhos disponíveis: S até 2XL.",
    imagem: "images/Fashion/Camisetas/tee-impressao-1.webp",
    categoria: "camisetas",
    genero: "homem",
    marca: "Outras marcas"
  },
  {
    nome: "Colares Dourados com Pendente (vários modelos)",
    preco: "",
    descricao: "Colares finos com pendentes delicados e brilhantes: coração, asa, flor e fecho de strass. Acabamento dourado, comprimento ajustável. Veja as fotos e diga-nos qual lhe agrada.",
    imagem: "images/Fashion/Acessorios/colar-1.webp",
    categoria: "acessorios",
    genero: "mulher",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Acessorios/colar-2.webp", "images/Fashion/Acessorios/colar-3.webp", "images/Fashion/Acessorios/colar-4.webp", "images/Fashion/Acessorios/colar-5.webp"]
  },
  {
    nome: "Pulseiras Douradas com Pingentes (vários modelos)",
    preco: "",
    descricao: "Pulseiras douradas de corrente com pingentes: corações, estrelas, flores e pérolas. Vários modelos, embaladas. Fale connosco para escolher o seu.",
    imagem: "images/Fashion/Acessorios/pulseira-pingentes-1.webp",
    categoria: "acessorios",
    genero: "mulher",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Acessorios/pulseira-pingentes-2.webp", "images/Fashion/Acessorios/pulseira-pingentes-3.webp", "images/Fashion/Acessorios/pulseira-pingentes-4.webp"]
  },
  {
    nome: "Broches Elegantes (vários modelos)",
    preco: "",
    descricao: "Broches delicados com flores, pérolas e strass, para dar um toque de elegância a casacos, blazers e camisas. Vários modelos.",
    imagem: "images/Fashion/Acessorios/broche-1.webp",
    categoria: "acessorios",
    genero: "mulher",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Acessorios/broche-2.webp", "images/Fashion/Acessorios/broche-3.webp", "images/Fashion/Acessorios/broche-4.webp"]
  },
  {
    nome: "Brincos e Conjuntos Dourados (vários modelos)",
    preco: "",
    descricao: "Brincos e conjuntos de festa em dourado: argolas, pérolas, strass e peças trabalhadas. Vários modelos à escolha.",
    imagem: "images/Fashion/Acessorios/brincos-conjuntos-1.webp",
    categoria: "acessorios",
    genero: "mulher",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Acessorios/brincos-conjuntos-2.webp", "images/Fashion/Acessorios/brincos-conjuntos-3.webp"]
  },
  {
    nome: "Correntes de Braço Douradas (vários modelos)",
    preco: "",
    descricao: "Correntes de braço em aço inoxidável com acabamento dourado, com moedas, estrelas, flores e pérolas. Um acessório ousado para festas e ocasiões especiais.",
    imagem: "images/Fashion/Acessorios/corrente-braco-1.webp",
    categoria: "acessorios",
    genero: "mulher",
    marca: "Outras marcas",
    fotos: ["images/Fashion/Acessorios/corrente-braco-2.webp", "images/Fashion/Acessorios/corrente-braco-3.webp", "images/Fashion/Acessorios/corrente-braco-4.webp"]
  }
  // >>> NOVOS PRODUTOS INTER FASHION: acrescente aqui (vírgula no bloco de cima!)
];

const produtosTech = [
  // ---------- Novos ----------
  {
    nome: "Batedeira com Taça Sokany SK-6663",
    preco: "4.999 MT",
    descricao: "Batedeira de bancada com taça em aço inox de 4,0 litros e motor de 500W. Tem 5 velocidades e função Turbo, com batedores e ganchos para massa. Ideal para bolos, cremes e massas.",
    imagem: "images/Tech/Eletrodomesticos/sokany-batedeira-sk6663.webp",
    categoria: "electrodomesticos",
    marca: "Sokany"
  },
  {
    nome: "Aspirador Húmido e Seco Sokany SK-13039",
    preco: "8.450 MT",
    descricao: "Aspirador vertical que aspira e lava o chão ao mesmo tempo, com 175W de potência, cerca de 25 minutos de autonomia e filtro HEPA.",
    imagem: "images/Tech/Eletrodomesticos/sokany-aspirador-sk13039.webp",
    categoria: "electrodomesticos",
    marca: "Sokany"
  },
  {
    nome: "Extrator de Sumo 4 em 1 Sokany SK-4009",
    preco: "5.450 MT",
    descricao: "Extrator de sumo de 800W com 2 velocidades. Inclui copo liquidificador e acessórios para moer, para sumos, batidos e muito mais.",
    imagem: "images/Tech/Eletrodomesticos/sokany-extrator-sk4009.webp",
    categoria: "electrodomesticos",
    marca: "Sokany"
  },
  {
    nome: "Limpador a Vapor Multifuncional Sokany SK-13081",
    preco: "7.450 MT",
    descricao: "Limpador a vapor de 2800W com depósito de água de 0,36 L e 6 cabeças de escova. Ajuda a remover gordura e sujidade de pisos, azulejos, vidros e tecidos.",
    imagem: "images/Tech/Eletrodomesticos/sokany-limpador-vapor-sk13081.webp",
    categoria: "electrodomesticos",
    marca: "Sokany"
  },
  {
    nome: "Auriculares Sem Fios (vários modelos)",
    preco: "",
    descricao: "Auriculares Bluetooth sem fios de vários modelos e cores, com caixa de carregamento. Pergunte-nos qual está disponível.",
    imagem: "images/Tech/Acessorios/auriculares-sortidos.webp",
    categoria: "audio",
    marca: "Outras marcas"
  },
  {
    nome: "Apple EarPods USB-C",
    preco: "",
    descricao: "Auriculares com fio da Apple com ligação USB-C, com microfone e controlo de volume. Na caixa original.",
    imagem: "images/Tech/Acessorios/apple-earpods-usbc.webp",
    categoria: "audio",
    marca: "Apple"
  },
  {
    nome: "Auscultadores Sony PlayStation Pulse",
    preco: "",
    descricao: "Auscultadores sem fios da Sony para PlayStation, com som imersivo para jogar. Na caixa original.",
    imagem: "images/Tech/Acessorios/sony-pulse.webp",
    categoria: "audio",
    marca: "Sony"
  },
  {
    nome: "Carregador Magnético Apple Watch",
    preco: "",
    descricao: "Carregador magnético USB-C para Apple Watch. Basta encostar o relógio ao carregador. Na caixa original.",
    imagem: "images/Tech/Acessorios/carregador-apple-watch.webp",
    categoria: "carregadores",
    marca: "Apple",
    fotos: ["images/Tech/Acessorios/carregador-apple-watch-2.webp"]
  },
  {
    nome: "Capas de Silicone para iPhone",
    preco: "",
    descricao: "Capas macias de silicone para iPhone, que protegem o telemóvel e dão um toque de cor. Disponíveis em várias cores.",
    imagem: "images/Tech/Acessorios/capas-iphone-cores.webp",
    categoria: "capas",
    marca: "Outras marcas",
    fotos: ["images/Tech/Acessorios/capas-iphone-preto.webp"]
  },
  {
    nome: "Suportes de Telemóvel para Carro",
    preco: "",
    descricao: "Suportes com ventosa e fixação magnética para telemóvel, para usar no carro ou em qualquer superfície lisa.",
    imagem: "images/Tech/Acessorios/suportes-carro.webp",
    categoria: "acessorios",
    marca: "Outras marcas"
  },
  {
    nome: "Microfone com Suporte de Braço",
    preco: "",
    descricao: "Microfone com braço articulado, ideal para gravar vídeos, podcasts e fazer lives.",
    imagem: "images/Tech/Acessorios/microfone-braco.webp",
    categoria: "acessorios",
    marca: "Outras marcas"
  },
  {
    nome: "Tripé Selfie Stick Bluetooth",
    preco: "",
    descricao: "Tripé com vara de selfie e comando Bluetooth. Ideal para fotos, vídeos e conteúdo para redes sociais.",
    imagem: "images/Tech/Acessorios/tripe-selfie.webp",
    categoria: "acessorios",
    marca: "Outras marcas"
  },
  {
    nome: "Auriculares Xiaomi Redmi Buds",
    preco: "",
    descricao: "Auriculares Bluetooth Xiaomi Redmi Buds em vários modelos e cores. Pergunte-nos quais estão disponíveis.",
    imagem: "images/Tech/Acessorios/redmi-buds.webp",
    categoria: "audio",
    marca: "Xiaomi"
  },
  {
    nome: "Carregador Apple USB-C",
    preco: "",
    descricao: "Carregador de parede Apple com porta USB-C, para carregar o iPhone e outros dispositivos. Na caixa original.",
    imagem: "images/Tech/Acessorios/carregador-apple-usbc.webp",
    categoria: "carregadores",
    marca: "Apple"
  },
  {
    nome: "Capas de Pele para Telemóvel",
    preco: "",
    descricao: "Capas em pele sintética para telemóvel, com acabamento elegante e boa protecção.",
    imagem: "images/Tech/Acessorios/capas-pele.webp",
    categoria: "capas",
    marca: "Outras marcas",
    fotos: ["images/Tech/Acessorios/capas-pele-2.webp"]
  },
  {
    nome: "Capas e Películas de Privacidade Samsung",
    preco: "",
    descricao: "Capas e películas de privacidade para telemóveis Samsung. Protegem o aparelho e o ecrã contra olhares curiosos. Peça-nos o seu modelo.",
    imagem: "images/Tech/Acessorios/capas-privacidade.webp",
    categoria: "capas",
    marca: "Samsung",
    fotos: ["images/Tech/Acessorios/capas-privacidade-2.webp", "images/Tech/Acessorios/capas-privacidade-3.webp"]
  },
  {
    nome: "Capas Mode para iPhone",
    preco: "",
    descricao: "Capas coloridas para iPhone em tons de rosa e bordô, com acabamento macio ao toque.",
    imagem: "images/Tech/Acessorios/capas-mode.webp",
    categoria: "capas",
    marca: "Outras marcas"
  },
  {
    nome: "Ratos Logitech",
    preco: "",
    descricao: "Ratos Logitech para computador: modelos MX Master, MX Vertical, M185 e outros, com e sem fios. Na caixa original.",
    imagem: "images/Tech/Acessorios/ratos-logitech.webp",
    categoria: "acessorios",
    marca: "Logitech"
  },
  {
    nome: "Capas Rotativas para Tablet",
    preco: "",
    descricao: "Capas protectoras para tablet com base rotativa, para usar na vertical ou na horizontal.",
    imagem: "images/Tech/Acessorios/capas-tablet-rotativas.webp",
    categoria: "capas",
    marca: "Outras marcas"
  },
  {
    nome: "Capa Transparente i-Crystal",
    preco: "",
    descricao: "Capa transparente anti-amarelecimento, que mostra a cor original do telemóvel.",
    imagem: "images/Tech/Acessorios/capa-icrystal.webp",
    categoria: "capas",
    marca: "Outras marcas"
  },
  {
    nome: "Películas de Vidro Temperado",
    preco: "",
    descricao: "Películas de vidro temperado para proteger o ecrã, incluindo modelos de privacidade. Peça-nos o seu modelo.",
    imagem: "images/Tech/Acessorios/peliculas-vidro.webp",
    categoria: "capas",
    marca: "Outras marcas"
  },
  {
    nome: "S Pen Samsung Galaxy S24 Ultra",
    preco: "",
    descricao: "Caneta S Pen original para o Galaxy S24 Ultra. Na caixa original.",
    imagem: "images/Tech/Acessorios/s-pen-s24-ultra.webp",
    categoria: "acessorios",
    marca: "Samsung"
  },
  {
    nome: "Capas Anti-Queda para iPhone",
    preco: "",
    descricao: "Capas robustas anti-queda para iPhone, em vários modelos. Peça-nos o seu.",
    imagem: "images/Tech/Acessorios/capas-anti-queda.webp",
    categoria: "capas",
    marca: "Outras marcas"
  },
  {
    nome: "Carregador Samsung 45W",
    preco: "",
    descricao: "Carregador rápido Samsung de 45W para telemóveis e tablets Samsung. Na caixa original.",
    imagem: "images/Tech/Acessorios/carregador-samsung-45w.webp",
    categoria: "carregadores",
    marca: "Samsung"
  },
  {
    nome: "Capas com Teclado para Tablet",
    preco: "",
    descricao: "Capas com teclado para tablets Samsung e iPad. Modelos para Tab A9/A11, A9+, Pro 11, Pro 13, Air e A16. Peça-nos o seu modelo.",
    imagem: "images/Tech/Acessorios/capas-teclado-tablet.webp",
    categoria: "capas",
    marca: "Outras marcas",
    fotos: ["images/Tech/Acessorios/capas-teclado-tablet-29.webp", "images/Tech/Acessorios/capas-teclado-tablet-30.webp", "images/Tech/Acessorios/capas-teclado-tablet-31.webp", "images/Tech/Acessorios/capas-teclado-tablet-32.webp", "images/Tech/Acessorios/capas-teclado-tablet-33.webp"]
  },
  {
    nome: "Fogão SPJ",
    preco: "",
    descricao: "Fogão a gás com forno, em acabamento inox e preto. Robusto e fácil de limpar.",
    imagem: "images/Tech/Eletrodomesticos/fogao-spj.webp",
    categoria: "fogoes",
    marca: "SPJ"
  },
  {
    nome: "Micro-ondas Hisense",
    preco: "",
    descricao: "Micro-ondas Hisense de vários tamanhos, para aquecer e cozinhar de forma rápida. Na caixa original.",
    imagem: "images/Tech/Eletrodomesticos/micro-ondas-hisense.webp",
    categoria: "fogoes",
    marca: "Hisense"
  },
  {
    nome: "Fogão Smart Preto",
    preco: "",
    descricao: "Fogão a gás Smart com forno e acabamento preto. Elegante e prático para a cozinha.",
    imagem: "images/Tech/Eletrodomesticos/fogao-smart-preto.webp",
    categoria: "fogoes",
    marca: "Smart"
  },
  {
    nome: "Fogão Smart Inox",
    preco: "",
    descricao: "Fogão a gás Smart com forno e acabamento inox, com garantia.",
    imagem: "images/Tech/Eletrodomesticos/fogao-smart-inox.webp",
    categoria: "fogoes",
    marca: "Smart"
  },
  {
    nome: "Fogão Smart Vidro Preto",
    preco: "",
    descricao: "Fogão a gás Smart de queimadores largos, forno amplo e tampa de vidro preto.",
    imagem: "images/Tech/Eletrodomesticos/fogao-smart-vidro.webp",
    categoria: "fogoes",
    marca: "Smart"
  },
  {
    nome: "Grand Theft Auto (PS5)",
    preco: "",
    descricao: "Jogo Grand Theft Auto para PlayStation 5. Disponível em disco, selado.",
    imagem: "images/Tech/Jogos/gta-ps5.webp",
    categoria: "jogos",
    marca: "Rockstar",
    fotos: ["images/Tech/Jogos/gta-ps5-2.webp", "images/Tech/Jogos/gta-ps5-3.webp"]
  },
  {
    nome: "Jogos PS4 (vários títulos)",
    preco: "",
    descricao: "Jogos para PlayStation 4: desporto, corrida, aventura e para toda a família. Pergunte-nos pelo título que procura.",
    imagem: "images/Tech/Jogos/jogos-ps4.webp",
    categoria: "jogos",
    marca: "Outras marcas",
    fotos: ["images/Tech/Jogos/jogos-ps4-2.webp"]
  },
  {
    nome: "Call of Duty Modern Warfare (PS5)",
    preco: "",
    descricao: "Jogo de acção Call of Duty Modern Warfare para PlayStation 5. Selado, em disco.",
    imagem: "images/Tech/Jogos/cod-ps5.webp",
    categoria: "jogos",
    marca: "Activision",
    fotos: ["images/Tech/Jogos/cod-ps5-2.webp"]
  },
  {
    nome: "Comandos DualSense PS5",
    preco: "",
    descricao: "Comandos sem fios DualSense para PlayStation 5 em várias cores. Na caixa original.",
    imagem: "images/Tech/Jogos/comandos-dualsense.webp",
    categoria: "comandos",
    marca: "Sony"
  },
  {
    nome: "NBA 2K27 (PS5)",
    preco: "",
    descricao: "Jogo de basquetebol NBA 2K27 para PlayStation 5, em disco, selado.",
    imagem: "images/Tech/Jogos/nba2k27-ps5.webp",
    categoria: "jogos",
    marca: "2K"
  },
  {
    nome: "007 First Light (PS5)",
    preco: "",
    descricao: "Jogo de acção e espionagem 007 First Light para PlayStation 5, em disco, selado.",
    imagem: "images/Tech/Jogos/007-first-light-ps5.webp",
    categoria: "jogos",
    marca: "IO Interactive"
  },
  {
    nome: "PlayStation 5 Slim",
    preco: "54.000 MT",
    descricao: "Consola PlayStation 5 Slim de 1TB, na caixa original. Em promoção.",
    imagem: "images/Tech/Consolas/playstation-5-slim.webp",
    selo: "Promoção",
    categoria: "consolas",
    marca: "Sony"
  },
  {
    nome: "Smart TV Sylnix 43\"",
    preco: "",
    descricao: "Smart TV de 43 polegadas com acesso a YouTube e outras aplicações. Na caixa original.",
    imagem: "images/Tech/TVs/smart-tv-43-sylnix.webp",
    categoria: "televisao",
    marca: "Sylnix"
  },
  {
    nome: "Android TV Sylnix 50\" 4K",
    preco: "",
    descricao: "Android TV de 50 polegadas com resolução 4K Ultra HD e HDR. Na caixa original.",
    imagem: "images/Tech/TVs/android-tv-50-sylnix.webp",
    categoria: "televisao",
    marca: "Sylnix"
  },
  {
    nome: "Sky City LED TV",
    preco: "",
    descricao: "Televisão Sky City LED, com imagem nítida e ligações para vários dispositivos. Na caixa original.",
    imagem: "images/Tech/TVs/sky-city-led.webp",
    categoria: "televisao",
    marca: "Sky City",
    fotos: ["images/Tech/TVs/sky-city-led-2.webp"]
  },
  {
    nome: "Smart TV Sky City 55\"",
    preco: "",
    descricao: "Smart LED TV de 55 polegadas com aplicações como Netflix e YouTube. Na caixa original.",
    imagem: "images/Tech/TVs/sky-city-55.webp",
    categoria: "televisao",
    marca: "Sky City"
  },
  {
    nome: "Smart TV Sky City 43\"",
    preco: "",
    descricao: "Smart LED TV de 43 polegadas com aplicações como Netflix e YouTube. Na caixa original.",
    imagem: "images/Tech/TVs/sky-city-43.webp",
    categoria: "televisao",
    marca: "Sky City"
  },
  {
    nome: "Redmi Note 12 Pro 5G",
    preco: "15.500 MT",
    descricao: "Telemóvel novo, na caixa original. Garantia: 3 meses.\n\nVersão: 6GB RAM | 128GB ROM — 15.500 MT\n\nContacte-nos para confirmar as cores em stock.",
    imagem: "images/Tech/Telemoveis/redmi-note-12-pro.webp",
    categoria: "telemoveis",
    marca: "Xiaomi",
    fotos: ["images/Tech/Telemoveis/redmi-note-12-pro-2.webp"]
  },
  {
    nome: "Redmi Note 13 Pro 5G",
    preco: "A partir de 17.500 MT",
    descricao: "Telemóvel novo, na caixa original. Garantia: 3 meses.\n\nVersões e preços:\n• 8GB RAM | 128GB ROM — 17.500 MT\n• 12GB RAM | 256GB ROM — 18.000 MT\n• 12GB RAM | 512GB ROM — 19.000 MT\n\nContacte-nos para confirmar as cores em stock.",
    imagem: "images/Tech/Telemoveis/redmi-note-13-pro.webp",
    categoria: "telemoveis",
    marca: "Xiaomi",
    fotos: ["images/Tech/Telemoveis/redmi-note-13-pro-2.webp"]
  },
  {
    nome: "Redmi Note 13 Pro+ 5G",
    preco: "",
    descricao: "Telemóvel novo, na caixa original. Contacte-nos para saber o preço e as cores em stock.",
    imagem: "images/Tech/Telemoveis/redmi-note-13-pro-plus.webp",
    categoria: "telemoveis",
    marca: "Xiaomi"
  },
  {
    nome: "Redmi Note 14 Pro+ 5G",
    preco: "A partir de 28.000 MT",
    descricao: "Telemóvel novo, na caixa original. Garantia: 1 ano.\n\nVersões e preços:\n• 8GB RAM | 256GB ROM — 28.000 MT\n• 16GB RAM | 512GB ROM — 29.000 MT\n\nContacte-nos para confirmar as cores em stock.",
    imagem: "images/Tech/Telemoveis/redmi-note-14-pro-plus.webp",
    categoria: "telemoveis",
    marca: "Xiaomi"
  },
  {
    nome: "Redmi Note 11 Pro",
    preco: "13.500 MT",
    descricao: "Telemóvel novo, na caixa original. Garantia: 3 meses.\n\nVersão: Note 11 Pro 5G · 12GB RAM | 256GB ROM — 13.500 MT\n\nContacte-nos para confirmar as cores em stock.",
    imagem: "images/Tech/Telemoveis/redmi-note-11-pro.webp",
    categoria: "telemoveis",
    marca: "Xiaomi"
  },
  {
    nome: "Redmi Note 15 (Pro+, Pro e normal)",
    preco: "A partir de 18.000 MT",
    descricao: "Telemóvel novo, na caixa original. Garantia: 1 ano.\n\nVersões e preços:\n• Note 15 · 6GB RAM | 128GB ROM — 18.000 MT\n• Note 15 · 8GB RAM | 256GB ROM — 20.000 MT\n• Note 15 Pro · 8GB RAM | 256GB ROM — 27.000 MT\n• Note 15 Pro+ 5G Global · 8GB RAM | 256GB ROM — 31.500 MT\n• Note 15 Pro+ 5G · 8GB RAM | 256GB ROM — 32.000 MT\n• Note 15 Pro+ 5G Índia · 12GB RAM | 256GB ROM — 33.000 MT\n• Note 15 Pro+ 5G · 12GB RAM | 256GB ROM — 33.500 MT\n• Note 15 Pro+ 5G · 12GB RAM | 512GB ROM — 37.000 MT\n\nContacte-nos para confirmar as cores em stock.",
    imagem: "images/Tech/Telemoveis/redmi-note-15.webp",
    categoria: "telemoveis",
    marca: "Xiaomi"
  },
  {
    nome: "Redmi A5",
    preco: "A partir de 9.800 MT",
    descricao: "Telemóvel novo, na caixa original. Garantia: 1 ano.\n\nVersões e preços:\n• 4GB RAM | 64GB ROM — 9.800 MT\n• 4GB RAM | 128GB ROM — 10.600 MT\n\nContacte-nos para confirmar as cores em stock.",
    imagem: "images/Tech/Telemoveis/redmi-a5.webp",
    categoria: "telemoveis",
    marca: "Xiaomi"
  },
  {
    nome: "Redmi A7",
    preco: "9.700 MT",
    descricao: "Telemóvel novo, na caixa original. Garantia: 1 ano.\n\nVersão: 3GB RAM | 64GB ROM — 9.700 MT\n\nContacte-nos para confirmar as cores em stock.",
    imagem: "images/Tech/Telemoveis/redmi-a7.webp",
    categoria: "telemoveis",
    marca: "Xiaomi"
  },
  {
    nome: "Redmi A7 Pro",
    preco: "A partir de 10.800 MT",
    descricao: "Telemóvel novo, na caixa original. Garantia: 1 ano.\n\nVersões e preços:\n• 4GB RAM | 64GB ROM — 10.800 MT\n• 4GB RAM | 128GB ROM — 11.800 MT\n\nContacte-nos para confirmar as cores em stock.",
    imagem: "images/Tech/Telemoveis/redmi-a7-pro.webp",
    categoria: "telemoveis",
    marca: "Xiaomi"
  },
  {
    nome: "Redmi 15",
    preco: "A partir de 14.500 MT",
    descricao: "Telemóvel novo, na caixa original. Garantia: 1 ano.\n\nVersões e preços:\n• Redmi 15 4G · 6GB RAM | 128GB ROM — 14.500 MT\n• Redmi 15 · 8GB RAM | 256GB ROM — 16.300 MT\n\nContacte-nos para confirmar as cores em stock.",
    imagem: "images/Tech/Telemoveis/redmi-15.webp",
    categoria: "telemoveis",
    marca: "Xiaomi"
  },
  {
    nome: "Redmi 15C",
    preco: "A partir de 11.800 MT",
    descricao: "Telemóvel novo, na caixa original. Garantia: 1 ano.\n\nVersões e preços:\n• 4GB RAM | 128GB ROM — 11.800 MT\n• 8GB RAM | 256GB ROM — 13.000 MT\n\nContacte-nos para confirmar as cores em stock.",
    imagem: "images/Tech/Telemoveis/redmi-15c.webp",
    categoria: "telemoveis",
    marca: "Xiaomi"
  },
  {
    nome: "Samsung Galaxy A05",
    preco: "",
    descricao: "Telemóvel novo, na caixa original. Contacte-nos para saber o preço e as cores em stock.",
    imagem: "images/Tech/Telemoveis/galaxy-a05.webp",
    categoria: "telemoveis",
    marca: "Samsung"
  },
  {
    nome: "Samsung Galaxy A06",
    preco: "A partir de 9.800 MT",
    descricao: "Telemóvel novo, na caixa original. Garantia: 1 ano.\n\nVersões e preços:\n• 4GB RAM | 64GB ROM — 9.800 MT\n• 4GB RAM | 128GB ROM — 10.500 MT\n\nContacte-nos para confirmar as cores em stock.",
    imagem: "images/Tech/Telemoveis/galaxy-a06.webp",
    categoria: "telemoveis",
    marca: "Samsung",
    fotos: ["images/Tech/Telemoveis/galaxy-a06-2.webp"]
  },
  {
    nome: "Samsung Galaxy A15",
    preco: "",
    descricao: "Telemóvel novo, na caixa original. Contacte-nos para saber o preço e as cores em stock.",
    imagem: "images/Tech/Telemoveis/galaxy-a15.webp",
    categoria: "telemoveis",
    marca: "Samsung"
  },
  {
    nome: "Samsung Galaxy A17 5G",
    preco: "A partir de 14.400 MT",
    descricao: "Telemóvel novo, na caixa original. Garantia: 1 ano.\n\nVersões e preços:\n• 4GB RAM | 128GB ROM — 14.400 MT\n• 8GB RAM | 256GB ROM — 20.000 MT\n\nContacte-nos para confirmar as cores em stock.",
    imagem: "images/Tech/Telemoveis/galaxy-a17-5g.webp",
    categoria: "telemoveis",
    marca: "Samsung",
    fotos: ["images/Tech/Telemoveis/galaxy-a17-5g-2.webp"]
  },
  {
    nome: "Samsung Galaxy A20s",
    preco: "8.800 MT",
    descricao: "Telemóvel novo, na caixa original. Garantia: 1 ano.\n\nVersão: 8GB RAM | 128GB ROM — 8.800 MT\n\nContacte-nos para confirmar as cores em stock.",
    imagem: "images/Tech/Telemoveis/galaxy-a20s.webp",
    categoria: "telemoveis",
    marca: "Samsung"
  },
  {
    nome: "Samsung Galaxy A25 5G",
    preco: "",
    descricao: "Telemóvel novo, na caixa original. Contacte-nos para saber o preço e as cores em stock.",
    imagem: "images/Tech/Telemoveis/galaxy-a25-5g.webp",
    categoria: "telemoveis",
    marca: "Samsung"
  },
  {
    nome: "Samsung Galaxy A26 5G",
    preco: "A partir de 18.500 MT",
    descricao: "Telemóvel novo, na caixa original. Garantia: 1 ano.\n\nVersões e preços:\n• 6GB RAM | 128GB ROM — 18.500 MT\n• 8GB RAM | 256GB ROM — 22.700 MT\n\nContacte-nos para confirmar as cores em stock.",
    imagem: "images/Tech/Telemoveis/galaxy-a26-5g.webp",
    categoria: "telemoveis",
    marca: "Samsung",
    fotos: ["images/Tech/Telemoveis/galaxy-a26-5g-2.webp", "images/Tech/Telemoveis/galaxy-a26-5g-3.webp"]
  },
  {
    nome: "Samsung Galaxy A35 5G",
    preco: "",
    descricao: "Telemóvel novo, na caixa original. Contacte-nos para saber o preço e as cores em stock.",
    imagem: "images/Tech/Telemoveis/galaxy-a35-5g.webp",
    categoria: "telemoveis",
    marca: "Samsung"
  },
  {
    nome: "Samsung Galaxy A36 5G",
    preco: "A partir de 21.400 MT",
    descricao: "Telemóvel novo, na caixa original. Garantia: 1 ano.\n\nVersões e preços:\n• 6GB RAM | 128GB ROM — 21.400 MT\n• 8GB RAM | 128GB ROM — 23.000 MT\n• 8GB RAM | 256GB ROM — 24.800 MT\n\nContacte-nos para confirmar as cores em stock.",
    imagem: "images/Tech/Telemoveis/galaxy-a36-5g.webp",
    categoria: "telemoveis",
    marca: "Samsung"
  },
  {
    nome: "Samsung Galaxy A56 5G",
    preco: "A partir de 26.000 MT",
    descricao: "Telemóvel novo, na caixa original. Garantia: 1 ano.\n\nVersões e preços:\n• 8GB RAM | 128GB ROM — 26.000 MT\n• 8GB RAM | 256GB ROM — 29.000 MT\n\nContacte-nos para confirmar as cores em stock.",
    imagem: "images/Tech/Telemoveis/galaxy-a56-5g.webp",
    categoria: "telemoveis",
    marca: "Samsung",
    fotos: ["images/Tech/Telemoveis/galaxy-a56-5g-2.webp"]
  },
  {
    nome: "Samsung Galaxy A57 5G",
    preco: "A partir de 29.000 MT",
    descricao: "Telemóvel novo, na caixa original. Garantia: 1 ano.\n\nVersões e preços:\n• 6GB RAM | 128GB ROM — 29.000 MT\n• 8GB RAM | 256GB ROM — 32.000 MT\n\nContacte-nos para confirmar as cores em stock.",
    imagem: "images/Tech/Telemoveis/galaxy-a57-5g.webp",
    categoria: "telemoveis",
    marca: "Samsung",
    fotos: ["images/Tech/Telemoveis/galaxy-a57-5g-2.webp"]
  },
  {
    nome: "Samsung Galaxy M17e 5G",
    preco: "",
    descricao: "Telemóvel novo, na caixa original. Contacte-nos para saber o preço e as cores em stock.",
    imagem: "images/Tech/Telemoveis/galaxy-m17e-5g.webp",
    categoria: "telemoveis",
    marca: "Samsung"
  },
  {
    nome: "Samsung Galaxy S20+ 5G",
    preco: "",
    descricao: "Telemóvel novo, na caixa original. Contacte-nos para saber o preço e as cores em stock.",
    imagem: "images/Tech/Telemoveis/galaxy-s20-plus-5g.webp",
    categoria: "telemoveis",
    marca: "Samsung"
  },
  {
    nome: "Samsung Galaxy S20 Ultra 5G",
    preco: "",
    descricao: "Telemóvel novo, na caixa original. Contacte-nos para saber o preço e as cores em stock.",
    imagem: "images/Tech/Telemoveis/galaxy-s20-ultra-5g.webp",
    categoria: "telemoveis",
    marca: "Samsung"
  },
  {
    nome: "Samsung Galaxy S21 FE 5G",
    preco: "",
    descricao: "Telemóvel novo, na caixa original. Contacte-nos para saber o preço e as cores em stock.",
    imagem: "images/Tech/Telemoveis/galaxy-s21-fe-5g.webp",
    categoria: "telemoveis",
    marca: "Samsung"
  },
  {
    nome: "Samsung Galaxy S21 Ultra 5G",
    preco: "",
    descricao: "Telemóvel novo, na caixa original. Contacte-nos para saber o preço e as cores em stock.",
    imagem: "images/Tech/Telemoveis/galaxy-s21-ultra-5g.webp",
    categoria: "telemoveis",
    marca: "Samsung"
  },
  {
    nome: "Samsung Galaxy S22+",
    preco: "",
    descricao: "Telemóvel novo, na caixa original. Contacte-nos para saber o preço e as cores em stock.",
    imagem: "images/Tech/Telemoveis/galaxy-s22-plus.webp",
    categoria: "telemoveis",
    marca: "Samsung"
  },
  {
    nome: "Samsung Galaxy S22 Ultra",
    preco: "",
    descricao: "Telemóvel novo, na caixa original. Contacte-nos para saber o preço e as cores em stock.",
    imagem: "images/Tech/Telemoveis/galaxy-s22-ultra.webp",
    categoria: "telemoveis",
    marca: "Samsung"
  },
  {
    nome: "Samsung Galaxy S23 Ultra",
    preco: "",
    descricao: "Telemóvel novo, na caixa original. Contacte-nos para saber o preço e as cores em stock.",
    imagem: "images/Tech/Telemoveis/galaxy-s23-ultra.webp",
    categoria: "telemoveis",
    marca: "Samsung",
    fotos: ["images/Tech/Telemoveis/galaxy-s23-ultra-2.webp"]
  },
  {
    nome: "Samsung Galaxy S25 Ultra",
    preco: "",
    descricao: "Telemóvel novo, na caixa original. Contacte-nos para saber o preço e as cores em stock.",
    imagem: "images/Tech/Telemoveis/galaxy-s25-ultra.webp",
    categoria: "telemoveis",
    marca: "Samsung",
    fotos: ["images/Tech/Telemoveis/galaxy-s25-ultra-2.webp"]
  },
  {
    nome: "iPhone 11 (várias cores)",
    preco: "A partir de 16.500 MT",
    descricao: "iPhone activado (reforb), testado e pronto a usar. Garantia: 21 dias. Não fazemos trocas por diferença nem devolução de valores.\n\nVersões e preços:\n• 64GB — 16.500 MT\n• 128GB — 18.000 MT\n\nContacte-nos para confirmar as cores em stock.",
    imagem: "images/Tech/Telemoveis/iphone-11-cores.webp",
    categoria: "telemoveis",
    marca: "Apple",
    fotos: ["images/Tech/Telemoveis/iphone-11-cores-2.webp"]
  },
  {
    nome: "iPhone XR (várias cores)",
    preco: "A partir de 14.000 MT",
    descricao: "iPhone activado (reforb), testado e pronto a usar. Garantia: 21 dias. Não fazemos trocas por diferença nem devolução de valores.\n\nVersões e preços:\n• 64GB — 14.000 MT\n• 128GB — 15.500 MT\n\nContacte-nos para confirmar as cores em stock.",
    imagem: "images/Tech/Telemoveis/iphone-xr-cores.webp",
    categoria: "telemoveis",
    marca: "Apple"
  },
  {
    nome: "iPhone 12 (várias cores)",
    preco: "A partir de 19.000 MT",
    descricao: "iPhone activado (reforb), testado e pronto a usar. Garantia: 21 dias. Não fazemos trocas por diferença nem devolução de valores.\n\nVersões e preços:\n• 64GB — 19.000 MT\n• 128GB — 20.500 MT\n• 256GB — 21.500 MT\n\nContacte-nos para confirmar as cores em stock.",
    imagem: "images/Tech/Telemoveis/iphone-12-cores.webp",
    categoria: "telemoveis",
    marca: "Apple"
  },
  {
    nome: "iPhone 12 Pro",
    preco: "26.500 MT",
    descricao: "iPhone activado (reforb), testado e pronto a usar. Garantia: 21 dias. Não fazemos trocas por diferença nem devolução de valores.\n\nVersão: 256GB — 26.500 MT\n\nContacte-nos para confirmar as cores em stock.",
    imagem: "images/Tech/Telemoveis/iphone-12-pro.webp",
    categoria: "telemoveis",
    marca: "Apple",
    fotos: ["images/Tech/Telemoveis/iphone-12-pro-2.webp"]
  },
  {
    nome: "iPhone 13 (várias cores)",
    preco: "A partir de 25.500 MT",
    descricao: "iPhone activado (reforb), testado e pronto a usar. Garantia: 21 dias. Não fazemos trocas por diferença nem devolução de valores.\n\nVersões e preços:\n• 128GB — 25.500 MT\n• 256GB — 27.000 MT\n\nContacte-nos para confirmar as cores em stock.",
    imagem: "images/Tech/Telemoveis/iphone-13-cores.webp",
    categoria: "telemoveis",
    marca: "Apple",
    fotos: ["images/Tech/Telemoveis/iphone-13-verde.webp"]
  },
  {
    nome: "iPhone 13 Pro",
    preco: "A partir de 34.500 MT",
    descricao: "iPhone activado (reforb), testado e pronto a usar. Garantia: 21 dias. Não fazemos trocas por diferença nem devolução de valores.\n\nVersões e preços:\n• 128GB — 34.500 MT\n• 256GB — 36.000 MT\n• 512GB — 36.500 MT\n• 1TB — 37.000 MT\n\nContacte-nos para confirmar as cores em stock.",
    imagem: "images/Tech/Telemoveis/iphone-13-pro.webp",
    categoria: "telemoveis",
    marca: "Apple",
    fotos: ["images/Tech/Telemoveis/iphone-13-pro-verde.webp"]
  },
  {
    nome: "iPhone 14",
    preco: "29.000 MT",
    descricao: "iPhone activado (reforb), testado e pronto a usar. Garantia: 21 dias. Não fazemos trocas por diferença nem devolução de valores.\n\nVersão: 128GB — 29.000 MT\n\nContacte-nos para confirmar as cores em stock.",
    imagem: "images/Tech/Telemoveis/iphone-14.webp",
    categoria: "telemoveis",
    marca: "Apple"
  },
  {
    nome: "iPhone 14 Pro",
    preco: "A partir de 42.200 MT",
    descricao: "iPhone activado (reforb), testado e pronto a usar. Garantia: 21 dias. Não fazemos trocas por diferença nem devolução de valores.\n\nVersões e preços:\n• 128GB — 42.200 MT\n• 256GB — 43.000 MT\n\nContacte-nos para confirmar as cores em stock.",
    imagem: "images/Tech/Telemoveis/iphone-14-pro.webp",
    categoria: "telemoveis",
    marca: "Apple",
    fotos: ["images/Tech/Telemoveis/iphone-14-cores.webp"]
  },
  {
    nome: "iPhone 15 Pro",
    preco: "",
    descricao: "Telemóvel novo, na caixa original. Contacte-nos para saber o preço e as cores em stock.",
    imagem: "images/Tech/Telemoveis/iphone-15-pro.webp",
    categoria: "telemoveis",
    marca: "Apple"
  },
  {
    nome: "Coluna Bluetooth Boombox",
    preco: "",
    descricao: "Coluna Bluetooth portátil potente, com graves fortes e resistência a salpicos. Na caixa original.",
    imagem: "images/Tech/Audio/coluna-boombox.webp",
    categoria: "audio",
    marca: "Outras marcas",
    fotos: ["images/Tech/Audio/coluna-boombox-2.webp"]
  },
  {
    nome: "Coluna Boombox RGB",
    preco: "",
    descricao: "Coluna Bluetooth portátil com luzes RGB e som potente, ideal para festas. Na caixa original.",
    imagem: "images/Tech/Audio/coluna-boombox-rgb.webp",
    categoria: "audio",
    marca: "Outras marcas",
    fotos: ["images/Tech/Audio/coluna-boombox-rgb-2.webp"]
  },
  {
    nome: "Coluna PartyBox Club",
    preco: "",
    descricao: "Coluna de festa com luzes e som potente, pronta para animar qualquer evento. Na caixa original.",
    imagem: "images/Tech/Audio/partybox-club.webp",
    categoria: "audio",
    marca: "JBL",
    fotos: ["images/Tech/Audio/partybox-club-2.webp"]
  },
  {
    nome: "Coluna Portátil M113 II",
    preco: "",
    descricao: "Coluna Bluetooth de estilo retro, com mais de 40 horas de reprodução. Na caixa original.",
    imagem: "images/Tech/Audio/coluna-m113.webp",
    categoria: "audio",
    marca: "Outras marcas"
  },
  {
    nome: "Coluna Portátil M18 II",
    preco: "",
    descricao: "Coluna Bluetooth de estilo retro, com mais de 40 horas de reprodução. Na caixa original.",
    imagem: "images/Tech/Audio/coluna-m18.webp",
    categoria: "audio",
    marca: "Outras marcas"
  },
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
    preco: "59.000 MT",
    descricao: "Telemóvel dobrável da Samsung: ecrã grande que se abre como um tablet e se fecha para caber no bolso.\n\nVersão: 512GB — 59.000 MT\n\nContacte-nos para confirmar as cores em stock.",
    imagem: "images/Tech/Samsung/galaxy-z-fold5.webp",
    categoria: "telemoveis",
    marca: "Samsung"
  },
  {
    nome: "Impressora Canon PIXMA G2410",
    preco: "17.000 MT",
    descricao: "Impressora multifuncional 3 em 1 (imprime, copia e digitaliza), colorida e Wi-Fi, com depósito de tinta integrado (MegaTank): alto rendimento e baixo custo por página.",
    imagem: "images/Tech/Impressoras/canon-pixma-g2410.webp",
    categoria: "impressoras",
    marca: "Canon"
  },
  {
    nome: "Impressora Epson EcoTank L3252",
    preco: "19.500 MT",
    descricao: "Impressora multifuncional Wi-Fi com sistema EcoTank de tinta recarregável. Imprime, copia e digitaliza. Wi-Fi Direct e USB, resolução até 5760 x 1440 dpi e consumo de energia muito baixo. Custo de impressão por página muito baixo.",
    imagem: "images/Tech/Impressoras/epson-ecotank-l3252.webp",
    categoria: "impressoras",
    marca: "Epson"
  },
  {
    nome: "Impressora HP DeskJet",
    preco: "7.000 MT",
    descricao: "Impressora multifuncional compacta HP DeskJet 2320: imprime, copia e digitaliza, a cores. Para uso particular, em casa (máximo 2 a 3 utilizadores). Não recomendada para uso comercial, como papelaria, porque se danifica depressa.",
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
    preco: "16.500 MT",
    descricao: "iPhone 11 com 64GB de armazenamento. Câmara dupla, ecrã Liquid Retina e ótima bateria. Activado (reforb). Garantia: 21 dias. Não fazemos trocas por diferença nem devolução de valores.",
    imagem: "images/Tech/Apple/iphone11.jpg",
    categoria: "telemoveis",
    marca: "Apple"
  },
  {
    nome: "iPhone 12 (64GB)",
    preco: "19.000 MT",
    descricao: "iPhone 12 com 64GB, ecrã OLED, 5G e câmara dupla. Desempenho rápido e design moderno. Activado (reforb). Garantia: 21 dias. Não fazemos trocas por diferença nem devolução de valores.",
    imagem: "images/Tech/Apple/iphone12.jpg",
    categoria: "telemoveis",
    marca: "Apple"
  },
  {
    nome: "iPhone 13 (128GB)",
    preco: "25.500 MT",
    descricao: "iPhone 13 com 128GB: bateria que dura o dia todo, câmara melhorada e ecrã OLED. Activado (reforb). Garantia: 21 dias. Não fazemos trocas por diferença nem devolução de valores.",
    imagem: "images/Tech/Apple/iphone13.jpg",
    categoria: "telemoveis",
    marca: "Apple"
  },
  {
    nome: "iPhone 17 (256GB)",
    preco: "89.000 MT",
    descricao: "iPhone 17 com 256GB de armazenamento. A geração mais recente da Apple. Activado (reforb). Garantia: 3 meses. Não fazemos trocas por diferença nem devolução de valores.",
    imagem: "images/Tech/Apple/iphone17.jpg",
    categoria: "telemoveis",
    marca: "Apple"
  },
  {
    nome: "Samsung Galaxy A07",
    preco: "A partir de 10.000 MT",
    descricao: "Telemóvel novo, na caixa original. Garantia: 1 ano.\n\nVersões e preços:\n• 4GB RAM | 64GB ROM — 10.000 MT\n• 4GB RAM | 128GB ROM — 10.800 MT\n\nContacte-nos para confirmar as cores em stock.",
    imagem: "images/Tech/Samsung/samsung-17.jpg",
    categoria: "telemoveis",
    marca: "Samsung"
  },
  {
    nome: "Samsung Galaxy A37 5G",
    preco: "A partir de 23.500 MT",
    descricao: "Telemóvel novo, na caixa original. Garantia: 1 ano.\n\nVersões e preços:\n• 6GB RAM | 128GB ROM — 23.500 MT\n• 8GB RAM | 128GB ROM — 25.500 MT\n• 8GB RAM | 256GB ROM — 27.000 MT\n\nContacte-nos para confirmar as cores em stock.",
    imagem: "images/Tech/Samsung/samsung-a53.jpg",
    categoria: "telemoveis",
    marca: "Samsung"
  },
  {
    nome: "PlayStation 4 Slim 500GB",
    preco: "19.500 MT",
    descricao: "Consola PlayStation 4 Slim com 500GB. Milhares de jogos disponíveis para toda a família.",
    imagem: "images/Tech/Consolas/ps4.jpg",
    selo: "Promoção",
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
  },
  {
    nome: "Xiaomi Smart Band 10",
    preco: "",
    descricao: "Pulseira inteligente Xiaomi Smart Band 10, na caixa. Disponível na edição cerâmica e em rosa. Preço e disponibilidade no WhatsApp.",
    imagem: "images/Tech/Smartwatch/smart-band-10-ceramica.webp",
    categoria: "smartwatch",
    marca: "Xiaomi",
    cores: [
      { nome: "Edição cerâmica", hex: "#e7e2d8", imagem: "images/Tech/Smartwatch/smart-band-10-ceramica.webp" },
      { nome: "Rosa", hex: "#f0b9c8", imagem: "images/Tech/Smartwatch/smart-band-10-rosa.webp" }
    ]
  },
  {
    nome: "Xiaomi Smart Band 11 Active",
    preco: "",
    descricao: "Pulseira inteligente Xiaomi Smart Band 11 Active, na caixa. Preço e disponibilidade no WhatsApp.",
    imagem: "images/Tech/Smartwatch/smart-band-11-active.webp",
    categoria: "smartwatch",
    marca: "Xiaomi"
  },
  {
    nome: "Xiaomi Redmi Watch 6",
    preco: "",
    descricao: "Smartwatch Xiaomi Redmi Watch 6, na caixa. Preço e disponibilidade no WhatsApp.",
    imagem: "images/Tech/Smartwatch/redmi-watch-6.webp",
    categoria: "smartwatch",
    marca: "Xiaomi"
  },
  {
    nome: "Xiaomi Redmi Watch 6 Lite",
    preco: "",
    descricao: "Smartwatch Xiaomi Redmi Watch 6 Lite, na caixa. Preço e disponibilidade no WhatsApp.",
    imagem: "images/Tech/Smartwatch/redmi-watch-6-lite.webp",
    categoria: "smartwatch",
    marca: "Xiaomi"
  },
  {
    nome: "Xiaomi Redmi Watch 5 Active",
    preco: "",
    descricao: "Smartwatch Xiaomi Redmi Watch 5 Active, na caixa. Preço e disponibilidade no WhatsApp.",
    imagem: "images/Tech/Smartwatch/redmi-watch-5-active.webp",
    categoria: "smartwatch",
    marca: "Xiaomi"
  },
  {
    nome: "Xiaomi Redmi Watch 6 Active (várias cores)",
    preco: "",
    descricao: "Smartwatch Xiaomi Redmi Watch 6 Active, na caixa. Disponível em preto, cinzento claro e pêssego. Preço e disponibilidade no WhatsApp.",
    imagem: "images/Tech/Smartwatch/redmi-watch-6-active-preto.webp",
    categoria: "smartwatch",
    marca: "Xiaomi",
    cores: [
      { nome: "Preto", hex: "#1a1a1a", imagem: "images/Tech/Smartwatch/redmi-watch-6-active-preto.webp" },
      { nome: "Cinzento claro", hex: "#bcbcc0", imagem: "images/Tech/Smartwatch/redmi-watch-6-active-cinzento.webp" },
      { nome: "Pêssego", hex: "#f2a77f", imagem: "images/Tech/Smartwatch/redmi-watch-6-active-pessego.webp" }
    ]
  },
  {
    nome: "Samsung Galaxy Fit3 (várias cores)",
    preco: "",
    descricao: "Pulseira inteligente Samsung Galaxy Fit3, na caixa. Disponível em prateado, rosa e grafite. Preço e disponibilidade no WhatsApp.",
    imagem: "images/Tech/Smartwatch/galaxy-fit3-branco.webp",
    categoria: "smartwatch",
    marca: "Samsung",
    cores: [
      { nome: "Prateado", hex: "#d9d9dc", imagem: "images/Tech/Smartwatch/galaxy-fit3-branco.webp" },
      { nome: "Rosa", hex: "#f0b9b0", imagem: "images/Tech/Smartwatch/galaxy-fit3-rosa.webp" },
      { nome: "Grafite", hex: "#4a4d52", imagem: "images/Tech/Smartwatch/galaxy-fit3-grafite.webp" }
    ]
  },
  {
    nome: "Smartwatch T800 Ultra",
    preco: "",
    descricao: "Smartwatch T800 Ultra com ecrã de 1,99 polegadas e carregamento sem fios, na caixa selada. Preço e disponibilidade no WhatsApp.",
    imagem: "images/Tech/Smartwatch/t800-ultra.webp",
    categoria: "smartwatch",
    marca: "Outras marcas"
  },
  {
    nome: "Smartwatch com Bracelete de Silicone Azul-escuro",
    preco: "",
    descricao: "Smartwatch de ecrã quadrado com bracelete de silicone azul-escuro, na caixa. Preço e disponibilidade no WhatsApp.",
    imagem: "images/Tech/Smartwatch/smartwatch-quadrado-azul.webp",
    categoria: "smartwatch",
    marca: "Outras marcas"
  },
  {
    nome: "Smartwatch Redondo com Bracelete de Pele Rosa",
    preco: "",
    descricao: "Smartwatch redondo com bracelete de pele rosa. Preço e disponibilidade no WhatsApp.",
    imagem: "images/Tech/Smartwatch/smartwatch-redondo-rosa.webp",
    categoria: "smartwatch",
    marca: "Outras marcas"
  },
  {
    nome: "Smartwatch Preto com Bracelete de Silicone",
    preco: "",
    descricao: "Smartwatch preto de ecrã quadrado com bracelete de silicone. Preço e disponibilidade no WhatsApp.",
    imagem: "images/Tech/Smartwatch/smartwatch-preto-silicone.webp",
    categoria: "smartwatch",
    marca: "Outras marcas"
  },
  {
    nome: "Impressora HP LaserJet M111w",
    preco: "",
    descricao: "Impressora laser monocromática compacta com Wi-Fi, ideal para casa e pequeno escritório.\n\nProduto selado, na caixa. Contacte-nos para saber o preço e a disponibilidade.",
    imagem: "images/Tech/Impressoras/hp-laserjet-m111w-1.webp",
    categoria: "impressoras",
    marca: "HP"
  },
  {
    nome: "Impressora HP Laser 107a",
    preco: "",
    descricao: "Impressora laser monocromática simples e económica, para impressão de documentos a preto e branco.\n\nProduto selado, na caixa. Contacte-nos para saber o preço e a disponibilidade.",
    imagem: "images/Tech/Impressoras/hp-laser-107a-1.webp",
    categoria: "impressoras",
    marca: "HP"
  },
  {
    nome: "Impressora HP LaserJet Pro 4003dn",
    preco: "",
    descricao: "Impressora laser monocromática profissional, com impressão frente e verso automática e ligação de rede. Para escritórios e empresas.\n\nProduto selado, na caixa. Contacte-nos para saber o preço e a disponibilidade.",
    imagem: "images/Tech/Impressoras/hp-laserjet-pro-4003dn-1.webp",
    categoria: "impressoras",
    marca: "HP"
  },
  {
    nome: "Impressora HP Color LaserJet Pro MFP M479fdw",
    preco: "",
    descricao: "Multifuncional laser a cores (imprime, copia, digitaliza e fax), com Wi-Fi, ecrã táctil e digitalização frente e verso numa só passagem. Para escritórios exigentes.\n\nProduto selado, na caixa. Contacte-nos para saber o preço e a disponibilidade.",
    imagem: "images/Tech/Impressoras/hp-color-laserjet-pro-m479fdw-1.webp",
    categoria: "impressoras",
    marca: "HP"
  },
  {
    nome: "Impressora HP LaserJet MFP M141w",
    preco: "",
    descricao: "Multifuncional laser monocromática compacta (imprime, copia e digitaliza), com Wi-Fi. Boa para casa e escritório pequeno.\n\nProduto selado, na caixa. Contacte-nos para saber o preço e a disponibilidade.",
    imagem: "images/Tech/Impressoras/hp-laserjet-mfp-m141w-1.webp",
    categoria: "impressoras",
    marca: "HP"
  },
  {
    nome: "Coluna JBL PartyBox Encore 2 (com 2 microfones)",
    preco: "",
    descricao: "Coluna de festa portátil com efeitos de luz e dois microfones sem fios incluídos, ideal para karaoke.\n\nProduto selado, na caixa. Contacte-nos para saber o preço e a disponibilidade.",
    imagem: "images/Tech/Audio/jbl-partybox-encore-2-1.webp",
    categoria: "audio",
    marca: "JBL"
  },
  {
    nome: "Coluna JBL PartyBox On-The-Go 2",
    preco: "",
    descricao: "Coluna de festa portátil com alça, luzes e Bluetooth. Versão Plus com microfones. Leve-a para onde for.\n\nProduto selado, na caixa. Contacte-nos para saber o preço e a disponibilidade.",
    imagem: "images/Tech/Audio/jbl-partybox-on-the-go-2-1.webp",
    categoria: "audio",
    marca: "JBL"
  },
  {
    nome: "Coluna JBL PartyBox 720",
    preco: "",
    descricao: "Coluna de festa de grande potência, com luzes em movimento, rodas e Bluetooth 5.4. Para eventos e festas.\n\nProduto selado, na caixa. Contacte-nos para saber o preço e a disponibilidade.",
    imagem: "images/Tech/Audio/jbl-partybox-720-1.webp",
    categoria: "audio",
    marca: "JBL"
  },
  {
    nome: "Coluna JBL PartyBox Ultimate",
    preco: "",
    descricao: "Coluna de festa topo de gama da JBL, com som potente e efeitos de luz. Para eventos grandes.\n\nProduto selado, na caixa. Contacte-nos para saber o preço e a disponibilidade.",
    imagem: "images/Tech/Audio/jbl-partybox-ultimate-1.webp",
    categoria: "audio",
    marca: "JBL"
  },
  {
    nome: "Fones JBL Tune 720BT",
    preco: "",
    descricao: "Fones de cabeça Bluetooth sem fios, com som JBL Pure Bass, chamadas mãos-livres e bateria de longa duração. Disponíveis em branco.\n\nProduto selado, na caixa. Contacte-nos para saber o preço e a disponibilidade.",
    imagem: "images/Tech/Audio/jbl-tune-720bt-1.webp",
    categoria: "audio",
    marca: "JBL"
  }
  // >>> NOVOS PRODUTOS INTER TECH: acrescente aqui (vírgula no bloco de cima!)
];