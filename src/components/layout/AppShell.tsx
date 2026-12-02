import { Link, Outlet } from 'react-router-dom';
import { routes } from '@/consts/routes';
import { useAuth } from '@/hooks/useAuth';
import { ThemeSync } from './ThemeSync';

const navClass =
  'rounded-lg px-2.5 py-1.5 text-sm text-stone-600 transition hover:bg-stone-200/70 hover:text-stone-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700 dark:text-stone-300 dark:hover:bg-stone-800 dark:hover:text-stone-50 dark:focus-visible:outline-amber-400';

export function AppShell() {
  const { signOut } = useAuth();

  return (
    <div className="min-h-screen bg-stone-100 text-stone-900 dark:bg-stone-950 dark:text-stone-100">
      <ThemeSync />
      <header className="sticky top-0 z-20 border-b border-stone-200/80 bg-stone-50/90 backdrop-blur dark:border-stone-800 dark:bg-stone-950/90">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 py-3">
          <Link to={routes.home} className="text-base font-semibold tracking-tight">
            Caderno
          </Link>
          <nav className="flex items-center gap-1">
            <Link to={routes.home} className={navClass}>
              Cadernos
            </Link>
            <Link to={routes.settings} className={navClass}>
              Ajustes
            </Link>
            <button type="button" onClick={() => signOut()} className={navClass}>
              Sair
            </button>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-4 py-8 sm:py-10">
        <Outlet />
      </main>
    </div>
  );
}
