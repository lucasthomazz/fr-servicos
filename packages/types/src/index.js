export const TRANSACTION_TYPES = ["income", "expense"];

export const CONTRACT_VERSION = "2026-07-09";

export const transactionContract = {
  id: "string",
  description: "string",
  amountCents: "integer",
  type: "income | expense",
  categoryId: "string",
  date: "YYYY-MM-DD",
  notes: "string | null",
  createdAt: "ISO-8601 datetime",
  updatedAt: "ISO-8601 datetime",
};

export const categoryContract = {
  id: "string",
  name: "string",
  type: "income | expense",
  color: "hex color",
  createdAt: "ISO-8601 datetime",
  updatedAt: "ISO-8601 datetime",
};

export const apiErrorContract = {
  error: {
    code: "VALIDATION_ERROR | NOT_FOUND | CONFLICT | INTERNAL_ERROR",
    message: "string",
    fields: "Record<string, string> | undefined",
  },
};
