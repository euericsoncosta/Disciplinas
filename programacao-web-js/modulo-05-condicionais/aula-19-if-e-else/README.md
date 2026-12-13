# Aula 19 – if e else: melhorando o algoritmo de votos

**Módulo 05 · Condicionais**

## Objetivo

Usar `if` e `else` para escolher entre dois caminhos, melhorando o algoritmo de votos da [aula 17](../aula-17-if-algoritmo-de-votos/), que agora vem pronto, com perguntas e validação.

## Conceito

- **`else`:** é o "senão". O bloco do `if` roda quando a condição é `true`; o bloco do `else` roda quando é `false`. **Sempre um dos dois roda.**

```js
let situacao = "";
if (nota >= 6) {
  situacao = "Aprovado";
} else {
  situacao = "Reprovado";
}
```

- **Condição com Boolean:** se a variável já é `true` ou `false`, ela pode ser a própria condição: `if (votou) { ... }`.
- **Limite do if/else:** são só **dois** caminhos. Quando há três ou mais (como vitória da A, vitória da B ou empate), um `if`/`else` só não basta. Na aula 21 vem o `else if`.
- **A validação continua igual** à da aula 17: as três linhas que criam `idadeValida` (e `votosAValidos`, `votosBValidos`), e um `if (!...)` **depois** do resultado normal, que escreve a mensagem de erro por cima.

## Passo a passo

1. Abra a pasta `aula-19-if-e-else` no VS Code e o `index.html` no navegador.
2. Veja que o `script.js` já vem com o algoritmo da aula 17. Clique em **Executar**: três janelas de pergunta (idade e votos) e as três primeiras caixas preenchidas.
3. Faça os passos 1 a 3 da parte **MELHORIAS DA AULA 19**, salvando e clicando em **Executar de novo** a cada passo.
4. **Teste** com o roteiro abaixo.

## Resultado esperado na página

Aceitando os valores sugeridos (idade 16, votos 14 e 11) e com `votou` igual a `true`:

| Caixa (id) | Aparece |
|---|---|
| `situacaoEleitor` | Pode votar |
| `tipoEleitor` | Voto facultativo |
| `resultadoGremio` | Chapa A venceu |
| `presenca` | Presença registrada |
| `maioria` | Chapa A tem maioria |

### Roteiro de ramos a testar

| O que testar | Caixa | Aparece | Ramo |
|---|---|---|---|
| idade 15 | `situacaoEleitor` | Ainda não pode votar | `else` |
| idade 16 (fronteira) | `situacaoEleitor` | Pode votar | `if` |
| idade `16,5`, `abc`, vazio ou **Cancelar** | `situacaoEleitor` | Idade inválida | validação |
| no código, `let votou = false;` | `presenca` | Ausência: justifique em até 60 dias | `else` |
| votos 14 e 11 | `maioria` | Chapa A tem maioria | `if` |
| votos 11 e 14 | `maioria` | Chapa A não tem maioria | `else` |
| votos 12 e 12 (fronteira) | `maioria` | Chapa A não tem maioria | `else`: 12 não é **mais** que a metade de 24 |
| votos `11,5` e 11 | `maioria` | Votos inválidos | validação |
| votos 11 e 14 | `resultadoGremio` | Chapa B venceu | (da aula 17) |

## Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| Console: `SyntaxError: expected expression, got keyword 'else'` | Há algo entre o `}` do `if` e o `else`, ou o `else` ficou sem `if`. O `else` vem logo depois do `}`. |
| Console: `SyntaxError: redeclaration of let situacaoVoto` | A variável foi criada duas vezes com `let`. Altere a linha que já existe, não crie outra. |
| Console: `SyntaxError: unexpected token: '{'` | Foi escrita uma condição no `else`, como `else (idade < 16) {`. O `else` **não tem condição**: ele cobre todos os outros casos. |
| "Voto facultativo" some quando a validação falha | É esperado: com idade inválida as duas caixas mostram "Idade inválida". |
