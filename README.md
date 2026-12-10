<div align="center">

<img src="assets/logo-amil.png" alt="Amil" width="150" />
&nbsp;&nbsp;&nbsp;
<img src="assets/logo-bradesco-saude.svg" alt="Bradesco Saúde" width="225" />

# 🧮 Cálculo — Planos de Saúde

### 💜 Seu primeiro boleto, explicado em detalhes.

Seleção de operadora e estimativa do primeiro boleto de planos de saúde, com detalhamento por beneficiário e mensagem pronta para compartilhar com o cliente. **Calculadoras Amil e Bradesco Saúde disponíveis.**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-222222?style=for-the-badge&logo=github&logoColor=white)
![MIT](https://img.shields.io/badge/Licença-MIT-461BFF?style=for-the-badge)

### 🌐 [Acessar a calculadora online](https://jonasnunees.github.io/calculo-plano-de-saude/)

</div>

> ⚠️ **Esta ferramenta apresenta uma estimativa.** Implementa as regras fornecidas pela corretora. O valor oficial é exclusivamente o do boleto emitido pela operadora, que pode ser diferente. Não é um documento oficial da operadora.

## 🧭 Explore o projeto

- [🎯 Sobre](#-sobre-o-projeto)
- [📸 Desktop e mobile](#-telas-da-aplicação)
- [✨ Funcionalidades](#-funcionalidades)
- [🧾 Regras e exemplo](#-regras-de-cálculo)
- [🛠️ Tecnologias](#️-tecnologias)
- [🏗️ Arquitetura](#️-arquitetura)
- [📂 Arquivos e pastas](#-estrutura-do-projeto)
- [🎨 Identidade visual](#-identidade-visual)
- [🧪 Testes](#-qualidade-e-testes)

## 🎯 Sobre o projeto

O primeiro boleto pode reunir um período proporcional de utilização do plano e mensalidades cheias conforme a emissão pré-paga. A calculadora torna essa composição visível: apresenta os dias considerados, os períodos, os valores individuais e o total estimado.

Pensada para o atendimento de uma corretora, permite simular titular e dependentes em uma única tela e transformar o resultado em uma explicação para o cliente. O acesso é pelo navegador, em computadores e celulares.

## 🏥 Operadoras e navegação

A página inicial apresenta dois cards para identificar a operadora do plano:

| Operadora | Status | Acesso |
| --- | --- | --- |
| Amil | ✅ Calculadora disponível | [Abrir calculadora Amil](https://jonasnunees.github.io/calculo-plano-de-saude/amil.html) |
| Bradesco Saúde | ✅ Calculadora disponível | [Abrir calculadora Bradesco Saúde](https://jonasnunees.github.io/calculo-plano-de-saude/bradesco.html) |

As duas calculadoras permitem voltar à seleção de operadora e compartilham as regras de cálculo descritas abaixo. Os dias de corte devem ser preenchidos conforme cada contrato.

## 📸 Telas da aplicação

Capturas das **calculadoras Amil e Bradesco Saúde**, com seleção da empresa do contrato, dias de corte e **dados fictícios de demonstração**. No celular, a tabela preserva suas colunas com rolagem horizontal.

### 🖥️ Desktop — formulário

![Formulário no desktop com dois beneficiários fictícios](docs/screenshots/desktop-formulario.png)

### 📊 Desktop — resultado e memória de cálculo

![Resultado no desktop com valores individuais e memória de cálculo](docs/screenshots/desktop-resultado.png)

### 📱 Mobile — formulário e resultado

<p align="center">
  <img src="docs/screenshots/mobile-formulario.png" alt="Formulário em tela de celular" width="320" />
  <img src="docs/screenshots/mobile-resultado.png" alt="Resultado em tela de celular" width="320" />
</p>

### 🏢 Bradesco Saúde - seleção da empresa e corte

Os botões permitem escolher **FORHEALTH MG** ou **MEDICTRAINING**. Os dias de corte são preenchidos conforme o contrato selecionado e continuam editáveis.

![Formulário Bradesco no desktop com botões de empresa e dias de corte](docs/screenshots/desktop-formulario-bradesco.png)

<p align="center">
  <img src="docs/screenshots/mobile-formulario-bradesco.png" alt="Formulário Bradesco no celular com seleção da empresa e dias de corte" width="320" />
</p>

## ✨ Funcionalidades

| Recurso | O que oferece |
| --- | --- |
| 👨‍👩‍👧‍👦 Múltiplos beneficiários | Titular e dependentes com mensalidade e data de início individuais. |
| 🧮 Cálculo automático | Proporcional, mensalidade cheia, total por pessoa e total agregado. |
| 🗓️ Ciclos e vencimentos | Identificação dos períodos e vencimento de cada beneficiário. |
| 🔎 Memória de cálculo | Explicação dos dias, períodos e valores considerados. |
| 💬 Mensagem para o cliente | Texto com o detalhamento para copiar e colar no WhatsApp. |
| ✅ Validação | Erros associados aos campos e avisos para datas distantes. |
| 🔄 Resultados atualizados | Alterar os dados oculta a estimativa anterior e limpa a mensagem antiga. |
| 🧹 Limpar tudo | Reinício do preenchimento da simulação. |
| ⬆️ Voltar ao topo | Botão exibido conforme a rolagem, com movimento suave. |
| 📱 Responsividade | Layout adaptado a computadores e celulares. |

### 🚀 Como usar no site

1. Acesse a **[calculadora online](https://jonasnunees.github.io/calculo-plano-de-saude/)**.
2. Selecione **Amil** ou **Bradesco Saúde** na página inicial.
3. Selecione a **empresa do contrato**, confira os dias de corte de início e fim preenchidos automaticamente (editáveis) e informe nome, mensalidade e início do plano de cada beneficiário.
4. Clique em **Calcular estimativa** e confira o detalhamento.
5. Use **Copiar mensagem** e cole a explicação no WhatsApp.

📋 A mensagem só é compartilhada quando você a cola e envia no aplicativo desejado.

## 🧾 Regras de cálculo

| Regra | Comportamento |
| --- | --- |
| 📅 Ciclo | Dias de início e fim informados no formulário conforme o contrato. O fim deve ser o dia anterior ao início (ou 31 quando o início for 1). |
| 🔢 Contagem | Inclui a data de início e o último dia do período proporcional. |
| ➗ Base | Mensalidade ÷ **30 dias** × dias proporcionais. |
| 🛑 Limite | O proporcional não ultrapassa uma mensalidade. |
| 🗓️ Início no primeiro dia do ciclo | Uma mensalidade inteira, inclusive em fevereiro. A memória exibe os dias civis do ciclo. |
| ➕ Ciclo seguinte | Soma as mensalidades completas até o ciclo da primeira emissão disponível para a inclusão. A emissão informada antecipa o próximo ciclo de corte; entradas após a emissão ficam para o boleto seguinte. |
| 💰 Arredondamento | Por beneficiário, em centavos, com meio centavo para cima. A diária não é arredondada antes da multiplicação. |
| ⏰ Vencimento | Primeiro dia **01 estritamente posterior** ao início. Começando no dia 01, vence no dia 01 do mês seguinte. |
| 👥 Vencimentos distintos | Exibidos individualmente; o total representa o agregado dos boletos. |

### 📝 Exemplo prático

Exemplo Amil com corte informado de **04 a 03**, para dois beneficiários com início em **08/12/2026**: **27 dias proporcionais**, até **03/01/2027**, e vencimento em **01/01/2027**.

| Beneficiário | Mensalidade | Proporcional | Mensalidade seguinte | Total estimado |
| --- | ---: | ---: | ---: | ---: |
| Titular | R$ 975,50 | R$ 877,95 | R$ 975,50 | R$ 1.853,45 |
| Dependente | R$ 493,08 | R$ 443,77 | R$ 493,08 | R$ 936,85 |
| **Total** | **R$ 1.468,58** | **R$ 1.321,72** | **R$ 1.468,58** | **R$ 2.790,30** |

O ciclo cheio seguinte vai de **04/01/2027 a 03/02/2027**. O vencimento segue sua regra própria.

## 🛠️ Tecnologias

| Tecnologia | Uso |
| --- | --- |
| 🌐 **HTML5** | Estrutura semântica, formulário, tabela e regiões de feedback. |
| 🎨 **CSS3** | Variáveis de design, Grid/Flexbox, media queries e estados de foco. |
| ⚡ **JavaScript puro** | Regras de negócio, validação, DOM e geração da mensagem. |
| 🧮 **BigInt** | Aritmética inteira no proporcional e no arredondamento. |
| 🇧🇷 **Intl.NumberFormat** | Formatação de valores em reais. |
| 📋 **Clipboard API** | Cópia da mensagem, com alternativa baseada em seleção e `execCommand`. |
| 🖼️ **SVG** | Ícones das redes sociais e do botão de voltar ao topo. |
| 🔤 **WOFF2** | Fonte Amil Typeface incluída nos arquivos do site. |
| 🚀 **GitHub Pages** | Hospedagem estática a partir da branch `main`, na raiz. |

A aplicação não depende de frameworks, bibliotecas externas, gerenciador de pacotes ou etapa de build. Os arquivos são entregues diretamente ao navegador.

## 🏗️ Arquitetura

**Aplicação web estática com arquitetura modular por responsabilidades**, executada inteiramente no cliente. A lógica de negócio fica separada da apresentação; a interface coordena a validação, o cálculo e a exibição.

Os scripts encapsulam suas funções em **IIFEs** e compartilham uma API pelo namespace **`window.CalcPlanos`** (com o alias `window.CalcAmil` para compatibilidade). O HTML carrega scripts clássicos em ordem explícita, sem módulos ES ou empacotador.

```mermaid
flowchart TD
    UI["Interface e eventos"] --> V["Validação"]
    V --> C["Cálculo de datas e valores"]
    C --> R["Resultado e memória"]
    C --> M["Mensagem para o cliente"]
    M --> P["Área de transferência"]
    CFG["Configuração compartilhada"] -.-> V
    CFG -.-> C
    V --> A["Alertas e feedback"]
```

### 🧩 Decisões técnicas

- **🧮 Domínio independente da tela:** o cálculo recebe dados validados e devolve valores e períodos, permitindo testes sem preencher o formulário.
- **💵 Dinheiro em centavos:** inteiros representam os valores; `BigInt` evita arredondamentos intermediários na divisão proporcional. Há verificações dos limites de precisão.
- **📅 Datas civis:** a leitura valida dia, mês e ano; a contagem usa dias em UTC para evitar diferenças de horário de verão.
- **🖥️ Interface coordenadora:** lê entradas, chama os módulos e renderiza resultado, memória e mensagem.
- **🛡️ Texto seguro:** nomes e textos dinâmicos são inseridos no DOM com `textContent`.
- **⚙️ Configuração centralizada:** as constantes de negócio ficam em `config.js`.

**Ordem dos scripts:** `config.js` → `calculo.js` → `mensagem.js` → `alertas.js` → `validacao.js` → `interface.js` → `testes.js` → `main.js`.

## 📂 Estrutura do projeto

| Caminho | Responsabilidade |
| --- | --- |
| 📄 `index.html` | Página inicial com os cards Amil e Bradesco Saúde. |
| 🧮 `amil.html` | Calculadora Amil: formulário, resultado e carregamento dos scripts. |
| 📄 `bradesco.html` | Calculadora Bradesco Saúde, utilizando os mesmos scripts da Amil. |
| `css/reset.css` | Normalizações essenciais, sem estilos de identidade visual. |
| `css/global.css` | Fontes compartilhadas, variáveis, base e estrutura comum das páginas. |
| `css/calculadora.css` | Componentes compartilhados pelas calculadoras Amil e Bradesco. |
| `css/inicio.css` | Estilos exclusivos da seleção de operadoras. |
| `css/amil.css` | Fonte e identidade visual da Amil. |
| `css/bradesco.css` | Identidade visual e ajustes exclusivos do Bradesco. |
| `css/responsive.css` | Breakpoints existentes e preferência por movimento reduzido. Carregar por último. |
| ⚙️ `js/config.js` | Configuração de referência, base, vencimento, precisão e aviso; os cortes da simulação são informados no formulário. |
| 🧮 `js/calculo.js` | Moeda, datas, ciclos, proporcional, vencimento e totais. |
| 💬 `js/mensagem.js` | Períodos e composição da mensagem para o cliente. |
| 🔔 `js/alertas.js` | Exibição e gerenciamento dos alertas. |
| ✅ `js/validacao.js` | Validação dos dados e avisos de datas. |
| 🖥️ `js/interface.js` | Campos dinâmicos, eventos, resultados, cópia e volta ao topo. |
| 🧪 `js/testes.js` | Cenários automatizados com valores esperados e obtidos. |
| ▶️ `js/main.js` | Inicialização e ativação opcional do painel de testes. |
| 🖼️ `assets/logo-amil.png` | Logo Amil. |
| 🖼️ `assets/logo-bradesco-saude.svg` | Logo Bradesco Saúde na página inicial e na calculadora. |
| 🔤 `assets/fonts/AmilTypeface-Regular_WebOnly.woff2` | Fonte da identidade visual. |
| 📸 `docs/screenshots/` | Capturas desktop e mobile utilizadas neste README. |
| 🚀 `.nojekyll` | Publicação direta dos arquivos estáticos no Pages. |
| 📚 `README.md` | Apresentação e documentação. |
| ⚖️ `LICENSE` | Licença MIT do código. |

## 🎨 Identidade visual

O logo e a fonte **Amil Typeface Regular** foram obtidos no [portal institucional da Amil](https://institucional.amil.com.br/) em **09/12/2026**. Os recursos são servidos com o próprio site; o navegador sintetiza os pesos em negrito a partir da fonte regular.

| Cor | Aplicação |
| --- | --- |
| 💜 `#461BFF` | Ações principais, links e destaques. |
| 💙 `#0F0D59` | Cor secundária e foco. |
| 🖋️ `#424242` | Texto principal. |
| 🔖 `#4A4F4F` | Texto secundário. |
| 🤍 `#F7F7FA` | Fundo da calculadora. |

Os tokens compartilhados ficam em `:root` no `global.css`; as identidades das operadoras ficam em `amil.css` e `bradesco.css`. Fundos suaves, bordas, cartões e cores de estado são adaptações para esta ferramenta e não constituem um manual oficial de marca.

<details>
<summary>🔗 Origem dos recursos visuais</summary>

- [Logo Amil](https://institucional.amil.com.br/sites/institucional/files/amil.png)
- [Amil Typeface Regular — WOFF2](https://institucional.amil.com.br/themes/custom/amil_bootstrap/assets/fonts/AmilTypeface-Regular_WebOnly.woff2)

</details>

## ♿ Acessibilidade e experiência

- 🏷️ Campos com rótulos e erros associados por `aria-describedby`.
- 🚨 Campos inválidos identificados e avisos com `aria-live`.
- ⌨️ Foco visível e direcionado ao primeiro erro ou ao resultado.
- 📊 Tabela com legenda, cabeçalhos e região de rolagem acessível por teclado.
- 👁️ Aviso de estimativa sempre presente.
- 🌀 Respeito à preferência de movimento reduzido ao voltar ao topo.
- 🔗 Links externos identificados e com `noopener noreferrer`.

Esses recursos estão implementados; não representam certificação formal de acessibilidade.

## 🔒 Privacidade

Os campos preenchidos e os cálculos permanecem na memória da página. A aplicação não possui backend, autenticação, banco de dados, analytics ou armazenamento persistente das simulações.

O Pages entrega os arquivos estáticos. A calculadora não envia os campos a um servidor nem envia mensagens automaticamente. Ao recarregar ou fechar a página, a aplicação não recupera a simulação anterior.

## 🧪 Qualidade e testes

A suíte própria verifica as regras sem depender dos campos da interface. Consulte o **[painel de testes no site](https://jonasnunees.github.io/calculo-plano-de-saude/amil.html?testes=1)** ou execute `CalcAmil.testes.executar()` no console. Cada verificação mostra nome, esperado, obtido e sucesso ou falha.

### ✅ Cenários cobertos

- Exemplo com titular, dependente e soma dos valores.
- Início nos dias 01, 02 e 04.
- Janeiro, fevereiro comum, fevereiro bissexto e virada de ano.
- Vencimentos, limite de uma mensalidade e ciclo inteiro em fevereiro.
- Dízimas, meio centavo e arredondamento por beneficiário.
- Conversão de moeda e rejeição de entradas inválidas.
- Nome, mensalidade, datas impossíveis e avisos de datas distantes.
- Conteúdo da mensagem e aviso de estimativa.

## 🚀 Hospedagem

A publicação usa **GitHub Pages**, com origem na branch **`main`** e pasta **`/ (root)`**. Os caminhos relativos de CSS, scripts e imagens permitem servir a aplicação no endereço do repositório, sem build. Atualizações enviadas à branch de publicação passam pelo processo de implantação do Pages.

🔗 **Endereço:** https://jonasnunees.github.io/calculo-plano-de-saude/

## 🧭 Escopo

A ferramenta estima o primeiro boleto conforme as regras documentadas. Não inclui taxas adicionais, emissão de boletos, pagamentos, PDF, impressão dedicada, login ou histórico de simulações.

## 👨‍💻 Autor

Desenvolvido por **Jonas Nunes** 💜

[![GitHub](https://img.shields.io/badge/GitHub-jonasnunees-181717?style=for-the-badge&logo=github)](https://github.com/jonasnunees)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Jonas_Nunes-0A66C2?style=for-the-badge)](https://www.linkedin.com/in/jonassnunees/)

## ⚖️ Licença e créditos

Código disponível sob a **[licença MIT](LICENSE)** — copyright **2026 Jonas Nunes**.

As marcas e os logos Amil e Bradesco Saúde, assim como a fonte Amil, pertencem aos respectivos titulares; a licença do código não concede direitos sobre esses recursos.

### 🏥 Recurso visual Bradesco Saúde

O arquivo `assets/logo-bradesco-saude.svg` foi extraído do SVG exibido no cabeçalho do [portal oficial Bradesco Saúde](https://www.bradescoseguros.com.br/clientes/produtos/plano-saude), consultado em 09/12/2026. A marca pertence ao respectivo titular e não é abrangida pela licença do código.

A calculadora Bradesco Saúde usa o logo já incluído no projeto, destaques em `#CC092F` e fonte **Bradesco Sans**, obtida na [página oficial da marca](https://banco.bradesco/marca/index.shtm) em **09/12/2026**. Os pesos Regular (400), Bold (700) e Extra Bold (800) estão incluídos em WOFF2 em `assets/fonts/`, servidos pelo próprio site e aplicados a textos, títulos, campos e botões. A fonte pertence ao Bradesco e não é abrangida pela licença do código. Os mesmos testes podem ser executados em `bradesco.html?testes=1`.


### Contratos e manutenção das regras

A Amil atende o contrato **FORHEALTH MG**. Na página do Bradesco, selecione
**FORHEALTH MG** ou **MEDICTRAINING** antes de calcular.

Cada contrato tem seu arquivo em `js/contratos/`: `amil-forhealth-mg.js`,
`bradesco-forhealth-mg.js` e `bradesco-medictraining.js`. Esses arquivos definem
empresa, operadora, datas e base de cálculo; `js/calculo.js` mantém as operações
compartilhadas de datas e valores. O corte da Amil é de 4 a 3; os cortes do Bradesco são de 11 a 10 para FORHEALTH MG e de 29 a 28 para MEDICTRAINING.
Os campos de corte podem ser editados na tela.

Ao alternar a empresa no Bradesco, os dias informados são mantidos separadamente
por contrato enquanto a página estiver aberta. O resultado anterior é ocultado
e a mensagem identifica o contrato usado. “Limpar tudo” apaga também essas datas.



### Atualização das regras dos contratos

O corte da Amil/FORHEALTH MG está configurado do dia **4** ao dia **3**.
No Bradesco, FORHEALTH MG tem corte do dia **11** ao dia **10** e MEDICTRAINING do dia **29** ao dia **28**, independentemente do mês. O vencimento não integra a estimativa:
o proporcional depende da mensalidade, da data de início e do corte do contrato.
A tela e a mensagem não solicitam nem estimam a data de vencimento.

## 🛠️ Manutenção do HTML

As calculadoras são geradas a partir de `templates/calculadora.html`, com os textos e contratos de cada operadora em `templates/operadoras.json`. Após editar essas fontes, execute `node scripts/build.cjs` e versione também `amil.html` e `bradesco.html`. O GitHub Pages continua servindo arquivos estáticos, sem dependências ou execução de build no navegador.

Os dados preenchidos são processados no navegador. A política CSP restringe recursos à própria origem e bloqueia conexões e submissões de formulário. Proteção contra enquadramento exige o cabeçalho HTTP `Content-Security-Policy: frame-ancestors 'none'`, a ser configurado em uma hospedagem que permita cabeçalhos personalizados; essa diretiva não funciona via meta tag.

### Organização dos estilos

As páginas carregam `reset.css`, `global.css`, os estilos da página e, por último, `responsive.css`, por links diretos, sem `@import`. As calculadoras compartilham `calculadora.css` e carregam somente o tema da sua operadora. A página inicial usa `inicio.css`. As fontes Bradesco Sans ficam declaradas em `global.css`, pois atendem à página inicial e ao Bradesco; a fonte Amil fica em `amil.css`.

Ao atualizar a estrutura das calculadoras, edite `templates/calculadora.html` e execute `node scripts/build.cjs` para gerar `amil.html` e `bradesco.html`.

As medidas compartilhadas de conteúdo, tipografia, espaçamento e foco ficam em `global.css`. As variáveis da calculadora relacionam tamanho, afastamento e camadas dos componentes flutuantes; medidas exclusivas permanecem junto ao componente. Os breakpoints estão documentados em `responsive.css`. Em JavaScript, a configuração centraliza a base padrão, os limites dos avisos e a rolagem para exibir o botão de topo; os dias de corte pertencem aos contratos.

### Emissão pré-paga

Informe a data completa da emissão efetiva, que pode variar a cada mês. Os dias habituais são 19 (Amil/FORHEALTH MG), 17 (Bradesco/FORHEALTH MG) e 24 (Bradesco/MEDICTRAINING), apresentados apenas como referência. O preenchimento e a alteração são independentes por contrato.

Exemplo: emissão Amil em 19/11/2026 e entrada em 01/12/2026 resultam em proporcional de 01/12 a 03/12, mais os ciclos de 04/12 a 03/01 e 04/01 a 03/02. Com mensalidade de R$ 300,00, o total é R$ 630,00. A data de vencimento do cliente não altera essa composição.

A comparação considera a data civil: entradas no próprio dia da emissão são tratadas como incluídas nessa emissão. O cálculo não considera horários ou processamento de inclusões pela operadora.
