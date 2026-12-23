// ============================================================
//  INTER GROUP — Registo automático de pedidos (Google Apps Script)
//  Fica DENTRO da folha "Inter Group — Rastreio".
//  Quando o cliente envia um pedido pelo site, esta função escreve
//  uma linha nova na folha: código, "Pedido recebido", data e nota.
//  Não guarda nomes nem telefones.
// ============================================================

// Tem de ser IGUAL a window.PEDIDOS_CHAVE no catalogo-config.js
const CHAVE = '0I1zhBcUr7n86CYs_1I';

const MAX_POR_HORA = 40;      // limite de pedidos novos por hora (trava pessoas mal-intencionadas)
const MAX_LINHAS = 5000;      // limite total de linhas na folha
const ESTADOS = ['Pedido recebido', 'Pagamento confirmado', 'Em preparação', 'Enviado', 'Entregue', 'Cancelado'];

// Corre UMA vez, à mão: põe a lista suspensa na coluna "estado" e congela a linha dos títulos.
function configurarFolha() {
  const folha = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (folha.getLastRow() === 0) folha.appendRow(['codigo', 'estado', 'actualizacao', 'nota']);
  const regra = SpreadsheetApp.newDataValidation().requireValueInList(ESTADOS, true).setAllowInvalid(false).build();
  folha.getRange(2, 2, 2000, 1).setDataValidation(regra);
  folha.setFrozenRows(1);
  folha.setColumnWidth(1, 120); folha.setColumnWidth(2, 170); folha.setColumnWidth(3, 130); folha.setColumnWidth(4, 360);
}

// Para abrir o endereço no navegador e ver que está activo
function doGet() {
  return ContentService.createTextOutput('Inter Group — registo de pedidos activo');
}

// O site envia aqui os pedidos novos
function doPost(e) {
  const resposta = function (t) { return ContentService.createTextOutput(t); };
  try {
    const p = (e && e.parameter) || {};
    if (p.chave !== CHAVE) return resposta('chave');

    // Código: IN- + 5 a 8 letras/números (sem I, L, O, 0, 1, que se confundem)
    const codigo = String(p.codigo || '').toUpperCase().trim();
    if (!/^IN-[A-HJKMNP-Z2-9]{5,8}$/.test(codigo)) return resposta('codigo');

    // Nota: só texto simples; nunca pode começar por = + - @ (seria uma fórmula)
    const nota = String(p.nota || '').replace(/[\r\n\t]+/g, ' ').replace(/^[=+\-@\s]+/, '').slice(0, 120);

    const trinco = LockService.getScriptLock();
    trinco.waitLock(10000);
    try {
      const folha = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
      const ultima = folha.getLastRow();
      if (ultima >= MAX_LINHAS) return resposta('cheia');

      // Limite por hora
      const props = PropertiesService.getScriptProperties();
      const hora = Math.floor(Date.now() / 3600000);
      let janela = Number(props.getProperty('janela') || 0), n = Number(props.getProperty('n') || 0);
      if (janela !== hora) { janela = hora; n = 0; }
      if (n >= MAX_POR_HORA) return resposta('limite');

      // Código repetido: ignora
      if (ultima > 1) {
        const existentes = folha.getRange(2, 1, ultima - 1, 1).getValues();
        for (let i = 0; i < existentes.length; i++) {
          if (String(existentes[i][0]).toUpperCase().trim() === codigo) return resposta('repetido');
        }
      }

      const agora = Utilities.formatDate(new Date(), 'Africa/Maputo', 'dd/MM/yyyy HH:mm');
      folha.appendRow([codigo, 'Pedido recebido', agora, nota]);
      props.setProperty('janela', String(janela));
      props.setProperty('n', String(n + 1));
      return resposta('ok');
    } finally {
      trinco.releaseLock();
    }
  } catch (erro) {
    return resposta('erro');
  }
}