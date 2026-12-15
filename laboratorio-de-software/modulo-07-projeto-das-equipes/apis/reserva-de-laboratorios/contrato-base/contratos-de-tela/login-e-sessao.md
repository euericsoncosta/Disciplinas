# CONTRATO DA TELA: Login e sessão (parte 2: cole depois das regras gerais)

Estamos trabalhando na tela «Login e sessão». O login de exemplo **você digita à mão** nos campos; não escreva e-mail nem senha no código nem aqui na conversa.

## Endereços e campos da API desta tela
- POST /api/login (corpo `{"email", "senha"}`; resposta `{"token", "funcionario": {"id", "nome", "email", "cargo"}}`; 401 `{"erro"}` se errar)
- GET /api/perfil (confirma a sessão; devolve o funcionário do token; 401 `{"erro"}` se o token não vale)

## O que precisa aparecer (textos entre «» são exatos)
### Login
- L1: Ao abrir o sistema sem sessão aparece a tela de login: título «Entrar em Reservas de Laboratórios», campos com os rótulos «E-mail» e «Senha» (começam vazios) e o botão «Entrar». Não aparece menu.
- L2: Com algum campo vazio, clicar em «Entrar» mostra «Informe o e-mail e a senha.» e não faz nenhuma requisição à API.
- L3: Com e-mail ou senha errados, mostra «E-mail ou senha incorretos.» (a mensagem vem da API) e continua na tela de login.
- L4: Com a API desligada, mostra «Não foi possível falar com a API. Ela está ligada?».
- L5: Enquanto espera a resposta da API, o botão fica desabilitado e com o texto «Entrando...».
- L8: O campo «Senha» não mostra o que é digitado.
- L9: Depois de uma mensagem de erro, digitar os dados certos e entrar funciona, e a mensagem de erro some.
### Sessão
- S1: Depois do login, recarregar a página (F5) continua dentro do sistema, sem pedir o login de novo.
- S2: A sessão fica guardada só enquanto a aba existir (`sessionStorage`): uma aba nova abre no login, e nada fica em `localStorage`.
- S3: O botão «Sair» volta ao login, mostra «Você saiu do sistema.», apaga o que foi guardado, e recarregar a página continua no login.
- S4: Ao entrar e ao recarregar com sessão guardada, a tela confirma a sessão com `GET /api/perfil`. Toda requisição à API, menos o login, leva o cabeçalho `Authorization: Bearer <token>`.
- S5: Se a API responder 401 «Sessão expirada. Faça login novamente.», a sessão é apagada, volta o login e a mensagem aparece nele.
- S6: O mesmo vale para o 401 «Token inválido. Faça login novamente.».
- S7: O token não aparece na tela nem no endereço da página.
