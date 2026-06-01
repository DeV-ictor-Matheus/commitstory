import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth/auth';
import { createGithubClient } from '@/lib/github/client';
import { VIEWER_QUERY, type ViewerQueryResponse } from '@/lib/github/queries';

/**
 * GET /api/github/user
 *
 * Retorna os dados do usuário autenticado no GitHub usando
 * o access token armazenado na sessão do Auth.js.
 */
export async function GET() {
  const session = await auth();

  if (!session?.accessToken) {
    return NextResponse.json({ error: 'Não autenticado' }, { status: 401 });
  }

  try {
    const client = createGithubClient(session.accessToken);
    const data = await client<ViewerQueryResponse>(VIEWER_QUERY);

    return NextResponse.json(data.viewer);
  } catch (error) {
    console.error('Erro ao buscar usuário no GitHub:', error);
    return NextResponse.json({ error: 'Erro ao buscar dados do GitHub' }, { status: 500 });
  }
}
