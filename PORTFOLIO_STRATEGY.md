# Estratégia de Portfólio — Como esse projeto vai chamar atenção

Esse documento é um **guia interno** (não vai pro repo público) explicando como cada parte do projeto serve a um propósito de carreira.

## O funil mental do recrutador

Quando um recrutador ou tech lead abre seu GitHub, o cérebro dele passa por 4 estágios em ~2 minutos:

```
1. Triagem (5s)     → "Tem repos com README decente?"
2. Curiosidade (30s) → "O que esse projeto faz?"
3. Avaliação (60s)   → "Esse cara sabe o que tá fazendo?"
4. Decisão (30s)     → "Chamo pra entrevista?"
```

CommitStory foi desenhado pra performar bem em todos os 4.

### Estágio 1 — Triagem (o que aparece na lista)

- Nome **memorável e descritivo** (CommitStory > "commit-portfolio-app")
- **Descrição clara** no campo "About" do GitHub
- **Tópicos/tags** preenchidos (`portfolio`, `nextjs`, `developer-tools`)
- README com **preview visual** logo no topo (screenshot ou GIF)
- Badges de CI passando, licença, stack

### Estágio 2 — Curiosidade ("vou clicar")

- O **one-liner** precisa fazer ele entender em 1 frase
- Próximas 3 frases vendem o problema
- "Demo ao vivo" funcional — sem isso, recrutador fecha

### Estágio 3 — Avaliação (vai ver código)

Aqui ele olha:
- **Estrutura de pastas** — coerente? segue convenção?
- **Histórico de commits** — atômicos? mensagens decentes?
- **PRs e branches** — usou fluxo profissional ou commit direto na main?
- **Testes** — existem? testam coisa que importa?
- **CI/CD** — passa? roda em todo PR?
- **README de arquitetura** — explicou decisões? mostrou trade-offs?

### Estágio 4 — Decisão

Nessa hora ele pensa: **"Esse projeto reduz o risco de contratar essa pessoa."**

Você não tem 5 anos de experiência. Mas se o projeto demonstra que você:
- Toma decisões e justifica
- Pensa em manutenção e escala
- Escreve código testável
- Comunica bem (README)
- Tem disciplina (histórico de commits regular)

...então o risco percebido cai drasticamente.

## Como cada parte do projeto serve a um sinal

| Parte | Sinal pro recrutador |
|---|---|
| README com seção "Decisões técnicas" | Pensa, não só copia |
| GitHub OAuth (em vez de auth próprio) | Sabe quando NÃO escrever código |
| Cache com TTL no Mongo | Pensa em rate limits e custo |
| GraphQL em vez de REST | Otimização não-óbvia, mostra senioridade |
| SSE em vez de WebSocket | Conhece alternativas, escolhe a certa |
| Testes só no que importa (analyzer) | Pragmatismo, não dogma |
| 110 commits atômicos com mensagem boa | Disciplina e maturidade técnica |
| Deploy funcionando | Sabe fechar o ciclo, não só codar |
| Roadmap com "ainda falta" | Honestidade, não vende ilusão |

## O que NÃO fazer

❌ **README com lorem ipsum ou seções vazias** — pior que não ter README
❌ **"Em desenvolvimento" sem demo** — se não roda, não existe pro recrutador
❌ **Commits gigantes tipo "add everything"** — sinal de júnior amador
❌ **Mais que 1 tela em branco no app** — frustra na hora de testar
❌ **Tech radar enorme** (Redis + Kafka + ELK + K8s pra um CRUD) — over-engineering grita "inseguro"
❌ **README só em inglês ruim** — prefira português bem escrito a inglês quebrado

## O que aumenta as chances ainda mais

- ✅ **Vídeo de 60s no README** mostrando o produto rodando
- ✅ **Post no LinkedIn** quando deployar, marcando empresas que você quer
- ✅ **Issue aberta com label "good first issue"** convidando contribuição
- ✅ **Métricas reais** ("100 devs usando", "5k commits processados")
- ✅ **Lighthouse 90+** com print no README

## Roadmap pós-lançamento (semana 4 em diante)

Quando o MVP estiver no ar, faça isso em ordem:

1. **Dia 22:** Post detalhado no LinkedIn contando a história do projeto. Não é "lançamento", é "construí isso, ó por quê e como".
2. **Dia 23:** Compartilhar no [Reddit r/brdev](https://reddit.com/r/brdev), [TabNews](https://tabnews.com.br) e em comunidades de dev no Discord.
3. **Dia 24:** Pedir feedback em 5 grupos de WhatsApp/Telegram de devs.
4. **Dia 25+:** Reagir ao feedback fazendo ajustes (cada ajuste = mais commits, mais história).
5. **Semana 5:** Começar o **projeto #2** mostrando que CommitStory foi planejado, não foi sorte.

## Mensagem final

Esse projeto não é sobre commits. É sobre **construir um caso pra te contratarem**.

Cada decisão técnica vai ter que ser explicável. Cada feature vai ter que servir ao produto. Cada commit vai ter que existir.

Se você ficar tentado a "só funcionar" sem explicar — lembre que aí ele vira só mais um repo.
