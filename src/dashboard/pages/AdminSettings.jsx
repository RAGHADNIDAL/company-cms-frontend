import { useEffect, useState } from "react";
import { ImagePlus } from "lucide-react";
import { API_URL, apiRequest } from "../../api";
import ImagePicker from "../../components/ImagePicker";
import "./AdminServices.css";
import "./AdminSettings.css";
import { useSiteSettings } from "../../SiteSettings";
const TEXT_FIELDS = [
  "site_name",
  "contact_email",
  "contact_phone",
  "address",
  "opening_hours",
  "instagram_url",
  "linkedin_url",
  "facebook_url",
];

// Turn what the API sends into what the form shows (empty boxes, not null)
function toForm(settings) {
  const form = { logo_image: settings.logo_image, home_image: settings.home_image };
  TEXT_FIELDS.forEach((field) => {
    form[field] = settings[field] ?? "";
  });
  return form;
}

// One image setting: a preview with Change / Remove, or a Choose button
function ImageField({ label, hint, image, onChoose, onRemove }) {
  return (
    <div className="service-image-field">
      <span className="service-image-label">{label}</span>
      {image ? (
        <div className="service-image-chosen">
          <img src={API_URL + image.url} alt={image.alt_text} />
          <button type="button" className="admin-secondary" onClick={onChoose}>Change</button>
          <button type="button" className="admin-secondary" onClick={onRemove}>Remove</button>
        </div>
      ) : (
        <button type="button" className="service-image-choose" onClick={onChoose}>
          <ImagePlus size={20} aria-hidden="true" />
          Choose image
        </button>
      )}
      <span className="admin-meta">{hint}</span>
    </div>
  );
}

function AdminSettings() {
  const { reload } = useSiteSettings();
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  // Which image the picker is choosing: "logo_image", "home_image" or null (closed)
  const [pickerFor, setPickerFor] = useState(null);

  useEffect(() => {
    apiRequest("/settings")
      .then((data) => setForm(toForm(data)))
      .catch((err) => setError(err.message));
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
    setSaved(false);
  }

  function setImage(field, image) {
    setForm({ ...form, [field]: image });
    setSaved(false);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSaved(false);
    reload();
    setSaving(true);

    const body = { logo_image_id: form.logo_image?.id ?? null, home_image_id: form.home_image?.id ?? null };
    TEXT_FIELDS.forEach((field) => {
      body[field] = form[field];
    });

    try {
      const updated = await apiRequest("/settings", { method: "PUT", body });
      setForm(toForm(updated));
      setSaved(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  if (!form) {
    return (
      <section>
        <h1>Settings</h1>
        {error ? <p className="admin-error">{error}</p> : <p>Loading...</p>}
      </section>
    );
  }

  return (
    <section>
      <h1>Settings</h1>

      <form className="settings-form" onSubmit={handleSubmit}>
        <fieldset className="admin-form settings-group">
          <legend>Brand</legend>
          <label>
            Website name
            <input name="site_name" value={form.site_name} onChange={handleChange} maxLength={100} required />
          </label>
          <ImageField
            label="Logo"
            hint="Shown in the menu, the footer and the login page. A square image works best."
            image={form.logo_image}
            onChoose={() => setPickerFor("logo_image")}
            onRemove={() => setImage("logo_image", null)}
          />
        </fieldset>

        <fieldset className="admin-form settings-group">
          <legend>Home page</legend>
          <ImageField
            label="About section image"
            hint="Shown next to “Who we are”. Without one, the home page shows its video."
            image={form.home_image}
            onChoose={() => setPickerFor("home_image")}
            onRemove={() => setImage("home_image", null)}
          />
        </fieldset>

        <fieldset className="admin-form settings-group">
          <legend>Contact</legend>
          <div className="admin-row-fields">
            <label>
              Email
              <input type="email" name="contact_email" value={form.contact_email} onChange={handleChange} />
            </label>
            <label>
              Phone
              <input type="tel" name="contact_phone" value={form.contact_phone} onChange={handleChange} maxLength={50} />
            </label>
          </div>
          <label>
            Address
            <input name="address" value={form.address} onChange={handleChange} maxLength={255} placeholder="bldr space, Amman, Jordan" />
          </label>
          <label>
            Opening hours
            <input name="opening_hours" value={form.opening_hours} onChange={handleChange} maxLength={100} placeholder="Sun–Thu, 10am–6pm" />
          </label>
        </fieldset>

        <fieldset className="admin-form settings-group">
          <legend>Social links</legend>
          <p className="admin-meta">Leave a box empty to hide that link on the website.</p>
          <label>
            Instagram
            <input type="url" name="instagram_url" value={form.instagram_url} onChange={handleChange} placeholder="https://instagram.com/..." />
          </label>
          <label>
            LinkedIn
            <input type="url" name="linkedin_url" value={form.linkedin_url} onChange={handleChange} placeholder="https://linkedin.com/company/..." />
          </label>
          <label>
            Facebook
            <input type="url" name="facebook_url" value={form.facebook_url} onChange={handleChange} placeholder="https://facebook.com/..." />
          </label>
        </fieldset>

        {error && <p className="admin-error">{error}</p>}
        {saved && <p className="admin-saved">Settings saved. The website now shows them.</p>}

        <div className="admin-actions">
          <button type="submit" className="btn btn-yellow" disabled={saving}>
            {saving ? "Saving..." : "Save settings"}
          </button>
        </div>
      </form>

      <ImagePicker
        open={pickerFor !== null}
        onClose={() => setPickerFor(null)}
        onPick={(image) => setImage(pickerFor, image)}
      />
    </section>
  );
}

export default AdminSettings;