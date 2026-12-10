/* Regras exclusivas deste contrato. Dias de corte recorrentes, independentes do mês. */
(function (A) {
  "use strict";
  A.contratos["bradesco-medictraining"] = Object.freeze({
    id: "bradesco-medictraining",
    operadora: "Bradesco Saúde",
    empresa: "MEDICTRAINING",
    inicio: 29,
    fim: 28,
    baseDias: 30,
    calcular(beneficiarios, regras) {
      return A.calculo.calcularBoleto(beneficiarios, regras, this.baseDias);
    },
  });
})(window.CalcPlanos);
