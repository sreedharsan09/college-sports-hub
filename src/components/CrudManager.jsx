import { useEffect, useMemo, useState } from 'react';
import { toast } from 'react-toastify';
import { FaEdit, FaPlus, FaSave, FaTrash } from 'react-icons/fa';
import DataToolbar from './DataToolbar';
import Pagination from './Pagination';
import { createDocument, listCollection, removeDocument, updateDocument } from '../services/firestoreService';

const pageSize = 6;

export default function CrudManager({ collectionName, title, fields, badgeField }) {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(() => Object.fromEntries(fields.map((field) => [field.name, field.defaultValue || ''])));
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [page, setPage] = useState(1);

  useEffect(() => {
    listCollection(collectionName).then(setItems).catch((error) => toast.error(error.message));
  }, [collectionName]);

  const filters = useMemo(() => {
    if (!badgeField) return ['All'];
    return ['All', ...new Set(items.map((item) => item[badgeField]).filter(Boolean))];
  }, [items, badgeField]);

  const filtered = useMemo(() => {
    const query = search.toLowerCase();
    return items.filter((item) => {
      const searchMatch = Object.values(item).join(' ').toLowerCase().includes(query);
      const filterMatch = filter === 'All' || item[badgeField] === filter;
      return searchMatch && filterMatch;
    });
  }, [items, search, filter, badgeField]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const visible = filtered.slice((page - 1) * pageSize, page * pageSize);

  const reset = () => {
    setEditingId(null);
    setForm(Object.fromEntries(fields.map((field) => [field.name, field.defaultValue || ''])));
  };

  const submit = async (event) => {
    event.preventDefault();
    try {
      const saved = editingId
        ? await updateDocument(collectionName, editingId, form)
        : await createDocument(collectionName, form);
      setItems((current) =>
        editingId ? current.map((item) => (item.id === editingId ? { ...item, ...saved } : item)) : [saved, ...current],
      );
      toast.success(editingId ? `${title} updated` : `${title} created`);
      reset();
    } catch (error) {
      toast.error(error.message);
    }
  };

  const edit = (item) => {
    setEditingId(item.id);
    setForm(Object.fromEntries(fields.map((field) => [field.name, item[field.name] || ''])));
  };

  const remove = async (id) => {
    try {
      await removeDocument(collectionName, id);
      setItems((current) => current.filter((item) => item.id !== id));
      toast.success(`${title} deleted`);
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <section className="glass rounded-lg p-4">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-xl font-black text-white">{title}</h2>
        <span className="rounded-full bg-cyan-400/12 px-3 py-1 text-xs font-bold text-cyan-200">{items.length} records</span>
      </div>

      <form onSubmit={submit} className="mb-5 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        {fields.map((field) => (
          <input
            key={field.name}
            type={field.type || 'text'}
            placeholder={field.label}
            value={form[field.name]}
            onChange={(event) => setForm((current) => ({ ...current, [field.name]: event.target.value }))}
            className="field"
            required={field.required !== false}
          />
        ))}
        <button className="btn-primary" type="submit">
          {editingId ? <FaSave /> : <FaPlus />} {editingId ? 'Save' : 'Add'}
        </button>
      </form>

      <DataToolbar search={search} setSearch={setSearch} filter={filter} setFilter={setFilter} filters={filters} />

      <div className="overflow-x-auto scrollbar-soft">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="text-xs uppercase tracking-wide text-slate-400">
            <tr>
              {fields.slice(0, 5).map((field) => (
                <th key={field.name} className="border-b border-slate-800 px-3 py-3">{field.label}</th>
              ))}
              <th className="border-b border-slate-800 px-3 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((item) => (
              <tr key={item.id} className="border-b border-slate-800/70">
                {fields.slice(0, 5).map((field) => (
                  <td key={field.name} className="px-3 py-3 text-slate-200">{item[field.name]}</td>
                ))}
                <td className="px-3 py-3">
                  <div className="flex justify-end gap-2">
                    <button className="btn-ghost px-3" type="button" onClick={() => edit(item)} aria-label="Edit">
                      <FaEdit />
                    </button>
                    <button className="btn-ghost px-3 text-rose-200" type="button" onClick={() => remove(item.id)} aria-label="Delete">
                      <FaTrash />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Pagination page={page} totalPages={totalPages} setPage={setPage} />
    </section>
  );
}
