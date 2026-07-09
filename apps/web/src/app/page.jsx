"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AlertTriangle, ArrowDownCircle, ArrowUpCircle, Plus, RefreshCw, Wallet } from "lucide-react";
import { CONTRACT_VERSION } from "@finance/types";
import { AppShell } from "@/components/AppShell";
import { EmptyState, ErrorState, LoadingState } from "@/components/Feedback";
import { KpiCard } from "@/components/KpiCard";
import { TransactionsList } from "@/components/TransactionsList";
import { getFinanceSnapshot, resetFinanceState } from "@/lib/finance-store";
import { calculateSummary, formatCurrencyFromCents, getCategory, sortTransactionsByDate } from "@/lib/finance-utils";

export default function DashboardPage() {
  const [state, setState] = useState({ transactions: [], categories: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [simulateError, setSimulateError] = useState(false);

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

  const summary = useMemo(() => calculateSummary(state.transactions), [state.transactions]);
  const recentTransactions = useMemo(() => sortTransactionsByDate(state.transactions).slice(0, 5), [state.transactions]);
  const expenseByCategory = useMemo(() => {
    const totals = new Map();
    state.transactions
      .filter((transaction) => transaction.type === "expense")
      .forEach((transaction) => {
        totals.set(transaction.categoryId, (totals.get(transaction.categoryId) || 0) + Number(transaction.amountCents));
      });

    return [...totals.entries()]
      .map(([categoryId, amountCents]) => ({ category: getCategory(state.categories, categoryId), amountCents }))
      .sort((a, b) => b.amountCents - a.amountCents)
      .slice(0, 4);
  }, [state.categories, state.transactions]);

  async function handleReset() {
    setLoading(true);
    setError("");
    try {
      const snapshot = await resetFinanceState();
      setState(snapshot);
      setSimulateError(false);
    } catch (resetError) {
      setError(resetError.payload?.error?.message || resetError.message);
    } finally {
      setLoading(false);
    }
  }

  const actions = (
    <>
      <button type="button" className="btn btn-secondary" onClick={() => setSimulateError((current) => !current)}>
        <AlertTriangle className="h-4 w-4" aria-hidden="true" />
        {simulateError ? "Erro ativo" : "Simular erro"}
      </button>
      <button type="button" className="btn btn-secondary" onClick={handleReset}>
        <RefreshCw className="h-4 w-4" aria-hidden="true" />
        Restaurar dados
      </button>
      <Link href="/lancamentos" className="btn btn-primary">
        <Plus className="h-4 w-4" aria-hidden="true" />
        Novo lancamento
      </Link>
    </>
  );

  return (
    <AppShell title="Dashboard" subtitle={`Resumo financeiro local. Contrato ${CONTRACT_VERSION}.`} actions={actions}>
      {error ? <ErrorState description={error} onRetry={load} /> : null}

      <section className="grid gap-4 md:grid-cols-3">
        <KpiCard
          title="Saldo"
          value={formatCurrencyFromCents(summary.balanceCents)}
          helper={`${summary.count} lancamentos cadastrados`}
          icon={Wallet}
          tone="slate"
          loading={loading}
        />
        <KpiCard
          title="Entradas"
          value={formatCurrencyFromCents(summary.incomeCents)}
          helper="Receitas no periodo"
          icon={ArrowUpCircle}
          tone="green"
          loading={loading}
        />
        <KpiCard
          title="Saidas"
          value={formatCurrencyFromCents(summary.expenseCents)}
          helper="Despesas no periodo"
          icon={ArrowDownCircle}
          tone="red"
          loading={loading}
        />
      </section>

      {loading ? (
        <LoadingState />
      ) : !state.transactions.length && !error ? (
        <EmptyState
          title="Sem movimentacao"
          description="Crie o primeiro lancamento para ver o resumo financeiro."
          action={
            <Link href="/lancamentos" className="btn btn-primary">
              <Plus className="h-4 w-4" aria-hidden="true" />
              Criar lancamento
            </Link>
          }
        />
      ) : (
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-lg font-semibold text-slate-950">Ultimos lancamentos</h2>
              <Link href="/lancamentos" className="text-sm font-medium text-blue-700 hover:text-blue-900">
                Ver todos
              </Link>
            </div>
            <TransactionsList transactions={recentTransactions} categories={state.categories} emptyAction={null} readOnly />
          </div>

          <aside className="panel p-4">
            <h2 className="text-lg font-semibold text-slate-950">Maiores saidas</h2>
            <div className="mt-4 space-y-4">
              {expenseByCategory.length ? (
                expenseByCategory.map(({ category, amountCents }) => {
                  const percent = summary.expenseCents ? Math.round((amountCents / summary.expenseCents) * 100) : 0;
                  return (
                    <div key={category.id}>
                      <div className="mb-2 flex items-center justify-between gap-3 text-sm">
                        <span className="inline-flex min-w-0 items-center gap-2 font-medium text-slate-700">
                          <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: category.color }} />
                          <span className="truncate">{category.name}</span>
                        </span>
                        <span className="shrink-0 font-semibold text-slate-950">{formatCurrencyFromCents(amountCents)}</span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-100">
                        <div className="h-2 rounded-full bg-blue-600" style={{ width: `${Math.min(percent, 100)}%` }} />
                      </div>
                    </div>
                  );
                })
              ) : (
                <p className="text-sm leading-6 text-slate-500">Nenhuma saida cadastrada.</p>
              )}
            </div>
          </aside>
        </div>
      )}
    </AppShell>
  );
}
