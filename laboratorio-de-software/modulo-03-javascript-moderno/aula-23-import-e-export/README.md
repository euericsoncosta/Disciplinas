# Aula 23 – Módulos: `import` e `export`

**Módulo 03 · JavaScript moderno** · Tipo: aula

## Objetivo

Dividir um programa em **vários arquivos**: `export` para oferecer um dado ou uma função, `import` para usá-los em outro arquivo. Antes, você copiava o mesmo vetor em cada arquivo; agora, cada coisa fica em **um lugar só**.

## O que você vai editar nesta aula

| Arquivo | O que fazer |
|---|---|
| `aquecimento.js` | só leitura e execução: veja o aquecimento abaixo |
| pasta `exemplo/` | só leitura e execução: os arquivos do exemplo desta aula |
| pasta `exercicio/` | copie a **pasta inteira** para `meu-laboratorio/aula-23/` e siga o [`exercicio.md`](exercicio.md) |

## Aquecimento (5 minutos)

Abra o `aquecimento.js` desta pasta. **Antes de rodar**, escreva no caderno o que cada
`console.log` mostra. Depois rode `node aquecimento.js` e compare. Se errou, volte à
[ficha de revisão](../aula-19-revisao-funcoes-vetores-objetos/ficha-de-revisao.md).

## 1. O problema: o mesmo dado em todo lugar

Até aqui, cada arquivo tem o seu próprio vetor de `livros` escrito no começo. Se dois arquivos
precisam dos mesmos livros, você **copia** o vetor; se um livro mudar, precisa mudar nos dois
(e é fácil esquecer um). A solução: o vetor fica em **um** arquivo, e os outros o **importam**.

## 2. A pasta do exemplo

Os arquivos de uma aula com módulos ficam **juntos numa pasta**. Veja a pasta `exemplo/`:

| Arquivo | Para quê |
|---|---|
| `package.json` | diz ao Node que os arquivos `.js` desta pasta usam `import` e `export` |
| `dados.js` | os dados: alunos e livros |
| `funcoes.js` | funções que trabalham com esses dados |
| `cabecalho.js` | uma função que monta um título |
| `principal.js` | o arquivo que **roda** e usa os outros |

**`exemplo/package.json`**

```js
{
  "type": "module"
}
```

O `package.json` com `"type": "module"` é a forma **explícita** de avisar o Node: "aqui vale
`import`/`export`". Versões recentes do Node chegam a adivinhar sozinhas, mas não conte com isso: copie
sempre o `package.json` junto com os arquivos. Ele **não** tem dependências e você **não** roda `npm install`.

## 3. `export`: oferecer dados e funções

**`exemplo/dados.js`**

```js
export const alunos = [
  { id: 1, nome: 'Ana Souza', matricula: '2026001', email: 'ana.souza@exemplo.com', curso: 'Informática', serie: '1º ano' },
  { id: 3, nome: 'Carla Dias', matricula: '2026003', email: null, curso: 'Enfermagem', serie: '1º ano' },
  { id: 4, nome: 'Diego Martins', matricula: '2025004', email: 'diego.martins@exemplo.com', curso: 'Informática', serie: '2º ano' },
  { id: 5, nome: 'Elisa Rocha', matricula: '2025005', email: 'elisa.rocha@exemplo.com', curso: 'Administração', serie: '2º ano' },
  { id: 7, nome: 'Gabriela Pinto', matricula: '2025007', email: 'gabriela.pinto@exemplo.com', curso: 'Informática', serie: '2º ano' },
];

export const livros = [
  { id: 5, titulo: 'Contos do Litoral', autor: 'Joana Prado', ano: 2015, quantidade: 3, disponiveis: 3 },
  { id: 6, titulo: 'O Farol e a Tempestade', autor: 'Miguel Torres', ano: 2017, quantidade: 1, disponiveis: 0 },
  { id: 7, titulo: 'Poemas do Sertão', autor: 'Antônia Ramos', ano: 2012, quantidade: 2, disponiveis: 2 },
  { id: 14, titulo: 'React para Quem Está Começando', autor: 'Tiago Sampaio', ano: 2025, quantidade: 3, disponiveis: 2 },
];
```

