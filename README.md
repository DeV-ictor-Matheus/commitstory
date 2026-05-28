<div align="center">

# 📖 CommitStory

### Transforme seu histórico de commits em uma narrativa pública do seu crescimento como dev.

[![CI](https://github.com/DeV-ictor-Matheus/commitstory/actions/workflows/ci.yml/badge.svg)](https://github.com/DeV-ictor-Matheus/commitstory/actions)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://www.typescriptlang.org/)

**[Demo ao vivo](https://commitstory.dev)** · **[Reportar bug](https://github.com/DeV-ictor-Matheus/commitstory/issues)** · **[Pedir feature](https://github.com/DeV-ictor-Matheus/commitstory/issues)**

<!-- TODO: adicionar preview quando tiver UI pronta -->
<!-- ![CommitStory preview](./docs/preview.png) -->

</div>

---

## 💡 Por que esse projeto existe

Todo dev junior tem o mesmo problema: o GitHub mostra **o quê** você fez, mas não mostra **a história**. Recrutador entra no seu perfil, vê uma lista de repos, e vai embora em 30 segundos sem entender sua jornada.

Eu mesmo passei por isso. Comecei a estudar programação, fazia commits todo dia, mas quando alguém perguntava "o que você sabe?", eu não conseguia traduzir 6 meses de evolução em uma resposta clara.

**CommitStory resolve isso** transformando seu histórico de commits em uma página pública narrativa — com timeline, capítulos automáticos, detecção de tecnologias e highlights compartilháveis. É o portfólio que você gostaria de ter mostrado pro seu primeiro recrutador.

> Conecte seu GitHub. Em 30 segundos, sua jornada vira uma página em `commitstory.dev/seunome`.

## ✨ Features

- 🔐 **Login com GitHub OAuth** — sem senha, sem dor de cabeça
- ⚡ **Sync em tempo real** — acompanhe o progresso via SSE enquanto a gente processa seus commits
- 📅 **Timeline narrativa** — seus meses viram capítulos com tema dominante ("Mês dos testes", "Aprendendo Docker"...)
- 🧬 **Trilha de tecnologias** — heatmap de quando você começou a usar cada stack
- 🏆 **Highlights automáticos** — primeira vez em cada linguagem, maior sequência, repo mais ativo
- 🖼️ **Compartilhamento social** — gera OG image bonita pra LinkedIn e X
- 📱 **Responsivo** — funciona bem do celular ao 4K
- ♿ **Acessível** — testado com leitor de tela, contraste AAA

## 🏗️ Decisões técnicas (e por que tomei elas)

Essa seção existe porque eu acho que decisões importam mais do que ferramentas. Se você está avaliando esse projeto pra contratação, esse é o pedaço pra ler.

### Por que Next.js (App Router) em vez de React + API separados?

Esse produto precisa de **SEO** (páginas `/username` indexáveis) e **OG images dinâmicas** (preview ao compartilhar). SSR resolve as duas coisas. Manter front e back separados aqui seria complexidade sem retorno.

### Por que MongoDB como cache, não como source of truth?

A verdade dos commits está no GitHub. O Mongo guarda snapshots processados pra evitar bater na API do GitHub a cada visita (rate limit é 5000 req/h). TTL de 6 horas por usuário, com botão "ressincronizar agora" pra forçar.

### Por que GraphQL da GitHub em vez de REST?

REST exigiria N+1 calls (listar repos → listar commits de cada um → listar files de cada commit). GraphQL traz tudo em 1–2 requests com fields exatos. Cai de ~50 calls pra 1 por sync — diferença entre "funciona" e "tomei rate limit em 10 minutos".

### Por que SSE em vez de WebSocket pro progresso?

Comunicação é só server → cliente (progresso do processamento). WebSocket é bidirecional e tem overhead de conexão persistente. SSE roda em HTTP comum, suporta reconexão nativa do browser, e cabe perfeitamente no modelo.

### Por que processamento inline e não fila (BullMQ + Redis)?

YAGNI. No volume atual (poucos usuários por minuto), uma função async resolve. Fila externa entra **quando** o volume justificar — adiciona infra (Redis), complexidade (workers separados), e custo. A arquitetura está preparada pra essa migração: o `lib/analyzer/` é stateless e pode ser extraído pra worker sem refactor.

### Por que NextAuth e não escrever auth do zero?

Auth é o lugar errado pra mostrar "eu sei fazer do zero". É lugar de errar feio (timing attacks, CSRF, session fixation). NextAuth é battle-tested e integra com GitHub OAuth em 15 linhas. Energia poupada vai pro analyzer, que é onde o produto se diferencia.

## 🛠️ Stack

| Camada | Tecnologia | Razão |
|---|---|---|
| Framework | Next.js 16 (App Router) | SSR pra SEO + API routes integradas |
| Linguagem | TypeScript 5 (strict) | Refactor seguro num projeto que vai crescer |
| Estilo | Tailwind CSS 4 | Velocidade + consistência, config via CSS |
| Auth | Auth.js (NextAuth v5) | OAuth GitHub sem reinventar a roda |
| Banco | MongoDB + Mongoose | Cache flexível pra dados semi-estruturados |
| API externa | GitHub GraphQL | 50x mais eficiente que REST aqui |
| Tempo real | Server-Sent Events | Server → client, sem overhead de WS |
| OG image | @vercel/og | Edge-rendered, sem servidor extra |
| Testes | Vitest + Playwright | Unit rápido + E2E nos fluxos críticos |
| CI/CD | GitHub Actions + Vercel | Deploy automático em todo merge na main |
| Containerização | Docker Compose | Onboarding em 1 comando |

## 🚀 Como rodar localmente

### Pré-requisitos

- Node.js 20+
- Docker e Docker Compose
- Uma GitHub OAuth App ([criar aqui](https://github.com/settings/developers))

### 1. Clonar

```bash
git clone https://github.com/DeV-ictor-Matheus/commitstory.git
cd commitstory
```

### 2. Configurar variáveis

```bash
cp .env.example .env.local
```

Edite `.env.local`:

```env
# Auth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=gere-com-openssl-rand-base64-32

# GitHub OAuth
GITHUB_CLIENT_ID=seu_client_id
GITHUB_CLIENT_SECRET=seu_client_secret

# Database
MONGODB_URI=mongodb://commitstory:dev@localhost:27017/commitstory?authSource=admin
```

### 3. Subir Mongo

```bash
docker compose up -d mongo
```

### 4. Instalar e rodar

```bash
npm install
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

### Rodar tudo via Docker

```bash
docker compose up --build
```

## 📁 Estrutura

```
src/
├── app/                  # Next.js App Router
│   ├── (public)/         # rotas públicas
│   ├── (auth)/           # login/logout
│   ├── [username]/       # página pública do dev
│   └── api/              # API routes
├── components/           # componentes React
├── lib/
│   ├── github/           # cliente GraphQL
│   ├── db/               # Mongoose models
│   ├── auth/             # NextAuth config
│   ├── analyzer/         # ★ lógica de narrativa
│   └── og/               # OG image
└── types/
```

O coração do projeto é `lib/analyzer/`. É onde commits brutos viram história — detector de tecnologias, gerador de capítulos, achador de highlights. Se você for um(a) revisor(a) técnico(a), vá direto pra lá.

## 🧪 Testes

```bash
npm test              # roda os testes unitários
npm run test:watch    # modo watch
npm run test:e2e      # Playwright
npm run test:cov      # cobertura
```

Cobertura atual: **XX%** (atualizar conforme cresce).

Filosofia: 100% de coverage no `lib/analyzer/`, ~60% no resto. Componentes de UI são testados via E2E, não unit — testar `<button>` não traz valor.

## 📊 Roadmap

- [x] MVP: OAuth + sync + timeline básica
- [x] Detector de tecnologias
- [x] Gerador de capítulos
- [x] Highlights e OG image
- [ ] Suporte a GitLab e Bitbucket
- [ ] Comparar trajetória com outros devs (opt-in)
- [ ] Export pra PDF do portfólio
- [ ] Modo "private commits" (estatísticas sem expor mensagens)

## 🤝 Contribuindo

PRs são bem-vindos. Leia o [GIT_GUIDE.md](./GIT_GUIDE.md) pro padrão de commits e branches.

1. Fork o projeto
2. `git checkout -b feat/feature-incrivel`
3. Commit usando [Conventional Commits](https://www.conventionalcommits.org/)
4. Push pra branch
5. Abra um PR

## 📈 Métricas

> Atualizar depois de deployar e ter uso real.

- ⭐ Estrelas no GitHub: -
- 👥 Devs com perfil público: -
- 📊 Commits processados: -
- ⚡ Tempo médio de sync: -

## 📄 Licença

MIT. Veja [LICENSE](./LICENSE).

## 👤 Autor

**Seu Nome**

- LinkedIn: [@seuuser](https://linkedin.com/in/seuuser)
- GitHub: [@seuuser](https://github.com/seuuser)
- Portfolio: [seusite.dev](https://seusite.dev)

---

<div align="center">

*Construído em ~110 commits ao longo de 3 semanas. Cada um deles está [no histórico](https://github.com/DeV-ictor-Matheus/commitstory/commits/main). Aproveite e cria seu CommitStory também.* 🚀

</div>
