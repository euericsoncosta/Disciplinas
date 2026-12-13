# Aula 36 – Correção da atividade de funções

**Módulo 07 · Funções**

Esta aula é a correção da **[Aula 35 – Atividade: funções](../aula-35-atividade/)**. Não há arquivos novos: use a pasta da aula 35.

### Roteiro

1. Depois do tempo da atividade, abra o seu `script.js` e o `index.html` no navegador.
2. Vamos resolver cada questão juntos, no projetor.
3. Compare com o seu código e corrija o que for preciso.
4. Teste todos os casos: digite outros valores nas janelas de pergunta, troque os valores nas chamadas das funções e clique em **Executar de novo**. Cada caixa deve mudar de acordo.

## Confira no seu código

- [ ] Toda função foi declarada com `function` e **chamada** com o mesmo nome.
- [ ] **Nenhuma função chama `prompt`**: as três perguntas (duas notas e o peso) estão fora, antes da chamada.
- [ ] A conferência usa a função `numeroValido`, e o programa só chama `mostrarSituacao` para o Diego se ela devolver `true` para as duas notas, e o IMC só é calculado se o peso for válido.
- [ ] As respostas entram na função convertidas com `Number()`, e não como texto.
- [ ] Na questão 1, `idCaixa` é usado **sem aspas** dentro de `getElementById`.
- [ ] Nas questões 2, 3 e 4, a função **devolve** com `return` e não escreve na página; quem escreve é o código de fora.
- [ ] Na questão 3, as faixas são testadas da maior para a menor.
- [ ] Na questão 4, o `return` está **depois** do laço, não dentro dele.

## Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| Aparece `undefined` no lugar do valor | A função não tem `return`, ou o `return` ficou dentro de um `if` que não foi executado. |
| A média do Diego sai absurda (152 no lugar de 5) | As respostas foram passadas como **texto**: `"4" + "5" + 6` vira `"456"`. Converta com `Number()` ao chamar a função. |
| A tabuada mostra só a primeira linha | O `return` ficou **dentro** do laço: ele encerra a função na primeira volta. |
| Console: `TypeError: can't access property "textContent", document.getElementById(...) is null` | `"idCaixa"` entre aspas dentro da função, ou id errado na chamada. |
| Console: `ReferenceError: numeroValido is not defined` | A função `numeroValido` não foi copiada, ou o nome foi escrito diferente na chamada. |
| A compra de 230 sai com 10% de desconto | A faixa de 100 foi testada antes da de 200. |
