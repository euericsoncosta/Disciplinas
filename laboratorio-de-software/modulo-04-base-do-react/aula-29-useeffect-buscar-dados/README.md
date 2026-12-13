# Aula 29 – `useEffect`: buscar dados da API

**Módulo 04 · Base do React** · Tipo: aula

## Objetivo

Buscar os livros na **API da Biblioteca** quando a tela aparece, usando `useEffect`, e mostrar três situações: **carregando**, **erro** e **dados**.

## O que você vai editar nesta aula

| Arquivo | O que fazer |
|---|---|
| `meu-laboratorio/app-react/src/aulas/Aula29.jsx` | só este arquivo: faça as alterações da etapa 4 |
| `src/dados.js` | **não edite**: são os dados dos livros e dos alunos, no mesmo formato que a API devolve |
| `src/estilos.css` | **não edite**: o CSS já está pronto (tabela abaixo) |

Você **não escreve componente do zero** neste módulo: lê, prevê, altera e explica.

## Antes de começar

O `npm run dev` da aula 25 precisa estar rodando (se o terminal foi fechado, abra a pasta `meu-laboratorio/app-react` no VS Code e rode `npm run dev` de novo). Não rode `npm install` outra vez.

### A API ligada (nesta aula e na próxima)

Estas aulas conversam com a **API da Biblioteca**. Ela roda em **outro terminal**, na pasta `api-biblioteca`, como na aula 24:

```bash
npm run banco
npm start
```

Você terá **dois terminais abertos**: um com a API e um com o `npm run dev` (no VS Code, o botão **+** do terminal) **(conferir na tela)**. Para desligar a API, `Ctrl + C` no terminal dela.

## Classes de CSS disponíveis nesta aula

| Classe | O que faz |
|---|---|
| `pagina` | área da página, com margem e largura máxima |
| `titulo` | título grande (`<h1>`) |
| `grade` | organiza os cartões em colunas |
| `cartao` | caixa branca com borda (um cartão de livro) |
| `carregando` | texto cinza em itálico, para "Carregando..." |
| `aviso` | caixa de aviso (cinza) |
| `aviso-erro` | aviso vermelho (usada junto com `aviso`) |

## Compare com o que você já conhece

| Você já conhece | Agora no React |
|---|---|
| `async`, `await` e `fetch` num arquivo do Node (aula 24) | O mesmo código, dentro de uma função `carregar` que o `useEffect` chama |
| `try` e `catch` para API desligada (aula 24) | O mesmo `try`/`catch`; no `catch`, o erro vai para o estado `erro` e aparece na tela |
| `resposta.ok` para separar 200 de 401 (aula 24) | O mesmo `if (resposta.ok)`: decide se o que veio é a lista ou a mensagem de erro |
| `console.log` para ver o resultado | `setLivros(dados)` guarda o resultado no estado, e a tela mostra |

## 1. Ler

Abra o arquivo `Aula29.jsx` (pelo VS Code) **sem rodar nada ainda** e leia. Pontos de atenção:

1. Três estados: `livros` (a lista), `carregando` (começa `true`) e `erro` (começa vazio).
2. O `useEffect(() => { ... }, [])` roda **depois de a tela aparecer**. O `[]` no fim quer dizer: rode **uma vez só**, quando o componente é criado.
3. Dentro do efeito, a função `async` chamada `carregar` faz o login e depois o `fetch` de `/livros` com o token, como na aula 24, e em seguida a função é chamada (`carregar();`).
4. Se der certo, `setLivros(dados)`; se a resposta vier com erro (como 401), `setErro(dados.erro)`; se a API estiver desligada, o `catch` escreve `Não foi possível falar com a API. Ela está ligada?`.
5. No JSX, `{carregando && ...}` mostra o aviso enquanto espera, `{erro && ...}` mostra o erro, e o `map` mostra os livros.

Os trechos que mais importam:

- `useEffect(() => {`
- `}, []);`
- `if (resposta.ok) {`
- `setErro('Não foi possível falar com a API. Ela está ligada?');`
- `{carregando && <p className="carregando">Carregando livros...</p>}`

## 2. Prever

Responda **por escrito** (no caderno ou em `meu-laboratorio/aula-29-previsoes.md`) **antes de rodar**. Escreva o texto exato que você acha que vai aparecer.

1. Com a API ligada, o que aparece na tela depois de alguns instantes? Quantos livros?
   Sua previsão: ______________________

2. E nos primeiros instantes, antes de a API responder?
   Sua previsão: ______________________

