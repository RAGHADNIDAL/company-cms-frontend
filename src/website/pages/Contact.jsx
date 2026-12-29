import { useState } from "react";
import { apiRequest } from "../../api";
import { useSiteSettings } from "../../SiteSettings";
import "./Contact.css";
const EMPTY_FORM = { name: "", email: "", message: "" };

function Contact() {
  const { settings } = useSiteSettings();
  const [form, setForm] = useState(EMPTY_FORM);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSending(true);

    try {
      await apiRequest("/messages", { method: "POST", body: form });
      setSent(true);
      setForm(EMPTY_FORM);
    } catch (err) {
      setError(err.message);
    } finally {
      setSending(false);
    }
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(settings.contact_email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section className="page contact">
      <div className="contact-side reveal">
        <span className="tag contact-hello">say hello!</span>
        <h1>
          Let's chat about your <span className="highlight contact-highlight">next AI project.</span>
        </h1>
        <p className="contact-intro">
          Questions about our courses, private team workshops, or which course fits your level? Send us a note.
        </p>

        <div className="sketch-box contact-card">
          <h2>{settings.site_name}</h2>
          {settings.address && <p>{settings.address}</p>}

          <div className="contact-email">
            <a href={`mailto:${settings.contact_email}`}>{settings.contact_email}</a>
            <button type="button" onClick={copyEmail} className="contact-copy">
              {copied ? "copied!" : "copy"}
            </button>
          </div>

          {settings.contact_phone && (
            <p className="contact-line">
              <a href={`tel:${settings.contact_phone.replace(/\s/g, "")}`}>{settings.contact_phone}</a>
            </p>
          )}
          {settings.opening_hours && <p className="contact-line">{settings.opening_hours}</p>}

          <span className="contact-status" aria-live="polite">
            {copied ? "Email copied to the clipboard" : ""}
          </span>
        </div>
      </div>

      <div className="sketch-box contact-box reveal">
        {sent ? (
          <div className="contact-thanks">
            <svg className="contact-check" viewBox="0 0 52 52" aria-hidden="true">
              <circle cx="26" cy="26" r="23" />
              <path d="M15 27l7 7 15-16" />
            </svg>
            <h2>Thank you!</h2>
            <p>We got your message and will reply soon.</p>
            <button type="button" className="btn" onClick={() => setSent(false)}>
              send another message
            </button>
          </div>
        ) : (
          <form className="contact-form" onSubmit={handleSubmit}>
            <label>
              Your name
              <input name="name" value={form.name} onChange={handleChange} maxLength={100} placeholder="Layla Mansour" required />
            </label>

            <label>
              Email address
              <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="layla@example.com" required />
            </label>

            <label>
              Message
              <textarea
                name="message"
                rows="5"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell us what you would like to build or learn..."
                required
              />
            </label>

            {error && <p className="contact-error">{error}</p>}

            <button type="submit" className="btn contact-send" disabled={sending}>
              {sending ? "sending..." : "send message ➤"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

export default Contact;