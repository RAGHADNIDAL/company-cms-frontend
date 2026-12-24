import { useEffect, useState } from "react";
import { apiRequest } from "../../api";
import "./AdminServices.css";

const EMPTY_FORM = { title: "", description: "", is_featured: false };

function AdminServices() {
  const [services, setServices] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    apiRequest("/services")
      .then((data) => setServices(data))
      .catch((err) => setError(err.message));
  }, []);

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

    try {
      if (editingId === null) {
        const created = await apiRequest("/services", { method: "POST", body: form });
        setServices([...services, created]);
      } else {
        const updated = await apiRequest(`/services/${editingId}`, { method: "PUT", body: form });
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
      setServices(services.filter((s) => s.id !== service.id));
      if (editingId === service.id) cancelEdit();
    } catch (err) {
      setError(err.message);
    }
  }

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

      <ul className="admin-list">
        {services.map((service) => (
          <li key={service.id} className={service.id === editingId ? "editing" : ""}>
            <div>
              <strong>{service.title}</strong> {service.is_featured && <span className="admin-badge">featured</span>}
              <p>{service.description}</p>
            </div>
            <div className="admin-row-actions">
              <button type="button" onClick={() => startEdit(service)}>Edit</button>
              <button type="button" className="admin-danger" onClick={() => handleDelete(service)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default AdminServices;