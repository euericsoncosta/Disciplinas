// =============================================================
// Aula 38 – Formulário: email, password e number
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


// 1. Crie a função mostrarEmail(): leia o campo "emailAluno".
//    Se estiver vazio, mostre "Preencha o e-mail" na caixa "emailCadastrado".
//    Senão, mostre "E-mail cadastrado: ana@exemplo.com" (com o e-mail digitado).


// 2. Crie a função conferirSenha(): leia o campo "senhaAluno" e use .length para saber
//    quantos caracteres ela tem. NUNCA mostre a senha na página.
//    Menos de 8 caracteres: "Senha fraca: 5 caracteres (use pelo menos 8)"
//    8 ou mais:            "Senha com 10 caracteres"
//    Caixa "senhaConferida". (Exemplo didático: não é um login de verdade.)


// 3. Crie a função somarNotas(): leia "primeiraNota" e "segundaNota" e mostre na caixa "soma"
//    o texto "Soma: " seguido de nota1 + nota2.
//    PRIMEIRO faça SEM Number(). Digite 7 e 3 e clique: o que aparece? Por quê?
//    DEPOIS converta cada nota com Number() e teste de novo.


// 4. Crie a função calcularMedia(): se nota1 OU nota2 estiver vazia (=== ""),
//    mostre "Preencha as duas notas" na caixa "mediaNotas".
//    Senão, converta com Number(), calcule a média e mostre "Média: 5".
//    Por que conferir o vazio ANTES de converter? (Dica: Number("") dá 0.)


