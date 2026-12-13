# Aula 68 – Atividade e correção: eventos e DOM

**Módulo 14 · DOM**

Atividade que junta **eventos** (módulo 13) e **DOM** (módulo 14): selecionar elementos, trocar texto, estilo e classes. Depois da atividade, a correção.

## Atividade

1. Abra a pasta `aula-68-atividade-e-correcao` no VS Code e o `index.html` no navegador, com o console aberto (`F12`).
2. A página tem um **painel de tarefas**: cinco botões, a lista `listaTarefas` (itens com a classe `tarefa`; os pendentes também têm a classe `pendente`) e o bloco `blocoDicas`, que começa escondido (classe `escondido`).
3. **Ligue todos os botões pelo JavaScript**, sem parênteses: `document.getElementById("idDoBotao").onclick = nomeDaFuncao;`. Use os **nomes de variável** que o `script.js` pede (`bloco` e `pendentes`): assim a mensagem de erro do console fica igual à da tabela de erros (com outro nome, a mensagem mostra o nome que você escolheu).

### Enunciado

1. **Tema:** crie `alternarTema()`, que alterna a classe `tema-escuro` no `body` (selecione com `querySelector("body")`). O texto do botão `botaoTema` passa a ser `Tema claro` quando o tema escuro está ligado, e volta a `Tema escuro` quando desliga. Dica: `elemento.classList.contains("tema-escuro")` dá `true` ou `false`.
2. **Dicas:** crie `alternarDicas()`, que mostra e esconde o bloco `#blocoDicas` alternando a classe `escondido`. O botão `botaoDicas` mostra `Esconder dicas` quando as dicas estão aparecendo e `Mostrar dicas` quando estão escondidas.
3. **Pendentes:** crie `destacarPendentes()`, que percorre com `for of` os itens com a classe `pendente` e alterna a classe `destaque` em cada um. Na caixa `resumoTarefas`: `Pendentes: 2 de 4 tarefas` (use o `.length` das listas de `.pendente` e de `.tarefa`).
4. **Letra:** crie `aumentarLetra()`, que muda o tamanho da letra da lista `#listaTarefas` para `"26px"` com `.style.fontSize`, e `voltarLetra()`, que volta ao normal com `.style.fontSize = ""`. Botões `botaoLetraGrande` e `botaoLetraNormal`.

**Teste:** clique duas vezes em cada botão e confira se volta ao estado de antes; use o tema escuro junto com o destaque e as dicas.

## Correção

### Roteiro

1. Depois do tempo da atividade, abra o seu `script.js` e o `index.html` no navegador, com o console aberto.
2. Vamos resolver cada questão juntos, no projetor.
3. Compare com o seu código e corrija o que for preciso.
4. Faça todos os testes do enunciado, clicando em cada botão duas vezes.

### Confira no seu código

- [ ] Ao abrir a página, nada muda: tema claro, dicas escondidas, sem destaque.
- [ ] Todos os botões estão ligados pelo JavaScript e **sem parênteses**.
- [ ] As classes vão **sem ponto** no `classList`; os seletores vão **com** `#` ou ponto no `querySelector`.
- [ ] A questão 3 usa `querySelectorAll` e `for of`.
- [ ] O tamanho da letra tem unidade: `"26px"`.
- [ ] Nenhum id da página tem o mesmo nome de uma variável ou função.

### Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| Console: `TypeError: can't access property "classList", bloco is null` | Faltou o `#` ou o ponto no seletor, ou o nome está errado (o nome da variável que ficou `null` aparece na mensagem). |
| Console: `TypeError: can't access property "toggle", pendentes.classList is undefined` | Usou `classList` direto no resultado do `querySelectorAll`. A lista não tem `classList`: percorra com `for of` e use em cada item. |
| O tema escuro liga e não desliga | Usou `add` no lugar de `toggle`. |
| O texto do botão não acompanha | O `if` com `contains` ficou antes do `toggle`, ou testa a classe no elemento errado. |
| Ao clicar, o console mostra `TypeError: pendentes is not iterable` | Usou `querySelector` (devolve um elemento só) no lugar de `querySelectorAll`: o `for of` precisa de uma lista. |
| A classe não faz efeito | Escreveu a classe com ponto no `classList` (`".destaque"`). |
| A letra não muda | Faltou a unidade (`"26"`) ou escreveu `font-size`. |
| As dicas aparecem ao abrir a página, ou um efeito já acontece sem clicar | Parênteses na ligação: `.onclick = alternarDicas();` roda a função ao abrir. |
