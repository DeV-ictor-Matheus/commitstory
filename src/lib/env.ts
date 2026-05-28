import { z } from 'zod';

const envSchema = z.object({
  AUTH_SECRET: z.string().min(1, 'AUTH_SECRET é obrigatório'),
  AUTH_GITHUB_ID: z.string().min(1, 'AUTH_GITHUB_ID é obrigatório'),
  AUTH_GITHUB_SECRET: z.string().min(1, 'AUTH_GITHUB_SECRET é obrigatório'),
  MONGODB_URI: z.string().min(1, 'MONGODB_URI é obrigatório'),
});

// Em build/CI as vars podem não existir; só validamos em runtime real.
function loadEnv() {
  const parsed = envSchema.safeParse(process.env);
  if (!parsed.success) {
    console.error('❌ Variáveis de ambiente inválidas:', parsed.error.flatten().fieldErrors);
    throw new Error('Variáveis de ambiente inválidas. Veja o .env.example.');
  }
  return parsed.data;
}

export const env = loadEnv;
