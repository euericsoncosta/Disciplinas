# CONTRATO DA TELA: Layout e painel (parte 2: cole depois das regras gerais)

Estamos trabalhando na tela «Layout e painel». A troca de tela é por estado (sem roteador). Menu: «Painel», «Alunos» e «Livros».

## Endereços e campos da API desta tela
- GET /api/resumo (devolve só números: alunos, livros, exemplares, disponiveis, agendados, emprestados, atrasados, devolvidos)

## O que precisa aparecer (textos entre «» são exatos)
### Layout
- Y1 (aula 36 em diante): Depois do login há um cabeçalho com o texto «Biblioteca», «Olá, {nome}» e o botão «Sair».
- Y2 (aula 36 em diante): Há um menu com os botões «Painel», «Alunos» e «Livros».
- Y3 (aula 36 em diante): Cada botão do menu troca a tela sem recarregar a página e mostra o título da tela («Painel», «Alunos» ou «Livros»).
- Y4 (aula 36 em diante): A primeira tela depois do login é o «Painel».
### Painel
- P1 (aula 36 em diante): A tela tem o título «Painel» e, enquanto a API não responde, mostra «Carregando painel...».
- P2 (aula 36 em diante): Há um cartão para cada total: «Alunos», «Livros», «Exemplares», «Disponíveis», «Agendados», «Emprestados», «Atrasados», «Devolvidos». Cada cartão mostra o rótulo e o número.
- P3 (aula 36 em diante): Os números são os de `GET /api/resumo` (alunos, livros, exemplares, disponiveis, agendados, emprestados, atrasados, devolvidos).
- P4 (aula 36 em diante): Se a API não responder, o painel mostra «Não foi possível falar com a API. Ela está ligada?».
- P5 (aula 36 em diante): Se a API responder um erro (por exemplo 500 com `{"erro": "..."}`), o painel mostra a mensagem que veio na resposta.
