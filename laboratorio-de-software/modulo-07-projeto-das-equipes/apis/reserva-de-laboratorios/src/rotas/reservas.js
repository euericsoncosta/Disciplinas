// Rotas das reservas de laboratório.
//
// Regras (a ordem é a das conferências, e cada uma tem a sua mensagem):
//   1. Funcionamento: o laboratório abre das 07:00 às 22:00, e a reserva termina depois de começar.
//   2. Data: a reserva não pode ser para antes de hoje.
//   3. Capacidade: a turma não pode ter mais alunos do que o laboratório comporta.
//   4. Conflito: duas reservas "reservada" do mesmo laboratório, no mesmo dia, não podem se sobrepor.
//      Uma reserva que termina às 10:00 e outra que começa às 10:00 NÃO se sobrepõem.
//      Uma reserva cancelada não ocupa o horário.
//
// Situações (status) e mudanças permitidas:
//   reservada --PUT /reservas/:id/cancelamento--> cancelada
// Uma reserva cancelada não muda mais.

import { Router } from 'express';
import { consultar } from '../banco.js';
import { responderErro, responderInvalido, juntarErros, lerId } from '../respostas.js';
import { idObrigatorio, dataValida, horaValida, textoObrigatorio, limpar } from '../validacao.js';

export const rotasReservas = Router();

const ABRE = '07:00';
const FECHA = '22:00';

const SELECT_RESERVAS = `
  SELECT r.id, r.status,
         r.laboratorio_id, l.nome AS laboratorio_nome,
         r.turma_id, t.nome AS turma_nome,
         r.funcionario_id, f.nome AS funcionario_nome,
         r.data, TIME_FORMAT(r.hora_inicio, '%H:%i') AS hora_inicio,
         TIME_FORMAT(r.hora_fim, '%H:%i') AS hora_fim, r.finalidade
  FROM reservas r
  JOIN laboratorios l ON l.id = r.laboratorio_id
  JOIN turmas t ON t.id = r.turma_id
  JOIN funcionarios f ON f.id = r.funcionario_id`;

async function buscarReserva(id) {
  const [reserva] = await consultar(`${SELECT_RESERVAS} WHERE r.id = ?`, [id]);
  return reserva;
}

function validarReserva(corpo) {
  return juntarErros(
    idObrigatorio(corpo.laboratorio_id, 'O laboratório', 'o'),
    idObrigatorio(corpo.turma_id, 'A turma', 'a'),
    dataValida(corpo.data, 'A data', 'a'),
    horaValida(corpo.hora_inicio, 'A hora de início', 'a'),
    horaValida(corpo.hora_fim, 'A hora de término', 'a'),
    textoObrigatorio(corpo.finalidade, 'A finalidade', 'a', 100),
  );
}

function dadosDaReserva(corpo) {
  return {
    laboratorio_id: corpo.laboratorio_id,
    turma_id: corpo.turma_id,
    data: limpar(corpo.data),
    hora_inicio: limpar(corpo.hora_inicio),
    hora_fim: limpar(corpo.hora_fim),
    finalidade: limpar(corpo.finalidade),
  };
}

// As regras 1 e 2: devolvem a lista de problemas (vazia quando está tudo certo).
async function conferirHorarioEData(reserva) {
  if (reserva.hora_fim <= reserva.hora_inicio) {
    return ['A hora de término deve ser depois da hora de início.'];
  }
  if (reserva.hora_inicio < ABRE || reserva.hora_fim > FECHA) {
    return [`O laboratório funciona das ${ABRE} às ${FECHA}.`];
  }
  const [linha] = await consultar('SELECT CURDATE() AS hoje');
  if (reserva.data < linha.hoje) {
    return ['A data da reserva não pode ser antes de hoje.'];
  }
  return [];
}

// Confere o laboratório e a turma, a capacidade (regra 3) e o conflito de horário (regra 4).
// Devolve null quando está tudo certo, ou { status, mensagem }.
async function conferirRegras(reserva, idIgnorado) {
  const [laboratorio] = await consultar('SELECT id, nome, capacidade FROM laboratorios WHERE id = ?', [reserva.laboratorio_id]);
  if (!laboratorio) {
    return { status: 400, mensagem: 'O laboratório informado não existe.' };
  }
  const [turma] = await consultar('SELECT id, nome, quantidade_alunos FROM turmas WHERE id = ?', [reserva.turma_id]);
  if (!turma) {
    return { status: 400, mensagem: 'A turma informada não existe.' };
  }
  if (turma.quantidade_alunos > laboratorio.capacidade) {
    return {
      status: 409,
      mensagem: `A turma "${turma.nome}" tem ${turma.quantidade_alunos} alunos e o laboratório "${laboratorio.nome}" comporta ${laboratorio.capacidade}.`,
    };
  }
  // Duas reservas se sobrepõem quando uma começa antes de a outra terminar, e termina depois de a outra começar.
  const [conflito] = await consultar(
    `SELECT TIME_FORMAT(r.hora_inicio, '%H:%i') AS hora_inicio, TIME_FORMAT(r.hora_fim, '%H:%i') AS hora_fim, t.nome AS turma_nome
     FROM reservas r JOIN turmas t ON t.id = r.turma_id
     WHERE r.laboratorio_id = ? AND r.data = ? AND r.status = 'reservada' AND r.id <> ?
       AND r.hora_inicio < ? AND r.hora_fim > ?
     ORDER BY r.hora_inicio LIMIT 1`,
    [reserva.laboratorio_id, reserva.data, idIgnorado, reserva.hora_fim, reserva.hora_inicio],
  );
  if (conflito) {
    return {
      status: 409,
      mensagem: `O laboratório "${laboratorio.nome}" já está reservado em ${reserva.data} das ${conflito.hora_inicio} às ${conflito.hora_fim} (turma "${conflito.turma_nome}").`,
    };
  }
  return null;
}

