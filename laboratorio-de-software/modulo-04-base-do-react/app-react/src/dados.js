// Dados da biblioteca, no mesmo formato que a API devolve (e-mails e nomes fictícios).
// Arquivo pronto: não é material de estudo.

export const livros = [
  { id: 5, titulo: "Contos do Litoral", autor: "Joana Prado", isbn: "978-0-00-000005-5", ano: 2015, quantidade: 3, editora_id: 3, editora_nome: "Editora Vento Leste", disponiveis: 3 },
  { id: 7, titulo: "Poemas do Sertão", autor: "Antônia Ramos", isbn: "978-0-00-000007-7", ano: 2012, quantidade: 2, editora_id: 3, editora_nome: "Editora Vento Leste", disponiveis: 2 },
  { id: 6, titulo: "O Farol e a Tempestade", autor: "Miguel Torres", isbn: "978-0-00-000006-6", ano: 2017, quantidade: 1, editora_id: 5, editora_nome: "Editora Farol do Norte", disponiveis: 0 },
  { id: 2, titulo: "JavaScript Passo a Passo", autor: "Lúcia Fontes", isbn: "978-0-00-000002-2", ano: 2022, quantidade: 3, editora_id: 1, editora_nome: "Editora Carnaúba Dourada", disponiveis: 3 },
  { id: 14, titulo: "React para Quem Está Começando", autor: "Tiago Sampaio", isbn: "978-0-00-000014-4", ano: 2025, quantidade: 3, editora_id: 5, editora_nome: "Editora Farol do Norte", disponiveis: 2 },
  { id: 4, titulo: "Redes de Computadores Sem Mistério", autor: "Sônia Barreto", isbn: "978-0-00-000004-4", ano: 2018, quantidade: 2, editora_id: 2, editora_nome: "Livros da Serra Verde", disponiveis: 1 },
];

// Um livro só, para as primeiras aulas.
export const livro = livros[0];

export const alunos = [
  { id: 1, nome: "Ana Souza", matricula: "2026001", email: "ana.souza@exemplo.com", curso: "Informática", serie: "1º ano" },
  { id: 2, nome: "Bruno Lima", matricula: "2026002", email: "bruno.lima@exemplo.com", curso: "Informática", serie: "1º ano" },
  { id: 3, nome: "Carla Dias", matricula: "2026003", email: null, curso: "Enfermagem", serie: "1º ano" },
  { id: 4, nome: "Diego Martins", matricula: "2025004", email: "diego.martins@exemplo.com", curso: "Informática", serie: "2º ano" },
];
