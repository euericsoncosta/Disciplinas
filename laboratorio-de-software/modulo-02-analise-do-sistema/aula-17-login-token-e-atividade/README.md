# Aula 17 – Login, token e atividade

**Módulo 02 · Análise do sistema e API** · Tipo: atividade

## Objetivo

Entender como o login e o **token** protegem a API e, na atividade,
conferir na API as regras do agendamento do documento de requisitos.

## O que você vai editar nesta aula

| Arquivo | O que fazer |
|---|---|
| `meu-laboratorio/aula-17.md` | cópia do [`exercicio.md`](exercicio.md) desta pasta, com as respostas da atividade |

> **Antes de começar:** na pasta `api-biblioteca`, rode `npm run banco` e
> depois `npm start`, e deixe a API ligada. Use o `curl` num segundo
> terminal, como na aula 16.

## 1. Login e token

A API não pede a senha em cada pedido. O funcionário faz o **login** uma
vez e recebe um **token**: um texto que funciona como um crachá
temporário. Depois, cada pedido leva o token no cabeçalho:

```text
Authorization: Bearer <token>
```

| Passo | Quem | O quê |
|:---:|---|---|
| 1 | tela | envia e-mail e senha para `POST /api/login` |
| 2 | API | confere a senha e devolve o token |
| 3 | tela | guarda o token |
| 4 | tela | envia o token em cada pedido |
| 5 | API | confere o token: se estiver certo, atende; se não, responde 401 |

O token da API da Biblioteca tem três partes separadas por ponto. A do
meio guarda o id do funcionário e a validade (**8 horas**, RNF01). A
última parte é uma **assinatura**: se alguém mudar uma letra do token, a
API percebe e recusa. Por isso:

- o token **não** guarda a senha;
- o token é pessoal: quem tem o token entra no sistema até ele vencer. Não compartilhe;
- no módulo 05, a tela de login vai guardar o token e enviá-lo em cada pedido.

## 2. O token na prática

Faça o login e guarde o token, como na aula 16:

```bash
curl -s -X POST http://localhost:3000/api/login -H "Content-Type: application/json" -d '{"email": "bibliotecaria@exemplo.com", "senha": "biblioteca123"}'
```

```bash
TOKEN="cole-aqui-o-token"
```

Veja quem está logado:

```bash
curl -s http://localhost:3000/api/perfil -H "Authorization: Bearer $TOKEN"
```

```json
{
  "id": 1,
  "nome": "Marta Ribeiro Lopes",
  "email": "bibliotecaria@exemplo.com",
  "cargo": "Bibliotecária"
}
```

Agora estrague o token, com um `x` na frente, e veja o status com `-i`:

```bash
curl -s -i http://localhost:3000/api/perfil -H "Authorization: Bearer x$TOKEN"
```

```text
HTTP/1.1 401 Unauthorized
```

```json
{
  "erro": "Token inválido. Faça login novamente."
}
```

As quatro respostas 401 do token estão na regra RN03 do
[documento de requisitos](../documentos-biblioteca/requisitos.md).

## 3. Atividade

Copie o [`exercicio.md`](exercicio.md) para a sua pasta `meu-laboratorio`,
com o nome `aula-17.md`, e siga os passos **na ordem**. Para cada passo,
anote o pedido que você fez, o status, o que a resposta mostrou e a regra
do documento de requisitos que explica o resultado.

Se errar um passo e os dados ficarem diferentes, rode `npm run banco` de
novo (no terminal da API, pare com `Ctrl + C`, rode o `npm run banco` e
depois o `npm start`) e recomece a atividade do passo 1.

### O que precisa estar pronto

- [ ] Os 12 passos com o pedido (método e endereço), o status e a resposta.
- [ ] A regra de negócio (RN) ou o requisito (RNF) de cada passo.
- [ ] As datas escritas no formato `AAAA-MM-DD`.
- [ ] A pergunta final respondida com as suas palavras.

## Erros comuns

| O que aparece | Causa | O que fazer |
|---|---|---|
| `Token não enviado. Faça login e envie o cabeçalho Authorization: Bearer <token>.` | faltou o cabeçalho, ou a variável `TOKEN` está vazia | faça o login e guarde o token de novo |
| `Token inválido. Faça login novamente.` | o token foi copiado pela metade ou com as aspas | copie o token inteiro, sem as aspas |
| `Sessão expirada. Faça login novamente.` | o token tem mais de 8 horas | faça o login de novo |
| `Não há exemplar disponível deste livro.` num passo em que não devia aparecer | os dados mudaram por causa de um passo repetido | rode `npm run banco` e recomece |

Próxima aula: módulo 03, JavaScript moderno.
