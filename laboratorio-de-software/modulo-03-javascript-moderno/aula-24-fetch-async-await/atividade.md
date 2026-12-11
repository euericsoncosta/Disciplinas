# Aula 24 – Atividade do módulo: relatório da biblioteca

- **Nome:** (seu nome)

Você vai fazer um **relatório da biblioteca** com dados reais da API, usando tudo o que o módulo ensinou.
A API precisa estar ligada e com o banco recriado (`npm run banco` e `npm start`).

Copie a pasta `atividade/` inteira (com o `package.json`) para `meu-laboratorio/aula-24-atividade/`. São dois arquivos
para você escrever; os passos estão **nos comentários**:

| Arquivo | O que fazer |
|---|---|
| `api.js` | o "cliente" da API: `BASE`, `entrar` e `buscar`, com `export` |
| `principal.js` | importa as duas funções e monta o relatório |

Para rodar (em um terminal, dentro da pasta):

```bash
cd aula-24-atividade
node principal.js
```

## O que cada parte usa do módulo

| Recurso | Aula | Onde aparece na atividade |
|---|:---:|---|
| `const`, `if`, `for`, template string | 18 | o `for` dos alertas, as mensagens |
| funções, vetores, objetos | 19 | `entrar`, `buscar`, os vetores de dados |
| arrow function | 20 | dentro do `map` e do `filter` |
| `map` e `filter` | 21 | títulos, nomes, textos dos atrasados |
| desestruturação e spread | 22 | `{ funcionario }`, o parâmetro do `map`, `alertas` e `resumo` |
| `import` e `export` | 23 | `api.js` e `principal.js` |
| `fetch`, `async`, `await`, `try/catch` | 24 | login, buscas e o aviso de API desligada |

## Saída esperada

Com o banco recém-criado (`npm run banco`), o `node principal.js` mostra:

```text
Funcionário: Paulo Henrique Sales (Auxiliar de biblioteca)
Alunos de Informática: 6
Alertas: 4
Sem exemplar: Matemática Financeira Básica
Sem exemplar: O Farol e a Tempestade
Atrasado: Isabela Freitas - O Farol e a Tempestade
Atrasado: João Batista Melo - Matemática Financeira Básica
{ livros: 15, alunos: 12, atrasados: 2 }
```

## Confira

- [ ] Todos os `fetch` e todos os `.json()` têm `await`.
- [ ] O token **não** está escrito no código: vem do login.
- [ ] `entrar` e `buscar` têm `export`; o `principal.js` as importa com chaves.
- [ ] Desligando a API, o programa mostra `Não foi possível falar com a API. Ela está ligada?` (e não um erro comprido).
- [ ] O `alertas` é **um** vetor, montado com spread.
