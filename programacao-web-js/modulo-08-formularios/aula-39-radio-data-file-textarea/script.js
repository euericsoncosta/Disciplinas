// =============================================================
// Aula 39 – Formulário: radio, data e hora, file e textarea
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


// 1. Crie a função mostrarTurno(). Comece com let turno = "";
//    Use if / else if com .checked para cada opção: "manha", "tarde" e "noite".
//    Na caixa "turnoEscolhido", mostre "Turno: manhã" (ou tarde, ou noite).
//    Se nenhuma estiver marcada, mostre "Escolha um turno".


// 2. Crie a função mostrarDataHora(): leia "dataAula" e "horaAula".
//    Se uma delas estiver vazia, mostre "Escolha a data e a hora" na caixa "agendamento".
//    Senão: "Agendado para 2026-03-10 às 14:30". Repare no formato da data.


// 3. Crie a função mostrarArquivo(): leia o .value do campo "arquivoPlano".
//    Vazio: "Nenhum arquivo escolhido". Senão: "Arquivo escolhido: " + o valor.
//    Caixa "arquivoEscolhido". Repare no "fakepath" (veja a explicação na página).


// 4. Crie a função mostrarObservacoes(): leia a textarea "observacoes".
//    Vazia: "Sem observações". Senão, mostre na caixa "observacoesDigitadas":
//      "Observações (N caracteres):" + "\n" + o texto digitado
//    Use .length para N. Teste com um texto de duas linhas.


