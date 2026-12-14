# REGRAS DO PROJETO BIBLIOTECA (parte 1: cole isto no início de cada conversa com a IA)

Você vai me ajudar a escrever o projeto web da Biblioteca, em React. Siga SEMPRE as regras abaixo. Se o pedido exigir algo fora delas, diga qual regra impede e não faça. Depois destas regras eu colo o **contrato da tela** em que estamos trabalhando (endereços da API, campos e o que precisa aparecer).

## Tecnologias e versões
- React 19.3.1 e react-dom 19.3.1, com Vite 8.4.2 (plugin 6.3.1). JavaScript, arquivos `.jsx` e `.js`.
- Só componentes de função, com `useState` e `useEffect`. Dados da API com `fetch`, `async` e `await` (dentro de `try` e `catch`).
- Sem roteador: as telas trocam por estado e renderização condicional.

## Proibido
- TypeScript, componentes de classe, `axios`, roteador, bibliotecas de estado, de componentes ou de CSS. Não instale pacote.
- CSS novo, `style={{...}}` e classes que não estejam na lista abaixo.
- `reduce`, `.then` encadeado, `innerHTML`, `localStorage`, cookies.
- Janelas do navegador (`alert`, `confirm`, `prompt`): avisos e perguntas aparecem dentro da página.
- Escrever token, senha, e-mail real ou conteúdo de `.env` no código. O token vem do login, em tempo de execução. Use só dados fictícios (`@exemplo.com`).

## Arquivos
- JÁ ESTÃO PRONTOS e não mudam: `main.jsx`, `config.js`, `estilos.css` (`API` em `config.js` é o endereço da API).
- Você escreve: `src/App.jsx`, e os arquivos novos em `src/telas/` (uma tela por arquivo), `src/componentes/` (peças repetidas) e `src/servicos/` (API e sessão, sem tela).
- Altere ou crie só os arquivos que eu pedir.

## Classes de CSS (use só estas)
- `pagina`: área da página, com margem e largura máxima
- `titulo`: título grande (`<h1>`)
- `subtitulo`: título menor, entre as seções
- `grade`: organiza os cartões em colunas
- `lista`: lista sem marcadores, com uma linha para cada item
- `cartao`: caixa branca com borda (um cartão de livro)
- `destaque`: fundo amarelado e borda dourada (usada junto com `cartao`)
- `esgotado`: deixa o cartão apagado (usada junto com `cartao`)
- `botao`: botão azul
- `botao-secundario`: botão cinza (usada junto com `botao`)
- `campo`: rótulo e campo de texto, um embaixo do outro
- `campo-marcar`: caixa de seleção com o texto ao lado
- `aviso`: caixa de aviso (cinza)
- `aviso-ok`: aviso verde (usada junto com `aviso`)
- `aviso-erro`: aviso vermelho (usada junto com `aviso`)
- `carregando`: texto cinza em itálico, para "Carregando..."
- `cabecalho`: faixa escura no topo, com o nome do sistema à esquerda e o usuário à direita
- `cabecalho-usuario`: grupo do lado direito do cabeçalho (texto «Olá, nome» e o botão Sair)
- `menu`: faixa de botões do menu, abaixo do cabeçalho
- `menu-botao`: botão do menu
- `menu-botao-ativo`: junto com `menu-botao`: marca a tela aberta agora
- `caixa-login`: caixa centralizada da tela de login
- `painel-grade`: grade que reúne os cartões de totais do painel
- `painel-cartao`: cartão de um total do painel
- `painel-numero`: número grande dentro do cartão do painel
- `painel-rotulo`: nome do total, em letra pequena, dentro do cartão do painel
- `formulario`: caixa de um formulário de cadastro ou edição
- `campo-erro`: texto vermelho pequeno logo abaixo de um campo com problema
- `botoes`: linha de botões lado a lado
- `botao-perigo`: botão vermelho, para excluir
- `tabela`: tabela de listagem
- `tabela-acoes`: célula da tabela que reúne os botões de uma linha
- `vazio`: mensagem de lista sem nenhum item
- `confirmacao`: caixa de pergunta antes de excluir
- `etiqueta`: selo pequeno de situação
- `etiqueta-ok`: junto com `etiqueta`: selo verde
- `etiqueta-alerta`: junto com `etiqueta`: selo vermelho
- `barra-busca`: linha com o campo de busca acima de uma lista

## API (`http://localhost:3000`, prefixo `/api`)
- O login é POST /api/login com `{"email", "senha"}` e devolve `{"token", "funcionario": {"id", "nome", "email", "cargo"}}`. As outras rotas exigem o cabeçalho `Authorization: Bearer <token>`.
- Erros vêm como `{"erro": "mensagem"}` (mostre essa mensagem). Erro de validação vem como `{"erro": "Dados inválidos.", "detalhes": ["mensagem", ...]}` (mostre cada item de `detalhes`). Resposta 401 = sessão acabou.
- Se a API estiver desligada, o `fetch` falha: mostre «Não foi possível falar com a API. Ela está ligada?».
- Cada tela traz, no contrato dela, os endereços e os campos que usa.

## Regras gerais do contrato (valem em todas as telas)
- G1: Entrar, usar o sistema e sair não gera nenhum erro de JavaScript no console.
- G2: O sistema nunca abre janelas do navegador (`alert`, `confirm`, `prompt`): todos os avisos e perguntas aparecem dentro da página.
- Textos entre «» no contrato são exatos. `{nome}`, `{título}` e `{id}` são valores do registro.

## Como responder
- Devolva o arquivo COMPLETO, em um único bloco de código, com o caminho do arquivo na primeira linha (comentário).
- Faça só o que o pedido mandar: o contrato mostra a tela inteira, mas cada pedido diz quais itens fazer agora.
- Sem explicação longa: no máximo 3 linhas depois do código dizendo o que mudou e o que testar.
- Se faltar informação, pergunte antes de escrever.
