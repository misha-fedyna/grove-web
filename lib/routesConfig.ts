import { ROUTES } from '@/lib/constants';

interface RouteConfig {
  path: string;
  publicRoute: boolean;
}

export const appPaths = {
  root: ROUTES.ROOT,
  dashboard: ROUTES.DASHBOARD,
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
    path: appPaths.dashboard,
    publicRoute: false,
  },
];

export function matchRoute(pathname: string, routes: RouteConfig[] = allRoutes): RouteConfig | undefined {
  return routes.find(route => pathname === route.path || pathname.startsWith(route.path + '/'));
}
