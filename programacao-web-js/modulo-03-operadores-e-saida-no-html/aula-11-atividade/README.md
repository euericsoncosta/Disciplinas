# Aula 11 – Atividade: operadores e resultado na página

**Módulo 03 · Operadores matemáticos e saída no HTML**

Atividade sobre as aulas [09](../aula-09-operadores-matematicos/) e [10](../aula-10-precedencia-e-imc/). A correção é feita na [aula 12](../aula-12-correcao/).

## Como entregar

1. Abra a pasta `aula-11-atividade` no VS Code e o `index.html` no navegador. Deixe o console aberto (`F12` → aba **Console**) para ver os erros.
2. Resolva cada questão no `script.js`, logo abaixo do comentário com o mesmo número.
3. Guarde os dados em variáveis e faça as contas **com as variáveis**. Não escreva o resultado à mão. A página abre no máximo **três** janelas de pergunta (questões 5 e 7): aceite o valor sugerido (**OK**) ou digite o seu. Valores que vêm do `prompt` precisam de `Number(...)` antes de entrar numa conta.
4. Mostre cada resultado na caixa indicada, com a receita da aula 10:
   ```js
   document.getElementById("id-da-caixa").textContent = valor;
   ```
5. Salve (`Ctrl + S`) e atualize a página (`F5`) depois de cada questão.

## Enunciado

1. **Média do bimestre:** as notas foram 6, 7.5 e 9. Calcule a média. Caixa `mediaBimestre`, formato `Média do bimestre: ...`
2. **Troco na cantina:** um pastel custa 6 reais e um suco 4.5. O aluno pagou com 20. Calcule o troco. Caixa `trocoLanche`, formato `Troco: R$ ...`
3. **Desconto na loja:** um fone custa 120 reais e está com 15% de desconto. Calcule o valor do desconto e o preço final. Caixa `desconto`, formato `Desconto: R$ ...`; caixa `precoComDesconto`, formato `Preço final: R$ ...`
4. **Divisão da conta:** uma pizzaria em Horizonte cobrou 150 reais de pizza mais 15 de entrega. A conta foi dividida igualmente entre 5 amigos. Caixa `valorPorPessoa`, formato `Cada um paga: R$ ...`
5. **Par ou ímpar (só o cálculo):** crie a variável `numero` guardando o número que a pessoa digitar (pergunte com `prompt`, valor sugerido `47`, e converta com `Number(...)`) e calcule o resto da divisão dele por 2. Caixa `resto`, formato `Resto de 47 por 2: ...` (o 47 deve vir da variável).
6. **Interclasse:** a turma tem 38 alunos e cada time de futsal tem 5. Calcule quantos alunos ficam sem time. Caixa `alunosSemTime`, formato `Alunos sem time: ...`
7. **IMC:** pergunte o peso em kg (valor sugerido `73.5`) e a altura em metros (valor sugerido `1.75`) com `prompt`, convertendo com `Number(...)`. Cada pergunta deve dizer a unidade e pedir ponto no decimal. Calcule o IMC. Caixa `resultadoImc`, formato `IMC: ...`
8. **Média que não deu certo:** no `script.js` já existe um código que calcula a média de três simulados e mostra na caixa `mediaCorrigida`, mas o resultado está errado. Explique o motivo em um comentário e corrija.
9. **Caixa errada:** no `script.js` há uma linha desativada com `//`. Ative a linha, salve, leia o erro no console e corrija, sem mexer no `index.html`. A mensagem deve aparecer na caixa `mensagemFinal`.

> Ao terminar, todas as caixas da página devem estar preenchidas e o console sem mensagens vermelhas.
