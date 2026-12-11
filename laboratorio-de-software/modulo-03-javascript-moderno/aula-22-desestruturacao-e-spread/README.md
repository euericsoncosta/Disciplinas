# Aula 22 – Desestruturação e spread

**Módulo 03 · JavaScript moderno** · Tipo: aula

## Objetivo

Tirar propriedades de um objeto e itens de um vetor para variáveis com a **desestruturação**, e copiar ou juntar vetores e objetos com o **spread** (`...`), comparando cada um com a forma que você já conhece.

## O que você vai editar nesta aula

| Arquivo | O que fazer |
|---|---|
| `aquecimento.js` | só leitura e execução: veja o aquecimento abaixo |
| `exercicio.js` | copie para `meu-laboratorio/aula-22.js` e escreva as respostas; as saídas esperadas estão no [`exercicio.md`](exercicio.md) |

## Aquecimento (5 minutos)

Abra o `aquecimento.js` desta pasta. **Antes de rodar**, escreva no caderno o que cada
`console.log` mostra. Depois rode `node aquecimento.js` e compare. Se errou, volte à
[ficha de revisão](../aula-19-revisao-funcoes-vetores-objetos/ficha-de-revisao.md).

## 1. Desestruturar um objeto

Até agora, você lê uma propriedade com o ponto (`livro.titulo`). Quando precisa de várias, repete
o nome do objeto toda vez. A **desestruturação** tira várias propriedades de uma vez, para
variáveis com o **mesmo nome** da propriedade:

**`exemplo-01-desestruturando-objetos.js`**

```js
const livro = { id: 6, titulo: 'O Farol e a Tempestade', autor: 'Miguel Torres', ano: 2017, disponiveis: 0 };

// do jeito que você já conhece
const tituloPonto = livro.titulo;
const autorPonto = livro.autor;
console.log(tituloPonto, autorPonto);

// desestruturando
const { titulo, autor, ano } = livro;
console.log(titulo, autor, ano);

const login = { token: 'abc123', funcionario: { id: 1, nome: 'Marta Ribeiro Lopes', cargo: 'Bibliotecária' } };
const { token, funcionario } = login;
console.log(token);
console.log(funcionario.nome);
```

```bash
node exemplo-01-desestruturando-objetos.js
```

```text
O Farol e a Tempestade Miguel Torres
O Farol e a Tempestade Miguel Torres 2017
abc123
Marta Ribeiro Lopes
```

| | com o ponto | desestruturando |
|---|---|---|
| escrita | `const titulo = livro.titulo;` | `const { titulo } = livro;` |
| várias de uma vez | uma linha por propriedade | `const { titulo, autor, ano } = livro;` |
| o nome da variável | o que você quiser | **igual ao da propriedade** |
| a ordem | importa só para ler | **não importa** |
| o que sobra | continua no objeto | continua no objeto (você só pega o que precisa) |

## 2. Desestruturar nos parâmetros da função

Uma função que recebe um objeto pode já desestruturá-lo **na lista de parâmetros**, com as chaves.
Fica ótimo na função do `map`:

**`exemplo-02-em-funcoes.js`**

```js
const livros = [
  { id: 5, titulo: 'Contos do Litoral', autor: 'Joana Prado', ano: 2015 },
  { id: 6, titulo: 'O Farol e a Tempestade', autor: 'Miguel Torres', ano: 2017 },
];

// com o ponto
const resumoPonto = (livro) => `${livro.titulo} - ${livro.autor}`;

// desestruturando no parâmetro
const resumoDesestruturado = ({ titulo, autor }) => `${titulo} - ${autor}`;

console.log(resumoPonto(livros[0]));
console.log(resumoDesestruturado(livros[0]));
console.log(livros.map(({ titulo, ano }) => `${titulo} (${ano})`));
```

```bash
node exemplo-02-em-funcoes.js
```

```text
Contos do Litoral - Joana Prado
Contos do Litoral - Joana Prado
[ 'Contos do Litoral (2015)', 'O Farol e a Tempestade (2017)' ]
```

## 3. Desestruturar um vetor

Com o vetor, usa-se **colchetes**, e a **posição** decide qual item vai para qual variável (o nome
é livre):

**`exemplo-03-desestruturando-vetores.js`**

```js
const titulos = ['Contos do Litoral', 'Poemas do Sertão', 'Histórias da Jangada'];

// do jeito que você já conhece
const primeiroIndice = titulos[0];
const segundoIndice = titulos[1];
console.log(primeiroIndice, '|', segundoIndice);

// desestruturando
const [primeiro, segundo] = titulos;
console.log(primeiro, '|', segundo);

// uma função que devolve dois valores, em um vetor
const contar = (lista) => [lista.length, lista[0]];
const [quantos, inicio] = contar(titulos);
console.log(quantos, inicio);
```

```bash
node exemplo-03-desestruturando-vetores.js
```

```text
Contos do Litoral | Poemas do Sertão
Contos do Litoral | Poemas do Sertão
3 Contos do Litoral
```

