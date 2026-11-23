import { ROUTES } from '@/lib/constants';

export const appPaths = {
  root: ROUTES.ROOT,
  auth: {
    url: ROUTES.AUTH.ROOT,
    children: {
      logIn: ROUTES.AUTH.LOG_IN,
      signUp: ROUTES.AUTH.SIGN_UP,
    },
  },
};
