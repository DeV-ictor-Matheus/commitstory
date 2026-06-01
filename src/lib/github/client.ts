import { graphql } from '@octokit/graphql';

/**
 * Cria um cliente GraphQL autenticado para o GitHub.
 *
 * Recebe o access token do usuário (vindo da sessão do Auth.js)
 * e devolve uma função pronta pra fazer queries no GitHub.
 *
 * Usar função fábrica em vez de singleton garante isolamento
 * por usuário — cada requisição usa o próprio token, sem mistura.
 */
export function createGithubClient(accessToken: string) {
  return graphql.defaults({
    headers: {
      authorization: `token ${accessToken}`,
    },
  });
}
