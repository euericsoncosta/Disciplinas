// Aula 19 – Reforço. Escreva cada resposta embaixo do comentário do exercício.
// Rode com: node reforco-19.js

// ################ Bloco A – funções ################

// ===== Exercício A1 =====
// A1. Dobro: Escreva a função `dobro(n)`, que **devolve** o dobro de `n`. Mostre
// `dobro(4)`.

// escreva a sua resposta aqui

// ===== Exercício A2 =====
// A2. Saudação: Escreva `saudacao(nome)`, que devolve o texto `Olá, NOME!`. Chame com
// `Ana` e com `Bruno`.

// escreva a sua resposta aqui

// ===== Exercício A3 =====
// A3. Exemplares disponíveis: Escreva `disponiveisA3(quantidade, emprestados)`, que
// devolve a diferença. Use a função para decidir: se sobrar exemplar, mostre `Pode
// agendar`; se não, `Sem exemplar`.

// escreva a sua resposta aqui

// ===== Exercício A4 =====
// A4. Preço com desconto: Escreva `comDesconto(preco, percentual)`, que devolve o preço já
// com o desconto. Mostre o resultado para 40 com 25% e para 10 com 50%.

// escreva a sua resposta aqui

// ################ Bloco B – vetores ################

// ===== Exercício B1 =====
// B1. Primeiro e último: Mostre o primeiro e o último item do vetor, sem contar na mão:
// use `length`.
const frutasB1 = ['maçã', 'banana', 'uva'];

// escreva a sua resposta aqui

// ===== Exercício B2 =====
// B2. Entrar na fila: Acrescente `Carla` ao fim da fila e mostre quantas pessoas há.
const filaB2 = ['Ana', 'Bruno'];

// escreva a sua resposta aqui

// ===== Exercício B3 =====
// B3. Lista numerada: Mostre os preços no formato da saída, com um `for` (a numeração
// começa em 1).
const precosB3 = [6, 4, 8];

// escreva a sua resposta aqui

// ===== Exercício B4 =====
// B4. Total do pedido: Some todos os preços com um `for` e mostre o total.
const precosB4 = [6, 4, 8];
let totalB4 = 0;

// escreva a sua resposta aqui

// ===== Exercício B5 =====
// B5. Está na lista?: Mostre `Diego está matriculado` se ele estiver no vetor e `Diego não
// está matriculado` se não estiver. Teste também com `Ana`.
const matriculadosB5 = ['Ana', 'Bruno', 'Carla'];

// escreva a sua resposta aqui

// ################ Bloco C – objetos ################

// ===== Exercício C1 =====
// C1. Ler o produto: Mostre o nome e o preço do produto, no formato da saída.
const produtoC1 = { nome: 'Coxinha', preco: 6 };

// escreva a sua resposta aqui

// ===== Exercício C2 =====
// C2. Mudar o preço: O preço subiu para 7. Mude a propriedade e mostre o produto de novo.
const produtoC2 = { nome: 'Suco', preco: 4 };

// escreva a sua resposta aqui

// ===== Exercício C3 =====
// C3. Objeto dentro de objeto: Mostre `NOME pediu R$ TOTAL`, lendo o nome dentro de
// `cliente`.
const pedidoC3 = { cliente: { nome: 'Ana', curso: 'Informática' }, total: 14 };

// escreva a sua resposta aqui

// ===== Exercício C4 =====
// C4. Função que recebe um objeto: Escreva `resumoAlunoC4(aluno)`, que devolve `NOME -
// CURSO`. Chame com os dois alunos.
const anaC4 = { nome: 'Ana Souza', curso: 'Informática' };
const carlaC4 = { nome: 'Carla Dias', curso: 'Enfermagem' };

// escreva a sua resposta aqui

// ################ Bloco D – vetor de objetos ################

// ===== Exercício D1 =====
// D1. Um item pelo índice: Mostre o nome do **segundo** produto.
const produtosD1 = [
  { nome: 'Coxinha', preco: 6, quantidade: 30 },
  { nome: 'Suco', preco: 4, quantidade: 0 },
  { nome: 'Pastel', preco: 8, quantidade: 12 },
];

// escreva a sua resposta aqui

// ===== Exercício D2 =====
// D2. Percorrer a lista: Mostre todos os produtos no formato `NOME: R$ PREÇO`.
const produtosD2 = [
  { nome: 'Coxinha', preco: 6, quantidade: 30 },
  { nome: 'Suco', preco: 4, quantidade: 0 },
  { nome: 'Pastel', preco: 8, quantidade: 12 },
];

// escreva a sua resposta aqui

// ===== Exercício D3 =====
// D3. Contar os sem estoque: Conte quantos produtos têm `quantidade` igual a 0 e mostre
// `Sem estoque: N`.
const produtosD3 = [
  { nome: 'Coxinha', preco: 6, quantidade: 30 },
  { nome: 'Suco', preco: 4, quantidade: 0 },
  { nome: 'Pastel', preco: 8, quantidade: 12 },
];
let semEstoqueD3 = 0;

// escreva a sua resposta aqui

// ===== Exercício D4 =====
// D4. Valor do estoque: Some `preco * quantidade` de cada produto e mostre o valor total
// do estoque.
const produtosD4 = [
  { nome: 'Coxinha', preco: 6, quantidade: 30 },
  { nome: 'Suco', preco: 4, quantidade: 0 },
  { nome: 'Pastel', preco: 8, quantidade: 12 },
];
let valorD4 = 0;

// escreva a sua resposta aqui

// ===== Exercício D5 =====
// D5. O mais caro: Escreva `maisCaro(lista)`, que devolve o **nome** do produto de maior
// preço. Mostre o resultado.
const produtosD5 = [
  { nome: 'Coxinha', preco: 6, quantidade: 30 },
  { nome: 'Suco', preco: 4, quantidade: 0 },
  { nome: 'Pastel', preco: 8, quantidade: 12 },
];

// escreva a sua resposta aqui
