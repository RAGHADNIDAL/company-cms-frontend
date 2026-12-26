import { useEffect, useState } from "react";
import { useOutletContext } from "react-router";
import { apiRequest } from "../../api";
import "./AdminServices.css";

const EMPTY_FORM = { name: "", email: "" };

function AdminUsers() {
  const { user: currentUser } = useOutletContext();
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    apiRequest("/admin/users")
      .then((data) => setUsers(data))
      .catch((err) => setError(err.message));
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
  }

  async function handleInvite(event) {
    event.preventDefault();
    setError("");
    setNotice("");
    setSaving(true);

    try {
      const created = await apiRequest("/admin/users", { method: "POST", body: form });
      setUsers([...users, created]);
      setForm(EMPTY_FORM);
      setNotice(`Invite sent to ${created.email}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function resendInvite(user) {
    setError("");
    setNotice("");

    try {
      await apiRequest(`/admin/users/${user.id}/invite`, { method: "POST" });
      setNotice(`A new invite was sent to ${user.email}`);
    } catch (err) {
      setError(err.message);
    }
  }

  async function toggleActive(user) {
    setError("");
    setNotice("");

    try {
      const updated = await apiRequest(`/admin/users/${user.id}`, {
        method: "PATCH",
        body: { is_active: !user.is_active },
      });
      setUsers(users.map((u) => (u.id === updated.id ? updated : u)));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section>
      <h1>Users</h1>

      <form className="admin-form" onSubmit={handleInvite}>
        <h2>Invite someone</h2>
        <p className="admin-meta">They will get an email with a link to set their own password.</p>

        <label>
          Name
          <input name="name" value={form.name} onChange={handleChange} maxLength={100} required />
        </label>
        <label>
          Email
          <input type="email" name="email" value={form.email} onChange={handleChange} required />
        </label>

        {error && <p className="admin-error">{error}</p>}
        {notice && <p className="admin-saved">{notice}</p>}

        <div className="admin-actions">
          <button type="submit" disabled={saving}>
            {saving ? "Sending..." : "Send invite"}
          </button>
        </div>
      </form>

      <ul className="admin-list">
        {users.map((user) => (
          <li key={user.id} className={user.is_active ? "" : "inactive"}>
            <div>
              <strong>{user.name}</strong> <span className="admin-badge">{user.role}</span>
              {!user.has_password && <span className="admin-badge admin-badge-invited">invited</span>}
              {!user.is_active && <span className="admin-badge admin-badge-off">deactivated</span>}
              <p className="admin-meta">{user.email}</p>
            </div>
            <div className="admin-row-actions">
              {user.id === currentUser.id ? (
                <span className="admin-meta">This is you</span>
              ) : (
                <>
                  {!user.has_password && (
                    <button type="button" onClick={() => resendInvite(user)}>
                      Resend invite
                    </button>
                  )}
                  <button
                    type="button"
                    className={user.is_active ? "admin-danger" : ""}
                    onClick={() => toggleActive(user)}
                  >
                    {user.is_active ? "Deactivate" : "Activate"}
                  </button>
                </>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default AdminUsers;