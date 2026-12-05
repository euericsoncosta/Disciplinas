# Aula 35 – Atividade: funções

**Módulo 07 · Funções**

Atividade sobre as aulas [33](../aula-33-funcoes-declaracao/) e [34](../aula-34-funcoes-com-parametros/). A correção é feita na [aula 36](../aula-36-correcao/).

Problemas que você já resolveu nos módulos anteriores (média, IMC, desconto, tabuada), agora **dentro de funções**.

## Como fazer

1. Abra a pasta `aula-35-atividade` no VS Code e o `index.html` no navegador, com o console aberto (`F12`).
2. Resolva cada questão logo abaixo do comentário com o mesmo número.
3. Use só funções declaradas com `function`. Nas questões 2, 3 e 4, a função **devolve** o valor com `return`, e quem escreve na página é o código de fora.

## Enunciado

1. **Situação do aluno (função que escreve na página):** crie `mostrarSituacao(nome, nota1, nota2, nota3, idCaixa)`. Ela calcula a média das três notas e escreve na caixa `idCaixa` no formato `Carla: média 7 (Aprovado)`. Regra: média 7 ou mais, `Aprovado`; 4 ou mais, `Recuperação`; abaixo de 4, `Reprovado`. Chame para Carla (8, 7 e 6) na caixa `aluno1` e para Diego (4, 5 e 6) na caixa `aluno2`.
2. **Classificação do IMC (return):** copie a função `calcularIMC` da aula 34. Crie `classificarIMC(imc)`, que **devolve** o texto: abaixo de 18.5, `Abaixo do peso`; abaixo de 25, `Peso normal`; abaixo de 30, `Sobrepeso`; 30 ou mais, `Obesidade`. Use as duas funções para mostrar na caixa `resultadoImc` o texto `IMC 24: Peso normal` (peso 73.5, altura 1.75).
3. **Desconto por faixa (return):** crie `calcularPrecoFinal(valor)`, que devolve o preço com desconto: 200 ou mais, 20%; de 100 a 199.99, 10%; abaixo de 100, sem desconto. Na caixa `compras`, mostre duas compras e o total: `Compra 1: R$ 184 | Compra 2: R$ 135 | Total: R$ 319` (compras de 230 e 150).
4. **Tabuada (return com laço):** crie `montarTabuada(numero)`, que devolve o texto da tabuada de 1 a 10, uma linha por conta (`9 x 1 = 9`). Mostre a tabuada do 9 na caixa `tabuada`.

**Teste:** troque os valores nas chamadas: notas 2, 3 e 4; peso 50 e altura 1.80; compras de 80 e 100; tabuada do 4.
