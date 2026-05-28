export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <span className="mb-4 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-1 text-sm text-[var(--color-muted)]">
        📖 Em construção — commit por commit
      </span>

      <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">
        Sua jornada de dev,{' '}
        <span className="text-[var(--color-accent)]">contada pelos seus commits.</span>
      </h1>

      <p className="mt-6 max-w-xl text-lg text-[var(--color-muted)]">
        Conecte seu GitHub e transforme seu histórico de commits em uma página pública narrativa —
        com timeline, capítulos automáticos e os marcos da sua evolução.
      </p>

      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <a
          href="/login"
          className="rounded-lg bg-[var(--color-accent-soft)] px-6 py-3 font-medium text-white transition hover:opacity-90"
        >
          Entrar com GitHub
        </a>
        <a
          href="#como-funciona"
          className="rounded-lg border border-[var(--color-border)] px-6 py-3 font-medium text-[var(--color-muted)] transition hover:border-[var(--color-accent)] hover:text-white"
        >
          Como funciona
        </a>
      </div>
    </main>
  );
}
