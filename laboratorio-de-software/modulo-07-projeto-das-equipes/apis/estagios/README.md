# API dos Estágios

API pronta para o **projeto das equipes** da disciplina **Laboratório de Software**. Ela guarda os dados
de «Estágios» (alunos, empresas, vagas, candidaturas) e responde em JSON.

Na disciplina, **ninguém escreve back-end**: a API já vem pronta. O trabalho da equipe é fazer as telas
em React que conversam com ela.

- Feita com Node.js, Express e MariaDB. É da **mesma família** da API da biblioteca (mesmo jeito de logar,
  de enviar o token e de mostrar erros), com outro assunto e **outra porta (3002)**.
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
10. [Alunos](#10-alunos)
11. [Empresas](#11-empresas)
12. [Vagas](#12-vagas)
13. [Candidaturas](#13-candidaturas)
14. [Problemas comuns](#14-problemas-comuns)
15. [Convivendo com a API da biblioteca](#15-convivendo-com-a-api-da-biblioteca)
16. [Para conferir no laboratório](#16-para-conferir-no-laboratório)
17. [Como a API é organizada](#17-como-a-api-é-organizada)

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
não como "qualquer letra". Assim a permissão vale só para bancos `escola_...` (como `escola_estagios` e o `escola_estagios_teste` do
`npm test`) e **nunca** para o `biblioteca`. Para conferir:

```bash
sudo mariadb -e "SHOW GRANTS FOR 'biblioteca'@'localhost'"
```

A saída deve ter uma linha com `` `escola\_%`.* `` (e a de `` `biblioteca%`.* ``). Se o usuário `biblioteca` ainda não
existe nesta máquina, crie primeiro como está no README da API da biblioteca.

> **Conferir no laboratório:** rode o `GRANT` e o `SHOW GRANTS` numa máquina de aluno, e confirme que o aluno
> consegue rodar `npm run banco` desta API sem `sudo`.

## 2. Primeira vez: deixando a API rodando

Abra o terminal na pasta `estagios` (no VS Code: menu *Terminal > New Terminal*).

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

**Passo 3.** Crie o banco **escola_estagios** com os dados de exemplo:

```bash
npm run banco
```

Deve aparecer:

```text
> api-estagios@1.0.0 banco
> node scripts/recriar-banco.js

Recriando o banco "escola_estagios" em 127.0.0.1:3306...
Pronto! 2 funcionários, 6 alunos, 4 empresas, 6 vagas e 9 candidaturas.
```

**Passo 4.** Ligue a API:

```bash
npm start
```

Deve aparecer:

```text
> api-estagios@1.0.0 start
> node src/servidor.js

API dos Estágios rodando em http://localhost:3002
Para parar, aperte Ctrl+C neste terminal.
```

Deixe esse terminal aberto. Em **outro** terminal, confira que é a API certa:

```bash
curl -s http://localhost:3002/api
```

Resposta (200):

```json
{
  "api": "estagios",
  "titulo": "Estágios",
  "porta": 3002
}
```

A resposta precisa mostrar o `api` e a `porta` desta API.

## 3. Usuário de exemplo

| E-mail | Senha |
|---|---|
| `estagios@exemplo.com` | `estagios123` |

O outro funcionário de exemplo (`priscila.dias@exemplo.com`) usa a mesma senha. A senha é **só para uso local**; no banco ela
fica guardada com hash (bcrypt).

## 4. Os três comandos

| Comando | O que faz |
|---|---|
| `npm start` | liga a API em `http://localhost:3002` |
| `npm run banco` | **apaga** o banco `escola_estagios` e cria de novo, com os dados de exemplo (não mexe em nenhum outro banco) |
| `npm test` | roda os testes automáticos (usa outro banco, `escola_estagios_teste`, e não mexe no seu) |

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
curl -s -X POST http://localhost:3002/api/login -H "Content-Type: application/json" -d '{"email": "estagios@exemplo.com", "senha": "estagios123"}'
```

Resposta (200):

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwiaWF0IjoxNzk2NjAwMDAwLCJleHAiOjE3OTY2Mjg4MDB9.exemplo-de-assinatura-do-token",
  "funcionario": {
    "id": 1,
    "nome": "Marcos Teixeira Lima",
    "email": "estagios@exemplo.com",
    "cargo": "Coordenador de estágios"
  }
}
```

Copie o token (o texto grande entre aspas, sem as aspas) e guarde numa variável do terminal:

```bash
TOKEN="cole-aqui-o-token"
```

Os outros exemplos usam `$TOKEN`. A variável vale só naquele terminal.

## 6. Regras que valem para todas as rotas

- Endereço base: `http://localhost:3002/api`.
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
curl -s http://localhost:3002/api/candidaturas
```

Resposta (401):

```json
{
  "erro": "Token não enviado. Faça login e envie o cabeçalho Authorization: Bearer <token>."
}
```

## 7. Qual API está respondendo?

`GET /api` **não precisa de token** e diz qual API está ligada naquela porta. Serve para descobrir se você ligou
a API certa (por exemplo, se a porta 3002 está com a API da biblioteca ou de outra equipe):

```bash
curl -s http://localhost:3002/api
```

Resposta (200):

```json
{
  "api": "estagios",
  "titulo": "Estágios",
  "porta": 3002
}
```

## 8. Login e perfil

| Método | Rota | O que faz |
|---|---|---|
| POST | `/api/login` | confere e-mail e senha e devolve o token |
| GET | `/api/perfil` | dados de quem está logado |

Senha errada:

```bash
curl -s -X POST http://localhost:3002/api/login -H "Content-Type: application/json" -d '{"email": "estagios@exemplo.com", "senha": "errada"}'
```

Resposta (401):

```json
{
  "erro": "E-mail ou senha incorretos."
}
```

Sem e-mail e sem senha:

```bash
curl -s -X POST http://localhost:3002/api/login -H "Content-Type: application/json" -d '{}'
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
curl -s http://localhost:3002/api/perfil -H "Authorization: Bearer $TOKEN"
```

Resposta (200):

```json
{
  "id": 1,
  "nome": "Marcos Teixeira Lima",
  "email": "estagios@exemplo.com",
  "cargo": "Coordenador de estágios"
}
```

## 9. Resumo para o painel

`GET /api/resumo` devolve só números, para os cartões do painel. A resposta completa está no
[fim da seção 13](#13-candidaturas), porque os números dependem do que foi
cadastrado e excluído antes.

## 10. Alunos

| Método | Rota | O que faz |
|---|---|---|
| GET | `/api/alunos` | lista em ordem de nome; aceita `?busca=` (nome ou matricula) |
| GET | `/api/alunos/:id` | um aluno |
| POST | `/api/alunos` | cadastra |
| PUT | `/api/alunos/:id` | altera |
| DELETE | `/api/alunos/:id` | exclui |

Campos:

| Campo | Tipo | Regra |
|---|---|---|
| `nome` | texto | obrigatório, até 100 caracteres |
| `matricula` | texto | obrigatório, até 20 caracteres, não pode repetir |
| `curso` | texto | obrigatório, até 60 caracteres |
| `habilidades` | texto | obrigatório, até 200 caracteres |

### Listar

```bash
curl -s http://localhost:3002/api/alunos -H "Authorization: Bearer $TOKEN"
```

Resposta (200), só os 2 primeiros de 6:

```json
[
  {
    "id": 1,
    "nome": "Ana Beatriz Moura",
    "matricula": "20260101",
    "curso": "Informática",
    "habilidades": "html, css, javascript, sql"
  },
  {
    "id": 2,
    "nome": "Bruno Carvalho Dias",
    "matricula": "20260102",
    "curso": "Informática",
    "habilidades": "redes, hardware, atendimento"
  }
]
```

Procurar:

```bash
curl -s "http://localhost:3002/api/alunos?busca=Moura" -H "Authorization: Bearer $TOKEN"
```

Resposta (200):

```json
[
  {
    "id": 1,
    "nome": "Ana Beatriz Moura",
    "matricula": "20260101",
    "curso": "Informática",
    "habilidades": "html, css, javascript, sql"
  }
]
```

> Quando o endereço tem `?`, coloque o endereço entre aspas.

### Buscar um aluno

```bash
curl -s http://localhost:3002/api/alunos/1 -H "Authorization: Bearer $TOKEN"
```

Resposta (200):

```json
{
  "id": 1,
  "nome": "Ana Beatriz Moura",
  "matricula": "20260101",
  "curso": "Informática",
  "habilidades": "html, css, javascript, sql"
}
```

Id que não existe:

```bash
curl -s http://localhost:3002/api/alunos/999 -H "Authorization: Bearer $TOKEN"
```

Resposta (404):

```json
{
  "erro": "Aluno não encontrado."
}
```

### Cadastrar

```bash
curl -s -X POST http://localhost:3002/api/alunos -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"nome": "Camila Nogueira Reis", "matricula": "20260301", "curso": "Informática", "habilidades": "html, css, javascript"}'
```

Resposta (201):

```json
{
  "id": 7,
  "nome": "Camila Nogueira Reis",
  "matricula": "20260301",
  "curso": "Informática",
  "habilidades": "html, css, javascript"
}
```

Repetindo a matrícula de um aluno que já existe:

```bash
curl -s -X POST http://localhost:3002/api/alunos -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"nome": "Camila Nogueira Reis", "matricula": "20260101", "curso": "Informática", "habilidades": "html, css, javascript"}'
```

Resposta (409):

```json
{
  "erro": "Já existe um aluno com esta matrícula."
}
```

Sem os campos:

```bash
curl -s -X POST http://localhost:3002/api/alunos -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{}'
```

Resposta (400):

```json
{
  "erro": "Dados inválidos.",
  "detalhes": [
    "O nome é obrigatório.",
    "A matrícula é obrigatória.",
    "O curso é obrigatório.",
    "As habilidades é obrigatória."
  ]
}
```

### Alterar

Troque todos os campos (no cadastro acima o id novo foi o 7):

```bash
curl -s -X PUT http://localhost:3002/api/alunos/7 -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"nome": "Camila Nogueira Reis", "matricula": "20260301", "curso": "Informática", "habilidades": "html, css, javascript, sql"}'
```

Resposta (200):

```json
{
  "id": 7,
  "nome": "Camila Nogueira Reis",
  "matricula": "20260301",
  "curso": "Informática",
  "habilidades": "html, css, javascript, sql"
}
```

### Excluir

```bash
curl -s -X DELETE http://localhost:3002/api/alunos/7 -H "Authorization: Bearer $TOKEN"
```

Resposta (204): sem corpo.

Excluir um aluno que já tem candidaturas (regra: não pode):

```bash
curl -s -X DELETE http://localhost:3002/api/alunos/1 -H "Authorization: Bearer $TOKEN"
```

Resposta (409):

```json
{
  "erro": "Este aluno tem candidaturas registradas e não pode ser excluído."
}
```

## 11. Empresas

| Método | Rota | O que faz |
|---|---|---|
| GET | `/api/empresas` | lista em ordem de nome; aceita `?busca=` (nome ou cidade) |
| GET | `/api/empresas/:id` | uma empresa |
| POST | `/api/empresas` | cadastra |
| PUT | `/api/empresas/:id` | altera |
| DELETE | `/api/empresas/:id` | exclui |

Campos:

| Campo | Tipo | Regra |
|---|---|---|
| `nome` | texto | obrigatório, até 100 caracteres, não pode repetir |
| `cidade` | texto | obrigatório, até 60 caracteres |
| `area` | texto | obrigatório, até 60 caracteres |

### Listar

```bash
curl -s http://localhost:3002/api/empresas -H "Authorization: Bearer $TOKEN"
```

Resposta (200), só os 2 primeiros de 4:

```json
[
  {
    "id": 2,
    "nome": "Clínica Vida Plena",
    "cidade": "Horizonte",
    "area": "Saúde"
  },
  {
    "id": 4,
    "nome": "Contabilidade Alfa",
    "cidade": "Horizonte",
    "area": "Contabilidade"
  }
]
```

Procurar:

```bash
curl -s "http://localhost:3002/api/empresas?busca=Contabilidade" -H "Authorization: Bearer $TOKEN"
```

Resposta (200):

```json
[
  {
    "id": 4,
    "nome": "Contabilidade Alfa",
    "cidade": "Horizonte",
    "area": "Contabilidade"
  }
]
```

> Quando o endereço tem `?`, coloque o endereço entre aspas.

### Buscar uma empresa

```bash
curl -s http://localhost:3002/api/empresas/1 -H "Authorization: Bearer $TOKEN"
```

Resposta (200):

```json
{
  "id": 1,
  "nome": "Tecnova Sistemas",
  "cidade": "Horizonte",
  "area": "Tecnologia"
}
```

Id que não existe:

```bash
curl -s http://localhost:3002/api/empresas/999 -H "Authorization: Bearer $TOKEN"
```

Resposta (404):

```json
{
  "erro": "Empresa não encontrada."
}
```

### Cadastrar

```bash
curl -s -X POST http://localhost:3002/api/empresas -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"nome": "Oficina Mecânica Pista Livre", "cidade": "Horizonte", "area": "Mecânica"}'
```

Resposta (201):

```json
{
  "id": 5,
  "nome": "Oficina Mecânica Pista Livre",
  "cidade": "Horizonte",
  "area": "Mecânica"
}
```

Repetindo o nome de uma empresa que já existe:

```bash
curl -s -X POST http://localhost:3002/api/empresas -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"nome": "Tecnova Sistemas", "cidade": "Horizonte", "area": "Mecânica"}'
```

Resposta (409):

```json
{
  "erro": "Já existe uma empresa com este nome."
}
```

Sem os campos:

```bash
curl -s -X POST http://localhost:3002/api/empresas -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{}'
```

Resposta (400):

```json
{
  "erro": "Dados inválidos.",
  "detalhes": [
    "O nome é obrigatório.",
    "A cidade é obrigatória.",
    "A área de atuação é obrigatória."
  ]
}
```

### Alterar

Troque todos os campos (no cadastro acima o id novo foi o 5):

```bash
curl -s -X PUT http://localhost:3002/api/empresas/5 -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"nome": "Oficina Mecânica Pista Livre", "cidade": "Fortaleza", "area": "Mecânica"}'
```

Resposta (200):

```json
{
  "id": 5,
  "nome": "Oficina Mecânica Pista Livre",
  "cidade": "Fortaleza",
  "area": "Mecânica"
}
```

### Excluir

```bash
curl -s -X DELETE http://localhost:3002/api/empresas/5 -H "Authorization: Bearer $TOKEN"
```

Resposta (204): sem corpo.

Excluir uma empresa que já tem vagas (regra: não pode):

```bash
curl -s -X DELETE http://localhost:3002/api/empresas/1 -H "Authorization: Bearer $TOKEN"
```

Resposta (409):

```json
{
  "erro": "Esta empresa tem vagas registradas e não pode ser excluída."
}
```

## 12. Vagas

| Método | Rota | O que faz |
|---|---|---|
| GET | `/api/vagas` | lista em ordem de nome; aceita `?busca=` (titulo ou habilidades) |
| GET | `/api/vagas/:id` | uma vaga |
| POST | `/api/vagas` | cadastra |
| PUT | `/api/vagas/:id` | altera |
| DELETE | `/api/vagas/:id` | exclui |

Campos:

| Campo | Tipo | Regra |
|---|---|---|
| `empresa_id` | referencia |  |
| `titulo` | texto | obrigatório, até 100 caracteres |
| `habilidades` | texto | obrigatório, até 200 caracteres |
| `quantidade` | número inteiro | obrigatório, de 1 a 20 |

### Listar

```bash
curl -s http://localhost:3002/api/vagas -H "Authorization: Bearer $TOKEN"
```

Resposta (200), só os 2 primeiros de 6:

```json
[
  {
    "id": 6,
    "empresa_id": 1,
    "titulo": "Estágio em banco de dados",
    "habilidades": "sql, modelagem, planilhas",
    "quantidade": 1,
    "empresa_nome": "Tecnova Sistemas",
    "aprovadas": 0,
    "status": "aberta"
  },
  {
    "id": 4,
    "empresa_id": 3,
    "titulo": "Estágio em controle de estoque",
    "habilidades": "planilhas, organização, atendimento",
    "quantidade": 2,
    "empresa_nome": "Mercado Bom Preço",
    "aprovadas": 0,
    "status": "aberta"
  }
]
```

Procurar:

```bash
curl -s "http://localhost:3002/api/vagas?busca=sql" -H "Authorization: Bearer $TOKEN"
```

Resposta (200):

```json
[
  {
    "id": 6,
    "empresa_id": 1,
    "titulo": "Estágio em banco de dados",
    "habilidades": "sql, modelagem, planilhas",
    "quantidade": 1,
    "empresa_nome": "Tecnova Sistemas",
    "aprovadas": 0,
    "status": "aberta"
  }
]
```

> Quando o endereço tem `?`, coloque o endereço entre aspas.

### Buscar uma vaga

```bash
curl -s http://localhost:3002/api/vagas/1 -H "Authorization: Bearer $TOKEN"
```

Resposta (200):

```json
{
  "id": 1,
  "empresa_id": 1,
  "titulo": "Estágio em desenvolvimento web",
  "habilidades": "html, css, javascript",
  "quantidade": 2,
  "empresa_nome": "Tecnova Sistemas",
  "aprovadas": 1,
  "status": "aberta"
}
```

Id que não existe:

```bash
curl -s http://localhost:3002/api/vagas/999 -H "Authorization: Bearer $TOKEN"
```

Resposta (404):

```json
{
  "erro": "Vaga não encontrada."
}
```

### Cadastrar

```bash
curl -s -X POST http://localhost:3002/api/vagas -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"empresa_id": 2, "titulo": "Estágio em atendimento ao paciente", "habilidades": "atendimento, organização", "quantidade": 2}'
```

Resposta (201):

```json
{
  "id": 7,
  "empresa_id": 2,
  "titulo": "Estágio em atendimento ao paciente",
  "habilidades": "atendimento, organização",
  "quantidade": 2,
  "empresa_nome": "Clínica Vida Plena",
  "aprovadas": 0,
  "status": "aberta"
}
```

Sem os campos:

```bash
curl -s -X POST http://localhost:3002/api/vagas -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{}'
```

Resposta (400):

```json
{
  "erro": "Dados inválidos.",
  "detalhes": [
    "A empresa é obrigatória.",
    "O título é obrigatório.",
    "As habilidades é obrigatória.",
    "A quantidade de vagas é obrigatória."
  ]
}
```

### Alterar

Troque todos os campos (no cadastro acima o id novo foi o 7):

```bash
curl -s -X PUT http://localhost:3002/api/vagas/7 -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"empresa_id": 2, "titulo": "Estágio em atendimento ao paciente", "habilidades": "atendimento, organização", "quantidade": 4}'
```

Resposta (200):

```json
{
  "id": 7,
  "empresa_id": 2,
  "titulo": "Estágio em atendimento ao paciente",
  "habilidades": "atendimento, organização",
  "quantidade": 4,
  "empresa_nome": "Clínica Vida Plena",
  "aprovadas": 0,
  "status": "aberta"
}
```

### Excluir

```bash
curl -s -X DELETE http://localhost:3002/api/vagas/7 -H "Authorization: Bearer $TOKEN"
```

Resposta (204): sem corpo.

Excluir uma vaga que já tem candidaturas (regra: não pode):

```bash
curl -s -X DELETE http://localhost:3002/api/vagas/1 -H "Authorization: Bearer $TOKEN"
```

Resposta (409):

```json
{
  "erro": "Esta vaga tem candidaturas registradas e não pode ser excluída."
}
```

## 13. Candidaturas

É aqui que está a **regra de negócio** da API: um aluno se candidata a uma vaga de estágio, e a candidatura só é
aceita se as regras permitirem. A vaga **fecha sozinha** quando as aprovações chegam à quantidade de vagas.

| Método | Rota | O que faz |
|---|---|---|
| GET | `/api/candidaturas` | lista na ordem do cadastro; aceita `?aluno_id=`, `?vaga_id=` e `?status=` |
| GET | `/api/candidaturas/:id` | uma candidatura |
| POST | `/api/candidaturas` | o aluno se candidata a uma vaga |
| PUT | `/api/candidaturas/:id/aprovacao` | aprova uma candidatura **ativa** |
| PUT | `/api/candidaturas/:id/cancelamento` | cancela uma candidatura **ativa** |
| DELETE | `/api/candidaturas/:id` | exclui uma candidatura **cancelada** ou **recusada** |

Campos do cadastro (`POST`):

| Campo | Tipo | Regra |
|---|---|---|
| `aluno_id` | número inteiro | obrigatório, o id de um aluno que existe |
| `vaga_id` | número inteiro | obrigatório, o id de uma vaga que existe |

A resposta traz também `id`, `status`, o nome do aluno, o título da vaga, a empresa e o funcionário que registrou.

### As situações da candidatura

| `status` | Significa | Pode ir para |
|---|---|---|
| `ativa` | o aluno se candidatou e a empresa ainda não decidiu | `aprovada`, `cancelada` ou `recusada` |
| `aprovada` | o aluno foi escolhido | não muda mais |
| `recusada` | a vaga foi preenchida por outro aluno | não muda mais |
| `cancelada` | o aluno desistiu | não muda mais |

### As regras, na ordem em que a API confere

1. `aluno_id` e `vaga_id` precisam vir (400, com a lista `detalhes`).
2. O aluno e a vaga precisam existir (400).
3. **Vaga preenchida:** quando as aprovações chegam à `quantidade` da vaga, ela está preenchida e não aceita mais candidaturas (409).
4. **Sem repetir:** o aluno não pode se candidatar de novo a uma vaga em que já tem candidatura **ativa** ou **aprovada** (409).
   Quem cancelou ou foi recusado pode tentar outra vez.
5. **Limite de 3:** o aluno pode ter no máximo **3 candidaturas ativas** ao mesmo tempo. Cancelar uma libera espaço (409).
6. Ao **aprovar** a última vaga disponível, as outras candidaturas **ativas** da mesma vaga viram `recusada`.

A situação da vaga (`aberta` ou `preenchida`) não é guardada: o `GET /api/vagas` calcula a partir das aprovações.

### Listar

```bash
curl -s http://localhost:3002/api/candidaturas -H "Authorization: Bearer $TOKEN"
```

Resposta (200), só os 2 primeiros de 9:

```json
[
  {
    "id": 1,
    "status": "aprovada",
    "aluno_id": 1,
    "aluno_nome": "Ana Beatriz Moura",
    "vaga_id": 1,
    "vaga_titulo": "Estágio em desenvolvimento web",
    "empresa_id": 1,
    "empresa_nome": "Tecnova Sistemas",
    "funcionario_id": 1,
    "funcionario_nome": "Marcos Teixeira Lima"
  },
  {
    "id": 2,
    "status": "aprovada",
    "aluno_id": 3,
    "aluno_nome": "Carla Mendes Rocha",
    "vaga_id": 3,
    "vaga_titulo": "Estágio em recepção clínica",
    "empresa_id": 2,
    "empresa_nome": "Clínica Vida Plena",
    "funcionario_id": 1,
    "funcionario_nome": "Marcos Teixeira Lima"
  }
]
```

Só as candidaturas ativas, e só as de um aluno:

```bash
curl -s "http://localhost:3002/api/candidaturas?status=ativa" -H "Authorization: Bearer $TOKEN"
```

Resposta (200):

```json
[
  {
    "id": 4,
    "status": "ativa",
    "aluno_id": 2,
    "aluno_nome": "Bruno Carvalho Dias",
    "vaga_id": 2,
    "vaga_titulo": "Estágio em suporte de TI",
    "empresa_id": 1,
    "empresa_nome": "Tecnova Sistemas",
    "funcionario_id": 1,
    "funcionario_nome": "Marcos Teixeira Lima"
  },
  {
    "id": 5,
    "status": "ativa",
    "aluno_id": 4,
    "aluno_nome": "Diego Farias Lima",
    "vaga_id": 4,
    "vaga_titulo": "Estágio em controle de estoque",
    "empresa_id": 3,
    "empresa_nome": "Mercado Bom Preço",
    "funcionario_id": 1,
    "funcionario_nome": "Marcos Teixeira Lima"
  },
  {
    "id": 6,
    "status": "ativa",
    "aluno_id": 4,
    "aluno_nome": "Diego Farias Lima",
    "vaga_id": 5,
    "vaga_titulo": "Estágio em rotinas contábeis",
    "empresa_id": 4,
    "empresa_nome": "Contabilidade Alfa",
    "funcionario_id": 2,
    "funcionario_nome": "Priscila Ramos Dias"
  },
  {
    "id": 7,
    "status": "ativa",
    "aluno_id": 4,
    "aluno_nome": "Diego Farias Lima",
    "vaga_id": 6,
    "vaga_titulo": "Estágio em banco de dados",
    "empresa_id": 1,
    "empresa_nome": "Tecnova Sistemas",
    "funcionario_id": 1,
    "funcionario_nome": "Marcos Teixeira Lima"
  },
  {
    "id": 8,
    "status": "ativa",
    "aluno_id": 6,
    "aluno_nome": "Fábio Nunes Alves",
    "vaga_id": 6,
    "vaga_titulo": "Estágio em banco de dados",
    "empresa_id": 1,
    "empresa_nome": "Tecnova Sistemas",
    "funcionario_id": 2,
    "funcionario_nome": "Priscila Ramos Dias"
  }
]
```

```bash
curl -s "http://localhost:3002/api/candidaturas?aluno_id=4" -H "Authorization: Bearer $TOKEN"
```

Resposta (200):

```json
[
  {
    "id": 3,
    "status": "recusada",
    "aluno_id": 4,
    "aluno_nome": "Diego Farias Lima",
    "vaga_id": 3,
    "vaga_titulo": "Estágio em recepção clínica",
    "empresa_id": 2,
    "empresa_nome": "Clínica Vida Plena",
    "funcionario_id": 2,
    "funcionario_nome": "Priscila Ramos Dias"
  },
  {
    "id": 5,
    "status": "ativa",
    "aluno_id": 4,
    "aluno_nome": "Diego Farias Lima",
    "vaga_id": 4,
    "vaga_titulo": "Estágio em controle de estoque",
    "empresa_id": 3,
    "empresa_nome": "Mercado Bom Preço",
    "funcionario_id": 1,
    "funcionario_nome": "Marcos Teixeira Lima"
  },
  {
    "id": 6,
    "status": "ativa",
    "aluno_id": 4,
    "aluno_nome": "Diego Farias Lima",
    "vaga_id": 5,
    "vaga_titulo": "Estágio em rotinas contábeis",
    "empresa_id": 4,
    "empresa_nome": "Contabilidade Alfa",
    "funcionario_id": 2,
    "funcionario_nome": "Priscila Ramos Dias"
  },
  {
    "id": 7,
    "status": "ativa",
    "aluno_id": 4,
    "aluno_nome": "Diego Farias Lima",
    "vaga_id": 6,
    "vaga_titulo": "Estágio em banco de dados",
    "empresa_id": 1,
    "empresa_nome": "Tecnova Sistemas",
    "funcionario_id": 1,
    "funcionario_nome": "Marcos Teixeira Lima"
  }
]
```

### Candidatar-se

A aluna 3 (Carla) se candidata à vaga 1:

```bash
curl -s -X POST http://localhost:3002/api/candidaturas -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"aluno_id": 3, "vaga_id": 1}'
```

Resposta (201):

```json
{
  "id": 10,
  "status": "ativa",
  "aluno_id": 3,
  "aluno_nome": "Carla Mendes Rocha",
  "vaga_id": 1,
  "vaga_titulo": "Estágio em desenvolvimento web",
  "empresa_id": 1,
  "empresa_nome": "Tecnova Sistemas",
  "funcionario_id": 1,
  "funcionario_nome": "Marcos Teixeira Lima"
}
```

A resposta de sucesso (201) mostra a candidatura criada, com o `id` 10 e `status` `ativa`.

O aluno 6 se candidata à mesma vaga (id 11). Guarde essa: ela será recusada mais abaixo.

```bash
curl -s -X POST http://localhost:3002/api/candidaturas -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"aluno_id": 6, "vaga_id": 1}'
```

Resposta (201):

```json
{
  "id": 11,
  "status": "ativa",
  "aluno_id": 6,
  "aluno_nome": "Fábio Nunes Alves",
  "vaga_id": 1,
  "vaga_titulo": "Estágio em desenvolvimento web",
  "empresa_id": 1,
  "empresa_nome": "Tecnova Sistemas",
  "funcionario_id": 1,
  "funcionario_nome": "Marcos Teixeira Lima"
}
```

**Candidatura repetida.** A aluna 3 de novo na vaga 1:

```bash
curl -s -X POST http://localhost:3002/api/candidaturas -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"aluno_id": 3, "vaga_id": 1}'
```

Resposta (409):

```json
{
  "erro": "O aluno \"Carla Mendes Rocha\" já se candidatou à vaga \"Estágio em desenvolvimento web\"."
}
```

**Vaga preenchida.** A vaga 3 tem 1 lugar e ele já foi aprovado:

```bash
curl -s -X POST http://localhost:3002/api/candidaturas -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"aluno_id": 5, "vaga_id": 3}'
```

Resposta (409):

```json
{
  "erro": "A vaga \"Estágio em recepção clínica\" já foi preenchida."
}
```

**Limite de 3 candidaturas ativas.** O aluno 4 já tem 3:

```bash
curl -s -X POST http://localhost:3002/api/candidaturas -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"aluno_id": 4, "vaga_id": 1}'
```

Resposta (409):

```json
{
  "erro": "O aluno \"Diego Farias Lima\" já tem 3 candidaturas ativas. Cancele uma antes de se candidatar a outra vaga."
}
```

**Aluno que não existe:**

```bash
curl -s -X POST http://localhost:3002/api/candidaturas -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"aluno_id": 999, "vaga_id": 1}'
```

Resposta (400):

```json
{
  "erro": "O aluno informado não existe."
}
```

**Sem os campos:**

```bash
curl -s -X POST http://localhost:3002/api/candidaturas -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{}'
```

Resposta (400):

```json
{
  "erro": "Dados inválidos.",
  "detalhes": [
    "O aluno é obrigatório.",
    "A vaga é obrigatória."
  ]
}
```

### Aprovar

Aprovar a candidatura 10 completa os 2 lugares da vaga 1 (um já estava aprovado):

```bash
curl -s -X PUT http://localhost:3002/api/candidaturas/10/aprovacao -H "Authorization: Bearer $TOKEN"
```

Resposta (200):

```json
{
  "id": 10,
  "status": "aprovada",
  "aluno_id": 3,
  "aluno_nome": "Carla Mendes Rocha",
  "vaga_id": 1,
  "vaga_titulo": "Estágio em desenvolvimento web",
  "empresa_id": 1,
  "empresa_nome": "Tecnova Sistemas",
  "funcionario_id": 1,
  "funcionario_nome": "Marcos Teixeira Lima"
}
```

A vaga ficou **preenchida**. A candidatura 11, que era ativa na mesma vaga, foi **recusada** pela API:

```bash
curl -s http://localhost:3002/api/candidaturas/11 -H "Authorization: Bearer $TOKEN"
```

Resposta (200):

```json
{
  "id": 11,
  "status": "recusada",
  "aluno_id": 6,
  "aluno_nome": "Fábio Nunes Alves",
  "vaga_id": 1,
  "vaga_titulo": "Estágio em desenvolvimento web",
  "empresa_id": 1,
  "empresa_nome": "Tecnova Sistemas",
  "funcionario_id": 1,
  "funcionario_nome": "Marcos Teixeira Lima"
}
```

Aprovar de novo, ou aprovar uma candidatura que não está ativa:

```bash
curl -s -X PUT http://localhost:3002/api/candidaturas/10/aprovacao -H "Authorization: Bearer $TOKEN"
```

Resposta (409):

```json
{
  "erro": "Só uma candidatura ativa pode ser aprovada. Esta candidatura está aprovada."
}
```

### Cancelar

Cancelar uma candidatura ativa (a 4, do aluno 2):

```bash
curl -s -X PUT http://localhost:3002/api/candidaturas/4/cancelamento -H "Authorization: Bearer $TOKEN"
```

Resposta (200):

```json
{
  "id": 4,
  "status": "cancelada",
  "aluno_id": 2,
  "aluno_nome": "Bruno Carvalho Dias",
  "vaga_id": 2,
  "vaga_titulo": "Estágio em suporte de TI",
  "empresa_id": 1,
  "empresa_nome": "Tecnova Sistemas",
  "funcionario_id": 1,
  "funcionario_nome": "Marcos Teixeira Lima"
}
```

Cancelar de novo:

```bash
curl -s -X PUT http://localhost:3002/api/candidaturas/4/cancelamento -H "Authorization: Bearer $TOKEN"
```

Resposta (409):

```json
{
  "erro": "Só uma candidatura ativa pode ser cancelada. Esta candidatura está cancelada."
}
```

Uma candidatura **aprovada** não pode ser cancelada:

```bash
curl -s -X PUT http://localhost:3002/api/candidaturas/10/cancelamento -H "Authorization: Bearer $TOKEN"
```

Resposta (409):

```json
{
  "erro": "Uma candidatura aprovada não pode ser cancelada."
}
```

Cancelar libera espaço no limite. O aluno 4 cancela a candidatura 5 e consegue se candidatar à vaga 2 (id 12):

```bash
curl -s -X PUT http://localhost:3002/api/candidaturas/5/cancelamento -H "Authorization: Bearer $TOKEN"
```

Resposta (200):

```json
{
  "id": 5,
  "status": "cancelada",
  "aluno_id": 4,
  "aluno_nome": "Diego Farias Lima",
  "vaga_id": 4,
  "vaga_titulo": "Estágio em controle de estoque",
  "empresa_id": 3,
  "empresa_nome": "Mercado Bom Preço",
  "funcionario_id": 1,
  "funcionario_nome": "Marcos Teixeira Lima"
}
```

```bash
curl -s -X POST http://localhost:3002/api/candidaturas -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"aluno_id": 4, "vaga_id": 2}'
```

Resposta (201):

```json
{
  "id": 12,
  "status": "ativa",
  "aluno_id": 4,
  "aluno_nome": "Diego Farias Lima",
  "vaga_id": 2,
  "vaga_titulo": "Estágio em suporte de TI",
  "empresa_id": 1,
  "empresa_nome": "Tecnova Sistemas",
  "funcionario_id": 1,
  "funcionario_nome": "Marcos Teixeira Lima"
}
```

### Excluir

Só dá para excluir candidatura **cancelada** ou **recusada**:

```bash
curl -s -X DELETE http://localhost:3002/api/candidaturas/4 -H "Authorization: Bearer $TOKEN"
```

Resposta (204): sem corpo.

Candidatura ativa:

```bash
curl -s -X DELETE http://localhost:3002/api/candidaturas/12 -H "Authorization: Bearer $TOKEN"
```

Resposta (409):

```json
{
  "erro": "Esta candidatura está ativa. Cancele a candidatura antes de excluir."
}
```

Candidatura aprovada:

```bash
curl -s -X DELETE http://localhost:3002/api/candidaturas/1 -H "Authorization: Bearer $TOKEN"
```

Resposta (409):

```json
{
  "erro": "Uma candidatura aprovada não pode ser excluída."
}
```

Id que não existe:

```bash
curl -s http://localhost:3002/api/candidaturas/999 -H "Authorization: Bearer $TOKEN"
```

Resposta (404):

```json
{
  "erro": "Candidatura não encontrada."
}
```

### Vagas recomendadas para um aluno

`GET /api/alunos/:id/vagas-recomendadas` sugere até 5 vagas para o aluno.

> **Atenção: isto é um ranking por regras, e não aprendizado de máquina.** A API não treina nem aprende nada.
> Ela só compara a lista de habilidades do aluno com a de cada vaga e conta quantas coincidem.

A conta, passo a passo:

1. As habilidades são textos separados por vírgula; a comparação ignora maiúsculas e espaços nas pontas.
2. `pontuacao` é a **porcentagem das habilidades da vaga** que o aluno tem, arredondada para número inteiro.
   Uma vaga com 3 habilidades, das quais o aluno tem 2, vale 67.
3. Só entram vagas **abertas**, em que o aluno **ainda não tem** candidatura ativa nem aprovada, e com pontuação maior que zero.
4. Ordem: maior pontuação primeiro; em caso de empate, a vaga de menor id.

A aluna 5 (habilidades «planilhas, contabilidade»):

```bash
curl -s http://localhost:3002/api/alunos/5/vagas-recomendadas -H "Authorization: Bearer $TOKEN"
```

Resposta (200):

```json
[
  {
    "vaga_id": 5,
    "titulo": "Estágio em rotinas contábeis",
    "empresa_nome": "Contabilidade Alfa",
    "habilidades_em_comum": [
      "planilhas",
      "contabilidade"
    ],
    "pontuacao": 67
  },
  {
    "vaga_id": 4,
    "titulo": "Estágio em controle de estoque",
    "empresa_nome": "Mercado Bom Preço",
    "habilidades_em_comum": [
      "planilhas"
    ],
    "pontuacao": 33
  },
  {
    "vaga_id": 6,
    "titulo": "Estágio em banco de dados",
    "empresa_nome": "Tecnova Sistemas",
    "habilidades_em_comum": [
      "planilhas"
    ],
    "pontuacao": 33
  }
]
```

Aluno que não existe:

```bash
curl -s http://localhost:3002/api/alunos/999/vagas-recomendadas -H "Authorization: Bearer $TOKEN"
```

Resposta (404):

```json
{
  "erro": "Aluno não encontrado."
}
```

### Resumo para o painel

Depois dos exemplos acima, as contas do painel são estas (a vaga 1 e a vaga 3 estão preenchidas; as candidaturas 6, 7, 8 e 12 estão ativas; a 1, a 2 e a 10 estão aprovadas):

```bash
curl -s http://localhost:3002/api/resumo -H "Authorization: Bearer $TOKEN"
```

Resposta (200):

```json
{
  "alunos": 6,
  "empresas": 4,
  "vagas_abertas": 4,
  "vagas_preenchidas": 2,
  "ativas": 4,
  "aprovadas": 3
}
```

| Campo | O que conta |
|---|---|
| `alunos` | alunos cadastrados |
| `empresas` | empresas cadastradas |
| `vagas_abertas` | vagas com menos aprovações do que a quantidade |
| `vagas_preenchidas` | vagas cujas aprovações chegaram à quantidade |
| `ativas` | candidaturas ativas |
| `aprovadas` | candidaturas aprovadas |

## 14. Problemas comuns

| O que aparece | Causa | O que fazer |
|---|---|---|
| `A porta 3002 já está em uso. Feche o outro programa...` ao rodar `npm start` | outra API (ou esta mesma, em outro terminal) está ligada | rode `curl -s http://localhost:3002/api` para saber qual é; feche o outro terminal com Ctrl+C |
| `curl` responde `{"api":"outra-api",...}` | a API errada está ligada nesta porta | pare a outra e ligue esta |
| `curl: (7) Failed to connect` | a API não está ligada | `npm start` na pasta `estagios` |
| `Não foi possível conectar ao MariaDB em 127.0.0.1:3306...` | o MariaDB está desligado | peça ao professor |
| `O MariaDB recusou o usuário "biblioteca" ou a senha...` | senha do `.env` errada | confira `DB_SENHA` com o professor |
| `O usuário "biblioteca" não tem permissão no banco "escola_estagios"...` | o usuário `biblioteca` ainda não recebeu o `GRANT` do `escola_%` | avise o professor (seção 1) |
| `DB_NOME="..." não serve para esta API...` | o `.env` mudou o nome do banco para um que não começa com `escola_` | volte a linha `DB_NOME` do `.env.example` |
| `Token inválido` ou `Sessão expirada` | token errado ou com mais de 8 horas | faça o login de novo |

## 15. Convivendo com a API da biblioteca

| | Biblioteca | Esta API |
|---|---|---|
| Porta | 3000 | **3002** |
| Banco | `biblioteca` | **`escola_estagios`** |
| Quem apaga o banco | `npm run banco` da biblioteca | `npm run banco` desta API |

As duas podem ficar ligadas **ao mesmo tempo**, cada uma em um terminal. O `npm run banco` desta API só mexe no
banco `escola_estagios` (ele recusa qualquer nome que não comece com `escola_`), então **nunca apaga o banco da biblioteca**.
O front-end da equipe usa o endereço `http://localhost:3002/api`.

## 16. Para conferir no laboratório

- O `GRANT` do `escola\_%` para o usuário `biblioteca`, rodado uma vez pelo professor, e o `SHOW GRANTS` da seção 1.
- A porta 3002 livre nas máquinas dos alunos.
- O `npm install` e o `npm run banco` numa máquina de aluno, sem `sudo`.
- A extensão REST Client com a internet da escola.

## 17. Como a API é organizada

```text
estagios/
  banco/estagios.sql      cria o banco escola_estagios e os dados de exemplo
  scripts/                  npm run banco
  src/
    servidor.js             liga a API
    app.js                  monta as rotas
    rotas/                  uma rota por assunto (login, alunos, empresas, vagas, candidaturas, recomendacao, resumo)
    middlewares/            confere o token e formata os erros
  testes/                   os testes automáticos (npm test)
  contrato-base/            o contrato de tela e as regras para a IA
  requisicoes.http          requisições de exemplo
```

Esta API é **gerada** de uma descrição (a mesma fonte gera o banco, as rotas, os testes e o contrato-base), mas o
código que sai dela é de leitura normal: cada rota está num arquivo próprio, com comentários.
