/**
 * Query GraphQL que busca os dados básicos do usuário autenticado.
 *
 * O campo `viewer` é resolvido pelo GitHub usando o token enviado
 * no header — não precisamos passar username, ele já sabe quem somos.
 */
export const VIEWER_QUERY = `
  query {
    viewer {
      login
      name
      avatarUrl
      bio
      repositories(privacy: PUBLIC) {
        totalCount
      }
    }
  }
`;

/**
 * Tipo TypeScript que descreve a forma da resposta da query acima.
 *
 * Manter o tipo no mesmo arquivo da query deixa óbvio que eles
 * andam juntos — se a query mudar, o tipo muda.
 */
export type ViewerQueryResponse = {
  viewer: {
    login: string;
    name: string | null;
    avatarUrl: string;
    bio: string | null;
    repositories: {
      totalCount: number;
    };
  };
};
