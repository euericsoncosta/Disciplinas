# API dos Chamados de Suporte

API pronta para o **projeto das equipes** da disciplina **Laboratório de Software**. Ela guarda os dados
de «Chamados de Suporte» (solicitantes, categorias, chamados) e responde em JSON.

Na disciplina, **ninguém escreve back-end**: a API já vem pronta. O trabalho da equipe é fazer as telas
em React que conversam com ela.

- Feita com Node.js, Express e MariaDB. É da **mesma família** da API da biblioteca (mesmo jeito de logar,
  de enviar o token e de mostrar erros), com outro assunto e **outra porta (3003)**.
- Todos os dados de exemplo são **fictícios**. Os e-mails de exemplo terminam sempre em `@exemplo.com`.
- O front-end da equipe usa o contrato-base de tela desta API: veja a pasta [`contrato-base`](contrato-base/README.md).

## Sumário

1. [O que precisa estar instalado](#1-o-que-precisa-estar-instalado)
2. [Primeira vez: deixando a API rodando](#2-primeira-vez-deixando-a-api-rodando)
3. [Usuário de exemplo](#3-usuário-de-exemplo)
4. [Os três comandos](#4-os-três-comandos)
5. [Como testar a API](#5-como-testar-a-api)
6. [Regras que valem para todas as rotas](#6-regras-que-valem-para-todas-as-rotas)
7. [Qual API está respondendo?](#7-qual-api-está-respondendo)
8. [Login e perfil](#8-login-e-perfil)
9. [Resumo para o painel](#9-resumo-para-o-painel)
10. [Solicitantes](#10-solicitantes)
11. [Categorias](#11-categorias)
12. [Chamados](#12-chamados)
13. [Problemas comuns](#13-problemas-comuns)
14. [Convivendo com a API da biblioteca](#14-convivendo-com-a-api-da-biblioteca)
15. [Para conferir no laboratório](#15-para-conferir-no-laboratório)
16. [Como a API é organizada](#16-como-a-api-é-organizada)

## 1. O que precisa estar instalado

Os computadores do laboratório usam **Linux Mint**. É o mesmo que a API da biblioteca pede:

| Programa | Versão | Para quê |
|---|---|---|
| Node.js | 22 ou mais novo (testado com 22, 24 e 26) | rodar a API |
| MariaDB | a do `apt` | guardar os dados |
| VS Code + extensão REST Client | qualquer recente | testar as rotas (opcional) |
| `curl` | o do Linux | testar as rotas pelo terminal |

Se o Node.js for antigo, `npm start` e `npm run banco` avisam: `Esta API precisa do Node.js 22 ou mais novo...`.
A instalação do Node.js e do MariaDB está no README da API da biblioteca.

### Preparação do laboratório (professor, uma vez por máquina)

Precisa da senha de administrador (`sudo`). Os alunos não fazem esta parte.

O usuário do banco `biblioteca` já foi criado para a API da biblioteca (com permissão nos bancos `biblioteca%`).
**Para as APIs das equipes, dê a ele também permissão nos bancos que começam com `escola_`:**

```bash
sudo mariadb <<'FIM'
GRANT ALL PRIVILEGES ON `escola\_%`.* TO 'biblioteca'@'localhost';
FIM
```

O comando não mostra nada quando dá certo. O `\_` é de propósito: ele faz o `_` valer como um `_` de verdade, e
não como "qualquer letra". Assim a permissão vale só para bancos `escola_...` (como `escola_chamados` e o `escola_chamados_teste` do
`npm test`) e **nunca** para o `biblioteca`. Para conferir:

```bash
sudo mariadb -e "SHOW GRANTS FOR 'biblioteca'@'localhost'"
```

A saída deve ter uma linha com `` `escola\_%`.* `` (e a de `` `biblioteca%`.* ``). Se o usuário `biblioteca` ainda não
existe nesta máquina, crie primeiro como está no README da API da biblioteca.

> **Conferir no laboratório:** rode o `GRANT` e o `SHOW GRANTS` numa máquina de aluno, e confirme que o aluno
> consegue rodar `npm run banco` desta API sem `sudo`.

## 2. Primeira vez: deixando a API rodando

Abra o terminal na pasta `chamados` (no VS Code: menu *Terminal > New Terminal*).

**Passo 1.** Crie o `.env` a partir do exemplo:

```bash
cp .env.example .env
```

Abra o `.env` no VS Code e escreva, depois de `DB_SENHA=`, a senha do usuário `biblioteca` (a que o professor passou).
Troque também a frase do `JWT_SEGREDO`. Não mexa em `PORTA` nem em `DB_NOME`.

**Passo 2.** Instale as dependências:

```bash
npm install
```

**Passo 3.** Crie o banco **escola_chamados** com os dados de exemplo:

```bash
npm run banco
```

Deve aparecer:

```text
> api-chamados@1.0.0 banco
> node scripts/recriar-banco.js

Recriando o banco "escola_chamados" em 127.0.0.1:3306...
Pronto! 2 funcionários, 6 solicitantes, 4 categorias e 9 chamados.
```

**Passo 4.** Ligue a API:

```bash
npm start
```

Deve aparecer:

```text
> api-chamados@1.0.0 start
> node src/servidor.js

API dos Chamados de Suporte rodando em http://localhost:3003
Para parar, aperte Ctrl+C neste terminal.
```

Deixe esse terminal aberto. Em **outro** terminal, confira que é a API certa:

```bash
curl -s http://localhost:3003/api
```

Resposta (200):

```json
{
  "api": "chamados",
  "titulo": "Chamados de Suporte",
  "porta": 3003
}
```

A resposta precisa mostrar o `api` e a `porta` desta API.

## 3. Usuário de exemplo

| E-mail | Senha |
|---|---|
| `chamados@exemplo.com` | `chamados123` |

O outro funcionário de exemplo (`juliana.lopes@exemplo.com`) usa a mesma senha. A senha é **só para uso local**; no banco ela
fica guardada com hash (bcrypt).

## 4. Os três comandos

| Comando | O que faz |
|---|---|
| `npm start` | liga a API em `http://localhost:3003` |
| `npm run banco` | **apaga** o banco `escola_chamados` e cria de novo, com os dados de exemplo (não mexe em nenhum outro banco) |
| `npm test` | roda os testes automáticos (usa outro banco, `escola_chamados_teste`, e não mexe no seu) |

As datas das reservas de exemplo são calculadas a partir do dia em que o comando roda: os totais ficam iguais
em qualquer dia, mas as datas que aparecem nas respostas mudam.

## 5. Como testar a API

### Com o REST Client (VS Code)

1. Instale a extensão **REST Client**.
2. Abra o arquivo [`requisicoes.http`](requisicoes.http).
3. Clique em **Send Request** em cima do login. O token fica guardado.
4. Clique em **Send Request** em qualquer outra requisição. Cada uma diz o status esperado.

### Com o curl no terminal

Todos os exemplos deste README usam o `curl`. Primeiro faça o login:

```bash
curl -s -X POST http://localhost:3003/api/login -H "Content-Type: application/json" -d '{"email": "chamados@exemplo.com", "senha": "chamados123"}'
```

Resposta (200):

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwiaWF0IjoxNzk2NjAwMDAwLCJleHAiOjE3OTY2Mjg4MDB9.exemplo-de-assinatura-do-token",
  "funcionario": {
    "id": 1,
    "nome": "Renato Cavalcante Souza",
    "email": "chamados@exemplo.com",
    "cargo": "Coordenador de TI"
  }
}
```

Copie o token (o texto grande entre aspas, sem as aspas) e guarde numa variável do terminal:

```bash
TOKEN="cole-aqui-o-token"
```

Os outros exemplos usam `$TOKEN`. A variável vale só naquele terminal.

## 6. Regras que valem para todas as rotas

- Endereço base: `http://localhost:3003/api`.
- O corpo das requisições e das respostas é JSON (`Content-Type: application/json` quando há corpo).
- Todas as rotas, **menos o login e o `GET /api`**, exigem `Authorization: Bearer <token>`. O token vale 8 horas.
- Datas no formato `AAAA-MM-DD` e horas no formato `HH:MM`. Os ids são inteiros maiores que zero.
- Toda lista aceita `?busca=`. `PUT` troca **todos** os dados: envie todos os campos.

| Status | Quando acontece |
|---|---|
| 200 OK | deu certo |
| 201 Created | cadastrou; a resposta traz o registro com o id novo |
| 204 No Content | excluiu; a resposta vem sem corpo |
| 400 Bad Request | dados inválidos, faltando ou JSON mal escrito |
| 401 Unauthorized | login errado, token faltando, inválido ou vencido |
| 404 Not Found | o registro (ou a rota) não existe |
| 409 Conflict | a operação esbarra numa regra (repetido, em uso, conflito de horário, capacidade) |
| 500 Internal Server Error | problema no servidor, quase sempre o MariaDB desligado |

Todo erro vem com a chave `erro`. Erro de validação (400) traz também a lista `detalhes`. Sem token:

```bash
curl -s http://localhost:3003/api/chamados
```

Resposta (401):

```json
{
  "erro": "Token não enviado. Faça login e envie o cabeçalho Authorization: Bearer <token>."
}
```

## 7. Qual API está respondendo?

`GET /api` **não precisa de token** e diz qual API está ligada naquela porta. Serve para descobrir se você ligou
a API certa (por exemplo, se a porta 3003 está com a API da biblioteca ou de outra equipe):

```bash
curl -s http://localhost:3003/api
```

Resposta (200):

```json
{
  "api": "chamados",
  "titulo": "Chamados de Suporte",
  "porta": 3003
}
```

## 8. Login e perfil

| Método | Rota | O que faz |
|---|---|---|
| POST | `/api/login` | confere e-mail e senha e devolve o token |
| GET | `/api/perfil` | dados de quem está logado |

Senha errada:

```bash
curl -s -X POST http://localhost:3003/api/login -H "Content-Type: application/json" -d '{"email": "chamados@exemplo.com", "senha": "errada"}'
```

Resposta (401):

```json
{
  "erro": "E-mail ou senha incorretos."
}
```

Sem e-mail e sem senha:

```bash
curl -s -X POST http://localhost:3003/api/login -H "Content-Type: application/json" -d '{}'
```

Resposta (400):

```json
{
  "erro": "Dados inválidos.",
  "detalhes": [
    "O e-mail é obrigatório.",
    "A senha é obrigatória."
  ]
}
```

Quem está logado:

```bash
curl -s http://localhost:3003/api/perfil -H "Authorization: Bearer $TOKEN"
```

Resposta (200):

```json
{
  "id": 1,
  "nome": "Renato Cavalcante Souza",
  "email": "chamados@exemplo.com",
  "cargo": "Coordenador de TI"
}
```

## 9. Resumo para o painel

`GET /api/resumo` devolve só números, para os cartões do painel. A resposta completa está no
[fim da seção 12](#12-chamados), porque os números dependem do que foi
cadastrado e excluído antes.

## 10. Solicitantes

| Método | Rota | O que faz |
|---|---|---|
| GET | `/api/solicitantes` | lista em ordem de nome; aceita `?busca=` (nome ou setor) |
| GET | `/api/solicitantes/:id` | um solicitante |
| POST | `/api/solicitantes` | cadastra |
| PUT | `/api/solicitantes/:id` | altera |
| DELETE | `/api/solicitantes/:id` | exclui |

Campos:

| Campo | Tipo | Regra |
|---|---|---|
| `nome` | texto | obrigatório, até 100 caracteres |
| `setor` | texto | obrigatório, até 60 caracteres |
| `ramal` | texto | obrigatório, até 10 caracteres, não pode repetir |

### Listar

```bash
curl -s http://localhost:3003/api/solicitantes -H "Authorization: Bearer $TOKEN"
```

Resposta (200), só os 2 primeiros de 6:

```json
[
  {
    "id": 1,
    "nome": "Patrícia Lima Duarte",
    "setor": "Secretaria",
    "ramal": "201"
  },
  {
    "id": 2,
    "nome": "Roberto Alves Cunha",
    "setor": "Coordenação",
    "ramal": "202"
  }
]
```

Procurar:

```bash
curl -s "http://localhost:3003/api/solicitantes?busca=Secretaria" -H "Authorization: Bearer $TOKEN"
```

Resposta (200):

```json
[
  {
    "id": 1,
    "nome": "Patrícia Lima Duarte",
    "setor": "Secretaria",
    "ramal": "201"
  },
  {
    "id": 6,
    "nome": "Wagner Pinto Leal",
    "setor": "Secretaria",
    "ramal": "206"
  }
]
```

> Quando o endereço tem `?`, coloque o endereço entre aspas.

### Buscar um solicitante

```bash
curl -s http://localhost:3003/api/solicitantes/1 -H "Authorization: Bearer $TOKEN"
```

Resposta (200):

```json
{
  "id": 1,
  "nome": "Patrícia Lima Duarte",
  "setor": "Secretaria",
  "ramal": "201"
}
```

Id que não existe:

```bash
curl -s http://localhost:3003/api/solicitantes/999 -H "Authorization: Bearer $TOKEN"
```

Resposta (404):

```json
{
  "erro": "Solicitante não encontrado."
}
```

### Cadastrar

```bash
curl -s -X POST http://localhost:3003/api/solicitantes -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"nome": "Úrsula Barbosa Pinto", "setor": "Almoxarifado", "ramal": "207"}'
```

Resposta (201):

```json
{
  "id": 7,
  "nome": "Úrsula Barbosa Pinto",
  "setor": "Almoxarifado",
  "ramal": "207"
}
```

Repetindo o ramal de um solicitante que já existe:

```bash
curl -s -X POST http://localhost:3003/api/solicitantes -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"nome": "Úrsula Barbosa Pinto", "setor": "Almoxarifado", "ramal": "201"}'
```

Resposta (409):

```json
{
  "erro": "Já existe um solicitante com este ramal."
}
```

Sem os campos:

```bash
curl -s -X POST http://localhost:3003/api/solicitantes -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{}'
```

Resposta (400):

```json
{
  "erro": "Dados inválidos.",
  "detalhes": [
    "O nome é obrigatório.",
    "O setor é obrigatório.",
    "O ramal é obrigatório."
  ]
}
```

### Alterar

Troque todos os campos (no cadastro acima o id novo foi o 7):

```bash
curl -s -X PUT http://localhost:3003/api/solicitantes/7 -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"nome": "Úrsula Barbosa Pinto", "setor": "Direção", "ramal": "207"}'
```

Resposta (200):

```json
{
  "id": 7,
  "nome": "Úrsula Barbosa Pinto",
  "setor": "Direção",
  "ramal": "207"
}
```

### Excluir

```bash
curl -s -X DELETE http://localhost:3003/api/solicitantes/7 -H "Authorization: Bearer $TOKEN"
```

Resposta (204): sem corpo.

Excluir um solicitante que já tem chamados (regra: não pode):

```bash
curl -s -X DELETE http://localhost:3003/api/solicitantes/1 -H "Authorization: Bearer $TOKEN"
```

Resposta (409):

```json
{
  "erro": "Este solicitante tem chamados registrados e não pode ser excluído."
}
```

## 11. Categorias

| Método | Rota | O que faz |
|---|---|---|
| GET | `/api/categorias` | lista em ordem de nome; aceita `?busca=` (nome ou descricao) |
| GET | `/api/categorias/:id` | uma categoria |
| POST | `/api/categorias` | cadastra |
| PUT | `/api/categorias/:id` | altera |
| DELETE | `/api/categorias/:id` | exclui |

Campos:

| Campo | Tipo | Regra |
|---|---|---|
| `nome` | texto | obrigatório, até 60 caracteres, não pode repetir |
| `descricao` | texto | obrigatório, até 120 caracteres |

### Listar

```bash
curl -s http://localhost:3003/api/categorias -H "Authorization: Bearer $TOKEN"
```

Resposta (200), só os 2 primeiros de 4:

```json
[
  {
    "id": 2,
    "nome": "Computadores",
    "descricao": "Computadores e notebooks que não ligam ou travam"
  },
  {
    "id": 3,
    "nome": "Impressoras",
    "descricao": "Impressoras, toner e papel"
  }
]
```

Procurar:

```bash
curl -s "http://localhost:3003/api/categorias?busca=Impressoras" -H "Authorization: Bearer $TOKEN"
```

Resposta (200):

```json
[
  {
    "id": 3,
    "nome": "Impressoras",
    "descricao": "Impressoras, toner e papel"
  }
]
```

> Quando o endereço tem `?`, coloque o endereço entre aspas.

### Buscar uma categoria

```bash
curl -s http://localhost:3003/api/categorias/1 -H "Authorization: Bearer $TOKEN"
```

Resposta (200):

```json
{
  "id": 1,
  "nome": "Rede e internet",
  "descricao": "Wi-Fi, cabos de rede e acesso à internet"
}
```

Id que não existe:

```bash
curl -s http://localhost:3003/api/categorias/999 -H "Authorization: Bearer $TOKEN"
```

Resposta (404):

```json
{
  "erro": "Categoria não encontrada."
}
```

### Cadastrar

```bash
curl -s -X POST http://localhost:3003/api/categorias -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"nome": "Projetores", "descricao": "Projetores e telas das salas de aula"}'
```

Resposta (201):

```json
{
  "id": 5,
  "nome": "Projetores",
  "descricao": "Projetores e telas das salas de aula"
}
```

Repetindo o nome de uma categoria que já existe:

```bash
curl -s -X POST http://localhost:3003/api/categorias -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"nome": "Computadores", "descricao": "Projetores e telas das salas de aula"}'
```

Resposta (409):

```json
{
  "erro": "Já existe uma categoria com este nome."
}
```

Sem os campos:

```bash
curl -s -X POST http://localhost:3003/api/categorias -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{}'
```

Resposta (400):

```json
{
  "erro": "Dados inválidos.",
  "detalhes": [
    "O nome é obrigatório.",
    "A descrição é obrigatória."
  ]
}
```

### Alterar

Troque todos os campos (no cadastro acima o id novo foi o 5):

```bash
curl -s -X PUT http://localhost:3003/api/categorias/5 -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"nome": "Projetores", "descricao": "Projetores, telas e controles das salas de aula"}'
```

Resposta (200):

```json
{
  "id": 5,
  "nome": "Projetores",
  "descricao": "Projetores, telas e controles das salas de aula"
}
```

### Excluir

```bash
curl -s -X DELETE http://localhost:3003/api/categorias/5 -H "Authorization: Bearer $TOKEN"
```

Resposta (204): sem corpo.

Excluir uma categoria que já tem chamados (regra: não pode):

```bash
curl -s -X DELETE http://localhost:3003/api/categorias/1 -H "Authorization: Bearer $TOKEN"
```

Resposta (409):

```json
{
  "erro": "Esta categoria tem chamados registrados e não pode ser excluída."
}
```

## 12. Chamados

É aqui que está a **regra de negócio** da API: um chamado passa por **situações**, e só algumas mudanças são permitidas.

| Método | Rota | O que faz |
|---|---|---|
| GET | `/api/chamados` | lista com a prioridade **alta** primeiro; aceita `?status=`, `?prioridade=`, `?solicitante_id=` e `?categoria_id=` |
| GET | `/api/chamados/:id` | um chamado |
| POST | `/api/chamados` | abre um chamado (ele nasce `aberto`) |
| PUT | `/api/chamados/:id` | altera um chamado que ainda está **aberto** |
| PUT | `/api/chamados/:id/atendimento` | começa o atendimento: `aberto` vira `em_atendimento` |
| PUT | `/api/chamados/:id/resolucao` | resolve: `em_atendimento` vira `resolvido`, com a solução |
| DELETE | `/api/chamados/:id` | exclui um chamado que ainda está **aberto** |

Campos do cadastro (`POST`) e da alteração (`PUT`):

| Campo | Tipo | Regra |
|---|---|---|
| `solicitante_id` | número inteiro | obrigatório, o id de um solicitante que existe |
| `categoria_id` | número inteiro | obrigatório, o id de uma categoria que existe |
| `titulo` | texto | obrigatório, até 100 caracteres |
| `descricao` | texto | obrigatória, até 300 caracteres |
| `prioridade` | texto | obrigatória: `baixa`, `media` ou `alta` |

A resposta traz também `id`, `status`, `solucao` (nula até resolver), os nomes do solicitante e da categoria, o funcionário
que abriu o chamado e `atendido_por` / `atendido_por_nome` (nulos até o atendimento começar).

### As situações do chamado

```text
aberto  --atendimento-->  em_atendimento  --resolucao-->  resolvido
```

| `status` | Significa | O que se pode fazer |
|---|---|---|
| `aberto` | ninguém começou a atender | alterar, excluir ou **iniciar o atendimento** |
| `em_atendimento` | alguém está atendendo | **resolver** |
| `resolvido` | já foi resolvido | nada: o chamado não muda mais |

Qualquer outra mudança é recusada com **409** e uma mensagem que diz em que situação o chamado está. Por exemplo, não dá
para resolver um chamado que ainda está aberto, nem voltar um chamado resolvido para atendimento.

### As regras, na ordem em que a API confere

1. O chamado precisa existir (404).
2. A situação precisa permitir a mudança (409).
3. Os campos precisam estar certos (400, com a lista `detalhes`). Na resolução, a solução é obrigatória e vem **depois** da conferência da situação.
4. O solicitante e a categoria precisam existir (400).

### Listar

```bash
curl -s http://localhost:3003/api/chamados -H "Authorization: Bearer $TOKEN"
```

Resposta (200), só os 3 primeiros de 9:

```json
[
  {
    "id": 1,
    "status": "aberto",
    "prioridade": "alta",
    "titulo": "Sem internet na sala 12",
    "descricao": "Nenhum computador da sala 12 acessa a internet desde cedo.",
    "solucao": null,
    "solicitante_id": 1,
    "solicitante_nome": "Patrícia Lima Duarte",
    "categoria_id": 1,
    "categoria_nome": "Rede e internet",
    "funcionario_id": 1,
    "funcionario_nome": "Renato Cavalcante Souza",
    "atendido_por": null,
    "atendido_por_nome": null
  },
  {
    "id": 2,
    "status": "em_atendimento",
    "prioridade": "alta",
    "titulo": "Computador não liga",
    "descricao": "O computador da coordenação não liga, nem a luz acende.",
    "solucao": null,
    "solicitante_id": 2,
    "solicitante_nome": "Roberto Alves Cunha",
    "categoria_id": 2,
    "categoria_nome": "Computadores",
    "funcionario_id": 1,
    "funcionario_nome": "Renato Cavalcante Souza",
    "atendido_por": 2,
    "atendido_por_nome": "Juliana Barros Lopes"
  },
  {
    "id": 7,
    "status": "em_atendimento",
    "prioridade": "alta",
    "titulo": "Erro ao lançar notas",
    "descricao": "O sistema mostra erro ao salvar as notas da turma.",
    "solucao": null,
    "solicitante_id": 6,
    "solicitante_nome": "Wagner Pinto Leal",
    "categoria_id": 4,
    "categoria_nome": "Sistemas",
    "funcionario_id": 1,
    "funcionario_nome": "Renato Cavalcante Souza",
    "atendido_por": 2,
    "atendido_por_nome": "Juliana Barros Lopes"
  }
]
```

Só os chamados abertos e só os de prioridade alta:

```bash
curl -s "http://localhost:3003/api/chamados?status=aberto" -H "Authorization: Bearer $TOKEN"
```

Resposta (200):

```json
[
  {
    "id": 1,
    "status": "aberto",
    "prioridade": "alta",
    "titulo": "Sem internet na sala 12",
    "descricao": "Nenhum computador da sala 12 acessa a internet desde cedo.",
    "solucao": null,
    "solicitante_id": 1,
    "solicitante_nome": "Patrícia Lima Duarte",
    "categoria_id": 1,
    "categoria_nome": "Rede e internet",
    "funcionario_id": 1,
    "funcionario_nome": "Renato Cavalcante Souza",
    "atendido_por": null,
    "atendido_por_nome": null
  },
  {
    "id": 3,
    "status": "aberto",
    "prioridade": "media",
    "titulo": "Impressora com papel enroscado",
    "descricao": "A impressora da biblioteca está com papel enroscado.",
    "solucao": null,
    "solicitante_id": 3,
    "solicitante_nome": "Sônia Matos Ferraz",
    "categoria_id": 3,
    "categoria_nome": "Impressoras",
    "funcionario_id": 2,
    "funcionario_nome": "Juliana Barros Lopes",
    "atendido_por": null,
    "atendido_por_nome": null
  },
  {
    "id": 9,
    "status": "aberto",
    "prioridade": "media",
    "titulo": "Cabo de rede solto",
    "descricao": "O cabo de rede da mesa de atendimento está solto.",
    "solucao": null,
    "solicitante_id": 3,
    "solicitante_nome": "Sônia Matos Ferraz",
    "categoria_id": 1,
    "categoria_nome": "Rede e internet",
    "funcionario_id": 1,
    "funcionario_nome": "Renato Cavalcante Souza",
    "atendido_por": null,
    "atendido_por_nome": null
  },
  {
    "id": 5,
    "status": "aberto",
    "prioridade": "baixa",
    "titulo": "Wi-Fi lento na biblioteca",
    "descricao": "A internet sem fio está lenta no fim da tarde.",
    "solucao": null,
    "solicitante_id": 5,
    "solicitante_nome": "Vera Campos Brandão",
    "categoria_id": 1,
    "categoria_nome": "Rede e internet",
    "funcionario_id": 1,
    "funcionario_nome": "Renato Cavalcante Souza",
    "atendido_por": null,
    "atendido_por_nome": null
  }
]
```

```bash
curl -s "http://localhost:3003/api/chamados?prioridade=alta" -H "Authorization: Bearer $TOKEN"
```

Resposta (200):

```json
[
  {
    "id": 1,
    "status": "aberto",
    "prioridade": "alta",
    "titulo": "Sem internet na sala 12",
    "descricao": "Nenhum computador da sala 12 acessa a internet desde cedo.",
    "solucao": null,
    "solicitante_id": 1,
    "solicitante_nome": "Patrícia Lima Duarte",
    "categoria_id": 1,
    "categoria_nome": "Rede e internet",
    "funcionario_id": 1,
    "funcionario_nome": "Renato Cavalcante Souza",
    "atendido_por": null,
    "atendido_por_nome": null
  },
  {
    "id": 2,
    "status": "em_atendimento",
    "prioridade": "alta",
    "titulo": "Computador não liga",
    "descricao": "O computador da coordenação não liga, nem a luz acende.",
    "solucao": null,
    "solicitante_id": 2,
    "solicitante_nome": "Roberto Alves Cunha",
    "categoria_id": 2,
    "categoria_nome": "Computadores",
    "funcionario_id": 1,
    "funcionario_nome": "Renato Cavalcante Souza",
    "atendido_por": 2,
    "atendido_por_nome": "Juliana Barros Lopes"
  },
  {
    "id": 7,
    "status": "em_atendimento",
    "prioridade": "alta",
    "titulo": "Erro ao lançar notas",
    "descricao": "O sistema mostra erro ao salvar as notas da turma.",
    "solucao": null,
    "solicitante_id": 6,
    "solicitante_nome": "Wagner Pinto Leal",
    "categoria_id": 4,
    "categoria_nome": "Sistemas",
    "funcionario_id": 1,
    "funcionario_nome": "Renato Cavalcante Souza",
    "atendido_por": 2,
    "atendido_por_nome": "Juliana Barros Lopes"
  }
]
```

### Abrir um chamado

```bash
curl -s -X POST http://localhost:3003/api/chamados -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"solicitante_id": 4, "categoria_id": 1, "titulo": "Rede lenta no laboratório", "descricao": "A internet do laboratório está muito lenta.", "prioridade": "media"}'
```

Resposta (201):

```json
{
  "id": 10,
  "status": "aberto",
  "prioridade": "media",
  "titulo": "Rede lenta no laboratório",
  "descricao": "A internet do laboratório está muito lenta.",
  "solucao": null,
  "solicitante_id": 4,
  "solicitante_nome": "Tiago Ribeiro Neves",
  "categoria_id": 1,
  "categoria_nome": "Rede e internet",
  "funcionario_id": 1,
  "funcionario_nome": "Renato Cavalcante Souza",
  "atendido_por": null,
  "atendido_por_nome": null
}
```

A resposta de sucesso (201) mostra o chamado criado, com o `id` 10, `status` `aberto` e `atendido_por` nulo.

**Sem os campos:**

```bash
curl -s -X POST http://localhost:3003/api/chamados -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{}'
```

Resposta (400):

```json
{
  "erro": "Dados inválidos.",
  "detalhes": [
    "O solicitante é obrigatório.",
    "A categoria é obrigatória.",
    "O título é obrigatório.",
    "A descrição é obrigatória.",
    "A prioridade é obrigatória."
  ]
}
```

**Prioridade que não existe:**

```bash
curl -s -X POST http://localhost:3003/api/chamados -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"solicitante_id": 4, "categoria_id": 1, "titulo": "Rede lenta no laboratório", "descricao": "A internet do laboratório está muito lenta.", "prioridade": "urgente"}'
```

Resposta (400):

```json
{
  "erro": "Dados inválidos.",
  "detalhes": [
    "A prioridade deve ser baixa, media ou alta."
  ]
}
```

**Solicitante que não existe:**

```bash
curl -s -X POST http://localhost:3003/api/chamados -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"solicitante_id": 999, "categoria_id": 1, "titulo": "Rede lenta no laboratório", "descricao": "A internet do laboratório está muito lenta.", "prioridade": "media"}'
```

Resposta (400):

```json
{
  "erro": "O solicitante informado não existe."
}
```

### Iniciar o atendimento

```bash
curl -s -X PUT http://localhost:3003/api/chamados/10/atendimento -H "Authorization: Bearer $TOKEN"
```

Resposta (200):

```json
{
  "id": 10,
  "status": "em_atendimento",
  "prioridade": "media",
  "titulo": "Rede lenta no laboratório",
  "descricao": "A internet do laboratório está muito lenta.",
  "solucao": null,
  "solicitante_id": 4,
  "solicitante_nome": "Tiago Ribeiro Neves",
  "categoria_id": 1,
  "categoria_nome": "Rede e internet",
  "funcionario_id": 1,
  "funcionario_nome": "Renato Cavalcante Souza",
  "atendido_por": 1,
  "atendido_por_nome": "Renato Cavalcante Souza"
}
```

O chamado ficou `em_atendimento` e `atendido_por` guarda quem fez o login (o funcionário do token). Iniciar de novo:

```bash
curl -s -X PUT http://localhost:3003/api/chamados/10/atendimento -H "Authorization: Bearer $TOKEN"
```

Resposta (409):

```json
{
  "erro": "Só um chamado aberto pode entrar em atendimento. Este chamado está em atendimento."
}
```

### Resolver

Resolver um chamado que **ainda está aberto** (o 3):

```bash
curl -s -X PUT http://localhost:3003/api/chamados/3/resolucao -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"solucao": "Papel retirado."}'
```

Resposta (409):

```json
{
  "erro": "Só um chamado em atendimento pode ser resolvido. Este chamado está aberto."
}
```

Resolver sem a solução:

```bash
curl -s -X PUT http://localhost:3003/api/chamados/10/resolucao -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{}'
```

Resposta (400):

```json
{
  "erro": "Dados inválidos.",
  "detalhes": [
    "A solução é obrigatória."
  ]
}
```

Resolver com a solução:

```bash
curl -s -X PUT http://localhost:3003/api/chamados/10/resolucao -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"solucao": "Roteador reiniciado e cabo trocado."}'
```

Resposta (200):

```json
{
  "id": 10,
  "status": "resolvido",
  "prioridade": "media",
  "titulo": "Rede lenta no laboratório",
  "descricao": "A internet do laboratório está muito lenta.",
  "solucao": "Roteador reiniciado e cabo trocado.",
  "solicitante_id": 4,
  "solicitante_nome": "Tiago Ribeiro Neves",
  "categoria_id": 1,
  "categoria_nome": "Rede e internet",
  "funcionario_id": 1,
  "funcionario_nome": "Renato Cavalcante Souza",
  "atendido_por": 1,
  "atendido_por_nome": "Renato Cavalcante Souza"
}
```

Um chamado resolvido **não volta**:

```bash
curl -s -X PUT http://localhost:3003/api/chamados/10/atendimento -H "Authorization: Bearer $TOKEN"
```

Resposta (409):

```json
{
  "erro": "Só um chamado aberto pode entrar em atendimento. Este chamado está resolvido."
}
```

### Alterar

Só chamado **aberto** pode ser alterado. Troque todos os campos (aqui, o título e a prioridade mudam; o chamado 3 sobe na lista):

```bash
curl -s -X PUT http://localhost:3003/api/chamados/3 -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"solicitante_id": 3, "categoria_id": 3, "titulo": "Impressora com papel enroscado (urgente)", "descricao": "A impressora da biblioteca está com papel enroscado.", "prioridade": "alta"}'
```

Resposta (200):

```json
{
  "id": 3,
  "status": "aberto",
  "prioridade": "alta",
  "titulo": "Impressora com papel enroscado (urgente)",
  "descricao": "A impressora da biblioteca está com papel enroscado.",
  "solucao": null,
  "solicitante_id": 3,
  "solicitante_nome": "Sônia Matos Ferraz",
  "categoria_id": 3,
  "categoria_nome": "Impressoras",
  "funcionario_id": 2,
  "funcionario_nome": "Juliana Barros Lopes",
  "atendido_por": null,
  "atendido_por_nome": null
}
```

Alterar um chamado em atendimento:

```bash
curl -s -X PUT http://localhost:3003/api/chamados/7 -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"solicitante_id": 4, "categoria_id": 1, "titulo": "Rede lenta no laboratório", "descricao": "A internet do laboratório está muito lenta.", "prioridade": "media"}'
```

Resposta (409):

```json
{
  "erro": "Só um chamado aberto pode ser alterado. Este chamado está em atendimento."
}
```

### Excluir

Só dá para excluir chamado **aberto**:

```bash
curl -s -X DELETE http://localhost:3003/api/chamados/5 -H "Authorization: Bearer $TOKEN"
```

Resposta (204): sem corpo.

Chamado em atendimento:

```bash
curl -s -X DELETE http://localhost:3003/api/chamados/7 -H "Authorization: Bearer $TOKEN"
```

Resposta (409):

```json
{
  "erro": "Só um chamado aberto pode ser excluído. Este chamado está em atendimento."
}
```

Chamado resolvido:

```bash
curl -s -X DELETE http://localhost:3003/api/chamados/10 -H "Authorization: Bearer $TOKEN"
```

Resposta (409):

```json
{
  "erro": "Só um chamado aberto pode ser excluído. Este chamado está resolvido."
}
```

Id que não existe:

```bash
curl -s http://localhost:3003/api/chamados/999 -H "Authorization: Bearer $TOKEN"
```

Resposta (404):

```json
{
  "erro": "Chamado não encontrado."
}
```

### Resumo para o painel

Depois dos exemplos acima (o chamado 5 foi excluído, o 10 foi aberto e resolvido, e o 3 passou para prioridade alta), `urgentes`
conta os chamados de prioridade `alta` que ainda **não** foram resolvidos:

```bash
curl -s http://localhost:3003/api/resumo -H "Authorization: Bearer $TOKEN"
```

Resposta (200):

```json
{
  "solicitantes": 6,
  "categorias": 4,
  "abertos": 3,
  "em_atendimento": 3,
  "resolvidos": 3,
  "urgentes": 4
}
```

| Campo | O que conta |
|---|---|
| `solicitantes` | solicitantes cadastrados |
| `categorias` | categorias cadastradas |
| `abertos` | chamados `aberto` |
| `em_atendimento` | chamados `em_atendimento` |
| `resolvidos` | chamados `resolvido` |
| `urgentes` | chamados de prioridade `alta` que não estão `resolvido` |

## 13. Problemas comuns

| O que aparece | Causa | O que fazer |
|---|---|---|
| `A porta 3003 já está em uso. Feche o outro programa...` ao rodar `npm start` | outra API (ou esta mesma, em outro terminal) está ligada | rode `curl -s http://localhost:3003/api` para saber qual é; feche o outro terminal com Ctrl+C |
| `curl` responde `{"api":"outra-api",...}` | a API errada está ligada nesta porta | pare a outra e ligue esta |
| `curl: (7) Failed to connect` | a API não está ligada | `npm start` na pasta `chamados` |
| `Não foi possível conectar ao MariaDB em 127.0.0.1:3306...` | o MariaDB está desligado | peça ao professor |
| `O MariaDB recusou o usuário "biblioteca" ou a senha...` | senha do `.env` errada | confira `DB_SENHA` com o professor |
| `O usuário "biblioteca" não tem permissão no banco "escola_chamados"...` | o usuário `biblioteca` ainda não recebeu o `GRANT` do `escola_%` | avise o professor (seção 1) |
| `DB_NOME="..." não serve para esta API...` | o `.env` mudou o nome do banco para um que não começa com `escola_` | volte a linha `DB_NOME` do `.env.example` |
| `Token inválido` ou `Sessão expirada` | token errado ou com mais de 8 horas | faça o login de novo |

## 14. Convivendo com a API da biblioteca

| | Biblioteca | Esta API |
|---|---|---|
| Porta | 3000 | **3003** |
| Banco | `biblioteca` | **`escola_chamados`** |
| Quem apaga o banco | `npm run banco` da biblioteca | `npm run banco` desta API |

As duas podem ficar ligadas **ao mesmo tempo**, cada uma em um terminal. O `npm run banco` desta API só mexe no
banco `escola_chamados` (ele recusa qualquer nome que não comece com `escola_`), então **nunca apaga o banco da biblioteca**.
O front-end da equipe usa o endereço `http://localhost:3003/api`.

## 15. Para conferir no laboratório

- O `GRANT` do `escola\_%` para o usuário `biblioteca`, rodado uma vez pelo professor, e o `SHOW GRANTS` da seção 1.
- A porta 3003 livre nas máquinas dos alunos.
- O `npm install` e o `npm run banco` numa máquina de aluno, sem `sudo`.
- A extensão REST Client com a internet da escola.

## 16. Como a API é organizada

```text
chamados/
  banco/chamados.sql      cria o banco escola_chamados e os dados de exemplo
  scripts/                  npm run banco
  src/
    servidor.js             liga a API
    app.js                  monta as rotas
    rotas/                  uma rota por assunto (login, solicitantes, categorias, chamados, resumo)
    middlewares/            confere o token e formata os erros
  testes/                   os testes automáticos (npm test)
  contrato-base/            o contrato de tela e as regras para a IA
  requisicoes.http          requisições de exemplo
```

Esta API é **gerada** de uma descrição (a mesma fonte gera o banco, as rotas, os testes e o contrato-base), mas o
código que sai dela é de leitura normal: cada rota está num arquivo próprio, com comentários.
