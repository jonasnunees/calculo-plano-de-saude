/* Configuração: altere aqui as regras combinadas com a corretora. */
// A mesma calculadora atende as duas operadoras; o HTML seleciona os textos.
window.CalcPlanos = {};
window.CalcAmil = window.CalcPlanos; // Compatibilidade com o console e integrações existentes.
(function (A) {
  "use strict";
  const operadora = document.body.dataset.operadora === "bradesco"
    ? "Bradesco Saúde" : "Amil";
  // ===== CONSTANTES E TEXTOS =====
  A.contratos = {};
  A.config = Object.freeze({
    OPERADORA: operadora,
    DIA_INICIO_CICLO: 4,
    DIA_FIM_CICLO: 3,
    BASE_DIAS: 30,
    DIA_VENCIMENTO: 1,
    CASAS_DECIMAIS: 2,
    MESES_ALERTA: 12,
    DIAS_ALERTA: 90,
    MILISSEGUNDOS_DIA: 86400000,
    DURACAO_ALERTA: 6500,
    DURACAO_SAIDA: 200,
    AVISO:
      "Esta é uma ESTIMATIVA com base de 30 dias. O valor definitivo é emitido exclusivamente pela " + operadora + " e pode ser diferente, por outros critérios de cálculo ou ajustes. Vale sempre o valor do boleto oficial.",
  });
})(window.CalcPlanos);
