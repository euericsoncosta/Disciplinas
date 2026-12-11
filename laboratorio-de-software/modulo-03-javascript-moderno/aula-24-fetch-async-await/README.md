# Aula 24 – `fetch`, `async` e `await`

**Módulo 03 · JavaScript moderno** · Tipo: aula

## Objetivo

Buscar dados da **API da Biblioteca** pelo programa: `fetch`, `async` e `await`, o login com o **token**, uma rota protegida e o tratamento dos erros de verdade (API desligada, sem token, 404). No fim, a **atividade do módulo**.

## O que você vai editar nesta aula

| Arquivo | O que fazer |
|---|---|
| `aquecimento.js` | só leitura e execução: veja o aquecimento abaixo |
| `exercicio.js` | copie para `meu-laboratorio/aula-24.js` e escreva as respostas; as saídas esperadas estão no [`exercicio.md`](exercicio.md) |
| pasta `atividade/` | copie a **pasta inteira** para `meu-laboratorio/aula-24-atividade/` e siga a [`atividade.md`](atividade.md) |

## Aquecimento (5 minutos)

Abra o `aquecimento.js` desta pasta. **Antes de rodar**, escreva no caderno o que cada
`console.log` mostra. Depois rode `node aquecimento.js` e compare. Se errou, volte à
[ficha de revisão](../aula-19-revisao-funcoes-vetores-objetos/ficha-de-revisao.md).

## Antes de começar: a API ligada

Nesta aula, os programas conversam com a API de verdade. Ela precisa estar ligada, **em um terminal
separado**, como na aula 15 (pasta `api-biblioteca`):

```bash
npm run banco
npm start
```

Deixe esse terminal aberto. Os arquivos desta aula rodam em **outro** terminal
(no VS Code, o botão **+** do terminal **(conferir na tela)**), com `node arquivo.js`, dentro da pasta da aula. Não precisa instalar nada: o `fetch` já vem no Node.

## 1. Dados escritos à mão x dados que vêm da API

Até agora, os livros estavam **escritos no código** (`const livros = [ ... ]`). Num sistema de verdade,
os dados ficam no banco e o programa os **pede à API**, pela rede. Pedir pela rede **demora** (não é
instantâneo como ler uma variável), e o JavaScript não fica parado esperando: o `fetch` devolve
uma **promessa** ("a resposta vai chegar") e o programa só continua com o resultado quando você manda
**esperar** com o `await`.

| | dados à mão | dados da API |
|---|---|---|
| onde estão | no vetor, no código | no banco, atrás da API |
| como ler | `livros[0]` | `await fetch(...)` e `await resposta.json()` |
| quando estão prontos | na hora | quando a resposta chega |

Duas regras do `await`:

1. o `await` só funciona **dentro de uma função marcada com `async`**;
2. tanto o `fetch(...)` quanto o `resposta.json()` precisam de `await`.

## 2. O primeiro `fetch`

**`exemplo-01-primeiro-fetch.js`**

```js
async function principal() {
  const resposta = await fetch('http://localhost:3000/api/livros');
  console.log(resposta.status);
  console.log(resposta.ok);

  const dados = await resposta.json();
  console.log(dados);
}

principal();
```

```bash
node exemplo-01-primeiro-fetch.js
```

```text
401
false
{
  erro: 'Token não enviado. Faça login e envie o cabeçalho Authorization: Bearer <token>.'
}
```

- `async function principal() { ... }` marca a função como assíncrona; no fim, **chamamos** `principal()`.
- `resposta.status` é o número do status (o mesmo da aula 16) e `resposta.ok` é `true` para 200 a 299.
- `await resposta.json()` lê o corpo da resposta e o transforma em objeto ou vetor.
- Veio **401**: as rotas da API exigem o **token**. É o erro que o `curl` da aula 16 mostrou sem o cabeçalho.

## 3. O login: `POST` com corpo JSON

Para enviar dados (`POST`), o `fetch` recebe um segundo argumento, um objeto, com três partes: o
`method`, os `headers` (cabeçalhos) e o `body` (o corpo). O corpo precisa ser **texto JSON**: use
`JSON.stringify` para transformar o objeto em texto.

**`exemplo-02-login.js`**

```js
async function entrar() {
  const resposta = await fetch('http://localhost:3000/api/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'paulo.sales@exemplo.com', senha: 'biblioteca123' }),
  });

  const { token, funcionario } = await resposta.json();
  console.log(resposta.status);
  console.log(funcionario);
  console.log(token.length > 100);
}

entrar();
```

```bash
node exemplo-02-login.js
```

