import { FaFilter, FaSearch } from 'react-icons/fa';

export default function DataToolbar({ search, setSearch, filter, setFilter, filters = ['All'], children }) {
  return (
    <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-1 flex-col gap-3 sm:flex-row">
        <label className="relative flex-1">
          <FaSearch className="pointer-events-none absolute left-3 top-3.5 text-slate-500" />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search"
            className="field pl-10"
          />
        </label>
        <label className="relative min-w-48">
          <FaFilter className="pointer-events-none absolute left-3 top-3.5 text-slate-500" />
          <select value={filter} onChange={(event) => setFilter(event.target.value)} className="field pl-10">
            {filters.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
      </div>
      {children}
    </div>
  );
}
