---
name: embelezar
description: >-
  Aplica acabamento visual em telas que já funcionam: cor, raio, espaçamento,
  hover, foco, sombra e tela estreita. Use só na tarefa visual, depois que o
  roteiro de dados passou. Não use para ligar lista, filtro ou paginação.
---

# Acabamento

A tela já grava e lê. Esta skill muda a aparência. Não muda o dado.

1. Leia a régua visual do repositório antes de editar classe.
2. Os dois temas permanecem. Contraste de texto e fundo vale nos dois.
3. Uma cor de destaque. O neutro não vira arco-íris.
4. Espaçamento sai de uma escala curta. O mesmo raio nos controles da tela.
5. Hover, foco visível e desabilitado existem em botão, campo e card. O desabilitado não parece clicável.
6. Sombra só em card e diálogo. O botão destrutivo se distingue do botão de salvar.
7. Em tela estreita, grupos de ação empilham. Diálogo cabe na largura, com respiro.
8. O diff não altera service, hook, query key nem schema. O check do repositório continua limpo. O roteiro funcional continua verdadeiro.

Não aproveite o acabamento para criar toast, atualização otimista ou skeleton obrigatório.

## Neste repositório

A tarefa é a 7 de `docs/tasks.md`. A régua está em `docs/visual.md`. A consulta é a branch `referencia/visual` do repositório da turma: olhe o acabamento das cascas e não faça merge. Não existe service de caderno nessa branch.

O neutro é o stone do `AppShell`. O tema escuro já é a classe `dark`. Nas tarefas 2 a 5 esta skill não roda.

## Qualidade

Se a régua do repositório for mais específica que esta skill, vale a régua. `npm run check` limpo antes de dizer que terminou.
