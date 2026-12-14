# Aula 34 – Projeto e tela de login

**Módulo 06 · Projeto guiado Biblioteca** · Tipo: aula demonstrada

## Objetivo

Copiar a base do projeto, instalar as dependências, conferir que a API está ligada e fazer a **IA escrever a tela de login**, que chama `POST /api/login` e avisa quando o e-mail ou a senha estão errados e quando a API está desligada.

## O que esta aula entrega do contrato de tela

Vale o [contrato de tela](../CONTRATO-DE-TELA.md). Itens que **passam a valer** hoje:

| Código | O que precisa existir |
|---|---|
| L1 | Ao abrir o sistema sem sessão aparece a tela de login: título «Entrar na Biblioteca», campos com os rótulos «E-mail» e «Senha» (começam vazios) e o botão «Entrar». Não aparece menu. |
| L2 | Com algum campo vazio, clicar em «Entrar» mostra «Informe o e-mail e a senha.» e **não faz nenhuma requisição** à API. |
| L3 | Com e-mail ou senha errados, mostra «E-mail ou senha incorretos.» (a mensagem vem da API) e continua na tela de login. |
| L4 | Com a API desligada, mostra «Não foi possível falar com a API. Ela está ligada?». |
| L5 | Enquanto espera a resposta da API, o botão fica desabilitado e com o texto «Entrando...». |
| L6 | Com e-mail e senha certos, mostra «Login feito. Olá, {nome}!», onde {nome} é o nome do funcionário que a API devolveu. |
| L8 | O campo «Senha» não mostra o que é digitado. |
| L9 | Depois de uma mensagem de erro, digitar os dados certos e entrar funciona, e a mensagem de erro some. |
| G1 | Entrar, usar o sistema e sair não gera nenhum erro de JavaScript no console. |

## O que você vai editar nesta aula

| Arquivo | Quem escreve |
|---|---|
| `src/App.jsx` | a IA reescreve (hoje é só um texto de boas-vindas) |
| `src/telas/TelaLogin.jsx` | novo: a IA cria |
| `src/servicos/api.js` | novo: a IA cria |

`package.json`, `vite.config.js`, `index.html`, `src/main.jsx`, `src/config.js` e `src/estilos.css`: **nunca**. Vieram prontos e a IA não pode mudá-los.

## Preparação (uma única vez no módulo)

1. Copie a pasta `biblioteca-web` (que está dentro de `modulo-06-projeto-biblioteca`) para dentro da sua pasta `meu-laboratorio`, com o gerenciador de arquivos: **copiar** e **colar**. **Não** copie `node_modules`.
2. Abra a pasta `meu-laboratorio/biblioteca-web` no VS Code (**Arquivo → Abrir Pasta**) **(conferir na tela)** e o terminal integrado (**Terminal → Novo Terminal**).
3. Instale as dependências **uma vez só** (nas próximas aulas **não** repita):

```bash
npm install
```

4. **Confira a API.** Ela precisa estar ligada, em outro terminal (no VS Code, o botão **+** do terminal) **(conferir na tela)**, dentro da pasta `api-biblioteca`: `npm start`. Para ter certeza de que ela responde, **neste** terminal:

```bash
curl -s http://localhost:3000/api/resumo
```

Ela deve responder pedindo o login (a resposta é um erro **de propósito**: você ainda não enviou o token):

```text
{"erro":"Token não enviado. Faça login e envie o cabeçalho Authorization: Bearer <token>."}
```

Se aparecer `curl: (7) Failed to connect`, a API **não está ligada**: volte ao passo anterior.
5. Ligue o projeto e abra o endereço no Firefox:

```bash
npm run dev
```

Abra `http://localhost:5173/`: a página mostra «Biblioteca» e um aviso de que as telas ainda não existem. É o esperado.

O **login de exemplo** (`bibliotecaria@exemplo.com`, com a senha que está no README da API) você **digita à mão** nos campos. Nunca no código, nunca na conversa com a IA.

