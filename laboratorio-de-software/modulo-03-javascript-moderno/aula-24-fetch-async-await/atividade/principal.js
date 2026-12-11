// 1. Importe `entrar` e `buscar` de './api.js'.
//
// 2. Escreva a função async `principal()` e chame-a no fim do arquivo. Dentro dela, use try/catch:
//    se algo falhar (API desligada), mostre `Não foi possível falar com a API. Ela está ligada?`.
//
// 3. No try: faça o login de 'paulo.sales@exemplo.com' (senha 'biblioteca123'). Desestruture `funcionario`
//    da resposta e mostre `Funcionário: NOME (CARGO)`.
//
// 4. Busque '/livros' e crie `semExemplar`: os TÍTULOS dos livros com `disponiveis` igual a 0
//    (filter e map).
//
// 5. Busque '/alunos' e crie `informatica`: os NOMES dos alunos do curso 'Informática'.
//    Mostre `Alunos de Informática: N`.
//
// 6. Busque '/emprestimos?status=atrasado' e crie `atrasados`: textos `ALUNO - LIVRO`
//    (campos aluno_nome e livro_titulo; use a desestruturação no parâmetro do map).
//
// 7. Crie `alertas`, UM vetor só, juntando com spread os textos `Sem exemplar: TÍTULO` (de cada
//    item de semExemplar) e `Atrasado: ALUNO - LIVRO` (de cada item de atrasados). Mostre
//    `Alertas: N` e, com um `for`, cada alerta em uma linha.
//
// 8. Crie `base` com `{ livros: QUANTIDADE_DE_LIVROS, alunos: QUANTIDADE_DE_ALUNOS }` e `resumo`,
//    uma cópia de `base` (com spread) mais `atrasados: QUANTIDADE_DE_ATRASADOS`. Mostre `resumo`.
