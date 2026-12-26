import { useState } from "react";
import { useOutletContext } from "react-router";
import { apiRequest } from "../../api";
import "./AdminServices.css";

function Profile() {
  const { user, setUser } = useOutletContext();
  const [form, setForm] = useState({ name: user.name, bio: user.bio ?? "" });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
    setSaved(false);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSaving(true);

    try {
      const updated = await apiRequest("/users/me", {
        method: "PUT",
        body: { name: form.name, bio: form.bio.trim() === "" ? null : form.bio },
      });
      setUser(updated);
      setSaved(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <section>
      <h1>My profile</h1>

      <form className="admin-form" onSubmit={handleSubmit}>
        <p className="admin-meta">
          {user.email} · {user.role}
        </p>

        <label>
          Name
          <input name="name" value={form.name} onChange={handleChange} maxLength={100} required />
        </label>

        <label>
          Bio
          <textarea
            name="bio"
            rows="4"
            value={form.bio}
            onChange={handleChange}
            maxLength={1000}
            placeholder="A few words about you"
          />
        </label>

        {error && <p className="admin-error">{error}</p>}
        {saved && <p className="admin-saved">Saved!</p>}

        <div className="admin-actions">
          <button type="submit" disabled={saving}>
            {saving ? "Saving..." : "Save changes"}
          </button>
        </div>
      </form>
    </section>
  );
}

export default Profile;