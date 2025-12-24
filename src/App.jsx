import { useEffect, useState } from "react";
import LoginForm from "./LoginForm";
import { fetchProtectedData, loginAdmin } from "./api";

export default function App() {
  const [token, setToken] = useState("");
  const [secureData, setSecureData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (credentials) => {
    setLoading(true);
    setError("");
    setSecureData(null);

    try {
      const result = await loginAdmin(credentials);
      const receivedToken = result?.token || result?.data?.token;

      if (!receivedToken) {
        throw new Error("Login succeeded but no token was returned.");
      }

      setToken(receivedToken);
    } catch (err) {
      setError(err?.message || "Login failed");
      setToken("");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!token) return;

    const loadProtectedData = async () => {
      setLoading(true);
      setError("");

      try {
        const data = await fetchProtectedData(token);
        setSecureData(data);
      } catch (err) {
        setError(err?.message || "Failed to fetch protected data");
        setSecureData(null);
      } finally {
        setLoading(false);
      }
    };

    loadProtectedData();
  }, [token]);

  const handleLogout = () => {
    setToken("");
    setSecureData(null);
    setError("");
  };

  return (
    <div className="app-shell">
      <div className="card">
        <h1>Admin Login</h1>
        <p className="muted">
          Sign in to receive a token, then we will use that token to call the
          protected API automatically.
        </p>

        {!token ? (
          <LoginForm onSubmit={handleLogin} loading={loading} error={error} />
        ) : (
          <div className="secure-area">
            <div className="token-row">
              <span className="label">Token</span>
              <code className="token">{token}</code>
            </div>

            {loading && <div className="status">Loading secure data…</div>}
            {error && <div className="error">{error}</div>}

            {secureData && (
              <pre className="data-block">
                {JSON.stringify(secureData, null, 2)}
              </pre>
            )}

            <div className="actions">
              <button type="button" className="secondary" onClick={handleLogout}>
                Logout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