## 1. Pedidos sugeridos à IA

Cole **no início da conversa** as regras gerais (`REGRAS-DO-PROJETO.md`) **e** o contrato desta tela ([`contratos-de-tela/login-e-sessao.md`](../contratos-de-tela/login-e-sessao.md)) e, em cada pedido, o **arquivo atual** (quando existir). Pedidos **pequenos, um por vez**. Estes são sugestão: você pode pedir de outro jeito, desde que o resultado cumpra o contrato.

**1. A tela, ainda sem API**

> Tarefa: Crie o arquivo `src/telas/TelaLogin.jsx`: um formulário com o título «Entrar na Biblioteca», os campos «E-mail» e «Senha» (a senha não pode aparecer na tela) e o botão «Entrar». Os campos começam vazios. Ainda **não** chame a API: só guarde o que a pessoa digita em estados.
> Formato: só esse arquivo, completo.

**2. A conversa com a API**

> Tarefa: Crie o arquivo `src/servicos/api.js` com uma função que faz `POST /api/login` com o e-mail e a senha e devolve os dados. Se a API responder erro, a função deve lançar um erro com a mensagem que veio em `erro`. Se o `fetch` falhar (API desligada), lance «Não foi possível falar com a API. Ela está ligada?». Use `API` de `src/config.js`.
> Formato: só esse arquivo, completo.

**3. Ligar as duas peças**

> Tarefa: Altere `src/telas/TelaLogin.jsx` para, ao clicar em «Entrar», chamar essa função e mostrar a mensagem de erro na tela. Se algum campo estiver vazio, mostre «Informe o e-mail e a senha.» **sem chamar a API**. Enquanto espera, o botão fica desabilitado e diz «Entrando...».
> Formato: só esse arquivo, completo.

**4. Mostrar o resultado**

> Tarefa: Altere `src/App.jsx` para mostrar a tela de login e, quando o login der certo, mostrar «Login feito. Olá, {nome}!», com o nome do funcionário que a API devolveu.
> Formato: só esse arquivo, completo.

## 2. Ler (antes de colar no projeto)

Aplique a lista de leitura da aula 32 e, **nesta aula em especial**:

- Há **e-mail ou senha escritos no código**? Não pode: o login de exemplo você digita à mão.
- O campo «Senha» usa `type="password"`?
- A validação de campo vazio acontece **antes** do `fetch`? (procure o `if` antes da chamada)
- O `fetch` está dentro de `try` e `catch`, e o `catch` lança a mensagem da API desligada?
- Importou algo além de `react` e arquivos do projeto? Usou `axios`, `.then`, `localStorage`?
- O endereço vem de `API` (`config.js`) e a rota é `/login`? Mexeu em algum arquivo que não era para mexer?

## 3. Testar

Escreva o **resultado obtido** na sua tabela de testes (modelo da aula 32). Os casos abaixo são o mínimo, com os **casos de borda**:

| # | Ação | Resultado esperado | Item |
|---|---|---|---|
| 1 | Abrir `http://localhost:5173/` sem digitar nada | título «Entrar na Biblioteca», campos vazios, botão «Entrar», sem menu | L1 |
| 2 | Clicar em «Entrar» com os dois campos vazios | «Informe o e-mail e a senha.» e nenhuma requisição (aba **Rede** do Firefox vazia) | L2 |
| 3 | Só o e-mail preenchido, senha vazia (fronteira) | a mesma mensagem | L2 |
| 4 | E-mail certo e senha errada | «E-mail ou senha incorretos.» e continua no login | L3 |
| 5 | E-mail que não existe | a mesma mensagem | L3 |
| 6 | Desligar a API (`Ctrl + C` no terminal dela) e clicar em «Entrar» | «Não foi possível falar com a API. Ela está ligada?» | L4 |
| 7 | Pausar a API (`Ctrl + Z` no terminal dela) e clicar em «Entrar» | o botão fica desabilitado, com «Entrando...» (digite `fg` no terminal da API para continuar) | L5 |
| 8 | Digitar na senha | só pontinhos, nunca as letras | L8 |
| 9 | Entrar com os dados certos | «Login feito. Olá, {nome}!» com o nome que a API devolveu | L6 |
| 10 | Errar uma vez, depois entrar certo | a mensagem de erro some | L9 |
| 11 | Olhar o Console do Firefox (`Ctrl + Shift + K`) durante tudo isso | nenhum erro em vermelho do JavaScript | G1 |

