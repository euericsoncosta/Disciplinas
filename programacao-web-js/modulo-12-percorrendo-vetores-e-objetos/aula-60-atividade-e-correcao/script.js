// =============================================================
// Aula 60 – Atividade e correção: inventário do laboratório
// Programação Web com JavaScript
// -------------------------------------------------------------
// Resolva cada questão logo abaixo do comentário com o mesmo número.
// O enunciado completo está na página (index.html) e no README.md.
// Depois de cada questão: salve (Ctrl + S) e atualize a página (F5).
//
// RECEITA para mostrar um valor na página:
//   document.getElementById("id-da-caixa").textContent = valor;
// =============================================================

let equipamentos = [
  { nome: "Computador", quantidade: 20, funcionando: 18 },
  { nome: "Projetor", quantidade: 2, funcionando: 1 },
  { nome: "Roteador", quantidade: 1, funcionando: 1 },
  { nome: "Impressora", quantidade: 1, funcionando: 0 }
];

// 1. descreverEquipamento(item): recebe UM objeto e DEVOLVE
//    "Computador: 18 de 20 funcionando".


// 2. atualizarTela(): percorre o vetor com for of e escreve as três caixas:
//    a) "inventario": um equipamento por linha (use a função da questão 1).
//       Vetor vazio: "Nenhum equipamento cadastrado".
//    b) "conserto": com if, só os que têm defeito (funcionando < quantidade),
//       no formato "Projetor: 1 com defeito", um por linha.
//       Nenhum com defeito: "Nenhum equipamento com defeito".
//    c) "totais": "Total: 24 equipamentos, 20 funcionando".
//    Chame atualizarTela() no FIM deste arquivo.


// 3. cadastrarEquipamento() (botão "Cadastrar equipamento"): lê os campos
//    "nomeEquipamento", "quantidadeEquipamento" e "funcionandoEquipamento".
//    Caixa "avisoCadastro":
//      nome vazio ou algum número vazio          → "Preencha todos os campos"
//      número fora de 0 a 1000 (numeroValido)    → "Digite números de 0 a 1000"
//      funcionando maior que quantidade (Number) → "Funcionando não pode ser maior que a quantidade"
//      tudo certo → push de um objeto { nome: nome, quantidade: quantidade, funcionando: funcionando }
//                   (números convertidos),
//                   "Cadastrado: Webcam" e atualizarTela().


// 4. numeroValido(resposta, minimo, maximo): copie da aula 38 (ou do exemplo da
//    página da aula 38) e use na questão 3.


// DESAFIO opcional: recuse quantidade ou funcionando com casas decimais (2.5)
//    com o aviso "Use números inteiros". Dica: o resto da divisão por 1 (%).


// Teste: campo vazio; número negativo (-1); funcionando maior que a quantidade;
//        Webcam com 3 e 3; vetor com um equipamento só; vetor vazio.
