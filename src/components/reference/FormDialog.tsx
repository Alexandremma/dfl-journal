import { FormEvent, useEffect, useId, useRef } from 'react';

type FormDialogProps = {
  open: boolean;
  title: string;
  fieldLabel: string;
  value: string;
  onChange: (value: string) => void;
  onClose: () => void;
  hint: string;
  extraLabel?: string;
  extraValue?: string;
  onExtraChange?: (value: string) => void;
};

// Referência visual. Fechar não grava: o service entra na tarefa do aluno.
export function FormDialog({
  open,
  title,
  fieldLabel,
  value,
  onChange,
  onClose,
  hint,
  extraLabel,
  extraValue = '',
  onExtraChange,
}: FormDialogProps) {
  const titleId = useId();
  const fieldRef = useRef<HTMLInputElement>(null);
  const empty = value.trim() === '';

  useEffect(() => {
    if (!open) return;
    fieldRef.current?.focus();
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  function submit(event: FormEvent) {
    event.preventDefault();
    if (empty) return;
    onClose();
  }

  return (
    <div className="fixed inset-0 z-40 flex items-end justify-center p-4 sm:items-center" role="presentation">
      <button
        type="button"
        aria-label="Fechar"
        className="absolute inset-0 bg-stone-950/40"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative w-full max-w-md rounded-2xl border border-stone-200 bg-white p-6 shadow-xl dark:border-stone-800 dark:bg-stone-900"
      >
        <h2 id={titleId} className="text-lg font-semibold tracking-tight">
          {title}
        </h2>
        <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">{hint}</p>
        <form className="mt-5 space-y-4" onSubmit={submit}>
          <label className="block text-sm font-medium">
            {fieldLabel}
            <input
              ref={fieldRef}
              value={value}
              onChange={(event) => onChange(event.target.value)}
              className="mt-1.5 w-full rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-amber-700 focus:ring-4 focus:ring-amber-700/15 dark:border-stone-700 dark:bg-stone-950 dark:focus:border-amber-400 dark:focus:ring-amber-400/15"
            />
            {empty && <span className="mt-1.5 block text-sm font-normal text-red-700">Informe o título.</span>}
          </label>
          {extraLabel && onExtraChange && (
            <label className="block text-sm font-medium">
              {extraLabel}
              <textarea
                value={extraValue}
                rows={4}
                onChange={(event) => onExtraChange(event.target.value)}
                className="mt-1.5 w-full resize-y rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-amber-700 focus:ring-4 focus:ring-amber-700/15 dark:border-stone-700 dark:bg-stone-950 dark:focus:border-amber-400"
              />
            </label>
          )}
          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-stone-300 px-3.5 py-2 text-sm font-medium transition hover:bg-stone-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900 dark:border-stone-700 dark:hover:bg-stone-800 dark:focus-visible:outline-stone-100"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={empty}
              className="rounded-xl bg-stone-900 px-3.5 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-stone-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-white"
            >
              Salvar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
