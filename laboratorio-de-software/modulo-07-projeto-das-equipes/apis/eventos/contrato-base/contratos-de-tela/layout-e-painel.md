# CONTRATO DA TELA: Layout e painel (parte 2: cole depois das regras gerais)

Estamos trabalhando na tela «Layout e painel». A troca de tela é por estado (sem roteador). Menu: «Painel» e «Inscrições».

## Endereços e campos da API desta tela
- GET /api/resumo (devolve só números: eventos, participantes, confirmadas, na_espera, canceladas, lotados)

## O que precisa aparecer (textos entre «» são exatos)
### Layout
- Y1: Depois do login há um cabeçalho com o texto «Eventos Escolares», «Olá, {nome}» e o botão «Sair».
- Y2: Há um menu com os botões «Painel» e «Inscrições».
- Y3: Cada botão do menu troca a tela sem recarregar a página e mostra o título da tela («Painel», «Inscrições»).
- Y4: A primeira tela depois do login é o «Painel».
### Painel
- P1: A tela tem o título «Painel» e, enquanto a API não responde, mostra «Carregando painel...».
- P2: Há um cartão para cada total: «Eventos», «Participantes», «Inscrições confirmadas», «Na lista de espera», «Canceladas», «Eventos lotados». Cada cartão mostra o rótulo e o número.
- P3: Os números são os de `GET /api/resumo` (eventos, participantes, confirmadas, na_espera, canceladas, lotados).
- P4: Se a API não responder, o painel mostra «Não foi possível falar com a API. Ela está ligada?».
- P5: Se a API responder um erro (por exemplo 500 com `{"erro": "..."}`), o painel mostra a mensagem que veio na resposta.
