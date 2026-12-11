# Aula 16 – Documentação e endpoints

**Módulo 02 · Análise do sistema e API** · Tipo: aula

## Objetivo

Ler a documentação de uma API e usar os **endpoints**: método, endereço,
parâmetros, corpo, cabeçalhos e status da resposta, com o REST Client e
com o `curl`.

## O que você vai editar nesta aula

| Arquivo | O que fazer |
|---|---|
| `meu-laboratorio/aula-16.md` | cópia do [`exercicio.md`](exercicio.md) desta pasta, com as suas respostas |

> **Antes de começar:** na pasta `api-biblioteca`, rode `npm run banco` e
> depois `npm start` (aula 15, parte 1), e deixe a API ligada.

## 1. API e endpoint

A **API** é a parte do sistema que recebe pedidos e devolve dados. As
telas que você vai fazer em React (módulos 04 a 06) não falam com o
banco: elas pedem à API, e a API fala com o banco.

Cada pedido vai para um **endpoint**: um **método** mais um **endereço**.

| Método | Para quê | Exemplo |
|---|---|---|
| `GET` | buscar | `GET /api/livros` lista os livros |
| `POST` | cadastrar | `POST /api/alunos` cadastra um aluno |
| `PUT` | alterar | `PUT /api/alunos/5` altera o aluno 5 |
| `DELETE` | excluir | `DELETE /api/alunos/5` exclui o aluno 5 |

O endereço completo é `http://localhost:3000` mais o caminho:
`http://localhost:3000/api/livros`.

## 2. As partes de um pedido

| Parte | O que é | Exemplo |
|---|---|---|
| parâmetro no caminho | um valor dentro do endereço; na documentação aparece como `:id` | `/api/livros/6` |
| parâmetro de busca | depois do `?`, no formato `nome=valor` | `/api/livros?busca=farol` |
| cabeçalho | informação extra do pedido | `Authorization: Bearer <token>` |
| corpo | os dados enviados, em JSON (no `POST` e no `PUT`) | `{"nome": "Rafael Gomes"}` |

E a resposta tem um **status** (um número) e, quase sempre, um corpo em
JSON:

| Status | Quer dizer |
|---|---|
| 200 | deu certo |
| 201 | cadastrou |
| 204 | excluiu (a resposta vem sem corpo) |
| 400 | dados inválidos |
| 401 | sem login ou token inválido (aula 17) |
| 404 | não existe |
| 409 | esbarrou numa regra de negócio |
| 500 | problema no servidor |

## 3. Como ler a documentação da API

Abra o [README da API](../../api-biblioteca/README.md). Ele começa com o
**sumário**. As seções 6 a 13 são a documentação dos endpoints:

- a **seção 6** tem as regras de todos os pedidos (endereço base, token, formato das datas, status, formato dos erros);
- cada seção seguinte é um assunto (alunos, livros, empréstimos...), com uma tabela dos endpoints e, para cada um, o `curl` de exemplo, a resposta e os erros possíveis.

Cada endpoint cumpre um requisito funcional do
[documento de requisitos](../documentos-biblioteca/requisitos.md) (coluna
"Na API"), e cada erro é uma regra de negócio dele.

## 4. Com o REST Client

O arquivo `requisicoes.http` (pasta `api-biblioteca`) tem um pedido de
exemplo para cada endpoint, separados por `###`. Cada pedido tem o
método e o endereço na primeira linha, os cabeçalhos embaixo e, depois de
uma linha em branco, o corpo.
Clique em **Send Request** no login primeiro **(conferir na tela)**: o token
fica guardado para os outros pedidos.

## 5. Com o `curl`

No **segundo** terminal (o primeiro está com a API), faça o login:

```bash
curl -s -X POST http://localhost:3000/api/login -H "Content-Type: application/json" -d '{"email": "bibliotecaria@exemplo.com", "senha": "biblioteca123"}'
```

Copie o token da resposta (o texto grande entre aspas, sem as aspas) e
guarde numa variável do terminal (não mostra nada quando dá certo):

```bash
TOKEN="cole-aqui-o-token"
```

As partes do `curl`:

| Parte | O que faz |
|---|---|
| `-s` | não mostra a barra de progresso |
| `-X POST` | o método (sem `-X`, é `GET`) |
| `-H "..."` | um cabeçalho |
| `-d '...'` | o corpo, entre aspas simples |
| `-i` | mostra também o status e os cabeçalhos da resposta |

Busque um livro pelo título:

```bash
curl -s "http://localhost:3000/api/livros?busca=farol" -H "Authorization: Bearer $TOKEN"
```

A resposta vem numa linha só. Arrumada em várias linhas, para ler melhor:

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

Com `?` no endereço, coloque o endereço entre aspas: sem elas, o terminal
entende o `?` de outro jeito.

Cadastre um aluno sem os dados, com `-i` para ver o status:

```bash
curl -s -i -X POST http://localhost:3000/api/alunos -H "Content-Type: application/json" -H "Authorization: Bearer $TOKEN" -d '{}'
```

A primeira linha é o status; no fim vem o corpo:

```text
HTTP/1.1 400 Bad Request
```

```json
{
  "erro": "Dados inválidos.",
  "detalhes": [
    "O nome é obrigatório.",
    "A matrícula é obrigatória.",
    "O curso é obrigatório.",
    "A série é obrigatória."
  ]
}
```

Cada item de `detalhes` é uma linha da regra RN05 do documento de
requisitos.

## Prática

1. Copie o [`exercicio.md`](exercicio.md) para a sua pasta `meu-laboratorio`, com o nome `aula-16.md`.
2. Responda usando o README da API e testando cada pedido (com o REST Client ou o `curl`).
3. Salve e guarde a pasta `meu-laboratorio` no fim da aula.

## Erros comuns

| O que aparece | Causa | O que fazer |
|---|---|---|
| `Token não enviado. Faça login e envie o cabeçalho Authorization: Bearer <token>.` | faltou o `-H "Authorization: Bearer $TOKEN"`, ou a variável `TOKEN` está vazia (terminal novo) | faça o login e guarde o token de novo |
| `O corpo da requisição não é um JSON válido.` | o JSON do `-d` tem erro: aspas faltando, vírgula sobrando | confira as aspas duplas em volta de cada nome e de cada texto |
| `Rota não encontrada: GET /api/livro` | endereço errado (aqui, `livro` sem o `s`) | confira o endereço na documentação |
| `curl: (7) Failed to connect to localhost port 3000` | a API está desligada | rode `npm start` no outro terminal |

## Confira

- [ ] Você sabe dizer o método e o endereço de cada pedido que fez.
- [ ] Você testou cada resposta, em vez de copiar da documentação.
- [ ] Você sabe qual regra de negócio explica cada erro que apareceu.

Próxima aula: login, token e atividade.
