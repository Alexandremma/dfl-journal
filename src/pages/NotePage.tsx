import { Link, useParams } from 'react-router-dom';
import { EmptyState } from '@/components/ui/EmptyState';
import { routes } from '@/consts/routes';

export function NotePage() {
  const { notebookId, noteId } = useParams();

  return (
    <section>
      <Link
        to={notebookId ? routes.notebook(notebookId) : routes.home}
        className="text-sm text-stone-500 underline-offset-4 transition hover:text-stone-900 hover:underline dark:text-stone-400 dark:hover:text-stone-100"
      >
        Voltar
      </Link>
      <header className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Nota</h1>
          <p className="mt-2 text-sm text-stone-500 dark:text-stone-400">Identificador: {noteId}</p>
        </div>
        <button
          type="button"
          disabled
          className="rounded-xl border border-red-200 px-3.5 py-2 text-sm font-medium text-red-800 disabled:cursor-not-allowed disabled:opacity-60 dark:border-red-900 dark:text-red-300"
        >
          Apagar
        </button>
      </header>
      <div className="mt-6 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm dark:border-stone-800 dark:bg-stone-900">
        <label className="block text-sm font-medium">
          Título
          <input
            disabled
            value=""
            placeholder="O texto entra com a nota ligada"
            className="mt-1.5 w-full rounded-xl border border-stone-300 bg-stone-50 px-3 py-2.5 text-sm disabled:cursor-not-allowed dark:border-stone-700 dark:bg-stone-950"
          />
        </label>
        <label className="mt-4 block text-sm font-medium">
          Texto
          <textarea
            disabled
            rows={5}
            placeholder="O texto entra com a nota ligada"
            className="mt-1.5 w-full rounded-xl border border-stone-300 bg-stone-50 px-3 py-2.5 text-sm disabled:cursor-not-allowed dark:border-stone-700 dark:bg-stone-950"
          />
        </label>
      </div>
      <div className="mt-6">
        <EmptyState
          title="Nenhuma tarefa ainda"
          description="Criar uma tarefa e marcar como feita entra aqui, quando o service e os hooks estiverem ligados."
          action={
            <input
              disabled
              placeholder="Nova tarefa"
              className="w-full max-w-sm rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-sm disabled:cursor-not-allowed dark:border-stone-700 dark:bg-stone-950"
            />
          }
        />
      </div>
    </section>
  );
}
