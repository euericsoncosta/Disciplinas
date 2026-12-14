# Módulo 06 – Projeto guiado Biblioteca (aulas 34 a 44)

Neste módulo você **constrói o sistema web da Biblioteca**, em React, falando com a API que já conhece. A **IA escreve o código**; o seu trabalho é **pedir com precisão, ler, testar, corrigir, registrar e explicar**, com o método do Módulo 05.

## Como o módulo funciona

- **Aulas 34 a 40:** o professor mostra o ciclo completo no projetor e a turma faz **junto**, cada aluno com a sua IA (ou com as respostas prontas, se o Gemini não abrir).
- **Aulas 41 e 42:** você repete o ciclo **sozinho**, no cadastro de Livros.
- **Cada aluno recebe um código diferente da IA.** Por isso nada aqui depende de um código específico: o que vale é o **contrato de tela**, que diz o que precisa aparecer e como o sistema precisa se comportar.
- Cada aula segue sempre a mesma ordem: **objetivo e contrato**, **pedidos sugeridos**, **ler**, **testar**, **corrigir**, **registrar**, **explicar** e **guardar**.

## Aulas

| Aula | Tema | O que a aula entrega | Como é dada | Pasta |
|---|---|---|---|---|
| 34 | Projeto e tela de login | copiar a base, `npm install`, conferir a API; login com mensagens para erro e API desligada | professor demonstra, turma faz junto | [`aula-34-projeto-e-login`](aula-34-projeto-e-login/README.md) |
| 35 | Guardar e enviar o token | `sessionStorage`, `Authorization`, Sair, 401 volta ao login | professor demonstra, turma faz junto | [`aula-35-guardar-e-enviar-token`](aula-35-guardar-e-enviar-token/README.md) |
| 36 | Layout e painel inicial | cabeçalho, menu por estado, totais de `GET /api/resumo` | professor demonstra, turma faz junto | [`aula-36-layout-e-painel`](aula-36-layout-e-painel/README.md) |
| 37 | Alunos: listar | tabela de alunos, busca, vazio e erro | professor demonstra, turma faz junto | [`aula-37-alunos-listar`](aula-37-alunos-listar/README.md) |
| 38 | Alunos: cadastrar | formulário controlado, validação, mensagens da API | professor demonstra, turma faz junto | [`aula-38-alunos-cadastrar`](aula-38-alunos-cadastrar/README.md) |
| 39 | Alunos: editar | o mesmo formulário preenchido, `PUT` | professor demonstra, turma faz junto | [`aula-39-alunos-editar`](aula-39-alunos-editar/README.md) |
| 40 | Alunos: excluir | confirmação antes de excluir, `DELETE`, erro de aluno com empréstimo | professor demonstra, turma faz junto | [`aula-40-alunos-excluir`](aula-40-alunos-excluir/README.md) |
| 41 | Atividade: Livros (parte 1) | listar e cadastrar livros, sozinhos | alunos sozinhos, com a sua IA | [`aula-41-atividade-livros-parte-1`](aula-41-atividade-livros-parte-1/README.md) |
| 42 | Atividade: Livros (parte 2) | editar e excluir livros, sozinhos | alunos sozinhos, com a sua IA | [`aula-42-atividade-livros-parte-2`](aula-42-atividade-livros-parte-2/README.md) |
| 43 | Correção da atividade de Livros | defeitos mais comuns e como pedir a correção | correção em conjunto | [`aula-43-correcao-livros`](aula-43-correcao-livros/README.md) |
| 44 | Ajustes, mensagens, testes e treino da defesa | tabela de testes completa, mensagens, explicar e alterar na hora | treino em duplas | [`aula-44-ajustes-testes-e-defesa`](aula-44-ajustes-testes-e-defesa/README.md) |


## O que vem pronto e o que a IA escreve

A pasta [`biblioteca-web`](biblioteca-web/README.md) é a base do projeto. A linha de corte é esta:

| Vem pronto (a IA não pode mudar) | A IA escreve (a partir da aula 34) |
|---|---|
| `package.json` e `package-lock.json` (versões fixas, sem pacote extra) | `src/App.jsx`: qual tela aparece |
| `vite.config.js` e `index.html` (porta `5173`, a que a API aceita) | `src/telas/`: uma tela por arquivo |
| `src/main.jsx` (liga o React à página) | `src/componentes/`: peças que se repetem |
| `src/config.js` (endereço da API) | `src/servicos/`: conversa com a API e guarda a sessão |
| `src/estilos.css` (**todo** o CSS das telas do projeto) |  |
| as pastas `telas`, `componentes` e `servicos`, vazias |  |

**Por que essa linha:** configuração e CSS são o que a IA mais **inventa** e o que menos ensina: classe de CSS que não existe, pacote que não está instalado, porta errada. Com tudo isso pronto, o trabalho da IA e o seu ficam nas **telas e no comportamento**, que é o que o contrato descreve e o que a defesa oral vai cobrar.

## Arquivos deste módulo

| Arquivo ou pasta | Para que serve |
|---|---|
| [`CONTRATO-DE-TELA.md`](CONTRATO-DE-TELA.md) | o que precisa existir em cada tela; é a base da sua **tabela de testes** |
| [`REGRAS-DO-PROJETO.md`](REGRAS-DO-PROJETO.md) | as **regras gerais**: você cola **no início de cada conversa** com a IA |
| [`contratos-de-tela/`](contratos-de-tela/README.md) | um arquivo curto **por tela** (endpoints, campos e itens do contrato): você cola **junto com as regras gerais** o da tela em que está trabalhando |
| [`biblioteca-web/`](biblioteca-web/README.md) | a base do projeto, que você copia para a sua pasta de trabalho |
| [`pontos-de-controle/`](pontos-de-controle/README.md) | o projeto ao fim de cada aula demonstrada, para quem se perdeu |
| [`../modulo-05-trabalhando-com-ia/modelos/`](../modulo-05-trabalhando-com-ia/modelos/) | lista de leitura, tabela de testes, pedido de correção e **registro de pedidos** |

## O que você precisa antes de começar

- A API da Biblioteca ligada (`npm start`, na pasta `api-biblioteca`) e o MariaDB ligado.
- O `REGRAS-DO-PROJETO.md` (regras gerais), o **contrato da tela** em que vai trabalhar e o Gemini (janela privativa do Firefox, conta institucional), como na aula 31.
- O **login de exemplo** que está no README da API. Você o **digita à mão** nos campos: nunca no código, nunca na conversa com a IA.

## Guardar o trabalho

Ao fim de cada aula, **commit local** (`git add .` e `git commit -m`). Enviar para o GitHub é **recomendado**, mas não obrigatório em toda aula: use a [folha de consulta do token](../../programacao-web-js/modulo-09-git-e-github/folha-de-consulta-token.md) (token fino, de um repositório só, de 1 dia). A identidade do Git fica **no projeto**, nunca no nível global (veja a [aula 45 de programacao-web-js](../../programacao-web-js/modulo-09-git-e-github/aula-45-init-status-add/README.md)).

## Se você se perdeu

Use o ponto de controle da aula anterior, **sem perder o que já fez**: veja [`pontos-de-controle`](pontos-de-controle/README.md).

## Se o Gemini não abrir

As aulas 34 a 40 funcionam sem ele: o professor entrega a resposta pronta de cada passo, e você faz **ler**, **testar**, **corrigir** e **explicar** do mesmo jeito. Nas aulas 41 e 42 (Livros), o professor combina com a turma como seguir.
