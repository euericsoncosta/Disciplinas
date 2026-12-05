# Aula 70 – Projeto de cadastro: atividade, parte 1

**Módulo 15 · Projeto: cadastro de alunos**

Parte 1 do projeto: **cadastrar e listar**. Você escreve no `script.js` da pasta [`projeto-cadastro`](../projeto-cadastro/), a mesma da aula 69.

## Atividade

1. Abra a pasta `modulo-15-projeto-cadastro/projeto-cadastro` no VS Code e o `index.html` no navegador, com o console aberto (`F12`).
2. Faça as questões 1 a 3, logo abaixo dos comentários com o mesmo número no `script.js`.

### Enunciado

1. **`mostrarLista()`:** escreve na caixa `listaAlunos` uma linha por aluno, numerada, no formato `1. Ana Souza, 16 anos, Informática`. Com o vetor vazio, escreve `Nenhum aluno cadastrado`. Na caixa `totalAlunos`, escreve `Total de alunos: 2` (com o `.length` do vetor).
2. **`cadastrarAluno()`:** lê os três campos; monta um objeto `{ nome: ..., idade: ..., curso: ... }`, com a idade convertida por `Number()`; adiciona ao vetor `alunos` com `push`; escreve `Aluno cadastrado: Ana Souza` na caixa `mensagemCadastro`; chama `mostrarLista()`; e **limpa** os três campos (`.value = ""`).
3. **Ligação:** ligue `cadastrarAluno` ao botão `botaoCadastrar` pelo JavaScript, sem parênteses, e chame `mostrarLista()` no **fim** do arquivo (a página abre com `Nenhum aluno cadastrado` e `Total de alunos: 0`).

### Dicas

- O vetor `alunos` já está no começo do arquivo, **fora** das funções. Deixe assim: se ele ficar dentro de `cadastrarAluno`, volta a ficar vazio a cada clique.
- Leia os campos **dentro** de `cadastrarAluno`, para pegar o que foi digitado na hora do clique.
- Para numerar com `for of`, use um contador, como na [aula 57](../../modulo-12-percorrendo-vetores-e-objetos/aula-57-for-of-vetor/).
- Para limpar um campo, atribua um texto vazio ao `.value` dele: `campo.value = "";` (troque `campo` pelo elemento certo).

### Teste

Use **dados fictícios**.

| Ação | Resultado esperado |
|---|---|
| Abrir a página | lista `Nenhum aluno cadastrado`; `Total de alunos: 0` |
| Cadastrar Ana Souza, 16, Informática | `Aluno cadastrado: Ana Souza`; lista `1. Ana Souza, 16 anos, Informática`; `Total de alunos: 1`; campos vazios |
| Cadastrar também Bruno Lima, 17, Enfermagem | a lista com as duas linhas; `Total de alunos: 2` |

Nesta parte ainda **não há validação**: cadastrar com um campo vazio funciona (e cadastra um aluno incompleto). Isso fica para a parte 2.

Guarde o seu `script.js` no fim da aula: na aula 71 você continua nele.

A correção das duas partes é na [aula 72](../aula-72-correcao/).
