-- =====================================================================
-- Banco da API do Diário de Notas
-- Cria o banco "escola_diario" do zero: apaga o que existir, cria as tabelas
-- e coloca dados de exemplo.
--
-- Todos os dados são FICTÍCIOS. Nenhuma pessoa, e-mail ou matrícula é real.
--
-- Como rodar: na pasta da API, "npm run banco" (veja o README).
-- Este script só mexe no banco "escola_diario". O banco da biblioteca nunca é tocado.
-- As datas dos exemplos são calculadas a partir do dia em que o script roda
-- (CURDATE()), para os totais do painel não mudarem com o tempo.
-- =====================================================================

DROP DATABASE IF EXISTS escola_diario;
CREATE DATABASE escola_diario CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE escola_diario;

-- Funcionários: quem faz login no sistema. A senha é guardada com hash (bcrypt), nunca em texto.
CREATE TABLE funcionarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  senha_hash VARCHAR(100) NOT NULL,
  cargo VARCHAR(60) NOT NULL,
  criado_em DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Alunos.
CREATE TABLE alunos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  matricula VARCHAR(20) NOT NULL UNIQUE,
  turma VARCHAR(40) NOT NULL,
  criado_em DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Disciplinas.
CREATE TABLE disciplinas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(60) NOT NULL UNIQUE,
  professor VARCHAR(100) NOT NULL,
  criado_em DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Avaliações.
CREATE TABLE avaliacoes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  disciplina_id INT NOT NULL,
  nome VARCHAR(60) NOT NULL,
  peso INT NOT NULL,
  criado_em DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_avaliacoes_disciplina_id FOREIGN KEY (disciplina_id) REFERENCES disciplinas (id),
  CHECK (peso BETWEEN 1 AND 100)
) ENGINE=InnoDB;

-- Notas.
CREATE TABLE notas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  aluno_id INT NOT NULL,
  avaliacao_id INT NOT NULL,
  valor DECIMAL(3, 1) NOT NULL,
  funcionario_id INT NOT NULL,
  criado_em DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_notas_aluno_id FOREIGN KEY (aluno_id) REFERENCES alunos (id),
  CONSTRAINT fk_notas_avaliacao_id FOREIGN KEY (avaliacao_id) REFERENCES avaliacoes (id),
  CHECK (valor >= 0 AND valor <= 10),
  CONSTRAINT uq_notas_aluno_avaliacao UNIQUE (aluno_id, avaliacao_id),
  CONSTRAINT fk_notas_funcionario FOREIGN KEY (funcionario_id) REFERENCES funcionarios (id)
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- Dados de exemplo
-- ---------------------------------------------------------------------
INSERT INTO funcionarios (nome, email, senha_hash, cargo) VALUES
  ('Sandra Regina Peixoto', 'diario@exemplo.com', '$2b$10$mDKvdKDktEpnvnPYP0ShoeNhh5wBu/ssbOD79nyAGNXvKRQFZrC72', 'Coordenadora pedagógica'),
  ('Eduardo Lacerda Reis', 'eduardo.reis@exemplo.com', '$2b$10$mDKvdKDktEpnvnPYP0ShoeNhh5wBu/ssbOD79nyAGNXvKRQFZrC72', 'Secretário acadêmico');

INSERT INTO alunos (nome, matricula, turma) VALUES
  ('Alice Ferraz Nobre', '20260201', '2º Informática A'),
  ('Bernardo Cunha Lopes', '20260202', '2º Informática A'),
  ('Cecília Duarte Pires', '20260203', '2º Informática A'),
  ('Davi Santana Melo', '20260204', '2º Informática B'),
  ('Eduarda Rocha Vilela', '20260205', '2º Informática B'),
  ('Felipe Guedes Aragão', '20260206', '2º Informática B');

INSERT INTO disciplinas (nome, professor) VALUES
  ('Matemática', 'Rosana Pimentel Costa'),
  ('Português', 'Alberto Mourão Dias'),
  ('Programação', 'Letícia Barros Maia'),
  ('Banco de Dados', 'Henrique Salles Vaz');

-- Avaliações: os pesos de Matemática, Português e Programação somam 100.
-- Banco de Dados soma só 70 (falta uma avaliação): a média dele ainda não vale.
INSERT INTO avaliacoes (disciplina_id, nome, peso) VALUES
  (1, 'Prova 1', 30),
  (1, 'Prova 2', 30),
  (1, 'Trabalho', 40),
  (2, 'Redação', 50),
  (2, 'Prova', 50),
  (3, 'Projeto', 60),
  (3, 'Prova prática', 40),
  (4, 'Modelagem', 40),
  (4, 'Consultas', 30);

-- Notas escolhidas para cair em cada situação e nas fronteiras das faixas (a Eduarda ainda não tem nenhuma).
INSERT INTO notas (aluno_id, avaliacao_id, valor, funcionario_id) VALUES
  (1, 1, 8.5, 1), (1, 2, 9.0, 1), (1, 3, 10.0, 1), (1, 4, 7.0, 1), (1, 5, 6.5, 1), (1, 6, 9.5, 1), (1, 7, 8.0, 1), (1, 8, 8.0, 1),
  (2, 1, 4.0, 2), (2, 2, 5.0, 2), (2, 4, 3.5, 2), (2, 5, 4.5, 2),
  (3, 1, 7.0, 1), (3, 2, 7.0, 1), (3, 3, 7.0, 1), (3, 4, 6.9, 1), (3, 5, 6.9, 1), (3, 6, 5.0, 1), (3, 7, 5.0, 1),
  (4, 1, 4.9, 2), (4, 2, 4.9, 2), (4, 3, 4.9, 2), (4, 4, 6.9, 2), (4, 5, 7.0, 2), (4, 6, 4.5, 2), (4, 7, 5.5, 2),
  (6, 1, 10.0, 1), (6, 2, 10.0, 1), (6, 3, 10.0, 1), (6, 4, 0.0, 1), (6, 5, 0.0, 1);
