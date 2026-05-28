export { auth as proxy } from '@/lib/auth/auth';

export const config = {
  // Roda o proxy em tudo, exceto assets estáticos e a API de auth
  matcher: ['/((?!api/auth|_next/static|_next/image|favicon.ico).*)'],
};
