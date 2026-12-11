export const nomesDoCurso = (alunos, curso) =>
  alunos.filter((aluno) => aluno.curso === curso).map((aluno) => aluno.nome);

export const semExemplar = (livros) =>
  livros.filter((livro) => livro.disponiveis === 0).map((livro) => livro.titulo);
