# Aula 50 – Vetor com 3 nomes: imprimir um e imprimir todos

**Módulo 10 · Vetores**

## Objetivo

Criar um vetor de nomes, mostrar um elemento, e mostrar todos: primeiro um por um pelo índice, depois com o `for` e o `.length`.

## Conceito

```js
let nomes = ["Ana", "Bruno", "Carla"];
```

### Um elemento

`nomes[1]` é `"Bruno"` (o índice começa em 0, ver [aula 49](../aula-49-vetores-elementos-indices/)).

### O vetor direto na caixa: não é o formato que queremos

```js
document.getElementById("vetorDireto").textContent = nomes;
```

Aparece `Ana,Bruno,Carla`: o navegador transforma o vetor em texto juntando os elementos com **vírgula, sem espaço**. Funciona, mas não dá para escolher o formato (um por linha, numerado, com espaço). Por isso, montamos o texto nós mesmos.

### Todos, um por um, pelo índice

```js
nomes[0] + "\n" + nomes[1] + "\n" + nomes[2]
```

Funciona com 3 nomes. Mas, se a lista mudar, o código precisa mudar junto: com 4 nomes, o quarto não aparece; com 2, aparece `undefined`.

### Todos, com `for` e `.length`

```js
let texto = "";
for (let i = 0; i < nomes.length; i = i + 1) {
  texto = texto + nomes[i] + "\n";
}
```

- É o `for` da [aula 27](../../modulo-06-repeticao/aula-27-for-contador/), agora usado para percorrer o vetor: o `i` vai passando pelos índices.
- O `i` começa em **0**, porque o primeiro índice é 0.
- A condição é `i < nomes.length` (**menor**, não menor ou igual), porque o último índice é a quantidade menos 1.
- Funciona para **qualquer quantidade** de nomes, até para o vetor vazio (o laço nem roda).

### Lendo o console

`console.log(nomes);` mostra `Array(3) [ "Ana", "Bruno", "Carla" ]`: o tipo com a quantidade entre parênteses e os elementos entre colchetes, com aspas duplas. A setinha ▸ abre o vetor com os índices.

## Passo a passo

1. Abra a pasta `aula-50-vetor-imprimir-todos` no VS Code e o `index.html` no navegador, com o console aberto (`F12`).
2. No `script.js`, faça os passos 1 a 5.
3. **Teste (passo 6):** acrescente `"Diego"` no vetor; depois deixe o vetor vazio.

## Resultado esperado na página

| Caixa (id) | `["Ana", "Bruno", "Carla"]` | Com `"Diego"` | Vazio `[]` |
|---|---|---|---|
| `segundoNome` | `Segundo nome: Bruno` | igual | `Segundo nome: undefined` |
| `vetorDireto` | `Ana,Bruno,Carla` | `Ana,Bruno,Carla,Diego` | (vazia) |
| `umPorUm` | Ana, Bruno e Carla, um por linha | igual: **o Diego não aparece** | `undefined` três vezes |
| `todosComFor` | `1. Ana`, `2. Bruno`, `3. Carla`, um por linha | também `4. Diego` | (vazia) |

## Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| A última linha do `for` mostra `undefined` | Condição `i <= nomes.length`: o laço passa uma vez a mais e pede uma posição que não existe. O certo é `i < nomes.length`. |
| O primeiro nome não aparece | O `for` começou em `let i = 1`. Comece em 0. |
| A numeração começa em 0 (`0. Ana`) | Mostrou `i` em vez de `i + 1`. O índice começa em 0, mas para as pessoas a contagem começa em 1. |
| Aparece só o último nome | O texto foi substituído (`texto = nomes[i]`) em vez de acumulado (`texto = texto + ...`). |
| Os nomes aparecem `Ana,Bruno,Carla` | O vetor foi escrito direto na caixa. Monte o texto com o `for`. |
