import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { FormDialog } from '@/components/reference/FormDialog';
import { EmptyState } from '@/components/ui/EmptyState';
import { pageSize } from '@/consts/pagination';
import { routes } from '@/consts/routes';

const primary =
  'rounded-xl bg-stone-900 px-3.5 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-stone-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-white';

export function NotebookNotesPage() {
  const { notebookId } = useParams();
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  function closeForm() {
    setOpen(false);
    setTitle('');
    setBody('');
  }

  return (
    <section>
      <Link
        to={routes.home}
        className="text-sm text-stone-500 underline-offset-4 transition hover:text-stone-900 hover:underline dark:text-stone-400 dark:hover:text-stone-100"
      >
        Voltar
      </Link>
      <header className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Notas</h1>
          <p className="mt-2 text-sm leading-6 text-stone-500 dark:text-stone-400">Caderno: {notebookId}</p>
          <p className="mt-1 max-w-xl text-sm leading-6 text-stone-500 dark:text-stone-400">
            A lista ainda é uma casca. A página pronta mostra {pageSize} notas por vez, com busca por título.
          </p>
        </div>
        <button type="button" className={primary} onClick={() => setOpen(true)}>
          Nova nota
        </button>
      </header>
      <label className="mt-6 block text-sm font-medium">
        Buscar por título
        <input
          disabled
          placeholder="A busca entra com a lista"
          className="mt-1.5 w-full rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-sm disabled:cursor-not-allowed disabled:bg-stone-100 dark:border-stone-700 dark:bg-stone-900 dark:disabled:bg-stone-950"
        />
      </label>
      <div className="mt-6">
        <EmptyState
          title="Nenhuma nota ainda"
          description="Quando a lista ler o Supabase, as notas deste caderno aparecem aqui."
          action={
            <button type="button" className={primary} onClick={() => setOpen(true)}>
              Nova nota
            </button>
          }
        />
      </div>
      <nav className="mt-6 flex items-center justify-between gap-3 text-sm" aria-label="Paginação de referência">
        <button type="button" disabled className={primary}>
          Anterior
        </button>
        <span className="text-stone-500 dark:text-stone-400">página 1 de 1</span>
        <button type="button" disabled className={primary}>
          Próxima
        </button>
      </nav>
      <FormDialog
        open={open}
        title="Nova nota"
        fieldLabel="Título"
        value={title}
        extraLabel="Texto"
        extraValue={body}
        hint="Esta casca não grava. A paginação de verdade entra com a lista."
        onChange={setTitle}
        onExtraChange={setBody}
        onClose={closeForm}
      />
    </section>
  );
}
