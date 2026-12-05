# Aula 18 – Atividade e correção: if

**Módulo 05 · Condicionais**

Atividade curta (metade da aula) sobre a [aula 17](../aula-17-if-algoritmo-de-votos/). Na outra metade, a correção.

## Atividade

1. Abra a pasta `aula-18-atividade-e-correcao` no VS Code e o `index.html` no navegador, com o console aberto (`F12`).
2. Use só `if` (sem `else`). Resolva cada questão no `script.js` e mostre o resultado na caixa indicada.

### Enunciado

1. **Frequência:** o aluno tem 70% de frequência. Comece `situacao` com `"Frequência suficiente"` e use um `if`: frequência abaixo de 75 é `"Reprovado por falta"`. Caixa `situacaoAluno`, formato `Frequência ...%: ...`
2. **Desconto por faixa:** a compra foi de 230 reais. Comece o desconto em 0. Use dois `if`: compra de 100 ou mais ganha 10%; compra de 200 ou mais ganha 20%. Calcule o valor final. Caixa `descontoCompra`, formato `Desconto: ...% | Valor final: R$ ...`
3. **Dia de laboratório:** crie `dia` com o texto `"terça"`. Comece a mensagem com `"Hoje a aula é na sala"`. Use um `if`: se o dia for `"terça"`, a mensagem passa a ser `"Hoje tem aula no laboratório"`. Caixa `laboratorio`.

**Teste** cada questão trocando o valor da variável, salvando e atualizando: frequência 80 e 75; compras de 150 e de 80 reais; dia `"quarta"`.

## Correção

### Roteiro

1. Depois do tempo da atividade, abra o seu `script.js` e o `index.html` no navegador, com o console aberto.
2. Vamos resolver cada questão juntos, no projetor.
3. Compare com o seu código e corrija o que for preciso.
4. Troque os valores das variáveis e atualize a página para testar todos os casos: cada caixa deve mudar de acordo.

### Confira no seu código

- [ ] Cada `if` tem a condição entre parênteses e o bloco entre chaves.
- [ ] A variável foi criada **antes** do `if`, com o valor padrão, e dentro do `if` só recebe o novo valor (sem `let`).
- [ ] Na questão 2, a ordem dos `if` faz diferença. Teste com 230, 150 e 80 e veja se o desconto fica certo nos três.
- [ ] Textos comparados com `===` estão escritos igual, com acento e minúsculas (`"terça"` é diferente de `"Terça"` e de `"terca"`).

### Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| Console: `Uncaught SyntaxError: Unexpected identifier '...'` | Faltaram os parênteses da condição: `if (nota >= 6) {`. |
| A caixa nunca muda e **não há erro** no console | Foi usado `let` de novo dentro do `if`. Isso cria **outra** variável, que só existe dentro das chaves. Dentro do bloco, escreva só o nome da variável. |
| Console: `Uncaught SyntaxError: Unexpected end of input` | Falta fechar uma chave `}`. |
| A mensagem do laboratório nunca muda | O texto da comparação está diferente do texto da variável (acento, maiúscula). |

Próxima aula: `if` e `else`.
