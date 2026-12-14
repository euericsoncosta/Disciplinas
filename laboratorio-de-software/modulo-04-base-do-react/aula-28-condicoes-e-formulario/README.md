# Aula 28 – Renderização condicional e formulário controlado

**Módulo 04 · Base do React** · Tipo: aula

## Objetivo

Mostrar ou esconder partes da tela conforme uma condição e ler um formulário inteiro com estado (**formulário controlado**).

## O que você vai editar nesta aula

| Arquivo | O que fazer |
|---|---|
| `meu-laboratorio/app-react/src/aulas/Aula28.jsx` | só este arquivo: faça as alterações da etapa 4 |
| `src/dados.js` | **não edite**: são os dados dos livros e dos alunos, no mesmo formato que a API devolve |
| `src/estilos.css` | **não edite**: o CSS já está pronto (tabela abaixo) |

Você **não escreve componente do zero** neste módulo: lê, prevê, altera e explica.

## Antes de começar

O `npm run dev` da aula 25 precisa estar rodando (se o terminal foi fechado, abra a pasta `meu-laboratorio/app-react` no VS Code e rode `npm run dev` de novo). Não rode `npm install` outra vez.

## Classes de CSS disponíveis nesta aula

| Classe | O que faz |
|---|---|
| `pagina` | área da página, com margem e largura máxima |
| `titulo` | título grande (`<h1>`) |
| `subtitulo` | título menor, entre as seções |
| `cartao` | caixa branca com borda (um cartão de livro) |
| `botao` | botão azul |
| `campo` | rótulo e campo de texto, um embaixo do outro |
| `lista` | lista sem marcadores, com uma linha para cada item |
| `aviso` | caixa de aviso (cinza) |
| `aviso-ok` | aviso verde (usada junto com `aviso`) |
| `aviso-erro` | aviso vermelho (usada junto com `aviso`) |

## Compare com o que você já conhece

| Você já conhece | Agora no React |
|---|---|
| `if (condicao) { ... } else { ... }` (aula 18) | No JSX não cabe `if` no meio da tela: use `{condicao && <p>...</p>}` ou o ternário `{condicao ? A : B}` |
| `condicao ? valorA : valorB` (aula 18) | `{email ? email : 'sem e-mail cadastrado'}`: o mesmo ternário, agora dentro do JSX |
| Juntar vetores à mão e `...` (aula 22) | `setAlunos([...alunos, novoAluno])`: o spread cria um vetor novo com o aluno no fim |
| Ler o formulário só quando o usuário aperta o botão | Formulário **controlado**: o campo mostra o que está no estado, e cada letra digitada atualiza o estado |

## 1. Ler

Abra o arquivo `Aula28.jsx` (pelo VS Code) **sem rodar nada ainda** e leia. Pontos de atenção:

1. `{disponiveis > 0 && <p>...</p>}`: se a condição for verdadeira, o `<p>` aparece; se for falsa, não aparece nada.
2. `{email ? email : 'sem e-mail cadastrado'}` escolhe entre dois valores (como o ternário da aula 18). O `null` do e-mail de Carla é falso.
3. No `<input>`, o `value={nome}` **mostra** o estado e o `onChange` o **atualiza**. Assim o React sempre sabe o que está no campo.
4. `onSubmit={enviar}` roda quando o formulário é enviado. O `evento.preventDefault()` impede que o navegador recarregue a página.
5. `setAlunos([...alunos, { ... }])` não mexe no vetor antigo: cria um novo e entrega ao estado.
6. `{erro && <p>...</p>}` mostra a mensagem só enquanto o estado `erro` tiver texto (texto vazio é falso).

Os trechos que mais importam:

- `{disponiveis > 0 && <p className="aviso aviso-ok">Disponível</p>}`
- `{email ? email : 'sem e-mail cadastrado'}`
- `evento.preventDefault();`
- `setAlunos([...alunos, { id: alunos.length + 1, nome: nome.trim(), email: null }]);`
- `{erro && <p className="aviso aviso-erro">{erro}</p>}`

## 2. Prever

Responda **por escrito** (no caderno ou em `meu-laboratorio/aula-28-previsoes.md`) **antes de rodar**. Escreva o texto exato que você acha que vai aparecer.

1. Quantas vezes aparece a palavra `Disponível` e quantas vezes aparece `Sem exemplares`, nos seis livros?
   Sua previsão: ______________________

2. O que aparece ao lado de `Carla Dias` na lista de alunos?
   Sua previsão: ______________________

3. Você clica em **Cadastrar** com o campo vazio. O que acontece?
   Sua previsão: ______________________

