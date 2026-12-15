# API dos Eventos Escolares

API pronta para o **projeto das equipes** da disciplina **Laboratório de Software**. Ela guarda os dados
de «Eventos Escolares» (eventos, participantes, inscrições) e responde em JSON.

Na disciplina, **ninguém escreve back-end**: a API já vem pronta. O trabalho da equipe é fazer as telas
em React que conversam com ela.

- Feita com Node.js, Express e MariaDB. É da **mesma família** da API da biblioteca (mesmo jeito de logar,
  de enviar o token e de mostrar erros), com outro assunto e **outra porta (3004)**.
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
10. [Eventos](#10-eventos)
11. [Participantes](#11-participantes)
12. [Inscrições](#12-inscrições)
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
não como "qualquer letra". Assim a permissão vale só para bancos `escola_...` (como `escola_eventos` e o `escola_eventos_teste` do
`npm test`) e **nunca** para o `biblioteca`. Para conferir:

```bash
sudo mariadb -e "SHOW GRANTS FOR 'biblioteca'@'localhost'"
```

A saída deve ter uma linha com `` `escola\_%`.* `` (e a de `` `biblioteca%`.* ``). Se o usuário `biblioteca` ainda não
existe nesta máquina, crie primeiro como está no README da API da biblioteca.

> **Conferir no laboratório:** rode o `GRANT` e o `SHOW GRANTS` numa máquina de aluno, e confirme que o aluno
> consegue rodar `npm run banco` desta API sem `sudo`.

## 2. Primeira vez: deixando a API rodando

Abra o terminal na pasta `eventos` (no VS Code: menu *Terminal > New Terminal*).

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

**Passo 3.** Crie o banco **escola_eventos** com os dados de exemplo:

```bash
npm run banco
```

Deve aparecer:

```text
> api-eventos@1.0.0 banco
> node scripts/recriar-banco.js

Recriando o banco "escola_eventos" em 127.0.0.1:3306...
Pronto! 2 funcionários, 4 eventos, 8 participantes e 9 inscrições.
```

**Passo 4.** Ligue a API:

```bash
npm start
```

Deve aparecer:

```text
> api-eventos@1.0.0 start
> node src/servidor.js

API dos Eventos Escolares rodando em http://localhost:3004
Para parar, aperte Ctrl+C neste terminal.
```

Deixe esse terminal aberto. Em **outro** terminal, confira que é a API certa:

```bash
curl -s http://localhost:3004/api
```

Resposta (200):

```json
{
  "api": "eventos",
  "titulo": "Eventos Escolares",
  "porta": 3004
}
```

A resposta precisa mostrar o `api` e a `porta` desta API.

## 3. Usuário de exemplo

| E-mail | Senha |
|---|---|
| `eventos@exemplo.com` | `eventos123` |

O outro funcionário de exemplo (`paulo.prado@exemplo.com`) usa a mesma senha. A senha é **só para uso local**; no banco ela
fica guardada com hash (bcrypt).

## 4. Os três comandos

| Comando | O que faz |
|---|---|
| `npm start` | liga a API em `http://localhost:3004` |
| `npm run banco` | **apaga** o banco `escola_eventos` e cria de novo, com os dados de exemplo (não mexe em nenhum outro banco) |
| `npm test` | roda os testes automáticos (usa outro banco, `escola_eventos_teste`, e não mexe no seu) |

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
curl -s -X POST http://localhost:3004/api/login -H "Content-Type: application/json" -d '{"email": "eventos@exemplo.com", "senha": "eventos123"}'
```

Resposta (200):

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwiaWF0IjoxNzk2NjAwMDAwLCJleHAiOjE3OTY2Mjg4MDB9.exemplo-de-assinatura-do-token",
  "funcionario": {
    "id": 1,
    "nome": "Marta Oliveira Santos",
    "email": "eventos@exemplo.com",
    "cargo": "Coordenadora de eventos"
  }
}
```

Copie o token (o texto grande entre aspas, sem as aspas) e guarde numa variável do terminal:

```bash
TOKEN="cole-aqui-o-token"
```

Os outros exemplos usam `$TOKEN`. A variável vale só naquele terminal.

## 6. Regras que valem para todas as rotas

- Endereço base: `http://localhost:3004/api`.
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
curl -s http://localhost:3004/api/inscricoes
```

Resposta (401):

```json
{
  "erro": "Token não enviado. Faça login e envie o cabeçalho Authorization: Bearer <token>."
}
```

## 7. Qual API está respondendo?

`GET /api` **não precisa de token** e diz qual API está ligada naquela porta. Serve para descobrir se você ligou
a API certa (por exemplo, se a porta 3004 está com a API da biblioteca ou de outra equipe):

```bash
curl -s http://localhost:3004/api
```

Resposta (200):

```json
{
  "api": "eventos",
  "titulo": "Eventos Escolares",
  "porta": 3004
}
```

## 8. Login e perfil

| Método | Rota | O que faz |
|---|---|---|
| POST | `/api/login` | confere e-mail e senha e devolve o token |
| GET | `/api/perfil` | dados de quem está logado |

Senha errada:

```bash
curl -s -X POST http://localhost:3004/api/login -H "Content-Type: application/json" -d '{"email": "eventos@exemplo.com", "senha": "errada"}'
```

Resposta (401):

```json
{
  "erro": "E-mail ou senha incorretos."
}
```

Sem e-mail e sem senha:

```bash
curl -s -X POST http://localhost:3004/api/login -H "Content-Type: application/json" -d '{}'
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
curl -s http://localhost:3004/api/perfil -H "Authorization: Bearer $TOKEN"
```

Resposta (200):

```json
{
  "id": 1,
  "nome": "Marta Oliveira Santos",
  "email": "eventos@exemplo.com",
  "cargo": "Coordenadora de eventos"
}
```

## 9. Resumo para o painel

`GET /api/resumo` devolve só números, para os cartões do painel. A resposta completa está no
[fim da seção 12](#12-inscrições), porque os números dependem do que foi
cadastrado e excluído antes.

## 10. Eventos

| Método | Rota | O que faz |
|---|---|---|
| GET | `/api/eventos` | lista em ordem de nome; aceita `?busca=` (titulo ou local) |
| GET | `/api/eventos/:id` | um evento |
| POST | `/api/eventos` | cadastra |
| PUT | `/api/eventos/:id` | altera |
| DELETE | `/api/eventos/:id` | exclui |

Campos:

| Campo | Tipo | Regra |
|---|---|---|
| `titulo` | texto | obrigatório, até 100 caracteres, não pode repetir |
| `local` | texto | obrigatório, até 60 caracteres |
| `data` | data |  |
| `vagas` | número inteiro | obrigatório, de 1 a 500 |

### Listar

```bash
curl -s http://localhost:3004/api/eventos -H "Authorization: Bearer $TOKEN"
```

Resposta (200), só os 2 primeiros de 4:

```json
[
  {
    "id": 1,
    "titulo": "Feira de Ciências",
    "local": "Pátio central",
    "data": "2030-05-10",
    "vagas": 3,
    "confirmadas": 3,
    "na_espera": 2
  },
  {
    "id": 2,
    "titulo": "Palestra de Carreiras",
    "local": "Auditório",
    "data": "2030-05-17",
    "vagas": 2,
    "confirmadas": 1,
    "na_espera": 0
  }
]
```

Procurar:

```bash
curl -s "http://localhost:3004/api/eventos?busca=Biblioteca" -H "Authorization: Bearer $TOKEN"
```

Resposta (200):

```json
[
  {
    "id": 4,
    "titulo": "Sarau Literário",
    "local": "Biblioteca",
    "data": "2030-06-21",
    "vagas": 4,
    "confirmadas": 1,
    "na_espera": 0
  }
]
```

> Quando o endereço tem `?`, coloque o endereço entre aspas.

### Buscar um evento

```bash
curl -s http://localhost:3004/api/eventos/1 -H "Authorization: Bearer $TOKEN"
```

Resposta (200):

```json
{
  "id": 1,
  "titulo": "Feira de Ciências",
  "local": "Pátio central",
  "data": "2030-05-10",
  "vagas": 3,
  "confirmadas": 3,
  "na_espera": 2
}
```

Id que não existe:

```bash
curl -s http://localhost:3004/api/eventos/999 -H "Authorization: Bearer $TOKEN"
```

Resposta (404):

```json
{
  "erro": "Evento não encontrado."
}
```

### Cadastrar

```bash
curl -s -X POST http://localhost:3004/api/eventos -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"titulo": "Mostra de Teatro", "local": "Auditório", "data": "2030-08-23", "vagas": 30}'
```

Resposta (201):

```json
{
  "id": 5,
  "titulo": "Mostra de Teatro",
  "local": "Auditório",
  "data": "2030-08-23",
  "vagas": 30,
  "confirmadas": 0,
  "na_espera": 0
}
```

Repetindo o título de um evento que já existe:

```bash
curl -s -X POST http://localhost:3004/api/eventos -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"titulo": "Feira de Ciências", "local": "Auditório", "data": "2030-08-23", "vagas": 30}'
```

Resposta (409):

```json
{
  "erro": "Já existe um evento com este título."
}
```

Sem os campos:

```bash
curl -s -X POST http://localhost:3004/api/eventos -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{}'
```

Resposta (400):

```json
{
  "erro": "Dados inválidos.",
  "detalhes": [
    "O título é obrigatório.",
    "O local é obrigatório.",
    "A data é obrigatória.",
    "A quantidade de vagas é obrigatória."
  ]
}
```

### Alterar

Troque todos os campos (no cadastro acima o id novo foi o 5):

```bash
curl -s -X PUT http://localhost:3004/api/eventos/5 -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"titulo": "Mostra de Teatro", "local": "Auditório", "data": "2030-08-23", "vagas": 40}'
```

Resposta (200):

```json
{
  "id": 5,
  "titulo": "Mostra de Teatro",
  "local": "Auditório",
  "data": "2030-08-23",
  "vagas": 40,
  "confirmadas": 0,
  "na_espera": 0
}
```

### Excluir

```bash
curl -s -X DELETE http://localhost:3004/api/eventos/5 -H "Authorization: Bearer $TOKEN"
```

Resposta (204): sem corpo.

Excluir um evento que já tem inscricoes (regra: não pode):

```bash
curl -s -X DELETE http://localhost:3004/api/eventos/1 -H "Authorization: Bearer $TOKEN"
```

Resposta (409):

```json
{
  "erro": "Este evento tem inscrições registradas e não pode ser excluído."
}
```

## 11. Participantes

| Método | Rota | O que faz |
|---|---|---|
| GET | `/api/participantes` | lista em ordem de nome; aceita `?busca=` (nome ou email) |
| GET | `/api/participantes/:id` | um participante |
| POST | `/api/participantes` | cadastra |
| PUT | `/api/participantes/:id` | altera |
| DELETE | `/api/participantes/:id` | exclui |

Campos:

| Campo | Tipo | Regra |
|---|---|---|
| `nome` | texto | obrigatório, até 100 caracteres |
| `vinculo` | texto | obrigatório, até 40 caracteres |
| `email` | texto | obrigatório, até 100 caracteres, não pode repetir |

### Listar

```bash
curl -s http://localhost:3004/api/participantes -H "Authorization: Bearer $TOKEN"
```

Resposta (200), só os 2 primeiros de 8:

```json
[
  {
    "id": 1,
    "nome": "Ana Clara Dias",
    "vinculo": "Aluno",
    "email": "ana.dias@exemplo.com"
  },
  {
    "id": 2,
    "nome": "Bruno Matos Pereira",
    "vinculo": "Aluno",
    "email": "bruno.pereira@exemplo.com"
  }
]
```

Procurar:

```bash
curl -s "http://localhost:3004/api/participantes?busca=Elaine" -H "Authorization: Bearer $TOKEN"
```

Resposta (200):

```json
[
  {
    "id": 5,
    "nome": "Elaine Souza Pinheiro",
    "vinculo": "Professor",
    "email": "elaine.pinheiro@exemplo.com"
  }
]
```

> Quando o endereço tem `?`, coloque o endereço entre aspas.

### Buscar um participante

```bash
curl -s http://localhost:3004/api/participantes/1 -H "Authorization: Bearer $TOKEN"
```

Resposta (200):

```json
{
  "id": 1,
  "nome": "Ana Clara Dias",
  "vinculo": "Aluno",
  "email": "ana.dias@exemplo.com"
}
```

Id que não existe:

```bash
curl -s http://localhost:3004/api/participantes/999 -H "Authorization: Bearer $TOKEN"
```

Resposta (404):

```json
{
  "erro": "Participante não encontrado."
}
```

### Cadastrar

```bash
curl -s -X POST http://localhost:3004/api/participantes -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"nome": "Isabela Torres Vaz", "vinculo": "Aluno", "email": "isabela.vaz@exemplo.com"}'
```

Resposta (201):

```json
{
  "id": 9,
  "nome": "Isabela Torres Vaz",
  "vinculo": "Aluno",
  "email": "isabela.vaz@exemplo.com"
}
```

Repetindo o e-mail de um participante que já existe:

```bash
curl -s -X POST http://localhost:3004/api/participantes -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"nome": "Isabela Torres Vaz", "vinculo": "Aluno", "email": "ana.dias@exemplo.com"}'
```

Resposta (409):

```json
{
  "erro": "Já existe um participante com este e-mail."
}
```

Sem os campos:

```bash
curl -s -X POST http://localhost:3004/api/participantes -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{}'
```

Resposta (400):

```json
{
  "erro": "Dados inválidos.",
  "detalhes": [
    "O nome é obrigatório.",
    "O vínculo é obrigatório.",
    "O e-mail é obrigatório."
  ]
}
```

### Alterar

Troque todos os campos (no cadastro acima o id novo foi o 9):

```bash
curl -s -X PUT http://localhost:3004/api/participantes/9 -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"nome": "Isabela Torres Vaz", "vinculo": "Professor", "email": "isabela.vaz@exemplo.com"}'
```

Resposta (200):

```json
{
  "id": 9,
  "nome": "Isabela Torres Vaz",
  "vinculo": "Professor",
  "email": "isabela.vaz@exemplo.com"
}
```

### Excluir

```bash
curl -s -X DELETE http://localhost:3004/api/participantes/9 -H "Authorization: Bearer $TOKEN"
```

Resposta (204): sem corpo.

Excluir um participante que já tem inscricoes (regra: não pode):

```bash
curl -s -X DELETE http://localhost:3004/api/participantes/1 -H "Authorization: Bearer $TOKEN"
```

Resposta (409):

```json
{
  "erro": "Este participante tem inscrições registradas e não pode ser excluído."
}
```

## 12. Inscrições

É aqui que está a **regra de negócio** da API: cada evento tem um número de **vagas**. Quem se inscreve com vaga livre fica
**confirmado**; quando o evento lota, a inscrição vai para a **lista de espera**; e, quando alguém confirmado cancela, a API
**promove o primeiro da fila**.

| Método | Rota | O que faz |
|---|---|---|
| GET | `/api/inscricoes` | lista na ordem do cadastro; aceita `?evento_id=`, `?participante_id=` e `?status=` |
| GET | `/api/inscricoes/:id` | uma inscrição |
| POST | `/api/inscricoes` | inscreve um participante em um evento |
| PUT | `/api/inscricoes/:id/cancelamento` | cancela (e, se estava confirmada, promove o primeiro da fila) |
| DELETE | `/api/inscricoes/:id` | exclui uma inscrição que **já foi cancelada** |

Campos do cadastro (`POST`):

| Campo | Tipo | Regra |
|---|---|---|
| `evento_id` | número inteiro | obrigatório, o id de um evento que existe |
| `participante_id` | número inteiro | obrigatório, o id de um participante que existe |

A resposta traz também `id`, `status`, os nomes do evento e do participante, o funcionário que registrou e
`posicao_na_fila`, o número da vez do participante na fila de espera do evento (nulo quando ele não está na espera).

### As situações da inscrição

| `status` | Significa |
|---|---|
| `confirmada` | o participante tem lugar no evento |
| `espera` | o evento estava lotado: o participante está na fila |
| `cancelada` | o participante desistiu (não muda mais) |

### As regras, na ordem em que a API confere

1. `evento_id` e `participante_id` precisam vir (400, com a lista `detalhes`).
2. O evento e o participante precisam existir (400).
3. **Sem repetir:** o participante não pode ter outra inscrição **confirmada** ou **na espera** no mesmo evento (409).
   Quem cancelou pode se inscrever de novo e vai para o **fim** da fila.
4. **Lotação:** se as inscrições confirmadas do evento são **menos** do que as `vagas`, a inscrição nasce `confirmada`;
   se já são tantas quantas as vagas, nasce `espera`.
5. **Promoção:** ao cancelar uma inscrição **confirmada**, o primeiro da fila de espera do mesmo evento (quem se inscreveu
   antes, ou seja, o de menor `id`) passa a `confirmada`. Cancelar uma inscrição **na espera** só a tira da fila: ninguém é promovido.

A lotação do evento não é guardada: `GET /api/eventos` calcula `confirmadas` e `na_espera` a partir das inscrições.
Alterar o número de `vagas` de um evento **não mexe** nas inscrições que já existem.

### Listar

```bash
curl -s http://localhost:3004/api/inscricoes -H "Authorization: Bearer $TOKEN"
```

Resposta (200), só os 3 primeiros de 9:

```json
[
  {
    "id": 1,
    "status": "confirmada",
    "evento_id": 1,
    "evento_titulo": "Feira de Ciências",
    "participante_id": 1,
    "participante_nome": "Ana Clara Dias",
    "funcionario_id": 1,
    "funcionario_nome": "Marta Oliveira Santos",
    "posicao_na_fila": null
  },
  {
    "id": 2,
    "status": "confirmada",
    "evento_id": 1,
    "evento_titulo": "Feira de Ciências",
    "participante_id": 2,
    "participante_nome": "Bruno Matos Pereira",
    "funcionario_id": 1,
    "funcionario_nome": "Marta Oliveira Santos",
    "posicao_na_fila": null
  },
  {
    "id": 3,
    "status": "confirmada",
    "evento_id": 1,
    "evento_titulo": "Feira de Ciências",
    "participante_id": 3,
    "participante_nome": "Cíntia Rocha Lemos",
    "funcionario_id": 2,
    "funcionario_nome": "Paulo Henrique Prado",
    "posicao_na_fila": null
  }
]
```

Só a fila de espera, e só as inscrições do evento 1 (a Feira de Ciências, que tem 3 vagas e está lotada):

```bash
curl -s "http://localhost:3004/api/inscricoes?status=espera" -H "Authorization: Bearer $TOKEN"
```

Resposta (200):

```json
[
  {
    "id": 4,
    "status": "espera",
    "evento_id": 1,
    "evento_titulo": "Feira de Ciências",
    "participante_id": 4,
    "participante_nome": "Davi Lima Barreto",
    "funcionario_id": 1,
    "funcionario_nome": "Marta Oliveira Santos",
    "posicao_na_fila": 1
  },
  {
    "id": 5,
    "status": "espera",
    "evento_id": 1,
    "evento_titulo": "Feira de Ciências",
    "participante_id": 5,
    "participante_nome": "Elaine Souza Pinheiro",
    "funcionario_id": 2,
    "funcionario_nome": "Paulo Henrique Prado",
    "posicao_na_fila": 2
  }
]
```

```bash
curl -s "http://localhost:3004/api/inscricoes?evento_id=1" -H "Authorization: Bearer $TOKEN"
```

Resposta (200):

```json
[
  {
    "id": 1,
    "status": "confirmada",
    "evento_id": 1,
    "evento_titulo": "Feira de Ciências",
    "participante_id": 1,
    "participante_nome": "Ana Clara Dias",
    "funcionario_id": 1,
    "funcionario_nome": "Marta Oliveira Santos",
    "posicao_na_fila": null
  },
  {
    "id": 2,
    "status": "confirmada",
    "evento_id": 1,
    "evento_titulo": "Feira de Ciências",
    "participante_id": 2,
    "participante_nome": "Bruno Matos Pereira",
    "funcionario_id": 1,
    "funcionario_nome": "Marta Oliveira Santos",
    "posicao_na_fila": null
  },
  {
    "id": 3,
    "status": "confirmada",
    "evento_id": 1,
    "evento_titulo": "Feira de Ciências",
    "participante_id": 3,
    "participante_nome": "Cíntia Rocha Lemos",
    "funcionario_id": 2,
    "funcionario_nome": "Paulo Henrique Prado",
    "posicao_na_fila": null
  },
  {
    "id": 4,
    "status": "espera",
    "evento_id": 1,
    "evento_titulo": "Feira de Ciências",
    "participante_id": 4,
    "participante_nome": "Davi Lima Barreto",
    "funcionario_id": 1,
    "funcionario_nome": "Marta Oliveira Santos",
    "posicao_na_fila": 1
  },
  {
    "id": 5,
    "status": "espera",
    "evento_id": 1,
    "evento_titulo": "Feira de Ciências",
    "participante_id": 5,
    "participante_nome": "Elaine Souza Pinheiro",
    "funcionario_id": 2,
    "funcionario_nome": "Paulo Henrique Prado",
    "posicao_na_fila": 2
  }
]
```

### Inscrever

O evento 4 (Sarau Literário) tem 4 vagas e só 1 confirmada:

```bash
curl -s -X POST http://localhost:3004/api/inscricoes -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"evento_id": 4, "participante_id": 1}'
```

Resposta (201):

```json
{
  "id": 10,
  "status": "confirmada",
  "evento_id": 4,
  "evento_titulo": "Sarau Literário",
  "participante_id": 1,
  "participante_nome": "Ana Clara Dias",
  "funcionario_id": 1,
  "funcionario_nome": "Marta Oliveira Santos",
  "posicao_na_fila": null
}
```

A resposta de sucesso (201) mostra a inscrição criada, com o `id` 10 e `status` `confirmada`.

**Inscrição repetida.** A mesma pessoa no mesmo evento:

```bash
curl -s -X POST http://localhost:3004/api/inscricoes -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"evento_id": 4, "participante_id": 1}'
```

Resposta (409):

```json
{
  "erro": "O participante \"Ana Clara Dias\" já está inscrito no evento \"Sarau Literário\"."
}
```

**Evento lotado.** O evento 1 já tem as 3 vagas confirmadas e 2 pessoas esperando. A nova inscrição vai para o fim da fila (id 11, posição 3):

```bash
curl -s -X POST http://localhost:3004/api/inscricoes -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"evento_id": 1, "participante_id": 6}'
```

Resposta (201):

```json
{
  "id": 11,
  "status": "espera",
  "evento_id": 1,
  "evento_titulo": "Feira de Ciências",
  "participante_id": 6,
  "participante_nome": "Fábio Pires Andrade",
  "funcionario_id": 1,
  "funcionario_nome": "Marta Oliveira Santos",
  "posicao_na_fila": 3
}
```

**Sem os campos:**

```bash
curl -s -X POST http://localhost:3004/api/inscricoes -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{}'
```

Resposta (400):

```json
{
  "erro": "Dados inválidos.",
  "detalhes": [
    "O evento é obrigatório.",
    "O participante é obrigatório."
  ]
}
```

**Evento que não existe:**

```bash
curl -s -X POST http://localhost:3004/api/inscricoes -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"evento_id": 999, "participante_id": 1}'
```

Resposta (400):

```json
{
  "erro": "O evento informado não existe."
}
```

### Cancelar e a promoção

Cancelar a inscrição 1, que está **confirmada** no evento 1:

```bash
curl -s -X PUT http://localhost:3004/api/inscricoes/1/cancelamento -H "Authorization: Bearer $TOKEN"
```

Resposta (200):

```json
{
  "id": 1,
  "status": "cancelada",
  "evento_id": 1,
  "evento_titulo": "Feira de Ciências",
  "participante_id": 1,
  "participante_nome": "Ana Clara Dias",
  "funcionario_id": 1,
  "funcionario_nome": "Marta Oliveira Santos",
  "posicao_na_fila": null
}
```

A inscrição 4 era a primeira da fila e foi **promovida** a `confirmada` pela API. A fila agora tem a 5 em primeiro lugar e a 11 em segundo:

```bash
curl -s "http://localhost:3004/api/inscricoes?evento_id=1&status=espera" -H "Authorization: Bearer $TOKEN"
```

Resposta (200):

```json
[
  {
    "id": 5,
    "status": "espera",
    "evento_id": 1,
    "evento_titulo": "Feira de Ciências",
    "participante_id": 5,
    "participante_nome": "Elaine Souza Pinheiro",
    "funcionario_id": 2,
    "funcionario_nome": "Paulo Henrique Prado",
    "posicao_na_fila": 1
  },
  {
    "id": 11,
    "status": "espera",
    "evento_id": 1,
    "evento_titulo": "Feira de Ciências",
    "participante_id": 6,
    "participante_nome": "Fábio Pires Andrade",
    "funcionario_id": 1,
    "funcionario_nome": "Marta Oliveira Santos",
    "posicao_na_fila": 2
  }
]
```

Cancelar de novo:

```bash
curl -s -X PUT http://localhost:3004/api/inscricoes/1/cancelamento -H "Authorization: Bearer $TOKEN"
```

Resposta (409):

```json
{
  "erro": "Esta inscrição já foi cancelada."
}
```

Cancelar quem está **na espera** (a 11) só o tira da fila: ninguém é promovido e a 5 continua em primeiro:

```bash
curl -s -X PUT http://localhost:3004/api/inscricoes/11/cancelamento -H "Authorization: Bearer $TOKEN"
```

Resposta (200):

```json
{
  "id": 11,
  "status": "cancelada",
  "evento_id": 1,
  "evento_titulo": "Feira de Ciências",
  "participante_id": 6,
  "participante_nome": "Fábio Pires Andrade",
  "funcionario_id": 1,
  "funcionario_nome": "Marta Oliveira Santos",
  "posicao_na_fila": null
}
```

```bash
curl -s "http://localhost:3004/api/inscricoes?evento_id=1&status=espera" -H "Authorization: Bearer $TOKEN"
```

Resposta (200):

```json
[
  {
    "id": 5,
    "status": "espera",
    "evento_id": 1,
    "evento_titulo": "Feira de Ciências",
    "participante_id": 5,
    "participante_nome": "Elaine Souza Pinheiro",
    "funcionario_id": 2,
    "funcionario_nome": "Paulo Henrique Prado",
    "posicao_na_fila": 1
  }
]
```

### Excluir

Só dá para excluir inscrição **cancelada**:

```bash
curl -s -X DELETE http://localhost:3004/api/inscricoes/1 -H "Authorization: Bearer $TOKEN"
```

Resposta (204): sem corpo.

Inscrição ativa (confirmada ou na espera):

```bash
curl -s -X DELETE http://localhost:3004/api/inscricoes/2 -H "Authorization: Bearer $TOKEN"
```

Resposta (409):

```json
{
  "erro": "Esta inscrição está ativa. Cancele a inscrição antes de excluir."
}
```

Id que não existe:

```bash
curl -s http://localhost:3004/api/inscricoes/999 -H "Authorization: Bearer $TOKEN"
```

Resposta (404):

```json
{
  "erro": "Inscrição não encontrada."
}
```

### Resumo para o painel

Depois dos exemplos acima, o evento 1 continua lotado (a inscrição 4 tomou o lugar da 1) e só a inscrição 5 espera. `lotados`
conta os eventos cujas inscrições confirmadas chegaram ao número de vagas:

```bash
curl -s http://localhost:3004/api/resumo -H "Authorization: Bearer $TOKEN"
```

Resposta (200):

```json
{
  "eventos": 4,
  "participantes": 8,
  "confirmadas": 7,
  "na_espera": 1,
  "canceladas": 2,
  "lotados": 1
}
```

| Campo | O que conta |
|---|---|
| `eventos` | eventos cadastrados |
| `participantes` | participantes cadastrados |
| `confirmadas` | inscrições confirmadas |
| `na_espera` | inscrições na lista de espera |
| `canceladas` | inscrições canceladas |
| `lotados` | eventos com tantas inscrições confirmadas quanto vagas |

## 13. Problemas comuns

| O que aparece | Causa | O que fazer |
|---|---|---|
| `A porta 3004 já está em uso. Feche o outro programa...` ao rodar `npm start` | outra API (ou esta mesma, em outro terminal) está ligada | rode `curl -s http://localhost:3004/api` para saber qual é; feche o outro terminal com Ctrl+C |
| `curl` responde `{"api":"outra-api",...}` | a API errada está ligada nesta porta | pare a outra e ligue esta |
| `curl: (7) Failed to connect` | a API não está ligada | `npm start` na pasta `eventos` |
| `Não foi possível conectar ao MariaDB em 127.0.0.1:3306...` | o MariaDB está desligado | peça ao professor |
| `O MariaDB recusou o usuário "biblioteca" ou a senha...` | senha do `.env` errada | confira `DB_SENHA` com o professor |
| `O usuário "biblioteca" não tem permissão no banco "escola_eventos"...` | o usuário `biblioteca` ainda não recebeu o `GRANT` do `escola_%` | avise o professor (seção 1) |
| `DB_NOME="..." não serve para esta API...` | o `.env` mudou o nome do banco para um que não começa com `escola_` | volte a linha `DB_NOME` do `.env.example` |
| `Token inválido` ou `Sessão expirada` | token errado ou com mais de 8 horas | faça o login de novo |

## 14. Convivendo com a API da biblioteca

| | Biblioteca | Esta API |
|---|---|---|
| Porta | 3000 | **3004** |
| Banco | `biblioteca` | **`escola_eventos`** |
| Quem apaga o banco | `npm run banco` da biblioteca | `npm run banco` desta API |

As duas podem ficar ligadas **ao mesmo tempo**, cada uma em um terminal. O `npm run banco` desta API só mexe no
banco `escola_eventos` (ele recusa qualquer nome que não comece com `escola_`), então **nunca apaga o banco da biblioteca**.
O front-end da equipe usa o endereço `http://localhost:3004/api`.

## 15. Para conferir no laboratório

- O `GRANT` do `escola\_%` para o usuário `biblioteca`, rodado uma vez pelo professor, e o `SHOW GRANTS` da seção 1.
- A porta 3004 livre nas máquinas dos alunos.
- O `npm install` e o `npm run banco` numa máquina de aluno, sem `sudo`.
- A extensão REST Client com a internet da escola.

## 16. Como a API é organizada

```text
eventos/
  banco/eventos.sql      cria o banco escola_eventos e os dados de exemplo
  scripts/                  npm run banco
  src/
    servidor.js             liga a API
    app.js                  monta as rotas
    rotas/                  uma rota por assunto (login, eventos, participantes, inscricoes, resumo)
    middlewares/            confere o token e formata os erros
  testes/                   os testes automáticos (npm test)
  contrato-base/            o contrato de tela e as regras para a IA
  requisicoes.http          requisições de exemplo
```

Esta API é **gerada** de uma descrição (a mesma fonte gera o banco, as rotas, os testes e o contrato-base), mas o
código que sai dela é de leitura normal: cada rota está num arquivo próprio, com comentários.
