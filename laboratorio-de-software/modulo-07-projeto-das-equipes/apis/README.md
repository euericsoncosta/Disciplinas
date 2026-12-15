# APIs das equipes

Cada pasta é uma API pronta, no mesmo padrão da [API da biblioteca](../../api-biblioteca/README.md): Node.js, Express e MariaDB,
login com token, erros em JSON e exemplos de requisição. **Ninguém escreve back-end**: a equipe escolhe uma e faz as telas em React.

| API | Pasta | Porta | Banco |
|---|---|:---:|---|
| Reserva de Laboratórios | [`reserva-de-laboratorios`](reserva-de-laboratorios/) | 3001 | `escola_reservas` |
| Estágios | [`estagios`](estagios/) | 3002 | `escola_estagios` |
| Chamados de Suporte | [`chamados`](chamados/) | 3003 | `escola_chamados` |
| Eventos Escolares | [`eventos`](eventos/) | 3004 | `escola_eventos` |
| Diário de Notas | [`diario-de-notas`](diario-de-notas/) | 3005 | `escola_diario` |

## Regras que valem para todas

- **Uma porta e um banco por API**, e todo banco começa com `escola_`. O `npm run banco` de cada API recusa qualquer
  nome que não comece com `escola_`, então **nunca apaga o banco da biblioteca** (`biblioteca`, porta 3000).
- A API da biblioteca e a da equipe podem ficar ligadas **ao mesmo tempo**. `GET /api` (sem token) diz qual API está
  respondendo naquela porta; serve para descobrir se a API errada foi ligada.
- Todos os dados são **fictícios**; os e-mails terminam em `@exemplo.com`.
- A **preparação do laboratório** (uma vez por máquina, pelo professor, com `sudo`) acrescenta um `GRANT` para o usuário
  `biblioteca` nos bancos `escola_...`: está na seção 1 do README de cada API.

## Cada pasta de API traz

| O que | Para quê |
|---|---|
| `README.md` | instalação, todas as rotas, erros e exemplos conferidos por teste |
| `requisicoes.http` | requisições de exemplo para o REST Client |
| `banco/*.sql` e `scripts/` | `npm run banco` recria o banco, com os dados de exemplo |
| `contrato-base/` | as regras do projeto e o contrato de cada tela, para a IA e para a tabela de testes |
| `src/` e `testes/` | o código da API e os testes automáticos (`npm test`) |
