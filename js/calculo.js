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
  function validarCorte(corte) {
    const { inicio, fim } = corte;
    if (!Number.isInteger(inicio) || !Number.isInteger(fim) ||
        inicio < 1 || inicio > 31 || fim < 1 || fim > 31 ||
        fim !== (inicio === 1 ? 31 : inicio - 1))
      throw new Error("Informe dias de corte entre 1 e 31. O fim deve ser o dia anterior ao início (31 para início no dia 1).");
    return corte;
  }
  function dataCorte(ano, mes, dia) {
    return new Date(ano, mes, Math.min(dia, new Date(ano, mes + 1, 0).getDate()));
  }
  function descobrirCicloDaData(data, corte = { inicio: C.DIA_INICIO_CICLO, fim: C.DIA_FIM_CICLO }) {
    validarCorte(corte);
    const ano = data.getFullYear();
    let mes = data.getMonth();
    if (data < dataCorte(ano, mes, corte.inicio)) mes--;
    const inicio = dataCorte(ano, mes, corte.inicio);
    const proximo = dataCorte(ano, mes + 1, corte.inicio);
    const fim = new Date(proximo.getFullYear(), proximo.getMonth(), proximo.getDate() - 1);
    return { inicio, fim };
  }
  // Encontra o primeiro dia de vencimento estritamente posterior ao início.
  function descobrirVencimento(data, dia = C.DIA_VENCIMENTO) {
    if (!Number.isInteger(dia) || dia < 1 || dia > 31)
      throw new Error("Informe um dia de vencimento entre 1 e 31.");
    const mes = data.getMonth();
    const candidato = dataCorte(data.getFullYear(), mes, dia);
    return candidato > data ? candidato : dataCorte(data.getFullYear(), mes + 1, dia);
  }
  // ===== CÁLCULO EM INTEIROS =====
  // Recebe dados validados e devolve os períodos e valores de um beneficiário.
  function calcularBeneficiario(dados, corte, vencimento = C.DIA_VENCIMENTO, baseDias = C.BASE_DIAS) {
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
    const ciclo = descobrirCicloDaData(inicio, corte);
    const dias = numeroDia(ciclo.fim) - numeroDia(inicio) + 1;
    // Divisão inteira com meio para cima: não arredondamos o valor diário.
    const numerador = BigInt(mensalidade) * BigInt(dias);
    const base = BigInt(baseDias);
    const bruto = Number((numerador * 2n + base) / (base * 2n));
    const cicloInteiro = numeroDia(inicio) === numeroDia(ciclo.inicio);
    const proporcional = cicloInteiro
      ? mensalidade
      : Math.min(bruto, mensalidade);
    const cicloCheio = descobrirCicloDaData(
      new Date(ciclo.fim.getFullYear(), ciclo.fim.getMonth(), ciclo.fim.getDate() + 1),
      corte,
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
      vencimento: descobrirVencimento(inicio, vencimento),
      total: proporcional + mensalidade,
    };
  }
  // Soma os valores já arredondados; nunca recalcula o proporcional sobre a soma.
  function calcularBoleto(beneficiarios, corte, vencimento = C.DIA_VENCIMENTO, baseDias = C.BASE_DIAS) {
    if (!beneficiarios.length)
      throw new Error("Adicione pelo menos um beneficiário.");
    const itens = beneficiarios.map((dados) => calcularBeneficiario(dados, corte, vencimento, baseDias));
    const total = itens.reduce((soma, item) => soma + item.total, 0);
    if (!Number.isSafeInteger(total))
      throw new Error("O total ultrapassa o limite de precisão.");
    return { itens, total };
  }
  A.calculo = {
    validarCorte,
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
})(window.CalcPlanos);
