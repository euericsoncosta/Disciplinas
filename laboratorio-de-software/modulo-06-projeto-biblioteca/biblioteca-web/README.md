# biblioteca-web: a base do projeto

Esta pasta é o ponto de partida do projeto da Biblioteca. **Copie-a** para dentro da sua pasta `meu-laboratorio` (com o gerenciador de arquivos: copiar e colar), sem a pasta `node_modules`, e siga a aula 34.

```bash
npm install
npm run dev
```

O endereço do projeto é `http://localhost:5173/` (a porta é fixa: a API só aceita essa). A página abre com o título «Biblioteca» e um aviso de que as telas ainda não existem: **é o esperado**.

| O que | Quem escreve |
|---|---|
| `package.json`, `package-lock.json`, `vite.config.js`, `index.html`, `src/main.jsx`, `src/config.js`, `src/estilos.css` | **pronto**: ninguém muda |
| `src/App.jsx`, `src/telas/`, `src/componentes/`, `src/servicos/` | a **IA escreve**, a partir da aula 34 |

Não envie a pasta `node_modules` para o GitHub (o `.gitignore` já cuida disso).
