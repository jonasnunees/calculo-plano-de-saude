/* Liga os campos aos cálculos. Altere aqui o comportamento visual e os botões. */
(function (A) {
  "use strict";
  let sequencia = 0,
    ultimoResultado = null;
  const datasPorContrato = {};
  function contratoAtual() { return A.contratos[document.querySelector('input[name="contrato"]:checked').value]; }
  // ===== PEQUENOS CONSTRUTORES =====
  // Localiza um elemento pelo identificador.
  function buscar(id) {
    return document.getElementById(id);
  }
  // Cria um elemento usando texto seguro, inclusive para nomes digitados.
  function elemento(tag, texto, classe) {
    const no = document.createElement(tag);
    if (texto !== undefined) no.textContent = texto;
    if (classe) no.className = classe;
    return no;
  }
  // Oculta resultados antigos assim que os dados mudam, evitando copiar valores desatualizados.
  function invalidar() {
    ultimoResultado = null;
    buscar("resultado").hidden = true;
    buscar("compartilhar").hidden = true;
    buscar("mensagem").value = "";
    buscar("copia-status").textContent = "";
  }
  // Cria um campo com rótulo e espaço acessível para mensagem de erro.
  function criarCampo(chave, rotulo, tipo, id) {
    const grupo = elemento("div", undefined, "campo");
    const label = elemento("label", rotulo);
    label.htmlFor = id;
    const input = elemento("input");
    input.id = id;
    input.name = chave;
    input.type = tipo;
    input.required = true;
    input.addEventListener("input", () => {
      input.removeAttribute("aria-invalid");
      buscar(input.id + "-erro").textContent = "";
    });
    if (chave === "mensalidade") {
      input.inputMode = "decimal";
      input.placeholder = "R$ 0,00";
      input.addEventListener("blur", () => {
        const valor = A.calculo.lerCentavos(input.value);
        if (valor !== null && valor > 0) input.value = A.calculo.moeda(valor);
      });
    }
    const erro = elemento("span", "", "erro-campo");
    erro.id = id + "-erro";
    input.setAttribute("aria-describedby", erro.id);
    grupo.append(label, input, erro);
    return grupo;
  }
  // Adiciona uma pessoa; somente as adicionais têm remoção.
  function adicionarBeneficiario() {
    const primeiro = buscar("beneficiarios").children.length === 0;
    const id = ++sequencia;
    const bloco = elemento("fieldset", undefined, "beneficiario");
    bloco.append(
      elemento(
        "legend",
        primeiro ? "Beneficiário principal" : "Beneficiário adicional " + id,
      ),
    );
    const campos = elemento("div", undefined, "campos");
    [
      ["nome", "Nome do beneficiário", "text"],
      ["mensalidade", "Mensalidade (R$)", "text"],
      ["inicio", "Data de início do plano", "date"],
    ].forEach(([chave, rotulo, tipo]) =>
      campos.append(criarCampo(chave, rotulo, tipo, chave + "-" + id)),
    );
    bloco.append(campos);
    if (!primeiro) {
      const remover = elemento("button", "Remover", "botao-remover");
      remover.type = "button";
      remover.setAttribute("aria-label", "Remover beneficiário adicional " + id);
      remover.addEventListener("click", () => {
        bloco.remove();
        invalidar();
        buscar("adicionar").focus();
      });
      bloco.append(remover);
    }
    buscar("beneficiarios").append(bloco);
    invalidar();
    if (!primeiro) bloco.querySelector("input").focus();
  }
  // ===== LEITURA E VALIDAÇÃO =====
  // Valida todas as pessoas e destaca erros junto aos campos; devolve dados ou null.
  function lerFormulario() {
    let primeiroErro = null;
    const dados = [],
      avisos = [];
    buscar("beneficiarios")
      .querySelectorAll("fieldset")
      .forEach((bloco) => {
        const entrada = {};
        bloco.querySelectorAll("input").forEach((input) => {
          entrada[input.name] = input.value;
        });
        const resultado = A.validacao.validarBeneficiario(entrada);
        bloco.querySelectorAll("input").forEach((input) => {
          const erro = resultado.erros[input.name];
          input.setAttribute("aria-invalid", String(Boolean(erro)));
          buscar(input.id + "-erro").textContent = erro || "";
          if (erro && !primeiroErro) primeiroErro = input;
        });
        dados.push(resultado.dados);
        avisos.push(...resultado.avisos);
      });
    if (primeiroErro) {
      primeiroErro.focus();
      A.alertas.mostrar(
        "Confira os campos destacados antes de calcular.",
        "erro",
      );
      return null;
    }
    avisos.forEach((aviso) => A.alertas.mostrar(aviso, "aviso", 0));
    return dados;
  }
  // Preenche a memória explicando os períodos e a exceção do ciclo inteiro.
  function mostrarMemoria(item) {
    const { moeda, dataBr } = A.calculo;
    const bloco = elemento("article", undefined, "memoria-item");
    bloco.append(elemento("h4", item.nome));
    const textos = [
      "Ciclo em que o plano começou: " + A.mensagem.periodo(item.ciclo) + ".",
      "Período proporcional: " +
        dataBr(item.inicio) +
        " a " +
        dataBr(item.ciclo.fim) +
        ". Dias de uso até o fim do ciclo: " +
        item.dias +
        ", contando as duas pontas.",
      "Cálculo com base fixa: " +
        moeda(item.mensalidade) +
        " ÷ " +
        item.baseDias +
        " × " +
        item.dias +
        ". Valor proporcional cobrado: " +
        moeda(item.proporcional) +
        ".",
    ];
    if (item.limitado)
      textos.push(
        "Proporcional limitado à mensalidade cheia: " +
          moeda(item.mensalidade) +
          ".",
      );
    if (item.cicloInteiro)
      textos.push(
        "Início no primeiro dia do ciclo: o proporcional equivale à mensalidade cheia, inclusive nos ciclos com menos de " + item.baseDias + " dias.",
      );
    if (item.emissao) textos.push("Emissão informada: " + dataBr(item.emissao) + ". Modalidade pré-paga.");
    item.ciclosCheios.forEach((ciclo) => textos.push(
      "Mensalidade cheia: " + A.mensagem.periodo(ciclo) + ", no valor de " + moeda(item.mensalidade) + ".",
    ));
    textos.push("Total: " + moeda(item.proporcional) + " + " + item.quantidadeMensalidades + " × " + moeda(item.mensalidade) + " = " + moeda(item.total) + ".");
    textos.forEach((texto) => bloco.append(elemento("p", texto)));
    buscar("memoria").append(bloco);
  }
  // Exibe os resultados e a mensagem com os mesmos valores já arredondados.
  function mostrarResultado(resultado) {
    const { moeda, dataBr } = A.calculo;
    buscar("contrato-atual").textContent = resultado.contrato;
    buscar("linhas-resultado").replaceChildren();
    buscar("memoria").replaceChildren();
    resultado.itens.forEach((item) => {
      const linha = elemento("tr");
      [
        item.nome,
        moeda(item.mensalidade),
        dataBr(item.inicio),
        String(item.dias),
        moeda(item.proporcional),
        item.quantidadeMensalidades + " × " + moeda(item.mensalidade),
        moeda(item.total),
      ].forEach((texto, indice) => {
        const celula = elemento(indice === 0 ? "th" : "td", texto);
        if (indice === 0) celula.scope = "row";
        linha.append(celula);
      });
      buscar("linhas-resultado").append(linha);
      mostrarMemoria(item);
    });
    buscar("resultado-contrato").textContent = resultado.contrato;
    buscar("rotulo-total").textContent = "Total estimado do boleto";
    buscar("total").textContent = buscar("total-tabela").textContent = moeda(
      resultado.total,
    );
    buscar("mensagem").value = A.mensagem.montarMensagem(resultado);
    buscar("resultado").hidden = buscar("compartilhar").hidden = false;
    buscar("titulo-resultado").focus();
  }
  // Copia por Clipboard; no arquivo local ou sem permissão, tenta a seleção tradicional.
  async function copiarMensagem() {
    const texto = buscar("mensagem");
    let copiado = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(texto.value);
        copiado = true;
      }
    } catch (_) {
      /* A seleção abaixo atende navegadores que negam Clipboard. */
    }
    if (!copiado) {
      texto.focus();
      texto.select();
      try {
        copiado = document.execCommand("copy");
      } catch (_) {
        copiado = false;
      }
    }
    if (copiado) {
      buscar("copia-status").textContent = "Mensagem copiada!";

    } else
      A.alertas.mostrar(
        "Não foi possível copiar automaticamente. A mensagem está selecionada: use Ctrl+C ou a opção Copiar do celular.",
        "informacao",
        0,
      );
  }
  // Conecta os botões uma única vez ao carregar a página.
  function iniciar() {
    const voltarTopo = buscar("voltar-topo");
    function atualizarVoltarTopo() {
      voltarTopo.hidden = window.scrollY < A.config.ROLAGEM_EXIBIR_TOPO;
    }
    window.addEventListener("scroll", atualizarVoltarTopo, { passive: true });
    atualizarVoltarTopo();
    voltarTopo.addEventListener("click", () => {
      const titulo = document.querySelector("h1");
      titulo.setAttribute("tabindex", "-1");
      titulo.focus({ preventScroll: true });
      window.scrollTo({
        top: 0,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
    });
    buscar("aviso-texto").textContent = A.config.AVISO;
    adicionarBeneficiario();
    buscar("adicionar").addEventListener("click", adicionarBeneficiario);
    buscar("beneficiarios").addEventListener("input", invalidar);
    function atualizarCorte() {
      invalidar();
      buscar("corte-erro").textContent = "";
      ["corte-inicio", "corte-fim"].forEach((id) => buscar(id).removeAttribute("aria-invalid"));
      const inicio = buscar("corte-inicio").value;
      const fim = buscar("corte-fim").value;
      buscar("regra-ciclo").textContent = inicio && fim
        ? "Ciclo " + inicio.padStart(2, "0") + " → " + fim.padStart(2, "0")
        : "Ciclo conforme o contrato";
    }
    const camposContrato = ["corte-inicio", "corte-fim", "emissao"];
    let contratoSelecionado = document.querySelector('input[name="contrato"]:checked').value;
    function carregarContrato() {
      const contrato = contratoAtual();
      buscar("regra-base").textContent = "Base de " + contrato.baseDias + " dias";
      const valores = datasPorContrato[contrato.id] || [contrato.inicio, contrato.fim, ""];
      camposContrato.forEach((id, i) => {
        buscar(id).value = valores[i] ?? "";
        buscar(id).removeAttribute("aria-invalid");
      });
      buscar("contrato-atual").textContent = contrato.operadora + " — " + contrato.empresa;
      buscar("emissao-ajuda").textContent = "Informe a data efetiva de emissão do boleto já gerado (dia habitual: " + contrato.diaEmissao + "). Ele antecipa o próximo ciclo de corte. Entradas após a emissão serão incluídas no boleto seguinte.";
      buscar("emissao-erro").textContent = "";
      atualizarCorte();
    }
    camposContrato.forEach((id) => buscar(id).addEventListener("input", () => {
      buscar("emissao").removeAttribute("aria-invalid");
      buscar("emissao-erro").textContent = "";
      atualizarCorte();
    }));
    document.querySelectorAll('input[name="contrato"]').forEach((radio) => {
      radio.addEventListener("change", () => {
        datasPorContrato[contratoSelecionado] = camposContrato.map((id) => buscar(id).value);
        contratoSelecionado = radio.value;
        carregarContrato();
      });
    });
    carregarContrato();
    buscar("formulario").addEventListener("submit", (evento) => {
      evento.preventDefault();
      invalidar();
      const corte = {
        inicio: Number(buscar("corte-inicio").value),
        fim: Number(buscar("corte-fim").value),
      };
      try {
        A.calculo.validarCorte(corte);
        buscar("corte-erro").textContent = "";
        ["corte-inicio", "corte-fim"].forEach((id) => buscar(id).setAttribute("aria-invalid", "false"));
      } catch (erro) {
        buscar("corte-erro").textContent = erro.message;
        ["corte-inicio", "corte-fim"].forEach((id) => buscar(id).setAttribute("aria-invalid", "true"));
        buscar("corte-inicio").focus();
        return;
      }
      const emissao = buscar("emissao");
      const emissaoValida = Boolean(A.calculo.lerData(emissao.value));
      emissao.setAttribute("aria-invalid", String(!emissaoValida));
      buscar("emissao-erro").textContent = emissaoValida ? "" : "Informe a data efetiva de emissão do boleto.";
      if (!emissaoValida) { emissao.focus(); return; }
      corte.emissao = emissao.value;
      const dados = lerFormulario();
      if (!dados) return;
      try {
        const contrato = contratoAtual();
        ultimoResultado = contrato.calcular(dados, corte);
        ultimoResultado.contrato = contrato.operadora + " — " + contrato.empresa;
        mostrarResultado(ultimoResultado);
        A.alertas.mostrar("Estimativa calculada com sucesso.", "sucesso");
      } catch (erro) {
        A.alertas.mostrar(erro.message, "erro");
      }
    });
    buscar("limpar").addEventListener("click", () => {
      buscar("formulario").reset();
      Object.keys(datasPorContrato).forEach((id) => delete datasPorContrato[id]);
      contratoSelecionado = document.querySelector('input[name="contrato"]:checked').value;
      carregarContrato();
      ["corte-inicio", "corte-fim"].forEach((id) => buscar(id).removeAttribute("aria-invalid"));
      buscar("beneficiarios").replaceChildren();
      buscar("alertas").replaceChildren();
      adicionarBeneficiario();
      buscar("beneficiarios").querySelector("input").focus();
      A.alertas.mostrar("Todos os dados foram limpos.", "informacao");
    });
    buscar("copiar").addEventListener("click", copiarMensagem);
    buscar("controles-calculadora").disabled = false;
    buscar("inicializacao-status").hidden = true;
  }
  A.interface = { iniciar };
})(window.CalcPlanos);
