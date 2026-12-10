/* Regras exclusivas deste contrato. Dias de corte recorrentes, independentes do mês. */
(function (A) {
  "use strict";
  A.contratos["bradesco-forhealth-mg"] = Object.freeze({
    id: "bradesco-forhealth-mg",
    operadora: "Bradesco Saúde",
    empresa: "FORHEALTH MG",
    inicio: 11,
    fim: 10,
    baseDias: 30,
    calcular(beneficiarios, regras) {
      return A.calculo.calcularBoleto(beneficiarios, regras, this.baseDias);
    },
  });
})(window.CalcPlanos);
