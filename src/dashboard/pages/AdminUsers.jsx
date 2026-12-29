import { useEffect, useState } from "react";
import { useOutletContext } from "react-router";
import { apiRequest } from "../../api";
import Pagination from "../../components/Pagination";
import "./AdminServices.css";
import "./AdminMessages.css";
import { Search } from "lucide-react";
const EMPTY_FORM = { name: "", email: "" };
const PAGE_SIZE = 10;

function AdminUsers() {
  const { user: currentUser } = useOutletContext();
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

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

      apiRequest(`/admin/users?${params}`)
        .then((data) => {
          if (ignore) return;
          setUsers(data.items);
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
      setForm(EMPTY_FORM);
      setNotice(`Invite sent to ${created.email}`);
      // Load the list again: the new user may belong on another page
      setReload((r) => r + 1);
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

  const first = total === 0 ? 0 : (page - 1) * PAGE_SIZE + 1;
  const last = Math.min(page * PAGE_SIZE, total);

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

      <div className="users-header">
        <h2>The team</h2>
        <label className="users-search">
          <Search size={18} aria-hidden="true" />
          <input
            type="search"
            placeholder="Search name or email..."
            aria-label="Search users"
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
      {!loading && users.length === 0 && (
        <p>{search.trim() ? "No users match your search." : "No users yet."}</p>
      )}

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

      <Pagination page={page} pages={pages} onChange={setPage} />
    </section>
  );
}

export default AdminUsers;