```text
200
{
  id: 2,
  nome: 'Paulo Henrique Sales',
  email: 'paulo.sales@exemplo.com',
  cargo: 'Auxiliar de biblioteca'
}
true
```

A resposta tem o `token` e o `funcionario`: a desestruturação da aula 22, agora com dados reais. O
token é longo (por isso, mostramos só se tem mais de 100 caracteres): **nunca** o escreva no
código nem o compartilhe.

## 4. Uma rota protegida: o token no cabeçalho

Com o token, cada pedido leva o cabeçalho `Authorization: Bearer TOKEN`. Agora juntamos tudo: o
`await`, o `filter`, o `map` e a template string.

**`exemplo-03-rota-protegida.js`**

```js
const BASE = 'http://localhost:3000/api';

async function entrar(email, senha) {
  const resposta = await fetch(`${BASE}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, senha }),
  });
  const { token } = await resposta.json();
  return token;
}

async function principal() {
  const token = await entrar('paulo.sales@exemplo.com', 'biblioteca123');

  const resposta = await fetch(`${BASE}/livros`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const livros = await resposta.json();

  console.log(`${resposta.status}: ${livros.length} livros`);
  const semExemplar = livros.filter((livro) => livro.disponiveis === 0);
  console.log(semExemplar.map((livro) => livro.titulo));
}

principal();
```

```bash
node exemplo-03-rota-protegida.js
```

```text
200: 15 livros
[ 'Matemática Financeira Básica', 'O Farol e a Tempestade' ]
```

- `async function entrar(...)` **devolve** o token com `return`; quem chama usa `await entrar(...)` (uma função `async` também devolve uma promessa).
- `{ email, senha }` é o objeto com os nomes iguais aos das variáveis (um atalho do JavaScript): vale `{ email: email, senha: senha }`.
- A resposta de `/api/livros` é o vetor de objetos que você conhece, com o `disponiveis` já calculado.

## 5. Erros da API: `resposta.ok` e a mensagem

Quando a API recusa o pedido, ela responde com um status de erro (400, 401, 404...) e um corpo
`{ "erro": "..." }`. O `fetch` **não** dá erro nesse caso: quem confere é você, com `resposta.ok`.

**`exemplo-04-erros-da-api.js`**

```js
const BASE = 'http://localhost:3000/api';

async function entrar(email, senha) {
  const resposta = await fetch(`${BASE}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, senha }),
  });
  const { token } = await resposta.json();
  return token;
}

async function buscar(caminho, token) {
  const resposta = await fetch(`${BASE}${caminho}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const dados = await resposta.json();
  if (!resposta.ok) {
    console.log(`Erro ${resposta.status}: ${dados.erro}`);
    return null;
  }
  return dados;
}

async function principal() {
  const token = await entrar('paulo.sales@exemplo.com', 'biblioteca123');

  const livro = await buscar('/livros/6', token);
  console.log(livro.titulo);

  await buscar('/livros/999', token);
  await buscar('/livro', token);
  await buscar('/livros', 'token-que-nao-existe');
}

principal();
```

```bash
node exemplo-04-erros-da-api.js
```

```text
O Farol e a Tempestade
Erro 404: Livro não encontrado.
Erro 404: Rota não encontrada: GET /api/livro
Erro 401: Token inválido. Faça login novamente.
```

Três erros reais da API apareceram:

| Pedido | Status | Mensagem |
|---|:---:|---|
| `/livros/999` (o livro não existe) | 404 | `Livro não encontrado.` |
| `/livro` (endereço errado) | 404 | `Rota não encontrada: GET /api/livro` |
| `/livros` com um token que não vale | 401 | `Token inválido. Faça login novamente.` |

A mensagem vem **da API** em `dados.erro`: a tela do módulo 05 vai mostrar esse texto ao usuário.

## 6. A API desligada: `try` e `catch`

Se a API estiver **desligada**, o `fetch` nem chega a ter uma resposta: ele **falha** (`fetch failed`).
O `try { ... } catch (erro) { ... }` executa o bloco do `try` e, se algo falhar, **pula** para o
`catch` com o erro, em vez de derrubar o programa. **Desligue a API** (`Ctrl + C` no terminal dela) e rode:

**`exemplo-05-api-desligada.js`**

```js
async function principal() {
  try {
    const resposta = await fetch('http://localhost:3000/api/livros');
    console.log(resposta.status);
  } catch (erro) {
    console.log('Não foi possível falar com a API. Ela está ligada?');
    console.log(erro.message);
    console.log(erro.cause.code);
  }
}

principal();
```

```bash
node exemplo-05-api-desligada.js
```

```text
Não foi possível falar com a API. Ela está ligada?
fetch failed
ECONNREFUSED
```

Com a API desligada, o `catch` mostra a mensagem amigável e os detalhes (`fetch failed`, com a causa
`ECONNREFUSED`: "conexão recusada", ninguém atendeu na porta 3000). **Ligue a API de novo** (`npm start`)
antes de seguir. Com a API ligada, esse mesmo arquivo cai no `console.log(resposta.status)` (e mostra 401).

## 7. O erro mais comum: esquecer o `await`

Sem o `await`, você não recebe a resposta: recebe a **promessa** dela.

**`exemplo-06-esqueci-o-await.js`**

```js
const BASE = 'http://localhost:3000/api';

async function principal() {
  const login = await fetch(`${BASE}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'paulo.sales@exemplo.com', senha: 'biblioteca123' }),
  });
  const { token } = await login.json();

  const resposta = await fetch(`${BASE}/livros`, { headers: { Authorization: `Bearer ${token}` } });
  const livros = resposta.json();
  console.log(livros);
  console.log(livros.length);
}

principal();
```

```bash
node exemplo-06-esqueci-o-await.js
```

```text
Promise { <pending> }
undefined
```

Faltou o `await` antes de `resposta.json()`: `livros` não é o vetor, é uma `Promise { <pending> }`
("promessa pendente"), e o `livros.length` é `undefined`. Se você chamasse `livros.map(...)`, veria
`TypeError: livros.map is not a function`. A cura é sempre a mesma: **`await` antes de todo `fetch` e
de todo `.json()`**.

## Exercícios

Siga o [`exercicio.md`](exercicio.md) (a API precisa estar ligada) e depois a **atividade do módulo**.

## Atividade do módulo

Na [`atividade.md`](atividade.md), você junta o módulo inteiro em um relatório da biblioteca feito por
dois arquivos: arrow functions, `map` e `filter`, desestruturação, spread, `import`/`export`, `fetch`,
`async`/`await` e `try/catch`.

## Erros comuns

| O que aparece | Causa | O que fazer |
|---|---|---|
| `Promise { <pending> }` em vez dos dados; `undefined` em `livros.length` | faltou o `await` antes de `resposta.json()` (ou do `fetch`) | escreva `await` antes de todo `fetch(...)` e de todo `.json()` |
| `TypeError: livros.map is not a function` | a mesma causa: `livros` é uma promessa, não um vetor | coloque o `await` |
| `SyntaxError: await is only valid in async functions and the top level bodies of modules` | usou `await` em uma função que não é `async` | escreva `async function nome() { ... }` |
| `TypeError: fetch failed` (causa `ECONNREFUSED`) | a API está desligada, ou o endereço/porta está errado | ligue a API (`npm start` na pasta `api-biblioteca`) ou use `try/catch` para avisar |
| `Token não enviado. Faça login e envie o cabeçalho Authorization: Bearer <token>.` (status 401) | faltou o cabeçalho `Authorization` no `fetch` | envie `headers: { Authorization: `Bearer ${token}` }` |
| `O corpo da requisição não é um JSON válido.` (status 400) | faltou o `JSON.stringify` no `body` | `body: JSON.stringify({ email, senha })` |
| `Dados inválidos.` com `O e-mail é obrigatório.` | faltou o cabeçalho `Content-Type: application/json` no `POST` | escreva `headers: { 'Content-Type': 'application/json' }` |
| `TypeError: Cannot read properties of undefined (reading 'nome')` | leu `funcionario.nome` de uma resposta de **erro** (que não tem `funcionario`) | confira `resposta.ok` antes de usar os dados |

## Confira

- [ ] Você usou `await` dentro de uma `async function`.
- [ ] Você fez o login com `fetch` (`POST`, `headers` e `body` com `JSON.stringify`) e guardou o token.
- [ ] Você buscou uma rota protegida mandando o cabeçalho `Authorization`.
- [ ] Você conferiu `resposta.ok` e mostrou a mensagem de erro que a API devolve.
- [ ] Você usou `try/catch` para a API desligada.
- [ ] Você sabe o que acontece quando se esquece o `await`.

**Onde isso aparece no React:** o `useEffect` (aula 32) chama uma função `async` que faz `await fetch(...)` para buscar os livros da API; o `try/catch` mostra na tela o aviso de "API desligada"; e o token do login (aula 35) vai no cabeçalho `Authorization: Bearer`, exatamente como nos exemplos desta aula.

Próxima aula: módulo 04, a base do React (aula 25).
