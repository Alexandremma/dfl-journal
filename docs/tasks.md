# Entrega

Ordem fechada. A primeira tarefa é sua: ter o seu repositório e conectar o Supabase. As seguintes são uma branch cada, a partir da sua `main` atualizada, e só começam quando a anterior já está nessa `main`.

O repositório da turma, `Alexandremma/dfl-journal`, é o ponto de partida. O fork, os commits e os pull requests ficam no seu GitHub. A base do pull request é a sua `main`. Se o GitHub sugerir `Alexandremma/dfl-journal` como destino, troque para o seu repositório.

O comportamento de cada tela está em `docs/ficha-tecnica.md`. A régua está em `docs/qualidade.md`. O plano aceito está em `docs/plans/caderno.md`. Este arquivo diz a ordem, os arquivos da branch e o que fecha cada passo.

Não reescreva `supabase/schema.sql`, `profiles` nem o trigger de signup. Não junte duas tarefas no mesmo pull request. O diff mostra os arquivos de "Nesta branch" e não mostra os de "Fora desta branch".

Toda leitura tem carregando, erro e vazio. A primeira busca usa o `Spinner`. Quando a tela já tem dado, uma atualização não troca a página inteira por esse spinner. O erro da leitura traz "Tentar de novo". O erro de gravar fica no formulário ou no diálogo. O botão clicado é que mostra "Salvando…" ou "Apagando…".

Criar caderno e criar nota abrem `FormDialog`. Apagar caderno e apagar nota abrem `ConfirmDialog`. Criar tarefa fica na nota. Renomear caderno fica no card. Cancelar e Esc fecham sem chamar o service, e o foco volta ao botão que abriu.

A cor, o raio, a sombra e o hover ficam na tarefa 7. Nas tarefas 2 a 5 o diff não redesenha a tela. A branch `referencia/visual`, neste repositório da turma, mostra o acabamento das cascas. Ela não entra na `main` e não traz service de caderno, nota ou tarefa. A tarefa de dados nasce da sua `main`, não dessa branch.

## 1. O seu repositório e o Supabase

Esta tarefa não vira commit de código. O `.env` fica na sua máquina.

