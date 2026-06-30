export default function Pagination({ page, totalPages, setPage }) {
  if (totalPages <= 1) return null;

  return (
    <div className="mt-4 flex items-center justify-between gap-3 text-sm text-slate-300">
      <button className="btn-ghost" disabled={page === 1} onClick={() => setPage((value) => Math.max(1, value - 1))}>
        Previous
      </button>
      <span className="font-semibold">
        Page {page} of {totalPages}
      </span>
      <button
        className="btn-ghost"
        disabled={page === totalPages}
        onClick={() => setPage((value) => Math.min(totalPages, value + 1))}
      >
        Next
      </button>
    </div>
  );
}
