# Aula 69 – Projeto de cadastro: apresentação e página

**Módulo 15 · Projeto: cadastro de alunos**

## Objetivo

Conhecer o projeto de cadastro de alunos: a página pronta, o que cada parte faz, como os dados ficam guardados e o plano das duas atividades (aulas 70 e 71).

## O projeto

Um cadastro de alunos. A pessoa digita **nome**, **idade** e **curso**, clica em **Cadastrar**, e o aluno aparece na lista da página. Tudo o que o projeto usa já foi visto:

| Recurso | Onde foi visto |
|---|---|
| Ler campos com `.value` e converter com `Number()` | aulas 37 e 38 |
| Funções | aulas 33 e 34 |
| `if`, `else if`, `else` | aulas 17 a 22 |
| Vetor de objetos, `push`, `pop`, `for of` | aulas 51, 57 e 59 |
| Ligar o botão pelo JavaScript (`.onclick = funcao;`) | aula 63 |
| `classList` para ligar e desligar classes prontas | aula 67 |

### Os dados: um vetor de objetos

É a estrutura da [aula 59](../../modulo-12-percorrendo-vetores-e-objetos/aula-59-vetor-de-objetos/). Cada aluno é um objeto, e o vetor guarda todos:

```js
let alunos = [];

// depois de dois cadastros (dados fictícios):
// [
//   { nome: "Ana Souza", idade: 16, curso: "Informática" },
//   { nome: "Bruno Lima", idade: 17, curso: "Enfermagem" }
// ]
```

O vetor começa **vazio**. Cada clique em **Cadastrar** faz um `push` de um objeto novo.

**Dados fictícios:** nos testes, use nomes inventados. Não cadastre colegas com dados reais.

## A pasta do projeto

O projeto fica numa **pasta única**, [`projeto-cadastro`](../projeto-cadastro/), dentro da pasta do módulo 15:

```text
modulo-15-projeto-cadastro/
├── projeto-cadastro/          ← a pasta que você abre no VS Code nas aulas 69, 70 e 71
│   ├── index.html             (pronto)
│   ├── style.css              (pronto)
│   ├── script.js              (você edita)
│   └── README.md
├── aula-69-explicando-o-projeto/   (este roteiro)
├── aula-70-atividade-parte-1/
├── aula-71-atividade-parte-2/
└── aula-72-correcao/
```

As pastas das aulas têm só o roteiro (`README.md`). O código é sempre o mesmo `script.js`, da pasta `projeto-cadastro`: na aula 71 você **continua** o arquivo da aula 70, sem copiar nada.

Ao fim de cada aula, **guarde o seu `script.js`** (no seu GitHub, como no módulo 09, ou num pendrive), para continuar na aula seguinte.

## A página

| Parte da página | id | Para que serve |
|---|---|---|
| Campo **Nome** | `campoNome` | texto do nome |
| Campo **Idade** | `campoIdade` | idade, lida como texto e convertida com `Number()` |
| Campo **Curso** | `campoCurso` | texto do curso |
| Botão **Cadastrar** | `botaoCadastrar` | cadastra o aluno (parte 1) |
| Botão **Remover o último** | `botaoRemover` | remove o último cadastrado (parte 2) |
| Caixa de mensagem | `mensagemCadastro` | "Aluno cadastrado: ...", ou o erro da validação |
| Caixa da lista | `listaAlunos` | um aluno por linha |
| Caixa do total | `totalAlunos` | quantos alunos |
| Caixa de estatísticas | `estatisticasTurma` | quantidade e média de idade (parte 2) |
| Lista do extra | `listaExtra` | só no desafio opcional da aula 71 |

Os botões **não têm** `onclick` no HTML: você liga pelo JavaScript, como na [aula 63](../../modulo-13-eventos/aula-63-botao-onclick-alert/).

O campo **Idade** é de texto (e não `type="number"`) de propósito: assim dá para digitar uma idade errada, como `abc`, e o seu código precisa tratar isso na parte 2.

O `style.css` já tem as classes `mensagem-erro` (vermelha) e `mensagem-sucesso` (verde), para a parte 2.

## O plano

**Parte 1 · aula 70:** cadastrar e listar.

1. `mostrarLista()`: uma linha por aluno, e o total.
2. `cadastrarAluno()`: ler os campos, montar o objeto, `push`, mostrar a lista e limpar os campos.
3. Ligar o botão **Cadastrar**.

**Parte 2 · aula 71:** deixar o cadastro confiável.

4. Validar campos vazios e idade inválida, com mensagem na página.
5. Remover o último cadastrado.
6. Estatísticas: quantidade e média de idade.
7. Mensagem de erro ou de sucesso destacada com a classe pronta.

**Extra opcional:** a lista com um item (`<li>`) para cada aluno.

## Passo a passo

1. Abra a pasta `modulo-15-projeto-cadastro/projeto-cadastro` no VS Code e o `index.html` no navegador, com o console aberto (`F12`).
2. Confira: a página abre **sem erro** no console, e os botões ainda não fazem nada.
3. Abra o `script.js` e leia os comentários das partes 1 e 2: eles são o enunciado das próximas aulas.
4. Compare a tabela **A página** com o `index.html` no VS Code e ache cada `id`.

## Resultado esperado

A página aberta, sem erro no console, com o formulário e as caixas vazias. Nenhum código novo ainda.
