# Aula 23 – Exercício: dividir o programa em arquivos

- **Nome:** (seu nome)

Copie a pasta `exercicio/` inteira (com o `package.json`) para `meu-laboratorio/aula-23/`. Abra a
pasta `aula-23` no VS Code. Cada arquivo tem comentários numerados com o que fazer; os passos 1 a 9
estão **nos comentários**. Para rodar:

```bash
cd aula-23
node principal.js
```

## Saída esperada

Quando os nove passos estiverem prontos, o `node principal.js` mostra:

```text
=== Livros com exemplar ===
[
  'Contos do Litoral (2015)',
  'Poemas do Sertão (2012)',
  'React para Quem Está Começando (2025)'
]
Alunos cadastrados: 5
```

## Confira

- [ ] Os dois vetores do `dados.js` têm `export`.
- [ ] A `resumoLivro` e a `comExemplar` têm `export` e o `principal.js` as importa **com chaves**.
- [ ] O `cabecalho` é `export default` e o `principal.js` o importa **sem chaves**.
- [ ] Todos os caminhos começam com `./` e terminam com `.js`.

## Para ir além (opcional)

Crie o arquivo `contagem.js` com a função `semEmail(alunos)` (devolve os alunos com `email` igual a `null`),
exporte-a e use no `principal.js` para mostrar `Sem e-mail: N`.
