# Aula 79 – Tira-dúvidas: revisão guiada

**Módulo 17 · Hospedagem e GitHub Pages**

## Objetivo

Revisar a disciplina inteira, módulo por módulo, tirando as dúvidas que ficaram. Cada bloco tem perguntas e um mini exercício, e aponta a aula em que o assunto foi visto.

## Como usar

1. Leia as perguntas de cada módulo e responda no caderno, sem consultar.
2. Quando não souber, abra a aula indicada no link e releia o README.
3. Faça os mini exercícios no `script.js` de qualquer aula (numa cópia) ou no do seu projeto, com o console aberto.
4. Anote as dúvidas que sobrarem e traga para o professor: esta aula é para isso.

Use só **dados fictícios** nos exercícios.

## Revisão por módulo

### Módulo 01 · Introdução (aulas 01 a 04)

1. Onde o JavaScript da disciplina é executado: no servidor ou no navegador? ([aula 01](../../modulo-01-introducao/aula-01-introducao/))
2. Qual a diferença entre script **interno** e **externo**? Qual dos dois usamos em todas as aulas? ([aula 02](../../modulo-01-introducao/aula-02-primeiro-script/))
3. Como abrir o console do navegador, e o que aparece nele? ([aula 02](../../modulo-01-introducao/aula-02-primeiro-script/))

**Mini exercício:** Abra o `script.js` de qualquer aula e escreva uma linha que mostre `Revisão da turma` no console. Confira no `F12`.

### Módulo 02 · Variáveis e tipos (aulas 05 a 08)

1. Qual a diferença entre `let` e `const`? O que acontece ao mudar o valor de uma `const`? ([aula 05](../../modulo-02-variaveis-e-tipos/aula-05-variaveis/))
2. Quais são os três tipos primitivos que vimos? O que o `typeof` mostra para `16`, `"16"` e `true`? ([aula 06](../../modulo-02-variaveis-e-tipos/aula-06-tipos-primitivos/))
3. Qual a diferença entre **concatenação** e **interpolação**? ([aula 06](../../modulo-02-variaveis-e-tipos/aula-06-tipos-primitivos/))
4. O que o `prompt` devolve quando a pessoa digita `16`? E se clicar em **Cancelar**? ([aula 05](../../modulo-02-variaveis-e-tipos/aula-05-variaveis/), [aula 06](../../modulo-02-variaveis-e-tipos/aula-06-tipos-primitivos/))

**Mini exercício:** Crie `let nome = "Lia";` e `let idade = 16;` e mostre no console a frase `Lia tem 16 anos`, uma vez com concatenação e outra com interpolação.

### Módulo 03 · Operadores e saída no HTML (aulas 09 a 12)

1. Quanto dá `10 % 3`? E `2 ** 3`? ([aula 09](../../modulo-03-operadores-e-saida-no-html/aula-09-operadores-matematicos/))
2. Quanto dá `2 + 3 * 4`? E `(2 + 3) * 4`? Por quê? ([aula 10](../../modulo-03-operadores-e-saida-no-html/aula-10-precedencia-e-imc/))
3. Qual é a receita para mostrar um valor numa caixa da página? ([aula 10](../../modulo-03-operadores-e-saida-no-html/aula-10-precedencia-e-imc/))
4. Por que `"2" + "3"` dá `"23"` quando os números vêm do `prompt`? Como corrigir? ([aula 09](../../modulo-03-operadores-e-saida-no-html/aula-09-operadores-matematicos/))

**Mini exercício:** Calcule a média de três notas (`7`, `8` e `9`) **com** e **sem** parênteses, mostre as duas numa caixa da página e explique por que dão diferente.

### Módulo 04 · Comparação, lógicos e ternário (aulas 13 a 16)

1. Quanto dá `5 == "5"`? E `5 === "5"`? Qual dos dois usamos e por quê? ([aula 13](../../modulo-04-comparacao-logicos-ternario/aula-13-operadores-de-comparacao/))
2. Quando `&&` dá `true`? E o `||`? ([aula 14](../../modulo-04-comparacao-logicos-ternario/aula-14-operadores-logicos/))
3. Como se escreve um ternário? ([aula 15](../../modulo-04-comparacao-logicos-ternario/aula-15-ternario/))

**Mini exercício:** Com `let idade = 17;`, use um ternário para mostrar `Pode votar` ou `Não pode votar` (voto a partir de 16 anos).

### Módulo 05 · Condicionais (aulas 17 a 24)

