import "./Pagination.css";

// Which page numbers to show: all of them when there are few,
// otherwise the first, the last and the ones around the current page
function pageNumbers(page, pages) {
  if (pages <= 7) {
    return Array.from({ length: pages }, (_, i) => i + 1);
  }

  const numbers = [1];
  const start = Math.max(2, page - 1);
  const end = Math.min(pages - 1, page + 1);

  if (start > 2) numbers.push("...");
  for (let n = start; n <= end; n++) numbers.push(n);
  if (end < pages - 1) numbers.push("...");
  numbers.push(pages);

  return numbers;
}

function Pagination({ page, pages, onChange }) {
  if (pages <= 1) return null;

  return (
    <nav className="pagination" aria-label="Pages">
      <button type="button" onClick={() => onChange(page - 1)} disabled={page === 1}>
        ← prev
      </button>

      {pageNumbers(page, pages).map((n, index) =>
        n === "..." ? (
          <span key={`gap-${index}`} className="pagination-gap">…</span>
        ) : (
          <button
            key={n}
            type="button"
            className={n === page ? "active" : ""}
            aria-current={n === page ? "page" : undefined}
            onClick={() => onChange(n)}
          >
            {n}
          </button>
        )
      )}

      <button type="button" onClick={() => onChange(page + 1)} disabled={page === pages}>
        next →
      </button>
    </nav>
  );
}

export default Pagination;