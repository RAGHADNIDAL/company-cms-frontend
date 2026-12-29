import { useEffect, useState } from "react";
import { apiRequest } from "../../api";
import Pagination from "../../components/Pagination";
import "./AdminServices.css";
import "./AdminMessages.css";
import { Search } from "lucide-react";
const PAGE_SIZE = 10;

const TABS = [
  { value: "inbox", label: "inbox" },
  { value: "unread", label: "unread" },
  { value: "archived", label: "archived" },
];

const EMPTY_TEXT = {
  inbox: "No messages in the inbox.",
  unread: "You have read every message. 🎉",
  archived: "No archived messages.",
};

function formatDate(value) {
  return new Date(value).toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

// Does this message still belong in the tab the admin is looking at?
function fitsTab(message, tab) {
  if (tab === "archived") return message.is_archived;
  if (tab === "unread") return !message.is_archived && !message.is_read;
  return !message.is_archived;
}

function AdminMessages() {
  const [messages, setMessages] = useState([]);
  const [tab, setTab] = useState("inbox");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [reload, setReload] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    // Wait a little after the last key press before asking the backend
    const timer = setTimeout(() => {
      setLoading(true);
      setError("");

      const params = new URLSearchParams({ status: tab, page, page_size: PAGE_SIZE });
      if (search.trim()) {
        params.set("search", search.trim());
      }

      apiRequest(`/messages?${params}`)
        .then((data) => {
          if (ignore) return;
          setMessages(data.items);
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
  }, [tab, search, page, reload]);

  // A new tab or a new search starts again from page 1
  function changeTab(value) {
    setTab(value);
    setPage(1);
  }

  function changeSearch(value) {
    setSearch(value);
    setPage(1);
  }

  // When a message leaves this page, load the page again so it stays full.
  // If it was the last one on the page, go back one page.
  function afterRemove() {
    if (messages.length === 1 && page > 1) {
      setPage(page - 1);
    } else {
      setReload((r) => r + 1);
    }
  }

  async function updateMessage(message, changes) {
    setError("");
    try {
      const updated = await apiRequest(`/messages/${message.id}`, { method: "PATCH", body: changes });

      if (fitsTab(updated, tab)) {
        setMessages(messages.map((m) => (m.id === updated.id ? updated : m)));
      } else {
        afterRemove();
      }
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(message) {
    if (!window.confirm(`Delete the message from ${message.name}?`)) return;
    setError("");

    try {
      await apiRequest(`/messages/${message.id}`, { method: "DELETE" });
      afterRemove();
    } catch (err) {
      setError(err.message);
    }
  }

  const first = total === 0 ? 0 : (page - 1) * PAGE_SIZE + 1;
  const last = Math.min(page * PAGE_SIZE, total);

  return (
    <section>
      <h1>Messages</h1>

            <div className="users-header">
        <div className="messages-tabs">
          {TABS.map((item) => (
            <button
              key={item.value}
              type="button"
              className={tab === item.value ? "messages-tab active" : "messages-tab"}
              aria-pressed={tab === item.value}
              onClick={() => changeTab(item.value)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <label className="users-search">
          <Search size={18} aria-hidden="true" />
          <input
            type="search"
            placeholder="Search name, email or message..."
            aria-label="Search messages"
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
      {error && <p className="admin-error">{error}</p>}
      {!loading && !error && messages.length === 0 && (
        <p>{search.trim() ? "No messages match your search." : EMPTY_TEXT[tab]}</p>
      )}

      <ul className="admin-list">
        {messages.map((message) => (
          <li key={message.id} className={message.is_read ? "" : "message-unread"}>
            <div>
              {!message.is_read && <span className="message-dot" title="New message" />}
              <strong>{message.name}</strong>{" "}
              <a href={`mailto:${message.email}`} className="admin-meta">{message.email}</a>
              <span className="admin-meta"> · {formatDate(message.created_at)}</span>
              <p className="admin-message">{message.message}</p>
            </div>

            <div className="admin-row-actions">
              <button type="button" onClick={() => updateMessage(message, { is_read: !message.is_read })}>
                {message.is_read ? "Mark as unread" : "Mark as read"}
              </button>
              <button type="button" onClick={() => updateMessage(message, { is_archived: !message.is_archived })}>
                {message.is_archived ? "Unarchive" : "Archive"}
              </button>
              <button type="button" className="admin-danger" onClick={() => handleDelete(message)}>
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>

      <Pagination page={page} pages={pages} onChange={setPage} />
    </section>
  );
}

export default AdminMessages;