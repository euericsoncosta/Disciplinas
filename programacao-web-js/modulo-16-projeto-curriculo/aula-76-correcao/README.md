# Aula 76 – Projeto Currículo: correção

**Módulo 16 · Projeto Currículo**

Correção das partes 1 ([aula 74](../aula-74-atividade-parte-1/)) e 2 ([aula 75](../aula-75-atividade-parte-2/)). O código fica no `script.js` da sua pasta `meu-curriculo`.

## Roteiro

1. Abra o seu `script.js` e o `index.html` no navegador, com o console aberto.
2. Vamos resolver cada questão juntos, no projetor, com os dados da pessoa fictícia do exemplo.
3. Compare com o seu código e corrija o que for preciso.
4. Refaça as tabelas de teste das aulas 74 e 75.
5. Revise os seus dados com a lista de privacidade abaixo: no módulo 17, a página vai para a internet.

## Confira no seu código

**Parte 1**

- [ ] O objeto tem vírgula entre os atributos e entre os itens dos vetores, e textos entre aspas.
- [ ] Os seletores de id têm `#`.
- [ ] `escreverLista` tem dois parâmetros e é chamada duas vezes, com vetores e seletores diferentes.
- [ ] Não aparece etiqueta de habilidade vazia nem escrita `undefined`.
- [ ] As funções são chamadas no **fim** do arquivo.

**Parte 2**

- [ ] O texto de cada botão confere com o estado da página depois do clique.
- [ ] O modo resumo esconde **as duas** seções de detalhe.
- [ ] O destaque fica em **uma** habilidade de cada vez e volta para a primeira depois da última.
- [ ] Os botões estão ligados pelo JavaScript, **sem parênteses**.
- [ ] Nenhum id da página tem o mesmo nome de uma variável ou função.

**Privacidade**

- [ ] Sem telefone, endereço, CPF ou outro documento, data de nascimento completa ou foto.
- [ ] E-mail, só se for de uso escolar ou profissional.

## Erros mais comuns

As mensagens abaixo são as do Firefox e citam o nome da variável do `script.js` pedido nas questões (`itens`, `detalhes`, `espacos`, `posicaoDestaque`). Se você usou outro nome, a mensagem mostra o **seu** nome.

| O que acontece | O que costuma ser |
|---|---|
| `SyntaxError: missing } after property list` | Falta a vírgula depois do atributo anterior, no objeto. |
| `SyntaxError: missing } after property list` (de novo) | Texto sem aspas: `nome: Lia Nogueira Campos`. Procure o texto sem aspas ou a vírgula que falta perto da linha indicada. |
| A página fica vazia, sem erro | As funções não foram chamadas no fim do arquivo. |
| `TypeError: document.querySelector(...) is null` | Seletor sem `#` (`"nomePessoa"`) ou id escrito diferente. |
| O nome não aparece, e não há erro no console | Atributo escrito diferente do objeto: `curriculo.Nome`, com N maiúsculo, não existe (vale `undefined`). |
| Os itens aparecem todos numa linha, separados por vírgula | Escreveu o vetor inteiro (`textContent = curriculo.cursos`), sem `for of`. |
| Os itens aparecem grudados, sem quebra de linha | Faltou o `"\n"` depois de cada item. |
| `TypeError: itens is not iterable` (com o nome do seu parâmetro) ou `curriculo is not iterable` | Passou o objeto inteiro para `escreverLista(curriculo, ...)` ou fez `for of` no objeto: percorra o **vetor** (`curriculo.cursos`), não o objeto. |
| Só a primeira habilidade aparece, com o texto da última | O contador da posição não muda (faltou `posicao = posicao + 1`). |
| O botão mostra o texto trocado | Testou `contains` **antes** do `toggle`. |
| `TypeError: detalhes.classList is undefined` | `classList` na lista do `querySelectorAll`, em vez de em cada seção. |
| `TypeError: can't access property "classList", espacos[posicaoDestaque] is undefined` | A posição passou da última habilidade (faltou voltar a `0`): há 8 espaços, de `0` a `7`. |
| As habilidades vão ficando todas destacadas | Faltou tirar o destaque das outras com `classList.remove`. |
| O destaque fica sempre na primeira habilidade | A variável da posição foi criada **dentro** da função: volta a 0 a cada clique. |
| Depois da última habilidade, aparece `Em destaque: undefined` | Faltou voltar a posição para 0 depois da última. |
