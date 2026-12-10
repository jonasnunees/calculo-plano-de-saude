/* Valida dados sem acessar a tela. Altere aqui as mensagens e avisos de entrada. */
(function (A) {
  "use strict";
  // Recebe os campos de uma pessoa e a data atual; devolve erros, avisos e dados tratados.
  function validarBeneficiario(entrada, hoje = new Date()) {
    const erros = {},
      avisos = [];
    const nome = entrada.nome.trim();
    const mensalidade = A.calculo.lerCentavos(entrada.mensalidade);
    const inicio = A.calculo.lerData(entrada.inicio);
    if (!nome) erros.nome = "Informe o nome do beneficiário.";
    if (mensalidade === null || mensalidade <= 0)
      erros.mensalidade =
        "Informe uma mensalidade maior que zero, como 975,50 (até " + A.config.CASAS_DECIMAIS + " casas decimais).";
    if (!inicio) erros.inicio = "Informe uma data de início válida.";
    if (inicio) {
      const passado = new Date(
        hoje.getFullYear(),
        hoje.getMonth() - A.config.MESES_ALERTA,
        hoje.getDate(),
      );
      if (A.calculo.numeroDia(inicio) < A.calculo.numeroDia(passado))
        avisos.push(nome + ": início há mais de " + A.config.MESES_ALERTA + " meses. Confira a data.");
      if (
        A.calculo.numeroDia(inicio) - A.calculo.numeroDia(hoje) >
        A.config.DIAS_ALERTA
      )
        avisos.push(
          nome + ": início a mais de " + A.config.DIAS_ALERTA + " dias no futuro. Confira a data.",
        );
    }
    return {
      erros,
      avisos,
      dados: { nome, mensalidade, inicio: entrada.inicio },
    };
  }
  A.validacao = { validarBeneficiario };
})(window.CalcPlanos);
