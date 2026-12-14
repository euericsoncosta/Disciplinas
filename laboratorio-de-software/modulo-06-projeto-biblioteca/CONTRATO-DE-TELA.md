# Contrato de tela do projeto Biblioteca

Este documento diz **o que precisa existir na tela**, não como o código é escrito. Cada aluno recebe da IA um código diferente: o contrato é o que vale para todos. Ele entra no `REGRAS-DO-PROJETO.md` (para a IA seguir), é a base da **tabela de testes** de cada aula e é o que o professor confere no seu verificador.

Como ler: a coluna **Aula** diz desde quando o item vale. Textos entre «» são **exatos** (maiúsculas, acentos e pontuação). `{nome}` é o nome do funcionário que a API devolve no login.

Este contrato vale até a aula 36. As telas de Alunos e Livros entram nas próximas aulas.

## Tela: Login

| Código | O que precisa existir | Aula |
|---|---|---|
| L1 | Ao abrir o sistema sem sessão aparece a tela de login: título «Entrar na Biblioteca», campos com os rótulos «E-mail» e «Senha» (começam vazios) e o botão «Entrar». Não aparece menu. | 34 em diante |
| L2 | Com algum campo vazio, clicar em «Entrar» mostra «Informe o e-mail e a senha.» e **não faz nenhuma requisição** à API. | 34 em diante |
| L3 | Com e-mail ou senha errados, mostra «E-mail ou senha incorretos.» (a mensagem vem da API) e continua na tela de login. | 34 em diante |
| L4 | Com a API desligada, mostra «Não foi possível falar com a API. Ela está ligada?». | 34 em diante |
| L5 | Enquanto espera a resposta da API, o botão fica desabilitado e com o texto «Entrando...». | 34 em diante |
| L8 | O campo «Senha» não mostra o que é digitado. | 34 em diante |
| L9 | Depois de uma mensagem de erro, digitar os dados certos e entrar funciona, e a mensagem de erro some. | 34 em diante |

## Tela: Sessão

| Código | O que precisa existir | Aula |
|---|---|---|
| S1 | Depois do login, recarregar a página (F5) continua dentro do sistema, sem pedir o login de novo. | 35 em diante |
| S2 | A sessão fica guardada só enquanto a aba existir (`sessionStorage`): uma aba nova abre no login, e nada fica em `localStorage`. | 35 em diante |
| S3 | O botão «Sair» volta ao login, mostra «Você saiu do sistema.», apaga o que foi guardado, e recarregar a página continua no login. | 35 em diante |
| S4 | Ao entrar e ao recarregar com sessão guardada, a tela confirma a sessão com `GET /api/perfil`. **Toda** requisição à API, menos o login, leva o cabeçalho `Authorization: Bearer <token>`. | 35 em diante |
| S5 | Se a API responder 401 «Sessão expirada. Faça login novamente.», a sessão é apagada, volta o login e a mensagem aparece nele. | 35 em diante |
| S6 | O mesmo vale para o 401 «Token inválido. Faça login novamente.». | 35 em diante |
| S7 | O token não aparece na tela nem no endereço da página. | 35 em diante |

## Tela: Layout

| Código | O que precisa existir | Aula |
|---|---|---|
| Y1 | Depois do login há um cabeçalho com o texto «Biblioteca», «Olá, {nome}» e o botão «Sair». | 36 em diante |
| Y2 | Há um menu com os botões «Painel», «Alunos» e «Livros». | 36 em diante |
| Y3 | Cada botão do menu troca a tela **sem recarregar a página**. «Alunos» e «Livros» mostram o título da tela e o texto «Em construção.» (até as aulas 37 e 41). | 36 a 36 |
| Y4 | A primeira tela depois do login é o «Painel». | 36 em diante |

## Tela: Painel

| Código | O que precisa existir | Aula |
|---|---|---|
| P1 | A tela tem o título «Painel» e, enquanto a API não responde, mostra «Carregando painel...». | 36 em diante |
| P2 | Há um cartão para cada total: «Alunos», «Livros», «Exemplares», «Disponíveis», «Agendados», «Emprestados», «Atrasados», «Devolvidos». Cada cartão mostra o rótulo e o número. | 36 em diante |
| P3 | Os números são os de `GET /api/resumo` (alunos, livros, exemplares, disponiveis, agendados, emprestados, atrasados, devolvidos). | 36 em diante |
| P4 | Se a API não responder, o painel mostra «Não foi possível falar com a API. Ela está ligada?». | 36 em diante |
| P5 | Se a API responder um erro (por exemplo 500 com `{"erro": "..."}`), o painel mostra a mensagem que veio na resposta. | 36 em diante |

## Tela: Geral

| Código | O que precisa existir | Aula |
|---|---|---|
| G1 | Entrar, usar o sistema e sair não gera nenhum erro de JavaScript no console. | 34 em diante |

## Dados de teste

Use o login de exemplo que está no README da API (`laboratorio-de-software/api-biblioteca/README.md`). **Digite à mão** no campo; não escreva o e-mail nem a senha no código e não os cole na conversa com a IA.
