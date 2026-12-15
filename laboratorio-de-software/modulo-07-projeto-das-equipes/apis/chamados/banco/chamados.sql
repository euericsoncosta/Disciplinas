-- =====================================================================
-- Banco da API dos Chamados de Suporte
-- Cria o banco "escola_chamados" do zero: apaga o que existir, cria as tabelas
-- e coloca dados de exemplo.
--
-- Todos os dados são FICTÍCIOS. Nenhuma pessoa, e-mail ou matrícula é real.
--
-- Como rodar: na pasta da API, "npm run banco" (veja o README).
-- Este script só mexe no banco "escola_chamados". O banco da biblioteca nunca é tocado.
-- As datas dos exemplos são calculadas a partir do dia em que o script roda
-- (CURDATE()), para os totais do painel não mudarem com o tempo.
-- =====================================================================

DROP DATABASE IF EXISTS escola_chamados;
CREATE DATABASE escola_chamados CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE escola_chamados;

-- Funcionários: quem faz login no sistema. A senha é guardada com hash (bcrypt), nunca em texto.
CREATE TABLE funcionarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  senha_hash VARCHAR(100) NOT NULL,
  cargo VARCHAR(60) NOT NULL,
  criado_em DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Solicitantes.
CREATE TABLE solicitantes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  setor VARCHAR(60) NOT NULL,
  ramal VARCHAR(10) NOT NULL UNIQUE,
  criado_em DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Categorias.
CREATE TABLE categorias (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(60) NOT NULL UNIQUE,
  descricao VARCHAR(120) NOT NULL,
  criado_em DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Chamados.
CREATE TABLE chamados (
  id INT AUTO_INCREMENT PRIMARY KEY,
  solicitante_id INT NOT NULL,
  categoria_id INT NOT NULL,
  titulo VARCHAR(100) NOT NULL,
  descricao VARCHAR(300) NOT NULL,
  prioridade ENUM('baixa', 'media', 'alta') NOT NULL,
  status ENUM('aberto', 'em_atendimento', 'resolvido') NOT NULL DEFAULT 'aberto',
  solucao VARCHAR(300) NULL,
  atendido_por INT NULL,
  funcionario_id INT NOT NULL,
  criado_em DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_chamados_solicitante_id FOREIGN KEY (solicitante_id) REFERENCES solicitantes (id),
  CONSTRAINT fk_chamados_categoria_id FOREIGN KEY (categoria_id) REFERENCES categorias (id),
  CONSTRAINT fk_chamados_atendido_por FOREIGN KEY (atendido_por) REFERENCES funcionarios (id),
  CONSTRAINT fk_chamados_funcionario FOREIGN KEY (funcionario_id) REFERENCES funcionarios (id)
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- Dados de exemplo
-- ---------------------------------------------------------------------
INSERT INTO funcionarios (nome, email, senha_hash, cargo) VALUES
  ('Renato Cavalcante Souza', 'chamados@exemplo.com', '$2b$10$mjFdswDTYDLynsG/yDbv8e0Jr.i97cKWJVM7sYxmHLuW3TJfOpGNq', 'Coordenador de TI'),
  ('Juliana Barros Lopes', 'juliana.lopes@exemplo.com', '$2b$10$mjFdswDTYDLynsG/yDbv8e0Jr.i97cKWJVM7sYxmHLuW3TJfOpGNq', 'Técnica de suporte');

INSERT INTO solicitantes (nome, setor, ramal) VALUES
  ('Patrícia Lima Duarte', 'Secretaria', '201'),
  ('Roberto Alves Cunha', 'Coordenação', '202'),
  ('Sônia Matos Ferraz', 'Biblioteca', '203'),
  ('Tiago Ribeiro Neves', 'Laboratório de Informática', '204'),
  ('Vera Campos Brandão', 'Direção', '205'),
  ('Wagner Pinto Leal', 'Secretaria', '206');

INSERT INTO categorias (nome, descricao) VALUES
  ('Rede e internet', 'Wi-Fi, cabos de rede e acesso à internet'),
  ('Computadores', 'Computadores e notebooks que não ligam ou travam'),
  ('Impressoras', 'Impressoras, toner e papel'),
  ('Sistemas', 'Acesso e erros nos sistemas da escola');

-- Chamados: 4 abertos (1, 3, 5, 9), 3 em atendimento (2, 6, 7) e 2 resolvidos (4, 8).
INSERT INTO chamados (solicitante_id, categoria_id, titulo, descricao, prioridade, status, solucao, atendido_por, funcionario_id) VALUES
  (1, 1, 'Sem internet na sala 12', 'Nenhum computador da sala 12 acessa a internet desde cedo.', 'alta', 'aberto', NULL, NULL, 1),
  (2, 2, 'Computador não liga', 'O computador da coordenação não liga, nem a luz acende.', 'alta', 'em_atendimento', NULL, 2, 1),
  (3, 3, 'Impressora com papel enroscado', 'A impressora da biblioteca está com papel enroscado.', 'media', 'aberto', NULL, NULL, 2),
  (4, 4, 'Esqueci a senha do sistema', 'Não consigo entrar no sistema acadêmico.', 'media', 'resolvido', 'Senha redefinida pelo suporte.', 2, 1),
  (5, 1, 'Wi-Fi lento na biblioteca', 'A internet sem fio está lenta no fim da tarde.', 'baixa', 'aberto', NULL, NULL, 1),
  (1, 2, 'Teclado com teclas travadas', 'Algumas teclas do teclado da secretaria não funcionam.', 'baixa', 'em_atendimento', NULL, 1, 2),
  (6, 4, 'Erro ao lançar notas', 'O sistema mostra erro ao salvar as notas da turma.', 'alta', 'em_atendimento', NULL, 2, 1),
  (2, 3, 'Trocar o toner da impressora', 'O toner da impressora da coordenação acabou.', 'baixa', 'resolvido', 'Toner substituído.', 1, 2),
  (3, 1, 'Cabo de rede solto', 'O cabo de rede da mesa de atendimento está solto.', 'media', 'aberto', NULL, NULL, 1);
