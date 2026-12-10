/* Regras exclusivas deste contrato. Dias de corte recorrentes, independentes do mês. */
(function (A) {
  "use strict";
  A.contratos["bradesco-medictraining"] = Object.freeze({
    id: "bradesco-medictraining",
    operadora: "Bradesco Saúde",
    empresa: "MEDICTRAINING",
    inicio: 29,
    fim: 28,
    diaEmissao: 24,
    baseDias: A.config.BASE_DIAS,
    calcular(beneficiarios, regras) {
      return A.calculo.calcularBoleto(beneficiarios, regras, this.baseDias);
    },
  });
})(window.CalcPlanos);
