/* Avisos acessíveis. Altere os símbolos e a duração padrão conforme a equipe precisar. */
(function (A) {
  "use strict";
  // Recebe texto, tipo e duração em ms (0 mantém aberto); devolve o aviso criado.
  function mostrar(
    texto,
    tipo = "informacao",
    duracao = A.config.DURACAO_ALERTA,
  ) {
    const aviso = document.createElement("div");
    aviso.className = "toast " + tipo;
    aviso.setAttribute("role", tipo === "erro" ? "alert" : "status");
    const mensagem = document.createElement("span");
    mensagem.textContent =
      ({
        erro: "✕ Erro: ",
        aviso: "⚠ Atenção: ",
        sucesso: "✓ Sucesso: ",
        informacao: "ⓘ Informação: ",
      }[tipo] || "") + texto;
    const fechar = document.createElement("button");
    fechar.type = "button";
    fechar.textContent = "×";
    fechar.setAttribute("aria-label", "Fechar aviso");
    // Remove o aviso após a animação de saída, por botão ou temporizador.
    function remover() {
      aviso.classList.add("saindo");
      setTimeout(() => aviso.remove(), A.config.DURACAO_SAIDA);
    }
    fechar.addEventListener("click", remover);
    aviso.append(mensagem, fechar);
    document.getElementById("alertas").append(aviso);
    if (duracao) setTimeout(remover, duracao);
    return aviso;
  }
  A.alertas = { mostrar };
})(window.CalcPlanos);
