import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";
import { apiRequest } from "../../api";
import Logo from "../../components/Logo";
import "./Login.css";

function SetPassword() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");

  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [done, setDone] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (password !== confirm) {
      setError("The two passwords do not match.");
      return;
    }

    setSaving(true);
    try {
      await apiRequest("/auth/set-password", { method: "POST", body: { token, password } });
      setDone(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  if (!token) {
    return (
      <div className="login-page">
        <div className="login-card">
          <div className="login-logo">
            <Logo size={56} />
          </div>
          <h1>Invalid link</h1>
          <p className="login-hint">This link has no invite in it. Ask the admin to send you a new invite.</p>
          <Link to="/" className="login-back">← Back to website</Link>
        </div>
      </div>
    );
  }

  if (done) {
    return (
      <div className="login-page">
        <div className="login-card">
          <div className="login-logo">
            <Logo size={56} />
          </div>
          <h1>Password set!</h1>
          <p className="login-hint">You can now log in with your email and your new password.</p>
          <button type="button" onClick={() => navigate("/login")}>Go to log in</button>
        </div>
      </div>
    );
  }

  return (
    <div className="login-page">
      <form className="login-card" onSubmit={handleSubmit}>
        <div className="login-logo">
          <Logo size={56} />
        </div>
        <h1>Set your password</h1>
        <p className="login-hint">Welcome to the Ebtikar AI team. Choose a password with at least 8 characters.</p>

        <label>
          New password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength={8}
            maxLength={128}
            autoComplete="new-password"
            required
          />
        </label>

        <label>
          Repeat the password
          <input
            type="password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            autoComplete="new-password"
            required
          />
        </label>

        {error && <p className="login-error">{error}</p>}

        <button type="submit" disabled={saving}>
          {saving ? "Saving..." : "Set password"}
        </button>
      </form>
    </div>
  );
}

export default SetPassword;