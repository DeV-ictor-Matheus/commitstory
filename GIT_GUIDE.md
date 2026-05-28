# Git Cheatsheet — Fluxo Profissional

## Configuração inicial (faz 1 vez na vida)

```bash
git config --global user.name "Seu Nome"
git config --global user.email "seu@email.com"
git config --global init.defaultBranch main
git config --global pull.rebase false
git config --global core.editor "code --wait"
```

## Fluxo diário (decora)

```bash
git checkout main && git pull origin main   # 1. atualiza
git checkout -b feat/nome-da-task           # 2. cria branch
# ...código...
git add .                                   # 3. stage
git commit -m "feat(scope): descrição"      # 4. commit
git push -u origin feat/nome-da-task        # 5. push (1ª vez)
# abre PR no GitHub, revisa, mergeia
git checkout main && git pull               # 6. volta e atualiza
git branch -d feat/nome-da-task             # 7. apaga branch local
```

## Inspeção

```bash
git status
git log --oneline --graph
git diff
git diff --staged
git branch -a
```

## Stage e commit

```bash
git add .
git add -p                  # stage interativo (ouro puro)
git restore --staged arq    # tira do stage
git commit --amend          # corrige último commit
git commit --amend --no-edit
```

## Branches

```bash
git checkout -b feat/x
git switch feat/x
git branch -d feat/x
git push origin --delete feat/x
```

## Rebase interativo

```bash
git rebase -i main
# pick / reword / squash / fixup / drop / edit
```

## Resolver conflitos

```bash
# durante merge ou rebase, edita arquivos
git add <arquivo-resolvido>
git rebase --continue   # ou git commit, se for merge
git rebase --abort      # desistir
```

## Desfazer coisas

```bash
git restore arquivo.ts          # descarta mudança não staged
git reset --soft HEAD~1         # desfaz commit, mantém staged
git reset --mixed HEAD~1        # desfaz commit, mantém unstaged
git reset --hard HEAD~1         # PERIGOSO
git revert <hash>               # cria commit que desfaz (safe p/ main)
git reflog                      # histórico de tudo (Ctrl+Z infinito)
```

## Stash

```bash
git stash
git stash -u            # inclui untracked
git stash list
git stash pop
git stash apply
git stash drop
```

## Tags

```bash
git tag -a v1.0.0 -m "primeira release"
git push origin v1.0.0
git push origin --tags
```

## Cherry-pick

```bash
git cherry-pick <hash>
```

## Conventional Commits

```
<tipo>(<escopo>): <descrição>
```

Tipos: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`, `build`, `ci`, `perf`

**Bons:**
- `feat(auth): add JWT login endpoint`
- `fix(post): correct pagination off-by-one`
- `refactor(db): extract connection logic`
- `docs(readme): add curl examples`
- `test(post): cover create endpoint`
- `chore(deps): bump express to 4.19.2`

**Ruins:**
- `update` ❌
- `fixed bug` ❌
- `WIP` ❌

## Regras de ouro

1. Branch curta (< 2 dias)
2. Commit atômico (1 commit = 1 ideia)
3. Mensagem no imperativo ("add", não "added")
4. Nunca `--force` puro em branch compartilhada — use `--force-with-lease`
5. `git pull` antes de criar branch
6. PR descrevendo o quê, por quê, como testar
7. Em dúvida: `git status` e `git log`
8. Fez merda: `git reflog` te salva
