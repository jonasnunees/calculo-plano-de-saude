/* Componente compartilhado. Carregado logo após o header, sem servidor ou build. */
(function () {
  "use strict";

  const cabecalho = document.querySelector("header[data-marca]");
  if (!cabecalho) return;
  cabecalho.replaceChildren();
  const marcas = {
    amil: { logo: "assets/logo-amil.png", nome: "Amil", largura: 110 },
    bradesco: { logo: "assets/logo-bradesco-saude.svg", nome: "Bradesco Saúde", largura: 160 },
  };
  const marca = marcas[cabecalho.dataset.marca];

  if (marca) {
    const container = document.createElement("div");
    container.className = "marca";
    const logo = document.createElement("img");
    logo.src = marca.logo;
    logo.alt = marca.nome;
    logo.width = marca.largura;
    logo.height = 48;
    const texto = document.createElement("span");
    texto.textContent = marca.nome;
    texto.hidden = true;
    logo.addEventListener("error", function () {
      logo.hidden = true;
      texto.hidden = false;
    });
    container.append(logo, texto);
    cabecalho.append(container);
  } else {
    const link = document.createElement("a");
    link.className = "marca-projeto";
    link.href = "index.html";
    link.setAttribute("aria-label", "Cálculo - Planos de Saúde, início");
    link.append("Cálculo");
    const subtitulo = document.createElement("span");
    subtitulo.textContent = "PLANOS DE SAÚDE";
    link.append(subtitulo);
    cabecalho.append(link);
  }

  const selo = document.createElement("span");
  selo.className = "selo";
  selo.textContent = "FERRAMENTA DA CORRETORA";
  cabecalho.append(selo);
})();
