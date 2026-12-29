import { useEffect, useState } from "react";
import { useOutletContext } from "react-router";
import { Copy, Download, Search, Trash2, Upload } from "lucide-react";
import { API_URL, apiRequest } from "../../api";
import Pagination from "../../components/Pagination";
import "./AdminServices.css";
import "./AdminMessages.css";
import "./AdminImages.css";

const PAGE_SIZE = 12;
const ACCEPTED = ["image/jpeg", "image/png", "image/webp", "image/gif"];
const MAX_BYTES = 5 * 1024 * 1024;

function formatSize(bytes) {
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function AdminImages() {
  const { user } = useOutletContext();
  const isAdmin = user.role === "admin";

  const [images, setImages] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [reload, setReload] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  // The image chosen for upload, before it is sent
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [altText, setAltText] = useState("");
  const [uploading, setUploading] = useState(false);
  const [dragging, setDragging] = useState(false);

  // Descriptions being edited, by image id
  const [drafts, setDrafts] = useState({});

  useEffect(() => {
    let ignore = false;

    const timer = setTimeout(() => {
      setLoading(true);

      const params = new URLSearchParams({ page, page_size: PAGE_SIZE });
      if (search.trim()) {
        params.set("search", search.trim());
      }

      apiRequest(`/images?${params}`)
        .then((data) => {
          if (ignore) return;
          setImages(data.items);
          setPages(data.pages);
          setTotal(data.total);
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
  }, [search, page, reload]);

  // Free the preview's memory when it is no longer shown
  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  function changeSearch(value) {
    setSearch(value);
    setPage(1);
  }

  function chooseFile(chosen) {
    setError("");
    setNotice("");
    if (!chosen) return;

    // A quick check here; the backend checks again for real
    if (!ACCEPTED.includes(chosen.type)) {
      setError("Only JPG, PNG, WebP or GIF images are allowed");
      return;
    }
    if (chosen.size > MAX_BYTES) {
      setError("The image is larger than 5 MB");
      return;
    }

    setFile(chosen);
    setPreview(URL.createObjectURL(chosen));
  }

  function clearChoice() {
    setFile(null);
    setPreview("");
    setAltText("");
  }

  function handleDrop(event) {
    event.preventDefault();
    setDragging(false);
    chooseFile(event.dataTransfer.files[0]);
  }

  async function handleUpload(event) {
    event.preventDefault();
    if (!file) return;

    setError("");
    setNotice("");
    setUploading(true);

    const body = new FormData();
    body.append("file", file);
    body.append("alt_text", altText);

    try {
      await apiRequest("/images", { method: "POST", body });
      setNotice("Image uploaded");
      clearChoice();
      // Show the newest image: it is first on page 1
      if (page === 1) {
        setReload((r) => r + 1);
      } else {
        setPage(1);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  }

  async function saveAlt(image) {
    setError("");
    setNotice("");
    try {
      const updated = await apiRequest(`/images/${image.id}`, {
        method: "PATCH",
        body: { alt_text: drafts[image.id] ?? image.alt_text },
      });
      setImages(images.map((img) => (img.id === updated.id ? updated : img)));
      const { [image.id]: _saved, ...rest } = drafts;
      setDrafts(rest);
      setNotice("Description saved");
    } catch (err) {
      setError(err.message);
    }
  }

  async function copyLink(image) {
    setError("");
    try {
      await navigator.clipboard.writeText(API_URL + image.url);
      setNotice("Link copied");
    } catch {
      setError("Could not copy the link");
    }
  }

  // Download the file itself (the "download" attribute alone does not work
  // across ports, so we fetch it and save it from a temporary link)
  async function downloadImage(image) {
    setError("");
    try {
      const response = await fetch(API_URL + image.url);
      if (!response.ok) throw new Error();
      const blob = await response.blob();
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = image.original_name;
      link.click();
      URL.revokeObjectURL(link.href);
    } catch {
      setError("Could not download the image");
    }
  }

  async function handleDelete(image) {
    if (!window.confirm(`Delete "${image.original_name}"? This cannot be undone.`)) return;
    setError("");
    setNotice("");

    try {
      await apiRequest(`/images/${image.id}`, { method: "DELETE" });
      if (images.length === 1 && page > 1) {
        setPage(page - 1);
      } else {
        setReload((r) => r + 1);
      }
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section>
      <h1>Images</h1>

      {isAdmin ? (
        <form className="admin-form" onSubmit={handleUpload}>
          <h2>Upload an image</h2>

          {!file ? (
            <label
              className={dragging ? "image-drop is-dragging" : "image-drop"}
              onDragOver={(event) => {
                event.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={handleDrop}
            >
              <Upload size={28} aria-hidden="true" />
              <span className="image-drop-title">Drop an image here, or click to choose</span>
              <span className="admin-meta">JPG, PNG, WebP or GIF · up to 5 MB</span>
              <input
                type="file"
                accept={ACCEPTED.join(",")}
                className="image-drop-input"
                onChange={(event) => chooseFile(event.target.files[0])}
              />
            </label>
          ) : (
            <div className="image-chosen">
              <img src={preview} alt="" />
              <div className="image-chosen-info">
                <strong>{file.name}</strong>
                <span className="admin-meta">{formatSize(file.size)}</span>
                <label>
                  Description (alt text)
                  <input
                    value={altText}
                    onChange={(event) => setAltText(event.target.value)}
                    maxLength={255}
                    placeholder="Students building a robot on project day"
                  />
                </label>
              </div>
            </div>
          )}

          {error && <p className="admin-error">{error}</p>}
          {notice && <p className="admin-saved">{notice}</p>}

          {file && (
            <div className="admin-actions">
              <button type="submit" disabled={uploading}>
                {uploading ? "Uploading..." : "Upload"}
              </button>
              <button type="button" className="admin-secondary" onClick={clearChoice}>
                Cancel
              </button>
            </div>
          )}
        </form>
      ) : (
        <>
          <p className="admin-meta">
            The team's shared images. Download one or copy its link to use it anywhere.
          </p>
          {error && <p className="admin-error">{error}</p>}
          {notice && <p className="admin-saved">{notice}</p>}
        </>
      )}

      <div className="users-header">
        <h2>Library</h2>
        <label className="users-search">
          <Search size={18} aria-hidden="true" />
          <input
            type="search"
            placeholder="Search name or description..."
            aria-label="Search images"
            value={search}
            onChange={(event) => changeSearch(event.target.value)}
            maxLength={100}
          />
        </label>
      </div>

      {total > 0 && (
        <p className="messages-count" aria-live="polite">
          {total} {total === 1 ? "image" : "images"}
        </p>
      )}

      {loading && <p>Loading...</p>}
      {!loading && images.length === 0 && (
        <p>
          {search.trim()
            ? "No images match your search."
            : isAdmin
              ? "No images yet. Upload the first one above."
              : "No images in the library yet."}
        </p>
      )}

      <ul className="image-grid">
        {images.map((image) => {
          const draft = drafts[image.id] ?? image.alt_text;
          const changed = draft !== image.alt_text;

          return (
            <li key={image.id} className="image-card">
              <img src={API_URL + image.url} alt={image.alt_text} loading="lazy" />
              <div className="image-card-body">
                <strong className="image-card-name" title={image.original_name}>
                  {image.original_name}
                </strong>
                <span className="admin-meta">
                  {formatSize(image.size_bytes)}
                  {image.used_count > 0 &&
                    ` · used in ${image.used_count} ${image.used_count === 1 ? "service" : "services"}`}
                </span>
                {isAdmin ? (
                  <>
                    <label className="image-card-alt">
                      Description
                      <input
                        value={draft}
                        onChange={(event) => setDrafts({ ...drafts, [image.id]: event.target.value })}
                        maxLength={255}
                        placeholder="Describe the image"
                      />
                    </label>
                    {!image.alt_text && !changed && (
                      <span className="image-card-warning">No description yet</span>
                    )}
                  </>
                ) : (
                  <p className="image-card-desc">{image.alt_text || "No description"}</p>
                )}

                <div className="image-card-actions">
                  {isAdmin && changed && (
                    <button type="button" onClick={() => saveAlt(image)}>Save</button>
                  )}
                  <button
                    type="button"
                    onClick={() => downloadImage(image)}
                    aria-label={`Download ${image.original_name}`}
                    title="Download"
                  >
                    <Download size={16} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => copyLink(image)}
                    aria-label={`Copy the link of ${image.original_name}`}
                    title="Copy link"
                  >
                    <Copy size={16} aria-hidden="true" />
                  </button>
                  {isAdmin && (
                    <button
                      type="button"
                      className="admin-danger"
                      onClick={() => handleDelete(image)}
                      aria-label={`Delete ${image.original_name}`}
                      title="Delete"
                    >
                      <Trash2 size={16} aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <Pagination page={page} pages={pages} onChange={setPage} />
    </section>
  );
}

export default AdminImages;