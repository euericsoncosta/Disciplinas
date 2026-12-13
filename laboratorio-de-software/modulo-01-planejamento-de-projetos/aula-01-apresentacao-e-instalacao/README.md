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
| 04 | 25 a 30 | aprender a **ler** React |
| 05 | 31 a 33 | trabalhar com IA: pedir, ler, testar e corrigir o código |
| 06 | 34 a 44 | fazer as telas do sistema da biblioteca (projeto guiado) |
| 07 | 45 a 56 | fazer, em equipe, o projeto de vocês |
| 08 | 57 a 60 | publicar e apresentar o projeto |

O sistema tem duas partes:

- **API** (back-end): recebe os pedidos, guarda os dados no banco MariaDB e
  responde. **Ela já vem pronta.** Você só instala e liga.
- **Telas** (front-end): o que o usuário vê. Vocês vão fazer em React, a
  partir do módulo 04. O visual (CSS) também vem pronto.

## Parte 2 – A sua pasta de trabalho

Tudo o que você fizer na disciplina fica numa pasta só sua, chamada
`meu-laboratorio`.

1. Abra o gerenciador de arquivos do Linux Mint (o **Arquivos**, também chamado **Nemo**) e entre na **Pasta pessoal** e depois em **Documentos** **(conferir na tela)**.
2. Clique com o botão direito num espaço vazio, escolha a opção de criar uma **nova pasta** **(conferir na tela)** e dê o nome `meu-laboratorio` (sem acento e sem espaço).
3. De vez em quando, copie essa pasta para o seu GitHub ou para um pendrive: é a sua **cópia de segurança** (recomendada, não obrigatória em toda aula). Cada aluno usa sempre o mesmo computador, então a pasta continua lá de uma aula para a outra **(conferir no laboratório)**.

A pasta da disciplina, que você baixa do GitHub, **não** é lugar de guardar
trabalho: quando você baixar de novo, ela é substituída.

## Parte 3 – Instalar o Node.js

Os computadores do laboratório usam **Linux Mint**. Antes desta aula, o professor
já instalou o **MariaDB** (o banco de dados) e criou o usuário do banco
`biblioteca`. Você instala o **Node.js**, que roda a API, na sua pasta
pessoal, sem precisar de senha de administrador.

| Programa | Versão | Quem instala |
|---|---|---|
| VS Code | a mais nova | já vem no laboratório |
| MariaDB | a do laboratório | o professor, antes da aula |
| Node.js | **24 LTS** | você, nesta parte |

O material foi testado com o Node.js 22.23.5, 24.23.0 e 26.14.0 e com o
MariaDB 10.6.23 e 10.11.14, nas bases do Linux Mint 21 e 22 (Ubuntu 22.04
e 24.04).

**Primeiro, veja a versão do sistema.** No VS Code, abra o terminal: menu
**Terminal → New Terminal** **(conferir na tela)**. Digite:

```bash
cat /etc/os-release
```

Aparecem várias linhas. Procure estas três e anote no caderno o que vem
depois do `=` **(conferir no laboratório)**:

| Linha | O que diz |
|---|---|
| `NAME=` | o nome do sistema: deve ser `"Linux Mint"` |
| `VERSION=` | a versão: começa com `21` ou com `22` (por exemplo, `"22.1 (Xia)"`) |
| `UBUNTU_CODENAME=` | a base: `jammy` (Ubuntu 22.04) no Mint 21, `noble` (Ubuntu 24.04) no Mint 22 |

Os passos desta aula são os mesmos nas duas versões.

**Agora, veja se o Node.js já está instalado.** No mesmo terminal, digite:

```bash
node -v
```

Se aparecer `v22`, `v24` ou um número maior, o Node.js já está pronto:
pule para a parte 4. Siga os passos abaixo se aparecer um número menor,
como `v18`, ou uma mensagem dizendo que o comando `node` não foi encontrado
(em inglês ou em português), por exemplo `Command 'node' not found` ou `node: command not found` **(conferir no laboratório)**.

