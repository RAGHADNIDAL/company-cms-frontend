import { useEffect, useState } from "react";
import { apiRequest } from "../../api";
import "./AdminServices.css";

const EMPTY_FORM = { home_heading: "", home_intro: "", about_text: "" };
const NOT_SET_MESSAGE = "Website content is not set yet";

function AdminContent() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    apiRequest("/content")
      .then((data) =>
        setForm({
          home_heading: data.home_heading,
          home_intro: data.home_intro,
          about_text: data.about_text,
        })
      )
      .catch((err) => {
        if (err.message !== NOT_SET_MESSAGE) setError(err.message);
      })
      .finally(() => setLoading(false));
  }, []);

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
      await apiRequest("/content", { method: "PUT", body: form });
      setSaved(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <p>Loading...</p>;

  return (
    <section>
      <h1>Website content</h1>

      <form className="admin-form" onSubmit={handleSubmit}>
        <h2>Home page</h2>
        <label>
          Heading
          <input name="home_heading" value={form.home_heading} onChange={handleChange} maxLength={255} required />
        </label>
        <label>
          Intro
          <textarea name="home_intro" rows="3" value={form.home_intro} onChange={handleChange} required />
        </label>

        <h2>About page</h2>
        <label>
          About text
          <textarea name="about_text" rows="6" value={form.about_text} onChange={handleChange} required />
        </label>

        {error && <p className="admin-error">{error}</p>}
        {saved && <p className="admin-saved">Saved! The website is updated.</p>}

        <div className="admin-actions">
          <button type="submit" disabled={saving}>
            {saving ? "Saving..." : "Save changes"}
          </button>
        </div>
      </form>
    </section>
  );
}

export default AdminContent;