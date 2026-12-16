# API da Reserva de Laboratórios

API pronta para o **projeto das equipes** da disciplina **Laboratório de Software**. Ela guarda os dados
de «Reservas de Laboratórios» (laboratórios, turmas, reservas) e responde em JSON.

Na disciplina, **ninguém escreve back-end**: a API já vem pronta. O trabalho da equipe é fazer as telas
em React que conversam com ela.

- Feita com Node.js, Express e MariaDB. É da **mesma família** da API da biblioteca (mesmo jeito de logar,
  de enviar o token e de mostrar erros), com outro assunto e **outra porta (3001)**.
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
10. [Laboratórios](#10-laboratórios)
11. [Turmas](#11-turmas)
12. [Reservas](#12-reservas)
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
não como "qualquer letra". Assim a permissão vale só para bancos `escola_...` (como `escola_reservas` e o `escola_reservas_teste` do
`npm test`) e **nunca** para o `biblioteca`. Para conferir:

```bash
sudo mariadb -e "SHOW GRANTS FOR 'biblioteca'@'localhost'"
```

A saída deve ter uma linha com `` `escola\_%`.* `` (e a de `` `biblioteca%`.* ``). Se o usuário `biblioteca` ainda não
existe nesta máquina, crie primeiro como está no README da API da biblioteca.

> **Conferir no laboratório:** rode o `GRANT` e o `SHOW GRANTS` numa máquina de aluno, e confirme que o aluno
> consegue rodar `npm run banco` desta API sem `sudo`.

## 2. Primeira vez: deixando a API rodando

Abra o terminal na pasta `reserva-de-laboratorios` (no VS Code: menu *Terminal > New Terminal*).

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

**Passo 3.** Crie o banco **escola_reservas** com os dados de exemplo:

```bash
npm run banco
```

Deve aparecer:

```text
> api-reserva-de-laboratorios@1.0.0 banco
> node scripts/recriar-banco.js

Recriando o banco "escola_reservas" em 127.0.0.1:3306...
Pronto! 2 funcionários, 4 laboratórios, 6 turmas e 9 reservas.
```

**Passo 4.** Ligue a API:

```bash
npm start
```

Deve aparecer:

```text
> api-reserva-de-laboratorios@1.0.0 start
> node src/servidor.js

API da Reserva de Laboratórios rodando em http://localhost:3001
Para parar, aperte Ctrl+C neste terminal.
```

Deixe esse terminal aberto. Em **outro** terminal, confira que é a API certa:

```bash
curl -s http://localhost:3001/api
```

Resposta (200):

```json
{
  "api": "reserva-de-laboratorios",
  "titulo": "Reserva de Laboratórios",
  "porta": 3001
}
```

A resposta precisa mostrar o `api` e a `porta` desta API.

## 3. Usuário de exemplo

| E-mail | Senha |
|---|---|
| `coordenacao@exemplo.com` | `reservas123` |

O outro funcionário de exemplo (`ricardo.neto@exemplo.com`) usa a mesma senha. A senha é **só para uso local**; no banco ela
fica guardada com hash (bcrypt).

## 4. Os três comandos

| Comando | O que faz |
|---|---|
| `npm start` | liga a API em `http://localhost:3001` |
| `npm run banco` | **apaga** o banco `escola_reservas` e cria de novo, com os dados de exemplo (não mexe em nenhum outro banco) |
| `npm test` | roda os testes automáticos (usa outro banco, `escola_reservas_teste`, e não mexe no seu) |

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
curl -s -X POST http://localhost:3001/api/login -H "Content-Type: application/json" -d '{"email": "coordenacao@exemplo.com", "senha": "reservas123"}'
```

Resposta (200):

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwiaWF0IjoxNzk2NjAwMDAwLCJleHAiOjE3OTY2Mjg4MDB9.exemplo-de-assinatura-do-token",
  "funcionario": {
    "id": 1,
    "nome": "Helena Prado Matos",
    "email": "coordenacao@exemplo.com",
    "cargo": "Coordenadora de laboratórios"
  }
}
```

Copie o token (o texto grande entre aspas, sem as aspas) e guarde numa variável do terminal:

```bash
TOKEN="cole-aqui-o-token"
```

Os outros exemplos usam `$TOKEN`. A variável vale só naquele terminal.

## 6. Regras que valem para todas as rotas

- Endereço base: `http://localhost:3001/api`.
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
curl -s http://localhost:3001/api/reservas
```

Resposta (401):

```json
{
  "erro": "Token não enviado. Faça login e envie o cabeçalho Authorization: Bearer <token>."
}
```

## 7. Qual API está respondendo?

`GET /api` **não precisa de token** e diz qual API está ligada naquela porta. Serve para descobrir se você ligou
a API certa (por exemplo, se a porta 3001 está com a API da biblioteca ou de outra equipe):

```bash
curl -s http://localhost:3001/api
```

Resposta (200):

```json
{
  "api": "reserva-de-laboratorios",
  "titulo": "Reserva de Laboratórios",
  "porta": 3001
}
```

## 8. Login e perfil

| Método | Rota | O que faz |
|---|---|---|
| POST | `/api/login` | confere e-mail e senha e devolve o token |
| GET | `/api/perfil` | dados de quem está logado |

Senha errada:

```bash
curl -s -X POST http://localhost:3001/api/login -H "Content-Type: application/json" -d '{"email": "coordenacao@exemplo.com", "senha": "errada"}'
```

Resposta (401):

```json
{
  "erro": "E-mail ou senha incorretos."
}
```

Sem e-mail e sem senha:

```bash
curl -s -X POST http://localhost:3001/api/login -H "Content-Type: application/json" -d '{}'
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
curl -s http://localhost:3001/api/perfil -H "Authorization: Bearer $TOKEN"
```

Resposta (200):

```json
{
  "id": 1,
  "nome": "Helena Prado Matos",
  "email": "coordenacao@exemplo.com",
  "cargo": "Coordenadora de laboratórios"
}
```

## 9. Resumo para o painel

`GET /api/resumo` devolve só números, para os cartões do painel. A resposta completa está no
[fim da seção 12](#12-reservas), porque os números dependem do que foi
cadastrado e excluído antes.

## 10. Laboratórios

| Método | Rota | O que faz |
|---|---|---|
| GET | `/api/laboratorios` | lista em ordem de nome; aceita `?busca=` (nome ou localizacao) |
| GET | `/api/laboratorios/:id` | um laboratório |
| POST | `/api/laboratorios` | cadastra |
| PUT | `/api/laboratorios/:id` | altera |
| DELETE | `/api/laboratorios/:id` | exclui |

Campos:

| Campo | Tipo | Regra |
|---|---|---|
| `nome` | texto | obrigatório, até 60 caracteres, não pode repetir |
| `localizacao` | texto | obrigatório, até 60 caracteres |
| `capacidade` | número inteiro | obrigatório, de 1 a 100 |

### Listar

```bash
curl -s http://localhost:3001/api/laboratorios -H "Authorization: Bearer $TOKEN"
```

Resposta (200), só os 2 primeiros de 4:

```json
[
  {
    "id": 4,
    "nome": "Laboratório de Ciências",
    "localizacao": "Bloco C, 1º andar",
    "capacidade": 24
  },
  {
    "id": 1,
    "nome": "Laboratório de Informática 1",
    "localizacao": "Bloco A, térreo",
    "capacidade": 35
  }
]
```

Procurar:

```bash
curl -s "http://localhost:3001/api/laboratorios?busca=Redes" -H "Authorization: Bearer $TOKEN"
```

Resposta (200):

```json
[
  {
    "id": 3,
    "nome": "Laboratório de Redes",
    "localizacao": "Bloco B, térreo",
    "capacidade": 20
  }
]
```

> Quando o endereço tem `?`, coloque o endereço entre aspas.

### Buscar um laboratório

```bash
curl -s http://localhost:3001/api/laboratorios/1 -H "Authorization: Bearer $TOKEN"
```

Resposta (200):

```json
{
  "id": 1,
  "nome": "Laboratório de Informática 1",
  "localizacao": "Bloco A, térreo",
  "capacidade": 35
}
```

Id que não existe:

```bash
curl -s http://localhost:3001/api/laboratorios/999 -H "Authorization: Bearer $TOKEN"
```

Resposta (404):

```json
{
  "erro": "Laboratório não encontrado."
}
```

### Cadastrar

```bash
curl -s -X POST http://localhost:3001/api/laboratorios -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"nome": "Laboratório de Robótica", "localizacao": "Bloco B, 1º andar", "capacidade": 28}'
```

Resposta (201):

```json
{
  "id": 5,
  "nome": "Laboratório de Robótica",
  "localizacao": "Bloco B, 1º andar",
  "capacidade": 28
}
```

Repetindo o nome de um laboratório que já existe:

```bash
curl -s -X POST http://localhost:3001/api/laboratorios -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"nome": "Laboratório de Redes", "localizacao": "Bloco B, 1º andar", "capacidade": 28}'
```

Resposta (409):

```json
{
  "erro": "Já existe um laboratório com este nome."
}
```

Sem os campos:

```bash
curl -s -X POST http://localhost:3001/api/laboratorios -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{}'
```

Resposta (400):

```json
{
  "erro": "Dados inválidos.",
  "detalhes": [
    "O nome é obrigatório.",
    "A localização é obrigatória.",
    "A capacidade é obrigatória."
  ]
}
```

### Alterar

Troque todos os campos (no cadastro acima o id novo foi o 5):

```bash
curl -s -X PUT http://localhost:3001/api/laboratorios/5 -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"nome": "Laboratório de Robótica", "localizacao": "Bloco B, 1º andar", "capacidade": 30}'
```

Resposta (200):

```json
{
  "id": 5,
  "nome": "Laboratório de Robótica",
  "localizacao": "Bloco B, 1º andar",
  "capacidade": 30
}
```

### Excluir

```bash
curl -s -X DELETE http://localhost:3001/api/laboratorios/5 -H "Authorization: Bearer $TOKEN"
```

Resposta (204): sem corpo.

Excluir um laboratório que já tem reservas (regra: não pode):

```bash
curl -s -X DELETE http://localhost:3001/api/laboratorios/1 -H "Authorization: Bearer $TOKEN"
```

Resposta (409):

```json
{
  "erro": "Este laboratório tem reservas registradas e não pode ser excluído."
}
```

## 11. Turmas

| Método | Rota | O que faz |
|---|---|---|
| GET | `/api/turmas` | lista em ordem de nome; aceita `?busca=` (nome ou curso) |
| GET | `/api/turmas/:id` | uma turma |
| POST | `/api/turmas` | cadastra |
| PUT | `/api/turmas/:id` | altera |
| DELETE | `/api/turmas/:id` | exclui |

Campos:

| Campo | Tipo | Regra |
|---|---|---|
| `nome` | texto | obrigatório, até 60 caracteres, não pode repetir |
| `curso` | texto | obrigatório, até 60 caracteres |
| `quantidade_alunos` | número inteiro | obrigatório, de 1 a 60 |

### Listar

```bash
curl -s http://localhost:3001/api/turmas -H "Authorization: Bearer $TOKEN"
```

Resposta (200), só os 2 primeiros de 6:

```json
[
  {
    "id": 4,
    "nome": "1º Enfermagem A",
    "curso": "Enfermagem",
    "quantidade_alunos": 30
  },
  {
    "id": 1,
    "nome": "1º Informática A",
    "curso": "Informática",
    "quantidade_alunos": 32
  }
]
```

Procurar:

```bash
curl -s "http://localhost:3001/api/turmas?busca=Enfermagem" -H "Authorization: Bearer $TOKEN"
```

Resposta (200):

```json
[
  {
    "id": 4,
    "nome": "1º Enfermagem A",
    "curso": "Enfermagem",
    "quantidade_alunos": 30
  }
]
```

> Quando o endereço tem `?`, coloque o endereço entre aspas.

### Buscar uma turma

```bash
curl -s http://localhost:3001/api/turmas/1 -H "Authorization: Bearer $TOKEN"
```

Resposta (200):

```json
{
  "id": 1,
  "nome": "1º Informática A",
  "curso": "Informática",
  "quantidade_alunos": 32
}
```

Id que não existe:

```bash
curl -s http://localhost:3001/api/turmas/999 -H "Authorization: Bearer $TOKEN"
```

Resposta (404):

```json
{
  "erro": "Turma não encontrada."
}
```

### Cadastrar

```bash
curl -s -X POST http://localhost:3001/api/turmas -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"nome": "3º Administração A", "curso": "Administração", "quantidade_alunos": 26}'
```

Resposta (201):

```json
{
  "id": 7,
  "nome": "3º Administração A",
  "curso": "Administração",
  "quantidade_alunos": 26
}
```

Repetindo o nome de uma turma que já existe:

```bash
curl -s -X POST http://localhost:3001/api/turmas -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"nome": "1º Informática A", "curso": "Administração", "quantidade_alunos": 26}'
```

Resposta (409):

```json
{
  "erro": "Já existe uma turma com este nome."
}
```

Sem os campos:

```bash
curl -s -X POST http://localhost:3001/api/turmas -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{}'
```

Resposta (400):

```json
{
  "erro": "Dados inválidos.",
  "detalhes": [
    "O nome é obrigatório.",
    "O curso é obrigatório.",
    "A quantidade de alunos é obrigatória."
  ]
}
```

### Alterar

Troque todos os campos (no cadastro acima o id novo foi o 7):

```bash
curl -s -X PUT http://localhost:3001/api/turmas/7 -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"nome": "3º Administração A", "curso": "Administração", "quantidade_alunos": 28}'
```

Resposta (200):

```json
{
  "id": 7,
  "nome": "3º Administração A",
  "curso": "Administração",
  "quantidade_alunos": 28
}
```

### Excluir

```bash
curl -s -X DELETE http://localhost:3001/api/turmas/7 -H "Authorization: Bearer $TOKEN"
```

Resposta (204): sem corpo.

Excluir uma turma que já tem reservas (regra: não pode):

```bash
curl -s -X DELETE http://localhost:3001/api/turmas/2 -H "Authorization: Bearer $TOKEN"
```

Resposta (409):

```json
{
  "erro": "Esta turma tem reservas registradas e não pode ser excluída."
}
```

## 12. Reservas

É aqui que está a **regra de negócio** da API: uma reserva só é aceita se o horário e a capacidade permitirem.

| Método | Rota | O que faz |
|---|---|---|
| GET | `/api/reservas` | lista por data e hora; aceita `?data=`, `?laboratorio_id=`, `?turma_id=` e `?status=` |
| GET | `/api/reservas/:id` | uma reserva |
| POST | `/api/reservas` | reserva um laboratório para uma turma |
| PUT | `/api/reservas/:id` | altera uma reserva que ainda está ativa |
| PUT | `/api/reservas/:id/cancelamento` | cancela (o horário volta a ficar livre) |
| DELETE | `/api/reservas/:id` | exclui uma reserva que **já foi cancelada** |

Campos:

| Campo | Tipo | Regra |
|---|---|---|
| `laboratorio_id` | número inteiro | obrigatório, o id de um laboratório que existe |
| `turma_id` | número inteiro | obrigatório, o id de uma turma que existe |
| `data` | texto `AAAA-MM-DD` | obrigatória, de hoje em diante |
| `hora_inicio` | texto `HH:MM` | obrigatória, a partir das 07:00 |
| `hora_fim` | texto `HH:MM` | obrigatória, depois do início e até as 22:00 |
| `finalidade` | texto | obrigatória, até 100 caracteres |

A resposta traz também `id`, `status` (`reservada` ou `cancelada`), o nome do laboratório e da turma e o funcionário
que registrou.

### As regras, na ordem em que a API confere

1. Os campos precisam estar certos (400, com a lista `detalhes`).
2. O horário precisa estar dentro do funcionamento, **das 07:00 às 22:00**, e o término precisa ser **depois** do início (400).
3. A data não pode ser anterior a hoje (400). **Limite conhecido:** a API só confere o **dia**, não a hora. Uma reserva para **hoje** em um horário que **já passou** (por exemplo, às 08:00, quando já são 15:00) é **aceita** (201). É assim de propósito neste projeto: não corrija na tela e não conte como defeito.
4. O laboratório e a turma precisam existir (400).
5. **Capacidade:** a turma precisa caber no laboratório. Turma com mais alunos do que a capacidade é recusada (409).
6. **Conflito de horário:** o laboratório não pode ter outra reserva **ativa** que se sobreponha. Terminar às 10:00
   e começar às 10:00 **não** é conflito. Reserva cancelada não ocupa horário (409).

### Listar

```bash
curl -s http://localhost:3001/api/reservas -H "Authorization: Bearer $TOKEN"
```

Resposta (200), só os 2 primeiros de 9:

```json
[
  {
    "id": 9,
    "status": "reservada",
    "laboratorio_id": 1,
    "laboratorio_nome": "Laboratório de Informática 1",
    "turma_id": 3,
    "turma_nome": "3º Informática A",
    "funcionario_id": 1,
    "funcionario_nome": "Helena Prado Matos",
    "data": "2026-12-13",
    "hora_inicio": "14:00",
    "hora_fim": "16:00",
    "finalidade": "Revisão para a prova"
  },
  {
    "id": 1,
    "status": "reservada",
    "laboratorio_id": 1,
    "laboratorio_nome": "Laboratório de Informática 1",
    "turma_id": 2,
    "turma_nome": "2º Informática A",
    "funcionario_id": 1,
    "funcionario_nome": "Helena Prado Matos",
    "data": "2026-12-16",
    "hora_inicio": "08:00",
    "hora_fim": "10:00",
    "finalidade": "Aula de programação"
  }
]
```

Filtros:

```bash
curl -s "http://localhost:3001/api/reservas?laboratorio_id=3" -H "Authorization: Bearer $TOKEN"
```

Resposta (200):

```json
[
  {
    "id": 5,
    "status": "reservada",
    "laboratorio_id": 3,
    "laboratorio_nome": "Laboratório de Redes",
    "turma_id": 6,
    "turma_nome": "3º Redes A",
    "funcionario_id": 2,
    "funcionario_nome": "Ricardo Alves Neto",
    "data": "2026-12-18",
    "hora_inicio": "13:00",
    "hora_fim": "15:00",
    "finalidade": "Montagem de cabos"
  }
]
```

```bash
curl -s "http://localhost:3001/api/reservas?status=cancelada" -H "Authorization: Bearer $TOKEN"
```

Resposta (200):

```json
[
  {
    "id": 7,
    "status": "cancelada",
    "laboratorio_id": 4,
    "laboratorio_nome": "Laboratório de Ciências",
    "turma_id": 3,
    "turma_nome": "3º Informática A",
    "funcionario_id": 2,
    "funcionario_nome": "Ricardo Alves Neto",
    "data": "2026-12-20",
    "hora_inicio": "08:00",
    "hora_fim": "10:00",
    "finalidade": "Aula cancelada pela coordenação"
  }
]
```

### Reservar

```bash
curl -s -X POST http://localhost:3001/api/reservas -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"laboratorio_id": 3, "turma_id": 6, "data": "2099-03-10", "hora_inicio": "10:00", "hora_fim": "12:00", "finalidade": "Aula de teste"}'
```

Resposta (201):

```json
{
  "id": 10,
  "status": "reservada",
  "laboratorio_id": 3,
  "laboratorio_nome": "Laboratório de Redes",
  "turma_id": 6,
  "turma_nome": "3º Redes A",
  "funcionario_id": 1,
  "funcionario_nome": "Helena Prado Matos",
  "data": "2099-03-10",
  "hora_inicio": "10:00",
  "hora_fim": "12:00",
  "finalidade": "Aula de teste"
}
```

A resposta de sucesso (201) mostra a reserva criada, com o `id` 10.

**Conflito de horário.** O mesmo laboratório, no mesmo horário:

```bash
curl -s -X POST http://localhost:3001/api/reservas -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"laboratorio_id": 3, "turma_id": 6, "data": "2099-03-10", "hora_inicio": "11:00", "hora_fim": "13:00", "finalidade": "Outra aula"}'
```

Resposta (409):

```json
{
  "erro": "O laboratório \"Laboratório de Redes\" já está reservado em 2099-03-10 das 10:00 às 12:00 (turma \"3º Redes A\")."
}
```

**Limite do conflito.** Começar exatamente quando a outra reserva termina é permitido:

```bash
curl -s -X POST http://localhost:3001/api/reservas -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"laboratorio_id": 3, "turma_id": 6, "data": "2099-03-10", "hora_inicio": "12:00", "hora_fim": "13:00", "finalidade": "Logo depois"}'
```

Resposta (201):

```json
{
  "id": 11,
  "status": "reservada",
  "laboratorio_id": 3,
  "laboratorio_nome": "Laboratório de Redes",
  "turma_id": 6,
  "turma_nome": "3º Redes A",
  "funcionario_id": 1,
  "funcionario_nome": "Helena Prado Matos",
  "data": "2099-03-10",
  "hora_inicio": "12:00",
  "hora_fim": "13:00",
  "finalidade": "Logo depois"
}
```

**Capacidade.** Uma turma com 32 alunos num laboratório que comporta 20:

```bash
curl -s -X POST http://localhost:3001/api/reservas -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"laboratorio_id": 3, "turma_id": 1, "data": "2099-03-11", "hora_inicio": "10:00", "hora_fim": "12:00", "finalidade": "Turma grande"}'
```

Resposta (409):

```json
{
  "erro": "A turma \"1º Informática A\" tem 32 alunos e o laboratório \"Laboratório de Redes\" comporta 20."
}
```

**Fora do funcionamento** (antes das 07:00):

```bash
curl -s -X POST http://localhost:3001/api/reservas -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"laboratorio_id": 3, "turma_id": 6, "data": "2099-03-11", "hora_inicio": "06:30", "hora_fim": "08:00", "finalidade": "Cedo demais"}'
```

Resposta (400):

```json
{
  "erro": "Dados inválidos.",
  "detalhes": [
    "O laboratório funciona das 07:00 às 22:00."
  ]
}
```

**Sem os campos:**

```bash
curl -s -X POST http://localhost:3001/api/reservas -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{}'
```

Resposta (400):

```json
{
  "erro": "Dados inválidos.",
  "detalhes": [
    "O laboratório é obrigatório.",
    "A turma é obrigatória.",
    "A data é obrigatória.",
    "A hora de início é obrigatória.",
    "A hora de término é obrigatória.",
    "A finalidade é obrigatória."
  ]
}
```

### Alterar

Troque todos os campos (aqui, só a finalidade muda):

```bash
curl -s -X PUT http://localhost:3001/api/reservas/10 -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"laboratorio_id": 3, "turma_id": 6, "data": "2099-03-10", "hora_inicio": "10:00", "hora_fim": "12:00", "finalidade": "Aula de teste (alterada)"}'
```

Resposta (200):

```json
{
  "id": 10,
  "status": "reservada",
  "laboratorio_id": 3,
  "laboratorio_nome": "Laboratório de Redes",
  "turma_id": 6,
  "turma_nome": "3º Redes A",
  "funcionario_id": 1,
  "funcionario_nome": "Helena Prado Matos",
  "data": "2099-03-10",
  "hora_inicio": "10:00",
  "hora_fim": "12:00",
  "finalidade": "Aula de teste (alterada)"
}
```

### Cancelar

```bash
curl -s -X PUT http://localhost:3001/api/reservas/10/cancelamento -H "Authorization: Bearer $TOKEN"
```

Resposta (200):

```json
{
  "id": 10,
  "status": "cancelada",
  "laboratorio_id": 3,
  "laboratorio_nome": "Laboratório de Redes",
  "turma_id": 6,
  "turma_nome": "3º Redes A",
  "funcionario_id": 1,
  "funcionario_nome": "Helena Prado Matos",
  "data": "2099-03-10",
  "hora_inicio": "10:00",
  "hora_fim": "12:00",
  "finalidade": "Aula de teste (alterada)"
}
```

Cancelar de novo:

```bash
curl -s -X PUT http://localhost:3001/api/reservas/10/cancelamento -H "Authorization: Bearer $TOKEN"
```

Resposta (409):

```json
{
  "erro": "Esta reserva já foi cancelada."
}
```

Depois de cancelada, a reserva **não ocupa** mais o horário: o horário das 11:00 às 12:00, que antes dava conflito,
agora é aceito (id 12):

```bash
curl -s -X POST http://localhost:3001/api/reservas -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"laboratorio_id": 3, "turma_id": 6, "data": "2099-03-10", "hora_inicio": "11:00", "hora_fim": "12:00", "finalidade": "Outra aula"}'
```

Resposta (201):

```json
{
  "id": 12,
  "status": "reservada",
  "laboratorio_id": 3,
  "laboratorio_nome": "Laboratório de Redes",
  "turma_id": 6,
  "turma_nome": "3º Redes A",
  "funcionario_id": 1,
  "funcionario_nome": "Helena Prado Matos",
  "data": "2099-03-10",
  "hora_inicio": "11:00",
  "hora_fim": "12:00",
  "finalidade": "Outra aula"
}
```

### Excluir

Só dá para excluir reserva **cancelada**:

```bash
curl -s -X DELETE http://localhost:3001/api/reservas/10 -H "Authorization: Bearer $TOKEN"
```

Resposta (204): sem corpo.

Reserva que ainda está ativa:

```bash
curl -s -X DELETE http://localhost:3001/api/reservas/1 -H "Authorization: Bearer $TOKEN"
```

Resposta (409):

```json
{
  "erro": "Esta reserva está ativa. Cancele a reserva antes de excluir."
}
```

Id que não existe:

```bash
curl -s http://localhost:3001/api/reservas/999 -H "Authorization: Bearer $TOKEN"
```

Resposta (404):

```json
{
  "erro": "Reserva não encontrada."
}
```

### Resumo para o painel

A reserva 10 foi excluída, mas as reservas 11 e 12 (de 2099) continuam ativas. Por isso `ativas` é as reservas
de exemplo mais essas duas:

```bash
curl -s http://localhost:3001/api/resumo -H "Authorization: Bearer $TOKEN"
```

Resposta (200):

```json
{
  "laboratorios": 4,
  "turmas": 6,
  "ativas": 9,
  "hoje": 3,
  "proximos_7_dias": 4,
  "canceladas": 1
}
```

| Campo | O que conta |
|---|---|
| `laboratorios` | laboratórios cadastrados |
| `turmas` | turmas cadastradas |
| `ativas` | reservas ativas de hoje em diante |
| `hoje` | reservas ativas de hoje |
| `proximos_7_dias` | reservas ativas de amanhã até daqui a 7 dias |
| `canceladas` | reservas canceladas |


## 13. Problemas comuns

| O que aparece | Causa | O que fazer |
|---|---|---|
| `A porta 3001 já está em uso. Feche o outro programa...` ao rodar `npm start` | outra API (ou esta mesma, em outro terminal) está ligada | rode `curl -s http://localhost:3001/api` para saber qual é; feche o outro terminal com Ctrl+C |
| `curl` responde `{"api":"outra-api",...}` | a API errada está ligada nesta porta | pare a outra e ligue esta |
| `curl: (7) Failed to connect` | a API não está ligada | `npm start` na pasta `reserva-de-laboratorios` |
| `Não foi possível conectar ao MariaDB em 127.0.0.1:3306...` | o MariaDB está desligado | peça ao professor |
| `O MariaDB recusou o usuário "biblioteca" ou a senha...` | senha do `.env` errada | confira `DB_SENHA` com o professor |
| `O usuário "biblioteca" não tem permissão no banco "escola_reservas"...` | o usuário `biblioteca` ainda não recebeu o `GRANT` do `escola_%` | avise o professor (seção 1) |
| `DB_NOME="..." não serve para esta API...` | o `.env` mudou o nome do banco para um que não começa com `escola_` | volte a linha `DB_NOME` do `.env.example` |
| `Token inválido` ou `Sessão expirada` | token errado ou com mais de 8 horas | faça o login de novo |

## 14. Convivendo com a API da biblioteca

| | Biblioteca | Esta API |
|---|---|---|
| Porta | 3000 | **3001** |
| Banco | `biblioteca` | **`escola_reservas`** |
| Quem apaga o banco | `npm run banco` da biblioteca | `npm run banco` desta API |

As duas podem ficar ligadas **ao mesmo tempo**, cada uma em um terminal. O `npm run banco` desta API só mexe no
banco `escola_reservas` (ele recusa qualquer nome que não comece com `escola_`), então **nunca apaga o banco da biblioteca**.
O front-end da equipe usa o endereço `http://localhost:3001/api`.

## 15. Para conferir no laboratório

- O `GRANT` do `escola\_%` para o usuário `biblioteca`, rodado uma vez pelo professor, e o `SHOW GRANTS` da seção 1.
- A porta 3001 livre nas máquinas dos alunos.
- O `npm install` e o `npm run banco` numa máquina de aluno, sem `sudo`.
- A extensão REST Client com a internet da escola.

## 16. Como a API é organizada

```text
reserva-de-laboratorios/
  banco/reserva-de-laboratorios.sql      cria o banco escola_reservas e os dados de exemplo
  scripts/                  npm run banco
  src/
    servidor.js             liga a API
    app.js                  monta as rotas
    rotas/                  uma rota por assunto (login, laboratorios, turmas, reservas, resumo)
    middlewares/            confere o token e formata os erros
  testes/                   os testes automáticos (npm test)
  contrato-base/            o contrato de tela e as regras para a IA
  requisicoes.http          requisições de exemplo
```

Esta API é **gerada** de uma descrição (a mesma fonte gera o banco, as rotas, os testes e o contrato-base), mas o
código que sai dela é de leitura normal: cada rota está num arquivo próprio, com comentários.
