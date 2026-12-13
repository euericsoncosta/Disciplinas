# Aula 23 – switch: dias da semana

**Módulo 05 · Condicionais**

## Objetivo

Usar o `switch` para comparar uma variável com vários valores, resolvendo o mesmo problema dos dias da semana da [aula 21](../aula-21-else-if-dias-semana/) para comparar os dois jeitos.

## Conceito

- **`switch (variavel)`:** compara a variável com cada `case`, usando `===` (o tipo importa: `case 3` não combina com o texto `"3"`).
- **`break`:** encerra o `switch`. **Sem `break`, o código continua executando o próximo `case`**, mesmo que ele não combine.
- **`default`:** roda quando nenhum `case` combina, como o `else`.
- **Cases juntos:** vários `case` seguidos, sem nada entre eles, dividem o mesmo bloco.
- **Por que o `Number()` importa aqui:** o `prompt` devolve texto (`"3"`). Como o `switch` usa `===`, o texto `"3"` **nunca** combina com `case 3`. A conversão `Number(respostaDia)` das três linhas da validação é o que faz o `switch` funcionar.

### else if (aula 21) x switch (aula 23)

```js
// else if                              // switch
if (dia === 1) {                        switch (dia) {
  nomeDia = "Domingo";                    case 1:
} else if (dia === 2) {                     nomeDia = "Domingo";
  nomeDia = "Segunda-feira";                break;
} else {                                  case 2:
  nomeDia = "Dia inválido";                 nomeDia = "Segunda-feira";
}                                           break;
                                          default:
                                            nomeDia = "Dia inválido";
                                        }
```

- **Quando usar `switch`:** quando a mesma variável é comparada com valores **exatos** (1, 2, 3… ou textos).
- **Quando usar `else if`:** quando há **faixas** (`>= 7`, `< 18.5`) ou condições diferentes. O `switch` não faz `>` nem `<`.

## Passo a passo

1. Abra a pasta `aula-23-switch-dias-semana` no VS Code e o `index.html` no navegador.
2. No `script.js`, faça os passos 1 a 5, salvando e clicando em **Executar** a cada passo. Uma janela pergunta o dia.
3. No passo 2, apague o `break` de propósito e observe. Depois ponha de volta.
4. No passo 6, **clique em Executar de novo** com cada dia do roteiro.

## Resultado esperado na página

Aceitando o valor sugerido (dia 3):

| Caixa (id) | Aparece |
|---|---|
| `diaDaSemana` | Terça-feira |
| `classificacaoDia` | Dia de aula |
| `laboratorio` | Aula no laboratório |

### Roteiro de ramos a testar

| Dia digitado | `diaDaSemana` | `classificacaoDia` | `laboratorio` |
|:---:|---|---|---|
| 1 | Domingo | Fim de semana | Sem aula |
| 2 | Segunda-feira | Dia de aula | Aula na sala |
| 3 | Terça-feira | Dia de aula | Aula no laboratório |
| 4 | Quarta-feira | Dia de aula | Aula na sala |
| 5 | Quinta-feira | Dia de aula | Aula no laboratório |
| 6 | Sexta-feira | Dia de aula | Aula na sala |
| 7 | Sábado | Fim de semana | Sem aula |
| 0 | Dia inválido | Dia inválido | Dia inválido |
| 8 | Dia inválido | Dia inválido | Dia inválido |
| `3,5`, `abc`, vazio ou **Cancelar** | Digite um número de 1 a 7 | Digite um número de 1 a 7 | Digite um número de 1 a 7 |

No passo 2 (dia 4 **sem** o `break` do `case 4`), a caixa `diaDaSemana` mostra **Quinta-feira**: o código entrou no `case 4`, não parou e seguiu para o `case 5`.

## Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| Aparece o dia seguinte, ou sempre "Dia inválido" | Faltou um `break`: o código "escorregou" para o `case` de baixo. |
| Console: `SyntaxError: missing : after case label` | Faltaram os dois-pontos depois do valor do `case` (o certo é `case 3:`). |
| Console: `SyntaxError: missing ( before switch expression` | Faltaram os parênteses do `switch`: o certo é `switch (dia) {`. |
| Sempre cai no `default`, mesmo digitando 3 | O tipo não combina: a variável é texto (`"3"`), porque o `Number()` foi esquecido, e o `case` é número (`3`). |
| Console: `SyntaxError: more than one switch default` | Há dois `default` no mesmo `switch`. |
