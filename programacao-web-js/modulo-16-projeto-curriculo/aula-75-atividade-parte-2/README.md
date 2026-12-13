# Aula 75 – Projeto Currículo: atividade, parte 2

**Módulo 16 · Projeto Currículo**

Parte 2: **eventos e classes**. Continue no **mesmo** `script.js` da pasta `meu-curriculo`, com a parte 1 já feita.

## Atividade

1. Abra a pasta `meu-curriculo` no VS Code e o `index.html` no navegador, com o console aberto (`F12`).
2. Faça as questões 6 a 8, logo abaixo dos comentários com o mesmo número.
3. Ligue cada função ao seu botão pelo JavaScript, sem parênteses (aula 63), no fim do arquivo.

### Enunciado

6. **`alternarTema()`**, no botão `botaoTema`: liga e desliga a classe `tema-escuro` no `body` (com `classList.toggle`). Depois, o botão mostra `Tema claro` se o tema escuro ficou ligado, e `Tema escuro` se ficou desligado.
7. **`alternarResumo()`**, no botão `botaoResumo`: liga e desliga a classe `escondido` em **cada** seção com a classe `secao-detalhe` (são duas: formação e cursos). O botão mostra `Mostrar tudo` com as seções escondidas, e `Mostrar só o resumo` com elas à mostra.
8. **`destacarProxima()`**, no botão `botaoDestaque`: a cada clique, destaca a **próxima** habilidade (classe `destaque`) e tira o destaque de todas as outras. Depois da última, volta para a primeira. Em `#habilidadeEmDestaque`, escreve `Em destaque: JavaScript` (o nome da habilidade destacada). Se o vetor de habilidades estiver vazio, escreve `Nenhuma habilidade cadastrada`.

### Dicas

- Seletor do `body`: `document.querySelector("body")`.
- Teste a classe **depois** do `toggle`, com `classList.contains` (aula 68).
- `classList` funciona num elemento, não na lista do `querySelectorAll`: guarde a lista numa variável chamada `detalhes` e percorra-a com `for of` (aula 67).
- Na questão 8, guarde a posição numa variável chamada `posicaoDestaque`, criada **fora** da função, começando em `0`: ela precisa lembrar o valor entre um clique e outro, como o vetor `alunos` do módulo 15.
- Para tirar o destaque de todas, percorra os itens com `for of` e use `classList.remove`.

### Teste

Com o exemplo da Lia (5 habilidades):

| Ação | Resultado esperado |
|---|---|
| Clicar em **Tema escuro** | página escura; o botão passa a mostrar `Tema claro` |
| Clicar de novo | página clara; `Tema escuro` |
| Clicar em **Mostrar só o resumo** | formação e cursos somem; o botão mostra `Mostrar tudo` |
| Clicar de novo | as duas seções voltam; `Mostrar só o resumo` |
| Clicar em **Destacar próxima habilidade** | `HTML` destacada; `Em destaque: HTML` |
| Mais 2 cliques | só `JavaScript` destacada; `Em destaque: JavaScript` |
| 6 cliques no total | volta para `HTML` |
| Console | nenhum erro em nenhum clique |

Depois de testar, confira de novo a página com os **seus** dados e as regras de privacidade da [aula 74](../aula-74-atividade-parte-1/): é ela que vai para a internet no módulo 17.

A correção das duas partes é na [aula 76](../aula-76-correcao/).
