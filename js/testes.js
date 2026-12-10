/* Testes sem interface. Execute CalcAmil.testes.executar() ou abra ?testes=1. */
(function (A) {
  "use strict";
  // Executa cenários independentes e devolve esperado/obtido para cada verificação.
  function executar() {
    const resultados = [],
      c = A.calculo;
    // Registra uma comparação, incluindo exceções como falhas legíveis.
    function conferir(nome, esperado, obter) {
      let obtido;
      try {
        obtido = obter();
      } catch (erro) {
        obtido = erro.message;
      }
      resultados.push({
        nome,
        esperado,
        obtido,
        passou: JSON.stringify(esperado) === JSON.stringify(obtido),
      });
    }
    // Cria dados para os exemplos com mensalidade em centavos.
    function pessoa(inicio, mensalidade = 97550, nome = "Titular") {
      return { nome, inicio, mensalidade };
    }
    // Resume períodos com o mesmo formato que aparece para o usuário.
    function resumo(inicio) {
      const i = c.calcularBeneficiario(pessoa(inicio));
      return [
        A.mensagem.periodo(i.ciclo),
        i.dias,
        A.mensagem.periodo(i.cicloCheio),
        i.proporcional,
        i.total,
      ];
    }
    conferir(
      "Referência: titular, filho e soma em centavos",
      [185345, 93685, 279030],
      () => {
        const r = c.calcularBoleto([
          pessoa("2026-12-08"),
          pessoa("2026-12-08", 49308, "Filho"),
        ]);
        return [r.itens[0].total, r.itens[1].total, r.total];
      },
    );
    conferir(
      "Dia 02: ciclo anterior e uma mensalidade seguinte",
      [
        "04/11/2026 a 03/12/2026",
        2,
        "04/12/2026 a 03/01/2027",
        6503,
        104053,
      ],
      () => resumo("2026-12-02"),
    );
    conferir(
      "Dia 04: limite de uma mensalidade em ciclo de 31 dias",
      [97550, 195100, true],
      () => {
        const i = c.calcularBeneficiario(pessoa("2026-12-04"));
        return [i.proporcional, i.total, i.limitado];
      },
    );
    conferir(
      "Janeiro: ciclo atravessa fevereiro",
      [
        "04/01/2027 a 03/02/2027",
        15,
        "04/02/2027 a 03/03/2027",
        48775,
        146325,
      ],
      () => resumo("2027-01-20"),
    );
    conferir(
      "Fevereiro comum: dias civis com base fixa",
      [
        "04/02/2027 a 03/03/2027",
        22,
        "04/03/2027 a 03/04/2027",
        71537,
        169087,
      ],
      () => resumo("2027-02-10"),
    );
    conferir(
      "Fevereiro bissexto: 23 dias",
      23,
      () => c.calcularBeneficiario(pessoa("2028-02-10")).dias,
    );
    conferir(
      "Dia 04 de fevereiro: regra explícita de ciclo inteiro",
      [28, 97550, 195100],
      () => {
        const i = c.calcularBeneficiario(pessoa("2027-02-04"));
        return [i.dias, i.proporcional, i.total];
      },
    );
    conferir(
      "Dízima arredondada por pessoa",
      1,
      () => c.calcularBeneficiario(pessoa("2026-12-02", 10)).proporcional,
    );
    conferir(
      "Exatamente meio centavo arredonda para cima",
      1,
      () => c.calcularBeneficiario(pessoa("2027-01-20", 1)).proporcional,
    );
    conferir(
      "Moeda brasileira e separador decimal",
      [97550, 49308, 97550, null],
      () => ["R$ 975,50", "493,08", "975.50", "1,234"].map(c.lerCentavos),
    );
    conferir(
      "Zero, nome vazio e data impossível rejeitados",
      ["nome", "mensalidade", "inicio"],
      () =>
        Object.keys(
          A.validacao.validarBeneficiario({
            nome: " ",
            mensalidade: "0",
            inicio: "2026-02-30",
          }).erros,
        ),
    );
    conferir("Lógica também rejeita mensalidade zero", true, () => {
      try {
        c.calcularBeneficiario(pessoa("2026-12-08", 0));
        return false;
      } catch (_) {
        return true;
      }
    });
    conferir("Avisos de datas distantes não bloqueiam", [0, 1], () => {
      const r = A.validacao.validarBeneficiario(
        { nome: "Teste", mensalidade: "10", inicio: "2028-01-01" },
        new Date(2026, 11, 9),
      );
      return [Object.keys(r.erros).length, r.avisos.length];
    });
    conferir("Mensagem usa valores reais e aviso oficial", true, () => {
      const t = A.mensagem.montarMensagem(
        c.calcularBoleto([pessoa("2026-12-08")]),
        "Maria",
      );
      return (
        t.startsWith("Olá!") &&
        t.includes("1.853,45") &&
        t.includes(A.config.AVISO)
      );
    });
    conferir("Corte 10 a 09: múltiplos beneficiários", [21, 21000, 51000, 76500], () => {
      const r = c.calcularBoleto([
        pessoa("2026-12-20", 30000), pessoa("2026-12-20", 15000, "Dependente")
      ], { inicio: 10, fim: 9 });
      return [r.itens[0].dias, r.itens[0].proporcional, r.itens[0].total, r.total];
    });
    conferir("Corte 20 a 19: fevereiro comum", [20, 20000, 50000], () => {
      const i = c.calcularBeneficiario(pessoa("2027-02-28", 30000), { inicio: 20, fim: 19 });
      return [i.dias, i.proporcional, i.total];
    });
    conferir("Corte 1 a 31: último dia de fevereiro bissexto", [1, 1000], () => {
      const i = c.calcularBeneficiario(pessoa("2028-02-29", 30000), { inicio: 1, fim: 31 });
      return [i.dias, i.proporcional];
    });
    conferir("Corte inconsistente rejeitado", true, () => {
      try { c.validarCorte({ inicio: 10, fim: 8 }); return false; }
      catch (_) { return true; }
    });
    Object.values(A.contratos).forEach((contrato) => {
      conferir("Contrato independente: " + contrato.id, 30000, () => {
        const r = contrato.calcular([pessoa("2027-02-10", 30000)], {
          inicio: 10, fim: 9,
        }).itens[0];
        return r.proporcional;
      });
    });
    [
      ["Amil: entrada após emissão", "2026-12-01", 4, 3, "2026-11-19", 3, 2, 63000],
      ["Amil: entrada antes da emissão", "2026-11-18", 4, 3, "2026-11-19", 16, 1, 46000],
      ["Amil: entrada no dia da emissão", "2026-11-19", 4, 3, "2026-11-19", 15, 1, 45000],
      ["Amil: entrada após emissão no mesmo mês", "2026-11-20", 4, 3, "2026-11-19", 14, 2, 74000],
      ["Amil: entrada no ciclo já emitido", "2026-12-08", 4, 3, "2026-11-19", 27, 1, 57000],
      ["Bradesco FORHEALTH: pré-pago", "2026-12-01", 11, 10, "2026-11-17", 10, 2, 70000],
      ["Bradesco MEDICTRAINING: pré-pago", "2026-11-25", 29, 28, "2026-11-24", 4, 2, 64000],
      ["Emissão alterada: entrada ainda incluída", "2026-11-20", 4, 3, "2026-11-21", 14, 1, 44000],
      ["Virada do ano", "2027-01-01", 4, 3, "2026-12-19", 3, 2, 63000],
    ].forEach(([nome, inicio, diaInicio, fim, emissao, dias, quantidade, total]) => {
      conferir(nome, [dias, quantidade, total], () => {
        const item = c.calcularBeneficiario(pessoa(inicio, 30000), { inicio: diaInicio, fim, emissao });
        return [item.dias, item.quantidadeMensalidades, item.total];
      });
    });
    conferir("Emissão inválida rejeitada", true, () => {
      try { c.calcularBeneficiario(pessoa("2026-12-01"), { inicio: 4, fim: 3, emissao: "2026-02-30" }); return false; }
      catch (_) { return true; }
    });
    console.table(resultados);
    return resultados;
  }
  A.testes = { executar };
})(window.CalcPlanos);
