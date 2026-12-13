# Aula 49 – Vetores: elementos e índices

**Módulo 10 · Vetores**

## Objetivo

Entender o que é um vetor, como se escreve, o que são elementos e índices, e por que o primeiro índice é **0**.

## Conceito

- **Vetor** (em inglês, *array*): uma variável que guarda uma **lista** de valores, em ordem.
- **Elemento:** cada valor da lista.
- **Índice:** a posição de cada elemento. **Começa em 0.**
- **`.length`:** a quantidade de elementos.

```js
let chamada = ["Ana", "Bruno", "Carla", "Diego"];
```

| Índice | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| Elemento | `"Ana"` | `"Bruno"` | `"Carla"` | `"Diego"` |

```js
chamada[0]                    // "Ana"   (o PRIMEIRO é o índice 0)
chamada[3]                    // "Diego" (o último: quantidade menos 1)
chamada.length                // 4
chamada[chamada.length - 1]   // "Diego" (o último, sem precisar saber o número)
chamada[4]                    // undefined: a posição 4 não existe
```

### O ponto central: o índice começa em 0

Com 4 elementos, os índices vão de **0 a 3**. É o erro mais comum com vetores: pedir `chamada[4]` achando que é o quarto. Isso **não dá erro** no console: o JavaScript devolve `undefined` (indefinido), e o programa continua com um valor errado. Por isso:

- o primeiro é sempre `[0]`;
- o último é sempre `[vetor.length - 1]`.

### Lendo o console

`console.log(equipamentos);` mostra o vetor no console (`F12`, aba **Console**) assim:

```text
Array(4) [ "Mouse", "Teclado", "Monitor", "Headset" ]
```

Foi assim no Firefox usado para preparar a aula; em outra versão do navegador a aparência pode mudar um pouco **(conferir na tela)**.

- `Array(4)`: o tipo (vetor, em inglês *array*) e a quantidade de elementos. Com 1 ou 2 elementos, aparece só `Array`.
- Entre `[ ]`: os elementos, na ordem. Textos aparecem entre **aspas duplas**.
- Clicando na setinha ▸ à esquerda, o console abre o vetor e mostra o **índice** de cada elemento (`0: "Mouse"`, `1: "Teclado"`, …) e o `length: 4`. A linha `<prototype>: Array []` mostra o que o JavaScript sabe fazer com qualquer vetor: você pode ignorá-la.
- Um vetor vazio aparece como `Array []`.

## Passo a passo

1. Abra a pasta `aula-49-vetores-elementos-indices` no VS Code e o `index.html` no navegador, com o console aberto (`F12`).
2. No `script.js`, faça os passos 1 a 6.
3. **Teste:**
   - acrescente `"Webcam"` no fim do vetor: o passo 3 continua mostrando `Headset` (errado), e o passo 5 mostra `Webcam` (certo);
   - deixe só `["Mouse"]`;
   - deixe o vetor vazio: `[]`.

## Resultado esperado na página

| Caixa (id) | Vetor do passo 1 | Com `"Webcam"` no fim | Só `["Mouse"]` | Vazio `[]` |
|---|---|---|---|---|
| `primeiroItem` | `Primeiro: Mouse` | `Primeiro: Mouse` | `Primeiro: Mouse` | `Primeiro: undefined` |
| `ultimoItem` | `Último: Headset` | `Último: Headset` | `Último: undefined` | `Último: undefined` |
| `quantidadeItens` | `Quantidade: 4` | `Quantidade: 5` | `Quantidade: 1` | `Quantidade: 0` |
| `ultimoComLength` | `Último (com length): Headset` | `Último (com length): Webcam` | `Último (com length): Mouse` | `Último (com length): undefined` |
| `posicaoInexistente` | `Posição 4: undefined` | `Posição 4: Webcam` | `Posição 4: undefined` | `Posição 4: undefined` |

## Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| Aparece `undefined` | Posição que não existe: lembre que o índice começa em 0 e vai até a quantidade menos 1. |
| Aparece o segundo elemento quando queria o primeiro | Usou `[1]` para o primeiro. O primeiro é `[0]`. |
| A caixa fica **vazia**, sem erro | O valor `undefined` foi escrito direto, sem texto em volta (`textContent = equipamentos[4];`): o `textContent` mostra vazio. Dentro de um texto (`` `Posição 4: ${equipamentos[4]}` ``), aparece a palavra `undefined`. |
| Console: `SyntaxError: missing ] after element list` | Faltou a vírgula entre dois elementos: `["Mouse" "Teclado"]`. |
| Console: `ReferenceError: Mouse is not defined` | Faltaram as aspas num elemento de texto: `[Mouse, "Teclado"]`. |
