// =============================================================
// Aula 40 – Atividade e correção: formulários
// Programação Web com JavaScript
// -------------------------------------------------------------
// Resolva cada questão logo abaixo do comentário com o mesmo número.
// O enunciado completo está na página (index.html) e no README.md.
// Depois de cada questão: salve (Ctrl + S), atualize a página (F5),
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


// 1. Crie a função conferirInscricao() (botão "Conferir inscrição").
//    Campos: "nomeInscrito", "emailInscrito", "idadeInscrito" e as opções "turnoManha" e "turnoTarde".
//    Confira NESTA ORDEM e mostre na caixa "resultado" a primeira mensagem que valer:
//      nome OU e-mail vazio            → "Preencha nome e e-mail"
//      idade vazia                     → "Preencha a idade"
//      idade menor que 14 (Number())   → "Idade mínima: 14 anos"
//      nenhum turno marcado            → "Escolha um turno"
//      tudo certo                      → "Inscrição confirmada: Ana, 16 anos, turno da manhã"
//                                        (ou "turno da tarde")


// 2. Crie a função contarObservacao() (botão "Contar caracteres").
//    Campo: textarea "motivo". Caixa "contagem".
//      até 200 caracteres  → "Observação: 35 de 200 caracteres"
//      mais de 200         → "Observação muito longa: 230 de 200 caracteres"


// Teste: tudo vazio; só o nome; idade 13 e 14; sem turno; cada turno;
//        observação curta e uma com mais de 200 caracteres.
