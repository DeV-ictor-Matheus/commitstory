import { describe, it, expect } from 'vitest';
import { detectTechnologies } from './tech-detector';

describe('detectTechnologies', () => {
  it('detecta React a partir de arquivos .tsx', () => {
    expect(detectTechnologies(['src/App.tsx'])).toContain('React');
  });

  it('detecta Docker a partir do Dockerfile', () => {
    expect(detectTechnologies(['Dockerfile'])).toContain('Docker');
  });

  it('detecta testes a partir de arquivos .test.ts', () => {
    expect(detectTechnologies(['src/util.test.ts'])).toContain('Testes');
  });

  it('retorna lista vazia quando não reconhece nada', () => {
    expect(detectTechnologies(['LICENSE'])).toEqual([]);
  });

  it('não duplica tecnologias', () => {
    const result = detectTechnologies(['a.tsx', 'b.tsx']);
    expect(result.filter((t) => t === 'React')).toHaveLength(1);
  });
});
