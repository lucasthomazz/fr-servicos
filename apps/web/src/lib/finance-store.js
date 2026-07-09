import { ERROR_CODES } from "@finance/shared";
import { todayISO } from "@/lib/finance-utils";

const STORAGE_KEY = "finance-system-web-mock-v1";

function nowISO() {
  return new Date().toISOString();
}

const timestamp = "2026-07-09T00:00:00.000Z";

const seedState = {
  categories: [
    { id: "cat-salary", name: "Salario", type: "income", color: "#16a34a", createdAt: timestamp, updatedAt: timestamp },
    { id: "cat-freela", name: "Freelance", type: "income", color: "#0ea5e9", createdAt: timestamp, updatedAt: timestamp },
    { id: "cat-home", name: "Moradia", type: "expense", color: "#f97316", createdAt: timestamp, updatedAt: timestamp },
    { id: "cat-market", name: "Mercado", type: "expense", color: "#dc2626", createdAt: timestamp, updatedAt: timestamp },
    { id: "cat-transport", name: "Transporte", type: "expense", color: "#7c3aed", createdAt: timestamp, updatedAt: timestamp },
    { id: "cat-leisure", name: "Lazer", type: "expense", color: "#ca8a04", createdAt: timestamp, updatedAt: timestamp },
  ],
  transactions: [
    {
      id: "txn-1",
      description: "Salario mensal",
      amountCents: 720000,
      type: "income",
      categoryId: "cat-salary",
      date: todayISO(),
      notes: "Pagamento principal",
      createdAt: timestamp,
      updatedAt: timestamp,
    },
    {
      id: "txn-2",
      description: "Projeto landing page",
      amountCents: 185000,
      type: "income",
      categoryId: "cat-freela",
      date: "2026-07-05",
      notes: "",
      createdAt: timestamp,
      updatedAt: timestamp,
    },
    {
      id: "txn-3",
      description: "Aluguel",
      amountCents: 260000,
      type: "expense",
      categoryId: "cat-home",
      date: "2026-07-03",
      notes: "Vencimento dia 5",
      createdAt: timestamp,
      updatedAt: timestamp,
    },
    {
      id: "txn-4",
      description: "Compras da semana",
      amountCents: 43675,
      type: "expense",
      categoryId: "cat-market",
      date: "2026-07-07",
      notes: "",
      createdAt: timestamp,
      updatedAt: timestamp,
    },
    {
      id: "txn-5",
      description: "Metro e apps",
      amountCents: 12840,
      type: "expense",
      categoryId: "cat-transport",
      date: "2026-07-06",
      notes: "",
      createdAt: timestamp,
      updatedAt: timestamp,
    },
  ],
};

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function delay(ms = 350) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function createId(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function createError(message, code = ERROR_CODES.internal, fields) {
  const error = new Error(message);
  error.payload = { error: { code, message, fields } };
  return error;
}

function readState() {
  if (typeof window === "undefined") return clone(seedState);

  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seedState));
    return clone(seedState);
  }

  try {
    return JSON.parse(stored);
  } catch {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seedState));
    return clone(seedState);
  }
}

function writeState(nextState) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
  return clone(nextState);
}

function maybeFail(options) {
  if (options?.fail) {
    throw createError("Nao foi possivel carregar os dados locais.", ERROR_CODES.internal);
  }
}

export async function getFinanceSnapshot(options = {}) {
  await delay();
  maybeFail(options);
  return readState();
}

export async function resetFinanceState() {
  await delay(220);
  return writeState(seedState);
}

export async function createTransaction(input) {
  await delay(260);
  const state = readState();
  const dateTime = nowISO();
  const transaction = {
    id: createId("txn"),
    description: input.description.trim(),
    amountCents: Number(input.amountCents),
    type: input.type,
    categoryId: input.categoryId,
    date: input.date,
    notes: input.notes?.trim() || "",
    createdAt: dateTime,
    updatedAt: dateTime,
  };

  return writeState({
    ...state,
    transactions: [transaction, ...state.transactions],
  });
}

export async function updateTransaction(id, input) {
  await delay(260);
  const state = readState();
  const found = state.transactions.some((transaction) => transaction.id === id);

  if (!found) {
    throw createError("Lancamento nao encontrado.", ERROR_CODES.notFound);
  }

  return writeState({
    ...state,
    transactions: state.transactions.map((transaction) =>
      transaction.id === id
        ? {
            ...transaction,
            description: input.description.trim(),
            amountCents: Number(input.amountCents),
            type: input.type,
            categoryId: input.categoryId,
            date: input.date,
            notes: input.notes?.trim() || "",
            updatedAt: nowISO(),
          }
        : transaction,
    ),
  });
}

export async function deleteTransaction(id) {
  await delay(220);
  const state = readState();
  return writeState({
    ...state,
    transactions: state.transactions.filter((transaction) => transaction.id !== id),
  });
}

export async function createCategory(input) {
  await delay(240);
  const state = readState();
  const dateTime = nowISO();
  const category = {
    id: createId("cat"),
    name: input.name.trim(),
    type: input.type,
    color: input.color,
    createdAt: dateTime,
    updatedAt: dateTime,
  };

  return writeState({
    ...state,
    categories: [...state.categories, category],
  });
}

export async function updateCategory(id, input) {
  await delay(240);
  const state = readState();
  const found = state.categories.some((category) => category.id === id);

  if (!found) {
    throw createError("Categoria nao encontrada.", ERROR_CODES.notFound);
  }

  return writeState({
    ...state,
    categories: state.categories.map((category) =>
      category.id === id
        ? {
            ...category,
            name: input.name.trim(),
            type: input.type,
            color: input.color,
            updatedAt: nowISO(),
          }
        : category,
    ),
  });
}

export async function deleteCategory(id) {
  await delay(240);
  const state = readState();
  const isInUse = state.transactions.some((transaction) => transaction.categoryId === id);

  if (isInUse) {
    throw createError("Categoria em uso por lancamentos.", ERROR_CODES.conflict);
  }

  return writeState({
    ...state,
    categories: state.categories.filter((category) => category.id !== id),
  });
}
