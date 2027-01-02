# Programação Web com JavaScript

Curso Técnico em Informática · EEEP · 80 aulas + 2 de preparação · **disciplina concluída: as 80 aulas estão entregues**

## Visão geral

Nesta disciplina o aluno aprende JavaScript **manipulando uma página que já existe**.

> **Princípio da disciplina:** da aula 01 à 80, o aluno não escreve HTML nem CSS. Cada aula entrega o `index.html` e o `style.css` prontos, e o aluno trabalha **apenas no `script.js`**.
>
> **Exceção registrada:** nas duas aulas de preparação (00.1 e 00.2), antes da aula 01, o aluno **escreve HTML** (sem JavaScript). Veja [Preparação](#preparação-antes-da-aula-01).

Tudo é JavaScript puro: sem framework, sem instalação, sem build. Basta abrir o `index.html` no navegador.

## Preparação (antes da aula 01)

Duas aulas de HTML, de 50 minutos cada, para quem vai escrever a primeira linha de JavaScript já sabendo montar uma página e um formulário. **Não têm JavaScript** e usam dados fictícios. Não mudam a numeração das 80 aulas.

| Aula | Tema | Slides |
|:---:|---|---|
| [00.1](modulo-00-pre-web/aula-00-1-revisao-html/) | Revisão de HTML: página da Mostra Científica (tag, atributo, aninhamento, `id`, `class`) | [abrir](modulo-00-pre-web/slides/index.html) |
| [00.2](modulo-00-pre-web/aula-00-2-formularios/) | Formulários: inscrição na Mostra Científica (`label for`, `id`, `name`, `type`, `value`) | [abrir](modulo-00-pre-web/slides/index.html) |

A 00.2 começa com a página da 00.1 pronta, para quem faltou ou não terminou. A aula 37 retoma o formulário, agora lido pelo JavaScript.

## Como usar

### Aluno

1. Baixe este repositório: no GitHub, botão verde **Code → Download ZIP** **(conferir na tela)**. Clique com o botão direito no `.zip` e escolha **Extrair aqui** **(conferir na tela)**. (Quem já sabe Git, do módulo 09, pode clonar.)
2. Na tabela [As 80 aulas](#as-80-aulas), clique no número da aula e leia o `README.md` dela.
3. Abra a **pasta da aula** no VS Code (menu **File → Open Folder**, ou **Arquivo → Abrir Pasta** se o VS Code estiver em português) **(conferir na tela)**. Nos projetos, abra a pasta do projeto (veja abaixo).
4. Abra o `index.html` no Firefox (dois cliques no arquivo) e o console (`F12`, ou `Ctrl + Shift + K`).
5. Escreva **só no `script.js`**, seguindo os comentários numerados. Não mexa no `index.html` nem no `style.css`.
6. A cada passo: salve (`Ctrl + S`) e veja o resultado no navegador. Nas aulas 01 a 04, atualize a página (`F5`). A partir da aula 05, clique no botão **Executar** (depois de executar, ele passa a dizer **Executar de novo**). Erro em vermelho no console? Leia a mensagem: o README da correção de cada módulo explica os mais comuns.
7. **Cópia de segurança (recomendada, não obrigatória em toda aula):** cada aluno usa sempre o mesmo computador, então a sua pasta de trabalho continua lá de uma aula para a outra. De vez em quando, guarde uma cópia do seu trabalho no seu GitHub (a partir do módulo 09) ou num pendrive, para o caso de o computador quebrar ou ser formatado. Outras turmas da mesma série podem usar o mesmo computador e a mesma conta de usuário **(conferir no laboratório)**: por isso, no módulo 09, o nome, o e-mail e o login do Git são apagados no fim da aula.

**Projetos:**

- **Cadastro (módulo 15):** uma pasta única, `modulo-15-projeto-cadastro/projeto-cadastro`, usada nas aulas 69 a 72. As pastas das aulas têm só o roteiro. Você continua o mesmo `script.js` de uma aula para a outra, sem copiar nada.
- **Currículo (módulos 16 e 17):** na aula 73 você copia `modulo-16-projeto-curriculo/projeto-curriculo` **uma vez** para a sua pasta de trabalho, com o nome `meu-curriculo`, e trabalha sempre nessa cópia. Como você usa sempre o mesmo computador, a pasta continua lá de uma aula para a outra. No módulo 17 ela é publicada no GitHub Pages.

**Dados pessoais:** nas atividades, use sempre dados **fictícios**. No currículo, que vai para a internet, siga as regras da [aula 73](modulo-16-projeto-curriculo/aula-73-explicando-o-projeto/): nada de telefone, endereço, documento, data de nascimento completa ou foto.

## Professor

### Arquivos e pastas

- Cada aula fica em `modulo-NN-tema/aula-NN-tema-curto/`: sem acento, minúsculas, com hífen, até 4 palavras depois do número. Uma aula com página tem exatamente `index.html`, `style.css`, `script.js` e `README.md`; aulas sem página têm só o `README.md` (correções, módulo 09, roteiros dos projetos e aulas 77 a 79).
- Os projetos ficam em `modulo-NN-tema/projeto-nome/`, com os mesmos quatro arquivos; as pastas das aulas do projeto têm só o roteiro.
- [`_modelo/style.css`](_modelo/style.css) é a **fonte única** do visual: cada aula (e o projeto de cadastro) tem uma cópia idêntica. Para mudar o visual, edite o `_modelo/` e copie para todas as aulas; nunca edite a cópia de uma aula só. O **projeto Currículo** é a exceção: tem `style.css` próprio, porque vira a página pessoal do aluno.
- [`_modelo/`](_modelo/) tem também o `index.html` e o `script.js` base de uma aula nova.
- O aluno **nunca** escreve HTML nem CSS. O `script.js` de partida tem comentários-guia numerados e **nenhuma resposta**.
- Os README de aula têm: objetivo, conceito, passo a passo e resultado esperado. Atividades: enunciado, dicas e tabela de teste. Correções: roteiro, lista de conferência e tabela de erros comuns (todas as mensagens de erro citadas, das aulas 01 a 80, foram geradas no **Firefox** por um teste cada; se você usar outro nome de variável, a mensagem mostra o seu nome).
- **Gabaritos e soluções não ficam neste repositório**, em nenhuma branch: estão no repositório privado do professor, com a mesma estrutura de pastas.
- **Ids:** nenhum `id` de elemento pode ter o mesmo nome de uma variável, parâmetro ou função usados na aula.
- **Dados:** todos os exemplos usam pessoas e dados fictícios.

### Slides

- Cada módulo com slides tem a pasta `modulo-NN-tema/slides/`, com `index.html`, `slides.css` e `slides.js`. Os links estão na tabela [Módulos](#módulos) (coluna **Slides**).
- Para apresentar: abra o `slides/index.html` no navegador, direto da pasta baixada (não precisa de internet). Avance com as setas, a barra de espaço, um clique no slide ou os botões da barra de baixo. `Home` volta ao primeiro slide, `End` vai ao último e `F` liga e desliga a tela cheia.
- Para gerar PDF: no navegador, `Ctrl + P` e escolha **Salvar como PDF**. Sai um slide por página, com as cores.
- [`_modelo/slides/`](_modelo/slides/) é a **fonte única** do motor (`slides.css` e `slides.js`): cada módulo tem uma cópia idêntica. O `slides.js` é ferramenta do professor e usa recursos fora da disciplina; não é material de estudo.
- Os slides não têm resposta de atividade: na atividade e na correção, mostram só o que será feito e os pontos de atenção.

### Receitas de saída e de leitura

| Desde a aula | Receita |
|:---:|---|
| 02 | Saída no console: `console.log(valor);` |
| 05 | Entrada: `let nome = prompt("pergunta", "valor sugerido");` (janela de pergunta; devolve sempre texto, ou `null` se a pessoa clicar em Cancelar) |
| 09 | Número a partir de texto: `Number(...)` (`Number(prompt(...))` converte a resposta; vírgula, texto ou vazio dão `NaN` ou `0`) |
| 10 | Saída na página: `document.getElementById("id").textContent = valor;` (caixas com a classe `saida`) |
| 25 | Várias linhas numa caixa: acumular num texto com `"\n"` e escrever uma vez (a classe `saida` tem `white-space: pre-line`) |
| 37 | Leitura de campo: `document.getElementById("id").value` (sempre texto); botão com `onclick="funcao()"` no HTML |
| 38 | Revisão de `Number(...)`, agora com `.value`; tamanho: `.length` |
| 39 | Opção marcada: `.checked` |
| 61 | Outros atributos de evento no HTML (`onchange`, `oninput`, ...), sempre só chamando uma função |
| 63 | Evento ligado pelo JavaScript: `elemento.onclick = funcao;` (sem parênteses) |
| 66 | `document.querySelector("#id")` |
| 67 | `querySelectorAll`, `.style` e `classList` (`add`, `remove`, `toggle`; `contains` na aula 68) |

Formulários sempre com `onsubmit="return false"` e botões com `type="button"`, para a página não recarregar.

### O que cada módulo pode usar

Cada aula usa só o que já foi ensinado até ela:

| Desde a aula | Recurso |
|:---:|---|
| 05 a 36 | `prompt(pergunta, valor sugerido)`: no máximo 3 por página, sempre com valor sugerido e a pergunta dizendo a unidade |
| 09 | `Number(...)` |
| 13 | comparação (`===`, `!==`, `>`, ...) |
| 14 | lógicos (`&&`, `\|\|`, `!`) |
| 15 | ternário |
| 17 / 19 / 21 / 23 | `if` / `else` / `else if` / `switch` |
| 25 / 27 | `while` / `for` |
| 33 / 34 | `function` / parâmetros e `return` |
| 49 / 51 | vetores / `push`, `pop`, `shift` |
| 53 | objetos |
| 57 / 58 | `for of` / `for in` (e acesso com colchetes) |
| 62 | `alert` (uma caixa de aviso, parecida com a janela do `prompt` que você já conhece) |

**Nunca usados** (fora do programa): `innerHTML`, `confirm`, arrow functions (`=>`), funções anônimas, `addEventListener`, `new`, `Math`, `toFixed`, `parseInt`, `parseFloat`, `localStorage`, `JSON`, métodos de vetor além de `push`, `pop` e `shift`, `this`, `class`. `prompt` só vai até a aula 36; a partir da aula 37 a entrada é por **formulário**. A única exceção é o **extra opcional** da aula 71 (`createElement` e `appendChild`), marcado como fora do conteúdo cobrado.

### Módulo 09: laboratório, Git e autenticação (professor)

#### Preparação do laboratório (uma vez por máquina, antes da aula 43)

Só duas coisas precisam de `sudo` (administrador): **instalar o Git** e **instalar o VS Code**. O aluno não tem `sudo` e nada do módulo exige isso: ele só confere `git --version` e chama você se faltar.

1. Confira o que já existe, em cada computador: `git --version`, `code --version` e `nano --version`. Nada disso precisa de `sudo`.
2. **Git**, se faltar: `sudo apt update` e depois `sudo apt install -y git` (simulado com `apt-get -s` no Ubuntu 24.04, que é a base do Linux Mint 22; o Mint 21 vem do Ubuntu 22.04, com o Git 2.34) **(conferir no laboratório)**.
3. **VS Code**, se faltar, pelo repositório da Microsoft (a chave e o repositório foram baixados e a instalação foi simulada com `apt-get -s`, no Ubuntu 24.04: versão 1.150.0 e mais 38 pacotes de dependências):

```bash
sudo apt install -y wget gpg apt-transport-https
wget -qO- https://packages.microsoft.com/keys/microsoft.asc | gpg --dearmor > packages.microsoft.gpg
sudo install -D -o root -g root -m 644 packages.microsoft.gpg /usr/share/keyrings/microsoft.gpg
echo "deb [arch=amd64 signed-by=/usr/share/keyrings/microsoft.gpg] https://packages.microsoft.com/repos/code stable main" | sudo tee /etc/apt/sources.list.d/vscode.list
sudo apt update
sudo apt install -y code
```

4. **O Git não pode ter um guardador de senha ligado no sistema.** Confira, em cada computador e sem `sudo`:

```bash
git config --system --get credential.helper
```

   - **Não mostra nada** (e o comando termina sem erro): está certo.
   - **Mostra algo** (por exemplo `libsecret`, `store` ou `cache`): o token dos alunos seria guardado por esse programa, em disco ou no chaveiro, e a limpeza das aulas não bastaria **(conferir no laboratório)**. Duas saídas:
     1. **Tirar o guardador do sistema** (recomendada, precisa de `sudo`): `sudo git config --system --unset-all credential.helper`. Se a linha estiver em um arquivo de `/etc/gitconfig.d` ou em outro, apague a linha lá.
     2. **Se ele precisa continuar** (política da escola), faça cada aluno zerar a lista **no projeto**, antes do passo do `credential.helper` da aula 46: `git config credential.helper ''` e depois `git config --add credential.helper 'cache --timeout=3600'`. A configuração vazia apaga a lista herdada do sistema (testado com um guardador `store` no sistema: o token **não** foi escrito em arquivo, e o `git credential fill` o devolveu pelo cache). Confira com `git config --show-origin --get-all credential.helper` dentro do projeto: depois da linha do sistema deve vir uma linha vazia e, por último, o `cache`.
   - Confira também o nível do usuário: `git config --global --get-regexp '^(user|credential)\.'` não deve mostrar nada.
5. **Rede:** `github.com` (HTTPS, porta 443) precisa estar liberado no navegador e no `git push`. A porta 22 só é necessária para a alternativa com chave SSH **(conferir no laboratório)**.
6. **Mesmo computador, mesma conta do Linux:** cada aluno usa sempre o mesmo computador, então a pasta `meu-projeto` continua lá de uma aula para a outra, **com o nome e o e-mail do aluno dentro dela** (configurados só no projeto, sem `--global`; não se apagam a cada aula). Mas se outras turmas da mesma série usam as mesmas máquinas com a mesma conta, o login do GitHub não pode ficar: por isso as aulas mandam, no fim, encerrar o cache de credenciais, apagar o token, fechar a janela privativa do navegador e conferir que não há identidade nem helper no nível global **(conferir no laboratório: se outras turmas da mesma série usam as mesmas máquinas)**.
7. **Antes da primeira aula**, faça o roteiro das aulas 42 a 46 inteiro com uma conta de teste (criar a conta, o repositório e o token, enviar, limpar). É a única parte que não pôde ser testada fora do laboratório: as telas do GitHub e o envio de verdade **(conferir na tela)**.

#### Como o aluno entra no GitHub no `git push`

O GitHub não aceita mais a senha da conta no `git push`. Opções reais para um laboratório com computadores compartilhados e alunos sem `sudo`:

| Forma | O que o aluno faz | O que fica guardado na máquina | Como apagar no fim da aula | Risco se esquecer |
|---|---|---|---|---|
| **Token fino digitado como senha, com cache em memória (recomendada)** | Cria um token que vale para **um** repositório, só com **Contents: Read and write**, por **1 dia**, e cola quando o Git pergunta | Só a memória do processo `git credential-cache--daemon`, por até 1 hora. **Nenhum arquivo** guarda o token (testado: busca no disco depois do push) | `git credential-cache exit`, apagar o token no GitHub e fechar a janela privativa do navegador (testado: depois disso o `git push` pergunta de novo, e o nome e o e-mail do projeto continuam) | Quem usar a conta do Linux em até 1 hora (e souber o repositório) consegue enviar arquivos para **um** repositório; o token vence sozinho em 1 dia |
| Login pelo VS Code (navegador) | Clica em entrar no GitHub dentro do VS Code e autoriza no navegador | O VS Code guarda um token no chaveiro do sistema ou, sem chaveiro, no próprio VS Code; o acesso é **amplo** (todos os repositórios da conta) | Sair da conta no VS Code (menu de contas) e no navegador | O acesso amplo continua entre aulas e turmas; o chaveiro pode pedir uma senha nova na primeira vez, o que confunde. Não testado aqui |
| Chave SSH | Gera um par de chaves com `ssh-keygen`, cola a chave **pública** no GitHub e confere a impressão digital na primeira conexão | A chave **privada** fica no **disco** (`~/.ssh`), sem prazo | Apagar os dois arquivos e remover a chave no GitHub (a criação e o apagamento foram testados; o envio por SSH, não) | Quem usar a conta do Linux (e souber a senha da chave, se houver) envia para **todos** os repositórios do aluno, sem prazo. A porta 22 pode estar bloqueada |
| GitHub CLI (`gh auth login`) | Precisa do `gh` instalado (`sudo`) e entra por código no navegador | Um token em arquivo (`~/.config/gh`) ou no chaveiro, com acesso amplo | `gh auth logout` | Acesso amplo e em disco; exige instalar mais um programa. Não testado |

**Recomendação: token fino com cache em memória.** É o que menos deixa para trás (nada em disco, só um repositório, só 1 hora na memória e 1 dia de validade), funciona sem `sudo` e só usa o que o Git já traz. O custo é o aluno criar o token no site do GitHub (as telas mudam: marcadas para conferir) e colar o texto sem ver nada aparecer. **A alternativa de contingência** é a chave SSH, descrita abaixo **só para você**: ela não aparece no roteiro do aluno nem nos slides, e você a entrega por decisão sua (por exemplo, se o site de tokens for bloqueado), porque a chave privada fica no disco compartilhado.

#### Contingência: chave SSH (só por decisão do professor)

O Git entra no GitHub sem token, com uma chave guardada no computador. Só vale se a rede da escola permitir a conexão SSH (porta 22) **(conferir no laboratório)**. Passe estes passos ao aluno, no lugar do passo do token da aula 46 (o resto da aula não muda):

1. Criar a chave. Quando o comando perguntar o arquivo, `Enter`; quando perguntar a senha da chave (*passphrase*), escrever uma frase só do aluno e repetir:

```bash
ssh-keygen -t ed25519 -C "ana.souza@exemplo.com"
```

2. Mostrar a chave **pública** (a que termina em `.pub`) e copiar o texto inteiro:

```bash
cat ~/.ssh/id_ed25519.pub
```

3. No GitHub, em **Settings**, **SSH and GPG keys**, adicionar uma chave nova e colar o texto **(conferir na tela)**.
4. Trocar o endereço do remoto para o formato SSH e enviar. Na primeira vez, o terminal mostra a impressão digital do GitHub e pergunta se quer continuar: confira com a impressão digital oficial do GitHub e responda `yes` **(conferir no laboratório)**:

```bash
git remote set-url origin git@github.com:SEU-USUARIO/meu-projeto.git
git push
```

5. **No fim da aula, apagar a chave do computador** e remover a chave no GitHub (mesma página do passo 3) **(conferir na tela)**:

```bash
rm ~/.ssh/id_ed25519 ~/.ssh/id_ed25519.pub
```

Se o aluno esquecer, quem usar a conta do Linux e souber a senha da chave envia arquivos para **todos** os repositórios dele, e não só para um. A criação da chave, o `cat`, o `git remote set-url` e o `rm` foram executados no teste do módulo; o envio por SSH ao GitHub, não.

O texto do token nunca deve ir para um arquivo do projeto, uma mensagem de commit ou um chat. A lista de conferência da aula 47 manda buscar `github_pat_` nos repositórios entregues.

**O programa parou de perguntar?** O Firefox oferece, a partir da segunda janela seguida, uma caixa para impedir novas janelas. Se ela for marcada, o `prompt` seguinte devolve `null` sem aparecer, e isso vale só para aquela aba. Para desfazer, feche a aba (`Ctrl + W`) e abra o `index.html` de novo. Detalhes na [aula 05](modulo-02-variaveis-e-tipos/aula-05-variaveis/README.md#o-programa-parou-de-perguntar).

### Para conferir

Trechos que dependem da tela do GitHub, do navegador ou do laboratório estão marcados no texto como **(conferir na tela)** ou **(conferir no laboratório)**. A lista completa está no repositório privado do professor.

## De onde vêm os dados

| Aulas | Entrada dos dados |
|---|---|
| 01 a 04 | Valores escritos no código. |
| 05 a 36 | `prompt` (no máximo 3 janelas por página, com valor sugerido). Tratamento do que foi digitado (`null`, vazio, `NaN`) a partir da aula 17. |
| 37 em diante | Formulários da própria página (`input`, `.value`). A aula 37 compara o `prompt` com o formulário. |

## Onde aparece o resultado

O cronograma só apresenta a DOM formalmente na aula 65. Até lá:

| Aulas | Onde o aluno vê o resultado |
|---|---|
| 01 a 09 | Só no **console** (`console.log`). A página mostra o enunciado e pede para abrir o console (`F12`). |
| 10 a 64 | Na **página**, em elementos com `id` (ex.: `<p id="resultado">`), usando sempre a mesma receita, sem teoria: `document.getElementById("resultado").textContent = valor;` |
| 65 a 68 | Explicação formal da DOM, do `querySelector` e do `classList`, retomando a receita que já vinham usando. |
| 69 a 80 | Projetos e desafios: na página, com tudo o que foi visto. |

Aulas sem página (só `README.md`):

- **Correções** e **apresentação/roteiro dos projetos** (aulas 69 a 76, exceto as pastas de projeto).
- **41 a 48 (Git e GitHub) e 77 e 78 (servidor, hospedagem e GitHub Pages):** roteiro passo a passo, com os comandos e a saída esperada.
- **79 (tira-dúvidas):** revisão guiada por módulo. A **aula 80** tem página com desafios opcionais em três níveis.

## Tipos de aula

- **Aula:** conceito + prática guiada. O `README.md` traz objetivo, conceito, passo a passo e resultado esperado.
- **Atividade:** só o enunciado e os arquivos de partida.
- **Correção:** só um `README.md` que aponta para a atividade correspondente.
- **Projeto (módulos 15 e 16):** uma pasta de projeto com a página pronta, e uma pasta de roteiro (`README.md`) para cada aula: apresentação, parte 1, parte 2 e correção.
- **Aulas sem página (módulos 09 e 17):** só o `README.md`, com o roteiro passo a passo, os comandos e a saída esperada de cada um.

## Avaliação

A disciplina tem duas avaliações: **A1** e **A2**. A coluna **Avaliação** da tabela [As 80 aulas](#as-80-aulas) indica as aulas ligadas a cada uma.

- **A1:** aulas 05, 07, 08, 10, 11, 13, 14, 16 e 25.
- **A2:** aulas 33, 34, 36, 37, 39, 40, 45, 46 e 48.

Pesos e datas: definidos pelo professor.

## Módulos

| Módulo | Tema | Aulas | Pasta | Slides |
|:---:|---|:---:|---|:---:|
| 01 | Introdução e primeiro script | 01 a 04 | [`modulo-01-introducao`](modulo-01-introducao/) | [abrir](modulo-01-introducao/slides/index.html) |
| 02 | Variáveis e tipos primitivos | 05 a 08 | [`modulo-02-variaveis-e-tipos`](modulo-02-variaveis-e-tipos/) | [abrir](modulo-02-variaveis-e-tipos/slides/index.html) |
| 03 | Operadores matemáticos e saída no HTML | 09 a 12 | [`modulo-03-operadores-e-saida-no-html`](modulo-03-operadores-e-saida-no-html/) | [abrir](modulo-03-operadores-e-saida-no-html/slides/index.html) |
| 04 | Comparação, lógicos e ternário | 13 a 16 | [`modulo-04-comparacao-logicos-ternario`](modulo-04-comparacao-logicos-ternario/) | [abrir](modulo-04-comparacao-logicos-ternario/slides/index.html) |
| 05 | Condicionais (if, else, else if, switch) | 17 a 24 | [`modulo-05-condicionais`](modulo-05-condicionais/) | [abrir](modulo-05-condicionais/slides/index.html) |
| 06 | Repetição (while, for) e atividades em grupo | 25 a 32 | [`modulo-06-repeticao`](modulo-06-repeticao/) | [abrir](modulo-06-repeticao/slides/index.html) |
| 07 | Funções | 33 a 36 | [`modulo-07-funcoes`](modulo-07-funcoes/) | [abrir](modulo-07-funcoes/slides/index.html) |
| 08 | Formulários | 37 a 40 | [`modulo-08-formularios`](modulo-08-formularios/) | [abrir](modulo-08-formularios/slides/index.html) |
| 09 | Git e GitHub | 41 a 48 | [`modulo-09-git-e-github`](modulo-09-git-e-github/) | [abrir](modulo-09-git-e-github/slides/index.html) |
| 10 | Vetores | 49 a 52 | [`modulo-10-vetores`](modulo-10-vetores/) | [abrir](modulo-10-vetores/slides/index.html) |
| 11 | Objetos | 53 a 56 | [`modulo-11-objetos`](modulo-11-objetos/) | [abrir](modulo-11-objetos/slides/index.html) |
| 12 | Percorrendo vetores e objetos (for of, for in) | 57 a 60 | [`modulo-12-percorrendo-vetores-e-objetos`](modulo-12-percorrendo-vetores-e-objetos/) | [abrir](modulo-12-percorrendo-vetores-e-objetos/slides/index.html) |
| 13 | Eventos | 61 a 64 | [`modulo-13-eventos`](modulo-13-eventos/) | [abrir](modulo-13-eventos/slides/index.html) |
| 14 | DOM | 65 a 68 | [`modulo-14-dom`](modulo-14-dom/) | [abrir](modulo-14-dom/slides/index.html) |
| 15 | Projeto Cadastro | 69 a 72 | [`modulo-15-projeto-cadastro`](modulo-15-projeto-cadastro/) | [abrir](modulo-15-projeto-cadastro/slides/index.html) |
| 16 | Projeto Currículo | 73 a 76 | [`modulo-16-projeto-curriculo`](modulo-16-projeto-curriculo/) | [abrir](modulo-16-projeto-curriculo/slides/index.html) |
| 17 | Hospedagem e GitHub Pages | 77 a 80 | [`modulo-17-hospedagem-github-pages`](modulo-17-hospedagem-github-pages/) | [abrir](modulo-17-hospedagem-github-pages/slides/index.html) |

## As 80 aulas

O número da aula abre a pasta da aula. O número do módulo, quando tem link, abre os slides do módulo.

| Aula | Módulo | Tema | Avaliação | Status |
|:---:|:---:|---|:---:|---|
| [01](modulo-01-introducao/aula-01-introducao/) | [01](modulo-01-introducao/slides/index.html) | Introdução ao JavaScript, breve história, conhecendo o JavaScript |  | entregue |
| [02](modulo-01-introducao/aula-02-primeiro-script/) | [01](modulo-01-introducao/slides/index.html) | Criando um projeto, script interno e externo, hello world com console.log |  | entregue |
| [03](modulo-01-introducao/aula-03-atividade/) | [01](modulo-01-introducao/slides/index.html) | Atividade |  | entregue |
| [04](modulo-01-introducao/aula-04-correcao/) | [01](modulo-01-introducao/slides/index.html) | Correção (da aula 03) |  | entregue |
| [05](modulo-02-variaveis-e-tipos/aula-05-variaveis/) | [02](modulo-02-variaveis-e-tipos/slides/index.html) | Conceito de variáveis, variáveis dinâmicas, let e const | A1 | entregue |
| [06](modulo-02-variaveis-e-tipos/aula-06-tipos-primitivos/) | [02](modulo-02-variaveis-e-tipos/slides/index.html) | Tipos primitivos (String, Number, Boolean), imprimindo cada dado, concatenação e interpolação |  | entregue |
| [07](modulo-02-variaveis-e-tipos/aula-07-atividade/) | [02](modulo-02-variaveis-e-tipos/slides/index.html) | Atividade | A1 | entregue |
| [08](modulo-02-variaveis-e-tipos/aula-08-correcao/) | [02](modulo-02-variaveis-e-tipos/slides/index.html) | Correção (da aula 07) | A1 | entregue |
| [09](modulo-03-operadores-e-saida-no-html/aula-09-operadores-matematicos/) | [03](modulo-03-operadores-e-saida-no-html/slides/index.html) | Operadores matemáticos (+, -, *, /, %, **) |  | entregue |
| [10](modulo-03-operadores-e-saida-no-html/aula-10-precedencia-e-imc/) | [03](modulo-03-operadores-e-saida-no-html/slides/index.html) | Precedência, cálculo de IMC, imprimir dados no HTML | A1 | entregue |
| [11](modulo-03-operadores-e-saida-no-html/aula-11-atividade/) | [03](modulo-03-operadores-e-saida-no-html/slides/index.html) | Atividade | A1 | entregue |
| [12](modulo-03-operadores-e-saida-no-html/aula-12-correcao/) | [03](modulo-03-operadores-e-saida-no-html/slides/index.html) | Correção (da aula 11) |  | entregue |
| [13](modulo-04-comparacao-logicos-ternario/aula-13-operadores-de-comparacao/) | [04](modulo-04-comparacao-logicos-ternario/slides/index.html) | Operadores de comparação (>, <, >=, <=, ==, ===, !=, !==), testando cada um na página | A1 | entregue |
| [14](modulo-04-comparacao-logicos-ternario/aula-14-operadores-logicos/) | [04](modulo-04-comparacao-logicos-ternario/slides/index.html) | Operadores lógicos e tabela verdade | A1 | entregue |
| [15](modulo-04-comparacao-logicos-ternario/aula-15-ternario/) | [04](modulo-04-comparacao-logicos-ternario/slides/index.html) | Ternário, com comparação e com lógicos |  | entregue |
| [16](modulo-04-comparacao-logicos-ternario/aula-16-atividade-e-correcao/) | [04](modulo-04-comparacao-logicos-ternario/slides/index.html) | Atividade e correção | A1 | entregue |
| [17](modulo-05-condicionais/aula-17-if-algoritmo-de-votos/) | [05](modulo-05-condicionais/slides/index.html) | Condição if, algoritmo de votos |  | entregue |
| [18](modulo-05-condicionais/aula-18-atividade-e-correcao/) | [05](modulo-05-condicionais/slides/index.html) | Atividade e correção |  | entregue |
| [19](modulo-05-condicionais/aula-19-if-e-else/) | [05](modulo-05-condicionais/slides/index.html) | if e else, melhorando o algoritmo de votos |  | entregue |
| [20](modulo-05-condicionais/aula-20-atividade-e-correcao/) | [05](modulo-05-condicionais/slides/index.html) | Atividade e correção |  | entregue |
| [21](modulo-05-condicionais/aula-21-else-if-dias-semana/) | [05](modulo-05-condicionais/slides/index.html) | if, else if e else, exemplo dos dias da semana |  | entregue |
| [22](modulo-05-condicionais/aula-22-atividade-e-correcao/) | [05](modulo-05-condicionais/slides/index.html) | Atividade e correção |  | entregue |
| [23](modulo-05-condicionais/aula-23-switch-dias-semana/) | [05](modulo-05-condicionais/slides/index.html) | switch, dias da semana com switch |  | entregue |
| [24](modulo-05-condicionais/aula-24-atividade-e-correcao/) | [05](modulo-05-condicionais/slides/index.html) | Atividade e correção |  | entregue |
| [25](modulo-06-repeticao/aula-25-while-contador/) | [06](modulo-06-repeticao/slides/index.html) | while, criando um contador | A1 | entregue |
| [26](modulo-06-repeticao/aula-26-atividade-e-correcao/) | [06](modulo-06-repeticao/slides/index.html) | Atividade e correção |  | entregue |
| [27](modulo-06-repeticao/aula-27-for-contador/) | [06](modulo-06-repeticao/slides/index.html) | for, criando um contador |  | entregue |
| [28](modulo-06-repeticao/aula-28-atividade-e-correcao/) | [06](modulo-06-repeticao/slides/index.html) | Atividade e correção |  | entregue |
| [29](modulo-06-repeticao/aula-29-atividade-em-grupo/) | [06](modulo-06-repeticao/slides/index.html) | Atividade em dupla ou trio |  | entregue |
| [30](modulo-06-repeticao/aula-30-correcao/) | [06](modulo-06-repeticao/slides/index.html) | Correção (da aula 29) |  | entregue |
| [31](modulo-06-repeticao/aula-31-atividade-em-grupo/) | [06](modulo-06-repeticao/slides/index.html) | Atividade em dupla ou trio |  | entregue |
| [32](modulo-06-repeticao/aula-32-correcao/) | [06](modulo-06-repeticao/slides/index.html) | Correção (da aula 31) |  | entregue |
| [33](modulo-07-funcoes/aula-33-funcoes-declaracao/) | [07](modulo-07-funcoes/slides/index.html) | Funções: o que são, por que usar, declaração, exemplo | A2 | entregue |
| [34](modulo-07-funcoes/aula-34-funcoes-com-parametros/) | [07](modulo-07-funcoes/slides/index.html) | Função sem parâmetros e com parâmetros (nome, idade) | A2 | entregue |
| [35](modulo-07-funcoes/aula-35-atividade/) | [07](modulo-07-funcoes/slides/index.html) | Atividade |  | entregue |
| [36](modulo-07-funcoes/aula-36-correcao/) | [07](modulo-07-funcoes/slides/index.html) | Correção (da aula 35) | A2 | entregue |
| [37](modulo-08-formularios/aula-37-form-e-input-text/) | [08](modulo-08-formularios/slides/index.html) | form, fieldset, legend, label, input text | A2 | entregue |
| [38](modulo-08-formularios/aula-38-email-password-number/) | [08](modulo-08-formularios/slides/index.html) | input email, password, number |  | entregue |
| [39](modulo-08-formularios/aula-39-radio-data-file-textarea/) | [08](modulo-08-formularios/slides/index.html) | input radio, data e hora, file, textarea | A2 | entregue |
| [40](modulo-08-formularios/aula-40-atividade-e-correcao/) | [08](modulo-08-formularios/slides/index.html) | Atividade e correção | A2 | entregue |
| [41](modulo-09-git-e-github/aula-41-versionamento-github-terminal/) | [09](modulo-09-git-e-github/slides/index.html) | Sistemas de versionamento, GitHub, Git no terminal |  | entregue |
| [42](modulo-09-git-e-github/aula-42-conta-no-github/) | [09](modulo-09-git-e-github/slides/index.html) | Criando conta no GitHub |  | entregue |
| [43](modulo-09-git-e-github/aula-43-git-instalacao-e-projeto/) | [09](modulo-09-git-e-github/slides/index.html) | Instalando o Git (apt), criando um projeto no GitHub |  | entregue |
| [44](modulo-09-git-e-github/aula-44-git-no-vscode/) | [09](modulo-09-git-e-github/slides/index.html) | Git no VS Code |  | entregue |
| [45](modulo-09-git-e-github/aula-45-init-status-add/) | [09](modulo-09-git-e-github/slides/index.html) | git init, git status, git add . | A2 | entregue |
| [46](modulo-09-git-e-github/aula-46-commit-remote-push/) | [09](modulo-09-git-e-github/slides/index.html) | git commit, git remote, git push | A2 | entregue |
| [47](modulo-09-git-e-github/aula-47-atividade/) | [09](modulo-09-git-e-github/slides/index.html) | Atividade |  | entregue |
| [48](modulo-09-git-e-github/aula-48-correcao/) | [09](modulo-09-git-e-github/slides/index.html) | Correção (da aula 47) | A2 | entregue |
| [49](modulo-10-vetores/aula-49-vetores-elementos-indices/) | [10](modulo-10-vetores/slides/index.html) | O que é um vetor, sintaxe, elementos e índices |  | entregue |
| [50](modulo-10-vetores/aula-50-vetor-imprimir-todos/) | [10](modulo-10-vetores/slides/index.html) | Vetor com 3 nomes, imprimir um elemento, imprimir todos |  | entregue |
| [51](modulo-10-vetores/aula-51-concatenar-mudar-remover/) | [10](modulo-10-vetores/slides/index.html) | Imprimir concatenado, alterar elemento, remover elemento |  | entregue |
| [52](modulo-10-vetores/aula-52-atividade-e-correcao/) | [10](modulo-10-vetores/slides/index.html) | Atividade e correção |  | entregue |
| [53](modulo-11-objetos/aula-53-objetos-atributos-valores/) | [11](modulo-11-objetos/slides/index.html) | O que é um objeto, sintaxe, atributos e valores |  | entregue |
| [54](modulo-11-objetos/aula-54-objeto-nome-idade/) | [11](modulo-11-objetos/slides/index.html) | Objeto com nome e idade, imprimir o objeto, imprimir um atributo |  | entregue |
| [55](modulo-11-objetos/aula-55-objeto-concatenar-alterar/) | [11](modulo-11-objetos/slides/index.html) | Imprimir concatenado, alterar atributo, tira-dúvidas |  | entregue |
| [56](modulo-11-objetos/aula-56-atividade-e-correcao/) | [11](modulo-11-objetos/slides/index.html) | Atividade e correção |  | entregue |
| [57](modulo-12-percorrendo-vetores-e-objetos/aula-57-for-of-vetor/) | [12](modulo-12-percorrendo-vetores-e-objetos/slides/index.html) | for of percorrendo vetor |  | entregue |
| [58](modulo-12-percorrendo-vetores-e-objetos/aula-58-for-in-objeto/) | [12](modulo-12-percorrendo-vetores-e-objetos/slides/index.html) | for in percorrendo objeto |  | entregue |
| [59](modulo-12-percorrendo-vetores-e-objetos/aula-59-vetor-de-objetos/) | [12](modulo-12-percorrendo-vetores-e-objetos/slides/index.html) | Objetos dentro de vetor, percorrendo e imprimindo |  | entregue |
| [60](modulo-12-percorrendo-vetores-e-objetos/aula-60-atividade-e-correcao/) | [12](modulo-12-percorrendo-vetores-e-objetos/slides/index.html) | Atividade e correção |  | entregue |
| [61](modulo-13-eventos/aula-61-o-que-e-evento/) | [13](modulo-13-eventos/slides/index.html) | O que é um evento, exemplos, sites com eventos |  | entregue |
| [62](modulo-13-eventos/aula-62-alert-e-concatenacao/) | [13](modulo-13-eventos/slides/index.html) | Página HTML, alert, concatenando no alert |  | entregue |
| [63](modulo-13-eventos/aula-63-botao-onclick-alert/) | [13](modulo-13-eventos/slides/index.html) | Botão no HTML, onclick, chamando alert pelo onclick |  | entregue |
| [64](modulo-13-eventos/aula-64-atividade-e-correcao/) | [13](modulo-13-eventos/slides/index.html) | Atividade e correção |  | entregue |
| [65](modulo-14-dom/aula-65-o-que-e-dom/) | [14](modulo-14-dom/slides/index.html) | O que é a DOM, onde é usada, exemplos |  | entregue |
| [66](modulo-14-dom/aula-66-selecionando-com-queryselector/) | [14](modulo-14-dom/slides/index.html) | Selecionando elemento, sintaxe e uso do querySelector |  | entregue |
| [67](modulo-14-dom/aula-67-titulo-id-paragrafo-classe/) | [14](modulo-14-dom/slides/index.html) | Página com título e dois parágrafos, selecionar por id e por classe, imprimir no console |  | entregue |
| [68](modulo-14-dom/aula-68-atividade-e-correcao/) | [14](modulo-14-dom/slides/index.html) | Atividade e correção |  | entregue |
| [69](modulo-15-projeto-cadastro/aula-69-explicando-o-projeto/) | [15](modulo-15-projeto-cadastro/slides/index.html) | Projeto Cadastro: explicação e entrega do HTML |  | entregue |
| [70](modulo-15-projeto-cadastro/aula-70-atividade-parte-1/) | [15](modulo-15-projeto-cadastro/slides/index.html) | Atividade (parte 1) |  | entregue |
| [71](modulo-15-projeto-cadastro/aula-71-atividade-parte-2/) | [15](modulo-15-projeto-cadastro/slides/index.html) | Atividade (parte 2) |  | entregue |
| [72](modulo-15-projeto-cadastro/aula-72-correcao/) | [15](modulo-15-projeto-cadastro/slides/index.html) | Correção (das aulas 70 e 71) |  | entregue |
| [73](modulo-16-projeto-curriculo/aula-73-explicando-o-projeto/) | [16](modulo-16-projeto-curriculo/slides/index.html) | Projeto Currículo: explicação, abrir no VS Code |  | entregue |
| [74](modulo-16-projeto-curriculo/aula-74-atividade-parte-1/) | [16](modulo-16-projeto-curriculo/slides/index.html) | Atividade (parte 1) |  | entregue |
| [75](modulo-16-projeto-curriculo/aula-75-atividade-parte-2/) | [16](modulo-16-projeto-curriculo/slides/index.html) | Atividade (parte 2) |  | entregue |
| [76](modulo-16-projeto-curriculo/aula-76-correcao/) | [16](modulo-16-projeto-curriculo/slides/index.html) | Correção (das aulas 74 e 75) |  | entregue |
| [77](modulo-17-hospedagem-github-pages/aula-77-servidor-hospedagem-pages/) | [17](modulo-17-hospedagem-github-pages/slides/index.html) | Servidor, hospedagem, GitHub Pages |  | entregue |
| [78](modulo-17-hospedagem-github-pages/aula-78-configurando-o-github-pages/) | [17](modulo-17-hospedagem-github-pages/slides/index.html) | Configurando o GitHub Pages, hospedando e acessando |  | entregue |
| [79](modulo-17-hospedagem-github-pages/aula-79-tira-duvidas-revisao/) | [17](modulo-17-hospedagem-github-pages/slides/index.html) | Tira-dúvidas: revisão guiada |  | entregue |
| [80](modulo-17-hospedagem-github-pages/aula-80-desafios-opcionais/) | [17](modulo-17-hospedagem-github-pages/slides/index.html) | Tira-dúvidas: desafios opcionais |  | entregue |
