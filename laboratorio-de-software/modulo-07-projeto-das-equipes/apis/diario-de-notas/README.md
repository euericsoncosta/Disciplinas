# API do Diário de Notas

API pronta para o **projeto das equipes** da disciplina **Laboratório de Software**. Ela guarda os dados
de «Diário de Notas» (alunos, disciplinas, avaliações, notas) e responde em JSON.

Na disciplina, **ninguém escreve back-end**: a API já vem pronta. O trabalho da equipe é fazer as telas
em React que conversam com ela.

- Feita com Node.js, Express e MariaDB. É da **mesma família** da API da biblioteca (mesmo jeito de logar,
  de enviar o token e de mostrar erros), com outro assunto e **outra porta (3005)**.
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
11. [Disciplinas](#11-disciplinas)
12. [Notas](#12-notas)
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
não como "qualquer letra". Assim a permissão vale só para bancos `escola_...` (como `escola_diario` e o `escola_diario_teste` do
`npm test`) e **nunca** para o `biblioteca`. Para conferir:

```bash
sudo mariadb -e "SHOW GRANTS FOR 'biblioteca'@'localhost'"
```

A saída deve ter uma linha com `` `escola\_%`.* `` (e a de `` `biblioteca%`.* ``). Se o usuário `biblioteca` ainda não
existe nesta máquina, crie primeiro como está no README da API da biblioteca.

> **Conferir no laboratório:** rode o `GRANT` e o `SHOW GRANTS` numa máquina de aluno, e confirme que o aluno
> consegue rodar `npm run banco` desta API sem `sudo`.

## 2. Primeira vez: deixando a API rodando

Abra o terminal na pasta `diario-de-notas` (no VS Code: menu *Terminal > New Terminal*).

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

**Passo 3.** Crie o banco **escola_diario** com os dados de exemplo:

```bash
npm run banco
```

Deve aparecer:

```text
> api-diario-de-notas@1.0.0 banco
> node scripts/recriar-banco.js

Recriando o banco "escola_diario" em 127.0.0.1:3306...
Pronto! 2 funcionários, 6 alunos, 4 disciplinas, 9 avaliações e 31 notas.
```

**Passo 4.** Ligue a API:

```bash
npm start
```

Deve aparecer:

```text
> api-diario-de-notas@1.0.0 start
> node src/servidor.js

API do Diário de Notas rodando em http://localhost:3005
Para parar, aperte Ctrl+C neste terminal.
```

Deixe esse terminal aberto. Em **outro** terminal, confira que é a API certa:

```bash
curl -s http://localhost:3005/api
```

Resposta (200):

```json
{
  "api": "diario-de-notas",
  "titulo": "Diário de Notas",
  "porta": 3005
}
```

A resposta precisa mostrar o `api` e a `porta` desta API.

## 3. Usuário de exemplo

| E-mail | Senha |
|---|---|
| `diario@exemplo.com` | `diario123` |

O outro funcionário de exemplo (`eduardo.reis@exemplo.com`) usa a mesma senha. A senha é **só para uso local**; no banco ela
fica guardada com hash (bcrypt).

## 4. Os três comandos

| Comando | O que faz |
|---|---|
| `npm start` | liga a API em `http://localhost:3005` |
| `npm run banco` | **apaga** o banco `escola_diario` e cria de novo, com os dados de exemplo (não mexe em nenhum outro banco) |
| `npm test` | roda os testes automáticos (usa outro banco, `escola_diario_teste`, e não mexe no seu) |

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
curl -s -X POST http://localhost:3005/api/login -H "Content-Type: application/json" -d '{"email": "diario@exemplo.com", "senha": "diario123"}'
```

Resposta (200):

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwiaWF0IjoxNzk2NjAwMDAwLCJleHAiOjE3OTY2Mjg4MDB9.exemplo-de-assinatura-do-token",
  "funcionario": {
    "id": 1,
    "nome": "Sandra Regina Peixoto",
    "email": "diario@exemplo.com",
    "cargo": "Coordenadora pedagógica"
  }
}
```

Copie o token (o texto grande entre aspas, sem as aspas) e guarde numa variável do terminal:

```bash
TOKEN="cole-aqui-o-token"
```

Os outros exemplos usam `$TOKEN`. A variável vale só naquele terminal.

## 6. Regras que valem para todas as rotas

- Endereço base: `http://localhost:3005/api`.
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
curl -s http://localhost:3005/api/notas
```

Resposta (401):

```json
{
  "erro": "Token não enviado. Faça login e envie o cabeçalho Authorization: Bearer <token>."
}
```

## 7. Qual API está respondendo?

`GET /api` **não precisa de token** e diz qual API está ligada naquela porta. Serve para descobrir se você ligou
a API certa (por exemplo, se a porta 3005 está com a API da biblioteca ou de outra equipe):

```bash
curl -s http://localhost:3005/api
```

Resposta (200):

```json
{
  "api": "diario-de-notas",
  "titulo": "Diário de Notas",
  "porta": 3005
}
```

## 8. Login e perfil

| Método | Rota | O que faz |
|---|---|---|
| POST | `/api/login` | confere e-mail e senha e devolve o token |
| GET | `/api/perfil` | dados de quem está logado |

Senha errada:

```bash
curl -s -X POST http://localhost:3005/api/login -H "Content-Type: application/json" -d '{"email": "diario@exemplo.com", "senha": "errada"}'
```

Resposta (401):

```json
{
  "erro": "E-mail ou senha incorretos."
}
```

Sem e-mail e sem senha:

```bash
curl -s -X POST http://localhost:3005/api/login -H "Content-Type: application/json" -d '{}'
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
curl -s http://localhost:3005/api/perfil -H "Authorization: Bearer $TOKEN"
```

Resposta (200):

```json
{
  "id": 1,
  "nome": "Sandra Regina Peixoto",
  "email": "diario@exemplo.com",
  "cargo": "Coordenadora pedagógica"
}
```

## 9. Resumo para o painel

`GET /api/resumo` devolve só números, para os cartões do painel. A resposta completa está no
[fim da seção 12](#12-notas), porque os números dependem do que foi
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
| `turma` | texto | obrigatório, até 40 caracteres |

### Listar

```bash
curl -s http://localhost:3005/api/alunos -H "Authorization: Bearer $TOKEN"
```

Resposta (200), só os 2 primeiros de 6:

```json
[
  {
    "id": 1,
    "nome": "Alice Ferraz Nobre",
    "matricula": "20260201",
    "turma": "2º Informática A"
  },
  {
    "id": 2,
    "nome": "Bernardo Cunha Lopes",
    "matricula": "20260202",
    "turma": "2º Informática A"
  }
]
```

Procurar:

```bash
curl -s "http://localhost:3005/api/alunos?busca=Ferraz" -H "Authorization: Bearer $TOKEN"
```

Resposta (200):

```json
[
  {
    "id": 1,
    "nome": "Alice Ferraz Nobre",
    "matricula": "20260201",
    "turma": "2º Informática A"
  }
]
```

> Quando o endereço tem `?`, coloque o endereço entre aspas.

### Buscar um aluno

```bash
curl -s http://localhost:3005/api/alunos/1 -H "Authorization: Bearer $TOKEN"
```

Resposta (200):

```json
{
  "id": 1,
  "nome": "Alice Ferraz Nobre",
  "matricula": "20260201",
  "turma": "2º Informática A"
}
```

Id que não existe:

```bash
curl -s http://localhost:3005/api/alunos/999 -H "Authorization: Bearer $TOKEN"
```

Resposta (404):

```json
{
  "erro": "Aluno não encontrado."
}
```

### Cadastrar

```bash
curl -s -X POST http://localhost:3005/api/alunos -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"nome": "Gabriela Teles Moraes", "matricula": "20260207", "turma": "2º Informática A"}'
```

Resposta (201):

```json
{
  "id": 7,
  "nome": "Gabriela Teles Moraes",
  "matricula": "20260207",
  "turma": "2º Informática A"
}
```

Repetindo a matrícula de um aluno que já existe:

```bash
curl -s -X POST http://localhost:3005/api/alunos -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"nome": "Gabriela Teles Moraes", "matricula": "20260201", "turma": "2º Informática A"}'
```

Resposta (409):

```json
{
  "erro": "Já existe um aluno com esta matrícula."
}
```

Sem os campos:

```bash
curl -s -X POST http://localhost:3005/api/alunos -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{}'
```

Resposta (400):

```json
{
  "erro": "Dados inválidos.",
  "detalhes": [
    "O nome é obrigatório.",
    "A matrícula é obrigatória.",
    "A turma é obrigatória."
  ]
}
```

### Alterar

Troque todos os campos (no cadastro acima o id novo foi o 7):

```bash
curl -s -X PUT http://localhost:3005/api/alunos/7 -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"nome": "Gabriela Teles Moraes", "matricula": "20260207", "turma": "2º Informática B"}'
```

Resposta (200):

```json
{
  "id": 7,
  "nome": "Gabriela Teles Moraes",
  "matricula": "20260207",
  "turma": "2º Informática B"
}
```

### Excluir

```bash
curl -s -X DELETE http://localhost:3005/api/alunos/7 -H "Authorization: Bearer $TOKEN"
```

Resposta (204): sem corpo.

Excluir um aluno que já tem notas (regra: não pode):

```bash
curl -s -X DELETE http://localhost:3005/api/alunos/1 -H "Authorization: Bearer $TOKEN"
```

Resposta (409):

```json
{
  "erro": "Este aluno tem notas lançadas e não pode ser excluído."
}
```

## 11. Disciplinas

| Método | Rota | O que faz |
|---|---|---|
| GET | `/api/disciplinas` | lista em ordem de nome; aceita `?busca=` (nome ou professor) |
| GET | `/api/disciplinas/:id` | uma disciplina |
| POST | `/api/disciplinas` | cadastra |
| PUT | `/api/disciplinas/:id` | altera |
| DELETE | `/api/disciplinas/:id` | exclui |

Campos:

| Campo | Tipo | Regra |
|---|---|---|
| `nome` | texto | obrigatório, até 60 caracteres, não pode repetir |
| `professor` | texto | obrigatório, até 100 caracteres |

### Listar

```bash
curl -s http://localhost:3005/api/disciplinas -H "Authorization: Bearer $TOKEN"
```

Resposta (200), só os 2 primeiros de 4:

```json
[
  {
    "id": 4,
    "nome": "Banco de Dados",
    "professor": "Henrique Salles Vaz"
  },
  {
    "id": 1,
    "nome": "Matemática",
    "professor": "Rosana Pimentel Costa"
  }
]
```

Procurar:

```bash
curl -s "http://localhost:3005/api/disciplinas?busca=Matemática" -H "Authorization: Bearer $TOKEN"
```

Resposta (400):

```json
null
```

> Quando o endereço tem `?`, coloque o endereço entre aspas.

### Buscar uma disciplina

```bash
curl -s http://localhost:3005/api/disciplinas/1 -H "Authorization: Bearer $TOKEN"
```

Resposta (200):

```json
{
  "id": 1,
  "nome": "Matemática",
  "professor": "Rosana Pimentel Costa"
}
```

Id que não existe:

```bash
curl -s http://localhost:3005/api/disciplinas/999 -H "Authorization: Bearer $TOKEN"
```

Resposta (404):

```json
{
  "erro": "Disciplina não encontrada."
}
```

### Cadastrar

```bash
curl -s -X POST http://localhost:3005/api/disciplinas -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"nome": "Redes de Computadores", "professor": "Marisa Tavares Leite"}'
```

Resposta (201):

```json
{
  "id": 5,
  "nome": "Redes de Computadores",
  "professor": "Marisa Tavares Leite"
}
```

Repetindo o nome de uma disciplina que já existe:

```bash
curl -s -X POST http://localhost:3005/api/disciplinas -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"nome": "Matemática", "professor": "Marisa Tavares Leite"}'
```

Resposta (409):

```json
{
  "erro": "Já existe uma disciplina com este nome."
}
```

Sem os campos:

```bash
curl -s -X POST http://localhost:3005/api/disciplinas -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{}'
```

Resposta (400):

```json
{
  "erro": "Dados inválidos.",
  "detalhes": [
    "O nome é obrigatório.",
    "O professor é obrigatório."
  ]
}
```

### Alterar

Troque todos os campos (no cadastro acima o id novo foi o 5):

```bash
curl -s -X PUT http://localhost:3005/api/disciplinas/5 -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"nome": "Redes de Computadores", "professor": "Cláudio Prado Neto"}'
```

Resposta (200):

```json
{
  "id": 5,
  "nome": "Redes de Computadores",
  "professor": "Cláudio Prado Neto"
}
```

### Excluir

```bash
curl -s -X DELETE http://localhost:3005/api/disciplinas/5 -H "Authorization: Bearer $TOKEN"
```

Resposta (204): sem corpo.

Excluir uma disciplina que já tem avaliacoes (regra: não pode):

```bash
curl -s -X DELETE http://localhost:3005/api/disciplinas/1 -H "Authorization: Bearer $TOKEN"
```

Resposta (409):

```json
{
  "erro": "Esta disciplina tem avaliações registradas e não pode ser excluída."
}
```

## 12. Notas

É aqui que está a **regra de negócio** da API. Cada disciplina tem **avaliações** (provas, trabalhos), e cada avaliação tem um
**peso**. O aluno recebe uma **nota** em cada avaliação, e o **boletim** calcula a média ponderada e a situação do aluno.

Há três regras, e a API confere as três:

1. **Os pesos de uma disciplina somam 100, no máximo.** Enquanto a soma é menor que 100, a disciplina está com os **pesos
   incompletos** e não tem média. Quando chega a 100, a média passa a valer.
2. **A nota vai de 0 a 10, com no máximo uma casa decimal** (7.5 vale; 7.25 é recusada). Cada aluno tem **uma nota por avaliação**.
3. **A situação vem da média**, já arredondada para uma casa decimal.

### Como a nota é escrita

| Onde | Como aparece | Exemplo |
|---|---|---|
| API (JSON) | **número**, com **ponto** | `7.5`, `10`, `0` |
| Banco | `DECIMAL(3,1)` | `7.5`, `10.0` |
| Tela | **texto**, com **vírgula** e **uma casa** | «7,5», «10,0», «0,0» |

A API **nunca** aceita a nota como texto (`"7,5"` e `"7.5"` entre aspas são recusados) e **nunca** arredonda em silêncio
(`7.25` é recusado). Quem troca a vírgula pelo ponto é a **tela**, antes de enviar, e quem mostra a vírgula é a tela, ao
mostrar. Isso vale para **todas** as telas do projeto.

### Avaliações

| Método | Rota | O que faz |
|---|---|---|
| GET | `/api/avaliacoes` | lista na ordem do cadastro; aceita `?disciplina_id=` |
| GET | `/api/avaliacoes/:id` | uma avaliação |
| POST | `/api/avaliacoes` | cria (`disciplina_id`, `nome`, `peso` de 1 a 100) |
| PUT | `/api/avaliacoes/:id` | troca só `nome` e `peso` (a disciplina não muda) |
| DELETE | `/api/avaliacoes/:id` | exclui uma avaliação **sem notas** |

```bash
curl -s "http://localhost:3005/api/avaliacoes?disciplina_id=4" -H "Authorization: Bearer $TOKEN"
```

Resposta (200):

```json
[
  {
    "id": 8,
    "disciplina_id": 4,
    "disciplina_nome": "Banco de Dados",
    "nome": "Modelagem",
    "peso": 40
  },
  {
    "id": 9,
    "disciplina_id": 4,
    "disciplina_nome": "Banco de Dados",
    "nome": "Consultas",
    "peso": 30
  }
]
```

Banco de Dados soma **70** (40 + 30): falta uma avaliação. Criar uma de peso 30 completa os 100:

```bash
curl -s -X POST http://localhost:3005/api/avaliacoes -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"disciplina_id": 4, "nome": "Prova final", "peso": 30}'
```

Resposta (201):

```json
{
  "id": 10,
  "disciplina_id": 4,
  "disciplina_nome": "Banco de Dados",
  "nome": "Prova final",
  "peso": 30
}
```

Agora a soma é 100 e qualquer peso a mais é recusado:

```bash
curl -s -X POST http://localhost:3005/api/avaliacoes -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"disciplina_id": 4, "nome": "Extra", "peso": 1}'
```

Resposta (409):

```json
{
  "erro": "A soma dos pesos da disciplina \"Banco de Dados\" não pode passar de 100 (já são 100 e esta avaliação tem peso 1)."
}
```

Avaliação que já tem notas não pode ser excluída:

```bash
curl -s -X DELETE http://localhost:3005/api/avaliacoes/1 -H "Authorization: Bearer $TOKEN"
```

Resposta (409):

```json
{
  "erro": "Esta avaliação tem notas lançadas e não pode ser excluída."
}
```

### Notas

| Método | Rota | O que faz |
|---|---|---|
| GET | `/api/notas` | lista na ordem do lançamento; aceita `?aluno_id=`, `?avaliacao_id=` e `?disciplina_id=` |
| GET | `/api/notas/:id` | uma nota |
| POST | `/api/notas` | lança a nota de um aluno em uma avaliação |
| PUT | `/api/notas/:id` | troca só o `valor` |
| DELETE | `/api/notas/:id` | exclui a nota |

Campos do lançamento (`POST`):

| Campo | Tipo | Regra |
|---|---|---|
| `aluno_id` | número inteiro | obrigatório, o id de um aluno que existe |
| `avaliacao_id` | número inteiro | obrigatório, o id de uma avaliação que existe |
| `valor` | **número** | obrigatório, de 0 a 10, com no máximo uma casa decimal |

A resposta traz também `id`, os nomes do aluno, da avaliação e da disciplina, o `peso` e o funcionário que lançou.

```bash
curl -s "http://localhost:3005/api/notas?disciplina_id=1" -H "Authorization: Bearer $TOKEN"
```

Resposta (200), só os 2 primeiros de 14:

```json
[
  {
    "id": 1,
    "aluno_id": 1,
    "aluno_nome": "Alice Ferraz Nobre",
    "avaliacao_id": 1,
    "avaliacao_nome": "Prova 1",
    "peso": 30,
    "disciplina_id": 1,
    "disciplina_nome": "Matemática",
    "valor": 8.5,
    "funcionario_id": 1,
    "funcionario_nome": "Sandra Regina Peixoto"
  },
  {
    "id": 2,
    "aluno_id": 1,
    "aluno_nome": "Alice Ferraz Nobre",
    "avaliacao_id": 2,
    "avaliacao_nome": "Prova 2",
    "peso": 30,
    "disciplina_id": 1,
    "disciplina_nome": "Matemática",
    "valor": 9,
    "funcionario_id": 1,
    "funcionario_nome": "Sandra Regina Peixoto"
  }
]
```

Lançar a nota da Eduarda (aluno 5) na Prova 1 de Matemática:

```bash
curl -s -X POST http://localhost:3005/api/notas -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"aluno_id": 5, "avaliacao_id": 1, "valor": 7.5}'
```

Resposta (201):

```json
{
  "id": 32,
  "aluno_id": 5,
  "aluno_nome": "Eduarda Rocha Vilela",
  "avaliacao_id": 1,
  "avaliacao_nome": "Prova 1",
  "peso": 30,
  "disciplina_id": 1,
  "disciplina_nome": "Matemática",
  "valor": 7.5,
  "funcionario_id": 1,
  "funcionario_nome": "Sandra Regina Peixoto"
}
```

**A mesma nota de novo** (cada aluno tem uma nota por avaliação):

```bash
curl -s -X POST http://localhost:3005/api/notas -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"aluno_id": 5, "avaliacao_id": 1, "valor": 7.5}'
```

Resposta (409):

```json
{
  "erro": "O aluno \"Eduarda Rocha Vilela\" já tem nota na avaliação \"Prova 1\". Altere a nota que já existe."
}
```

**Duas casas decimais** (nada é arredondado em silêncio):

```bash
curl -s -X POST http://localhost:3005/api/notas -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"aluno_id": 5, "avaliacao_id": 2, "valor": 7.25}'
```

Resposta (400):

```json
{
  "erro": "Dados inválidos.",
  "detalhes": [
    "A nota deve ser um número entre 0 e 10, com no máximo uma casa decimal."
  ]
}
```

**Nota acima de 10:**

```bash
curl -s -X POST http://localhost:3005/api/notas -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"aluno_id": 5, "avaliacao_id": 2, "valor": 11}'
```

Resposta (400):

```json
{
  "erro": "Dados inválidos.",
  "detalhes": [
    "A nota deve ser um número entre 0 e 10, com no máximo uma casa decimal."
  ]
}
```

**Nota como texto** (a vírgula é só da tela):

```bash
curl -s -X POST http://localhost:3005/api/notas -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"aluno_id": 5, "avaliacao_id": 2, "valor": "7,5"}'
```

Resposta (400):

```json
{
  "erro": "Dados inválidos.",
  "detalhes": [
    "A nota deve ser um número entre 0 e 10, com no máximo uma casa decimal."
  ]
}
```

**Sem os campos:**

```bash
curl -s -X POST http://localhost:3005/api/notas -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{}'
```

Resposta (400):

```json
{
  "erro": "Dados inválidos.",
  "detalhes": [
    "O aluno é obrigatório.",
    "A avaliação é obrigatória.",
    "A nota é obrigatória."
  ]
}
```

**Aluno que não existe:**

```bash
curl -s -X POST http://localhost:3005/api/notas -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"aluno_id": 999, "avaliacao_id": 1, "valor": 7.5}'
```

Resposta (400):

```json
{
  "erro": "O aluno informado não existe."
}
```

Alterar a nota que acabamos de lançar (7,5 para 8,0). O `id` é o da resposta do lançamento:

```bash
curl -s -X PUT http://localhost:3005/api/notas/32 -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"valor": 8.0}'
```

Resposta (200):

```json
{
  "id": 32,
  "aluno_id": 5,
  "aluno_nome": "Eduarda Rocha Vilela",
  "avaliacao_id": 1,
  "avaliacao_nome": "Prova 1",
  "peso": 30,
  "disciplina_id": 1,
  "disciplina_nome": "Matemática",
  "valor": 8,
  "funcionario_id": 1,
  "funcionario_nome": "Sandra Regina Peixoto"
}
```

### Boletim

`GET /api/alunos/:id/boletim` devolve, para cada disciplina que tem avaliações, a `soma_pesos`, a `media` e a `situacao`.
O boletim da Alice (aluno 1), que tem nota em tudo:

```bash
curl -s http://localhost:3005/api/alunos/1/boletim -H "Authorization: Bearer $TOKEN"
```

Resposta (200):

```json
{
  "aluno_id": 1,
  "aluno_nome": "Alice Ferraz Nobre",
  "disciplinas": [
    {
      "disciplina_id": 1,
      "disciplina_nome": "Matemática",
      "avaliacoes": [
        {
          "avaliacao_id": 1,
          "nome": "Prova 1",
          "peso": 30,
          "nota": 8.5
        },
        {
          "avaliacao_id": 2,
          "nome": "Prova 2",
          "peso": 30,
          "nota": 9
        },
        {
          "avaliacao_id": 3,
          "nome": "Trabalho",
          "peso": 40,
          "nota": 10
        }
      ],
      "soma_pesos": 100,
      "media": 9.3,
      "situacao": "aprovado"
    },
    {
      "disciplina_id": 2,
      "disciplina_nome": "Português",
      "avaliacoes": [
        {
          "avaliacao_id": 4,
          "nome": "Redação",
          "peso": 50,
          "nota": 7
        },
        {
          "avaliacao_id": 5,
          "nome": "Prova",
          "peso": 50,
          "nota": 6.5
        }
      ],
      "soma_pesos": 100,
      "media": 6.8,
      "situacao": "recuperacao"
    },
    {
      "disciplina_id": 3,
      "disciplina_nome": "Programação",
      "avaliacoes": [
        {
          "avaliacao_id": 6,
          "nome": "Projeto",
          "peso": 60,
          "nota": 9.5
        },
        {
          "avaliacao_id": 7,
          "nome": "Prova prática",
          "peso": 40,
          "nota": 8
        }
      ],
      "soma_pesos": 100,
      "media": 8.9,
      "situacao": "aprovado"
    },
    {
      "disciplina_id": 4,
      "disciplina_nome": "Banco de Dados",
      "avaliacoes": [
        {
          "avaliacao_id": 8,
          "nome": "Modelagem",
          "peso": 40,
          "nota": 8
        },
        {
          "avaliacao_id": 9,
          "nome": "Consultas",
          "peso": 30,
          "nota": null
        },
        {
          "avaliacao_id": 10,
          "nome": "Prova final",
          "peso": 30,
          "nota": null
        }
      ],
      "soma_pesos": 100,
      "media": null,
      "situacao": "em_andamento"
    }
  ]
}
```

#### Como a situação é decidida

A API confere nesta ordem e para na primeira que serve:

| Condição | `situacao` | `media` |
|---|---|---|
| a soma dos pesos **não é 100** | `pesos_incompletos` | `null` |
| falta nota em alguma avaliação | `em_andamento` | `null` |
| média **de 7,0 para cima** | `aprovado` | a média |
| média **de 5,0 até menos de 7,0** | `recuperacao` | a média |
| média **abaixo de 5,0** | `reprovado` | a média |

A **média** é a soma de (nota × peso) dividida por 100, **arredondada para uma casa decimal, com o meio para cima**, e a faixa
é conferida sobre a média **já arredondada**. Por isso:

| Notas | Média exata | Média no boletim | Situação |
|---|---|---|---|
| 6,9 e 7,0 (pesos 50 e 50) | 6,95 | 7,0 | aprovado |
| 6,9 e 6,9 (pesos 50 e 50) | 6,9 | 6,9 | recuperação |
| 4,9 em tudo | 4,9 | 4,9 | reprovado |
| 5,0 e 5,0 (pesos 60 e 40) | 5,0 | 5,0 | recuperação |

### Resumo para o painel

```bash
curl -s http://localhost:3005/api/resumo -H "Authorization: Bearer $TOKEN"
```

Resposta (200):

```json
{
  "alunos": 6,
  "disciplinas": 4,
  "avaliacoes": 10,
  "notas": 32,
  "pesos_incompletos": 0,
  "sem_nota": 0
}
```

| Campo | O que conta |
|---|---|
| `alunos` | alunos cadastrados |
| `disciplinas` | disciplinas cadastradas |
| `avaliacoes` | avaliações cadastradas |
| `notas` | notas lançadas |
| `pesos_incompletos` | disciplinas cujos pesos **não** somam 100 |
| `sem_nota` | alunos que ainda não têm nenhuma nota |

## 13. Problemas comuns

| O que aparece | Causa | O que fazer |
|---|---|---|
| `A porta 3005 já está em uso. Feche o outro programa...` ao rodar `npm start` | outra API (ou esta mesma, em outro terminal) está ligada | rode `curl -s http://localhost:3005/api` para saber qual é; feche o outro terminal com Ctrl+C |
| `curl` responde `{"api":"outra-api",...}` | a API errada está ligada nesta porta | pare a outra e ligue esta |
| `curl: (7) Failed to connect` | a API não está ligada | `npm start` na pasta `diario-de-notas` |
| `Não foi possível conectar ao MariaDB em 127.0.0.1:3306...` | o MariaDB está desligado | peça ao professor |
| `O MariaDB recusou o usuário "biblioteca" ou a senha...` | senha do `.env` errada | confira `DB_SENHA` com o professor |
| `O usuário "biblioteca" não tem permissão no banco "escola_diario"...` | o usuário `biblioteca` ainda não recebeu o `GRANT` do `escola_%` | avise o professor (seção 1) |
| `DB_NOME="..." não serve para esta API...` | o `.env` mudou o nome do banco para um que não começa com `escola_` | volte a linha `DB_NOME` do `.env.example` |
| `Token inválido` ou `Sessão expirada` | token errado ou com mais de 8 horas | faça o login de novo |

## 14. Convivendo com a API da biblioteca

| | Biblioteca | Esta API |
|---|---|---|
| Porta | 3000 | **3005** |
| Banco | `biblioteca` | **`escola_diario`** |
| Quem apaga o banco | `npm run banco` da biblioteca | `npm run banco` desta API |

As duas podem ficar ligadas **ao mesmo tempo**, cada uma em um terminal. O `npm run banco` desta API só mexe no
banco `escola_diario` (ele recusa qualquer nome que não comece com `escola_`), então **nunca apaga o banco da biblioteca**.
O front-end da equipe usa o endereço `http://localhost:3005/api`.

## 15. Para conferir no laboratório

- O `GRANT` do `escola\_%` para o usuário `biblioteca`, rodado uma vez pelo professor, e o `SHOW GRANTS` da seção 1.
- A porta 3005 livre nas máquinas dos alunos.
- O `npm install` e o `npm run banco` numa máquina de aluno, sem `sudo`.
- A extensão REST Client com a internet da escola.

## 16. Como a API é organizada

```text
diario-de-notas/
  banco/diario-de-notas.sql      cria o banco escola_diario e os dados de exemplo
  scripts/                  npm run banco
  src/
    servidor.js             liga a API
    app.js                  monta as rotas
    rotas/                  uma rota por assunto (login, alunos, disciplinas, avaliacoes, notas, boletim, resumo)
    middlewares/            confere o token e formata os erros
  testes/                   os testes automáticos (npm test)
  contrato-base/            o contrato de tela e as regras para a IA
  requisicoes.http          requisições de exemplo
```

Esta API é **gerada** de uma descrição (a mesma fonte gera o banco, as rotas, os testes e o contrato-base), mas o
código que sai dela é de leitura normal: cada rota está num arquivo próprio, com comentários.
