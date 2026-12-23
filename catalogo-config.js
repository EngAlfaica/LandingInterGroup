// ============================================================
//  CONFIGURAÇÃO DA FOLHA DE PREÇOS E STOCK — o ÚNICO ficheiro que vais editar
// ============================================================
// Cola aqui o link CSV da folha "Preços e stock" (Ficheiro > Partilhar > Publicar na Web > CSV).
// Tem este aspecto: https://docs.google.com/spreadsheets/d/e/2PACX-.../pub?output=csv
// Enquanto estiver vazio (""), o site usa os preços do produtos.js, como sempre.
window.CATALOGO_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vT3wdCgNhTiRgRhZG5zrj2G0rXIb0mv785HQxMhZfMXorCA28bKk0bqMMU9zdxIfJrMFpZdJUGdtiCG/pub?gid=648104135&single=true&output=csv";

// ============================================================
//  REGISTO AUTOMÁTICO DE PEDIDOS (código de rastreio)
// ============================================================
// Cola aqui o endereço da Aplicação Web do Apps Script (termina em /exec).
// Enquanto estiver vazio (""), o pedido vai para o WhatsApp sem código, como antes.
window.PEDIDOS_URL = "";
// Tem de ser IGUAL à constante CHAVE no Apps Script. Não precisas de a mudar.
window.PEDIDOS_CHAVE = "0I1zhBcUr7n86CYs_1I";