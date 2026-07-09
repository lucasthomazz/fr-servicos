"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { CategoryManager } from "@/components/CategoryManager";
import { ErrorState, LoadingState } from "@/components/Feedback";
import {
  createCategory,
  deleteCategory,
  getFinanceSnapshot,
  resetFinanceState,
  updateCategory,
} from "@/lib/finance-store";

export default function CategoriesPage() {
  const [state, setState] = useState({ transactions: [], categories: [] });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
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

  const transactionCountByCategory = useMemo(() => {
    return state.transactions.reduce((accumulator, transaction) => {
      accumulator[transaction.categoryId] = (accumulator[transaction.categoryId] || 0) + 1;
      return accumulator;
    }, {});
  }, [state.transactions]);

  async function refreshAfterAction(action) {
    setSubmitting(true);
    setError("");
    try {
      const snapshot = await action();
      setState(snapshot);
    } catch (actionError) {
      setError(actionError.payload?.error?.message || actionError.message);
    } finally {
      setSubmitting(false);
    }
  }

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

  function handleDeleteCategory(category) {
    const confirmed = window.confirm(`Excluir a categoria "${category.name}"?`);
    if (!confirmed) return;
    refreshAfterAction(() => deleteCategory(category.id));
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
    </>
  );

  return (
    <AppShell title="Categorias" subtitle="Gerencie classificacoes para entradas e saidas." actions={actions}>
      {error ? <ErrorState description={error} onRetry={load} /> : null}
      {loading ? (
        <LoadingState />
      ) : (
        <CategoryManager
          categories={state.categories}
          transactionCountByCategory={transactionCountByCategory}
          submitting={submitting}
          onCreate={(payload) => refreshAfterAction(() => createCategory(payload))}
          onUpdate={(id, payload) => refreshAfterAction(() => updateCategory(id, payload))}
          onDelete={handleDeleteCategory}
        />
      )}
    </AppShell>
  );
}
