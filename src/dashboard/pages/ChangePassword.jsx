import { useState } from "react";
import { apiRequest } from "../../api";
import "./AdminServices.css";

const EMPTY_FORM = { current_password: "", new_password: "", confirm: "" };

function ChangePassword() {
  const [form, setForm] = useState(EMPTY_FORM);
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

    if (form.new_password !== form.confirm) {
      setError("The two new passwords do not match.");
      return;
    }

    setSaving(true);
    try {
      await apiRequest("/users/me/password", {
        method: "PUT",
                body: {
          current_password: form.current_password,
          new_password: form.new_password,
          confirm_password: form.confirm,
        },
      });
      setForm(EMPTY_FORM);
      setSaved(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <section>
      <h1>Change password</h1>

      <form className="admin-form" onSubmit={handleSubmit}>
        <label>
          Current password
          <input
            type="password"
            name="current_password"
            value={form.current_password}
            onChange={handleChange}
            autoComplete="current-password"
            required
          />
        </label>

        <label>
          New password
          <input
            type="password"
            name="new_password"
            value={form.new_password}
            onChange={handleChange}
            minLength={8}
            maxLength={128}
            autoComplete="new-password"
            required
          />
        </label>

        <label>
          Repeat the new password
          <input
            type="password"
            name="confirm"
            value={form.confirm}
            onChange={handleChange}
            autoComplete="new-password"
            required
          />
        </label>

        {error && <p className="admin-error">{error}</p>}
        {saved && <p className="admin-saved">Your password was changed.</p>}

        <div className="admin-actions">
          <button type="submit" disabled={saving}>
            {saving ? "Saving..." : "Change password"}
          </button>
        </div>
      </form>
    </section>
  );
}

export default ChangePassword;