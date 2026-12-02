import { FormEvent, useState } from 'react';
import { useGetProfile, useUpdateProfile } from '@/hooks';
import type { Theme } from '@/types';
import { ErrorState } from '@/components/ui/ErrorState';
import { Spinner } from '@/components/ui/Spinner';

const field =
  'mt-1.5 w-full rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-amber-700 focus:ring-4 focus:ring-amber-700/15 dark:border-stone-700 dark:bg-stone-950 dark:focus:border-amber-400';

export function SettingsPage() {
  const profile = useGetProfile();
  const update = useUpdateProfile();
  const [name, setName] = useState<string | null>(null);
  const [theme, setTheme] = useState<Theme | null>(null);
  const shownName = name ?? profile.data?.name ?? '';
  const shownTheme = theme ?? profile.data?.theme ?? 'light';

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const nextName = shownName.trim();
    if (!nextName) return;
    setName(nextName);
    update.reset();
    update.mutate({ name: nextName, theme: shownTheme });
  }

  if (profile.isPending) return <Spinner label="Carregando perfil…" />;
  if (profile.isError) {
    return <ErrorState message={profile.error.message} onRetry={() => profile.refetch()} />;
  }

  return (
    <section className="max-w-md">
      <h1 className="text-2xl font-semibold tracking-tight">Ajustes</h1>
      <form
        className="mt-6 space-y-4 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm dark:border-stone-800 dark:bg-stone-900"
        onSubmit={onSubmit}
      >
        <label className="block text-sm font-medium">
          Nome
          <input value={shownName} onChange={(event) => setName(event.target.value)} className={field} />
          {shownName.trim() === '' && <span className="mt-1.5 block font-normal text-red-700">Informe o nome.</span>}
        </label>
        <label className="block text-sm font-medium">
          Tema
          <select
            value={shownTheme}
            onChange={(event) => setTheme(event.target.value as Theme)}
            className={field}
          >
            <option value="light">Claro</option>
            <option value="dark">Escuro</option>
          </select>
        </label>
        {update.isError && <p className="text-sm text-red-700 dark:text-red-300">{update.error.message}</p>}
        {update.isSuccess && <p className="text-sm text-emerald-700 dark:text-emerald-300">Salvo.</p>}
        <button
          type="submit"
          disabled={update.isPending || shownName.trim() === ''}
          className="rounded-xl bg-stone-900 px-3.5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-stone-700 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-white"
        >
          {update.isPending ? 'Salvando…' : 'Salvar'}
        </button>
      </form>
    </section>
  );
}
