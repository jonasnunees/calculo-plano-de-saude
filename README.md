# Calculadora de Boleto Amil (estimativa)

Ferramenta interna da corretora para estimar o primeiro boleto de um ou mais beneficiários. HTML, CSS e JavaScript puro, sem instalação, bibliotecas, Node ou build. Os dados permanecem na página: não há servidor, armazenamento persistente nem envio automático de mensagem.

## Como usar

Abra `index.html` por duplo clique ou acesse a publicação no GitHub Pages. Preencha nome, mensalidade (por exemplo, `975,50`) e início do plano. Adicione outros beneficiários se necessário e clique em **Calcular estimativa**. Confira a tabela e a memória de cálculo e use **Copiar mensagem** para colar o texto no WhatsApp. **Limpar tudo** remove os dados. Alterar dados de cálculo oculta resultados antigos.

O aviso de estimativa permanece visível e não pode ser fechado. O valor definitivo é exclusivamente o do boleto emitido pela Amil e pode ser diferente.

## Regras utilizadas

- O ciclo vai de 04 de um mês a 03 do seguinte. O período proporcional inclui o dia de início e o dia final.
- Proporcional = mensalidade ÷ 30 × dias, limitado a uma mensalidade. Não arredondamos a diária: cada proporcional é arredondado em centavos, meio para cima, antes da soma.
- Início no dia 04 equivale a uma mensalidade cheia. **O prompt tem uma inconsistência:** a fórmula sozinha produziria menos de uma mensalidade nos ciclos de fevereiro com 28 ou 29 dias. A implementação prioriza a regra explícita do dia 04 e cobra a mensalidade inteira nesse caso; os dias civis continuam aparecendo na memória.
- Soma-se exatamente uma mensalidade cheia do ciclo imediatamente seguinte ao de início.
- Vencimento = primeiro dia 01 estritamente posterior ao início, inclusive se o início for dia 01. Beneficiários com vencimentos diferentes são identificados individualmente; o total passa a ser o agregado dos boletos.
- Exemplo: início em 08/12/2026, titular de R$ 975,50 e filho de R$ 493,08: 27 dias, proporcionais de R$ 877,95 e R$ 443,77, totais de R$ 1.853,45 e R$ 936,85. Total: **R$ 2.790,30**, vencimento em 01/01/2027.

## Arquivos e personalização

`index.html` contém a estrutura e carrega scripts clássicos em ordem: configuração, cálculo, mensagem, alertas, validação, interface, testes e inicialização. Todos usam somente o namespace global `window.CalcAmil`, sem módulos ES, permitindo abrir o arquivo localmente.

A identidade visual usa o logo e a fonte Amil Typeface Regular obtidos no [portal institucional da Amil](https://institucional.amil.com.br/) em 09/12/2026. Os arquivos ficam em `assets/logo-amil.png` e `assets/fonts/AmilTypeface-Regular_WebOnly.woff2`, servidos localmente para funcionar também sem internet. Pesos em negrito são sintetizados pelo navegador a partir da fonte regular.

As cores observadas no portal são `#461BFF` (botões e links), `#0F0D59` (azul escuro), `#424242` (texto) e `#4A4F4F` (texto secundário). Fundos suaves, bordas e cores de estado são adaptações para a calculadora; não representam um manual oficial de marca. Os tokens continuam centralizados no `:root` de `css/style.css`.

Fontes dos arquivos: https://institucional.amil.com.br/sites/institucional/files/amil.png e https://institucional.amil.com.br/themes/custom/amil_bootstrap/assets/fonts/AmilTypeface-Regular_WebOnly.woff2.
Em `js/config.js`, ajuste `DIA_INICIO_CICLO`, `DIA_FIM_CICLO`, `BASE_DIAS`, `DIA_VENCIMENTO` e `CASAS_DECIMAIS`. Mantenha início e fim de ciclo consecutivos (ex.: 04 e 03) e datas válidas em todos os meses. A moeda BRL usa duas casas; alterações de precisão também exigem revisar textos e testes. Os textos de WhatsApp ficam em `js/mensagem.js`; validações em `js/validacao.js`; avisos em `js/alertas.js`; comportamento da tela em `js/interface.js`.

## Testes

Abra `index.html?testes=1` (ou acrescente `?testes=1` ao endereço publicado). O painel e o console exibem nomes, valores esperados, obtidos e passou/falhou. No console, também é possível executar `CalcAmil.testes.executar()`. Os testes exercitam apenas a lógica, sem depender dos campos da interface.

São cobertos o exemplo de referência, início no dia 02 e no dia 04, janeiro, fevereiro comum e bissexto, virada do ano, meio centavo, dízima, parsing de moeda, validações e mensagem. Todos os valores monetários esperados nos testes estão em centavos.

## Publicar no GitHub Pages

1. Crie um repositório no GitHub (ou use este).
2. Envie `index.html`, `css`, `js`, o README e, quando disponível, `assets/logo-amil.png`, mantendo as pastas.
3. Na página do repositório, acesse **Settings > Pages**.
4. Em **Build and deployment**, selecione **Deploy from a branch**.
5. Escolha a branch **main** e a pasta **/ (root)**, e clique em **Save**.
6. Aguarde a publicação e abra o endereço informado pelo GitHub. Os caminhos relativos também funcionam em `https://usuario.github.io/repositorio/`.

O projeto não inclui taxas extras, PDF, impressão, login ou banco de dados. Não é uma validação dos critérios oficiais da operadora: implementa as regras fornecidas pela corretora.
