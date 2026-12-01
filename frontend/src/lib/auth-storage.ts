const TOKEN_KEY = '@financy:token';

/**
 * "Lembrar-me" marcado → localStorage (persiste ao fechar o navegador).
 * Desmarcado → sessionStorage (dura só enquanto a aba estiver aberta).
 */
export const authStorage = {
  getToken: () => localStorage.getItem(TOKEN_KEY) ?? sessionStorage.getItem(TOKEN_KEY),
  setToken: (token: string, remember = true) => {
    authStorage.clear();
    (remember ? localStorage : sessionStorage).setItem(TOKEN_KEY, token);
  },
  clear: () => {
    localStorage.removeItem(TOKEN_KEY);
    sessionStorage.removeItem(TOKEN_KEY);
  },
};
