# Aula 51 – Vetores: concatenar, mudar e remover

**Módulo 10 · Vetores**

## Objetivo

Mostrar os elementos de um vetor numa frase só, mudar o valor de um elemento, remover elementos com `pop()` e `shift()` e, como complemento, adicionar com `push()`.

## Conceito

### Imprimir concatenado

Para mostrar `Mouse, Teclado, Pendrive, Monitor` numa linha, junte cada elemento com o `for` e coloque `", "` **entre** eles, ou seja, depois de cada um **menos o último**:

```js
texto = texto + lista[i];
if (i < lista.length - 1) {
  texto = texto + ", ";
}
```

Nesta aula, isso fica numa **função** (módulo 07) que devolve o texto, para usar várias vezes.

### Mudar o valor de um elemento

```js
produtos[2] = "HD externo";   // o elemento do índice 2 passa a ser "HD externo"
```

### Remover: `pop()` e `shift()`

| Método | O que faz | Devolve |
|---|---|---|
| `produtos.pop()` | Remove o **último** elemento | O elemento que saiu |
| `produtos.shift()` | Remove o **primeiro** elemento; os outros andam uma posição para a frente | O elemento que saiu |

```js
let removido = produtos.pop();    // guarda o que saiu
```

- Eles **mudam o vetor**: o elemento sai da lista e o `.length` diminui.
- Num vetor **vazio**, devolvem `undefined`, sem erro.

### Complemento: `push()`

```js
produtos.push("Webcam");   // adiciona no FIM; o .length aumenta
```

Vamos precisar do `push()` nas atividades, para acrescentar itens a uma lista.

### Lendo o console

Mostre o vetor **dentro de um texto** depois de cada mudança, com o `${ }`:

```js
console.log(`Depois do pop: ${produtos}`);
```

O console escreve os elementos separados por vírgula, do jeito que estão **naquele momento**: `Depois do pop: Mouse,Teclado,HD externo`.

> **Por que não `console.log(produtos);`?** O Firefox só desenha o vetor no console depois que o programa termina de carregar. Como o seu programa muda o vetor várias vezes nesse tempo, as linhas de `console.log(produtos);` aparecem **todas com o vetor já mudado** (o do final), e você não consegue comparar um passo com o outro **(conferir na tela)**. Dentro de um texto, cada linha guarda o vetor do momento em que foi escrita.

## Passo a passo

1. Abra a pasta `aula-51-concatenar-mudar-remover` no VS Code e o `index.html` no navegador, com o console aberto (`F12`).
2. O vetor `produtos` já está no começo do `script.js`. Faça os passos 1 a 5, **na ordem**: cada passo muda o vetor para o passo seguinte.
3. **Teste:** troque o vetor do começo por `[]` (vazio).

## Resultado esperado na página

| Caixa (id) | Vetor do começo | Vetor vazio `[]` |
|---|---|---|
| `listaInicial` | `Produtos: Mouse, Teclado, Pendrive, Monitor` | `Produtos: lista vazia` |
| `listaAlterada` | `Produtos: Mouse, Teclado, HD externo, Monitor` | `Produtos: undefined, undefined, HD externo` |
| `removidoDoFim` | `Removido do fim: Monitor \| Ficou: Mouse, Teclado, HD externo` | `Removido do fim: HD externo \| Ficou: undefined, undefined` |
| `removidoDoInicio` | `Removido do início: Mouse \| Ficou: Teclado, HD externo` | `Removido do início: undefined \| Ficou: undefined` |
| `listaComPush` | `Ficou: Teclado, HD externo, Webcam (3 produtos)` | `Ficou: undefined, Webcam (2 produtos)` |

Com o vetor vazio, o passo 2 cria um vetor com **buracos**: escrever no índice 2 de um vetor vazio faz o `.length` virar 3, com as posições 0 e 1 vazias. Elas valem `undefined`, e é isso que aparece na lista. Na prática: **mude só posições que existem**.

## Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| Sobra uma vírgula no fim (`Mouse, Teclado, `) | O `", "` foi juntado depois de **todos** os elementos. Junte só quando `i < lista.length - 1`. |
| Aparece `undefined` no lugar do produto removido | O `pop()` ou o `shift()` foi chamado duas vezes, ou não foi guardado numa variável antes de mostrar. |
| O `pop()` removeu o primeiro | Trocou os métodos: `pop()` tira do **fim**, `shift()` tira do **início**. |
| Console: `TypeError: produtos.pop is not a function` | `produtos` não é um vetor (por exemplo, foi trocado por um texto: `produtos = "Mouse"`). |
| A lista concatenada mostra `lista vazia` com produtos | A condição do vazio está errada: o certo é `lista.length === 0`. |