3. Quantas requisições a página faz ao abrir: quantas para `/login` e quantas para `/livros`?
   Sua previsão: ______________________

4. Com a API **desligada**, o que aparece na tela?
   Sua previsão: ______________________

5. Se você apagar a linha `headers: { Authorization: ... },` do segundo `fetch`, o que aparece?
   Sua previsão: ______________________

6. O que acontece se você trocar `}, []);` por `});` (sem o `[]`)?
   Sua previsão: ______________________

## 3. Rodar e comparar

Com o `npm run dev` ligado e a API ligada, escolha **Aula 29** no menu do Firefox, e **confira cada previsão**. Onde errou, volte ao código e descubra **por que**: é aí que você aprende.

Para a previsão da API **desligada**, pare a API (`Ctrl + C`), **atualize a página (F5)** e volte a ligá-la depois.

## 4. Alterar

Faça **uma alteração de cada vez**, salve (`Ctrl + S`), veja o resultado na página, e só então passe para a próxima. Se a página quebrar, desfaça a última alteração (`Ctrl + Z`) e leia a mensagem.

1. No cartão, depois da linha do autor, acrescente `<p>Ano: {livro.ano}</p>`.
   **Resultado esperado:** Cada um dos 15 cartões mostra o ano do livro (por exemplo, `Ano: 2020` no primeiro).

2. Troque o texto do `catch` por `A API está desligada.` e **desligue a API** para testar.
   **Resultado esperado:** Com a API desligada, a página mostra `A API está desligada.`.

3. No `catch`, troque o texto por `falha.message` (ficando `setErro(falha.message);`) e teste com a API **desligada**.
   **Resultado esperado:** A página mostra a mensagem que o Firefox deu ao `fetch`: `NetworkError when attempting to fetch resource.`. O console também mostra um aviso de `Cross-Origin Request Blocked`: é o mesmo problema, a API não respondeu.

4. Depois da linha `{livros.length} livros recebidos da API.`, acrescente `{!carregando && !erro && <p>{livros.filter((livro) => livro.disponiveis > 0).length} livros com exemplares.</p>}`.
   **Resultado esperado:** Aparece `13 livros com exemplares.` (dois livros estão com 0 exemplares).

## 5. Explicar

Escreva, **com as suas palavras** (sem copiar do README), a resposta de cada pergunta. Se não conseguir, é sinal de que falta ler esse trecho de novo. Na defesa oral do projeto, você vai fazer exatamente isto: explicar um trecho de código.

1. Por que o `fetch` fica dentro do `useEffect` e não direto no corpo do componente?

2. O que o `[]` no fim do `useEffect` quer dizer?

3. Para que servem os estados `carregando`, `erro` e `livros`? O que o usuário vê em cada situação?

## Erros comuns

Cada mensagem abaixo foi gerada **no Firefox**, com o código das aulas. A mensagem mostra **o nome que está no código**: se você usar outro nome, a mensagem mostra o seu.

- **`Não foi possível falar com a API. Ela está ligada?`** (página (e aviso no console)): A API está desligada: ligue com `npm start` na pasta `api-biblioteca`. No console, o Firefox mostra `Cross-Origin Request Blocked ... (Reason: CORS request did not succeed)`: é o mesmo problema.
- **`Token não enviado. Faça login e envie o cabeçalho Authorization: Bearer <token>.`** (página): O segundo `fetch` foi sem o cabeçalho `Authorization` (resposta 401). Confira a linha `headers`.
- **`TypeError: livros.map is not a function`** (console (erro)): `setLivros(dados)` guardou uma resposta de erro (um objeto) no lugar da lista, e o `map` só existe em vetor. Isso acontece quando falta o `if (resposta.ok)`. A página fica em branco.
- **`useEffect must not return anything besides a function, which is used for clean-up.`** (console (aviso)): Escreveu `useEffect(async () => ...)`. O efeito não pode ser `async`: crie a função `async` **dentro** dele e chame-a (como o código pronto faz).
- **`a página fica pedindo dados sem parar`** (aba Rede do Firefox ou terminal da API): Faltou o `[]` no fim do `useEffect`.

> Dica de leitura: a sobreposição vermelha do Vite mostra o **arquivo, a linha e a coluna** do erro de escrita. Erros de execução aparecem no **Console** do Firefox (`Ctrl + Shift + K`) **(conferir na tela)**.

**Onde isso aparece no projeto (módulo 06):** As telas de **Livros** e **Alunos** (aulas 37 a 43) abrem com este mesmo efeito. Nas aulas 34 e 35, o login passa a ficar numa tela própria e o **token** é guardado para ser enviado nas buscas.
