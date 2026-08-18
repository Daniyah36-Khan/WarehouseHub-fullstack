import { useMemo, useState } from "react";
import { Search, ChevronLeft, ChevronRight } from "lucide-react";

// Generic searchable, paginated table.
// columns: [{ key, label, render? }]
export default function DataTable({ columns, rows, pageSize = 6, searchKeys = [] }) {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    if (!query.trim()) return rows;
    const q = query.toLowerCase();
    return rows.filter((row) =>
      (searchKeys.length ? searchKeys : columns.map((c) => c.key)).some((k) =>
        String(row[k] ?? "").toLowerCase().includes(q)
      )
    );
  }, [rows, query, searchKeys, columns]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const pageRows = filtered.slice((page - 1) * pageSize, page * pageSize);

  function handleSearch(v) {
    setQuery(v);
    setPage(1);
  }

  return (
    <div className="bg-white dark:bg-az-surface-dark rounded-xl shadow-sm border border-gray-100 dark:border-az-border-dark overflow-hidden">
      <div className="p-3 border-b border-gray-100 dark:border-az-border-dark flex items-center gap-2">
        <div className="relative flex-1 max-w-xs">
          <Search size={16} className="absolute left-2.5 top-2.5 text-gray-400" />
          <input
            value={query}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder="Search..."
            className="w-full pl-8 pr-3 py-1.5 text-sm rounded-md border border-gray-200 dark:border-az-border-dark bg-transparent focus:outline-none focus:ring-2 focus:ring-az-orange"
          />
        </div>
        <span className="text-xs text-gray-500 ml-auto">
          {filtered.length} result{filtered.length !== 1 ? "s" : ""}
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-gray-500 dark:text-gray-400 text-xs uppercase bg-gray-50 dark:bg-black/20">
              {columns.map((c) => (
                <th key={c.key} className="px-4 py-2.5 font-semibold whitespace-nowrap">
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {pageRows.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="px-4 py-8 text-center text-gray-400">
                  No records found.
                </td>
              </tr>
            ) : (
              pageRows.map((row, i) => (
                <tr
                  key={row.id ?? i}
                  className="border-t border-gray-100 dark:border-az-border-dark hover:bg-gray-50 dark:hover:bg-white/5"
                >
                  {columns.map((c) => (
                    <td key={c.key} className="px-4 py-2.5 whitespace-nowrap">
                      {c.render ? c.render(row) : row[c.key]}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between px-4 py-2.5 border-t border-gray-100 dark:border-az-border-dark text-sm">
          <span className="text-gray-500 text-xs">
            Page {page} of {totalPages}
          </span>
          <div className="flex gap-1">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="p-1.5 rounded border border-gray-200 dark:border-az-border-dark disabled:opacity-40"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="p-1.5 rounded border border-gray-200 dark:border-az-border-dark disabled:opacity-40"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