**`exemplo/funcoes.js`**

```js
export const nomesDoCurso = (alunos, curso) =>
  alunos.filter((aluno) => aluno.curso === curso).map((aluno) => aluno.nome);

export const semExemplar = (livros) =>
  livros.filter((livro) => livro.disponiveis === 0).map((livro) => livro.titulo);
```

**`exemplo/cabecalho.js`**

```js
export default function cabecalho(texto) {
  return `--- ${texto} ---`;
}
```

Escrever `export` na frente de uma `const` (ou de uma `function`) a deixa disponível para outros
arquivos. Existem **dois jeitos**:

| | `export` nomeado | `export default` |
|---|---|---|
| escrita | `export const livros = [...]` | `export default function cabecalho() {...}` |
| quantos por arquivo | quantos quiser | **um só** |
| como importar | **com chaves**, e o nome tem de ser **igual**: `import { livros } from './dados.js'` | **sem chaves**, e o nome é você quem escolhe: `import cabecalho from './cabecalho.js'` |

## 4. `import`: usar o que outro arquivo oferece

**`exemplo/principal.js`**

```js
import { alunos, livros } from './dados.js';
import { nomesDoCurso, semExemplar } from './funcoes.js';
import cabecalho from './cabecalho.js';

console.log(cabecalho('Alunos de Informática'));
console.log(nomesDoCurso(alunos, 'Informática'));

console.log(cabecalho('Livros sem exemplar'));
console.log(semExemplar(livros));
```

```bash
cd exemplo
node principal.js
```

```text
--- Alunos de Informática ---
[ 'Ana Souza', 'Diego Martins', 'Gabriela Pinto' ]
--- Livros sem exemplar ---
[ 'O Farol e a Tempestade' ]
```

Em cada `import`, o que vem depois de `from` é o **caminho do arquivo**:

- começa com **`./`** (o arquivo está na mesma pasta);
- termina com **`.js`** (o nome completo do arquivo).

Sem o `./`, o Node procura um **pacote instalado** com aquele nome (como o `react`, que você usará
no módulo 04), e não o seu arquivo.

Você roda **só o `principal.js`**; ele traz os outros. Rode sempre de dentro da pasta (`cd exemplo`),
onde está o `package.json`.

## Exercícios

Siga o [`exercicio.md`](exercicio.md).

## Erros comuns

| O que aparece | Causa | O que fazer |
|---|---|---|
| `SyntaxError: The requested module './dados.js' does not provide an export named 'livros'` | esqueceu o `export` na frente do `livros`, ou escreveu o nome diferente | confira o `export` e o nome, letra por letra |
| `SyntaxError: The requested module './cabecalho.js' does not provide an export named 'default'` (ou `'cabecalho'`) | o `import` e o `export` não combinam: nomeado com `export default` (ou o contrário) | `export default` se importa **sem** chaves; `export` nomeado, **com** chaves |
| `Error [ERR_MODULE_NOT_FOUND]: Cannot find module '.../dados'` | faltou o `.js` no final do caminho | escreva `./dados.js` |
| `Error [ERR_MODULE_NOT_FOUND]: Cannot find package 'dados.js'` | faltou o `./` no começo do caminho | escreva `./dados.js` |
| `Cannot find module '.../principal.js'` | rodou o `node` fora da pasta do `package.json` | entre na pasta com `cd exemplo` e rode de novo |

## Confira

- [ ] Você exportou um dado e uma função com `export` e importou com chaves.
- [ ] Você usou um `export default` e importou **sem** chaves.
- [ ] Você sabe por que o caminho começa com `./` e termina com `.js`.
- [ ] Você rodou o `node principal.js` dentro da pasta com o `package.json`.
- [ ] Você leu as mensagens `Cannot find module` e `does not provide an export named`.

**Onde isso aparece no React:** cada componente do React fica num arquivo e termina com `export default`; o `main.jsx` o traz com `import`; e `import { useState } from 'react'` é um `import` com chaves, do mesmo jeito que o do exemplo (aulas 25 a 28).

Próxima aula: aula 24, `fetch`, `async` e `await`.
