// Gera as páginas estáticas a partir do template compartilhado, sem dependências.
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const template = fs.readFileSync(path.join(root, "templates/calculadora.html"), "utf8");
const operadoras = JSON.parse(fs.readFileSync(path.join(root, "templates/operadoras.json"), "utf8"));
for (const [pagina, dados] of Object.entries(operadoras)) {
  const html = template.replace(/\{\{([A-Z]+)\}\}/g, (_, chave) => {
    if (!(chave in dados)) throw new Error("Variável ausente: " + chave);
    return dados[chave];
  });
  fs.writeFileSync(path.join(root, pagina + ".html"), html);
}
