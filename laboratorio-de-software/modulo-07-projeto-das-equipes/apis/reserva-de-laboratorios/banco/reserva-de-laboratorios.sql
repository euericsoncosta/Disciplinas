-- =====================================================================
-- Banco da API da Reserva de Laboratórios
-- Cria o banco "escola_reservas" do zero: apaga o que existir, cria as tabelas
-- e coloca dados de exemplo.
--
-- Todos os dados são FICTÍCIOS. Nenhuma pessoa, e-mail ou matrícula é real.
--
-- Como rodar: na pasta da API, "npm run banco" (veja o README).
-- Este script só mexe no banco "escola_reservas". O banco da biblioteca nunca é tocado.
-- As datas dos exemplos são calculadas a partir do dia em que o script roda
-- (CURDATE()), para os totais do painel não mudarem com o tempo.
-- =====================================================================

DROP DATABASE IF EXISTS escola_reservas;
CREATE DATABASE escola_reservas CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE escola_reservas;

-- Funcionários: quem faz login no sistema. A senha é guardada com hash (bcrypt), nunca em texto.
CREATE TABLE funcionarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  senha_hash VARCHAR(100) NOT NULL,
  cargo VARCHAR(60) NOT NULL,
  criado_em DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Laboratórios.
CREATE TABLE laboratorios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(60) NOT NULL UNIQUE,
  localizacao VARCHAR(60) NOT NULL,
  capacidade INT NOT NULL,
  criado_em DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Turmas.
CREATE TABLE turmas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(60) NOT NULL UNIQUE,
  curso VARCHAR(60) NOT NULL,
  quantidade_alunos INT NOT NULL,
  criado_em DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Reservas.
CREATE TABLE reservas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  laboratorio_id INT NOT NULL,
  turma_id INT NOT NULL,
  data DATE NOT NULL,
  hora_inicio TIME NOT NULL,
  hora_fim TIME NOT NULL,
  finalidade VARCHAR(100) NOT NULL,
  status ENUM('reservada', 'cancelada') NOT NULL DEFAULT 'reservada',
  funcionario_id INT NOT NULL,
  criado_em DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_reservas_laboratorio_id FOREIGN KEY (laboratorio_id) REFERENCES laboratorios (id),
  CONSTRAINT fk_reservas_turma_id FOREIGN KEY (turma_id) REFERENCES turmas (id),
  CHECK (hora_fim > hora_inicio),
  CONSTRAINT fk_reservas_funcionario FOREIGN KEY (funcionario_id) REFERENCES funcionarios (id)
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- Dados de exemplo
-- ---------------------------------------------------------------------
INSERT INTO funcionarios (nome, email, senha_hash, cargo) VALUES
  ('Helena Prado Matos', 'coordenacao@exemplo.com', '$2b$10$xfsgClMgTtnOkvk3AggSCeHw1ybmtqLPfSTyfI2a77dZtn4KQmgWy', 'Coordenadora de laboratórios'),
  ('Ricardo Alves Neto', 'ricardo.neto@exemplo.com', '$2b$10$xfsgClMgTtnOkvk3AggSCeHw1ybmtqLPfSTyfI2a77dZtn4KQmgWy', 'Técnico de laboratório');

INSERT INTO laboratorios (nome, localizacao, capacidade) VALUES
  ('Laboratório de Informática 1', 'Bloco A, térreo', 35),
  ('Laboratório de Informática 2', 'Bloco A, 1º andar', 30),
  ('Laboratório de Redes', 'Bloco B, térreo', 20),
  ('Laboratório de Ciências', 'Bloco C, 1º andar', 24);

INSERT INTO turmas (nome, curso, quantidade_alunos) VALUES
  ('1º Informática A', 'Informática', 32),
  ('2º Informática A', 'Informática', 28),
  ('3º Informática A', 'Informática', 24),
  ('1º Enfermagem A', 'Enfermagem', 30),
  ('2º Administração A', 'Administração', 36),
  ('3º Redes A', 'Redes de Computadores', 18);

-- Reservas: as datas são relativas a hoje (CURDATE()).
INSERT INTO reservas (laboratorio_id, turma_id, funcionario_id, data, hora_inicio, hora_fim, finalidade, status) VALUES
  (1, 2, 1, CURDATE(), '08:00', '10:00', 'Aula de programação', 'reservada'),
  (1, 3, 1, CURDATE(), '10:00', '12:00', 'Projeto de banco de dados', 'reservada'),
  (2, 6, 2, CURDATE(), '14:00', '16:00', 'Prática de redes', 'reservada'),
  (1, 1, 1, DATE_ADD(CURDATE(), INTERVAL 1 DAY), '08:00', '10:00', 'Introdução à lógica', 'reservada'),
  (3, 6, 2, DATE_ADD(CURDATE(), INTERVAL 2 DAY), '13:00', '15:00', 'Montagem de cabos', 'reservada'),
  (2, 4, 1, DATE_ADD(CURDATE(), INTERVAL 3 DAY), '09:00', '11:00', 'Planilhas para a enfermagem', 'reservada'),
  (4, 3, 2, DATE_ADD(CURDATE(), INTERVAL 4 DAY), '08:00', '10:00', 'Aula cancelada pela coordenação', 'cancelada'),
  (4, 3, 1, DATE_ADD(CURDATE(), INTERVAL 5 DAY), '07:00', '09:00', 'Experimento de física', 'reservada'),
  (1, 3, 1, DATE_SUB(CURDATE(), INTERVAL 3 DAY), '14:00', '16:00', 'Revisão para a prova', 'reservada');