> **Atenção:** se o terminal sugerir `sudo apt install nodejs`, **não**
> use. O Node.js do `apt` é antigo demais para a API: versão 12 no Mint 21
> e 18 no Mint 22.

**Passo 1.** Vá para a sua pasta pessoal (o `~` é o nome curto dela):

```bash
cd ~
```

**Passo 2.** Baixe o Node.js 24 (são cerca de 30 MB):

```bash
curl -fLO https://nodejs.org/dist/v24.23.0/node-v24.23.0-linux-x64.tar.xz
```

Aparece uma barra de progresso. Espere chegar a 100%. Se aparecer uma
mensagem começando com `curl:`, veja a seção
[Se o download ou o npm install falhar](#se-o-download-ou-o-npm-install-falhar-conferir-no-laboratório).

**Passo 3.** Extraia o arquivo baixado (não mostra nada quando dá certo):

```bash
tar -xf node-v24.23.0-linux-x64.tar.xz
```

**Passo 4.** Avise o terminal onde o Node.js ficou. Copie a linha inteira,
com as aspas simples (não mostra nada quando dá certo):

```bash
echo 'export PATH="$HOME/node-v24.23.0-linux-x64/bin:$PATH"' >> ~/.bashrc
```

Rode esse comando **uma vez só**. Agora **feche o VS Code e abra de novo**,
para o terminal ler a mudança.

> **Conferir no laboratório:** se o download do Node.js funciona com a rede
> da escola; se a pasta pessoal continua lá depois que o computador desliga
> (se for apagada, os passos 1 a 4 precisam ser feitos de novo).

### Extensão REST Client no VS Code

Na barra da esquerda do VS Code, abra **Extensions**, procure **REST Client** e clique em **Install** **(conferir na tela)**.

> **Conferir no laboratório:** se a extensão REST Client pode ser instalada (ela precisa de internet).

## Parte 4 – Conferir o Node.js

No terminal do VS Code, digite:

```bash
node -v
```

Deve aparecer a versão. Com o Node.js da parte 3, é esta:

```text
v24.23.0
```

Se o professor instalou outro Node.js, o número pode ser outro: vale qualquer um a partir de `v22`. Agora o `npm`, que vem junto com o Node:

```bash
npm -v
```

```text
11.21.3
```

Se aparecer que o comando não foi encontrado, feche e abra o VS Code de novo.
Se continuar, confira o passo 4 da parte 3.

## Parte 5 – Ligar a API da Biblioteca

1. Baixe o repositório da disciplina: no GitHub, botão verde **Code → Download ZIP** **(conferir na tela)**. No gerenciador de arquivos (Arquivos/Nemo), clique com o botão direito no `.zip` e escolha **Extrair aqui** **(conferir na tela)**.
2. No VS Code, abra a pasta `laboratorio-de-software/api-biblioteca` (**File → Open Folder**) **(conferir na tela)**.
3. Abra o terminal (menu **Terminal → New Terminal**). Ele já começa dentro da pasta `api-biblioteca`.

**Passo 1.** Crie o arquivo de configuração `.env`, copiando o exemplo:

```bash
cp .env.example .env
```

Esse comando não mostra nada quando dá certo. Abra o arquivo `.env` no
VS Code e procure a linha `DB_SENHA=`. Escreva, logo depois do `=`, a senha
do banco que o professor passar (sem espaço e sem aspas). A linha
`DB_USUARIO=biblioteca` fica como está.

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

Apareceu a pasta `node_modules`. Ela **nunca** vai para o GitHub nem para a
sua pasta `meu-laboratorio`: se precisar, ela é criada de novo com o
`npm install`.

Se aparecer uma mensagem começando com `npm error`, veja a seção
[Se o download ou o npm install falhar](#se-o-download-ou-o-npm-install-falhar-conferir-no-laboratório).

> **Conferir no laboratório:** quanto tempo o `npm install` leva em cada
> máquina, e se ele funciona com a rede da escola. Sem internet, ele não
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

**Sem o REST Client?** Abra um **segundo** terminal (no VS Code, o botão
**+** do terminal; o primeiro está ocupado com a API) e use o `curl`:

```bash
curl -s -X POST http://localhost:3000/api/login -H "Content-Type: application/json" -d '{"email": "bibliotecaria@exemplo.com", "senha": "biblioteca123"}'
```

A resposta é o mesmo JSON, numa linha só.

## Parte 7 – Desligar e guardar

1. No terminal da API, aperte `Ctrl + C`. A API desliga.
2. Se quiser, copie a sua pasta `meu-laboratorio` para o GitHub ou o pendrive (hoje ela ainda está vazia): a cópia de segurança é recomendada, mas não precisa ser feita em toda aula.

Na próxima vez, para ligar a API basta abrir o terminal na pasta
`api-biblioteca` e rodar `npm start`. O `npm install` e o `npm run banco`
só precisam ser feitos de novo se a pasta for apagada (veja abaixo): o Node.js, a `node_modules` e a sua pasta de trabalho continuam no computador de uma aula para a outra.

## Se o download ou o npm install falhar (conferir no laboratório)

Faça esta parte **só** se o `curl` da parte 3 ou o `npm install` da parte 5
der erro. Leia o começo da mensagem e procure na tabela:

| Começo da mensagem | O que quer dizer | O que fazer |
|---|---|---|
| `curl: (6) Could not resolve host` ou `npm error code ENOTFOUND` | o computador não achou o site: sem internet, ou a rede só funciona pelo proxy | confira se o navegador abre sites; se a escola usa proxy, faça o **caminho A** |
| `curl: (7) Failed to connect` ou `npm error code ECONNREFUSED` | a conexão foi recusada: o endereço do proxy está errado ou o proxy está desligado | confira o endereço do proxy (caminho A) com o professor |
| `curl: (22) The requested URL returned error: 403` ou `npm error code E403` | a rede da escola bloqueia o site | chame o professor: ele pede a liberação dos sites ou usa o **caminho B** |
| `curl: (22) The requested URL returned error: 404` | o endereço foi digitado errado | copie o comando de novo, inteiro |
| `curl: (60) SSL certificate problem` ou `npm error code SELF_SIGNED_CERT_IN_CHAIN` | o proxy da escola abre as conexões seguras e o Linux não confia nele | chame o professor; **não** desligue a verificação de segurança. Enquanto isso, **caminho B** |
| `curl: (28)` ou `npm error code ETIMEDOUT` | a rede demorou demais para responder | tente de novo; se repetir, chame o professor |

### Caminho A – A escola usa proxy

Peça ao professor o endereço do proxy (algo como `http://endereco:porta`).
Nos comandos abaixo, troque `endereco-do-proxy:porta` por ele.

Para o `curl`, neste terminal (não mostra nada quando dá certo):

```bash
export https_proxy=http://endereco-do-proxy:porta
```

Isso vale só para este terminal: se abrir outro, rode de novo. Depois,
repita o comando que falhou.

Para o `npm` (fica guardado no arquivo `~/.npmrc` da sua pasta pessoal; não
mostra nada quando dá certo):

```bash
npm config set proxy http://endereco-do-proxy:porta
npm config set https-proxy http://endereco-do-proxy:porta
```

Depois, rode o `npm install` de novo. Se um dia o proxy deixar de existir,
apague as duas configurações com `npm config delete proxy` e
`npm config delete https-proxy`.

### Caminho B – O professor traz tudo no pendrive

Quando a rede não deixa baixar, o professor traz os arquivos preparados em
outro computador (o passo a passo dele está no
[README da API](../../api-biblioteca/README.md#plano-b-sem-internet-no-laboratório)):

- `node-v24.23.0-linux-x64.tar.xz` (o Node.js);
- `node_modules-api-biblioteca.tar.gz` (a pasta `node_modules` da API, compactada);
- se nem o GitHub abrir, também o `.zip` do repositório da disciplina (o mesmo do botão **Download ZIP**).

1. Copie os arquivos do pendrive para a sua **Pasta pessoal**, pelo gerenciador de arquivos (Arquivos) **(conferir na tela)**.
2. **Node.js:** faça os passos 1, 3 e 4 da parte 3. Pule o passo 2 (o download): o arquivo já está na pasta pessoal.
3. **API:** na parte 5, no lugar do `npm install` (passo 2), rode na pasta `api-biblioteca` (não mostra nada quando dá certo):

```bash
tar -xzf ~/node_modules-api-biblioteca.tar.gz
```

Esse comando cria a pasta `node_modules`. Depois, siga a parte 5 a partir do
passo 3 (`npm run banco`).

## Contingência: se o computador foi restaurado ou você mudou de máquina (conferir no laboratório)

Cada aluno usa sempre o mesmo computador, e o Node.js, a `node_modules` e a
pasta de trabalho permanecem de uma aula para a outra: **não repita isto no
começo de toda aula**. Só se o computador voltar ao estado original (por
exemplo, ao ser restaurado) ou se você usar outra máquina, no começo da aula em
que for usar a API:

1. Se o `node -v` não funcionar mais, faça de novo os passos 1 a 4 da parte 3.
2. Baixe o repositório da disciplina de novo (parte 5, item 1).
3. Na pasta `api-biblioteca`, faça de novo os passos 1 a 4 da parte 5: `cp .env.example .env` (e a senha do banco), `npm install`, `npm run banco` e `npm start`.
4. Traga a sua pasta `meu-laboratorio` do GitHub ou do pendrive.

Tempo estimado: **5 a 15 minutos**, dependendo da internet. Quando for guardar
uma cópia de segurança, salve a `meu-laboratorio` **sem** a pasta `node_modules`.

## Erros comuns

| No terminal aparece | O que fazer |
|---|---|
| `Command 'node' not found` ou `node: command not found` (ou em português) | O Node não está instalado (parte 3), ou o VS Code foi aberto antes do passo 4: feche e abra o VS Code. |
| `Esta API precisa do Node.js 22 ou mais novo, e este computador tem o v18.19.1. Instale o Node.js 24 LTS (veja a aula 01).` | O Node do computador é antigo (o do `apt`). Faça a parte 3 e feche e abra o VS Code. |
| `Arquivo .env não encontrado. Copie o arquivo .env.example com o nome .env (veja o README).` | Faltou o passo 1: `cp .env.example .env`. |
| `Cannot find package 'express'` | Faltou o passo 2: `npm install`. |
| `Não foi possível conectar ao MariaDB em 127.0.0.1:3306. Confira se o serviço do MariaDB está rodando.` | O MariaDB está desligado. Chame o professor (ele liga com `sudo systemctl start mariadb`). |
| `O MariaDB recusou o usuário "biblioteca" ou a senha. Confira DB_USUARIO e DB_SENHA no arquivo .env.` | A senha no `.env` está errada ou vazia. Escreva a senha que o professor passou, salve o `.env` e rode o comando de novo. |
| `O banco "biblioteca" não existe. Crie o banco com: npm run banco` | Faltou o passo 3: `npm run banco`. |
| `A porta 3000 já está em uso. Feche o outro programa (talvez outro terminal com a API) ou mude PORTA no arquivo .env.` | A API já está ligada em outro terminal. Use aquele, ou feche-o com `Ctrl + C`. |

O [README da API](../../api-biblioteca/README.md) tem a lista completa de
problemas e todas as rotas.

## Para conferir no laboratório

- [ ] A preparação do laboratório (MariaDB e usuário `biblioteca`) foi feita em todas as máquinas.
- [ ] O download do Node.js (`curl`) funciona com a rede da escola.
- [ ] As portas 3000 e 3306 estão livres.
- [ ] O `npm install` com o proxy da escola, e o tempo dele em cada máquina.
- [ ] A pasta pessoal dos alunos continua lá depois que o computador desliga.

Próxima aula: metodologias de projeto.
