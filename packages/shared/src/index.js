export const APP_NAME = "Finance System";

export const API_VERSION = "v1";

export const API_BASE_PATH = `/api/${API_VERSION}`;

export const RESOURCE_PATHS = {
  health: "/health",
  summary: "/finance/summary",
  transactions: "/transactions",
  categories: "/categories",
};

export const ERROR_CODES = {
  validation: "VALIDATION_ERROR",
  notFound: "NOT_FOUND",
  conflict: "CONFLICT",
  internal: "INTERNAL_ERROR",
};
