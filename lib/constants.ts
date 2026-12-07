export const ROUTES = {
  ROOT: '/',
  OVERVIEW: '/overview',
  ASSETS: '/assets',
  DEBTS: '/debts',
  CASHFLOW: '/cashflow',
  SETTINGS: '/settings',
  AUTH: {
    ROOT: '/auth',
    LOG_IN: '/auth/log-in',
    SIGN_UP: '/auth/sign-up',
  },
};

export const PASSWORD_RULES = [
  { key: 'minLength', test: (password: string) => password.length >= 8 },
  { key: 'number', test: (password: string) => /\d/.test(password) },
  { key: 'symbol', test: (password: string) => /[^A-Za-z0-9]/.test(password) },
  { key: 'uppercase', test: (password: string) => /[A-Z]/.test(password) },
] as const;