## 4. Spread (`...`): juntar vetores

Para juntar dois vetores em um só, do jeito que você já conhece, é um `for` com `push`. O
**spread** (os três pontos) **espalha** os itens de um vetor dentro de outro:

**`exemplo-04-spread-vetores.js`**

```js
const informatica = ['Ana Souza', 'Bruno Lima'];
const enfermagem = ['Carla Dias'];

// juntar à mão
const juntosFor = [];
for (let i = 0; i < informatica.length; i++) {
  juntosFor.push(informatica[i]);
}
for (let i = 0; i < enfermagem.length; i++) {
  juntosFor.push(enfermagem[i]);
}

// com spread
const juntos = [...informatica, ...enfermagem];
console.log(juntosFor);
console.log(juntos);

// acrescentar um item: o push muda o vetor original; o spread cria um vetor novo
const estante = ['Contos do Litoral', 'Poemas do Sertão'];
const estanteNova = [...estante, 'Atlas do Ceará Imaginário'];
console.log(estante.length, estanteNova.length);
estante.push('Histórias da Jangada');
console.log(estante.length, estanteNova.length);
```

```bash
node exemplo-04-spread-vetores.js
```

```text
[ 'Ana Souza', 'Bruno Lima', 'Carla Dias' ]
[ 'Ana Souza', 'Bruno Lima', 'Carla Dias' ]
2 3
3 3
```

Com o `push`, o vetor **muda**. Com `[...estante, 'novo']`, o `estante` fica como estava e você ganha
um vetor **novo**. Isso importa no React: a tela guarda os dados e só atualiza quando recebe um
vetor ou um objeto **novo**, não um mudado por dentro.

## 5. Spread: copiar e atualizar um objeto

O mesmo vale para objetos. Atenção: `const mesmo = aluno` **não copia**: os dois nomes apontam para o
**mesmo** objeto. O spread, sim, cria uma cópia (de um nível):

**`exemplo-05-spread-objetos.js`**

```js
const aluno = { id: 1, nome: 'Ana Souza', curso: 'Informática', serie: '1º ano' };

// copiar à mão, campo por campo
const copiaMao = { id: aluno.id, nome: aluno.nome, curso: aluno.curso, serie: aluno.serie };
console.log(copiaMao);

// copiar com spread e já trocar um campo
const promovida = { ...aluno, serie: '2º ano' };
console.log(promovida);
console.log(aluno.serie);

// sem spread: os dois nomes são o mesmo objeto
const mesmo = aluno;
mesmo.serie = '3º ano';
console.log(aluno.serie);
```

```bash
node exemplo-05-spread-objetos.js
```

```text
{ id: 1, nome: 'Ana Souza', curso: 'Informática', serie: '1º ano' }
{ id: 1, nome: 'Ana Souza', curso: 'Informática', serie: '2º ano' }
1º ano
3º ano
```

Na `{ ...aluno, serie: '2º ano' }`, o spread espalha todas as propriedades e a seguinte
(`serie`) **sobrescreve** a de antes. A **ordem importa**: o que vem depois vence.

## Exercícios

Siga o [`exercicio.md`](exercicio.md). Copie o `exercicio.js` para a `meu-laboratorio` com o nome `aula-22.js`.

## Erros comuns

| O que aparece | Causa | O que fazer |
|---|---|---|
| `TypeError: Cannot destructure property 'titulo' of 'livro' as it is undefined.` | desestruturou algo que é `undefined` (o objeto não chegou) | confira com `console.log(livro)` de onde ele vem |
| `TypeError: aluno is not iterable` | usou `...` de **objeto** dentro de **colchetes** (`[...aluno]`) | objeto espalha com chaves: `{ ...aluno }`; vetor, com colchetes |
| a variável desestruturada vale `undefined` | o nome entre chaves não é igual ao da propriedade (`const { nome } = livro`, mas o livro tem `titulo`) | confira o nome da propriedade, letra por letra |
| o campo novo **não** vence: continua o valor antigo | escreveu o spread **depois** do campo: `{ serie: '2º ano', ...aluno }` | o que vem depois vence: `{ ...aluno, serie: '2º ano' }` |

## Confira

- [ ] Você tirou propriedades de um objeto com `const { a, b } = objeto`.
- [ ] Você usou a desestruturação nos parâmetros de uma arrow function.
- [ ] Você tirou itens de um vetor com `const [a, b] = vetor`.
- [ ] Você juntou dois vetores e copiou um objeto com `...`.
- [ ] Você sabe a diferença entre mudar o original (`push`, `obj.campo = ...`) e criar uma cópia nova com `...`.

**Onde isso aparece no React:** `const [contador, setContador] = useState(0)` é uma desestruturação de vetor (aula 28); `function Cartao({ titulo, autor })` desestrutura os dados que o componente recebe (aula 27); e `setLivros([...livros, novo])` e `{ ...aluno, serie }` atualizam o que a tela guarda **sem mudar o original** (aulas 29 e 31).

Próxima aula: aula 23, `import` e `export`.
