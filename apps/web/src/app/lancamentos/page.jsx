"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AlertTriangle, Plus } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { ErrorState, LoadingState } from "@/components/Feedback";
import { FiltersBar } from "@/components/FiltersBar";
import { TransactionForm } from "@/components/TransactionForm";
import { TransactionsList } from "@/components/TransactionsList";
import {
  DEFAULT_FILTERS,
  applyTransactionFilters,
  calculateSummary,
  formatCurrencyFromCents,
  monthStartISO,
  sortTransactionsByDate,
  todayISO,
} from "@/lib/finance-utils";
import {
  createTransaction,
  deleteTransaction,
  getFinanceSnapshot,
  updateTransaction,
} from "@/lib/finance-store";

const initialFilters = {
  ...DEFAULT_FILTERS,
  startDate: monthStartISO(),
  endDate: todayISO(),
};

export default function TransactionsPage() {
  const [state, setState] = useState({ transactions: [], categories: [] });
  const [filters, setFilters] = useState(initialFilters);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [simulateError, setSimulateError] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const snapshot = await getFinanceSnapshot({ fail: simulateError });
      setState(snapshot);
    } catch (loadError) {
      setError(loadError.payload?.error?.message || loadError.message);
    } finally {
      setLoading(false);
    }
  }, [simulateError]);

  useEffect(() => {
    load();
  }, [load]);

  const filteredTransactions = useMemo(
    () => applyTransactionFilters(sortTransactionsByDate(state.transactions), filters),
    [filters, state.transactions],
  );
  const summary = useMemo(() => calculateSummary(filteredTransactions), [filteredTransactions]);

  async function refreshAfterAction(action) {
    setSubmitting(true);
    setError("");
    try {
      const snapshot = await action();
      setState(snapshot);
      setFormOpen(false);
      setEditing(null);
    } catch (actionError) {
      setError(actionError.payload?.error?.message || actionError.message);
    } finally {
      setSubmitting(false);
    }
  }

  function openNewForm() {
    setEditing(null);
    setFormOpen(true);
  }

  function openEditForm(transaction) {
    setEditing(transaction);
    setFormOpen(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleDeleteTransaction(transaction) {
    const confirmed = window.confirm(`Excluir o lancamento "${transaction.description}"?`);
    if (!confirmed) return;
    refreshAfterAction(() => deleteTransaction(transaction.id));
  }

  const actions = (
    <>
      <button type="button" className="btn btn-secondary" onClick={() => setSimulateError((current) => !current)}>
        <AlertTriangle className="h-4 w-4" aria-hidden="true" />
        {simulateError ? "Erro ativo" : "Simular erro"}
      </button>
      <button type="button" className="btn btn-primary" onClick={openNewForm}>
        <Plus className="h-4 w-4" aria-hidden="true" />
        Novo lancamento
      </button>
    </>
  );

  return (
    <AppShell title="Lancamentos" subtitle="Crie, edite, exclua e filtre movimentacoes financeiras locais." actions={actions}>
      {error ? <ErrorState description={error} onRetry={load} /> : null}

      <section className="grid gap-3 sm:grid-cols-3" aria-label="Resumo filtrado">
        <div className="panel p-4">
          <p className="text-sm font-medium text-slate-500">Resultado</p>
          <p className="mt-2 text-2xl font-semibold text-slate-950">{filteredTransactions.length}</p>
        </div>
        <div className="panel p-4">
          <p className="text-sm font-medium text-slate-500">Entradas filtradas</p>
          <p className="mt-2 text-2xl font-semibold text-emerald-700">{formatCurrencyFromCents(summary.incomeCents)}</p>
        </div>
        <div className="panel p-4">
          <p className="text-sm font-medium text-slate-500">Saidas filtradas</p>
          <p className="mt-2 text-2xl font-semibold text-rose-700">{formatCurrencyFromCents(summary.expenseCents)}</p>
        </div>
      </section>

      <FiltersBar filters={filters} categories={state.categories} onChange={setFilters} onClear={() => setFilters(initialFilters)} />

      {loading ? (
        <LoadingState />
      ) : (
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_400px]">
          <TransactionsList
            transactions={filteredTransactions}
            categories={state.categories}
            onEdit={openEditForm}
            onDelete={handleDeleteTransaction}
            emptyAction={
              <button type="button" className="btn btn-primary" onClick={openNewForm}>
                <Plus className="h-4 w-4" aria-hidden="true" />
                Criar lancamento
              </button>
            }
          />
          {formOpen ? (
            <TransactionForm
              categories={state.categories}
              initialValue={editing}
              submitting={submitting}
              onCancel={() => {
                setFormOpen(false);
                setEditing(null);
              }}
              onSubmit={(payload) =>
                refreshAfterAction(() =>
                  editing ? updateTransaction(editing.id, payload) : createTransaction(payload),
                )
              }
            />
          ) : (
            <aside className="panel flex min-h-48 items-center justify-center p-5 text-center">
              <div>
                <p className="font-semibold text-slate-950">Nenhum lancamento selecionado</p>
                <button type="button" className="btn btn-primary mt-4" onClick={openNewForm}>
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  Novo lancamento
                </button>
              </div>
            </aside>
          )}
        </div>
      )}
    </AppShell>
  );
}
