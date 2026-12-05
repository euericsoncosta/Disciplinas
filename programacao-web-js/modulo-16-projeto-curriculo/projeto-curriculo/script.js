// =============================================================
// Projeto Currículo (aulas 73 a 76)
// Programação Web com JavaScript
// -------------------------------------------------------------
// Este é o ÚNICO arquivo que você edita no projeto, nas aulas 74 e 75.
// Escreva cada parte logo abaixo do comentário com o mesmo número.
// Depois de cada parte: salve (Ctrl + S) e atualize a página (F5).
//
// ATENÇÃO: esta página vai ser publicada na internet no módulo 17.
// NÃO coloque telefone, endereço, CPF ou outro documento, data de nascimento
// completa nem foto. Nome e sobrenome, cidade, curso e escola bastam.
// E-mail, só se for de uso escolar ou profissional.
//
// Na página:
//   nome:          "nomePessoa"
//   objetivo:      "textoObjetivo"
//   listas:        "listaFormacao", "listaCursos"
//   habilidades:   itens com a classe "habilidade" (até 8), e "habilidadeEmDestaque"
//   seções:        "secaoFormacao" e "secaoCursos" têm a classe "secao-detalhe"
//   botões:        "botaoTema", "botaoResumo", "botaoDestaque"
// =============================================================

// ------------------------------------------------ PARTE 1 (aula 74)

// 1. Preencha o objeto com os SEUS dados (veja o exemplo no README da aula 74).
//    formacao, cursos e habilidades são vetores: um texto para cada item.
let curriculo = {
  nome: "",
  objetivo: "",
  formacao: [],
  cursos: [],
  habilidades: []
};


// 2. mostrarCabecalho(): com querySelector, escreva o nome em "nomePessoa"
//    e o objetivo em "textoObjetivo". Troque também o título da aba:
//    document.title = `Currículo – ${curriculo.nome}`;


// 3. escreverLista(itens, seletor): monta um texto com um item por linha ("\n")
//    usando for of, e escreve no elemento do seletor.
//    Use para a formação ("#listaFormacao") e para os cursos ("#listaCursos").


// 4. mostrarHabilidades(): escreve cada habilidade num item com a classe "habilidade"
//    (querySelectorAll e um contador, como no README da aula 74).


// 5. Chame as funções no FIM deste arquivo, na ordem: 2, 3 (duas vezes) e 4.


// ------------------------------------------------ PARTE 2 (aula 75)

// 6. alternarTema(), no botão "botaoTema": liga e desliga "tema-escuro" no body.
//    O botão mostra "Tema claro" com o tema escuro ligado e "Tema escuro" com ele desligado.


// 7. alternarResumo(), no botão "botaoResumo": liga e desliga "escondido" em cada
//    seção com a classe "secao-detalhe". O botão mostra "Mostrar tudo" com as seções
//    escondidas e "Mostrar só o resumo" com elas à mostra.


// 8. destacarProxima(), no botão "botaoDestaque": a cada clique, destaca a próxima
//    habilidade (classe "destaque") e tira o destaque das outras. Depois da última,
//    volta para a primeira. Em "habilidadeEmDestaque": "Em destaque: JavaScript".
//    Sem habilidades: "Nenhuma habilidade cadastrada".
