// Este arquivo é o "cliente" da API: ele faz os pedidos; quem usa os resultados é o principal.js.
//
// 1. Crie a constante BASE com o endereço da API: 'http://localhost:3000/api'.
//
// 2. Escreva e EXPORTE (export) a função async `entrar(email, senha)`:
//    faz o login (POST em /login, com o corpo em JSON) e DEVOLVE o objeto da resposta
//    (com `token` e `funcionario`).
//
// 3. Escreva e EXPORTE a função async `buscar(caminho, token)`:
//    faz um GET em BASE + caminho, com o cabeçalho Authorization (Bearer + token), e
//    DEVOLVE os dados da resposta.
