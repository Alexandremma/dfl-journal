import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { routes } from '@/consts/routes';
import { useAuth, useSession } from '@/hooks';
import { Spinner } from '@/components/ui/Spinner';

const field =
  'mt-1.5 w-full rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-amber-700 focus:ring-4 focus:ring-amber-700/15 dark:border-stone-700 dark:bg-stone-950 dark:focus:border-amber-400';

export function LoginPage() {
  const { session, isReady } = useSession();
  const { signIn, signUp, error, isPending, isSupabaseConfigured } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  if (!isReady) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-stone-100 px-4 dark:bg-stone-950">
        <Spinner />
      </main>
    );
  }
  if (session) {
    return <Navigate to={routes.home} replace />;
  }

  function submit(mode: 'in' | 'up') {
    if (mode === 'in') {
      void signIn(email, password);
      return;
    }
    void signUp(email, password);
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-stone-100 px-4 py-16 dark:bg-stone-950 dark:text-stone-100">
      <div className="w-full max-w-md rounded-2xl border border-stone-200 bg-white p-8 shadow-sm dark:border-stone-800 dark:bg-stone-900">
        <h1 className="text-2xl font-semibold tracking-tight">Caderno</h1>
        <p className="mt-2 text-sm leading-6 text-stone-500 dark:text-stone-400">
          Entre para anotar o que você estudou.
        </p>
        {!isSupabaseConfigured && (
          <p className="mt-4 rounded-xl border border-amber-300 bg-amber-50 p-3 text-sm leading-6 text-amber-950 dark:border-amber-700 dark:bg-amber-400/10 dark:text-amber-100">
            Copie <code>.env.example</code> para <code>.env</code> e preencha a URL e a anon key do seu projeto.
            Reinicie o <code>npm run dev</code>.
          </p>
        )}
        <form
          className="mt-6 space-y-4"
          onSubmit={(event) => {
            event.preventDefault();
            submit('in');
          }}
        >
          <label className="block text-sm font-medium">
            E-mail
            <input
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className={field}
            />
          </label>
          <label className="block text-sm font-medium">
            Senha
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className={field}
            />
          </label>
          {error && <p className="text-sm text-red-700 dark:text-red-300">{error}</p>}
          <div className="flex flex-col gap-2 pt-2 sm:flex-row">
            <button
              type="submit"
              disabled={isPending}
              className="rounded-xl bg-stone-900 px-3.5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-stone-700 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-white"
            >
              {isPending ? 'Salvando…' : 'Entrar'}
            </button>
            <button
              type="button"
              disabled={isPending}
              onClick={() => submit('up')}
              className="rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm font-medium transition hover:bg-stone-100 disabled:cursor-not-allowed disabled:opacity-50 dark:border-stone-700 dark:hover:bg-stone-800"
            >
              Criar conta
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
