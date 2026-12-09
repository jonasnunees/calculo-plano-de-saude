/* Lógica independente da tela. Mexa aqui para alterar datas e cálculos. */
(function (A) {
  "use strict";
  const C = A.config;
  const escala = 10 ** C.CASAS_DECIMAIS;
  // ===== DATAS E FORMATAÇÃO =====
  // Recebe yyyy-mm-dd e devolve uma data local válida ou null, sem interpretar fuso.
  function lerData(texto) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(texto)) return null;
    const [ano, mes, dia] = texto.split("-").map(Number);
    const data = new Date(ano, mes - 1, dia);
    return ano >= 1000 &&
      data.getFullYear() === ano &&
      data.getMonth() === mes - 1 &&
      data.getDate() === dia
      ? data
      : null;
  }
  // Converte reais digitados em centavos inteiros; rejeita frações além da precisão.
  function lerCentavos(valor) {
    const texto = String(valor)
      .trim()
      .replace(/^R\$\s*/, "")
      .replace(/\s/g, "");
    const normalizado = texto.includes(",")
      ? texto.replace(/\./g, "").replace(",", ".")
      : texto;
    if (
      !new RegExp("^\\d+(?:\\.\\d{1," + C.CASAS_DECIMAIS + "})?$").test(
        normalizado,
      )
    )
      return null;
    const [inteiro, fracao = ""] = normalizado.split(".");
    const centavos =
      Number(inteiro) * escala + Number(fracao.padEnd(C.CASAS_DECIMAIS, "0"));
    return Number.isSafeInteger(centavos) &&
      Number.isSafeInteger(centavos * (C.BASE_DIAS + 2))
      ? centavos
      : null;
  }
  // Recebe centavos e devolve moeda brasileira, apenas para exibição.
  function moeda(centavos) {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
      minimumFractionDigits: C.CASAS_DECIMAIS,
      maximumFractionDigits: C.CASAS_DECIMAIS,
    }).format(centavos / escala);
  }
  // Recebe uma data e devolve dd/mm/aaaa.
  function dataBr(data) {
    return [data.getDate(), data.getMonth() + 1, data.getFullYear()]
      .map((n, i) => String(n).padStart(i === 2 ? 4 : 2, "0"))
      .join("/");
  }
  // Transforma a data civil em dias UTC para evitar diferenças pelo horário de verão.
  function numeroDia(data) {
    return (
      Date.UTC(data.getFullYear(), data.getMonth(), data.getDate()) /
      C.MILISSEGUNDOS_DIA
    );
  }
  // Localiza o ciclo que contém a data recebida.
  function descobrirCicloDaData(data) {
    const mes = data.getMonth() - (data.getDate() < C.DIA_INICIO_CICLO ? 1 : 0);
    return {
      inicio: new Date(data.getFullYear(), mes, C.DIA_INICIO_CICLO),
      fim: new Date(data.getFullYear(), mes + 1, C.DIA_FIM_CICLO),
    };
  }
  // Encontra o primeiro dia de vencimento estritamente posterior ao início.
  function descobrirVencimento(data) {
    return new Date(
      data.getFullYear(),
      data.getMonth() + (data.getDate() >= C.DIA_VENCIMENTO ? 1 : 0),
      C.DIA_VENCIMENTO,
    );
  }
  // ===== CÁLCULO EM INTEIROS =====
  // Recebe dados validados e devolve os períodos e valores de um beneficiário.
  function calcularBeneficiario(dados) {
    const inicio = lerData(dados.inicio);
    const mensalidade = dados.mensalidade;
    if (
      !String(dados.nome || "").trim() ||
      !inicio ||
      !Number.isSafeInteger(mensalidade) ||
      mensalidade <= 0 ||
      !Number.isSafeInteger(mensalidade * (C.BASE_DIAS + 2))
    )
      throw new Error(
        "Beneficiário inválido. Confira nome, mensalidade e data.",
      );
    const ciclo = descobrirCicloDaData(inicio);
    const dias = numeroDia(ciclo.fim) - numeroDia(inicio) + 1;
    // Divisão inteira com meio para cima: não arredondamos o valor diário.
    const numerador = BigInt(mensalidade) * BigInt(dias);
    const base = BigInt(C.BASE_DIAS);
    const bruto = Number((numerador * 2n + base) / (base * 2n));
    const cicloInteiro = inicio.getDate() === C.DIA_INICIO_CICLO;
    const proporcional = cicloInteiro
      ? mensalidade
      : Math.min(bruto, mensalidade);
    const cicloCheio = descobrirCicloDaData(
      new Date(
        ciclo.fim.getFullYear(),
        ciclo.fim.getMonth(),
        C.DIA_INICIO_CICLO,
      ),
    );
    return {
      nome: dados.nome.trim(),
      mensalidade,
      inicio,
      ciclo,
      dias,
      proporcional,
      limitado: numerador > BigInt(mensalidade) * base,
      cicloInteiro,
      cicloCheio,
      vencimento: descobrirVencimento(inicio),
      total: proporcional + mensalidade,
    };
  }
  // Soma os valores já arredondados; nunca recalcula o proporcional sobre a soma.
  function calcularBoleto(beneficiarios) {
    if (!beneficiarios.length)
      throw new Error("Adicione pelo menos um beneficiário.");
    const itens = beneficiarios.map(calcularBeneficiario);
    const total = itens.reduce((soma, item) => soma + item.total, 0);
    if (!Number.isSafeInteger(total))
      throw new Error("O total ultrapassa o limite de precisão.");
    return { itens, total };
  }
  A.calculo = {
    lerData,
    lerCentavos,
    moeda,
    dataBr,
    numeroDia,
    descobrirCicloDaData,
    descobrirVencimento,
    calcularBeneficiario,
    calcularBoleto,
  };
})(window.CalcAmil);
