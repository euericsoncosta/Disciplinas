# Aula 01 – Apresentação da disciplina e instalação

**Módulo 01 · Planejamento de projetos** · Tipo: roteiro

## Objetivo

Conhecer a disciplina e o projeto do semestre, criar a sua pasta de trabalho
e deixar a API da Biblioteca rodando no seu computador.

## O que você vai editar nesta aula

| Arquivo | O que fazer |
|---|---|
| `api-biblioteca/.env` | criar a partir do `.env.example` e conferir a senha do banco (parte 5) |

Nenhum outro arquivo é editado hoje.

## Parte 1 – A disciplina

Nesta disciplina vamos fazer um sistema do começo ao fim: o **Sistema de
Agendamento para Biblioteca**. Com ele, a biblioteca da escola cadastra
alunos e livros, agenda a retirada de um livro e controla os empréstimos e
as devoluções.

| Módulo | Aulas | O que vamos fazer |
|:---:|:---:|---|
| 01 | 01 a 09 | planejar: metodologias, tempo, equipe, plano de projeto e painel |
| 02 | 10 a 17 | analisar o sistema da biblioteca e ver o banco e a API funcionando |
| 03 | 18 a 24 | revisar JavaScript e aprender o JavaScript usado no React |
| 04 | 25 a 33 | aprender a base do React |
| 05 | 34 a 44 | fazer as telas do sistema da biblioteca |
| 06 | 45 a 56 | fazer, em equipe, o projeto de vocês |
| 07 | 57 a 60 | publicar e apresentar o projeto |

O sistema tem duas partes:

- **API** (back-end): recebe os pedidos, guarda os dados no banco MariaDB e
  responde. **Ela já vem pronta.** Você só instala e liga.
- **Telas** (front-end): o que o usuário vê. Vocês vão fazer em React, a
  partir do módulo 04. O visual (CSS) também vem pronto.

## Parte 2 – A sua pasta de trabalho

Tudo o que você fizer na disciplina fica numa pasta só sua, chamada
`meu-laboratorio`.

1. Abra a pasta **Documentos** no Explorador de Arquivos.
2. Clique com o botão direito num espaço vazio, **Novo → Pasta** **(conferir na tela)**, e dê o nome `meu-laboratorio` (sem acento e sem espaço).
3. No fim de **toda** aula, copie essa pasta para o seu GitHub ou para um pendrive.

A pasta da disciplina, que você baixa do GitHub, **não** é lugar de guardar
trabalho: quando você baixar de novo, ela é substituída.

## Parte 3 – Instalar os programas

Confira com o professor quais destes programas o laboratório já tem.

| Programa | Versão | Onde baixar |
|---|---|---|
| Git (traz o Git Bash) | a mais nova | <https://git-scm.com> |
| VS Code | a mais nova | <https://code.visualstudio.com> |
| Node.js | **24 LTS** | <https://nodejs.org> |
| MariaDB | a do laboratório | <https://mariadb.org/download> ou junto com o XAMPP |

O material foi testado com o Node.js 22.23.5, 24.23.0 e 26.14.0 e com o
MariaDB 10.11.14.

> **Conferir no laboratório:** se os programas podem ser instalados **sem
> senha de administrador**. Se não puderem, o professor instala antes da aula.

### Node.js

1. Em <https://nodejs.org>, baixe o instalador marcado como **LTS**, versão 24 **(conferir na tela)**.
2. Instale com as opções que já vêm marcadas.
3. **Feche e abra de novo** o VS Code (ou o Git Bash), para ele encontrar o Node.

### MariaDB: escolha um dos dois caminhos

**Caminho A – MariaDB instalado sozinho**

1. Em <https://mariadb.org/download>, baixe o instalador para Windows **(conferir na tela)**.
2. Na instalação, o programa pede uma senha para o usuário `root`. Escolha uma e **anote**: você vai precisar dela na parte 5 **(conferir na tela)**.
3. Deixe marcada a opção de instalar como serviço do Windows, na porta `3306` **(conferir na tela)**. Assim o MariaDB liga sozinho quando o computador liga.
4. O instalador traz o **HeidiSQL**, um programa para ver o banco.

