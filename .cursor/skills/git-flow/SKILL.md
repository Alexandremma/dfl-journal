---
name: git-flow
description: >-
  Atualiza a main e abre a branch no padrão <usuario>/<tipo>/<descricao>.
  Use ao começar uma feature, um fix ou um chore, e antes do primeiro commit
  de uma tarefa. Não use para implementar código.
---

# Git flow

Abra a branch e pare. Não edite produto nesta skill.

1. Confira `git status`. Mudança sem commit fica guardada ou commitada na branch atual antes do checkout. Não descarte trabalho de quem está usando.
2. `git checkout main` e `git pull origin main`.
3. O prefixo é o que já aparece nas branches deste clone (`ana/feat/...`). Se não houver nenhuma, pergunte o prefixo uma vez.
4. Crie `<usuario>/<tipo>/<descricao-curta>`, em minúsculas e hífen. Tipos: `feat`, `fix`, `chore`, `refactor`, `docs`.
5. Uma branch, um objetivo. O objetivo é uma fatia do plano aceito, não o produto inteiro.

## Neste repositório

Uma branch é uma tarefa de `docs/tasks.md`. Exemplo: `ana/feat/notebooks-list`. A branch sai da `main` do repositório do aluno, depois que a tarefa anterior já está nessa `main`. O pull request abre nesse mesmo repositório. Se o destino sugerido for `Alexandremma/dfl-journal`, troque para o repositório do aluno. Os arquivos permitidos estão em "Nesta branch"; os de "Fora desta branch" não entram. A branch `referencia/visual` do repositório da turma é só consulta. A tarefa de dados não nasce dela.

## Qualidade

Confira a seção Git de `docs/qualidade.md`.

- A `main` não recebe commit nem force push.
- `.env` não entra no stage.

Diga a branch criada e pare.
