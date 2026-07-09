import { TRANSACTION_TYPES } from "@finance/types";

export const TYPE_LABELS = {
  income: "Entrada",
  expense: "Saida",
};

export const TYPE_OPTIONS = TRANSACTION_TYPES.map((type) => ({
  value: type,
  label: TYPE_LABELS[type],
}));

export const DEFAULT_FILTERS = {
  query: "",
  type: "all",
  categoryId: "all",
  startDate: "",
  endDate: "",
};

export function formatCurrencyFromCents(amountCents) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(Number(amountCents || 0) / 100);
}

export function formatDate(value) {
  if (!value) return "-";
  return new Intl.DateTimeFormat("pt-BR", { timeZone: "UTC" }).format(new Date(`${value}T00:00:00Z`));
}

export function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

export function monthStartISO() {
  const now = new Date();
  return new Date(Date.UTC(now.getFullYear(), now.getMonth(), 1)).toISOString().slice(0, 10);
}

export function amountToCents(value) {
  const normalized = String(value || "0").replace(",", ".");
  return Math.round(Number(normalized) * 100);
}

export function centsToInputValue(amountCents) {
  return (Number(amountCents || 0) / 100).toFixed(2);
}

export function getCategory(categories, categoryId) {
  return (
    categories.find((category) => category.id === categoryId) || {
      id: "uncategorized",
      name: "Sem categoria",
      type: "expense",
      color: "#64748b",
    }
  );
}

export function applyTransactionFilters(transactions, filters) {
  const query = filters.query.trim().toLowerCase();

  return transactions.filter((transaction) => {
    const matchesQuery =
      !query ||
      transaction.description.toLowerCase().includes(query) ||
      (transaction.notes || "").toLowerCase().includes(query);
    const matchesType = filters.type === "all" || transaction.type === filters.type;
    const matchesCategory = filters.categoryId === "all" || transaction.categoryId === filters.categoryId;
    const matchesStart = !filters.startDate || transaction.date >= filters.startDate;
    const matchesEnd = !filters.endDate || transaction.date <= filters.endDate;

    return matchesQuery && matchesType && matchesCategory && matchesStart && matchesEnd;
  });
}

export function calculateSummary(transactions) {
  const incomeCents = transactions
    .filter((transaction) => transaction.type === "income")
    .reduce((sum, transaction) => sum + Number(transaction.amountCents), 0);
  const expenseCents = transactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((sum, transaction) => sum + Number(transaction.amountCents), 0);

  return {
    incomeCents,
    expenseCents,
    balanceCents: incomeCents - expenseCents,
    count: transactions.length,
  };
}

export function sortTransactionsByDate(transactions) {
  return [...transactions].sort((a, b) => {
    const byDate = b.date.localeCompare(a.date);
    return byDate || b.createdAt.localeCompare(a.createdAt);
  });
}