**Caminho B – MariaDB do XAMPP**

1. Abra o **XAMPP Control Panel**.
2. Na linha **MySQL**, clique em **Start**. O nome fica verde **(conferir na tela)**. (No XAMPP, a linha se chama MySQL, mas o banco instalado é o MariaDB.)
3. No XAMPP, o usuário `root` vem **sem senha**.
4. Deixe o XAMPP aberto enquanto usar a API.

> **Conferir no laboratório:** qual dos dois caminhos o laboratório usa; se
> o serviço do MariaDB liga sozinho ao iniciar o Windows; qual é a senha do
> `root`; se a porta 3306 já está ocupada por outro programa.

### VS Code: terminal Git Bash e extensão REST Client

1. No VS Code, abra o terminal: menu **Terminal → New Terminal** **(conferir na tela)**.
2. No canto do terminal, na setinha ao lado do **+**, escolha **Git Bash** **(conferir na tela)**. Use sempre o Git Bash nesta disciplina.
3. Na barra da esquerda, abra **Extensions**, procure **REST Client** e clique em **Install** **(conferir na tela)**.

> **Conferir no laboratório:** se a extensão REST Client pode ser instalada (ela precisa de internet).

## Parte 4 – Conferir o Node.js

No terminal Git Bash do VS Code, digite:

```bash
node -v
```

Deve aparecer a versão, começando com `v24`:

```text
v24.23.0
```

O número depois do `v24.` pode ser outro. Agora o `npm`, que vem junto com o Node:

```bash
npm -v
```

```text
11.21.3
```