1. Quando o bloco do `if` é executado? E o do `else`? ([aula 17](../../modulo-05-condicionais/aula-17-if-algoritmo-de-votos/), [aula 19](../../modulo-05-condicionais/aula-19-if-e-else/))
2. Para que serve o `else if`? Por que a ordem dos testes importa? ([aula 21](../../modulo-05-condicionais/aula-21-else-if-dias-semana/))
3. O que acontece num `switch` sem o `break`? ([aula 23](../../modulo-05-condicionais/aula-23-switch-dias-semana/))
4. Como tratar, sem `numeroValido` ainda, o **Cancelar**, o campo vazio e o texto no lugar de número vindos do `prompt`? ([aula 17](../../modulo-05-condicionais/aula-17-if-algoritmo-de-votos/))

**Mini exercício:** Com `let nota = 6.5;`, mostre `Aprovado` (7 ou mais), `Recuperação` (de 5 a menos de 7) ou `Reprovado` (menos de 5), com `if`, `else if` e `else`.

### Módulo 06 · Repetição (aulas 25 a 32)

1. Quais são as três partes de um laço com contador? O que acontece se o contador não mudar? ([aula 25](../../modulo-06-repeticao/aula-25-while-contador/))
2. Qual a diferença entre o `while` e o `for`? ([aula 27](../../modulo-06-repeticao/aula-27-for-contador/))
3. Como juntar várias linhas numa caixa só? ([aula 25](../../modulo-06-repeticao/aula-25-while-contador/))

**Mini exercício:** Com `for`, mostre numa caixa os números de 1 a 5, um por linha, e, em outra caixa, a soma de 1 a 10.

### Módulo 07 · Funções (aulas 33 a 36)

1. Por que usar funções? O que acontece se a função for declarada e nunca chamada? ([aula 33](../../modulo-07-funcoes/aula-33-funcoes-declaracao/))
2. O que são **parâmetros**? ([aula 34](../../modulo-07-funcoes/aula-34-funcoes-com-parametros/))
3. Para que serve o `return`? ([aula 34](../../modulo-07-funcoes/aula-34-funcoes-com-parametros/))
4. Para que serve a função `numeroValido` e por que conferir a resposta **antes** de usar? ([aula 34](../../modulo-07-funcoes/aula-34-funcoes-com-parametros/))

**Mini exercício:** Escreva a função `dobro(numero)`, que devolve o dobro do número, e mostre `dobro(4)` e `dobro(2.5)` no console.

### Módulo 08 · Formulários (aulas 37 a 40)

1. Que tipo de dado o `.value` de um campo sempre devolve? Como transformar em número? ([aula 37](../../modulo-08-formularios/aula-37-form-e-input-text/), [aula 38](../../modulo-08-formularios/aula-38-email-password-number/))
2. Como saber qual opção de um grupo de `radio` está marcada? ([aula 39](../../modulo-08-formularios/aula-39-radio-data-file-textarea/))
3. O que muda do botão **Executar** (aulas 05 a 36) para o botão de um formulário? ([aula 37](../../modulo-08-formularios/aula-37-form-e-input-text/))

**Mini exercício:** Numa página com dois campos, por que `"2" + "3"` dá `"23"`? Reescreva a soma para dar `5`.

### Módulo 09 · Git e GitHub (aulas 41 a 48)

1. Qual a diferença entre **Git** e **GitHub**? ([aula 41](../../modulo-09-git-e-github/aula-41-versionamento-github-terminal/))
2. O que fazem `git init`, `git add .`, `git commit -m` e `git push`? ([aula 45](../../modulo-09-git-e-github/aula-45-init-status-add/), [aula 46](../../modulo-09-git-e-github/aula-46-commit-remote-push/))
3. Onde ficam o seu nome e o seu e-mail no Git, e por que sem `--global`? ([aula 45](../../modulo-09-git-e-github/aula-45-init-status-add/))
4. O que é preciso fazer no fim da aula num computador compartilhado, e por que o token dura 1 dia e vale só para um repositório? ([aula 46](../../modulo-09-git-e-github/aula-46-commit-remote-push/))

**Mini exercício:** Coloque na ordem certa, para o primeiro envio de um projeto: `git push -u origin main`, `git add .`, `git init`, `git remote add origin ...`, `git commit -m "..."`.

### Módulo 10 · Vetores (aulas 49 a 52)

1. Em que número começa o índice de um vetor? ([aula 49](../../modulo-10-vetores/aula-49-vetores-elementos-indices/))
2. Como descobrir quantos elementos um vetor tem? ([aula 50](../../modulo-10-vetores/aula-50-vetor-imprimir-todos/))
3. O que fazem `push`, `pop` e `shift`? ([aula 51](../../modulo-10-vetores/aula-51-concatenar-mudar-remover/))

**Mini exercício:** Com `let frutas = ["maçã", "banana", "uva"];`, diga o que mostra `frutas[1]` e `frutas.length`. Depois de `frutas.push("pera");` e `frutas.shift();`, como fica o vetor?

