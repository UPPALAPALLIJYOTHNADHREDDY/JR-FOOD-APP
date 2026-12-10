import { useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Login() {
  const { user, login, signup } = useAuth();
  const location = useLocation();
  const redirectTo = location.state?.from || "/";

  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // Already signed in (or just signed in): go back to where the person came from.
  if (user) {
    return <Navigate to={redirectTo} replace />;
  }

  const isSignup = mode === "signup";

  function handleSubmit(event) {
    event.preventDefault();
    setError("");
    if (isSignup && password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    const result = isSignup ? signup(name, email, password) : login(email, password);
    if (!result.ok) {
      setError(result.error);
    }
  }

  function switchMode() {
    setMode(isSignup ? "login" : "signup");
    setError("");
  }

  return (
    <div className="auth-box">
      <h1 className="page-title">{isSignup ? "Create account" : "Log in"}</h1>
      <form onSubmit={handleSubmit} className="auth-form">
        {isSignup && (
          <label>
            Name
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
          </label>
        )}
        <label>
          Email
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </label>
        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>
        {error && (
          <p className="auth-error" role="alert">
            {error}
          </p>
        )}
        <button type="submit" className="btn btn-primary btn-full">
          {isSignup ? "Sign up" : "Log in"}
        </button>
      </form>
      <p className="auth-switch">
        {isSignup ? "Already have an account?" : "New here?"}{" "}
        <button type="button" className="text-btn" onClick={switchMode}>
          {isSignup ? "Log in" : "Create an account"}
        </button>
      </p>
    </div>
  );
}
