// =============================================================
// Aula 37 – Formulário: form, fieldset, legend, label e input text
// Programação Web com JavaScript
// -------------------------------------------------------------
// Escreva seu código logo abaixo de cada comentário numerado.
// Depois de cada passo: salve (Ctrl + S), atualize a página (F5),
// preencha os campos e clique no botão.
//
// O formulário já está pronto no index.html. Cada botão chama uma
// função pelo nome (onclick). Você escreve as funções aqui.
// Enquanto a função não existir, clicar no botão dá erro no console:
// isso é esperado.
//
// RECEITAS:
//   ler um campo:    document.getElementById("id-do-campo").value
//   mostrar valor:   document.getElementById("id-da-caixa").textContent = valor;
// =============================================================


// 1. Crie a função mostrarInscricao(). Dentro dela:
//      - leia os campos "nomeAluno", "turmaAluno" e "nomeProjeto" com .value e guarde em variáveis;
//      - mostre na caixa "inscricao" no formato:
//        "Inscrição: Ana | Turma: 2º ano de Informática | Projeto: Horta automática"
//    Antes de escrever a função, clique no botão "Mostrar inscrição" com o console
//    aberto e veja o erro. Depois de escrever, salve, atualize e clique de novo.


// 2. Teste: atualize a página e clique em "Mostrar inscrição" SEM preencher nada.
//    O que aparece no lugar dos campos vazios? (Campo vazio devolve texto vazio: "")


// 3. Crie a função conferirNome(), para o botão "Conferir nome".
//    Se o campo "nomeAluno" estiver vazio (=== ""), mostre "Preencha o nome" na caixa "mensagem".
//    Senão, mostre "Olá, Ana! Sua inscrição foi recebida." (com o nome digitado).


// 4. Para pensar: digite 16 no campo "Turma" e clique em "Mostrar inscrição".
//    O .value sempre devolve TEXTO, mesmo quando a pessoa digita um número.
//    Na próxima aula você vai ver por que isso importa para fazer contas.


