// =============================================================
// Aula 58 – for in: percorrendo um objeto
// Programação Web com JavaScript
// -------------------------------------------------------------
// Escreva seu código logo abaixo de cada comentário numerado.
// Depois de cada passo: salve (Ctrl + S) e atualize a página (F5).
//
// RECEITA para mostrar um valor na página:
//   document.getElementById("id-da-caixa").textContent = valor;
// =============================================================

let aluno = { nome: "Ana", idade: 16, curso: "Informática", turma: "2º ano" };

// 1. Com for in, junte só as CHAVES (os nomes dos atributos), uma por linha:
//      let listaDeChaves = "";
//      for (let chave in aluno) { ... }
//    Mostre na caixa "chaves".


// 2. Agora chave e valor, uma linha por atributo: "nome: Ana", "idade: 16", ...
//    O valor é aluno[chave], com colchetes. Caixa "chavesEValores".


// 3. Experimento: copie o laço do passo 2 e troque aluno[chave] por aluno.chave.
//    Mostre na caixa "tentativaComPonto". O que aparece? Por quê?


// 4. Crie a função descrever(objeto), que DEVOLVE o texto "chave: valor" de qualquer
//    objeto, uma linha por atributo (o mesmo laço do passo 2, dentro da função).
//    Use com: let equipamento = { nome: "Projetor", sala: "Laboratório 2", funcionando: true };
//    Caixa "equipamentoDescrito".


// Teste: acrescente cidade: "Horizonte" no objeto aluno.
