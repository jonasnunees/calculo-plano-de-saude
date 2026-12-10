/* Regras exclusivas deste contrato. Datas pendentes permanecem em aberto. */
(function (A) {
  "use strict";
  A.contratos["amil-forhealth-mg"] = Object.freeze({
    id: "amil-forhealth-mg",
    operadora: "Amil",
    empresa: "FORHEALTH MG",
    inicio: null,
    fim: null,
    vencimento: null,
    baseDias: 30,
    calcular(beneficiarios, regras) {
      return A.calculo.calcularBoleto(beneficiarios, regras, regras.vencimento, this.baseDias);
    },
  });
})(window.CalcPlanos);
