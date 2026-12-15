// Funções de validação dos dados que chegam nas requisições.
// Cada uma devolve uma mensagem de erro, ou null quando o valor está certo.
// "rotulo" é o nome do campo com artigo ("O nome", "A matrícula");
// "genero" é "o" ou "a", para a frase sair certa ("obrigatório" ou "obrigatória").

export function textoObrigatorio(valor, rotulo, genero, maximo) {
  if (typeof valor !== 'string' || valor.trim() === '') {
    return `${rotulo} é obrigatóri${genero}.`;
  }
  if (valor.trim().length > maximo) {
    return `${rotulo} deve ter no máximo ${maximo} caracteres.`;
  }
  return null;
}

export function emailValido(valor, obrigatorio) {
  if (valor === undefined || valor === null || valor === '') {
    return obrigatorio ? 'O e-mail é obrigatório.' : null;
  }
  if (typeof valor !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor.trim())) {
    return 'O e-mail não é válido.';
  }
  if (valor.trim().length > 100) {
    return 'O e-mail deve ter no máximo 100 caracteres.';
  }
  return null;
}

export function inteiroEntre(valor, rotulo, genero, minimo, maximo) {
  if (valor === undefined || valor === null || valor === '') {
    return `${rotulo} é obrigatóri${genero}.`;
  }
  if (!Number.isInteger(valor) || valor < minimo || valor > maximo) {
    return `${rotulo} deve ser um número inteiro entre ${minimo} e ${maximo}.`;
  }
  return null;
}

// Para os ids de outra tabela (aluno_id, livro_id, editora_id).
export function idObrigatorio(valor, rotulo, genero) {
  if (valor === undefined || valor === null || valor === '') {
    return `${rotulo} é obrigatóri${genero}.`;
  }
  if (!Number.isInteger(valor) || valor < 1) {
    return `${rotulo} deve ser indicad${genero} pelo id (número inteiro maior que zero).`;
  }
  return null;
}

// Data no formato AAAA-MM-DD, que exista no calendário.
export function dataValida(valor, rotulo, genero) {
  if (valor === undefined || valor === null || valor === '') {
    return `${rotulo} é obrigatóri${genero}.`;
  }
  if (typeof valor !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(valor)) {
    return `${rotulo} deve estar no formato AAAA-MM-DD.`;
  }
  const data = new Date(`${valor}T00:00:00Z`);
  if (Number.isNaN(data.getTime()) || data.toISOString().slice(0, 10) !== valor) {
    return `${rotulo} não existe no calendário.`;
  }
  return null;
}

// Tira os espaços do começo e do fim de um texto.
export function limpar(valor) {
  return typeof valor === 'string' ? valor.trim() : valor;
}

// Hora no formato HH:MM (de 00:00 a 23:59).
export function horaValida(valor, rotulo, genero) {
  if (valor === undefined || valor === null || valor === '') {
    return `${rotulo} é obrigatóri${genero}.`;
  }
  if (typeof valor !== 'string' || !/^([01]\d|2[0-3]):[0-5]\d$/.test(valor)) {
    return `${rotulo} deve estar no formato HH:MM (de 00:00 a 23:59).`;
  }
  return null;
}