Se aparecer `command not found`, feche e abra o VS Code de novo. Se o `npm`
não funcionar no **PowerShell** ("a execução de scripts foi desabilitada
neste sistema"), troque o terminal para o **Git Bash** ou o **Prompt de
Comando**: não mude a configuração do Windows **(conferir no laboratório)**.

## Parte 5 – Ligar a API da Biblioteca

1. Baixe o repositório da disciplina: no GitHub, botão verde **Code → Download ZIP** **(conferir na tela)**. Extraia o `.zip`.
2. No VS Code, abra a pasta `laboratorio-de-software/api-biblioteca` (**File → Open Folder**) **(conferir na tela)**.
3. Abra o terminal Git Bash (parte 3). Ele já começa dentro da pasta `api-biblioteca`.

**Passo 1.** Crie o arquivo de configuração `.env`, copiando o exemplo:

```bash
cp .env.example .env
```

Esse comando não mostra nada quando dá certo. Abra o arquivo `.env` no
VS Code e confira a linha `DB_SENHA`:

| Caminho | Como deixar a linha |
|---|---|
| A – MariaDB sozinho | `DB_SENHA=` seguido da senha que você anotou |
| B – XAMPP | `DB_SENHA=` vazio, do jeito que já está |

Salve o arquivo (`Ctrl + S`). O `.env` fica só no seu computador: ele não
vai para o GitHub.

**Passo 2.** Instale as dependências da API:

```bash
npm install
```

Espere terminar. As últimas linhas devem ser parecidas com estas (os números
de pacotes e o tempo podem mudar):

```text
added 91 packages, and audited 92 packages in 462ms

35 packages are looking for funding
  run `npm fund` for details

found 0 vulnerabilities
```

Apareceu a pasta `node_modules`. Ela **nunca** vai para o GitHub nem para o
pendrive: se precisar, ela é criada de novo com o `npm install`.

> **Conferir no laboratório:** quanto tempo o `npm install` leva em cada
> máquina, e se ele funciona com o proxy da escola. Sem internet, ele não
> funciona.

**Passo 3.** Crie o banco da biblioteca:

```bash
npm run banco
```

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

```text
> api-biblioteca@1.0.0 start
> node src/servidor.js

API da Biblioteca rodando em http://localhost:3000
Para parar, aperte Ctrl+C neste terminal.
```

Pronto: a API está ligada. **Não feche este terminal.**

## Parte 6 – Testar o login

1. No VS Code, abra o arquivo `requisicoes.http` (na pasta `api-biblioteca`).
2. Em cima da primeira requisição, a do login, clique em **Send Request** **(conferir na tela)**.
3. Do lado direito aparece a resposta. A primeira linha deve ser `HTTP/1.1 200 OK` e, no corpo, um `token` e os dados da funcionária:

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

O token muda a cada login. Os dados de exemplo são **fictícios**, e a senha
`biblioteca123` é só para uso local.

**Sem o REST Client?** Abra um **segundo** terminal Git Bash (o primeiro
está ocupado com a API) e use o `curl`:

```bash
curl -s -X POST http://localhost:3000/api/login -H "Content-Type: application/json" -d '{"email": "bibliotecaria@exemplo.com", "senha": "biblioteca123"}'
```

A resposta é o mesmo JSON, numa linha só.

## Parte 7 – Desligar e guardar

1. No terminal da API, aperte `Ctrl + C`. A API desliga.
2. Copie a sua pasta `meu-laboratorio` para o GitHub ou o pendrive (hoje ela ainda está vazia, mas crie o hábito).

Na próxima vez, para ligar a API basta abrir o terminal na pasta
`api-biblioteca` e rodar `npm start`. O `npm install` e o `npm run banco`
só precisam ser feitos de novo se a pasta for apagada (veja abaixo).

## Se o laboratório apaga os arquivos (conferir no laboratório)

Se o computador volta ao estado original quando é desligado, no começo da
aula em que for usar a API:

1. Baixe o repositório da disciplina de novo (parte 5, item 1).
2. Na pasta `api-biblioteca`, faça de novo os passos 1 a 4 da parte 5: `cp .env.example .env` (e a senha, se houver), `npm install`, `npm run banco` e `npm start`.
3. Traga a sua pasta `meu-laboratorio` do GitHub ou do pendrive.

Tempo estimado: **5 a 15 minutos**, dependendo da internet. No fim da aula,
salve a `meu-laboratorio` **sem** a pasta `node_modules`.

## Erros comuns

| No terminal aparece | O que fazer |
|---|---|
| `bash: node: command not found` | O Node não está instalado, ou o VS Code foi aberto antes da instalação: feche e abra o VS Code. |
| `Arquivo .env não encontrado. Copie o arquivo .env.example com o nome .env (veja o README).` | Faltou o passo 1: `cp .env.example .env`. |
| `Cannot find package 'express'` | Faltou o passo 2: `npm install`. |
| `Não foi possível conectar ao MariaDB em 127.0.0.1:3306. Confira se o serviço do MariaDB está rodando.` | O MariaDB está desligado. XAMPP: **Start** na linha MySQL. MariaDB sozinho: peça ajuda ao professor para iniciar o serviço. |
| `O MariaDB recusou o usuário "root" ou a senha. Confira DB_USUARIO e DB_SENHA no arquivo .env.` | A senha no `.env` está errada: vazia no XAMPP, a senha anotada no MariaDB sozinho. Salve o `.env` e rode o comando de novo. |
| `O banco "biblioteca" não existe. Crie o banco com: npm run banco` | Faltou o passo 3: `npm run banco`. |
| `A porta 3000 já está em uso. Feche o outro programa (talvez outro terminal com a API) ou mude PORTA no arquivo .env.` | A API já está ligada em outro terminal. Use aquele, ou feche-o com `Ctrl + C`. |
| A execução de scripts foi desabilitada neste sistema | Você está no PowerShell: troque o terminal para o Git Bash. |

O [README da API](../../api-biblioteca/README.md) tem a lista completa de
problemas e todas as rotas.

## Para conferir no laboratório

- [ ] Instalar o Node.js e o MariaDB sem senha de administrador.
- [ ] O serviço do MariaDB liga sozinho ao iniciar o Windows.
- [ ] A senha do `root` do MariaDB nas máquinas.
- [ ] As portas 3000 e 3306 estão livres.
- [ ] O `npm install` com o proxy da escola, e o tempo dele em cada máquina.
- [ ] O `npm` no PowerShell (política de execução).
- [ ] O laboratório apaga os arquivos ao desligar.

Próxima aula: metodologias de projeto.
