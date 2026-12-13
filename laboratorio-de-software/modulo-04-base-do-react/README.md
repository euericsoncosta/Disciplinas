# Módulo 04 – Base do React (aulas 25 a 30)

Neste módulo você aprende a **ler** React: componentes, props, estado, listas, condições, formulário e busca de dados na API. Você **não escreve componente do zero**: lê, prevê, roda, altera e explica. É o treino de leitura que prepara o trabalho com IA do módulo 05 e o projeto do módulo 06.

## O formato de cada aula

1. **Ler** um componente pronto e curto, com dados da biblioteca.
2. **Prever** por escrito o que vai aparecer na tela, antes de rodar.
3. **Rodar** e comparar com a previsão.
4. **Alterar**: pequenas mudanças guiadas no código pronto.
5. **Explicar** com as suas palavras o que um trecho faz (o treino da defesa oral).

## Uso de IA neste módulo

Neste módulo a IA é só **tutora**: você pode pedir que ela **explique um trecho** que não entendeu ou mostre **um exemplo parecido**. Você **não** pede a resposta da previsão, da alteração nem da atividade. O motivo é simples: o objetivo do módulo é você conseguir ler o código; se a IA lê por você, a leitura não é treinada, e no projeto você não saberá conferir o que ela escreveu. (Veja a nota no [módulo 03](../modulo-03-javascript-moderno/README.md).)

## Aulas

| Aula | Tema | Pasta |
|---|---|---|
| 25 | Projeto com Vite, componente e JSX | [`aula-25-projeto-com-vite`](aula-25-projeto-com-vite/README.md) |
| 26 | Props e listas: `map` e `key` | [`aula-26-props-e-listas`](aula-26-props-e-listas/README.md) |
| 27 | Estado e eventos: `useState` | [`aula-27-estado-e-eventos`](aula-27-estado-e-eventos/README.md) |
| 28 | Renderização condicional e formulário controlado | [`aula-28-condicoes-e-formulario`](aula-28-condicoes-e-formulario/README.md) |
| 29 | `useEffect`: buscar dados da API | [`aula-29-useeffect-buscar-dados`](aula-29-useeffect-buscar-dados/README.md) |
| 30 | Atividade: ler, prever e alterar | [`aula-30-atividade-ler-e-alterar`](aula-30-atividade-ler-e-alterar/README.md) |

## O projeto `app-react`

- Um único projeto, com **menu de aulas** e sem rotas (sem troca de página).
- `npm install` **uma vez** (aula 25), `npm run dev` em cada dia de aula.
- Só componentes de função, com `useState` e `useEffect`. Sem classes, sem TypeScript, sem bibliotecas de estado, de componentes ou de requisição.
- Você edita **só** o arquivo da aula do dia: `src/aulas/AulaNN.jsx`. O CSS e os dados já estão prontos.
- Aulas 29 e 30: a API da Biblioteca precisa estar ligada (`npm run banco` e `npm start` em `api-biblioteca`).

## O que fica para o módulo 06

- Guardar o token (entre uma visita e outra), enviar dados (`POST`, `PUT` e `DELETE`) e as telas de cadastro, edição e exclusão.
- `useEffect` com dependências no `[]` (buscar de novo quando algo muda) e limpeza de efeito.
- Dividir a aplicação em várias telas e compartilhar estado entre componentes.

Esses temas pedem o projeto completo e a IA como ajuda; aqui o objetivo é só **ler** React com segurança.
