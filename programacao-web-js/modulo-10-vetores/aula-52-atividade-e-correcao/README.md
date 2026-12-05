# Aula 52 – Atividade e correção: vetores

**Módulo 10 · Vetores**

Atividade curta (metade da aula) sobre as aulas [49](../aula-49-vetores-elementos-indices/), [50](../aula-50-vetor-imprimir-todos/) e [51](../aula-51-concatenar-mudar-remover/). Na outra metade, a correção.

## Atividade

1. Abra a pasta `aula-52-atividade-e-correcao` no VS Code e o `index.html` no navegador, com o console aberto (`F12`).
2. Os vetores `notas` e `chamada` já estão no começo do `script.js`.

### Enunciado

1. **Notas numeradas:** com o vetor `notas` e um `for`, mostre uma nota por linha: `Nota 1: 7`, `Nota 2: 5.5`, … Caixa `notasNumeradas`.
2. **Média da turma:** some as notas com o `for` e divida pela quantidade. Caixa `mediaTurma`, formato `Média da turma: 6.7`. Se o vetor estiver vazio, mostre `Nenhuma nota cadastrada`.
3. **Notas 7 ou mais:** conte quantas notas são 7 ou mais. Caixa `acimaDaMedia`, formato `Notas 7 ou mais: 3`.
4. **Chamada (formulário):** o vetor `chamada` começa com Ana, Bruno e Carla.
   - Crie a função `mostrarChamada()`, que escreve na caixa `listaChamada` o texto `Chamada (3 alunos):` e, embaixo, um nome por linha, numerado (`1. Ana`). Com a chamada vazia: `A chamada está vazia`. Chame essa função no fim do `script.js` e dentro das duas funções dos botões.
   - `adicionarAluno()` (botão **Adicionar à chamada**): lê o campo `novoAluno`. Se estiver vazio, escreve `Digite um nome` na caixa `avisoChamada`. Senão, adiciona com `push()` e escreve `Elisa entrou na chamada` (com o nome digitado).
   - `removerPrimeiro()` (botão **Remover o primeiro**): se a chamada estiver vazia, escreve `Ninguém para remover`. Senão, remove com `shift()` e escreve `Ana saiu da chamada` (com o nome que saiu).

**Teste:** vetor de notas vazio e com uma nota só; adicionar com o campo vazio; adicionar dois nomes; remover até esvaziar e tentar remover de novo.

## Correção

### Roteiro

1. Depois do tempo da atividade, abra o seu `script.js` e o `index.html` no navegador, com o console aberto.
2. Vamos resolver cada questão juntos, no projetor.
3. Compare com o seu código e corrija o que for preciso.
4. Troque os valores do vetor `notas` (vazio, uma nota) e use os botões em todos os casos do teste.

### Confira no seu código

- [ ] Os laços começam em `i = 0` e usam `i < vetor.length`.
- [ ] A média confere o vetor vazio **antes** de dividir.
- [ ] Os vetores `notas` e `chamada` são declarados **fora** das funções, no começo do arquivo, para os botões mudarem sempre a mesma lista.
- [ ] `mostrarChamada()` é chamada no fim do arquivo e depois de cada `push()` e `shift()`.
- [ ] Nenhum id da página tem o mesmo nome de uma variável ou função.

### Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| `Média da turma: NaN` com o vetor vazio | Dividiu por zero quantidade: `0 / 0` dá `NaN`. Confira o vazio antes. |
| A última nota aparece como `Nota 6: undefined` | `i <= notas.length` no lugar de `i < notas.length`. |
| Ao clicar, o nome adicionado some no clique seguinte | O vetor foi declarado **dentro** da função: a cada clique, ele é criado de novo com os três nomes. |
| O nome entra na lista, mas a caixa não muda | Faltou chamar `mostrarChamada()` depois do `push()`. |
| Ao remover, o aviso diz `undefined saiu da chamada` | O nome foi lido pelo índice **depois** do `shift()`, quando a lista já tinha andado. Guarde numa variável o que o `shift()` devolve. |
| Ao clicar, o console mostra `Uncaught ReferenceError: adicionarAluno is not defined` | A função não existe ou tem nome diferente do `onclick`. |
