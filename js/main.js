/* Entrada da aplicação: inicializa a tela e permite executar os testes pela URL. */
(function (A) {
  "use strict";
  A.interface.iniciar();
  if (new URLSearchParams(window.location.search).get("testes") === "1") {
    const resultados = A.testes.executar();
    document.getElementById("painel-testes").hidden = false;
    document.getElementById("relatorio-testes").textContent = resultados
      .map(
        (t) =>
          (t.passou ? "PASSOU" : "FALHOU") +
          " — " +
          t.nome +
          "\nEsperado: " +
          JSON.stringify(t.esperado) +
          "\nObtido: " +
          JSON.stringify(t.obtido),
      )
      .join("\n\n");
  }
})(window.CalcPlanos);
