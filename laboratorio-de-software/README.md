# Laboratório de Software

Curso Técnico em Informática · EEEP · 60 aulas · **módulos 01 a 08 entregues (aulas 01 a 60)**

## Visão geral

Nesta disciplina a turma planeja, analisa e constrói um sistema de verdade:
o **Sistema de Agendamento para Biblioteca**. Depois, cada equipe faz o
próprio projeto com o mesmo processo.

O caminho tem três partes:

1. **Planejar** (módulo 01): metodologias, tempo, equipe, plano de projeto e painel.
2. **Analisar** (módulo 02): briefing, requisitos, casos de uso, modelagem e dicionário de dados da biblioteca, até ver o banco e a API funcionando.
3. **Construir** (módulos 03 a 08): JavaScript moderno, React, **trabalho com IA** e as telas do sistema, que conversam com a API pronta. Primeiro o aluno aprende a **ler** o código (módulos 03 e 04); depois a **pedir, ler, testar e corrigir** o código que a IA escreve (módulos 05 a 07).

> **Princípios da disciplina**
>
> - O aluno **não escreve CSS** nem **back-end**. A [API da Biblioteca](api-biblioteca/) vem pronta, com banco e documentação; as telas usam classes de estilo prontas.
> - Cada aula diz **exatamente quais arquivos** o aluno edita.
> - Cada aula usa só o que já foi ensinado (tabela [O que cada módulo pode usar](#o-que-cada-módulo-pode-usar)).
> - React só com componentes de função e os hooks `useState` e `useEffect`. Sem classes, sem TypeScript, sem bibliotecas de estado, de componentes ou de CSS, sem rotas.
> - Projeto React com Vite e o mínimo de instalações. A pasta `node_modules` nunca vai para o repositório.
> - **IA:** só a partir do módulo 03, e com regras que mudam de módulo para módulo (seção [Uso de IA e avaliação](#uso-de-ia-e-avaliação)). Nos módulos 01 e 02, sem IA.

## Como usar

### Aluno

1. Baixe este repositório: no GitHub, botão verde **Code → Download ZIP** **(conferir na tela)**. Clique com o botão direito no `.zip` e escolha **Extrair aqui** **(conferir na tela)**. Quem sabe Git pode clonar.
2. Na tabela [As 60 aulas](#as-60-aulas), clique no número da aula e leia o `README.md` dela.
3. Faça só o que a aula pede, **nos arquivos que ela indica**.
4. Guarde o seu trabalho na sua pasta **`meu-laboratorio`** (veja a [aula 01](modulo-01-planejamento-de-projetos/aula-01-apresentacao-e-instalacao/)), nunca dentro da pasta baixada: ela é substituída quando você baixa de novo.
5. **Cópia de segurança (recomendada, não obrigatória em toda aula):** cada aluno usa sempre o mesmo computador, então a pasta `meu-laboratorio` continua lá de uma aula para a outra **(conferir no laboratório)**. De vez em quando, salve uma cópia no seu GitHub ou num pendrive, para o caso de o computador quebrar ou ser restaurado.

**Dados pessoais:** em todos os exercícios e projetos, use dados **fictícios**. E-mails de exemplo terminam sempre em `@exemplo.com`.

### Cópia de segurança e contingência (conferir no laboratório)

Cada aluno usa sempre o mesmo computador. A pasta de trabalho
(`meu-laboratorio`), o Node.js instalado e a pasta `node_modules` **permanecem
de uma aula para a outra**: não há nada para reinstalar no começo de cada aula.
Outras turmas da mesma série podem usar as mesmas máquinas, com a mesma conta
de usuário **(conferir no laboratório: se outras turmas da mesma série usam as
mesmas máquinas)**; por isso, não guarde nada pessoal na pasta de trabalho.

A tabela abaixo é só a **contingência**, para o caso de o computador voltar ao
estado original (por exemplo, ao ser restaurado) ou de o aluno usar outra máquina:

| Quando | O que fazer | Tempo estimado |
|---|---|---|
| De vez em quando (recomendado) | Copiar a pasta `meu-laboratorio` para o GitHub ou o pendrive, **sem** a pasta `node_modules` (a partir do módulo 04) | 2 minutos |
| Contingência: computador restaurado ou outra máquina | Baixar o repositório da disciplina de novo e trazer a pasta `meu-laboratorio` do GitHub ou do pendrive | 3 a 5 minutos |
| Contingência, se o `node -v` não funcionar mais | Instalar o Node.js de novo na pasta pessoal (parte 3 da aula 01) | 2 a 5 minutos |
| Contingência, se for usar a API | Na pasta `api-biblioteca`: `cp .env.example .env` (e a senha do banco, se houver), `npm install`, `npm run banco` | 3 a 10 minutos |
| Contingência, a partir do módulo 04 | Na pasta do projeto React: `npm install` | 2 a 10 minutos |

Os tempos são **estimativas** e dependem da internet da escola. O
`npm install` precisa de internet. A [aula 01](modulo-01-planejamento-de-projetos/aula-01-apresentacao-e-instalacao/)
tem o passo a passo da API; a [aula 25](modulo-04-base-do-react/aula-25-projeto-com-vite/) tem o do projeto React.

### Computadores do laboratório

Todas as aulas usam **Linux Mint**, o VS Code e o terminal (o do VS Code ou
o **Terminal** do Mint). A aula 01 mostra como ver a versão do Mint
(`cat /etc/os-release`). Antes da aula 01, o
professor faz a **preparação do laboratório**, uma vez por máquina e com
`sudo`: instala o MariaDB e cria o usuário `biblioteca` do banco. O passo a
passo está na seção 1 do [README da API](api-biblioteca/README.md#preparação-do-laboratório-professor-uma-vez-por-máquina).

Para o **projeto das equipes** (módulo 07), o mesmo usuário `biblioteca` precisa
de permissão também nos bancos `escola_...` das APIs das equipes. É **um comando
só**, feito uma vez por máquina, com `sudo` (o comando exato e a conferência com
`SHOW GRANTS` estão na seção 1 do [README da API de reserva de laboratórios](modulo-07-projeto-das-equipes/apis/reserva-de-laboratorios/README.md#preparação-do-laboratório-professor-uma-vez-por-máquina)).

Para o **repositório das equipes** (módulo 07), o professor cria uma
**organização gratuita no GitHub**, convida os alunos como membros, cria um
**time e um repositório privado por equipe** (o professor com acesso) e orienta o
**token fino de 1 dia**, com dono igual à organização. O roteiro está nas notas
do professor do módulo 07 (**conferir na tela**: os nomes das telas do GitHub).

Para **usar a IA**, cada aluno precisa entrar no **Gemini** com a conta Google
institucional, em janela privativa do Firefox. O professor **testa isso antes da
aula 31**, em um computador de aluno e na rede da escola (**conferir no
laboratório**). Sem Gemini, as aulas 31 a 33 têm plano B e as aulas 34 a 56 podem
ser dadas com as respostas e os guias prontos (o limite está dito em cada aula).

**Não use o Node.js do `apt`:** ele é a versão 12 no Mint 21 e a 18 no
Mint 22, e a API precisa da 22 ou mais nova. A aula 01 instala o Node.js 24
na pasta pessoal do aluno, sem `sudo`. Se a rede da escola não deixar baixar,
a aula 01 tem o diagnóstico, a configuração do proxy e o plano B do pendrive.

## Professor

### Arquivos e pastas

- Cada aula fica em `modulo-NN-tema/aula-NN-tema-curto/`, com numeração contínua (01 a 60).
- As aulas dos módulos 01 e 02 são documentos: o aluno edita arquivos Markdown (`.md`) que copia para a pasta `meu-laboratorio`. Cada README de aula diz qual arquivo copiar e editar.
- As aulas do módulo 03 são arquivos JavaScript (`.js`): o aluno copia o `exercicio.js` para a `meu-laboratorio` e roda com `node arquivo.js`, **sem** `npm install`. Só a aula 24 precisa da API ligada. As respostas ficam no repositório do professor.
- As aulas do módulo 04 são um **único projeto React** (`modulo-04-base-do-react/app-react`, com menu de aulas): o aluno copia a pasta para `meu-laboratorio`, roda `npm install` **uma vez** e `npm run dev` em cada aula, e edita só o arquivo `src/aulas/AulaNN.jsx` do dia. As aulas 29 e 30 precisam da API ligada. Gabaritos e critérios ficam no repositório do professor.
- [`modulo-02-analise-do-sistema/documentos-biblioteca/`](modulo-02-analise-do-sistema/documentos-biblioteca/) tem os documentos prontos do sistema da biblioteca (briefing, requisitos, modelos conceitual e lógico, dicionário de dados), que descrevem exatamente o que a API faz.
- [`_modelo/documentos/`](_modelo/documentos/) tem os modelos dos documentos do projeto (plano de projeto, painel, briefing, requisitos e dicionário de dados).
- [`api-biblioteca/`](api-biblioteca/) é a API pronta, usada do módulo 02 em diante. O README dela explica a instalação, todas as rotas e os erros.
- [`modulo-07-projeto-das-equipes/apis/`](modulo-07-projeto-das-equipes/apis/) tem as APIs do projeto das equipes (uma por pasta, portas 3001 a 3005, um banco `escola_...` para cada uma), no mesmo padrão da API da biblioteca. Cada uma traz o seu contrato-base de tela e as regras para a IA.
- **Gabaritos, exemplos preenchidos e critérios de correção não ficam neste repositório**, em nenhuma branch: estão no repositório privado do professor, com a mesma estrutura de pastas.
- **Dados:** todos os exemplos usam pessoas e dados fictícios.

### Slides

- Cada módulo tem a pasta `modulo-NN-tema/slides/`, com `index.html`, `slides.css` e `slides.js`. Os links estão na tabela [Módulos](#módulos).
- Para apresentar: abra o `slides/index.html` no navegador, direto da pasta baixada (não precisa de internet). Avance com as setas, a barra de espaço, um clique no slide ou os botões da barra de baixo. `Home` volta ao primeiro slide, `End` vai ao último e `F` liga e desliga a tela cheia.
- Para gerar PDF: no navegador, `Ctrl + P` e escolha **Salvar como PDF**. Sai um slide por página, com as cores.
- [`_modelo/slides/`](_modelo/slides/) é a fonte única do motor (`slides.css` e `slides.js`): cada módulo tem uma cópia idêntica. O `slides.js` é ferramenta do professor, não material de estudo.

### Versões testadas

| Programa | Recomendado | Testado com |
|---|---|---|
| Node.js | 24 LTS | 22.23.5, 24.23.0 e 26.14.0 |
| MariaDB | o do `apt` | 10.6.23 (base do Mint 21) e 10.11.14 (base do Mint 22) |
| Sistema | Linux Mint 21 ou 22 | bases Ubuntu 22.04 (API, banco e consultas da aula 15) e 24.04 (API, banco e roteiros das aulas 01, 15, 16, 17 e 24) |

### O que cada módulo pode usar

Cada aula usa só o que já foi ensinado até ela (a IA, quando escreve código, também só pode usar o que está nesta tabela: é uma das regras do `REGRAS-DO-PROJETO.md`):

| Desde a aula | Recurso |
|:---:|---|
| 01 | terminal: `cat`, `cd`, `cp`, `curl`, `tar`, `echo`, `export`, `node -v`, `npm config`, `npm install`, `npm run`, `npm start`; Markdown nos documentos |
| 15 | cliente `mariadb` no terminal; `SHOW TABLES`, `DESCRIBE`, `SELECT` com `WHERE`, `ORDER BY` e `JOIN` simples, só para consultar o banco pronto (revisão guiada, sem conteúdo novo de SQL) |
| 18 | `node arquivo.js`, `console.log`, `const` e `let`, números, textos e booleanos, operadores (aritméticos, de comparação e `&&`, `\|\|`, `!`), `+=` e `++`, `if`, `else if` e `else`, `for`, `while`, template string |
| 19 | `function` com parâmetros e `return`, vetores (posição, `length`, `push`, `includes`), objetos (ponto, objeto dentro de objeto) e vetor de objetos |
| 20 | arrow function (`=>`): com chaves, curta e devolvendo objeto com parênteses; função como valor |
| 21 | `map` e `filter`, e o encadeamento dos dois |
| 22 | desestruturação (objeto, vetor e parâmetro) e spread (`...`) de vetor e de objeto |
| 23 | `import` e `export` (nomeado e `default`) e o `package.json` com `"type": "module"` (sem dependências) |
| 24 | `fetch`, `async` e `await`, `.json()`, `JSON.stringify`, `try` e `catch`, `resposta.ok` e `resposta.status` |
| 25 | projeto Vite: `npm install` (uma vez), `npm run dev`, `localhost:5173`; componente de função e JSX (`{ }` e `className`), só **leitura e alteração** de código pronto |
| 26 | props (com desestruturação) e listas com `map` e `key` |
| 27 | `useState` e eventos (`onClick`, `onChange`) |
| 28 | renderização condicional (`&&` e ternário no JSX) e formulário controlado (`onSubmit`, `preventDefault`, spread no estado) |
| 29 | `useEffect` com `[]` para buscar dados (login e rota protegida), estados `carregando`, `erro` e dados |
| 30 | nada novo: atividade de leitura, previsão e alteração do módulo |
| 31 | o que nunca colar na IA, honestidade, entrar e sair do Gemini (conta Google institucional, janela privativa), pedido em quatro partes com o `REGRAS-DO-PROJETO.md`; a IA ainda só **explica** |
| 32 | lista de leitura, tabela de testes (com valores de fronteira) e pedido de correção; a IA passa a **escrever**, e o aluno confere a resposta antes de colar |
| 33 | o ciclo completo (pedir, ler, testar, corrigir, registrar, explicar), registro de pedidos e treino da defesa oral |
| 33 | nada novo na linguagem: atividade com o ciclo completo |
| 34 | o aluno **pede** à IA o código dos componentes (com as regras do projeto) e confere pelo **contrato de tela**; entram `sessionStorage` (só na sessão, nunca `localStorage`) e o cabeçalho `Authorization: Bearer`; continua valendo o que o módulo 04 permite em React |
| 45 | Git no repositório da equipe: `git clone`, `git add`, `git commit`, `git pull --no-rebase --no-edit`, `git push`, resolver conflito; identidade **só do repositório** (nunca `--global`) e token fino de 1 dia em cache de memória |
| 49 | o projeto da equipe segue as regras do módulo 06; a IA escreve, o aluno confere pelo contrato-base da API escolhida |
| 57 | conferência de segredos antes de entregar: `ls`, `grep`, `git log --all`, `git grep` e `git rev-list --all` (só leitura) |
| 58 a 60 | nada novo: apresentação, defesa oral, feedback e encerramento (revogar o token, `git credential-cache exit`, `git config --global --list`) |

**Nunca usados** (fora do programa): componentes de classe, TypeScript,
outros hooks além de `useState` e `useEffect`, bibliotecas de estado, de
componentes, de CSS ou de rotas, `axios`, CSS escrito pelo aluno,
código de back-end escrito pelo aluno.

### Para conferir

Trechos que dependem da tela de um programa ou site, ou dos computadores da
escola, estão marcados no texto como **(conferir na tela)** ou **(conferir
no laboratório)**. A lista completa está no repositório privado do professor.

## Uso de IA e avaliação

**Ferramenta:** Gemini, no navegador (Firefox), com a conta Google institucional do aluno. Não se instala nada. Extensão de IA no VS Code **não faz parte** do material.

| Módulo | Papel da IA |
|:---:|---|
| 01 e 02 | **Sem IA.** |
| 03 e 04 | **Tutora:** o aluno pode pedir que ela **explique um trecho** que não entendeu ou mostre **um exemplo parecido**. **Não** pode pedir a resposta de um exercício, de uma previsão ou da atividade. |
| 05 | **Aprende-se a usar:** regras e limites primeiro, depois o primeiro pedido; respostas prontas **com defeito** para treinar a leitura e o teste. |
| 06 | **Escreve o código** do projeto guiado (Biblioteca), com o `REGRAS-DO-PROJETO.md` e o contrato de tela; o aluno **lê, testa e corrige**, e guarda o **registro de pedidos**. |
| 07 | **Escreve o código** do projeto da equipe, em passos pequenos; cada pessoa pede, lê, testa e registra. Na **defesa**, qualquer parte pode ser sorteada: quem pediu precisa saber explicar. |
| 08 | **Fora da defesa:** na pequena alteração pedida na hora, o aluno **não usa a IA**. A apresentação inclui «como usamos a IA» (um pedido que deu certo, um que deu errado e a correção). |

**O que o aluno nunca cola na IA:** token, senha, o arquivo `.env`, dado pessoal real (de pessoas de verdade).

**Por que assim:** sem a IA escrevendo código, uma turma sem base não termina os projetos no tempo da disciplina. O trabalho do aluno passa a ser **dizer com precisão o que quer, ler o que recebeu, testar e corrigir**. Por isso os módulos 03 e 04 treinam a **leitura** de JavaScript e React.

**Avaliação dos projetos (sugestão):** em três partes.

| Parte | Peso sugerido |
|---|:---:|
| Projeto funcionando, conferido pela tabela de testes | 40% |
| Defesa oral individual (trecho sorteado e pequena alteração feita na hora) | 40% |
| Processo (registro de pedidos, commits, participação) | 20% |

Os pesos são só uma sugestão: valem os que o professor definir (veja a linha de avaliações na seção [As 60 aulas](#as-60-aulas)).

## Ementa e módulos

| Conteúdo da ementa | Onde aparece |
|---|---|
| Planejamento de projetos: metodologias, gestão do tempo, trabalho em equipe, plano de projeto | Módulo 01 |
| Processo de desenvolvimento: fases e painel de desenvolvimento | Módulo 01 |
| Análise do sistema (Sistema de Agendamento para Biblioteca): briefing, requisitos, casos de uso | Módulo 02 |
| Modelagem conceitual e lógica, dicionário de dados | Módulo 02 |
| Codificação: base de dados | Módulos 02 e 07: o banco **pronto** é estudado e consultado com `SELECT` (biblioteca no módulo 02; o banco da API escolhida pela equipe no módulo 07). Os alunos **não criam tabelas**: a criação do banco vem pronta nas APIs |
| Codificação: scripts | Módulo 03 (JavaScript moderno) e módulos 04 a 07 |
| Codificação: páginas | Módulos 04 a 07 (React: lido no 04, construído com IA do 06 em diante) |
| Codificação: estilos | Módulos 06 e 07 (classes prontas, aplicadas com `className`) |
| Codificação: integração | Módulos 04 (busca na API), 06 e 07 (telas conversando com a API) |
| Codificação: testes | Módulos 06 e 07: **testes manuais**, com tabelas de teste (ação, resultado esperado, resultado obtido). Não há testes automatizados escritos pelos alunos: as APIs trazem os delas e o professor roda um verificador |
| Uso responsável de IA no desenvolvimento | Módulos 03 a 07 (módulo 05: como pedir, ler, testar, corrigir, o que nunca colar e o registro de pedidos) |
| Projeto em equipe e apresentação | Módulos 07 e 08 |

## Módulos

| Módulo | Tema | Aulas | Pasta | Slides |
|:---:|---|:---:|---|:---:|
| 01 | Planejamento de projetos | 01 a 09 | [`modulo-01-planejamento-de-projetos`](modulo-01-planejamento-de-projetos/) | [abrir](modulo-01-planejamento-de-projetos/slides/index.html) |
| 02 | Análise do sistema e API | 10 a 17 | [`modulo-02-analise-do-sistema`](modulo-02-analise-do-sistema/) | [abrir](modulo-02-analise-do-sistema/slides/index.html) |
| 03 | JavaScript moderno | 18 a 24 | [`modulo-03-javascript-moderno`](modulo-03-javascript-moderno/) | [abrir](modulo-03-javascript-moderno/slides/index.html) |
| 04 | Base do React | 25 a 30 | [`modulo-04-base-do-react`](modulo-04-base-do-react/) | [abrir](modulo-04-base-do-react/slides/index.html) |
| 05 | Trabalhando com IA | 31 a 33 | [`modulo-05-trabalhando-com-ia`](modulo-05-trabalhando-com-ia/) | [abrir](modulo-05-trabalhando-com-ia/slides/index.html) |
| 06 | Projeto guiado Biblioteca | 34 a 44 | [`modulo-06-projeto-biblioteca`](modulo-06-projeto-biblioteca/) | [abrir](modulo-06-projeto-biblioteca/slides/index.html) |
| 07 | Projeto das equipes | 45 a 56 | [`modulo-07-projeto-das-equipes`](modulo-07-projeto-das-equipes/) | [abrir](modulo-07-projeto-das-equipes/slides/index.html) |
| 08 | Fechamento | 57 a 60 | [`modulo-08-fechamento`](modulo-08-fechamento/) | [abrir](modulo-08-fechamento/slides/index.html) |

## As 60 aulas

Avaliações, pesos e datas: definidos pelo professor.

| Aula | Título | Módulo | Tipo | Situação |
|:---:|---|:---:|---|---|
| [01](modulo-01-planejamento-de-projetos/aula-01-apresentacao-e-instalacao/) | Apresentação da disciplina e instalação | 01 | Roteiro | entregue |
| [02](modulo-01-planejamento-de-projetos/aula-02-metodologias-de-projeto/) | Metodologias de projeto | 01 | Aula | entregue |
| [03](modulo-01-planejamento-de-projetos/aula-03-gestao-do-tempo/) | Gestão do tempo | 01 | Aula | entregue |
| [04](modulo-01-planejamento-de-projetos/aula-04-trabalho-em-equipe/) | Trabalho em equipe | 01 | Aula | entregue |
| [05](modulo-01-planejamento-de-projetos/aula-05-plano-de-projeto/) | Plano de projeto | 01 | Aula | entregue |
| [06](modulo-01-planejamento-de-projetos/aula-06-fases-de-desenvolvimento/) | Fases do desenvolvimento | 01 | Aula | entregue |
| [07](modulo-01-planejamento-de-projetos/aula-07-painel-de-desenvolvimento/) | Painel de desenvolvimento | 01 | Aula | entregue |
| [08](modulo-01-planejamento-de-projetos/aula-08-atividade-plano-de-projeto/) | Atividade: plano de projeto | 01 | Atividade | entregue |
| [09](modulo-01-planejamento-de-projetos/aula-09-atividade-e-correcao/) | Atividade: painel, e correção | 01 | Atividade e correção | entregue |
| [10](modulo-02-analise-do-sistema/aula-10-briefing-da-biblioteca/) | Briefing da biblioteca | 02 | Aula | entregue |
| [11](modulo-02-analise-do-sistema/aula-11-requisitos-casos-de-uso/) | Requisitos e casos de uso | 02 | Aula | entregue |
| [12](modulo-02-analise-do-sistema/aula-12-modelagem-conceitual/) | Modelagem conceitual | 02 | Aula | entregue |
| [13](modulo-02-analise-do-sistema/aula-13-modelagem-logica/) | Modelagem lógica | 02 | Aula | entregue |
| [14](modulo-02-analise-do-sistema/aula-14-dicionario-de-dados/) | Dicionário de dados | 02 | Aula | entregue |
| [15](modulo-02-analise-do-sistema/aula-15-banco-e-api-rodando/) | Banco e API rodando | 02 | Roteiro | entregue |
| [16](modulo-02-analise-do-sistema/aula-16-documentacao-e-endpoints/) | Documentação e endpoints | 02 | Aula | entregue |
| [17](modulo-02-analise-do-sistema/aula-17-login-token-e-atividade/) | Login, token e atividade | 02 | Atividade | entregue |
| [18](modulo-03-javascript-moderno/aula-18-revisao-variaveis-condicionais-lacos/) | Revisão: variáveis, condicionais e laços | 03 | Aula | entregue |
| [19](modulo-03-javascript-moderno/aula-19-revisao-funcoes-vetores-objetos/) | Revisão: funções, vetores e objetos | 03 | Aula | entregue |
| [20](modulo-03-javascript-moderno/aula-20-arrow-function/) | Arrow function | 03 | Aula | entregue |
| [21](modulo-03-javascript-moderno/aula-21-map-e-filter/) | `map` e `filter` | 03 | Aula | entregue |
| [22](modulo-03-javascript-moderno/aula-22-desestruturacao-e-spread/) | Desestruturação e spread | 03 | Aula | entregue |
| [23](modulo-03-javascript-moderno/aula-23-import-e-export/) | Módulos: `import` e `export` | 03 | Aula | entregue |
| [24](modulo-03-javascript-moderno/aula-24-fetch-async-await/) | `fetch`, `async` e `await` | 03 | Atividade | entregue |
| [25](modulo-04-base-do-react/aula-25-projeto-com-vite/) | Projeto com Vite, componente e JSX | 04 | Roteiro | entregue |
| [26](modulo-04-base-do-react/aula-26-props-e-listas/) | Props e listas: `map` e `key` | 04 | Aula | entregue |
| [27](modulo-04-base-do-react/aula-27-estado-e-eventos/) | Estado e eventos: `useState` | 04 | Aula | entregue |
| [28](modulo-04-base-do-react/aula-28-condicoes-e-formulario/) | Renderização condicional e formulário controlado | 04 | Aula | entregue |
| [29](modulo-04-base-do-react/aula-29-useeffect-buscar-dados/) | `useEffect`: buscar dados da API | 04 | Aula | entregue |
| [30](modulo-04-base-do-react/aula-30-atividade-ler-e-alterar/) | Atividade: ler, prever e alterar | 04 | Atividade | entregue |
| [31](modulo-05-trabalhando-com-ia/aula-31-antes-de-usar-ia/) | Antes de usar a IA: regras, limites e o primeiro pedido | 05 | Aula | entregue |
| [32](modulo-05-trabalhando-com-ia/aula-32-ler-testar-corrigir/) | Ler, testar e corrigir o que a IA escreveu | 05 | Aula | entregue |
| [33](modulo-05-trabalhando-com-ia/aula-33-ciclo-e-registro/) | O ciclo completo e o registro de pedidos | 05 | Atividade | entregue |
| [34](modulo-06-projeto-biblioteca/aula-34-projeto-e-login/) | Projeto e tela de login | 06 | Aula | entregue |
| [35](modulo-06-projeto-biblioteca/aula-35-guardar-e-enviar-token/) | Guardar e enviar o token | 06 | Aula | entregue |
| [36](modulo-06-projeto-biblioteca/aula-36-layout-e-painel/) | Layout e painel inicial | 06 | Aula | entregue |
| [37](modulo-06-projeto-biblioteca/aula-37-alunos-listar/) | Alunos: listar | 06 | Aula | entregue |
| [38](modulo-06-projeto-biblioteca/aula-38-alunos-cadastrar/) | Alunos: cadastrar | 06 | Aula | entregue |
| [39](modulo-06-projeto-biblioteca/aula-39-alunos-editar/) | Alunos: editar | 06 | Aula | entregue |
| [40](modulo-06-projeto-biblioteca/aula-40-alunos-excluir/) | Alunos: excluir | 06 | Aula | entregue |
| [41](modulo-06-projeto-biblioteca/aula-41-atividade-livros-parte-1/) | Atividade: livros, parte 1 | 06 | Atividade | entregue |
| [42](modulo-06-projeto-biblioteca/aula-42-atividade-livros-parte-2/) | Atividade: livros, parte 2 | 06 | Atividade | entregue |
| [43](modulo-06-projeto-biblioteca/aula-43-correcao-livros/) | Correção: livros | 06 | Correção | entregue |
| [44](modulo-06-projeto-biblioteca/aula-44-ajustes-testes-e-defesa/) | Ajustes, mensagens e testes | 06 | Aula | entregue |
| [45](modulo-07-projeto-das-equipes/aula-45-api-equipes-e-papeis/) | Escolha da API, equipes e papéis | 07 | Aula | entregue |
| [46](modulo-07-projeto-das-equipes/aula-46-conflito-plano-e-painel/) | Conflito no Git, plano e painel | 07 | Aula | entregue |
| [47](modulo-07-projeto-das-equipes/aula-47-requisitos-e-regras/) | Requisitos e regras do projeto | 07 | Aula | entregue |
| [48](modulo-07-projeto-das-equipes/aula-48-testes-e-primeira-entrega/) | Tabela de testes e entrega parcial 1 | 07 | Entrega | entregue |
| [49](modulo-07-projeto-das-equipes/aula-49-base-login-e-sessao/) | Base, login e sessão | 07 | Projeto | entregue |
| [50](modulo-07-projeto-das-equipes/aula-50-layout-painel-e-listagem/) | Layout, painel e a primeira listagem | 07 | Projeto | entregue |
| [51](modulo-07-projeto-das-equipes/aula-51-cadastro-edicao-exclusao/) | Cadastro, edição e exclusão | 07 | Projeto | entregue |
| [52](modulo-07-projeto-das-equipes/aula-52-entrega-parcial-2/) | Entrega parcial 2 | 07 | Entrega | entregue |
| [53](modulo-07-projeto-das-equipes/aula-53-acoes-tela-e-extras/) | Ações de estado, tela principal e extras | 07 | Projeto | entregue |
| [54](modulo-07-projeto-das-equipes/aula-54-regras-de-negocio/) | Regra de negócio na tela | 07 | Projeto | entregue |
| [55](modulo-07-projeto-das-equipes/aula-55-testes-e-ajustes/) | Testes, mensagens e ajustes | 07 | Projeto | entregue |
| [56](modulo-07-projeto-das-equipes/aula-56-entrega-parcial-3/) | Entrega parcial 3: o projeto completo | 07 | Entrega | entregue |
| [57](modulo-08-fechamento/aula-57-projeto-no-repositorio/) | Projeto no repositório | 08 | Roteiro | entregue |
| [58](modulo-08-fechamento/aula-58-apresentacoes-e-defesa-1/) | Apresentações e defesa oral, parte 1 | 08 | Projeto | entregue |
| [59](modulo-08-fechamento/aula-59-apresentacoes-e-defesa-2/) | Apresentações e defesa oral, parte 2 | 08 | Projeto | entregue |
| [60](modulo-08-fechamento/aula-60-feedback-e-encerramento/) | Feedback e encerramento | 08 | Aula | entregue |

## Tipos de aula

- **Roteiro:** só o `README.md`, com o passo a passo, os comandos e a saída esperada de cada um.
- **Aula:** conceito + prática guiada. O `README.md` traz objetivo, conceito, exemplo, prática (com o arquivo a editar) e resultado esperado.
- **Atividade:** enunciado, arquivos de partida e critérios do que precisa estar pronto.
- **Atividade e correção:** enunciado e, abaixo, o roteiro da correção com a lista de conferência.
- **Projeto:** cada equipe trabalha no próprio projeto, com um roteiro por aula.
- **Demonstração (módulo 06):** o professor faz o ciclo completo com a IA no CRUD de Alunos, e os alunos repetem no de Livros.
