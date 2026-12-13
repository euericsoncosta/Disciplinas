# Aula 19 – Revisão: funções, vetores e objetos

**Módulo 03 · JavaScript moderno** · Tipo: aula

## Objetivo

Rever **funções**, **vetores** (listas) e **objetos**, e juntar os três com os dados da biblioteca: um vetor de objetos, como a API devolve. No fim, a **ficha de revisão** das aulas 18 e 19.

## O que você vai editar nesta aula

| Arquivo | O que fazer |
|---|---|
| `diagnostico.md` | copie para `meu-laboratorio/diagnostico-19.md` e responda, sem rodar nada (10 minutos) |
| `reforco.md` e `reforco.js` | opcional: exercícios extras, por bloco do diagnóstico, para quem errou ou quer praticar mais (copie o `reforco.js` para `meu-laboratorio/reforco-19.js`) |
| `exercicio.js` | copie para `meu-laboratorio/aula-19.js` e escreva as respostas; as saídas esperadas estão no [`exercicio.md`](exercicio.md) |
| `ficha-de-revisao.md` | só leitura: guarde para consultar nas próximas aulas |

## Diagnóstico (10 minutos)

Antes de começar, copie o [`diagnostico.md`](diagnostico.md) para a `meu-laboratorio` e responda
**sem rodar o código**.

## 1. Funções

Uma **função** é um bloco de código com nome, que você escreve uma vez e **chama** quantas vezes
quiser. Ela recebe **parâmetros** (os dados de entrada) e pode **devolver** um valor com `return`.

**`exemplo-01-funcoes.js`**

```js
function disponiveis(quantidade, emprestados) {
  return quantidade - emprestados;
}

function resumoAluno(nome, curso) {
  return `${nome} - ${curso}`;
}

function avisar(mensagem) {
  console.log(`Aviso: ${mensagem}`);
}

console.log(disponiveis(4, 3));
const texto = resumoAluno('Ana Souza', 'Informática');
console.log(texto);

avisar('devolução amanhã');
const nada = avisar('de novo');
console.log(nada);
```

```bash
node exemplo-01-funcoes.js
```

```text
1
Ana Souza - Informática
Aviso: devolução amanhã
Aviso: de novo
undefined
```

- **Definir** a função (`function disponiveis(...) { ... }`) não executa nada; só **chamar** (`disponiveis(4, 3)`) executa.
- `return` **devolve** o valor para quem chamou e encerra a função. `console.log` só **mostra** no terminal: a função `avisar` não devolve nada, por isso `nada` vale `undefined`.
- Os **parâmetros** (`quantidade`, `emprestados`) existem só dentro da função. Quem chama passa os **argumentos** (`4`, `3`), na mesma ordem.

## 2. Vetores

Um **vetor** guarda vários valores em ordem, entre colchetes. Cada item tem uma **posição**
(índice) que **começa em 0**.

**`exemplo-02-vetores.js`**

```js
const titulos = ['Contos do Litoral', 'Poemas do Sertão', 'Histórias da Jangada'];

console.log(titulos[0]);
console.log(titulos.length);
console.log(titulos[titulos.length - 1]);

titulos.push('Atlas do Ceará Imaginário');
console.log(titulos.length);

for (let i = 0; i < titulos.length; i++) {
  console.log(`${i + 1}. ${titulos[i]}`);
}

console.log(titulos.includes('Poemas do Sertão'));
console.log(titulos.includes('Dom Casmurro'));
```

```bash
node exemplo-02-vetores.js
```

```text
Contos do Litoral
3
Histórias da Jangada
4
1. Contos do Litoral
2. Poemas do Sertão
3. Histórias da Jangada
4. Atlas do Ceará Imaginário
true
false
```

| Para | Escreva |
|---|---|
| ler o item da posição `n` | `titulos[n]` (o primeiro é `titulos[0]`) |
| saber quantos itens tem | `titulos.length` |
| o último item | `titulos[titulos.length - 1]` |
| acrescentar no fim | `titulos.push('novo')` |
| perguntar se tem o valor | `titulos.includes('x')` (dá `true` ou `false`) |
| percorrer todos | `for (let i = 0; i < titulos.length; i++)` |

O `const` vale para o **nome** (você não pode fazer `titulos = outra coisa`); o conteúdo do vetor
ainda pode receber `push`.

## 3. Objetos

Um **objeto** agrupa informações sobre **uma coisa**, em pares `nome: valor` entre chaves. É o
formato do aluno, do livro e do empréstimo que a API devolve. Leia e mude uma propriedade com o **ponto**.

**`exemplo-03-objetos.js`**

