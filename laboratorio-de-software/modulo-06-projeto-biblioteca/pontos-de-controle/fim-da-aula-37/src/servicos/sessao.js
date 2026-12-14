// A sessão fica guardada só enquanto a aba estiver aberta (sessionStorage).
const CHAVE = 'biblioteca-sessao';

export function guardarSessao(token, funcionario) {
  sessionStorage.setItem(CHAVE, JSON.stringify({ token, funcionario }));
}

export function lerSessao() {
  const texto = sessionStorage.getItem(CHAVE);
  if (texto === null) {
    return null;
  }
  return JSON.parse(texto);
}

export function apagarSessao() {
  sessionStorage.removeItem(CHAVE);
}
