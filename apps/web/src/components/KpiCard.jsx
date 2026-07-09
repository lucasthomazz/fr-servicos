export function KpiCard({ title, value, helper, icon: Icon, tone = "slate", loading }) {
  const tones = {
    slate: "bg-slate-950 text-white",
    green: "bg-emerald-600 text-white",
    red: "bg-rose-600 text-white",
    blue: "bg-blue-600 text-white",
  };

  return (
    <article className="panel p-4">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-sm font-medium text-slate-500">{title}</p>
          {loading ? (
            <div className="mt-3 h-8 w-36 animate-pulse rounded bg-slate-200" />
          ) : (
            <p className="mt-2 truncate text-2xl font-semibold text-slate-950">{value}</p>
          )}
          {loading ? (
            <div className="mt-3 h-4 w-28 animate-pulse rounded bg-slate-100" />
          ) : (
            <p className="mt-2 text-sm text-slate-500">{helper}</p>
          )}
        </div>
        {Icon ? (
          <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${tones[tone]}`}>
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
        ) : null}
      </div>
    </article>
  );
}
