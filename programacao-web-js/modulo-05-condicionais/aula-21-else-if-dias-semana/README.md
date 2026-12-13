# Aula 21 – if, else if e else: dias da semana

**Módulo 05 · Condicionais**

## Objetivo

Escolher entre **três ou mais** caminhos com `if`, `else if` e `else`, usando os dias da semana como exemplo, e terminar a eleição do grêmio com o caso de empate.

## Conceito

- **`else if`:** acrescenta mais uma condição. O JavaScript testa de cima para baixo e executa **só o primeiro** bloco cuja condição for `true`.
- **`else` final:** cobre "todos os outros casos". É onde fica o "Dia inválido".
- **Diferença para vários `if` (aula 17):** com vários `if` soltos, todos são testados; com `else if`, assim que um é verdadeiro, os outros são pulados.

```js
if (nota >= 9) {
  conceito = "A";
} else if (nota >= 7) {
  conceito = "B";      // só chega aqui se a nota for menor que 9
} else {
  conceito = "C";
}
```

- **Dias da semana:** 1 domingo, 2 segunda, 3 terça, 4 quarta, 5 quinta, 6 sexta, 7 sábado.
- **Dois tipos de "inválido":** um **número** fora de 1 a 7 cai no `else` e mostra "Dia inválido". Uma entrada que **não é número** (vírgula, texto, vazio, Cancelar) é pega pela validação da aula 17 e mostra "Digite um número de 1 a 7".
- O mesmo problema será resolvido com `switch` na [aula 23](../aula-23-switch-dias-semana/), para comparar os dois jeitos.

## Passo a passo

1. Abra a pasta `aula-21-else-if-dias-semana` no VS Code e o `index.html` no navegador.
2. No `script.js`, faça os passos 1 a 4, salvando e clicando em **Executar** a cada passo. O programa pergunta o dia e os votos de cada chapa (três janelas).
3. No passo 5, clique em **Executar de novo** para cada valor do roteiro.

## Resultado esperado na página

Aceitando os valores sugeridos (dia 3, votos 14 e 11):

| Caixa (id) | Aparece |
|---|---|
| `diaDaSemana` | Terça-feira |
| `classificacaoDia` | Dia de aula |
| `resultadoGremio` | Chapa A venceu |

### Roteiro de ramos a testar

| Dia digitado | `diaDaSemana` | `classificacaoDia` | Ramo |
|:---:|---|---|---|
| 1 | Domingo | Fim de semana | primeiro `if` |
| 2 | Segunda-feira | Dia de aula | fronteira da faixa 2 a 6 |
| 3 | Terça-feira | Dia de aula | meio |
| 6 | Sexta-feira | Dia de aula | fronteira da faixa 2 a 6 |
| 7 | Sábado | Fim de semana | último `else if` |
| 0 | Dia inválido | Dia inválido | `else` (número fora da faixa) |
| 8 | Dia inválido | Dia inválido | `else` (número fora da faixa) |
| `3,5` (vírgula) | Digite um número de 1 a 7 | Digite um número de 1 a 7 | validação |
| `abc` | Digite um número de 1 a 7 | Digite um número de 1 a 7 | validação |
| vazio + **OK** | Digite um número de 1 a 7 | Digite um número de 1 a 7 | validação |
| **Cancelar** | Digite um número de 1 a 7 | Digite um número de 1 a 7 | validação |

| Votos A e B digitados | `resultadoGremio` | Ramo |
|:---:|---|---|
| 14 e 11 | Chapa A venceu | `if` |
| 9 e 11 | Chapa B venceu | `else if` |
| 12 e 12 | Empate | `else` |
| `11,5` e 11 | Votos inválidos | validação |

**Limite conhecido:** o dia `3.5` (com ponto) é um número e passa na validação. `diaDaSemana` mostra "Dia inválido" e `classificacaoDia` mostra "Dia de aula" (porque 3.5 está entre 2 e 6). A validação só confere que é um número, não que é inteiro.

## Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| Console: `SyntaxError: expected expression, got keyword 'else'` | Chave fechada no lugar errado: cada `else if` vem logo depois do `}` anterior. |
| Console: `SyntaxError: unexpected token: '{'` | Foi escrito `elseif` (junto) no lugar de `else if`. São duas palavras, em minúsculas. |
| Console: `SyntaxError: missing ( before condition` | Faltaram os parênteses da condição do `else if`: `else if (dia === 2) {`. |
| `if (dia === 1 \|\| 7)` diz "Fim de semana" para qualquer dia | Cada lado do `\|\|` precisa de uma comparação completa: `dia === 1 \|\| dia === 7`. |
| Dia 0 aparece como "Dia de aula" | A faixa `dia >= 2 && dia <= 6` foi escrita com `\|\|` no lugar de `&&`. |
| "Digite um número de 1 a 7" nunca aparece | O `if (!diaValido)` ficou antes de mostrar as caixas normais, e elas escrevem por cima. |
