# Aula 09 – Operadores matemáticos

**Módulo 03 · Operadores matemáticos e saída no HTML**

## Objetivo

Entender o que é um operador e usar os seis operadores matemáticos do JavaScript em contas do dia a dia, guardando os resultados em variáveis.

## Conceito

- **Operador:** um símbolo que faz uma operação com valores. Os operadores matemáticos fazem contas e devolvem um número.
- **Para que servem:** calcular troco, média, desconto, divisão de conta, área… Quase todo programa faz contas.

| Operador | Nome | Exemplo | Resultado |
|:---:|---|---|---|
| `+` | soma | `10 + 3` | `13` |
| `-` | subtração | `10 - 3` | `7` |
| `*` | multiplicação | `10 * 3` | `30` |
| `/` | divisão | `10 / 4` | `2.5` |
| `%` | resto da divisão | `10 % 3` | `1` |
| `**` | potência | `10 ** 2` | `100` |

- **Resto (`%`):** é o que sobra numa divisão inteira. `10 % 3` dá `1` porque 10 dividido por 3 dá 3 e sobra 1. O resto de um número dividido por 2 é sempre `0` ou `1`.
- **Decimais:** o resultado usa **ponto**: `2.5`, não `2,5`.
- **Guardar o resultado:** é comum guardar a conta em uma variável e depois mostrar a variável.

```js
let conta = 120;
let amigos = 4;
let porPessoa = conta / amigos;
console.log(`Cada um paga R$ ${porPessoa}`);   // Cada um paga R$ 30
```

## Passo a passo

1. Abra a pasta `aula-09-operadores-matematicos` no VS Code e o `index.html` no navegador, com o console aberto (`F12` → aba **Console**).
2. No `script.js`, faça os passos 1 a 7, salvando (`Ctrl + S`) e atualizando (`F5`) a cada passo.
3. Monte as frases com interpolação, usando as variáveis, e não os números escritos à mão.

## Resultado esperado no console

```
17 + 5 = 22
17 - 5 = 12
17 * 5 = 85
17 / 5 = 3.4
17 % 5 = 2
17 ** 5 = 1419857
Troco: R$ 32
Cada um paga: R$ 30
Desconto: R$ 8
Resto de 7 por 2: 1
Alunos sem grupo: 1
Área do laboratório: 36 m²
```

No passo 5, ao trocar o número: 8 e 20 dão resto `0`, e 7 e 15 dão resto `1`. Os números com resto `0` na divisão por 2 são os **pares**.
