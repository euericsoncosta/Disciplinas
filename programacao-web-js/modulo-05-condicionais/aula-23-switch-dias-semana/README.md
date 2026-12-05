# Aula 23 – switch: dias da semana

**Módulo 05 · Condicionais**

## Objetivo

Usar o `switch` para comparar uma variável com vários valores, resolvendo o mesmo problema dos dias da semana da [aula 21](../aula-21-else-if-dias-semana/) para comparar os dois jeitos.

## Conceito

- **`switch (variavel)`:** compara a variável com cada `case`, usando `===` (o tipo importa: `case 3` não combina com o texto `"3"`).
- **`break`:** encerra o `switch`. **Sem `break`, o código continua executando o próximo `case`**, mesmo que ele não combine.
- **`default`:** roda quando nenhum `case` combina, como o `else`.
- **Cases juntos:** vários `case` seguidos, sem nada entre eles, dividem o mesmo bloco.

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

1. Abra a pasta `aula-23-switch-dias-semana` no VS Code e o `index.html` no navegador, com o console aberto (`F12`).
2. No `script.js`, faça os passos 1 a 4.
3. No passo 2, apague o `break` de propósito e observe. Depois ponha de volta.
4. **Teste com os dias 1, 3, 4, 5, 7 e 0.**

## Resultado esperado na página

| dia | `diaDaSemana` | `classificacaoDia` | `laboratorio` |
|:---:|---|---|---|
| 1 | Domingo | Fim de semana | Sem aula |
| 3 | Terça-feira | Dia de aula | Aula no laboratório |
| 4 | Quarta-feira | Dia de aula | Aula na sala |
| 5 | Quinta-feira | Dia de aula | Aula no laboratório |
| 7 | Sábado | Fim de semana | Sem aula |
| 0 | Dia inválido | Dia inválido | Dia inválido |

No passo 2 (dia 4 **sem** o `break` do `case 4`), a caixa `diaDaSemana` mostra **Quinta-feira**: o código entrou no `case 4`, não parou e seguiu para o `case 5`.

## Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| Aparece o dia seguinte, ou sempre "Dia inválido" | Faltou um `break`: o código "escorregou" para o `case` de baixo. |
| Console: `Uncaught SyntaxError: Unexpected identifier 'nomeDia'` | Faltaram os dois-pontos depois do valor do `case` (o certo é `case 3:`). |
| Sempre cai no `default` | O tipo não combina: a variável é texto (`"3"`) e o `case` é número (`3`), ou o contrário. |
