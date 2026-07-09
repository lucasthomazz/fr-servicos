import { Edit3, Trash2 } from "lucide-react";
import { EmptyState } from "@/components/Feedback";
import { formatCurrencyFromCents, formatDate, getCategory, TYPE_LABELS } from "@/lib/finance-utils";

function TypeBadge({ type }) {
  const isIncome = type === "income";
  return (
    <span
      className={`inline-flex rounded-md px-2 py-1 text-xs font-semibold ${
        isIncome ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"
      }`}
    >
      {TYPE_LABELS[type]}
    </span>
  );
}

export function TransactionsList({ transactions, categories, onEdit, onDelete, emptyAction, readOnly = false }) {
  if (!transactions.length) {
    return (
      <EmptyState
        title="Nenhum lancamento encontrado"
        description="Ajuste os filtros ou crie um novo lancamento para continuar."
        action={emptyAction}
      />
    );
  }

  return (
    <section className="panel overflow-hidden" aria-label="Lista de lancamentos">
      <div className="hidden overflow-x-auto md:block">
        <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
          <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-normal text-slate-500">
            <tr>
              <th className="px-4 py-3">Descricao</th>
              <th className="px-4 py-3">Categoria</th>
              <th className="px-4 py-3">Tipo</th>
              <th className="px-4 py-3">Data</th>
              <th className="px-4 py-3 text-right">Valor</th>
              {!readOnly ? <th className="px-4 py-3 text-right">Acoes</th> : null}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {transactions.map((transaction) => {
              const category = getCategory(categories, transaction.categoryId);
              const signedAmount = transaction.type === "income" ? transaction.amountCents : -transaction.amountCents;

              return (
                <tr key={transaction.id} className="hover:bg-slate-50">
                  <td className="px-4 py-4">
                    <div className="font-medium text-slate-950">{transaction.description}</div>
                    {transaction.notes ? <div className="mt-1 text-xs text-slate-500">{transaction.notes}</div> : null}
                  </td>
                  <td className="px-4 py-4">
                    <span className="inline-flex items-center gap-2 text-slate-700">
                      <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: category.color }} />
                      {category.name}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <TypeBadge type={transaction.type} />
                  </td>
                  <td className="px-4 py-4 text-slate-600">{formatDate(transaction.date)}</td>
                  <td
                    className={`px-4 py-4 text-right font-semibold ${
                      signedAmount >= 0 ? "text-emerald-700" : "text-rose-700"
                    }`}
                  >
                    {formatCurrencyFromCents(signedAmount)}
                  </td>
                  {!readOnly ? (
                    <td className="px-4 py-4">
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          className="btn btn-secondary h-9 min-h-9 px-2"
                          onClick={() => onEdit(transaction)}
                          aria-label={`Editar ${transaction.description}`}
                        >
                          <Edit3 className="h-4 w-4" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          className="btn btn-danger h-9 min-h-9 px-2"
                          onClick={() => onDelete(transaction)}
                          aria-label={`Excluir ${transaction.description}`}
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </td>
                  ) : null}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="divide-y divide-slate-100 md:hidden">
        {transactions.map((transaction) => {
          const category = getCategory(categories, transaction.categoryId);
          const signedAmount = transaction.type === "income" ? transaction.amountCents : -transaction.amountCents;

          return (
            <article key={transaction.id} className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="truncate font-semibold text-slate-950">{transaction.description}</h3>
                  <p className="mt-1 text-sm text-slate-500">{formatDate(transaction.date)}</p>
                </div>
                <p className={`shrink-0 font-semibold ${signedAmount >= 0 ? "text-emerald-700" : "text-rose-700"}`}>
                  {formatCurrencyFromCents(signedAmount)}
                </p>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <TypeBadge type={transaction.type} />
                <span className="inline-flex items-center gap-2 rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-700">
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: category.color }} />
                  {category.name}
                </span>
              </div>
              {transaction.notes ? <p className="mt-3 text-sm leading-6 text-slate-600">{transaction.notes}</p> : null}
              {!readOnly ? (
                <div className="mt-4 grid grid-cols-2 gap-2">
                  <button type="button" className="btn btn-secondary" onClick={() => onEdit(transaction)}>
                    <Edit3 className="h-4 w-4" aria-hidden="true" />
                    Editar
                  </button>
                  <button type="button" className="btn btn-danger" onClick={() => onDelete(transaction)}>
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                    Excluir
                  </button>
                </div>
              ) : null}
            </article>
          );
        })}
      </div>
    </section>
  );
}
