/* Regras exclusivas deste contrato. Datas pendentes permanecem em aberto. */
(function (A) {
  "use strict";
  A.contratos["amil-forhealth-mg"] = Object.freeze({
    id: "amil-forhealth-mg",
    operadora: "Amil",
    empresa: "FORHEALTH MG",
    inicio: 4,
    fim: 3,
    diaEmissao: 19,
    baseDias: A.config.BASE_DIAS,
    calcular(beneficiarios, regras) {
      return A.calculo.calcularBoleto(beneficiarios, regras, this.baseDias);
    },
  });
})(window.CalcPlanos);
