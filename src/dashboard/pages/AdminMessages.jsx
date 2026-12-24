import { useEffect, useState } from "react";
import { apiRequest } from "../../api";
import "./AdminServices.css";

function formatDate(value) {
  return new Date(value).toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function AdminMessages() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    apiRequest("/messages")
      .then((data) => setMessages(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  async function handleDelete(message) {
    if (!window.confirm(`Delete the message from ${message.name}?`)) return;
    setError("");

    try {
      await apiRequest(`/messages/${message.id}`, { method: "DELETE" });
      setMessages(messages.filter((m) => m.id !== message.id));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section>
      <h1>Messages</h1>

      {loading && <p>Loading...</p>}
      {error && <p className="admin-error">{error}</p>}
      {!loading && !error && messages.length === 0 && <p>No messages yet.</p>}

      <ul className="admin-list">
        {messages.map((message) => (
          <li key={message.id}>
            <div>
              <strong>{message.name}</strong>{" "}
              <a href={`mailto:${message.email}`} className="admin-meta">{message.email}</a>
              <span className="admin-meta"> · {formatDate(message.created_at)}</span>
              <p className="admin-message">{message.message}</p>
            </div>
            <div className="admin-row-actions">
              <button type="button" className="admin-danger" onClick={() => handleDelete(message)}>
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default AdminMessages;