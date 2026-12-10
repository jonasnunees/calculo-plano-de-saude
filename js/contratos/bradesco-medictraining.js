/* Regras exclusivas deste contrato. Datas pendentes permanecem em aberto. */
(function (A) {
  "use strict";
  A.contratos["bradesco-medictraining"] = Object.freeze({
    id: "bradesco-medictraining",
    operadora: "Bradesco Saúde",
    empresa: "MEDICTRAINING",
    inicio: null,
    fim: null,
    vencimento: null,
    baseDias: 30,
    calcular(beneficiarios, regras) {
      return A.calculo.calcularBoleto(beneficiarios, regras, regras.vencimento, this.baseDias);
    },
  });
})(window.CalcPlanos);
