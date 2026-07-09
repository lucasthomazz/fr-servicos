"use client";

import { useEffect, useState } from "react";
import { Check, Edit3, Plus, Trash2, X } from "lucide-react";
import { TYPE_LABELS, TYPE_OPTIONS } from "@/lib/finance-utils";
import { EmptyState } from "@/components/Feedback";

const colors = ["#16a34a", "#0ea5e9", "#f97316", "#dc2626", "#7c3aed", "#ca8a04", "#0891b2", "#be123c"];

const emptyForm = {
  name: "",
  type: "expense",
  color: colors[0],
};

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Informe o nome.";
  if (!values.type) errors.type = "Selecione o tipo.";
  if (!values.color) errors.color = "Selecione a cor.";
  return errors;
}

export function CategoryManager({ categories, transactionCountByCategory, onCreate, onUpdate, onDelete, submitting }) {
  const [editing, setEditing] = useState(null);
  const [values, setValues] = useState(emptyForm);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editing) {
      setValues({ name: editing.name, type: editing.type, color: editing.color });
    } else {
      setValues(emptyForm);
    }
    setErrors({});
  }, [editing]);

  function updateField(field, value) {
    setValues((current) => ({ ...current, [field]: value }));
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    if (editing) {
      await onUpdate(editing.id, values);
      setEditing(null);
      return;
    }

    await onCreate(values);
    setValues(emptyForm);
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_360px]">
      <section className="panel overflow-hidden" aria-label="Categorias cadastradas">
        {categories.length ? (
          <div className="divide-y divide-slate-100">
            {categories.map((category) => {
              const count = transactionCountByCategory[category.id] || 0;
              return (
                <article key={category.id} className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="h-4 w-4 shrink-0 rounded-full" style={{ backgroundColor: category.color }} />
                    <div className="min-w-0">
                      <h2 className="truncate font-semibold text-slate-950">{category.name}</h2>
                      <p className="mt-1 text-sm text-slate-500">
                        {TYPE_LABELS[category.type]} · {count} lancamento{count === 1 ? "" : "s"}
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 sm:flex">
                    <button type="button" className="btn btn-secondary" onClick={() => setEditing(category)}>
                      <Edit3 className="h-4 w-4" aria-hidden="true" />
                      Editar
                    </button>
                    <button type="button" className="btn btn-danger" onClick={() => onDelete(category)} disabled={submitting}>
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                      Excluir
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <EmptyState
            title="Nenhuma categoria cadastrada"
            description="Crie uma categoria para classificar entradas e saidas."
          />
        )}
      </section>

      <form className="panel p-4" onSubmit={handleSubmit} noValidate>
        <div className="mb-4 flex items-start justify-between gap-3">
          <h2 className="text-lg font-semibold text-slate-950">{editing ? "Editar categoria" : "Nova categoria"}</h2>
          {editing ? (
            <button type="button" className="btn btn-secondary h-9 min-h-9 px-2" onClick={() => setEditing(null)}>
              <X className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only">Cancelar edicao</span>
            </button>
          ) : null}
        </div>

        <div className="grid gap-4">
          <label>
            <span className="label">Nome</span>
            <input
              className="input mt-1"
              value={values.name}
              onChange={(event) => updateField("name", event.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "category-name-error" : undefined}
            />
            {errors.name ? (
              <span id="category-name-error" className="mt-1 block text-sm text-rose-700">
                {errors.name}
              </span>
            ) : null}
          </label>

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

          <fieldset>
            <legend className="label">Cor</legend>
            <div className="mt-2 grid grid-cols-8 gap-2">
              {colors.map((color) => (
                <button
                  key={color}
                  type="button"
                  className={`h-9 rounded-md border-2 ${values.color === color ? "border-slate-950" : "border-transparent"}`}
                  style={{ backgroundColor: color }}
                  onClick={() => updateField("color", color)}
                  aria-label={`Selecionar cor ${color}`}
                />
              ))}
            </div>
          </fieldset>
        </div>

        <button type="submit" className="btn btn-primary mt-5 w-full" disabled={submitting}>
          {editing ? <Check className="h-4 w-4" aria-hidden="true" /> : <Plus className="h-4 w-4" aria-hidden="true" />}
          {submitting ? "Salvando" : editing ? "Salvar categoria" : "Criar categoria"}
        </button>
      </form>
    </div>
  );
}