### Módulo 11 · Objetos (aulas 53 a 56)

1. O que são **atributos** e **valores** num objeto? ([aula 53](../../modulo-11-objetos/aula-53-objetos-atributos-valores/))
2. Como mostrar só um atributo? ([aula 54](../../modulo-11-objetos/aula-54-objeto-nome-idade/))
3. Como mudar o valor de um atributo? ([aula 55](../../modulo-11-objetos/aula-55-objeto-concatenar-alterar/))

**Mini exercício:** Crie um objeto `livro` com `titulo`, `autor` e `paginas` (dados inventados), mostre a frase `Título, de Autor, com N páginas` e depois mude o número de páginas.

### Módulo 12 · Percorrendo vetores e objetos (aulas 57 a 60)

1. O que o `for of` percorre? E o `for in`? ([aula 57](../../modulo-12-percorrendo-vetores-e-objetos/aula-57-for-of-vetor/), [aula 58](../../modulo-12-percorrendo-vetores-e-objetos/aula-58-for-in-objeto/))
2. Num vetor de objetos, como mostrar o nome de cada um? ([aula 59](../../modulo-12-percorrendo-vetores-e-objetos/aula-59-vetor-de-objetos/))

**Mini exercício:** Com `let turma = [{ nome: "Ana", nota: 8 }, { nome: "Bruno", nota: 6 }];`, mostre numa caixa uma linha por aluno, no formato `Ana: 8`.

### Módulo 13 · Eventos (aulas 61 a 64)

1. O que é um **evento**? Cite três exemplos. ([aula 61](../../modulo-13-eventos/aula-61-o-que-e-evento/))
2. O que mostra `alert("Nota: " + 7)`, e o que o `alert` tem em comum com o `prompt`? ([aula 62](../../modulo-13-eventos/aula-62-alert-e-concatenacao/))
3. Qual a diferença entre `.onclick = mostrar;` e `.onclick = mostrar();`? ([aula 63](../../modulo-13-eventos/aula-63-botao-onclick-alert/))

**Mini exercício:** Ligue, pelo JavaScript, um botão a uma função que mostra um `alert` com o seu nome, e explique por que não se usa parênteses na ligação.

### Módulo 14 · DOM (aulas 65 a 68)

1. O que é a **DOM**? ([aula 65](../../modulo-14-dom/aula-65-o-que-e-dom/))
2. Qual a diferença entre `querySelector("#titulo")` e `querySelector(".titulo")`? E o que acontece sem o `#` e sem o `.`? ([aula 66](../../modulo-14-dom/aula-66-selecionando-com-queryselector/))
3. O que fazem `classList.add`, `classList.remove` e `classList.toggle`? ([aula 67](../../modulo-14-dom/aula-67-titulo-id-paragrafo-classe/), [aula 68](../../modulo-14-dom/aula-68-atividade-e-correcao/))

**Mini exercício:** Selecione todos os parágrafos com a classe `paragrafo` e mostre o texto de cada um no console, com `for of`.

### Módulo 15 · Projeto Cadastro (aulas 69 a 72)

1. Por que o vetor `alunos` fica **fora** da função `cadastrarAluno`? ([aula 70](../../modulo-15-projeto-cadastro/aula-70-atividade-parte-1/))
2. Como a `numeroValido` recusa a idade `abc`? Por que `idade < 1 || idade > 120` a deixaria passar? ([aula 71](../../modulo-15-projeto-cadastro/aula-71-atividade-parte-2/))
3. Por que a mensagem de erro precisa **desligar** a classe de sucesso? ([aula 71](../../modulo-15-projeto-cadastro/aula-71-atividade-parte-2/))

**Mini exercício:** No seu projeto de cadastro, acrescente uma validação nova: o nome precisa ter pelo menos 3 letras (use `.length`).

### Módulo 16 · Projeto Currículo (aulas 73 a 76)

1. Que dados **não** podem ir para o currículo publicado? ([aula 73](../../modulo-16-projeto-curriculo/aula-73-explicando-o-projeto/))
2. Por que `escreverLista` tem dois parâmetros? ([aula 74](../../modulo-16-projeto-curriculo/aula-74-atividade-parte-1/))
3. Por que a posição do destaque fica numa variável fora da função? ([aula 75](../../modulo-16-projeto-curriculo/aula-75-atividade-parte-2/))

**Mini exercício:** No seu currículo, acrescente um item novo em `cursos` e confira se ele aparece na página, sem mudar nenhuma função.

## Resultado esperado

- Todas as perguntas respondidas, com as dúvidas anotadas.
- Os mini exercícios funcionando, sem erro no console.
- Você sabe em que aula procurar cada assunto.
