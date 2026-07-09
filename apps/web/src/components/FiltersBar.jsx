import { Search, SlidersHorizontal, X } from "lucide-react";

export function FiltersBar({ filters, categories, onChange, onClear }) {
  return (
    <section className="panel p-4" aria-labelledby="filters-title">
      <div className="mb-3 flex items-center gap-2 text-slate-950">
        <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
        <h2 id="filters-title" className="text-base font-semibold">
          Filtros
        </h2>
      </div>
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-6">
        <label className="md:col-span-2 xl:col-span-2">
          <span className="label">Busca</span>
          <span className="relative mt-1 block">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              className="input pl-9"
              value={filters.query}
              onChange={(event) => onChange({ ...filters, query: event.target.value })}
              placeholder="Descricao ou observacao"
              aria-label="Buscar lancamentos"
            />
          </span>
        </label>
        <label>
          <span className="label">Tipo</span>
          <select
            className="input mt-1"
            value={filters.type}
            onChange={(event) => onChange({ ...filters, type: event.target.value })}
          >
            <option value="all">Todos</option>
            <option value="income">Entradas</option>
            <option value="expense">Saidas</option>
          </select>
        </label>
        <label>
          <span className="label">Categoria</span>
          <select
            className="input mt-1"
            value={filters.categoryId}
            onChange={(event) => onChange({ ...filters, categoryId: event.target.value })}
          >
            <option value="all">Todas</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span className="label">Inicio</span>
          <input
            className="input mt-1"
            type="date"
            value={filters.startDate}
            onChange={(event) => onChange({ ...filters, startDate: event.target.value })}
          />
        </label>
        <label>
          <span className="label">Fim</span>
          <input
            className="input mt-1"
            type="date"
            value={filters.endDate}
            onChange={(event) => onChange({ ...filters, endDate: event.target.value })}
          />
        </label>
      </div>
      <div className="mt-4 flex justify-end">
        <button type="button" className="btn btn-secondary" onClick={onClear}>
          <X className="h-4 w-4" aria-hidden="true" />
          Limpar filtros
        </button>
      </div>
    </section>
  );
}
