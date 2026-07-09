import { AlertTriangle, Inbox, Loader2, RotateCcw } from "lucide-react";

export function LoadingState({ label = "Carregando dados" }) {
  return (
    <div className="panel flex min-h-48 items-center justify-center p-6 text-center">
      <div className="flex flex-col items-center gap-3 text-slate-600">
        <Loader2 className="h-6 w-6 animate-spin" aria-hidden="true" />
        <p className="text-sm font-medium">{label}</p>
      </div>
    </div>
  );
}

export function EmptyState({ title, description, action }) {
  return (
    <div className="panel flex min-h-48 items-center justify-center p-6 text-center">
      <div className="flex max-w-sm flex-col items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
          <Inbox className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <p className="font-semibold text-slate-950">{title}</p>
          {description ? <p className="mt-1 text-sm leading-6 text-slate-500">{description}</p> : null}
        </div>
        {action}
      </div>
    </div>
  );
}

export function ErrorState({ title = "Algo saiu errado", description, onRetry }) {
  return (
    <div className="panel border-rose-200 bg-rose-50 p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-rose-700">
            <AlertTriangle className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="font-semibold text-rose-950">{title}</p>
            <p className="mt-1 text-sm leading-6 text-rose-800">
              {description || "Tente novamente para recarregar os dados."}
            </p>
          </div>
        </div>
        {onRetry ? (
          <button type="button" className="btn border-rose-200 bg-white text-rose-800 hover:bg-rose-100" onClick={onRetry}>
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Tentar novamente
          </button>
        ) : null}
      </div>
    </div>
  );
}
