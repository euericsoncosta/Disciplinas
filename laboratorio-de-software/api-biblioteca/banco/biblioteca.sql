-- =====================================================================
-- Banco da API da Biblioteca
-- Cria o banco "biblioteca" do zero: apaga o que existir, cria as
-- tabelas e coloca dados de exemplo.
--
-- Todos os dados são FICTÍCIOS. Nenhuma pessoa, e-mail ou matrícula
-- é real.
--
-- Como rodar: na pasta da API, "npm run banco" (veja o README).
-- Também funciona no cliente do MariaDB: mariadb -u biblioteca -p < banco/biblioteca.sql
--
-- As datas dos empréstimos são calculadas a partir do dia em que o
-- script roda (CURDATE()), para os totais do painel não mudarem com
-- o tempo.
-- =====================================================================

DROP DATABASE IF EXISTS biblioteca;
CREATE DATABASE biblioteca CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE biblioteca;

-- ---------------------------------------------------------------------
-- Funcionários: quem faz login no sistema.
-- A senha é guardada com hash (bcrypt), nunca em texto.
-- ---------------------------------------------------------------------
CREATE TABLE funcionarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  senha_hash VARCHAR(100) NOT NULL,
  cargo VARCHAR(60) NOT NULL,
  criado_em DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- Alunos: quem pega livros emprestados.
-- ---------------------------------------------------------------------
CREATE TABLE alunos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  matricula VARCHAR(20) NOT NULL UNIQUE,
  email VARCHAR(100) NULL UNIQUE,
  curso VARCHAR(60) NOT NULL,
  serie VARCHAR(20) NOT NULL,
  criado_em DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- Editoras.
