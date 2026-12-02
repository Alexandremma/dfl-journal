import { useState } from 'react';
import { ConfirmDialog } from '@/components/reference/ConfirmDialog';
import { FormDialog } from '@/components/reference/FormDialog';
import { EmptyState } from '@/components/ui/EmptyState';

const primary =
  'rounded-xl bg-stone-900 px-3.5 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-stone-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700 dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-white';

export function NotebooksPage() {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [confirm, setConfirm] = useState(false);

  function closeForm() {
    setOpen(false);
    setTitle('');
  }

  return (
    <section>
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Cadernos</h1>
          <p className="mt-2 max-w-xl text-sm leading-6 text-stone-500 dark:text-stone-400">
            A lista ainda é uma casca. Criar, renomear, apagar, favoritar e filtrar só favoritos entra com o
            service e os hooks.
          </p>
        </div>
        <button type="button" className={primary} onClick={() => setOpen(true)}>
          Novo caderno
        </button>
      </header>
      <div className="mt-8">
        <EmptyState
          title="Nenhum caderno ainda"
          description="Quando a lista ler o Supabase, um caderno criado aparece aqui."
          action={
            <button type="button" className={primary} onClick={() => setOpen(true)}>
              Novo caderno
            </button>
          }
        />
      </div>
      <details className="mt-8 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm dark:border-stone-800 dark:bg-stone-900">
        <summary className="cursor-pointer text-sm font-medium">Referência de card</summary>
        <p className="mt-2 text-sm text-stone-500 dark:text-stone-400">
          Exemplo fixo. Não vem do banco e apagar não grava.
        </p>
        <article className="mt-4 flex flex-col gap-3 rounded-2xl border border-stone-200 p-4 transition hover:border-stone-400 sm:flex-row sm:items-center sm:justify-between dark:border-stone-700 dark:hover:border-stone-500">
          <div>
            <h2 className="font-semibold tracking-tight">Física</h2>
            <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">3 notas · atualizado hoje</p>
          </div>
          <div className="flex gap-2">
            <span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-medium text-amber-900 dark:bg-amber-400/15 dark:text-amber-200">
              Favorito
            </span>
            <button
              type="button"
              onClick={() => setConfirm(true)}
              className="rounded-xl px-2.5 py-1 text-sm text-red-800 transition hover:bg-red-50 dark:text-red-300 dark:hover:bg-red-950"
            >
              Apagar
            </button>
          </div>
        </article>
      </details>
      <FormDialog
        open={open}
        title="Novo caderno"
        fieldLabel="Título"
        value={title}
        hint="Esta casca não grava. A gravação entra na tarefa da lista."
        onChange={setTitle}
        onClose={closeForm}
      />
      <ConfirmDialog
        open={confirm}
        title="Apagar caderno?"
        description="Na entrega, cancelar não chama o service. Aqui o botão só fecha o exemplo."
        onClose={() => setConfirm(false)}
        onConfirm={() => setConfirm(false)}
      />
    </section>
  );
}
