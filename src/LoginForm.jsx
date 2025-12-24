import { useState } from "react";

function LoginForm({ onSubmit, loading = false, error = "" }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit?.({ email, password });
  };

  const handleReset = () => {
    setEmail("");
    setPassword("");
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <label htmlFor="email">Admin Email</label>
      <input
        id="email"
        name="email"
        type="email"
        placeholder="admin@example.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <label htmlFor="password">Password</label>
      <input
        id="password"
        name="password"
        type="password"
        placeholder="••••••••"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      {error && <div className="error">{error}</div>}

      <div className="actions">
        <button type="submit" disabled={loading}>
          {loading ? "Signing in…" : "Login"}
        </button>
        <button
          type="button"
          className="secondary"
          onClick={handleReset}
          disabled={loading}
        >
          Reset
        </button>
      </div>
    </form>
  );
}

export default LoginForm;