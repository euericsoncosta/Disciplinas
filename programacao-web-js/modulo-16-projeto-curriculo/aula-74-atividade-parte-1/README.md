# Aula 74 – Projeto Currículo: atividade, parte 1

**Módulo 16 · Projeto Currículo**

Parte 1: **os dados na página**. Você escreve no `script.js` da sua pasta `meu-curriculo` (a cópia de [`projeto-curriculo`](../projeto-curriculo/) feita na aula 73).

> **⚠️ Privacidade: leia antes de preencher.**
> Esta página vai ser **publicada na internet** no módulo 17: qualquer pessoa com o link poderá ver.
>
> - **Não coloque:** telefone, endereço, CPF ou outro documento, data de nascimento completa, nem foto.
> - **Bastam:** nome e sobrenome, cidade, curso e escola.
> - **E-mail:** só se for de uso escolar ou profissional (nunca o pessoal).
>
> O exemplo deste material usa uma **pessoa fictícia**, Lia Nogueira Campos.

## Atividade

1. Abra a pasta `meu-curriculo` no VS Code e o `index.html` no navegador, com o console aberto (`F12`).
2. Faça as questões 1 a 5, logo abaixo dos comentários com o mesmo número no `script.js`.

### Enunciado

1. **O objeto:** preencha `curriculo` com os **seus** dados, seguindo as regras de privacidade acima. Coloque de 2 a 8 habilidades.
2. **`mostrarCabecalho()`:** com `querySelector`, escreve `curriculo.nome` em `#nomePessoa` e `curriculo.objetivo` em `#textoObjetivo`. Troca também o título da aba: `` document.title = `Currículo – ${curriculo.nome}`; ``.
3. **`escreverLista(itens, seletor)`:** recebe um vetor e um seletor, monta um texto com **um item por linha** (`"\n"`) usando `for of`, e escreve no elemento do seletor. Use para a formação (`"#listaFormacao"`) e para os cursos (`"#listaCursos"`).
4. **`mostrarHabilidades()`:** escreve cada habilidade num item com a classe `habilidade`.
5. **Chamadas:** no **fim** do arquivo, chame `mostrarCabecalho()`, `escreverLista(...)` duas vezes e `mostrarHabilidades()`.

### Exemplo do objeto (pessoa fictícia)

```js
let curriculo = {
  nome: "Lia Nogueira Campos",
  objetivo: "Conseguir um estágio em desenvolvimento web e aplicar o que aprendi no curso técnico.",
  formacao: [
    "Curso técnico em Informática integrado ao ensino médio, EEEP (2025 a 2027)",
    "Ensino fundamental, escola municipal (2016 a 2024)"
  ],
  cursos: [
    "Lógica de programação (40 horas)",
    "Inglês básico (60 horas)",
    "Planilhas eletrônicas (20 horas)"
  ],
  habilidades: ["HTML", "CSS", "JavaScript", "Git e GitHub", "Trabalho em equipe"]
};
```

Repare: vírgula **entre** os atributos e entre os itens de cada vetor; nenhuma depois do último.

### Dicas

- `querySelector` usa o seletor do CSS: `"#nomePessoa"` com `#` para id (aula 66).
- Uma função com parâmetros recebe valores diferentes a cada chamada (aula 34): `escreverLista(curriculo.cursos, "#listaCursos");`.
- Para a questão 4, guarde numa variável chamada `espacos` a lista dos 8 itens, com `querySelectorAll(".habilidade")` (aula 67): cada item é acessado pela posição, como num vetor. Crie também um contador começando em `0`. Percorra as **habilidades** com `for of`: para cada uma, escreva o texto no item da posição do contador e some 1 no contador.
- Itens sem texto não aparecem (o CSS esconde). Por isso, com 5 habilidades, só 5 itens aparecem.

### Teste

| O que conferir | Resultado esperado |
|---|---|
| Nome | no topo, em letra grande; o título da aba fica `Currículo – Seu Nome` |
| Objetivo | o texto do objetivo |
| Formação e cursos | um item por linha |
| Habilidades | uma etiqueta para cada habilidade, sem etiquetas vazias |
| Console | nenhum erro |

Com o exemplo da Lia, aparecem 2 linhas na formação, 3 nos cursos e 5 etiquetas de habilidade.

Guarde o seu `script.js` no fim da aula: na aula 75 você continua nele.

A correção das duas partes é na [aula 76](../aula-76-correcao/).
