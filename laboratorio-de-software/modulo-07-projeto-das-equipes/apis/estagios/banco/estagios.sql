-- =====================================================================
-- Banco da API dos Estágios
-- Cria o banco "escola_estagios" do zero: apaga o que existir, cria as tabelas
-- e coloca dados de exemplo.
--
-- Todos os dados são FICTÍCIOS. Nenhuma pessoa, e-mail ou matrícula é real.
--
-- Como rodar: na pasta da API, "npm run banco" (veja o README).
-- Este script só mexe no banco "escola_estagios". O banco da biblioteca nunca é tocado.
-- As datas dos exemplos são calculadas a partir do dia em que o script roda
-- (CURDATE()), para os totais do painel não mudarem com o tempo.
-- =====================================================================

DROP DATABASE IF EXISTS escola_estagios;
CREATE DATABASE escola_estagios CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE escola_estagios;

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
  curso VARCHAR(60) NOT NULL,
  habilidades VARCHAR(200) NOT NULL,
  criado_em DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Empresas.
CREATE TABLE empresas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(100) NOT NULL UNIQUE,
  cidade VARCHAR(60) NOT NULL,
  area VARCHAR(60) NOT NULL,
  criado_em DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Vagas.
CREATE TABLE vagas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  empresa_id INT NOT NULL,
  titulo VARCHAR(100) NOT NULL,
  habilidades VARCHAR(200) NOT NULL,
  quantidade INT NOT NULL,
  criado_em DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_vagas_empresa_id FOREIGN KEY (empresa_id) REFERENCES empresas (id)
) ENGINE=InnoDB;

-- Candidaturas.
CREATE TABLE candidaturas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  aluno_id INT NOT NULL,
  vaga_id INT NOT NULL,
  status ENUM('ativa', 'aprovada', 'recusada', 'cancelada') NOT NULL DEFAULT 'ativa',
  funcionario_id INT NOT NULL,
  criado_em DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_candidaturas_aluno_id FOREIGN KEY (aluno_id) REFERENCES alunos (id),
  CONSTRAINT fk_candidaturas_vaga_id FOREIGN KEY (vaga_id) REFERENCES vagas (id),
  CONSTRAINT fk_candidaturas_funcionario FOREIGN KEY (funcionario_id) REFERENCES funcionarios (id)
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- Dados de exemplo
-- ---------------------------------------------------------------------
INSERT INTO funcionarios (nome, email, senha_hash, cargo) VALUES
  ('Marcos Teixeira Lima', 'estagios@exemplo.com', '$2b$10$O1nPhR.28LnH/oylvlS.T.Y6E/ZMV8eut6JM4UUAYGmV5KbCIyeza', 'Coordenador de estágios'),
  ('Priscila Ramos Dias', 'priscila.dias@exemplo.com', '$2b$10$O1nPhR.28LnH/oylvlS.T.Y6E/ZMV8eut6JM4UUAYGmV5KbCIyeza', 'Assistente de estágios');

INSERT INTO empresas (nome, cidade, area) VALUES
  ('Tecnova Sistemas', 'Horizonte', 'Tecnologia'),
  ('Clínica Vida Plena', 'Horizonte', 'Saúde'),
  ('Mercado Bom Preço', 'Fortaleza', 'Comércio'),
  ('Contabilidade Alfa', 'Horizonte', 'Contabilidade');

INSERT INTO alunos (nome, matricula, curso, habilidades) VALUES
  ('Ana Beatriz Moura', '20260101', 'Informática', 'html, css, javascript, sql'),
  ('Bruno Carvalho Dias', '20260102', 'Informática', 'redes, hardware, atendimento'),
  ('Carla Mendes Rocha', '20260103', 'Enfermagem', 'atendimento, organização, informática básica'),
  ('Diego Farias Lima', '20260104', 'Administração', 'planilhas, organização, atendimento'),
  ('Elisa Prado Santos', '20260105', 'Administração', 'planilhas, contabilidade'),
  ('Fábio Nunes Alves', '20260106', 'Informática', 'sql, modelagem, html');

INSERT INTO vagas (empresa_id, titulo, habilidades, quantidade) VALUES
  (1, 'Estágio em desenvolvimento web', 'html, css, javascript', 2),
  (1, 'Estágio em suporte de TI', 'redes, hardware, atendimento', 1),
  (2, 'Estágio em recepção clínica', 'atendimento, organização, informática básica', 1),
  (3, 'Estágio em controle de estoque', 'planilhas, organização, atendimento', 2),
  (4, 'Estágio em rotinas contábeis', 'planilhas, contabilidade, organização', 1),
  (1, 'Estágio em banco de dados', 'sql, modelagem, planilhas', 1);

-- Candidaturas: o aluno 4 já tem 3 ativas (o limite); a vaga 3 já foi preenchida pela candidatura 2.
INSERT INTO candidaturas (aluno_id, vaga_id, funcionario_id, status) VALUES
  (1, 1, 1, 'aprovada'),
  (3, 3, 1, 'aprovada'),
  (4, 3, 2, 'recusada'),
  (2, 2, 1, 'ativa'),
  (4, 4, 1, 'ativa'),
  (4, 5, 2, 'ativa'),
  (4, 6, 1, 'ativa'),
  (6, 6, 2, 'ativa'),
  (5, 5, 1, 'cancelada');