4. Você digita `Elisa` e clica em **Cadastrar**. O que acontece com a lista e com o campo?
   Sua previsão: ______________________

5. Você clica em **Cadastrar** com o campo vazio e, depois, digita `Elisa` e clica de novo. A mensagem de erro continua na tela?
   Sua previsão: ______________________

## 3. Rodar e comparar

Com o `npm run dev` ligado, escolha **Aula 28** no menu do Firefox, e **confira cada previsão**. Onde errou, volte ao código e descubra **por que**: é aí que você aprende.

## 4. Alterar

Faça **uma alteração de cada vez**, salve (`Ctrl + S`), veja o resultado na página, e só então passe para a próxima. Se a página quebrar, desfaça a última alteração (`Ctrl + Z`) e leia a mensagem.

1. Em `Disponibilidade`, troque o texto `Sem exemplares` por `Indisponível`.
   **Resultado esperado:** O livro com 0 exemplares passa a mostrar `Indisponível`.

2. Depois da linha `{disponiveis === 0 && ...}`, acrescente `{disponiveis === 1 && <p className="aviso">Último exemplar</p>}`.
   **Resultado esperado:** Só `Redes de Computadores Sem Mistério` (1 exemplar) mostra `Último exemplar`.

3. Em `enviar`, troque a condição `nome.trim() === ''` por `nome.trim().length < 3`.
   **Resultado esperado:** Ao digitar `Al` e cadastrar, aparece `Digite o nome do aluno.` e a lista não muda. Com `Elisa`, cadastra normal.

4. **Campo novo, parte 1.** Crie o campo **Matrícula** na tela: (1) crie `const [matricula, setMatricula] = useState('');` depois do estado `nome`; (2) copie o `<label>` do nome logo abaixo dele, trocando o texto por `Matrícula` e `nome`/`setNome` por `matricula`/`setMatricula`.
   **Resultado esperado:** Aparece o campo **Matrícula** abaixo do nome, e o que você digita nele fica escrito no campo. Ainda **não** aparece na lista nem é limpo ao cadastrar: isso é a parte 2.

5. **Campo novo, parte 2.** Use o valor do campo: (3) no objeto do novo aluno, acrescente `matricula: matricula.trim(),`; (4) depois de `setNome('');`, acrescente `setMatricula('');`; (5) na lista, troque `{aluno.nome}:` por `{aluno.nome} ({aluno.matricula}):`.
   **Resultado esperado:** Os alunos da lista aparecem como `Ana Souza (2026001): ...`. Ao cadastrar `Elisa` com a matrícula `2026010`, a lista mostra `Elisa (2026010): sem e-mail cadastrado` e os dois campos ficam vazios.

## 5. Explicar

Escreva, **com as suas palavras** (sem copiar do README), a resposta de cada pergunta. Se não conseguir, é sinal de que falta ler esse trecho de novo. Na defesa oral do projeto, você vai fazer exatamente isto: explicar um trecho de código.

1. Quando usar `&&` e quando usar o ternário `? :` dentro do JSX?

2. O que significa o formulário ser "controlado"?

3. Para que serve o `evento.preventDefault()`?

## Erros comuns

Cada mensagem abaixo foi gerada **no Firefox**, com o código das aulas. A mensagem mostra **o nome que está no código**: se você usar outro nome, a mensagem mostra o seu.

- **`Objects are not valid as a React child (found: object with keys {id, nome, matricula, email, curso, serie})`** (console (erro)): Tentou mostrar um **objeto inteiro** no JSX (`{aluno}`). O React só mostra texto e números; escolha um campo, como `{aluno.nome}`. A página fica em branco.
- **`a página recarrega ao cadastrar e o aluno novo não aparece`** (página): Faltou `evento.preventDefault()`: o navegador enviou o formulário e recarregou a página, apagando o estado.
- **`` You provided a `value` prop to a form field without an `onChange` handler. ``** (console (aviso)): O `<input>` tem `value`, mas ficou sem `onChange` (mesma situação da aula 27). O campo trava.

> Dica de leitura: a sobreposição vermelha do Vite mostra o **arquivo, a linha e a coluna** do erro de escrita. Erros de execução aparecem no **Console** do Firefox (`Ctrl + Shift + K`) **(conferir na tela)**.

**Onde isso aparece no projeto (módulo 06):** Os **avisos de erro** do login e dos cadastros (aulas 34 a 39), a mensagem **sem e-mail cadastrado** nas listagens e os botões que só aparecem para quem pode usá-los usam exatamente `&&` e ternário como aqui.