// Filtros opcionais da listagem: ?data=, ?laboratorio_id=, ?turma_id= e ?status=
rotasReservas.get('/reservas', async (req, res) => {
  const condicoes = [];
  const valores = [];
  const { data, laboratorio_id: laboratorioId, turma_id: turmaId, status } = req.query;

  if (data !== undefined) {
    const problema = dataValida(data, 'O filtro data', 'o');
    if (problema) {
      return responderErro(res, 400, problema);
    }
    condicoes.push('r.data = ?');
    valores.push(data);
  }
  for (const [nome, valor, coluna] of [['laboratorio_id', laboratorioId, 'r.laboratorio_id'], ['turma_id', turmaId, 'r.turma_id']]) {
    if (valor !== undefined) {
      if (!/^[1-9]\d*$/.test(valor)) {
        return responderErro(res, 400, `O filtro ${nome} deve ser um número inteiro maior que zero.`);
      }
      condicoes.push(`${coluna} = ?`);
      valores.push(Number(valor));
    }
  }
  if (status !== undefined) {
    if (status !== 'reservada' && status !== 'cancelada') {
      return responderErro(res, 400, 'Status inválido. Use reservada ou cancelada.');
    }
    condicoes.push('r.status = ?');
    valores.push(status);
  }

  const onde = condicoes.length > 0 ? ` WHERE ${condicoes.join(' AND ')}` : '';
  const reservas = await consultar(`${SELECT_RESERVAS}${onde} ORDER BY r.data, r.hora_inicio, r.id`, valores);
  res.json(reservas);
});

rotasReservas.get('/reservas/:id', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  const reserva = await buscarReserva(id);
  if (!reserva) {
    return responderErro(res, 404, 'Reserva não encontrada.');
  }
  res.json(reserva);
});

rotasReservas.post('/reservas', async (req, res) => {
  const corpo = req.body || {};
  const erros = validarReserva(corpo);
  if (erros.length > 0) {
    return responderInvalido(res, erros);
  }
  const reserva = dadosDaReserva(corpo);
  const problemas = await conferirHorarioEData(reserva);
  if (problemas.length > 0) {
    return responderInvalido(res, problemas);
  }
  const recusa = await conferirRegras(reserva, 0);
  if (recusa) {
    return responderErro(res, recusa.status, recusa.mensagem);
  }
  const resultado = await consultar(
    `INSERT INTO reservas (laboratorio_id, turma_id, funcionario_id, data, hora_inicio, hora_fim, finalidade)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [reserva.laboratorio_id, reserva.turma_id, req.funcionario.id, reserva.data, reserva.hora_inicio, reserva.hora_fim, reserva.finalidade],
  );
  res.status(201).json(await buscarReserva(resultado.insertId));
});

rotasReservas.put('/reservas/:id', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  const atual = await buscarReserva(id);
  if (!atual) {
    return responderErro(res, 404, 'Reserva não encontrada.');
  }
  if (atual.status === 'cancelada') {
    return responderErro(res, 409, 'Esta reserva foi cancelada e não pode ser alterada.');
  }
  const corpo = req.body || {};
  const erros = validarReserva(corpo);
  if (erros.length > 0) {
    return responderInvalido(res, erros);
  }
  const reserva = dadosDaReserva(corpo);
  const problemas = await conferirHorarioEData(reserva);
  if (problemas.length > 0) {
    return responderInvalido(res, problemas);
  }
  // A própria reserva não conta como conflito (idIgnorado).
  const recusa = await conferirRegras(reserva, id);
  if (recusa) {
    return responderErro(res, recusa.status, recusa.mensagem);
  }
  await consultar(
    `UPDATE reservas SET laboratorio_id = ?, turma_id = ?, data = ?, hora_inicio = ?, hora_fim = ?, finalidade = ?
     WHERE id = ?`,
    [reserva.laboratorio_id, reserva.turma_id, reserva.data, reserva.hora_inicio, reserva.hora_fim, reserva.finalidade, id],
  );
  res.json(await buscarReserva(id));
});

// reservada -> cancelada
rotasReservas.put('/reservas/:id/cancelamento', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  const reserva = await buscarReserva(id);
  if (!reserva) {
    return responderErro(res, 404, 'Reserva não encontrada.');
  }
  if (reserva.status === 'cancelada') {
    return responderErro(res, 409, 'Esta reserva já foi cancelada.');
  }
  await consultar("UPDATE reservas SET status = 'cancelada' WHERE id = ?", [id]);
  res.json(await buscarReserva(id));
});

rotasReservas.delete('/reservas/:id', async (req, res) => {
  const id = lerId(req, res);
  if (id === null) return;
  const reserva = await buscarReserva(id);
  if (!reserva) {
    return responderErro(res, 404, 'Reserva não encontrada.');
  }
  if (reserva.status === 'reservada') {
    return responderErro(res, 409, 'Esta reserva está ativa. Cancele a reserva antes de excluir.');
  }
  await consultar('DELETE FROM reservas WHERE id = ?', [id]);
  res.status(204).end();
});
