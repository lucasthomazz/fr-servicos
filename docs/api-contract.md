# API Contract

This document defines the shared contract between `apps/web` and `apps/api`.

## Ownership

- Codex owns the frontend implementation in `apps/web`.
- Claude owns the backend implementation in `apps/api`.
- Shared contracts live in `packages/shared`, `packages/types`, and `docs`.

## Conventions

- Transport: HTTP JSON.
- Base path: `/api/v1`.
- Dates: `YYYY-MM-DD`.
- Date-times: ISO-8601.
- Money: integer cents in `amountCents`.
- Identifiers: string IDs.
- Pagination: `page` and `pageSize` query parameters.

## Resources

### Health

```http
GET /api/v1/health
```

### Finance Summary

```http
GET /api/v1/finance/summary?startDate=YYYY-MM-DD&endDate=YYYY-MM-DD
```

### Transactions

```http
GET /api/v1/transactions?query=&type=&categoryId=&startDate=&endDate=&page=&pageSize=
POST /api/v1/transactions
PATCH /api/v1/transactions/:id
DELETE /api/v1/transactions/:id
```

### Categories

```http
GET /api/v1/categories
POST /api/v1/categories
PATCH /api/v1/categories/:id
DELETE /api/v1/categories/:id
```

## Models

### Transaction

```json
{
  "id": "string",
  "description": "string",
  "amountCents": 12345,
  "type": "income",
  "categoryId": "string",
  "date": "2026-07-09",
  "notes": null,
  "createdAt": "2026-07-09T00:00:00.000Z",
  "updatedAt": "2026-07-09T00:00:00.000Z"
}
```

### Category

```json
{
  "id": "string",
  "name": "string",
  "type": "expense",
  "color": "#0f172a",
  "createdAt": "2026-07-09T00:00:00.000Z",
  "updatedAt": "2026-07-09T00:00:00.000Z"
}
```

## Error Shape

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Human readable message",
    "fields": {
      "description": "Required"
    }
  }
}
```
