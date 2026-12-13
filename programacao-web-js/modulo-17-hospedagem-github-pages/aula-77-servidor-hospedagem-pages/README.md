# Aula 77 – Servidor, hospedagem e GitHub Pages

**Módulo 17 · Hospedagem e GitHub Pages**

## Objetivo

Entender o que é um servidor, o que é hospedar um site e como o GitHub Pages publica uma página feita com HTML, CSS e JavaScript, para preparar a publicação do seu currículo na aula 78.

## Conceito

### Cliente e servidor

Quando você digita um endereço no navegador, acontece uma conversa:

1. O **navegador** (o **cliente**) pede a página a um computador na internet.
2. Esse computador, o **servidor**, responde enviando os arquivos: `index.html`, `style.css`, `script.js`.
3. O navegador monta a página com o HTML e o CSS e **roda o JavaScript no seu computador**, não no servidor.

Um **servidor** é um computador que fica ligado o tempo todo, conectado à internet, esperando pedidos.

### Endereço (URL)

```text
https://www.exemplo.com.br/cursos/index.html
└─┬─┘   └──────┬────────┘ └───────┬────────┘
protocolo    domínio          caminho
```

- **Protocolo:** `https` (o `s` quer dizer que a conversa é protegida).
- **Domínio:** o nome do servidor.
- **Caminho:** a pasta e o arquivo dentro do servidor. Quando o caminho termina em `/`, o servidor entrega o `index.html` daquela pasta. Por isso a página principal se chama `index.html`.

### Hospedagem

**Hospedar** um site é guardar os arquivos dele num servidor, para que qualquer pessoa possa acessar. Até agora, as nossas páginas estavam só no seu computador: abrindo o `index.html` com dois cliques, a barra de endereço mostra algo como `file:///home/aluno/.../index.html`. O `file://` quer dizer **arquivo do seu computador**: ninguém mais consegue abrir esse endereço.

Os sites são de dois tipos:

| Tipo | Como funciona | Exemplos |
|---|---|---|
| **Estático** | O servidor só entrega os arquivos prontos (HTML, CSS, JS). | O seu currículo, páginas de apresentação, portfólios |
| **Dinâmico** | O servidor roda um programa que monta a página na hora, muitas vezes com um banco de dados. | Lojas virtuais, redes sociais, o sistema de notas da escola |

Tudo o que fizemos na disciplina é **estático**: o JavaScript roda no navegador de quem visita.

### GitHub Pages

O **GitHub Pages** é um serviço do GitHub que **hospeda de graça** um site estático a partir de um repositório. Você envia os arquivos com o Git (módulo 09), liga o Pages nas configurações do repositório, e o GitHub publica o site num endereço assim:

```text
https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/
```

Para o seu currículo, num repositório chamado `meu-curriculo`, fica `https://SEU-USUARIO.github.io/meu-curriculo/` (o formato exato do endereço aparece nas configurações do Pages: **conferir no laboratório**, na aula 78).

Na conta gratuita, o GitHub Pages funciona com repositórios **públicos** **(conferir na tela)**. Público quer dizer que **qualquer pessoa vê os arquivos e o histórico de commits**, e não só a página.

> **⚠️ Privacidade: confira antes de publicar.**
> Tudo o que você publicar fica **visível para qualquer pessoa** com o endereço, e o repositório também é público.
>
> - **Não pode estar na página:** telefone, endereço, CPF ou outro documento, data de nascimento completa, nem foto.
> - **Bastam:** nome e sobrenome, cidade, curso e escola.
> - **E-mail:** só se for de uso escolar ou profissional.
>
> Abra o seu `script.js` e confira o objeto `curriculo` linha por linha antes do primeiro `git push`.

## Passo a passo

1. Abra o `index.html` de qualquer aula com dois cliques e copie o endereço da barra do navegador. Ele começa com `file:///`: anote e responda: por que um colega não consegue abrir esse endereço no computador dele?
2. Abra um site qualquer (por exemplo, o do GitHub) e separe, no endereço, o **protocolo**, o **domínio** e o **caminho**.
3. Para cada página abaixo, diga se ela é **estática** ou **dinâmica**, e por quê:
   - a página do projeto de cadastro (módulo 15);
   - o seu currículo (módulo 16);
   - o site de um banco, que mostra o seu saldo.
4. Escreva o endereço que o seu currículo vai ter, trocando `SEU-USUARIO` pelo seu nome de usuário do GitHub (módulo 09).
5. Abra o `script.js` da sua pasta `meu-curriculo` e confira o objeto `curriculo` com a lista de privacidade acima. Corrija o que for preciso **antes** da aula 78.

## Resultado esperado

- Você explica com as suas palavras o que são cliente, servidor e hospedagem.
- Você sabe o endereço que o seu currículo vai ter no GitHub Pages.
- O seu `curriculo` está de acordo com a lista de privacidade.