```js
const aluno = {
  id: 1,
  nome: 'Ana Souza',
  matricula: '2026001',
  curso: 'Informática',
  serie: '1º ano',
};

console.log(aluno.nome);
console.log(aluno.curso);

aluno.serie = '2º ano';
console.log(aluno.serie);

const login = {
  token: 'abc123',
  funcionario: { id: 1, nome: 'Marta Ribeiro Lopes', cargo: 'Bibliotecária' },
};
console.log(login.funcionario.nome);

console.log(aluno);
```

```bash
node exemplo-03-objetos.js
```

```text
Ana Souza
Informática
2º ano
Marta Ribeiro Lopes
{
  id: 1,
  nome: 'Ana Souza',
  matricula: '2026001',
  curso: 'Informática',
  serie: '2º ano'
}
```

- Um objeto pode ter **outro objeto dentro** (`login.funcionario`): siga os pontos, um por vez (`login.funcionario.nome`). É assim que a API devolve o login.
- Escrever o objeto inteiro no `console.log` mostra todas as propriedades (formato do Node).

## 4. Vetor de objetos

Juntando as duas ideias: a lista de livros que a API devolve é um **vetor** em que cada item é um
**objeto**. Os dados abaixo estão no mesmo formato da API (com `editora_nome` e `disponiveis`).

**`exemplo-04-vetor-de-objetos.js`**

```js
const livros = [
  { id: 5, titulo: 'Contos do Litoral', autor: 'Joana Prado', ano: 2015, quantidade: 3, editora_nome: 'Editora Vento Leste', disponiveis: 3 },
  { id: 6, titulo: 'O Farol e a Tempestade', autor: 'Miguel Torres', ano: 2017, quantidade: 1, editora_nome: 'Editora Farol do Norte', disponiveis: 0 },
  { id: 7, titulo: 'Poemas do Sertão', autor: 'Antônia Ramos', ano: 2012, quantidade: 2, editora_nome: 'Editora Vento Leste', disponiveis: 2 },
];

function resumoLivro(livro) {
  return `${livro.titulo} (${livro.ano})`;
}

console.log(livros[1].titulo);
console.log(resumoLivro(livros[0]));

let exemplares = 0;
for (let i = 0; i < livros.length; i++) {
  console.log(resumoLivro(livros[i]));
  exemplares += livros[i].quantidade;
}
console.log(`Exemplares no acervo: ${exemplares}`);
```

```bash
node exemplo-04-vetor-de-objetos.js
```

```text
O Farol e a Tempestade
Contos do Litoral (2015)
Contos do Litoral (2015)
O Farol e a Tempestade (2017)
Poemas do Sertão (2012)
Exemplares no acervo: 6
```

Leia `livros[1].titulo` da esquerda para a direita: "no vetor `livros`, o item 1; nele, o `titulo`".
Uma função pode **receber um objeto** inteiro (`resumoLivro(livro)`) e usar as propriedades dele.

## Ficha de revisão

A [`ficha-de-revisao.md`](ficha-de-revisao.md) junta, em uma folha, tudo o que as aulas 18 e 19
revisaram. Mantenha-a aberta nas próximas aulas.

## Exercícios

Siga o [`exercicio.md`](exercicio.md): copie o `exercicio.js` para a `meu-laboratorio` com o nome `aula-19.js`.

## Reforço (opcional)

Errou algum bloco do diagnóstico, ou quer praticar mais? O [`reforco.md`](reforco.md) tem exercícios extras, um grupo para cada bloco do diagnóstico, do mais fácil ao mais difícil, com a saída esperada. O [`reforco.js`](reforco.js) é o arquivo de partida. As respostas ficam com o professor.

## Erros comuns

| O que aparece | Causa | O que fazer |
|---|---|---|
| `TypeError: Cannot read properties of undefined (reading 'titulo')` | a posição do vetor não existe (por exemplo, `livros[5]` num vetor de 3 itens) | lembre que a primeira posição é 0 e a última é `length - 1` |
| `TypeError: livro.push is not a function` | usou `push` em um objeto; `push` é só de vetor | use o ponto para mudar uma propriedade: `livro.ano = 2020` |
| a função mostra `undefined` | a função não tem `return` (só `console.log`) | escreva `return valor;` no fim da função |
| `[Function: disponiveis]` em vez do valor | escreveu o nome da função sem os parênteses | chame a função: `disponiveis(4, 3)` |

## Confira

- [ ] Você escreveu uma função com parâmetros e `return`.
- [ ] Você sabe a diferença entre mostrar um valor (`console.log`) e devolvê-lo (`return`).
- [ ] Você acessou o primeiro e o último item de um vetor.
- [ ] Você leu e mudou propriedades de um objeto com o ponto.
- [ ] Você percorreu um vetor de objetos com `for`.

**Onde isso aparece no React:** tudo o que a API devolve é um vetor de objetos (os livros, os alunos); cada tela do React é uma função; e os dados que a tela recebe chegam num objeto (as props, aula 26).

Próxima aula: aula 20, arrow function.
