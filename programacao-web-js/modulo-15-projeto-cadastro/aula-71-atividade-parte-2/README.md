# Aula 71 – Projeto de cadastro: atividade, parte 2

**Módulo 15 · Projeto: cadastro de alunos**

Parte 2 do projeto: **deixar o cadastro confiável**. Continue no **mesmo** `script.js` da pasta [`projeto-cadastro`](../projeto-cadastro/), com a parte 1 já feita.

## Atividade

1. Abra a pasta `modulo-15-projeto-cadastro/projeto-cadastro` no VS Code (com o seu `script.js` da aula 70) e o `index.html` no navegador, com o console aberto (`F12`).
2. Faça as questões 4 a 7, logo abaixo dos comentários com o mesmo número.

### Enunciado

4. **Validação**, dentro de `cadastrarAluno()`, **antes** do `push`:
   - algum campo vazio: `Preencha nome, idade e curso`;
   - idade fora de 1 a 120, ou que não é número (por exemplo, `abc`): `Idade inválida: digite um número de 1 a 120`.

   Com erro, nada é cadastrado e os campos **não** são limpos (a pessoa corrige o que digitou).
5. **`removerUltimo()`**, ligada ao botão `botaoRemover`: remove o último aluno com `pop`. Com a lista vazia: `Não há aluno para remover`; senão: `Removido: Ana Souza` (o nome de quem saiu). Depois, mostra a lista de novo.
6. **`mostrarEstatisticas()`:** na caixa `estatisticasTurma`, `Alunos: 3 | Média de idade: 17`. Com a lista vazia: `Alunos: 0 | Média de idade: sem alunos`. Chame dentro de `mostrarLista()`, para atualizar sempre junto com a lista.
7. **Mensagem com classe pronta:** crie `mostrarErro(texto)` e `mostrarSucesso(texto)`, que escrevem o texto na caixa `mensagemCadastro` e ligam a classe certa:
   - erro: liga `mensagem-erro` e desliga `mensagem-sucesso`;
   - sucesso: liga `mensagem-sucesso` e desliga `mensagem-erro`.

   Use as duas em **todas** as mensagens (cadastro, validação e remoção).

### Dicas

- Confira a idade **antes** de usar, com `numeroValido(idadeTexto, 1, 120)`: copie a função da aula 38 (ou do exemplo da página da aula 38). Ela recusa `abc`, texto vazio e números fora da faixa. Por dentro, `Number("abc")` dá `NaN` e **toda** comparação com `NaN` dá `false`; por isso a função testa se o número **está** na faixa válida, e não se está fora dela.
- Limite conhecido (já visto no módulo 05): `16.5` passa, porque é um número entre 1 e 120. Aqui isso é aceito.
- O campo **Idade** é de texto (`type="text"`), então aceita qualquer caractere. Mesmo um campo de número aceita letras e vírgula no Firefox (aula 38): por isso a conferência com `numeroValido` é sempre necessária.
- O `pop` devolve o elemento removido (aula 51): `let ultimo = vetor.pop();` guarda em `ultimo` o que saiu de `vetor`.
- Média com a lista vazia é `0 / 0`, que dá `NaN` (aula 52): teste o tamanho antes de dividir.
- A média pode ter muitas casas decimais (por exemplo, `16.333333333333332`). Está certo: a disciplina não usa arredondamento.

### Teste

Use **dados fictícios**.

| Ação | Resultado esperado |
|---|---|
| Abrir a página | `Nenhum aluno cadastrado`; `Total de alunos: 0`; `Alunos: 0 \| Média de idade: sem alunos` |
| Remover com a lista vazia | `Não há aluno para remover`, em vermelho |
| Cadastrar com o nome vazio | `Preencha nome, idade e curso`, em vermelho; nada muda na lista |
| Idade `abc` | `Idade inválida: digite um número de 1 a 120`, em vermelho; os campos continuam preenchidos |
| Idade `0` ou `150` | a mesma mensagem de idade inválida |
| Cadastrar Ana Souza, 16; Bruno Lima, 17; Carla Dias, 18 | `Aluno cadastrado: Carla Dias`, em verde; `Alunos: 3 \| Média de idade: 17` |
| Remover | `Removido: Carla Dias`, em verde; `Alunos: 2 \| Média de idade: 16.5` |

## Extra (opcional)

> **Desafio extra, fora do conteúdo cobrado.** Só para quem terminou tudo.

Além da caixa de texto, monte a lista `listaExtra` (um `<ul>` que já está na página) com um item `<li>` para cada aluno, no formato `Ana Souza (Informática)`. Para isso, use dois comandos novos:

- `document.createElement("li")`: cria um elemento `<li>` novo, ainda fora da página;
- `lista.appendChild(item)`: coloca o item como último filho da lista, e ele aparece na página.

Crie a função `montarListaExtra()` e chame-a no fim de `mostrarLista()`. Antes do `for of`, apague os itens antigos com `textContent = ""` na lista, senão cada cadastro repete a lista inteira.

A correção das duas partes é na [aula 72](../aula-72-correcao/).
