import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { apiRequest } from "../../api";
import Pagination from "../../components/Pagination";
import "./AdminServices.css";
import "./AdminMessages.css";

const EMPTY_FORM = { title: "", description: "", is_featured: false, duration: "", tag: "" };
const TAG_IDEAS = ["popular", "workshop", "team track", "new", "beginner friendly"];
const PAGE_SIZE = 10;

function AdminServices() {
  const [services, setServices] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [reload, setReload] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let ignore = false;

    // Wait a little after the last key press before asking the backend
    const timer = setTimeout(() => {
      setLoading(true);

      const params = new URLSearchParams({ page, page_size: PAGE_SIZE });
      if (search.trim()) {
        params.set("search", search.trim());
      }

      apiRequest(`/services/admin?${params}`)
        .then((data) => {
          if (ignore) return;
          setServices(data.items);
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

  function changeSearch(value) {
    setSearch(value);
    setPage(1);
  }

  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  }

  function startEdit(service) {
    setEditingId(service.id);
    setForm({
      title: service.title,
      description: service.description,
      is_featured: service.is_featured,
      duration: service.duration ?? "",
      tag: service.tag ?? "",
    });
    setError("");
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(EMPTY_FORM);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSaving(true);
    const body = { ...form, duration: form.duration.trim() || null, tag: form.tag.trim() || null };

    try {
      if (editingId === null) {
        await apiRequest("/services", { method: "POST", body });
        // Load the list again: the new service may belong on another page
        setReload((r) => r + 1);
      } else {
        const updated = await apiRequest(`/services/${editingId}`, { method: "PUT", body });
        setServices(services.map((s) => (s.id === updated.id ? updated : s)));
      }
      cancelEdit();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(service) {
    if (!window.confirm(`Delete "${service.title}"?`)) return;
    setError("");

    try {
      await apiRequest(`/services/${service.id}`, { method: "DELETE" });
      if (editingId === service.id) cancelEdit();

      // If it was the last one on the page, go back one page; otherwise refill this page
      if (services.length === 1 && page > 1) {
        setPage(page - 1);
      } else {
        setReload((r) => r + 1);
      }
    } catch (err) {
      setError(err.message);
    }
  }

  const first = total === 0 ? 0 : (page - 1) * PAGE_SIZE + 1;
  const last = Math.min(page * PAGE_SIZE, total);

  return (
    <section>
      <h1>Services</h1>

      <form className="admin-form" onSubmit={handleSubmit}>
        <h2>{editingId === null ? "Add a service" : "Edit the service"}</h2>

        <label>
          Title
          <input name="title" value={form.title} onChange={handleChange} maxLength={150} required />
        </label>

        <label>
          Description
          <textarea name="description" rows="3" value={form.description} onChange={handleChange} required />
        </label>

        <div className="admin-row-fields">
          <label>
            Duration
            <input name="duration" value={form.duration} onChange={handleChange} maxLength={50} placeholder="4 weeks" />
          </label>

          <label>
            Tag
            <input
              name="tag"
              list="tag-ideas"
              value={form.tag}
              onChange={handleChange}
              maxLength={30}
              placeholder="popular"
            />
            <datalist id="tag-ideas">
              {TAG_IDEAS.map((idea) => (
                <option key={idea} value={idea} />
              ))}
            </datalist>
          </label>
        </div>

        <label className="admin-check">
          <input type="checkbox" name="is_featured" checked={form.is_featured} onChange={handleChange} />
          Show on the home page (featured)
        </label>

        {error && <p className="admin-error">{error}</p>}

        <div className="admin-actions">
          <button type="submit" disabled={saving}>
            {saving ? "Saving..." : editingId === null ? "Add" : "Save changes"}
          </button>
          {editingId !== null && (
            <button type="button" className="admin-secondary" onClick={cancelEdit}>
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="users-header">
        <h2>All services</h2>
        <label className="users-search">
          <Search size={18} aria-hidden="true" />
          <input
            type="search"
            placeholder="Search title, description or tag..."
            aria-label="Search services"
            value={search}
            onChange={(event) => changeSearch(event.target.value)}
            maxLength={100}
          />
        </label>
      </div>

      {total > 0 && (
        <p className="messages-count" aria-live="polite">
          Showing {first}–{last} of {total}
        </p>
      )}

      {loading && <p>Loading...</p>}
      {!loading && services.length === 0 && (
        <p>{search.trim() ? "No services match your search." : "No services yet. Add the first one above."}</p>
      )}

      <ul className="admin-list">
        {services.map((service) => (
          <li key={service.id} className={service.id === editingId ? "editing" : ""}>
            <div>
              <strong>{service.title}</strong> {service.is_featured && <span className="admin-badge">featured</span>}
              {service.tag && <span className="admin-badge admin-badge-tag">{service.tag}</span>}
              {service.duration && <span className="admin-meta"> · {service.duration}</span>}
              <p>{service.description}</p>
            </div>
            <div className="admin-row-actions">
              <button type="button" onClick={() => startEdit(service)}>Edit</button>
              <button type="button" className="admin-danger" onClick={() => handleDelete(service)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>

      <Pagination page={page} pages={pages} onChange={setPage} />
    </section>
  );
}

export default AdminServices;