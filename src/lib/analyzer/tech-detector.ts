/**
 * Detecta tecnologias a partir de caminhos de arquivos modificados.
 * Esta é a base do analyzer — será expandida no Dia 8.
 */
const EXTENSION_MAP: Record<string, string> = {
  '.tsx': 'React',
  '.jsx': 'React',
  '.ts': 'TypeScript',
  '.js': 'JavaScript',
  '.css': 'CSS',
  '.html': 'HTML',
};

export function detectTechnologies(filePaths: string[]): string[] {
  const found = new Set<string>();

  for (const path of filePaths) {
    const ext = path.slice(path.lastIndexOf('.'));
    const tech = EXTENSION_MAP[ext];
    if (tech) found.add(tech);

    if (path.endsWith('Dockerfile') || path.includes('docker-compose')) {
      found.add('Docker');
    }
    if (path.includes('.test.') || path.includes('.spec.')) {
      found.add('Testes');
    }
  }

  return [...found].sort();
}
