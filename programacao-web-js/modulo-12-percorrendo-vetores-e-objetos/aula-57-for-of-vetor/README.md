# Aula 57 – for of: percorrendo um vetor

**Módulo 12 · Percorrendo vetores e objetos**

## Objetivo

Percorrer um vetor com `for of`, refazer com ele o exemplo da [aula 50](../../modulo-10-vetores/aula-50-vetor-imprimir-todos/) feito com o `for` clássico, e comparar os dois.

## Conceito

```js
for (let nome of nomes) {
  // a cada volta, nome recebe o próximo elemento: "Ana", "Bruno", "Carla"
}
```

- Leia como "para cada `nome` **do** vetor `nomes`" (*of* quer dizer "de").
- A cada volta, a variável recebe o **valor** do próximo elemento, do primeiro ao último. O laço para sozinho no fim.
- Não tem índice, condição nem `i = i + 1`: não tem como errar o `<` ou o `<=`.
- O nome da variável é você quem escolhe. Costuma ser o **singular** do nome do vetor: `nome of nomes`, `preco of precos`.

### `for` clássico x `for of`

```js
// for clássico (aula 50): anda pelos ÍNDICES
for (let i = 0; i < nomes.length; i = i + 1) {
  texto = texto + nomes[i] + "\n";
}

// for of: anda pelos VALORES
for (let nome of nomes) {
  texto = texto + nome + "\n";
}
```

| | `for` clássico | `for of` |
|---|---|---|
| A variável recebe | o **índice** (0, 1, 2) | o **valor** (`"Ana"`, `"Bruno"`) |
| Para pegar o elemento | `nomes[i]` | já é a variável |
| Use quando | precisa da posição, ou de mudar elementos do vetor | só precisa dos valores |

## Passo a passo

1. Abra a pasta `aula-57-for-of-vetor` no VS Code e o `index.html` no navegador, com o console aberto (`F12`).
2. O `script.js` já vem com o exemplo da aula 50, com o `for` clássico, funcionando. Não mexa nele.
3. Faça os passos 1 a 3 com `for of`.
4. **Teste:** acrescente `"Diego"` em `nomes` e `80` em `precos`; depois deixe os dois vetores vazios.

## Resultado esperado na página

| Caixa (id) | Vetores do começo | Vetores vazios |
|---|---|---|
| `comForClassico` | `1. Ana`, `2. Bruno`, `3. Carla`, um por linha (já pronto) | (vazia) |
| `comForOf` | `Ana`, `Bruno`, `Carla`, um por linha | (vazia) |
| `numeradoComForOf` | `1. Ana`, `2. Bruno`, `3. Carla`, igual ao clássico | (vazia) |
| `totalCarrinho` | `Total do carrinho: R$ 465.5` | `Total do carrinho: R$ 0` |

## Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| Aparece `undefined` em todas as linhas | Usou `nomes[nome]` dentro do `for of`. A variável **já é** o valor: use só `nome`. |
| Aparecem `0`, `1`, `2` em vez dos nomes | Escreveu `in` no lugar de `of`: `for in` percorre as posições (aula 58). Em vetor, use `of`. |
| Todos os números da lista são `1` | O contador foi criado **dentro** do laço, ou não aumenta a cada volta. |
| `Total do carrinho: R$ 0120...` (números grudados) | O total começou como texto (`let total = "";`). Comece com o número `0`. |
| Console: `Uncaught TypeError: nomes is not iterable` | O `for of` recebeu algo que não é vetor (por exemplo, um número ou um objeto). |
