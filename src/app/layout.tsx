import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'CommitStory — sua jornada de dev em forma de história',
  description:
    'Transforme seu histórico de commits do GitHub em uma narrativa pública do seu crescimento como desenvolvedor.',
  openGraph: {
    title: 'CommitStory',
    description: 'Sua jornada de dev, contada pelos seus commits.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
