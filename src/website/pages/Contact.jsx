import { useState } from "react";
import { apiRequest } from "../../api";
import "./Contact.css";

const EMPTY_FORM = { name: "", email: "", message: "" };

function Contact() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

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

  return (
    <section className="page">
      <h1>Contact us</h1>
      <p className="contact-intro">Have a question about our courses? Send us a message.</p>

      {sent ? (
        <div className="contact-thanks">
          <p>Thank you! We got your message and will reply soon.</p>
          <button type="button" onClick={() => setSent(false)}>Send another message</button>
        </div>
      ) : (
        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            Name
            <input name="name" value={form.name} onChange={handleChange} required />
          </label>

          <label>
            Email
            <input type="email" name="email" value={form.email} onChange={handleChange} required />
          </label>

          <label>
            Message
            <textarea name="message" rows="5" value={form.message} onChange={handleChange} required />
          </label>

          {error && <p className="contact-error">{error}</p>}

          <button type="submit" disabled={sending}>
            {sending ? "Sending..." : "Send"}
          </button>
        </form>
      )}
    </section>
  );
}

export default Contact;