## 4. Corrigir

Os defeitos mais prováveis **nesta** etapa e como pedir a correção (uma coisa só por pedido):

| O que você vê | Pedido de correção |
|---|---|
| A senha aparece em letras | «Na tela de login, o campo Senha mostra o que eu digito. Faça com que ele esconda o texto (`type="password"`). Mude só isso.» |
| A API é chamada com os campos vazios (aba **Rede** mostra o `POST login`) | «Com os campos vazios, o código chama a API. Antes do `fetch`, se algum campo estiver vazio, mostre «Informe o e-mail e a senha.» e saia da função. Mude só isso.» |
| Com a API desligada aparece `Failed to fetch` ou `NetworkError when attempting to fetch resource.` | «Com a API desligada aparece "NetworkError when attempting to fetch resource.". Capture a falha do `fetch` com `try` e `catch` e mostre «Não foi possível falar com a API. Ela está ligada?». Mude só isso.» |
| A IA escreveu o e-mail e a senha no código | «Não escreva e-mail nem senha no código. Os campos começam vazios e a pessoa digita.» |
| A IA usou `axios` ou instalou um pacote | «Não use axios nem instale pacote. Use só `fetch` com `async` e `await`, como está no REGRAS-DO-PROJETO.» |
| O erro de rede aparece como «Cross-Origin Request Blocked...» no Console | Não é defeito do código: o Vite precisa estar na porta `5173` (a API só aceita essa). Pare o outro `npm run dev` e rode de novo. |

## 5. Registrar

- Uma linha por pedido, no modelo da aula 33: **o que pedi**, **o que recebi**, **o que testei** e **o que corrigi**.
- Escreva **quais itens do contrato** (L1, L2...) o resultado cumpriu na primeira vez e quais só depois de um pedido de correção.
- Anote se a IA escreveu algo que **você não pediu** e o que você fez com isso.

## 6. Explicar

Responda **com as suas palavras**, olhando o código que **você** entregou (é o treino da defesa oral):

1. Conte, passo a passo, o que acontece desde o clique em «Entrar» até a mensagem aparecer. Aponte no código **onde a API é chamada**.
2. Como o código sabe que a API está desligada? **Onde** a mensagem é escolhida?
3. Por que o botão fica desabilitado enquanto espera? O que poderia dar errado se não ficasse?

## 7. Guardar

Primeiro commit do projeto. A identidade do Git fica **no projeto** (nunca `--global`); a [aula 45 de programacao-web-js](../../../programacao-web-js/modulo-09-git-e-github/aula-45-init-status-add/README.md) explica a escolha do e-mail. Troque o nome e o e-mail pelos seus:

```bash
git init
git config user.name "Seu Nome"
git config user.email "seu.email@exemplo.com"
git add .
git commit -m "Aula 34: tela de login"
git log --oneline
```

Enviar para o GitHub é **recomendado**, mas não obrigatório hoje: se for enviar, siga a [folha de consulta do token](../../../programacao-web-js/modulo-09-git-e-github/folha-de-consulta-token.md) e **sempre** faça a limpeza do fim da aula (sair do GitHub, fechar a janela privativa, encerrar o cache de credenciais).

## Se você se perdeu

Recomece da base: copie de novo a pasta `biblioteca-web` e o `npm install`.