1. Abra [github.com/Alexandremma/dfl-journal](https://github.com/Alexandremma/dfl-journal) e faça um fork para a sua conta.
2. Clone o seu fork. Os próximos pull requests abrem nele.
3. Crie uma conta e um projeto gratuito em [supabase.com](https://supabase.com).
4. Em Authentication → Providers → Email, desligue **Confirm email**.
5. Em Project Settings → API, copie a URL do projeto e a chave **anon**.
6. Na raiz do repositório:

```bash
cp .env.example .env
```

Preencha `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY`. A chave `service_role` não entra nesse arquivo.

7. No SQL Editor, cole e rode `supabase/schema.sql`.
8. Suba o app:

```bash
npm install
npm run dev
```

9. Abra [http://localhost:5173/login](http://localhost:5173/login), crie uma conta e entre.

Pronto quando:

- A home de cadernos abre vazia.
- Em Ajustes, um nome só com espaços não salva. Com nome preenchido, o botão mostra "Salvando…" e, depois do refresh, nome e tema continuam.
- No Table Editor existem `profiles`, `notebooks`, `notes` e `tasks`, e a sua linha está em `profiles`.
- `git status` não lista `.env`.
- O remote que recebe o push é o seu fork.

## 2. Cadernos: lista, criar e favoritar

Peça: "Liga a lista de cadernos, com criar, favoritar, filtro de favoritos e a quantidade de notas."

Branch: `<usuario>/feat/notebooks-list`, a partir da sua `main`.

### Nesta branch

- `src/types/notebook.ts`
- `src/services/notebooks.service.ts`, exportado em `src/services/index.ts`
- `queryKeys.notebooks` em `src/lib/queryKeys.ts`
- `useGetNotebooks`, `useCreateNotebook`, `useToggleNotebookFavorite`, exportados em `src/hooks/index.ts`
- `NotebookCard`, `FavoriteButton` e `FormDialog` em `src/components/caderno/`
- `NotebooksPage`, reutilizando `EmptyState`, `ErrorState` e `Spinner`

### Fora desta branch

Renomear, apagar e `ConfirmDialog`. Nota e tarefa. Nenhum arquivo em `src/types/note.ts`, `src/types/task.ts`, `src/services/notes.service.ts` ou `src/services/tasks.service.ts`.

### Passos

1. O tipo `Notebook` leva `id`, `title`, `isFavorite`, `notesCount`, `createdAt` e `updatedAt`.
2. No service, `getNotebooks`, `createNotebook` e `setNotebookFavorite`. O GET pede as colunas pelo nome e `notes(count)` na mesma query, ordena `updated_at` descendente e filtra `is_favorite` quando a tela pede só favoritos. O insert manda `user_id` de `currentUserId()`. O título passa por `trim`; vazio vira `throw`. O service não envia `updated_at`. Erro do Supabase vira `throw new Error(...)`.
3. A key é `queryKeys.notebooks.list(favoritesOnly)`, no formato `['notebooks', { favoritesOnly }]`.
4. `useGetNotebooks` usa `enabled` com a sessão, como o perfil. Criar e favoritar chamam o service e invalidam o prefixo `['notebooks']`.
5. A página importa os hooks. Não importa service nem o client. "Novo caderno" abre `FormDialog`. O título vazio deixa o botão desabilitado e mostra "Informe o título." Cancelar e Esc fecham sem service. `reset()` roda antes do `mutate`. Enquanto `isPending`, o botão do diálogo mostra "Salvando…" e fica desabilitado. O erro da gravação fica no diálogo. O filtro fica na URL (`?favoritos=1`).

### Checklist da tela

- A primeira busca mostra o `Spinner`. Uma atualização com a lista já na tela não substitui a página inteira.
- Erro da leitura: mensagem e "Tentar de novo".
- Vazio sem caderno oferece "Novo caderno". Vazio do filtro tem outro texto e não oferece criar um caderno falso.
- O card mostra título, quantidade de notas e data. O favorito mostra "Salvando…" só naquele card. O card abre o caderno.
- O diálogo não muda `favoritos` na URL.

### Conferir

- Criar um caderno grava, o diálogo fecha e o card aparece com quantidade 0.
- Favoritar e desfavoritar sobrevivem ao refresh.
- `?favoritos=1` mostra só os favoritos e continua depois do refresh.
- Lista vazia e filtro sem resultado têm textos diferentes.
- Carregando, erro com "Tentar de novo" e `npm run check` limpo.
- O pull request está no seu repositório e marca só esta parte do roteiro.

## 3. Cadernos: renomear e apagar

Peça: "Renomeia e apaga caderno, com confirmação."

Branch: `<usuario>/feat/notebooks-edit`, a partir da sua `main`, depois que a tarefa 2 já está nela.

### Nesta branch

- `updateNotebook` e `deleteNotebook` em `src/services/notebooks.service.ts`
- `useUpdateNotebook` e `useDeleteNotebook`
- `ConfirmDialog` em `src/components/caderno/`
- o uso desses hooks em `NotebooksPage`

### Fora desta branch

Nota, tarefa e qualquer key nova. A invalidação continua no prefixo `['notebooks']`. Não crie um segundo diálogo de formulário.

### Passos

1. `updateNotebook` faz `trim` no título, recusa título vazio e não envia `updated_at`.
2. `deleteNotebook` apaga a linha do caderno. As notas saem pelo cascade do schema.
3. Os dois hooks invalidam o prefixo `['notebooks']`.
4. Renomear acontece no card e grava o título sem espaços nas pontas. Apagar abre `ConfirmDialog`. O botão de confirmar tem cara de ação destrutiva. Cancelar e Esc não chamam o service. `reset()` roda antes de cada `mutate`. Enquanto `isPending`, o botão mostra "Salvando…" ou "Apagando…" e fica desabilitado. O erro fica no card ou no diálogo, não no lugar da lista.

### Checklist da tela

- Renomear recusa título vazio antes de chamar o service.
- Confirmar apaga. Cancelar deixa o card no lugar.
- O foco volta ao card quando o diálogo fecha.

### Conferir

- Renomear grava o título sem espaços nas pontas e recusa título vazio.
- Apagar pede confirmação. Cancelar não chama o service.
- Apagar tira o card da lista.
- `npm run check` limpo.
- O diff não traz arquivo de nota nem de tarefa.

## 4. Notas do caderno

Peça: "Liga as notas do caderno, paginadas, com busca, favorito, editar e apagar."

Branch: `<usuario>/feat/notes-list`, a partir da sua `main`, depois que a tarefa 3 já está nela.

### Nesta branch

- `src/types/note.ts`
- `src/services/notes.service.ts`, exportado no barrel
- `queryKeys.notes.byNotebook(notebookId, page, query)` e `queryKeys.notes.byId(id)`
- `useGetNotes`, `useCreateNote`, `useUpdateNote`, `useDeleteNote`, `useToggleNoteFavorite`
- `NoteCard`, `SearchField` e `Pagination` em `src/components/caderno/`
- `NotebookNotesPage`, reutilizando `FormDialog`, `ConfirmDialog`, `FavoriteButton`, `EmptyState`, `ErrorState` e `Spinner`

### Fora desta branch

Tarefa. Nenhum arquivo `src/types/task.ts`, `src/services/tasks.service.ts`, `useGetTasks`, `useCreateTask` ou `useToggleTask`. A nota aberta continua casca. Não crie um segundo `FormDialog`.

### Passos

1. O tipo `Note` leva `id`, `notebookId`, `title`, `body`, `isFavorite`, `createdAt` e `updatedAt`.
2. No service: listar, criar, editar, apagar e favoritar. O GET pede `count: 'exact'`, ordena `updated_at` descendente e usa `range` com `pageSize`. A busca é `ilike` no título, só quando o texto, sem espaços nas pontas, não é vazio. O insert manda `notebook_id` e `user_id` de `currentUserId()`. Título passa por `trim`; vazio vira `throw`. O texto da nota pode ir vazio. O service não envia `updated_at`.
3. As keys seguem a ficha: `['notes', { notebookId, page, query }]` e `['notes', id]`. Sem busca, `query` é `''`. Sem `page` na URL, a página é `1`.
4. `useGetNotes` usa `enabled: Boolean(notebookId)`. Criar ou apagar invalida `['notes', { notebookId }]` e também `['notebooks']`, porque a quantidade do card muda. Editar invalida as notas daquele caderno e `queryKeys.notes.byId(id)`. Favoritar invalida as notas daquele caderno e `queryKeys.notes.byId(id)`, e não invalida cadernos.
5. A página lê `page` e `q` da URL. "Nova nota" abre o mesmo `FormDialog`, com título obrigatório e texto opcional. Mudar a busca volta para a página 1. `page` ausente ou inválido mostra a página 1. Página além do fim mostra a última que ainda tem nota. Apagar usa `ConfirmDialog`. Apagar a última nota de uma página maior que 1 volta para a página anterior. Cancelar não chama o service. Caderno sem nota oferece criar. Busca sem resultado tem outro texto e não oferece uma nota falsa. Caderno que não existe ou não é da conta mostra mensagem, sem lista, e volta para `/`. São 5 notas por página, com anterior, próxima e "página 2 de N". Na ponta, o botão sem destino fica desabilitado. Trocar de página não apaga a lista. `reset()` roda antes do `mutate`. Enquanto `isPending`, o botão mostra "Salvando…" e fica desabilitado.

### Checklist da tela

- A primeira busca mostra o `Spinner`. A página seguinte deixa a lista visível enquanto atualiza.
- Erro da leitura: mensagem e "Tentar de novo".
- O card mostra título, trecho do texto, favorito e data, e abre a nota.
- O diálogo de criar não muda `page` nem `q`.

### Conferir

- Seis notas aparecem em duas páginas, 5 e 1. A página 2 continua depois do refresh (`?page=2`).
- Buscar um título volta para a página 1 dos resultados (`?q=`).
- `page` ausente ou inválido mostra a página 1. Página além do fim mostra a última que ainda tem nota.
- Apagar a última nota de uma página maior que 1 volta para a página anterior, com confirmação.
- Caderno sem nota e busca sem resultado têm textos diferentes.
- Caderno que não existe ou não é da conta mostra mensagem e volta para `/`.
- O card do caderno passa a contar as notas.
- `npm run check` limpo.
- O diff não traz tarefa.

## 5. Nota aberta e tarefas

Peça: "Liga a nota aberta e as tarefas: editar o texto, favoritar, apagar a nota, criar tarefa e marcar como feita."

Branch: `<usuario>/feat/note-tasks`, a partir da sua `main`, depois que a tarefa 4 já está nela.

### Nesta branch

- `src/types/task.ts`
- `src/services/tasks.service.ts`, exportado no barrel
- `queryKeys.tasks.byNote(noteId)`
- `useGetNote`, `useGetTasks`, `useCreateTask`, `useToggleTask`
- `TaskItem` em `src/components/caderno/`
- `NotePage`, reusando `useUpdateNote`, `useDeleteNote`, `useToggleNoteFavorite`, `ConfirmDialog` e `FavoriteButton`

### Fora desta branch

Um segundo service de nota. Um diálogo para criar tarefa. Editar ou apagar o título de uma tarefa. Favorito em tarefa. Paginação da checklist.

### Passos

1. O tipo `Task` leva `id`, `noteId`, `title`, `isDone` e `createdAt`.
2. No service de tarefa: listar, criar e marcar. O GET ordena `created_at` ascendente, `order('created_at', { ascending: true })`. O insert manda `note_id` e `user_id` de `currentUserId()`. Título passa por `trim`; vazio vira `throw`.
3. A key é `queryKeys.tasks.byNote(noteId)`, no formato `['tasks', { noteId }]`.
4. `useGetNote` usa `enabled: Boolean(notebookId)` e o id da nota. `useGetTasks` usa `enabled: Boolean(noteId)`. Criar ou marcar tarefa invalida `queryKeys.tasks.byNote(noteId)`.
5. A página reusa os hooks de editar, apagar e favoritar nota. A nota e as tarefas carregam separadas: o carregando e o erro de uma não escondem a outra. Criar tarefa é um campo na própria nota, não um diálogo. Favoritar a nota invalida a nota e a lista do caderno, e não invalida `['notebooks']`. Apagar a nota abre `ConfirmDialog`, volta para a lista do caderno e leva as tarefas pelo cascade. Nota que não existe, não é da conta, ou não pertence àquele caderno mostra mensagem, sem checklist, e volta para a lista do caderno. `reset()` roda antes do `mutate`. Enquanto `isPending`, o botão mostra "Salvando…" e fica desabilitado.

### Checklist da tela

- Vazio de tarefas oferece o campo de criar. Isso é diferente da nota que não foi encontrada.
- Marcar como feita mostra a espera só naquela tarefa.
- O erro de gravar a nota fica no formulário da nota. O erro de gravar a tarefa fica no campo da tarefa.

### Conferir

- Editar título e texto sobrevive ao refresh. Título vazio, depois do trim, não grava.
- Favoritar a nota atualiza a nota e a lista do caderno, e a quantidade do card não muda.
- Apagar a nota pede confirmação, volta para a lista do caderno e leva as tarefas junto.
- Criar duas tarefas e marcar uma como feita sobrevive ao refresh, na ordem em que foram criadas.
- Nota que não existe, não é da conta, ou não pertence àquele caderno mostra mensagem e volta para a lista do caderno.
- `npm run check` limpo.

## 6. Fechar a entrega

Com as quatro fatias na sua `main`, percorra o roteiro de `docs/ficha-tecnica.md` numa conta só e depois numa segunda conta.

Pronto quando todos estes pontos são verdadeiros:

- Criar conta, entrar e ver cadernos vazios.
- Favoritar um caderno, ligar "só favoritos" e ver o filtro depois do refresh.
- Seis notas em duas páginas; a página 2 continua depois do refresh.
- A busca abre na página 1 dos resultados.
- Duas tarefas, uma marcada como feita, continuam depois do refresh.
- Apagar a nota remove as tarefas. Apagar o caderno remove as notas.
- As linhas aparecem no Table Editor.
- A outra conta vê a lista de cadernos vazia.
- O tema de Ajustes continua depois do refresh.
- Você explica, em voz alta, o caminho de favoritar uma nota: quais query keys são invalidadas e por que a outra conta não vê essa linha.

## 7. Acabamento visual

Peça: "Aplica o acabamento visual do caderno, nos dois temas, sem mudar dado, hook ou service."

Branch: `<usuario>/feat/visual`, a partir da sua `main`, depois que a tarefa 6 passou.

Olhe a branch `referencia/visual` do repositório da turma. Ela é a barra. Não faça merge dela e não copie um service: lá não existe service de caderno, nota ou tarefa.

### Nesta branch

- `className` das telas e dos componentes já criados
- o que `docs/visual.md` e a skill `embelezar` pedem

### Fora desta branch

Service, hook, query key, schema, regra de filtro, de página e de diálogo. Toast, atualização otimista e skeleton obrigatório.

### Passos

1. Os dois temas continuam legíveis. Uma cor de destaque. Espaçamento em escala. O mesmo raio nos controles.
2. Hover, foco e desabilitado são visíveis. Sombra só em card e diálogo. O botão de apagar continua com cara de ação destrutiva.
3. Em tela estreita, o formulário e as ações do card empilham. O diálogo ocupa a largura com respiro.
4. `npm run check` limpo. O roteiro da tarefa 6 continua verdadeiro.

### Conferir

- Criar, filtrar, paginar, buscar, favoritar e apagar funcionam como antes.
- Claro e escuro passam pelo mesmo fluxo.
- O diff não altera `src/services/`, `src/hooks/` nem `supabase/`.