-- ---------------------------------------------------------------------
CREATE TABLE editoras (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(100) NOT NULL UNIQUE,
  cidade VARCHAR(60) NOT NULL,
  criado_em DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- Livros: cada livro tem uma editora e uma quantidade de exemplares.
-- ---------------------------------------------------------------------
CREATE TABLE livros (
  id INT AUTO_INCREMENT PRIMARY KEY,
  titulo VARCHAR(150) NOT NULL,
  autor VARCHAR(100) NOT NULL,
  isbn VARCHAR(20) NOT NULL UNIQUE,
  ano INT NOT NULL,
  quantidade INT NOT NULL,
  editora_id INT NOT NULL,
  criado_em DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_livros_editora FOREIGN KEY (editora_id) REFERENCES editoras (id)
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- Empréstimos: um aluno, um livro e o funcionário que registrou.
--   status agendado   -> o aluno marcou a retirada (data_retirada_prevista)
--   status emprestado -> o livro está com o aluno (data_emprestimo e
--                        data_devolucao_prevista)
--   status devolvido  -> o livro voltou (data_devolucao)
-- ---------------------------------------------------------------------
CREATE TABLE emprestimos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  aluno_id INT NOT NULL,
  livro_id INT NOT NULL,
  funcionario_id INT NOT NULL,
  status ENUM('agendado', 'emprestado', 'devolvido') NOT NULL,
  data_retirada_prevista DATE NULL,
  data_emprestimo DATE NULL,
  data_devolucao_prevista DATE NULL,
  data_devolucao DATE NULL,
  criado_em DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_emprestimos_aluno FOREIGN KEY (aluno_id) REFERENCES alunos (id),
  CONSTRAINT fk_emprestimos_livro FOREIGN KEY (livro_id) REFERENCES livros (id),
  CONSTRAINT fk_emprestimos_funcionario FOREIGN KEY (funcionario_id) REFERENCES funcionarios (id)
) ENGINE=InnoDB;

-- =====================================================================
-- Dados de exemplo (fictícios)
-- =====================================================================

-- Senha dos três funcionários: biblioteca123 (só para uso local).
INSERT INTO funcionarios (nome, email, senha_hash, cargo) VALUES
  ('Marta Ribeiro Lopes', 'bibliotecaria@exemplo.com', '$2b$10$/Lqw76Le.CtgECcniJ9U1.XGXKhFVc9ihso/8hdWNvrTdxUB0mzA6', 'Bibliotecária'),
  ('Paulo Henrique Sales', 'paulo.sales@exemplo.com', '$2b$10$/Lqw76Le.CtgECcniJ9U1.XGXKhFVc9ihso/8hdWNvrTdxUB0mzA6', 'Auxiliar de biblioteca'),
  ('Renata Alves Moura', 'renata.moura@exemplo.com', '$2b$10$/Lqw76Le.CtgECcniJ9U1.XGXKhFVc9ihso/8hdWNvrTdxUB0mzA6', 'Coordenadora');

INSERT INTO alunos (nome, matricula, email, curso, serie) VALUES
  ('Ana Souza', '2026001', 'ana.souza@exemplo.com', 'Informática', '1º ano'),
  ('Bruno Lima', '2026002', 'bruno.lima@exemplo.com', 'Informática', '1º ano'),
  ('Carla Dias', '2026003', NULL, 'Enfermagem', '1º ano'),
  ('Diego Martins', '2025004', 'diego.martins@exemplo.com', 'Informática', '2º ano'),
  ('Elisa Rocha', '2025005', 'elisa.rocha@exemplo.com', 'Administração', '2º ano'),
  ('Fábio Nunes', '2025006', NULL, 'Enfermagem', '2º ano'),
  ('Gabriela Pinto', '2025007', 'gabriela.pinto@exemplo.com', 'Informática', '2º ano'),
  ('Heitor Campos', '2024008', 'heitor.campos@exemplo.com', 'Administração', '3º ano'),
  ('Isabela Freitas', '2024009', NULL, 'Informática', '3º ano'),
  ('João Batista Melo', '2024010', 'joao.melo@exemplo.com', 'Enfermagem', '3º ano'),
  ('Larissa Teixeira', '2024011', 'larissa.teixeira@exemplo.com', 'Informática', '3º ano'),
  ('Mateus Araújo', '2024012', NULL, 'Administração', '3º ano');

INSERT INTO editoras (nome, cidade) VALUES
  ('Editora Carnaúba Dourada', 'Fortaleza'),
  ('Livros da Serra Verde', 'Recife'),
  ('Editora Vento Leste', 'Natal'),
  ('Página Aberta Edições', 'São Paulo'),
  ('Editora Farol do Norte', 'Belém');

INSERT INTO livros (titulo, autor, isbn, ano, quantidade, editora_id) VALUES
  ('Lógica de Programação para Iniciantes', 'Carlos Menezes', '978-0-00-000001-1', 2019, 4, 1),
  ('JavaScript Passo a Passo', 'Lúcia Fontes', '978-0-00-000002-2', 2022, 3, 1),
  ('Banco de Dados na Prática', 'Rafael Costa Neto', '978-0-00-000003-3', 2020, 2, 2),
  ('Redes de Computadores Sem Mistério', 'Sônia Barreto', '978-0-00-000004-4', 2018, 2, 2),
  ('Contos do Litoral', 'Joana Prado', '978-0-00-000005-5', 2015, 3, 3),
  ('O Farol e a Tempestade', 'Miguel Torres', '978-0-00-000006-6', 2017, 1, 5),
  ('Poemas do Sertão', 'Antônia Ramos', '978-0-00-000007-7', 2012, 2, 3),
  ('Introdução à Enfermagem', 'Helena Vasconcelos', '978-0-00-000008-8', 2021, 3, 4),
  ('Primeiros Socorros Ilustrado', 'Roberto Quintela', '978-0-00-000009-9', 2023, 2, 4),
  ('Administração para Jovens', 'Patrícia Moreira', '978-0-00-000010-0', 2020, 2, 4),
  ('Matemática Financeira Básica', 'Eduardo Leal', '978-0-00-000011-1', 2016, 1, 2),
  ('Histórias da Jangada', 'Joana Prado', '978-0-00-000012-2', 2019, 2, 1),
  ('Projeto de Software em Equipe', 'Lúcia Fontes', '978-0-00-000013-3', 2024, 2, 5),
  ('React para Quem Está Começando', 'Tiago Sampaio', '978-0-00-000014-4', 2025, 3, 5),
  ('Atlas do Ceará Imaginário', 'Miguel Torres', '978-0-00-000015-5', 2014, 1, 3);

-- Empréstimos: 4 devolvidos, 4 emprestados (2 deles atrasados) e 2 agendados.
INSERT INTO emprestimos
  (aluno_id, livro_id, funcionario_id, status, data_retirada_prevista, data_emprestimo, data_devolucao_prevista, data_devolucao)
VALUES
  (1, 1, 1, 'devolvido', NULL, DATE_SUB(CURDATE(), INTERVAL 40 DAY), DATE_SUB(CURDATE(), INTERVAL 33 DAY), DATE_SUB(CURDATE(), INTERVAL 34 DAY)),
  (2, 3, 1, 'devolvido', NULL, DATE_SUB(CURDATE(), INTERVAL 30 DAY), DATE_SUB(CURDATE(), INTERVAL 23 DAY), DATE_SUB(CURDATE(), INTERVAL 22 DAY)),
  (4, 5, 2, 'devolvido', NULL, DATE_SUB(CURDATE(), INTERVAL 25 DAY), DATE_SUB(CURDATE(), INTERVAL 18 DAY), DATE_SUB(CURDATE(), INTERVAL 20 DAY)),
  (7, 2, 2, 'devolvido', NULL, DATE_SUB(CURDATE(), INTERVAL 15 DAY), DATE_SUB(CURDATE(), INTERVAL 8 DAY), DATE_SUB(CURDATE(), INTERVAL 9 DAY)),
  (3, 8, 1, 'emprestado', NULL, DATE_SUB(CURDATE(), INTERVAL 3 DAY), DATE_ADD(CURDATE(), INTERVAL 4 DAY), NULL),
  (5, 10, 1, 'emprestado', NULL, DATE_SUB(CURDATE(), INTERVAL 2 DAY), DATE_ADD(CURDATE(), INTERVAL 5 DAY), NULL),
  (9, 6, 2, 'emprestado', NULL, DATE_SUB(CURDATE(), INTERVAL 12 DAY), DATE_SUB(CURDATE(), INTERVAL 5 DAY), NULL),
  (10, 11, 1, 'emprestado', NULL, DATE_SUB(CURDATE(), INTERVAL 10 DAY), DATE_SUB(CURDATE(), INTERVAL 3 DAY), NULL),
  (11, 14, 3, 'agendado', DATE_ADD(CURDATE(), INTERVAL 1 DAY), NULL, NULL, NULL),
  (12, 4, 3, 'agendado', DATE_ADD(CURDATE(), INTERVAL 2 DAY), NULL, NULL, NULL);
