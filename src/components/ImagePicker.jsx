import { useEffect, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import { API_URL, apiRequest } from "../api";
import Pagination from "./Pagination";
import "./ImagePicker.css";

// A window that shows the image library and lets the admin pick one
function ImagePicker({ open, onClose, onPick }) {
  const dialogRef = useRef(null);
  const [images, setImages] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Open and close the real <dialog> when "open" changes
  useEffect(() => {
    const dialog = dialogRef.current;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    let ignore = false;

    const timer = setTimeout(() => {
      setLoading(true);
      setError("");

      const params = new URLSearchParams({ page, page_size: 12 });
      if (search.trim()) params.set("search", search.trim());

      apiRequest(`/images?${params}`)
        .then((data) => {
          if (ignore) return;
          setImages(data.items);
          setPages(data.pages);
        })
        .catch((err) => {
          if (!ignore) setError(err.message);
        })
        .finally(() => {
          if (!ignore) setLoading(false);
        });
    }, 300);

    return () => {
      ignore = true;
      clearTimeout(timer);
    };
  }, [open, search, page]);

  function pick(image) {
    onPick(image);
    onClose();
  }

  return (
    <dialog
      ref={dialogRef}
      className="picker"
      aria-labelledby="picker-title"
      onClose={onClose}
      onClick={(event) => {
        // A click on the dark area around the window closes it
        if (event.target === dialogRef.current) onClose();
      }}
    >
      <div className="picker-box">
        <div className="picker-top">
          <h2 id="picker-title">Choose an image</h2>
          <button type="button" className="picker-close" onClick={onClose} aria-label="Close">
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <label className="users-search">
          <Search size={18} aria-hidden="true" />
          <input
            type="search"
            placeholder="Search name or description..."
            aria-label="Search images"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setPage(1);
            }}
            maxLength={100}
          />
        </label>

        {error && <p className="admin-error">{error}</p>}
        {loading && <p>Loading...</p>}
        {!loading && images.length === 0 && (
          <p className="admin-meta">
            {search.trim() ? "No images match your search." : "The library is empty. Upload images on the Images page first."}
          </p>
        )}

        <ul className="picker-grid">
          {images.map((image) => (
            <li key={image.id}>
              <button
                type="button"
                className="picker-item"
                onClick={() => pick(image)}
                title={image.alt_text || image.original_name}
              >
                <img src={API_URL + image.url} alt={image.alt_text || image.original_name} loading="lazy" />
                <span>{image.original_name}</span>
              </button>
            </li>
          ))}
        </ul>

        <Pagination page={page} pages={pages} onChange={setPage} />
      </div>
    </dialog>
  );
}

export default ImagePicker;