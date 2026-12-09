/* Texto do WhatsApp: altere a redação aqui, preservando o aviso de estimativa. */
(function (A) {
  "use strict";
  // Recebe um ciclo e devolve seu período legível.
  function periodo(ciclo) {
    return A.calculo.dataBr(ciclo.inicio) + " a " + A.calculo.dataBr(ciclo.fim);
  }
  // Recebe o resultado e o responsável opcional; devolve texto corrido, sem enviar nada.
  function montarMensagem(resultado, responsavel) {
    const { moeda, dataBr } = A.calculo;
    const varios = resultado.itens.length > 1;
    const trechos = resultado.itens.map(
      (item) =>
        "Para *" +
        item.nome +
        "*, o primeiro boleto vence em *" +
        dataBr(item.vencimento) +
        "* e reúne o proporcional de " +
        dataBr(item.inicio) +
        " a " +
        dataBr(item.ciclo.fim) +
        " (" +
        item.dias +
        " dias), de *" +
        moeda(item.proporcional) +
        "*, mais exatamente uma mensalidade cheia do ciclo " +
        periodo(item.cicloCheio) +
        ", de *" +
        moeda(item.mensalidade) +
        "*. O total estimado para esse beneficiário é *" +
        moeda(item.total) +
        "*." +
        (item.limitado
          ? " O proporcional foi limitado à mensalidade cheia."
          : item.cicloInteiro
            ? " Como o início coincide com o primeiro dia do ciclo, o proporcional equivale à mensalidade cheia."
            : ""),
    );
    return (
      (responsavel.trim() ? "Olá, " + responsavel.trim() + "!" : "Olá!") +
      " 😊 Segue a estimativa do primeiro boleto " +
      (varios ? "dos beneficiários." : "do beneficiário.") +
      "\n\n" +
      trechos.join("\n\n") +
      "\n\n*Total estimado " +
      (new Set(resultado.itens.map((i) => dataBr(i.vencimento))).size > 1
        ? "dos boletos"
        : "do boleto") +
      ": " +
      moeda(resultado.total) +
      "*." +
      "\n\n*" +
      A.config.AVISO +
      "*\n\nFico à disposição para esclarecer qualquer dúvida!"
    );
  }
  A.mensagem = { montarMensagem, periodo };
})(window.CalcAmil);
