// src/components/ui/Pagination.jsx
import Icon from "./Icon";

/**
 * Individual pagination button — declared outside render to avoid
 * re-creating on every render cycle.
 * @param {{ name: string; onClick: () => void; disabled: boolean }} props
 */
function PagBtn({ name, onClick, disabled }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="w-7 h-7 flex items-center justify-center border border-gray-400 rounded-md text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
    >
      <Icon name={name} size={12} />
    </button>
  );
}

/**
 * @param {{ currentPage: number; totalPages: number; rowsPerPage: number; onRowsChange: (n: number) => void; onPageChange: (p: number) => void; totalRows: number }} props
 */
export default function Pagination({
  currentPage,
  totalPages,
  rowsPerPage,
  onRowsChange,
  onPageChange,
  totalRows,
}) {
  return (
    <div className="flex items-center justify-between px-7 py-3 border-t border-gray-200 bg-white text-[12.5px] font-semibold text-gray-900 shrink-0">
      <span>{totalRows} rows</span>

      <div className="flex items-center gap-2">
        <span>Rows per page</span>
        <select
          value={rowsPerPage}
          onChange={(e) => onRowsChange(Number(e.target.value))}
          className="border border-gray-200 rounded-md px-2 py-1 text-[12.5px] outline-none cursor-pointer focus:ring-1 focus:ring-primary"
        >
          {[10, 25, 50].map((n) => (
            <option key={n} value={n}>{n}</option>
          ))}
        </select>
      </div>

      <div className="flex items-center gap-1">
        <PagBtn name="chevFirst" onClick={() => onPageChange(1)} disabled={currentPage === 1} />
        <PagBtn name="chevLeft" onClick={() => onPageChange(currentPage - 1)} disabled={currentPage === 1} />
        <span className="mx-2">page {currentPage} of {totalPages}</span>
        <PagBtn name="chevRight" onClick={() => onPageChange(currentPage + 1)} disabled={currentPage === totalPages} />
        <PagBtn name="chevLast" onClick={() => onPageChange(totalPages)} disabled={currentPage === totalPages} />
      </div>
    </div>
  );
}
