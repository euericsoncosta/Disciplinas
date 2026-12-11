# API da Biblioteca

API pronta para o projeto da disciplina **Laboratório de Software**.
Ela guarda os dados de uma biblioteca escolar (alunos, funcionários,
editoras, livros e empréstimos) e responde em JSON.

Na disciplina, **ninguém escreve back-end**: a API já vem pronta. O trabalho
da turma é fazer as telas em React que conversam com ela.

- Feita com Node.js, Express e MariaDB.
- Todos os dados de exemplo são **fictícios**.
- Os e-mails de exemplo terminam sempre em `@exemplo.com`.

## Sumário

1. [O que precisa estar instalado](#1-o-que-precisa-estar-instalado)
2. [Primeira vez: deixando a API rodando](#2-primeira-vez-deixando-a-api-rodando)
3. [Usuário de exemplo](#3-usuário-de-exemplo)
4. [Os três comandos](#4-os-três-comandos)
5. [Como testar a API](#5-como-testar-a-api)
6. [Regras que valem para todas as rotas](#6-regras-que-valem-para-todas-as-rotas)
7. [Login e perfil](#7-login-e-perfil)
8. [Alunos](#8-alunos)
9. [Funcionários](#9-funcionários)
10. [Editoras](#10-editoras)
11. [Livros](#11-livros)
12. [Empréstimos](#12-empréstimos)
13. [Resumo para o painel](#13-resumo-para-o-painel)
14. [Problemas comuns](#14-problemas-comuns)
15. [Para conferir no laboratório](#15-para-conferir-no-laboratório)
16. [Como a API é organizada](#16-como-a-api-é-organizada)

## 1. O que precisa estar instalado

Os computadores do laboratório usam **Linux Mint**. A API e o banco foram
testados nas bases do Mint 21 e 22 (Ubuntu 22.04, com o MariaDB 10.6.23, e
Ubuntu 24.04, com o MariaDB 10.11.14).

| Programa | Versão | Para quê |
|---|---|---|
| Node.js | 24 LTS (testado com 22, 24 e 26) | rodar a API |
| MariaDB | a do `apt` (10.6 no Mint 21, 10.11 no Mint 22) | guardar os dados |
| VS Code + extensão REST Client | qualquer recente | testar as rotas (opcional) |
| `curl` | o do Linux | testar as rotas pelo terminal |

**Não use o Node.js do `apt`.** O `sudo apt install nodejs` instala o
Node.js 12 no Mint 21 e o 18 no Mint 22, e a API precisa do 22 ou mais novo.
Com um Node.js antigo, o `npm start` e o `npm run banco` avisam:
`Esta API precisa do Node.js 22 ou mais novo...` (testado com o 12.22.9 e o 18.19.1).

### Preparação do laboratório (professor, uma vez por máquina)

Precisa da senha de administrador (`sudo`). Os alunos não fazem esta parte.

**1. MariaDB.** Instale o servidor (ele já fica ligado e liga sozinho
quando o computador liga):

```bash
sudo apt install mariadb-server
```

**2. Usuário do banco.** No Linux Mint, o `root` do MariaDB só entra pelo
`sudo`, e a API não consegue usá-lo. Crie um usuário `biblioteca` que só
mexe nos bancos da biblioteca. Troque `troque-pela-senha-do-laboratorio`
pela senha que você vai passar para a turma (sem aspas e sem espaço).
Use **a mesma senha em todas as máquinas**: você digita a senha aqui, direto
em cada máquina, e escreve no quadro; cada aluno coloca a senha no `.env` do
próprio computador. **Nenhuma senha real vai para o repositório:** o comando
abaixo fica com o marcador `troque-pela-senha-do-laboratorio`, e o
`.env.example` fica sem senha.

```bash
sudo mariadb <<'FIM'
CREATE USER 'biblioteca'@'localhost' IDENTIFIED BY 'troque-pela-senha-do-laboratorio';
GRANT ALL PRIVILEGES ON `biblioteca%`.* TO 'biblioteca'@'localhost';
FIM
```

O comando não mostra nada quando dá certo. O usuário só entra pelo próprio
computador (`localhost`) e só mexe nos bancos cujo nome começa com
`biblioteca` (o banco do dia a dia e o `biblioteca_teste` do `npm test`).
Para conferir, rode `mariadb -u biblioteca -p` e digite a senha; para sair,
`exit`.

**3. Node.js para todos os usuários** (opcional: sem isto, cada aluno
instala o seu, sem `sudo`, como na aula 01):

```bash
cd /tmp
curl -fLO https://nodejs.org/dist/v24.23.0/node-v24.23.0-linux-x64.tar.xz
sudo tar -xf node-v24.23.0-linux-x64.tar.xz -C /usr/local --strip-components=1
```

Confira com `node -v` (deve mostrar `v24.23.0`).

### Plano B: sem internet no laboratório

Se a rede da escola não deixa baixar o Node.js ou fazer o `npm install`
(a aula 01 tem a tabela das mensagens de erro), prepare um pendrive num
computador **com** internet, com o Linux e o Node.js 22 ou mais novo:

```bash
cd ~
curl -fLO https://nodejs.org/dist/v24.23.0/node-v24.23.0-linux-x64.tar.xz
```

Depois, na pasta `api-biblioteca` do **mesmo** `.zip` que os alunos usam:

```bash
npm ci
tar -czf ~/node_modules-api-biblioteca.tar.gz node_modules
```

Copie para o pendrive os dois arquivos da pasta pessoal
(`node-v24.23.0-linux-x64.tar.xz` e `node_modules-api-biblioteca.tar.gz`)
e, se o GitHub também estiver bloqueado, o `.zip` do repositório. A aula 01
(caminho B) diz o que o aluno faz com eles.

O que precisa ser igual para funcionar:

- **A versão da API:** o `package-lock.json` do computador que gerou o
  arquivo e o dos alunos precisam ser iguais (o mesmo `.zip`). Se o
  repositório mudar, gere o arquivo de novo.
- **O processador:** o pacote do Node.js é para `x86_64` (`uname -m`).
- **O Node.js:** 22 ou mais novo no computador que gera e no dos alunos (no
  teste, o `npm` do Node.js 12 do `apt` não seguiu o `package-lock.json` e
  instalou 89 pacotes no lugar de 91).
- O Linux Mint 21 ou 22 não importa: a `node_modules` da API não tem
  partes compiladas (testado: a mesma pasta funcionou em outro computador).
- Copie os **arquivos compactados**, não as pastas: o pendrive formatado
  em FAT32 não guarda os atalhos que existem dentro da `node_modules`.

> **Conferir no laboratório:** a versão do Linux Mint (`cat /etc/os-release`)
> e o processador (`uname -m` deve mostrar `x86_64`) das máquinas; se o `apt install`
> funciona com a rede da escola; se a porta 3306 (MariaDB) ou 3000 (API)
> já está ocupada por outro programa; se a pasta pessoal dos alunos é
> apagada quando o computador desliga.

## 2. Primeira vez: deixando a API rodando

Abra o terminal na pasta `api-biblioteca` (no VS Code: menu
*Terminal > New Terminal*). Depois:

**Passo 1.** Crie o arquivo de configuração `.env` a partir do exemplo:

```bash
cp .env.example .env
```

Abra o `.env` no VS Code e escreva, depois de `DB_SENHA=`, a senha do
usuário `biblioteca` (a que o professor passou na preparação do
laboratório). Troque também a frase do `JWT_SEGREDO` por outra qualquer.

**Passo 2.** Instale as dependências (cria a pasta `node_modules`):

```bash
npm install
```

> **Conferir no laboratório:** quanto tempo o `npm install` leva em cada
> máquina, e se ele funciona com a internet (ou o proxy) da escola. Sem
> internet, ele não funciona; veja a [seção 14](#14-problemas-comuns).

**Passo 3.** Crie o banco com os dados de exemplo:

```bash
npm run banco
```

Deve aparecer:

```text
> api-biblioteca@1.0.0 banco
> node scripts/recriar-banco.js

Recriando o banco "biblioteca" em 127.0.0.1:3306...
Pronto! 3 funcionários, 12 alunos, 5 editoras, 15 livros e 10 empréstimos.
```

**Passo 4.** Ligue a API:

```bash
npm start
```

Deve aparecer:

```text
> api-biblioteca@1.0.0 start
> node src/servidor.js

API da Biblioteca rodando em http://localhost:3000
Para parar, aperte Ctrl+C neste terminal.
```

Deixe esse terminal aberto enquanto usa a API. Para testar, abra **outro**
terminal e siga a [seção 5](#5-como-testar-a-api).

## 3. Usuário de exemplo

| E-mail | Senha |
|---|---|
| `bibliotecaria@exemplo.com` | `biblioteca123` |

Os outros dois funcionários de exemplo (`paulo.sales@exemplo.com` e
`renata.moura@exemplo.com`) usam a mesma senha.

Essa senha é **só para uso local**, no computador do laboratório. No banco,
ela fica guardada com hash (bcrypt), nunca em texto.

## 4. Os três comandos

| Comando | O que faz |
|---|---|
| `npm start` | liga a API em `http://localhost:3000` |
| `npm run banco` | **apaga** o banco e cria de novo, com os dados de exemplo |
| `npm test` | roda os testes automáticos (usa outro banco, `biblioteca_teste`, e não mexe no seu) |

`npm run banco` é o "botão de recomeçar": se os dados ficaram bagunçados
durante os testes, rode de novo e tudo volta ao começo.

As datas dos empréstimos de exemplo são calculadas a partir do dia em que
o comando roda. Por isso os totais (2 agendados, 2 atrasados...) ficam
iguais em qualquer dia, mas as datas que aparecem nas respostas mudam.

## 5. Como testar a API

### Com o REST Client (VS Code)

1. Instale a extensão **REST Client** no VS Code.
2. Abra o arquivo [`requisicoes.http`](requisicoes.http).
3. Clique em **Send Request** em cima do login. O token fica guardado.
4. Clique em **Send Request** em qualquer outra requisição.

Cada requisição do arquivo diz o status esperado.

> **Conferir no laboratório:** se a extensão REST Client pode ser instalada
> nas máquinas (ela precisa de internet na primeira vez).

### Com o curl no terminal

Todos os exemplos deste README usam o `curl`, que já vem no Linux.
Primeiro faça o login:

```bash
curl -s -X POST http://localhost:3000/api/login -H "Content-Type: application/json" -d '{"email": "bibliotecaria@exemplo.com", "senha": "biblioteca123"}'
```

Resposta (200):

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwiaWF0IjoxNzk2NjAwMDAwLCJleHAiOjE3OTY2Mjg4MDB9.exemplo-de-assinatura-do-token",
  "funcionario": {
    "id": 1,
    "nome": "Marta Ribeiro Lopes",
    "email": "bibliotecaria@exemplo.com",
    "cargo": "Bibliotecária"
  }
}
```

Copie o token (o texto grande entre aspas, sem as aspas) e guarde numa
variável do terminal:

```bash
TOKEN="cole-aqui-o-token"
```

Pronto: os outros exemplos usam `$TOKEN`. A variável vale só naquele
terminal: se fechar o terminal, faça o login e guarde o token de novo.

## 6. Regras que valem para todas as rotas

- Endereço base: `http://localhost:3000/api`.
- O corpo das requisições e das respostas é JSON. Quem envia corpo precisa
  do cabeçalho `Content-Type: application/json`.
- Todas as rotas, **menos o login**, exigem o cabeçalho
  `Authorization: Bearer <token>`. O token vale 8 horas.
- Datas sempre no formato `AAAA-MM-DD` (ano-mês-dia), por exemplo `2026-03-15`.
- Os ids são números inteiros maiores que zero.
- Toda lista aceita `?busca=` para procurar por um pedaço do texto.
- `PUT` troca **todos** os dados do registro: envie todos os campos, não
  só o que mudou.

### Status das respostas

| Status | Quando acontece |
|---|---|
| 200 OK | deu certo |
| 201 Created | cadastrou; a resposta traz o registro com o id novo |
| 204 No Content | excluiu; a resposta vem sem corpo |
| 400 Bad Request | dados inválidos, faltando ou JSON mal escrito |
| 401 Unauthorized | login errado, token faltando, inválido ou vencido |
| 404 Not Found | o registro (ou a rota) não existe |
| 409 Conflict | a operação esbarra numa regra (repetido, em uso, status errado) |
| 500 Internal Server Error | problema no servidor, quase sempre o MariaDB desligado |

### Formato dos erros

Todo erro vem com a chave `erro`:

```json
{
  "erro": "Aluno não encontrado."
}
```

Erro de validação (400) traz também a lista `detalhes`, com um item para
cada problema encontrado:

```json
{
  "erro": "Dados inválidos.",
  "detalhes": [
    "O nome é obrigatório.",
    "A matrícula é obrigatória."
  ]
}
```

### Erros do token

| Situação | Status | `erro` |
|---|---|---|
| Sem o cabeçalho `Authorization` | 401 | Token não enviado. Faça login e envie o cabeçalho Authorization: Bearer &lt;token&gt;. |
| Token inventado ou de outra API | 401 | Token inválido. Faça login novamente. |
| Token com mais de 8 horas | 401 | Sessão expirada. Faça login novamente. |
| Funcionário do token foi excluído | 401 | O funcionário deste token não existe mais. Faça login novamente. |

Exemplo sem token:

```bash
curl -s http://localhost:3000/api/alunos
```

Resposta (401):

```json
{
  "erro": "Token não enviado. Faça login e envie o cabeçalho Authorization: Bearer <token>."
}
```

## 7. Login e perfil

| Método | Rota | O que faz |
|---|---|---|
| POST | `/api/login` | confere e-mail e senha e devolve o token |
| GET | `/api/perfil` | dados de quem está logado |

### POST /api/login

Corpo: `email` e `senha`. A resposta de sucesso está na
[seção 5](#com-o-curl-no-git-bash).

Senha errada (ou e-mail que não existe):

```bash
curl -s -X POST http://localhost:3000/api/login -H "Content-Type: application/json" -d '{"email": "bibliotecaria@exemplo.com", "senha": "errada"}'
```

Resposta (401):

```json
{
  "erro": "E-mail ou senha incorretos."
}
```

Sem e-mail e sem senha:

```bash
curl -s -X POST http://localhost:3000/api/login -H "Content-Type: application/json" -d '{}'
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

### GET /api/perfil

```bash
curl -s http://localhost:3000/api/perfil -H "Authorization: Bearer $TOKEN"
```

Resposta (200):

```json
{
  "id": 1,
  "nome": "Marta Ribeiro Lopes",
  "email": "bibliotecaria@exemplo.com",
  "cargo": "Bibliotecária"
}
```

## 8. Alunos

| Método | Rota | O que faz |
|---|---|---|
| GET | `/api/alunos` | lista em ordem de nome; aceita `?busca=` (nome ou matrícula) |
| GET | `/api/alunos/:id` | um aluno |
| POST | `/api/alunos` | cadastra |
| PUT | `/api/alunos/:id` | altera |
| DELETE | `/api/alunos/:id` | exclui |

Campos:

| Campo | Tipo | Regra |
|---|---|---|
| `nome` | texto | obrigatório, até 100 caracteres |
| `matricula` | texto | obrigatória, até 20 caracteres, não pode repetir |
| `email` | texto | opcional, precisa ser um e-mail válido, não pode repetir |
| `curso` | texto | obrigatório, até 60 caracteres |
| `serie` | texto | obrigatória, até 20 caracteres |

### Listar

```bash
curl -s http://localhost:3000/api/alunos -H "Authorization: Bearer $TOKEN"
```

Resposta (200), só os 2 primeiros de 12:

```json
[
  {
    "id": 1,
    "nome": "Ana Souza",
    "matricula": "2026001",
    "email": "ana.souza@exemplo.com",
    "curso": "Informática",
    "serie": "1º ano"
  },
  {
    "id": 2,
    "nome": "Bruno Lima",
    "matricula": "2026002",
    "email": "bruno.lima@exemplo.com",
    "curso": "Informática",
    "serie": "1º ano"
  }
]
```

Procurar:

```bash
curl -s "http://localhost:3000/api/alunos?busca=souza" -H "Authorization: Bearer $TOKEN"
```

Resposta (200):

```json
[
  {
    "id": 1,
    "nome": "Ana Souza",
    "matricula": "2026001",
    "email": "ana.souza@exemplo.com",
    "curso": "Informática",
    "serie": "1º ano"
  }
]
```

> Quando o endereço tem `?`, coloque o endereço entre aspas.

### Um aluno

```bash
curl -s http://localhost:3000/api/alunos/2 -H "Authorization: Bearer $TOKEN"
```

Resposta (200):

```json
{
  "id": 2,
  "nome": "Bruno Lima",
  "matricula": "2026002",
  "email": "bruno.lima@exemplo.com",
  "curso": "Informática",
  "serie": "1º ano"
}
```

Id que não existe:

```bash
curl -s http://localhost:3000/api/alunos/999 -H "Authorization: Bearer $TOKEN"
```

Resposta (404):

```json
{
  "erro": "Aluno não encontrado."
}
```

Id que não é número:

```bash
curl -s http://localhost:3000/api/alunos/abc -H "Authorization: Bearer $TOKEN"
```

Resposta (400):

```json
{
  "erro": "O id deve ser um número inteiro maior que zero."
}
```

### Cadastrar

```bash
curl -s -X POST http://localhost:3000/api/alunos -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"nome": "Lara Monteiro", "matricula": "2026013", "email": "lara.monteiro@exemplo.com", "curso": "Informática", "serie": "1º ano"}'
```

Resposta (201):

```json
{
  "id": 13,
  "nome": "Lara Monteiro",
  "matricula": "2026013",
  "email": "lara.monteiro@exemplo.com",
  "curso": "Informática",
  "serie": "1º ano"
}
```

Faltando dados:

```bash
curl -s -X POST http://localhost:3000/api/alunos -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"nome": "Lara Monteiro", "email": "lara"}'
```

Resposta (400):

```json
{
  "erro": "Dados inválidos.",
  "detalhes": [
    "A matrícula é obrigatória.",
    "O e-mail não é válido.",
    "O curso é obrigatório.",
    "A série é obrigatória."
  ]
}
```

Matrícula repetida:

```bash
curl -s -X POST http://localhost:3000/api/alunos -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"nome": "Outra Pessoa", "matricula": "2026013", "curso": "Informática", "serie": "1º ano"}'
```

Resposta (409):

```json
{
  "erro": "Já existe um aluno com esta matrícula."
}
```

JSON mal escrito (faltou fechar a chave):

```bash
curl -s -X POST http://localhost:3000/api/alunos -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"nome": "Lara"'
```

Resposta (400):

```json
{
  "erro": "O corpo da requisição não é um JSON válido."
}
```

### Alterar

Envie todos os campos:

```bash
curl -s -X PUT http://localhost:3000/api/alunos/13 -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"nome": "Lara Monteiro", "matricula": "2026013", "email": "lara.monteiro@exemplo.com", "curso": "Informática", "serie": "2º ano"}'
```

Resposta (200):

```json
{
  "id": 13,
  "nome": "Lara Monteiro",
  "matricula": "2026013",
  "email": "lara.monteiro@exemplo.com",
  "curso": "Informática",
  "serie": "2º ano"
}
```

### Excluir

```bash
curl -s -X DELETE http://localhost:3000/api/alunos/13 -H "Authorization: Bearer $TOKEN"
```

Resposta (204): sem corpo.

Aluno com empréstimos registrados não pode ser excluído:

```bash
curl -s -X DELETE http://localhost:3000/api/alunos/1 -H "Authorization: Bearer $TOKEN"
```

Resposta (409):

```json
{
  "erro": "Este aluno tem empréstimos registrados e não pode ser excluído."
}
```

## 9. Funcionários

Funcionários são as pessoas que fazem login no sistema.

| Método | Rota | O que faz |
|---|---|---|
| GET | `/api/funcionarios` | lista; aceita `?busca=` (nome ou e-mail) |
| GET | `/api/funcionarios/:id` | um funcionário |
| POST | `/api/funcionarios` | cadastra |
| PUT | `/api/funcionarios/:id` | altera |
| DELETE | `/api/funcionarios/:id` | exclui |

| Campo | Tipo | Regra |
|---|---|---|
| `nome` | texto | obrigatório, até 100 caracteres |
| `email` | texto | obrigatório, e-mail válido, não pode repetir |
| `cargo` | texto | obrigatório, até 60 caracteres |
| `senha` | texto | obrigatória no cadastro, de 6 a 60 caracteres; no `PUT`, só muda se for enviada |

A senha **nunca** aparece nas respostas.

```bash
curl -s http://localhost:3000/api/funcionarios -H "Authorization: Bearer $TOKEN"
```

Resposta (200):

```json
[
  {
    "id": 1,
    "nome": "Marta Ribeiro Lopes",
    "email": "bibliotecaria@exemplo.com",
    "cargo": "Bibliotecária"
  },
  {
    "id": 2,
    "nome": "Paulo Henrique Sales",
    "email": "paulo.sales@exemplo.com",
    "cargo": "Auxiliar de biblioteca"
  },
  {
    "id": 3,
    "nome": "Renata Alves Moura",
    "email": "renata.moura@exemplo.com",
    "cargo": "Coordenadora"
  }
]
```

```bash
curl -s -X POST http://localhost:3000/api/funcionarios -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"nome": "Sérgio Nunes", "email": "sergio.nunes@exemplo.com", "cargo": "Auxiliar de biblioteca", "senha": "senha-do-sergio"}'
```

Resposta (201):

```json
{
  "id": 4,
  "nome": "Sérgio Nunes",
  "email": "sergio.nunes@exemplo.com",
  "cargo": "Auxiliar de biblioteca"
}
```

Alterar sem mandar `senha` mantém a senha antiga:

```bash
curl -s -X PUT http://localhost:3000/api/funcionarios/4 -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"nome": "Sérgio Nunes", "email": "sergio.nunes@exemplo.com", "cargo": "Bibliotecário"}'
```

Resposta (200):

```json
{
  "id": 4,
  "nome": "Sérgio Nunes",
  "email": "sergio.nunes@exemplo.com",
  "cargo": "Bibliotecário"
}
```

Senha curta:

```bash
curl -s -X POST http://localhost:3000/api/funcionarios -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"nome": "Teste", "email": "teste@exemplo.com", "cargo": "Teste", "senha": "123"}'
```

Resposta (400):

```json
{
  "erro": "Dados inválidos.",
  "detalhes": [
    "A senha deve ter pelo menos 6 caracteres."
  ]
}
```

Ninguém pode excluir o próprio usuário:

```bash
curl -s -X DELETE http://localhost:3000/api/funcionarios/1 -H "Authorization: Bearer $TOKEN"
```

Resposta (409):

```json
{
  "erro": "Você não pode excluir o seu próprio usuário."
}
```

Quem registrou empréstimos também não pode ser excluído:

```bash
curl -s -X DELETE http://localhost:3000/api/funcionarios/2 -H "Authorization: Bearer $TOKEN"
```

Resposta (409):

```json
{
  "erro": "Este funcionário registrou empréstimos e não pode ser excluído."
}
```

```bash
curl -s -X DELETE http://localhost:3000/api/funcionarios/4 -H "Authorization: Bearer $TOKEN"
```

Resposta (204): sem corpo.

## 10. Editoras

| Método | Rota | O que faz |
|---|---|---|
| GET | `/api/editoras` | lista; aceita `?busca=` (nome ou cidade) |
| GET | `/api/editoras/:id` | uma editora |
| POST | `/api/editoras` | cadastra |
| PUT | `/api/editoras/:id` | altera |
| DELETE | `/api/editoras/:id` | exclui |

| Campo | Tipo | Regra |
|---|---|---|
| `nome` | texto | obrigatório, até 100 caracteres, não pode repetir |
| `cidade` | texto | obrigatória, até 60 caracteres |

```bash
curl -s http://localhost:3000/api/editoras -H "Authorization: Bearer $TOKEN"
```

Resposta (200):

```json
[
  {
    "id": 1,
    "nome": "Editora Carnaúba Dourada",
    "cidade": "Fortaleza"
  },
  {
    "id": 5,
    "nome": "Editora Farol do Norte",
    "cidade": "Belém"
  },
  {
    "id": 3,
    "nome": "Editora Vento Leste",
    "cidade": "Natal"
  },
  {
    "id": 2,
    "nome": "Livros da Serra Verde",
    "cidade": "Recife"
  },
  {
    "id": 4,
    "nome": "Página Aberta Edições",
    "cidade": "São Paulo"
  }
]
```

```bash
curl -s -X POST http://localhost:3000/api/editoras -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"nome": "Editora Mandacaru", "cidade": "Sobral"}'
```

Resposta (201):

```json
{
  "id": 6,
  "nome": "Editora Mandacaru",
  "cidade": "Sobral"
}
```

```bash
curl -s -X PUT http://localhost:3000/api/editoras/6 -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"nome": "Editora Mandacaru", "cidade": "Crato"}'
```

Resposta (200):

```json
{
  "id": 6,
  "nome": "Editora Mandacaru",
  "cidade": "Crato"
}
```

Nome repetido:

```bash
curl -s -X POST http://localhost:3000/api/editoras -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"nome": "Editora Mandacaru", "cidade": "Fortaleza"}'
```

Resposta (409):

```json
{
  "erro": "Já existe uma editora com este nome."
}
```

Editora com livros não pode ser excluída:

```bash
curl -s -X DELETE http://localhost:3000/api/editoras/1 -H "Authorization: Bearer $TOKEN"
```

Resposta (409):

```json
{
  "erro": "Esta editora tem livros cadastrados e não pode ser excluída."
}
```

```bash
curl -s -X DELETE http://localhost:3000/api/editoras/6 -H "Authorization: Bearer $TOKEN"
```

Resposta (204): sem corpo.

## 11. Livros

| Método | Rota | O que faz |
|---|---|---|
| GET | `/api/livros` | lista em ordem de título; aceita `?busca=` (título, autor ou ISBN) |
| GET | `/api/livros/:id` | um livro |
| POST | `/api/livros` | cadastra |
| PUT | `/api/livros/:id` | altera |
| DELETE | `/api/livros/:id` | exclui |

| Campo | Tipo | Regra |
|---|---|---|
| `titulo` | texto | obrigatório, até 150 caracteres |
| `autor` | texto | obrigatório, até 100 caracteres |
| `isbn` | texto | obrigatório, até 20 caracteres, não pode repetir |
| `ano` | número | obrigatório, inteiro de 1450 até o ano atual |
| `quantidade` | número | obrigatória, inteiro de 0 a 999 (exemplares que a biblioteca tem) |
| `editora_id` | número | obrigatório, id de uma editora que existe |

As respostas trazem também dois campos calculados pela API:

- `editora_nome`: o nome da editora;
- `disponiveis`: exemplares livres = `quantidade` menos os empréstimos
  **agendados** e **emprestados** desse livro.

```bash
curl -s http://localhost:3000/api/livros -H "Authorization: Bearer $TOKEN"
```

Resposta (200), só os 2 primeiros de 15:

```json
[
  {
    "id": 10,
    "titulo": "Administração para Jovens",
    "autor": "Patrícia Moreira",
    "isbn": "978-0-00-000010-0",
    "ano": 2020,
    "quantidade": 2,
    "editora_id": 4,
    "editora_nome": "Página Aberta Edições",
    "disponiveis": 1
  },
  {
    "id": 15,
    "titulo": "Atlas do Ceará Imaginário",
    "autor": "Miguel Torres",
    "isbn": "978-0-00-000015-5",
    "ano": 2014,
    "quantidade": 1,
    "editora_id": 3,
    "editora_nome": "Editora Vento Leste",
    "disponiveis": 1
  }
]
```

```bash
curl -s "http://localhost:3000/api/livros?busca=farol" -H "Authorization: Bearer $TOKEN"
```

Resposta (200):

```json
[
  {
    "id": 6,
    "titulo": "O Farol e a Tempestade",
    "autor": "Miguel Torres",
    "isbn": "978-0-00-000006-6",
    "ano": 2017,
    "quantidade": 1,
    "editora_id": 5,
    "editora_nome": "Editora Farol do Norte",
    "disponiveis": 0
  }
]
```

```bash
curl -s -X POST http://localhost:3000/api/livros -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"titulo": "Algoritmos no Dia a Dia", "autor": "Fernanda Rocha", "isbn": "978-0-00-000016-6", "ano": 2024, "quantidade": 2, "editora_id": 1}'
```

Resposta (201):

```json
{
  "id": 16,
  "titulo": "Algoritmos no Dia a Dia",
  "autor": "Fernanda Rocha",
  "isbn": "978-0-00-000016-6",
  "ano": 2024,
  "quantidade": 2,
  "editora_id": 1,
  "editora_nome": "Editora Carnaúba Dourada",
  "disponiveis": 2
}
```

Números escritos como texto, ano no futuro e editora faltando:

```bash
curl -s -X POST http://localhost:3000/api/livros -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"titulo": "Livro", "autor": "Autor", "isbn": "123", "ano": 3000, "quantidade": "2"}'
```

Resposta (400):

```json
{
  "erro": "Dados inválidos.",
  "detalhes": [
    "O ano deve ser um número inteiro entre 1450 e 2026.",
    "A quantidade deve ser um número inteiro entre 0 e 999.",
    "A editora é obrigatória."
  ]
}
```

Editora que não existe:

```bash
curl -s -X POST http://localhost:3000/api/livros -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"titulo": "Livro", "autor": "Autor", "isbn": "978-0-00-000017-7", "ano": 2020, "quantidade": 1, "editora_id": 99}'
```

Resposta (400):

```json
{
  "erro": "A editora informada não existe."
}
```

```bash
curl -s -X PUT http://localhost:3000/api/livros/16 -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"titulo": "Algoritmos no Dia a Dia", "autor": "Fernanda Rocha", "isbn": "978-0-00-000016-6", "ano": 2024, "quantidade": 4, "editora_id": 1}'
```

Resposta (200):

```json
{
  "id": 16,
  "titulo": "Algoritmos no Dia a Dia",
  "autor": "Fernanda Rocha",
  "isbn": "978-0-00-000016-6",
  "ano": 2024,
  "quantidade": 4,
  "editora_id": 1,
  "editora_nome": "Editora Carnaúba Dourada",
  "disponiveis": 4
}
```

A quantidade não pode ficar menor que os exemplares agendados ou
emprestados (o livro 6 tem 1 exemplar, e ele está emprestado):

```bash
curl -s -X PUT http://localhost:3000/api/livros/6 -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"titulo": "O Farol e a Tempestade", "autor": "Miguel Torres", "isbn": "978-0-00-000006-6", "ano": 2017, "quantidade": 0, "editora_id": 5}'
```

Resposta (409):

```json
{
  "erro": "A quantidade não pode ser menor que 1, o número de exemplares agendados ou emprestados."
}
```

```bash
curl -s -X DELETE http://localhost:3000/api/livros/16 -H "Authorization: Bearer $TOKEN"
```

Resposta (204): sem corpo.

Livro com empréstimos registrados não pode ser excluído:

```bash
curl -s -X DELETE http://localhost:3000/api/livros/1 -H "Authorization: Bearer $TOKEN"
```

Resposta (409):

```json
{
  "erro": "Este livro tem empréstimos registrados e não pode ser excluído."
}
```

## 12. Empréstimos

Um empréstimo liga um aluno, um livro e o funcionário que registrou.
O funcionário vem do token: não precisa mandar.

### Status e mudanças permitidas

| Status | Significa | Datas preenchidas |
|---|---|---|
| `agendado` | o aluno marcou para buscar o livro num dia | `data_retirada_prevista` |
| `emprestado` | o livro está com o aluno | `data_emprestimo`, `data_devolucao_prevista` |
| `devolvido` | o livro voltou para a biblioteca | as anteriores e `data_devolucao` |

```text
  agendado ---- PUT /api/emprestimos/:id/retirada ---> emprestado
  emprestado -- PUT /api/emprestimos/:id/devolucao --> devolvido
```

Um empréstimo pode **começar** como `agendado` ou já como `emprestado`.

| Ação | agendado | emprestado | devolvido |
|---|---|---|---|
| `PUT /:id/retirada` | vira emprestado (200) | 409 "Este livro já foi retirado." | 409 "Este empréstimo já foi devolvido." |
| `PUT /:id/devolucao` | 409 "...ainda não foi retirado..." | vira devolvido (200) | 409 "Este empréstimo já foi devolvido." |
| `PUT /:id` (alterar) | muda aluno, livro e data de retirada | muda só a data de devolução prevista | 409 |
| `DELETE /:id` | exclui (cancela o agendamento) | 409 (registre a devolução antes) | exclui |

**Atrasado** não é um status: é um empréstimo `emprestado` com a
`data_devolucao_prevista` antes de hoje. Toda resposta traz o campo
`atrasado` com `true` ou `false`.

**Exemplares:** um livro só pode ser agendado ou emprestado se tiver
exemplar disponível. Agendados e emprestados ocupam exemplar; devolvidos
liberam.

| Método | Rota | O que faz |
|---|---|---|
| GET | `/api/emprestimos` | lista; aceita `?status=` e `?busca=` (nome do aluno ou título do livro) |
| GET | `/api/emprestimos/:id` | um empréstimo |
| POST | `/api/emprestimos` | agenda ou empresta |
| PUT | `/api/emprestimos/:id` | altera datas (e, se agendado, aluno e livro) |
| PUT | `/api/emprestimos/:id/retirada` | agendado → emprestado |
| PUT | `/api/emprestimos/:id/devolucao` | emprestado → devolvido |
| DELETE | `/api/emprestimos/:id` | exclui (agendado ou devolvido) |

`?status=` aceita `agendado`, `emprestado`, `devolvido` ou `atrasado`.

### Listar

```bash
curl -s "http://localhost:3000/api/emprestimos?status=atrasado" -H "Authorization: Bearer $TOKEN"
```

Resposta (200):

```json
[
  {
    "id": 7,
    "status": "emprestado",
    "atrasado": true,
    "aluno_id": 9,
    "aluno_nome": "Isabela Freitas",
    "livro_id": 6,
    "livro_titulo": "O Farol e a Tempestade",
    "funcionario_id": 2,
    "funcionario_nome": "Paulo Henrique Sales",
    "data_retirada_prevista": null,
    "data_emprestimo": "2026-11-29",
    "data_devolucao_prevista": "2026-12-06",
    "data_devolucao": null
  },
  {
    "id": 8,
    "status": "emprestado",
    "atrasado": true,
    "aluno_id": 10,
    "aluno_nome": "João Batista Melo",
    "livro_id": 11,
    "livro_titulo": "Matemática Financeira Básica",
    "funcionario_id": 1,
    "funcionario_nome": "Marta Ribeiro Lopes",
    "data_retirada_prevista": null,
    "data_emprestimo": "2026-12-01",
    "data_devolucao_prevista": "2026-12-08",
    "data_devolucao": null
  }
]
```

```bash
curl -s "http://localhost:3000/api/emprestimos?status=perdido" -H "Authorization: Bearer $TOKEN"
```

Resposta (400):

```json
{
  "erro": "Status inválido. Use agendado, emprestado, devolvido ou atrasado."
}
```

### Agendar

Corpo: `aluno_id`, `livro_id`, `status` = `"agendado"` e
`data_retirada_prevista` (de hoje em diante). Troque a data do exemplo por
uma data de hoje em diante.

```bash
curl -s -X POST http://localhost:3000/api/emprestimos -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"aluno_id": 1, "livro_id": 2, "status": "agendado", "data_retirada_prevista": "2099-12-31"}'
```

Resposta (201):

```json
{
  "id": 11,
  "status": "agendado",
  "atrasado": false,
  "aluno_id": 1,
  "aluno_nome": "Ana Souza",
  "livro_id": 2,
  "livro_titulo": "JavaScript Passo a Passo",
  "funcionario_id": 1,
  "funcionario_nome": "Marta Ribeiro Lopes",
  "data_retirada_prevista": "2099-12-31",
  "data_emprestimo": null,
  "data_devolucao_prevista": null,
  "data_devolucao": null
}
```

### Registrar a retirada

Pode mandar `data_devolucao_prevista`; sem ela, a devolução fica para daqui
a 7 dias.

```bash
curl -s -X PUT http://localhost:3000/api/emprestimos/11/retirada -H "Authorization: Bearer $TOKEN"
```

Resposta (200):

```json
{
  "id": 11,
  "status": "emprestado",
  "atrasado": false,
  "aluno_id": 1,
  "aluno_nome": "Ana Souza",
  "livro_id": 2,
  "livro_titulo": "JavaScript Passo a Passo",
  "funcionario_id": 1,
  "funcionario_nome": "Marta Ribeiro Lopes",
  "data_retirada_prevista": "2099-12-31",
  "data_emprestimo": "2026-12-11",
  "data_devolucao_prevista": "2026-12-18",
  "data_devolucao": null
}
```

De novo:

```bash
curl -s -X PUT http://localhost:3000/api/emprestimos/11/retirada -H "Authorization: Bearer $TOKEN"
```

Resposta (409):

```json
{
  "erro": "Este livro já foi retirado."
}
```

### Alterar

Com o livro já emprestado, só a `data_devolucao_prevista` muda:

```bash
curl -s -X PUT http://localhost:3000/api/emprestimos/11 -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"data_devolucao_prevista": "2099-12-31"}'
```

Resposta (200):

```json
{
  "id": 11,
  "status": "emprestado",
  "atrasado": false,
  "aluno_id": 1,
  "aluno_nome": "Ana Souza",
  "livro_id": 2,
  "livro_titulo": "JavaScript Passo a Passo",
  "funcionario_id": 1,
  "funcionario_nome": "Marta Ribeiro Lopes",
  "data_retirada_prevista": "2099-12-31",
  "data_emprestimo": "2026-12-11",
  "data_devolucao_prevista": "2099-12-31",
  "data_devolucao": null
}
```

O status não muda por esta rota:

```bash
curl -s -X PUT http://localhost:3000/api/emprestimos/11 -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"status": "devolvido"}'
```

Resposta (409):

```json
{
  "erro": "O status não muda por esta rota. Use PUT /api/emprestimos/:id/retirada ou PUT /api/emprestimos/:id/devolucao."
}
```

### Registrar a devolução

```bash
curl -s -X PUT http://localhost:3000/api/emprestimos/11/devolucao -H "Authorization: Bearer $TOKEN"
```

Resposta (200):

```json
{
  "id": 11,
  "status": "devolvido",
  "atrasado": false,
  "aluno_id": 1,
  "aluno_nome": "Ana Souza",
  "livro_id": 2,
  "livro_titulo": "JavaScript Passo a Passo",
  "funcionario_id": 1,
  "funcionario_nome": "Marta Ribeiro Lopes",
  "data_retirada_prevista": "2099-12-31",
  "data_emprestimo": "2026-12-11",
  "data_devolucao_prevista": "2099-12-31",
  "data_devolucao": "2026-12-11"
}
```

Devolver um livro agendado, que ainda não foi retirado (o empréstimo 10 é
um agendamento):

```bash
curl -s -X PUT http://localhost:3000/api/emprestimos/10/devolucao -H "Authorization: Bearer $TOKEN"
```

Resposta (409):

```json
{
  "erro": "Este livro ainda não foi retirado. Registre a retirada antes da devolução."
}
```

### Emprestar na hora

Com `status` = `"emprestado"`, o aluno já sai com o livro. A
`data_devolucao_prevista` é opcional (sem ela: daqui a 7 dias).

```bash
curl -s -X POST http://localhost:3000/api/emprestimos -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"aluno_id": 2, "livro_id": 1, "status": "emprestado"}'
```

Resposta (201):

```json
{
  "id": 12,
  "status": "emprestado",
  "atrasado": false,
  "aluno_id": 2,
  "aluno_nome": "Bruno Lima",
  "livro_id": 1,
  "livro_titulo": "Lógica de Programação para Iniciantes",
  "funcionario_id": 1,
  "funcionario_nome": "Marta Ribeiro Lopes",
  "data_retirada_prevista": null,
  "data_emprestimo": "2026-12-11",
  "data_devolucao_prevista": "2026-12-18",
  "data_devolucao": null
}
```

Livro sem exemplar disponível:

```bash
curl -s -X POST http://localhost:3000/api/emprestimos -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"aluno_id": 3, "livro_id": 6, "status": "emprestado"}'
```

Resposta (409):

```json
{
  "erro": "Não há exemplar disponível deste livro."
}
```

Dados faltando ou datas erradas:

```bash
curl -s -X POST http://localhost:3000/api/emprestimos -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"aluno_id": 3, "status": "agendado", "data_retirada_prevista": "31/12/2099"}'
```

Resposta (400):

```json
{
  "erro": "Dados inválidos.",
  "detalhes": [
    "O livro é obrigatório.",
    "A data de retirada prevista deve estar no formato AAAA-MM-DD."
  ]
}
```

Aluno que não existe:

```bash
curl -s -X POST http://localhost:3000/api/emprestimos -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"aluno_id": 99, "livro_id": 1, "status": "emprestado"}'
```

Resposta (400):

```json
{
  "erro": "O aluno informado não existe."
}
```

### Excluir

Com o livro ainda com o aluno:

```bash
curl -s -X DELETE http://localhost:3000/api/emprestimos/12 -H "Authorization: Bearer $TOKEN"
```

Resposta (409):

```json
{
  "erro": "Este livro está com o aluno. Registre a devolução antes de excluir."
}
```

Cancelar um agendamento:

```bash
curl -s -X DELETE http://localhost:3000/api/emprestimos/10 -H "Authorization: Bearer $TOKEN"
```

Resposta (204): sem corpo.

## 13. Resumo para o painel

`GET /api/resumo` devolve os números para a tela inicial.

```bash
curl -s http://localhost:3000/api/resumo -H "Authorization: Bearer $TOKEN"
```

Resposta (200):

```json
{
  "alunos": 12,
  "funcionarios": 3,
  "editoras": 5,
  "livros": 15,
  "exemplares": 33,
  "disponiveis": 27,
  "agendados": 1,
  "emprestados": 5,
  "atrasados": 2,
  "devolvidos": 5
}
```

> Esta resposta é a de depois de todos os exemplos anteriores deste README.
> Com o banco recém-criado (`npm run banco`), os empréstimos são:
> `"agendados": 2`, `"emprestados": 4`, `"atrasados": 2` e `"devolvidos": 4`.

| Campo | Significa |
|---|---|
| `alunos`, `funcionarios`, `editoras`, `livros` | quantos cadastros existem |
| `exemplares` | soma das quantidades de todos os livros |
| `disponiveis` | exemplares livres (sem agendamento nem empréstimo) |
| `agendados`, `emprestados`, `devolvidos` | empréstimos em cada status |
| `atrasados` | emprestados com a devolução prevista antes de hoje |

## 14. Problemas comuns

| Mensagem ou sintoma | O que fazer |
|---|---|
| `Arquivo .env não encontrado...` | Faça o passo 1 da [seção 2](#2-primeira-vez-deixando-a-api-rodando): `cp .env.example .env`. |
| `Esta API precisa do Node.js 22 ou mais novo...` | O Node.js do computador é antigo (talvez o do `apt`). Instale o Node.js 24 como na aula 01 ou na [seção 1](#1-o-que-precisa-estar-instalado). |
| `Não foi possível conectar ao MariaDB em 127.0.0.1:3306...` | O MariaDB está desligado ou não está instalado. O professor liga com `sudo systemctl start mariadb` (ou instala, [seção 1](#1-o-que-precisa-estar-instalado)). Se o MariaDB usa outra porta, mude `DB_PORTA` no `.env`. |
| `O MariaDB recusou o usuário "biblioteca" ou a senha...` | A senha no `.env` está errada (ou vazia): escreva depois de `DB_SENHA=` a senha que o professor passou. Se aparecer `"root"`, volte `DB_USUARIO=biblioteca`: no Linux Mint, o `root` não entra pela API. Se a senha estiver certa, o usuário não foi criado ([seção 1](#1-o-que-precisa-estar-instalado)). |
| `O usuário "biblioteca" não tem permissão no banco...` | Faltou o `GRANT` da preparação do laboratório, ou `DB_NOME` no `.env` não começa com `biblioteca`. |
| `O banco "biblioteca" não existe...` | Rode `npm run banco`. |
| `O banco "biblioteca" existe, mas está sem as tabelas...` | Rode `npm run banco`. |
| `A porta 3000 já está em uso...` | A API já está rodando em outro terminal (feche-o com Ctrl+C) ou outro programa usa a porta: mude `PORTA` no `.env`. |
| `Command 'node' not found` ou `node: command not found` (ou em português) | O Node.js não está instalado, ou o terminal foi aberto antes da instalação: feche e abra o terminal (no VS Code, feche e abra o VS Code). |
| `npm install` fica parado ou dá erro de rede | Confira a internet. Se a escola usa proxy, o `npm` precisa ser configurado para ele (pergunte ao responsável pela rede). |
| `Cannot find package 'express'` (ou outro pacote) | Faltou o `npm install` nesta pasta. |
| Resposta 401 "Sessão expirada" | O token passou de 8 horas. Faça login de novo. |
| Resposta 500 "Erro interno no servidor..." | Leia a mensagem: quase sempre é o MariaDB desligado. O terminal da API também mostra o erro. |
| No React: erro de CORS no console do navegador | Abra o React pelo endereço do Vite (`http://localhost:5173`). Outro endereço precisa entrar em `CORS_ORIGENS` no `.env`. |

## 15. Para conferir no laboratório

Estes pontos não puderam ser testados fora do laboratório. A API e o banco
foram testados com o MariaDB das bases do Linux Mint 21 e 22 (10.6.23 e
10.11.14); a instalação do Node.js e o roteiro da aula 01, só na base do
Mint 22 (Ubuntu 24.04).

- [ ] A versão do Linux Mint (21 ou 22) e o processador das máquinas (`x86_64`).
- [ ] Quem tem a senha de administrador (`sudo`) para a preparação do laboratório.
- [ ] O `apt install` e o download do Node.js funcionam com a rede da escola.
- [ ] As portas 3000 e 3306 estão livres.
- [ ] O `npm install` funciona com o proxy ou a rede da escola; e sem internet, não funciona.
- [ ] Quanto tempo o `npm install` leva em cada máquina.
- [ ] A extensão REST Client pode ser instalada.
- [ ] A pasta pessoal dos alunos continua lá depois que o computador desliga.
- [ ] O plano B do pendrive (se a rede não deixar baixar).

## 16. Como a API é organizada

Só para quem tiver curiosidade (a disciplina não pede para mexer aqui):

```text
api-biblioteca/
├── banco/biblioteca.sql      script que cria as tabelas e os dados de exemplo
├── scripts/
│   ├── recriar-banco.js      o "npm run banco": confere a versão do Node.js e chama o recriar.js
│   └── recriar.js            apaga e cria o banco
├── src/
│   ├── servidor.js           o "npm start": confere a versão do Node.js e chama o ligar-api.js
│   ├── versao-do-node.js     a conferência da versão (funciona até no Node.js antigo)
│   ├── ligar-api.js          confere o banco e liga a API
│   ├── app.js                junta as rotas
│   ├── config.js             lê o .env
│   ├── banco.js              conexão com o MariaDB
│   ├── validacao.js          confere os dados que chegam
│   ├── respostas.js          formato das respostas de erro
│   ├── middlewares/          token e tratamento de erros
│   └── rotas/                uma rota para cada assunto
├── testes/                   testes automáticos (npm test)
├── requisicoes.http          exemplos para o REST Client
├── .env.example              modelo de configuração
└── package.json              dependências e comandos
```

Dependências: `express` (servidor), `mysql2` (MariaDB), `bcryptjs` (hash
das senhas), `jsonwebtoken` (token) e `cors` (permite o React chamar a API).
