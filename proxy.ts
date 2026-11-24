import { NextResponse } from 'next/server';

import { appPaths, matchRoute } from '@/lib/routesConfig';
import { updateSession } from '@/lib/supabase/proxy';

import type { NextRequest } from 'next/server';

function redirectTo(path: string, request: NextRequest, response: NextResponse) {
  const redirect = NextResponse.redirect(new URL(path, request.url));
  response.cookies.getAll().forEach(cookie => redirect.cookies.set(cookie));
  return redirect;
}

export async function proxy(request: NextRequest) {
  const { response, user } = await updateSession(request);
  const route = matchRoute(request.nextUrl.pathname);

  if (!route) {
    return response;
  }

  if (!route.publicRoute && !user) {
    return redirectTo(appPaths.auth.children.logIn, request, response);
  }

  if (route.path === appPaths.auth.url && user) {
    return redirectTo(appPaths.dashboard, request, response);
  }

  return response;
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|images|.*\\.svg).*)'],
};
