"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, X } from "lucide-react";
import { amountToCents, centsToInputValue, todayISO, TYPE_OPTIONS } from "@/lib/finance-utils";

const emptyForm = {
  description: "",
  amount: "",
  type: "expense",
  categoryId: "",
  date: todayISO(),
  notes: "",
};

function validate(values, categories) {
  const errors = {};
  const amountCents = amountToCents(values.amount);

  if (!values.description.trim()) errors.description = "Informe uma descricao.";
  if (!values.amount || amountCents <= 0) errors.amount = "Informe um valor maior que zero.";
  if (!values.date) errors.date = "Informe a data.";
  if (!values.categoryId) errors.categoryId = "Selecione uma categoria.";
  if (!categories.some((category) => category.id === values.categoryId)) {
    errors.categoryId = "Selecione uma categoria valida.";
  }

  return errors;
}

export function TransactionForm({ categories, initialValue, onSubmit, onCancel, submitting }) {
  const [values, setValues] = useState(emptyForm);
  const [errors, setErrors] = useState({});

  const filteredCategories = useMemo(
    () => categories.filter((category) => category.type === values.type),
    [categories, values.type],
  );

  useEffect(() => {
    if (initialValue) {
      setValues({
        description: initialValue.description,
        amount: centsToInputValue(initialValue.amountCents),
        type: initialValue.type,
        categoryId: initialValue.categoryId,
        date: initialValue.date,
        notes: initialValue.notes || "",
      });
    } else {
      const firstExpense = categories.find((category) => category.type === "expense");
      setValues({ ...emptyForm, date: todayISO(), categoryId: firstExpense?.id || categories[0]?.id || "" });
    }
    setErrors({});
  }, [initialValue, categories]);

  useEffect(() => {
    if (filteredCategories.length && !filteredCategories.some((category) => category.id === values.categoryId)) {
      setValues((current) => ({ ...current, categoryId: filteredCategories[0].id }));
    }
  }, [filteredCategories, values.categoryId]);

  function updateField(field, value) {
    setValues((current) => ({ ...current, [field]: value }));
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate(values, categories);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    await onSubmit({
      description: values.description,
      amountCents: amountToCents(values.amount),
      type: values.type,
      categoryId: values.categoryId,
      date: values.date,
      notes: values.notes,
    });
  }

  return (
    <form className="panel p-4" onSubmit={handleSubmit} noValidate>
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-slate-950">
          {initialValue ? "Editar lancamento" : "Novo lancamento"}
        </h2>
      </div>

      <div className="grid gap-4">
        <label>
          <span className="label">Descricao</span>
          <input
            className="input mt-1"
            value={values.description}
            onChange={(event) => updateField("description", event.target.value)}
            aria-invalid={Boolean(errors.description)}
            aria-describedby={errors.description ? "description-error" : undefined}
          />
          {errors.description ? (
            <span id="description-error" className="mt-1 block text-sm text-rose-700">
              {errors.description}
            </span>
          ) : null}
        </label>

        <div className="grid gap-4 sm:grid-cols-2">
          <label>
            <span className="label">Valor</span>
            <input
              className="input mt-1"
              type="number"
              min="0"
              step="0.01"
              value={values.amount}
              onChange={(event) => updateField("amount", event.target.value)}
              aria-invalid={Boolean(errors.amount)}
              aria-describedby={errors.amount ? "amount-error" : undefined}
            />
            {errors.amount ? (
              <span id="amount-error" className="mt-1 block text-sm text-rose-700">
                {errors.amount}
              </span>
            ) : null}
          </label>

          <label>
            <span className="label">Data</span>
            <input
              className="input mt-1"
              type="date"
              value={values.date}
              onChange={(event) => updateField("date", event.target.value)}
              aria-invalid={Boolean(errors.date)}
              aria-describedby={errors.date ? "date-error" : undefined}
            />
            {errors.date ? (
              <span id="date-error" className="mt-1 block text-sm text-rose-700">
                {errors.date}
              </span>
            ) : null}
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label>
            <span className="label">Tipo</span>
            <select className="input mt-1" value={values.type} onChange={(event) => updateField("type", event.target.value)}>
              {TYPE_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <label>
            <span className="label">Categoria</span>
            <select
              className="input mt-1"
              value={values.categoryId}
              onChange={(event) => updateField("categoryId", event.target.value)}
              disabled={!filteredCategories.length}
              aria-invalid={Boolean(errors.categoryId)}
              aria-describedby={errors.categoryId ? "category-error" : undefined}
            >
              {filteredCategories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
            {errors.categoryId ? (
              <span id="category-error" className="mt-1 block text-sm text-rose-700">
                {errors.categoryId}
              </span>
            ) : null}
          </label>
        </div>

        <label>
          <span className="label">Observacao</span>
          <textarea
            className="input mt-1 min-h-24 resize-y"
            value={values.notes}
            onChange={(event) => updateField("notes", event.target.value)}
          />
        </label>
      </div>

      <div className="mt-5 grid gap-2 sm:grid-cols-2">
        <button type="submit" className="btn btn-primary" disabled={submitting || !categories.length}>
          <Check className="h-4 w-4" aria-hidden="true" />
          {submitting ? "Salvando" : initialValue ? "Salvar alteracoes" : "Criar lancamento"}
        </button>
        <button type="button" className="btn btn-secondary" onClick={onCancel} disabled={submitting}>
          <X className="h-4 w-4" aria-hidden="true" />
          Cancelar
        </button>
      </div>
    </form>
  );
}
