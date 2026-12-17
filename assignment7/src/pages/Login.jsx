import { useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { login as loginRequest } from "../api/authApi";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const { loginUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const redirectTo =
    location.state?.from?.pathname
      ? `${location.state.from.pathname}${location.state.from.search || ""}`
      : "/";

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage("");
    setSubmitting(true);

    try {
      const user = await loginRequest(username, password);
      loginUser(user);
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : "Failed to sign in"
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="page login-page">
      <h1>Sign In</h1>
      <p className="hint-text">
        Demo credentials: <strong>student@example.edu</strong> /{" "}
        <strong>demo123456</strong>
      </p>

      <form onSubmit={handleSubmit} className="login-form">
        <label className="filter-field">
          <span>Username (Student Email)</span>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            autoComplete="username"
          />
        </label>

        <label className="filter-field">
          <span>Password</span>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete="current-password"
          />
        </label>

        {errorMessage && (
          <p className="error-text" role="alert">
            {errorMessage}
          </p>
        )}

        <button type="submit" disabled={submitting}>
          {submitting ? "Signing in..." : "Login"}
        </button>
      </form>
    </section>
  );
}