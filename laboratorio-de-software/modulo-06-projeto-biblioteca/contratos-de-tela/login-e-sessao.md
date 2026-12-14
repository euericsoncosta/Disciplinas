# CONTRATO DA TELA: Login e sessão (parte 2: cole depois das regras gerais)

Estamos trabalhando na tela «Login e sessão». O login de exemplo **você digita à mão** nos campos; não escreva e-mail nem senha no código nem aqui na conversa.

## Endereços e campos da API desta tela
- POST /api/login (corpo `{"email", "senha"}`; resposta `{"token", "funcionario": {"id", "nome", "email", "cargo"}}`; 401 `{"erro"}` se errar)
- GET /api/perfil (confirma a sessão; devolve o funcionário do token; 401 `{"erro"}` se o token não vale)

## O que precisa aparecer (textos entre «» são exatos)
### Login
- L1 (aula 34 em diante): Ao abrir o sistema sem sessão aparece a tela de login: título «Entrar na Biblioteca», campos com os rótulos «E-mail» e «Senha» (começam vazios) e o botão «Entrar». Não aparece menu.
- L2 (aula 34 em diante): Com algum campo vazio, clicar em «Entrar» mostra «Informe o e-mail e a senha.» e não faz nenhuma requisição à API.
- L3 (aula 34 em diante): Com e-mail ou senha errados, mostra «E-mail ou senha incorretos.» (a mensagem vem da API) e continua na tela de login.
- L4 (aula 34 em diante): Com a API desligada, mostra «Não foi possível falar com a API. Ela está ligada?».
- L5 (aula 34 em diante): Enquanto espera a resposta da API, o botão fica desabilitado e com o texto «Entrando...».
- L8 (aula 34 em diante): O campo «Senha» não mostra o que é digitado.
- L9 (aula 34 em diante): Depois de uma mensagem de erro, digitar os dados certos e entrar funciona, e a mensagem de erro some.
### Sessão
- S1 (aula 35 em diante): Depois do login, recarregar a página (F5) continua dentro do sistema, sem pedir o login de novo.
- S2 (aula 35 em diante): A sessão fica guardada só enquanto a aba existir (`sessionStorage`): uma aba nova abre no login, e nada fica em `localStorage`.
- S3 (aula 35 em diante): O botão «Sair» volta ao login, mostra «Você saiu do sistema.», apaga o que foi guardado, e recarregar a página continua no login.
- S4 (aula 35 em diante): Ao entrar e ao recarregar com sessão guardada, a tela confirma a sessão com `GET /api/perfil`. Toda requisição à API, menos o login, leva o cabeçalho `Authorization: Bearer <token>`.
- S5 (aula 35 em diante): Se a API responder 401 «Sessão expirada. Faça login novamente.», a sessão é apagada, volta o login e a mensagem aparece nele.
- S6 (aula 35 em diante): O mesmo vale para o 401 «Token inválido. Faça login novamente.».
- S7 (aula 35 em diante): O token não aparece na tela nem no endereço da página.
