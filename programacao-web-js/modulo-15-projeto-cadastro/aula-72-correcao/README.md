# Aula 72 – Projeto de cadastro: correção

**Módulo 15 · Projeto: cadastro de alunos**

Correção das partes 1 ([aula 70](../aula-70-atividade-parte-1/)) e 2 ([aula 71](../aula-71-atividade-parte-2/)) do projeto. O código fica no `script.js` da pasta [`projeto-cadastro`](../projeto-cadastro/).

## Roteiro

1. Abra o seu `script.js` do projeto e o `index.html` no navegador, com o console aberto.
2. Vamos resolver cada questão juntos, no projetor: primeiro a parte 1, depois a parte 2.
3. Compare com o seu código e corrija o que for preciso.
4. Refaça as tabelas de teste das aulas 70 e 71, com dados fictícios.

## Confira no seu código

**Parte 1**

- [ ] O vetor `alunos` está **fora** das funções.
- [ ] Os campos são lidos **dentro** de `cadastrarAluno`.
- [ ] A idade é convertida com `Number()` antes do `push`.
- [ ] `mostrarLista()` trata o vetor vazio e é chamada no fim do arquivo e depois de cada mudança.
- [ ] Os campos ficam vazios depois de um cadastro certo.
- [ ] O botão está ligado pelo JavaScript, **sem parênteses**.

**Parte 2**

- [ ] A validação vem **antes** do `push`, e com erro nada é cadastrado.
- [ ] A idade `abc` é recusada (com `numeroValido`, que testa a faixa válida, não a inválida).
- [ ] Remover com a lista vazia mostra a mensagem, sem erro no console.
- [ ] A média não mostra `NaN` com a lista vazia.
- [ ] Cada mensagem liga a classe certa **e desliga** a outra.
- [ ] Nenhum id da página tem o mesmo nome de uma variável ou função.

## Erros mais comuns

| O que acontece | O que costuma ser |
|---|---|
| A lista nunca passa de 1 aluno | `let alunos = [];` ficou **dentro** de `cadastrarAluno`: o vetor recomeça vazio a cada clique. |
| Cadastra aluno sem nome, idade e curso ao abrir a página | Parênteses na ligação: `.onclick = cadastrarAluno();` rodou a função ao abrir. |
| Os campos aparecem sempre vazios no cadastro | Os campos foram lidos **fora** da função, ao abrir a página. |
| A lista mostra `[object Object]` | Escreveu o objeto inteiro (`aluno`) no texto, e não os atributos (`aluno.nome`). |
| A idade `abc` é aceita e aparece `NaN anos` | A validação testa a faixa inválida (`idade < 1 \|\| idade > 120`), em vez de usar `numeroValido`: com `NaN`, as duas comparações dão `false`. Use `numeroValido` ou teste a faixa **válida**. |
| `Média de idade: NaN` | Dividiu com a lista vazia (`0 / 0`), ou uma idade foi guardada como texto. |
| A média sai enorme (com 16, 17 e 18: `53906`) | A soma começou como texto (`let soma = "";`) ou as idades foram guardadas como texto (faltou `Number()`): as idades se juntam, `"161718"`, em vez de somar. |
| Remover com a lista vazia dá `TypeError: can't access property "nome", removido is undefined` | O `pop` de um vetor vazio devolve `undefined`. Teste o tamanho antes. O Firefox mostra o **nome da variável** que ficou `undefined` (aqui, `removido`); no seu código pode ser outro. |
| A mensagem de erro continua verde | Faltou desligar a outra classe com `classList.remove`. |
| A mensagem troca de cor a cada clique, errada | Usou `classList.toggle`: aqui a classe precisa ficar ligada ou desligada, não alternar. |
| As estatísticas não mudam ao remover | `mostrarEstatisticas()` não é chamada dentro de `mostrarLista()` (ou depois da remoção). |
