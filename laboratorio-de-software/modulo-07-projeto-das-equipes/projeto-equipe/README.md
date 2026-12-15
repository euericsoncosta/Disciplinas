# projeto-equipe: a base do projeto de cada equipe

Esta pasta é o ponto de partida do projeto da equipe, **igual para as cinco APIs**. Ela nasce da `biblioteca-web` do Módulo 06,
sem nada que seja da Biblioteca. Uma pessoa da equipe **copia** a pasta para dentro do repositório da equipe (sem `node_modules`) e a
equipe segue as aulas 45 a 48.

```bash
npm install
npm run dev
```

O endereço do projeto é `http://localhost:5173/` (a porta é fixa: as APIs só aceitam essa). A página abre com o título
«Projeto da equipe» e um aviso de que as telas ainda não existem: **é o esperado**.

## O que já vem pronto e o que a IA escreve (a linha de corte)

| O que | Quem escreve |
|---|---|
| `package.json`, `package-lock.json`, `vite.config.js`, `index.html`, `src/main.jsx`, `src/estilos.css` | **pronto**: ninguém muda |
| `src/config.js` | **pronto**: a equipe muda **uma linha**, uma vez (`API_ESCOLHIDA`). A IA não mexe |
| `src/App.jsx`, `src/telas/`, `src/componentes/`, `src/servicos/` | a **IA escreve**, a partir do contrato de tela da API escolhida |

**Por que o corte é aqui.** O que é igual em qualquer projeto (versões, Vite, CSS) vem pronto, para ninguém perder tempo nem
quebrar o que funciona. O que depende do sistema (telas, textos, chamadas à API, regras) é o trabalho da equipe com a IA, seguindo o
contrato. O CSS tem as **mesmas classes** que as «Regras do projeto» de cada API listam: a IA só pode usar essas.

## A linha que a equipe muda em `src/config.js`

```js
const API_ESCOLHIDA = 'reserva-de-laboratorios';
```

| API | Valor de `API_ESCOLHIDA` | Porta |
|---|---|:---:|
| Reserva de Laboratórios | `'reserva-de-laboratorios'` | 3001 |
| Estágios | `'estagios'` | 3002 |
| Chamados de Suporte | `'chamados'` | 3003 |
| Eventos Escolares | `'eventos'` | 3004 |
| Diário de Notas | `'diario-de-notas'` | 3005 |

Se o nome estiver errado, o console do Firefox mostra «config.js: ... não é uma API da lista». Se a página não consegue falar com a API,
confira a porta, que a API está ligada e o diagnóstico do `README.md` do módulo («Ligar só a API da sua equipe»).

Não envie a pasta `node_modules` para o GitHub (o `.gitignore` já cuida disso).
