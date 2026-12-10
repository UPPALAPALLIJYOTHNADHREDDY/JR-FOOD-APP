import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);
const USERS_KEY = "plateful-users";
const SESSION_KEY = "plateful-session";

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage can be blocked (private mode); the app still works for this visit.
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => read(SESSION_KEY, null));

  function startSession(account) {
    const session = { name: account.name, email: account.email };
    write(SESSION_KEY, session);
    setUser(session);
  }

  function signup(name, email, password) {
    const users = read(USERS_KEY, []);
    const cleanEmail = email.trim().toLowerCase();
    if (users.some((u) => u.email === cleanEmail)) {
      return { ok: false, error: "An account with this email already exists." };
    }
    const account = { name: name.trim(), email: cleanEmail, password };
    write(USERS_KEY, [...users, account]);
    startSession(account);
    return { ok: true };
  }

  function login(email, password) {
    const users = read(USERS_KEY, []);
    const cleanEmail = email.trim().toLowerCase();
    const account = users.find((u) => u.email === cleanEmail && u.password === password);
    if (!account) {
      return { ok: false, error: "Wrong email or password." };
    }
    startSession(account);
    return { ok: true };
  }

  function logout() {
    try {
      localStorage.removeItem(SESSION_KEY);
    } catch {
      // ignore
    }
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, signup, login, logout }}>{children}</AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
