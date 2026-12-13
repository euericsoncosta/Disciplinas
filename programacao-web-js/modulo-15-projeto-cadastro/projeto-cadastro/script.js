// =============================================================
// Projeto – Cadastro de alunos (aulas 69 a 72)
// Programação Web com JavaScript
// -------------------------------------------------------------
// Este é o ÚNICO arquivo que você edita no projeto, nas aulas 70 e 71.
// Escreva cada parte logo abaixo do comentário com o mesmo número.
// Depois de cada parte: salve (Ctrl + S) e atualize a página (F5).
//
// Na página:
//   campos:   "campoNome", "campoIdade", "campoCurso"
//   botões:   "botaoCadastrar", "botaoRemover"
//   caixas:   "mensagemCadastro", "listaAlunos", "totalAlunos", "estatisticasTurma"
//   extra:    lista "listaExtra" (desafio opcional da aula 71)
// =============================================================

// Cada aluno é um objeto { nome: ..., idade: ..., curso: ... } (aula 59).
// Use só dados fictícios nos testes.
let alunos = [];


// ------------------------------------------------ PARTE 1 (aula 70)

// 1. mostrarLista(): uma linha por aluno na caixa "listaAlunos":
//      1. Ana Souza, 16 anos, Informática
//    Vetor vazio: "Nenhum aluno cadastrado".
//    Na caixa "totalAlunos": "Total de alunos: 2".


// 2. cadastrarAluno(): lê os três campos, monta o objeto (idade com Number),
//    adiciona ao vetor com push, mostra "Aluno cadastrado: Ana Souza" na caixa
//    "mensagemCadastro", chama mostrarLista() e limpa os três campos.


// 3. Ligue cadastrarAluno ao botão "botaoCadastrar" pelo JavaScript (sem parênteses)
//    e chame mostrarLista() no FIM deste arquivo.


// ------------------------------------------------ PARTE 2 (aula 71)

// 4. Validação em cadastrarAluno(), antes do push:
//      campo vazio  → "Preencha nome, idade e curso"
//      idade fora de 1 a 120, ou que não é número → "Idade inválida: digite um número de 1 a 120"
//    Confira a idade com numeroValido(idadeTexto, 1, 120): copie a função da aula 38.
//    Com erro, nada é cadastrado e os campos não são limpos.


// 5. removerUltimo(), ligada ao botão "botaoRemover": remove o último com pop
//    (guarde o aluno removido na variável removido).
//      lista vazia → "Não há aluno para remover"
//      senão       → "Removido: Ana Souza"


// 6. mostrarEstatisticas(): na caixa "estatisticasTurma":
//      "Alunos: 3 | Média de idade: 17"      (vazia: "Alunos: 0 | Média de idade: sem alunos")
//    Chame dentro de mostrarLista().


// 7. Mensagem com classe pronta: crie mostrarErro(texto) e mostrarSucesso(texto).
//    Erro: classe "mensagem-erro" ligada e "mensagem-sucesso" desligada; sucesso: o contrário.
//    Use as duas em todas as mensagens.


// EXTRA (opcional, fim da aula 71): veja o README da aula 71.
