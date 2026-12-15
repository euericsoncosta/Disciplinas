-- =====================================================================
-- Banco da API dos Eventos Escolares
-- Cria o banco "escola_eventos" do zero: apaga o que existir, cria as tabelas
-- e coloca dados de exemplo.
--
-- Todos os dados são FICTÍCIOS. Nenhuma pessoa, e-mail ou matrícula é real.
--
-- Como rodar: na pasta da API, "npm run banco" (veja o README).
-- Este script só mexe no banco "escola_eventos". O banco da biblioteca nunca é tocado.
-- As datas dos exemplos são calculadas a partir do dia em que o script roda
-- (CURDATE()), para os totais do painel não mudarem com o tempo.
-- =====================================================================

DROP DATABASE IF EXISTS escola_eventos;
CREATE DATABASE escola_eventos CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE escola_eventos;

-- Funcionários: quem faz login no sistema. A senha é guardada com hash (bcrypt), nunca em texto.
CREATE TABLE funcionarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  senha_hash VARCHAR(100) NOT NULL,
  cargo VARCHAR(60) NOT NULL,
  criado_em DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Eventos.
CREATE TABLE eventos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  titulo VARCHAR(100) NOT NULL UNIQUE,
  local VARCHAR(60) NOT NULL,
  data DATE NOT NULL,
  vagas INT NOT NULL,
  criado_em DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Participantes.
CREATE TABLE participantes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  vinculo VARCHAR(40) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  criado_em DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Inscrições.
CREATE TABLE inscricoes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  evento_id INT NOT NULL,
  participante_id INT NOT NULL,
  status ENUM('confirmada', 'espera', 'cancelada') NOT NULL DEFAULT 'confirmada',
  funcionario_id INT NOT NULL,
  criado_em DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_inscricoes_evento_id FOREIGN KEY (evento_id) REFERENCES eventos (id),
  CONSTRAINT fk_inscricoes_participante_id FOREIGN KEY (participante_id) REFERENCES participantes (id),
  CONSTRAINT fk_inscricoes_funcionario FOREIGN KEY (funcionario_id) REFERENCES funcionarios (id)
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- Dados de exemplo
-- ---------------------------------------------------------------------
INSERT INTO funcionarios (nome, email, senha_hash, cargo) VALUES
  ('Marta Oliveira Santos', 'eventos@exemplo.com', '$2b$10$YPX6qDMtfook99GWbTOd..HQyz1YdW.vBIu.go4cQMZtbv02dU46m', 'Coordenadora de eventos'),
  ('Paulo Henrique Prado', 'paulo.prado@exemplo.com', '$2b$10$YPX6qDMtfook99GWbTOd..HQyz1YdW.vBIu.go4cQMZtbv02dU46m', 'Auxiliar de eventos');

INSERT INTO eventos (titulo, local, data, vagas) VALUES
  ('Feira de Ciências', 'Pátio central', '2030-05-10', 3),
  ('Palestra de Carreiras', 'Auditório', '2030-05-17', 2),
  ('Oficina de Robótica', 'Laboratório 2', '2030-06-07', 2),
  ('Sarau Literário', 'Biblioteca', '2030-06-21', 4);

INSERT INTO participantes (nome, vinculo, email) VALUES
  ('Ana Clara Dias', 'Aluno', 'ana.dias@exemplo.com'),
  ('Bruno Matos Pereira', 'Aluno', 'bruno.pereira@exemplo.com'),
  ('Cíntia Rocha Lemos', 'Aluno', 'cintia.lemos@exemplo.com'),
  ('Davi Lima Barreto', 'Aluno', 'davi.barreto@exemplo.com'),
  ('Elaine Souza Pinheiro', 'Professor', 'elaine.pinheiro@exemplo.com'),
  ('Fábio Pires Andrade', 'Visitante', 'fabio.andrade@exemplo.com'),
  ('Gisele Campos Vieira', 'Aluno', 'gisele.vieira@exemplo.com'),
  ('Heitor Nunes Cardoso', 'Aluno', 'heitor.cardoso@exemplo.com');

-- Inscrições: a Feira de Ciências (3 vagas) está lotada, com 2 na fila de espera (inscrições 4 e 5, nesta ordem).
INSERT INTO inscricoes (evento_id, participante_id, funcionario_id, status) VALUES
  (1, 1, 1, 'confirmada'),
  (1, 2, 1, 'confirmada'),
  (1, 3, 2, 'confirmada'),
  (1, 4, 1, 'espera'),
  (1, 5, 2, 'espera'),
  (2, 1, 1, 'confirmada'),
  (2, 6, 2, 'cancelada'),
  (3, 2, 1, 'confirmada'),
  (4, 3, 1, 'confirmada');
