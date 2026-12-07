import { ROUTES } from '@/lib/constants';

interface RouteConfig {
  path: string;
  publicRoute: boolean;
}

export const appPaths = {
  root: ROUTES.ROOT,
  overview: ROUTES.OVERVIEW,
  assets: ROUTES.ASSETS,
  debts: ROUTES.DEBTS,
  cashflow: ROUTES.CASHFLOW,
  settings: ROUTES.SETTINGS,
  auth: {
    url: ROUTES.AUTH.ROOT,
    children: {
      logIn: ROUTES.AUTH.LOG_IN,
      signUp: ROUTES.AUTH.SIGN_UP,
    },
  },
};

export const allRoutes: RouteConfig[] = [
  {
    path: appPaths.auth.url,
    publicRoute: true,
  },
  {
    path: appPaths.overview,
    publicRoute: false,
  },
  {
    path: appPaths.assets,
    publicRoute: false,
  },
  {
    path: appPaths.debts,
    publicRoute: false,
  },
  {
    path: appPaths.cashflow,
    publicRoute: false,
  },
  {
    path: appPaths.settings,
    publicRoute: false,
  },
];

export function matchRoute(pathname: string, routes: RouteConfig[] = allRoutes): RouteConfig | undefined {
  return routes.find(route => pathname === route.path || pathname.startsWith(route.path + '/'));
}
