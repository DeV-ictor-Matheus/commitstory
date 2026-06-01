import { auth } from '@/lib/auth/auth';
import { createGithubClient } from '@/lib/github/client';
import { VIEWER_QUERY, type ViewerQueryResponse } from '@/lib/github/queries';
import { redirect } from 'next/navigation';
import Image from 'next/image';

export default async function MePage() {
  const session = await auth();

  if (!session?.accessToken) {
    redirect('/login');
  }

  const client = createGithubClient(session.accessToken);
  const data = await client<ViewerQueryResponse>(VIEWER_QUERY);
  const viewer = data.viewer;

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-8 px-6">
      <div className="flex flex-col items-center gap-4">
        <Image
          src={viewer.avatarUrl}
          alt={`Avatar de ${viewer.login}`}
          width={120}
          height={120}
          className="rounded-full border-2 border-[var(--color-border)]"
        />
        <div className="text-center">
          <h1 className="text-3xl font-bold">{viewer.name ?? viewer.login}</h1>
          <p className="text-[var(--color-muted)]">@{viewer.login}</p>
        </div>
      </div>

      {viewer.bio && <p className="max-w-md text-center text-[var(--color-muted)]">{viewer.bio}</p>}

      <div className="flex gap-8 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-8 py-4">
        <div className="text-center">
          <div className="text-2xl font-bold text-[var(--color-accent)]">
            {viewer.repositories.totalCount}
          </div>
          <div className="text-sm text-[var(--color-muted)]">Repositórios públicos</div>
        </div>
      </div>

      <p className="mt-8 text-sm text-[var(--color-muted)]">
        🚧 Em breve: timeline narrativa, capítulos e highlights dos seus commits.
      </p>
    </main>
  );
}
