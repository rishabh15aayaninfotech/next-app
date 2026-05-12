"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { ADMIN_AUTH_KEY, ADMIN_EMAIL_KEY, ADMIN_THEME_KEY } from "../../lib/auth";

export default function LoginPage() {
  const router = useRouter();
  const isClient = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") {
      return "light";
    }

    const savedTheme = window.localStorage.getItem(ADMIN_THEME_KEY);
    return savedTheme === "dark" ? "dark" : "light";
  });
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isClient) {
      return;
    }

    document.body.dataset.theme = theme;

    if (window.localStorage.getItem(ADMIN_AUTH_KEY) === "true") {
      router.replace("/dashboard");
    }

    return () => {
      delete document.body.dataset.theme;
    };
  }, [isClient, router, theme]);

  useEffect(() => {
    if (!isClient) {
      return;
    }

    window.localStorage.setItem(ADMIN_THEME_KEY, theme);
    document.body.dataset.theme = theme;
  }, [isClient, theme]);

  function handleSubmit(event) {
    event.preventDefault();

    if (!form.email.trim() || !form.password.trim()) {
      setError("Please enter your email and password.");
      return;
    }

    window.localStorage.setItem(ADMIN_AUTH_KEY, "true");
    window.localStorage.setItem(ADMIN_EMAIL_KEY, form.email.trim());
    router.replace("/dashboard");
  }

  if (!isClient) {
    return <div className="admin-auth-loading">Loading...</div>;
  }

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        <div className="admin-login-card__top">
          <div>
            <span className="admin-login-kicker">Welcome back</span>
            <h1>Login to Arivelle Admin</h1>
            <p>Use your admin account to continue to the dashboard.</p>
          </div>

          <button
            type="button"
            className="admin-login-theme-toggle"
            aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
            onClick={() => setTheme((currentTheme) => (currentTheme === "light" ? "dark" : "light"))}
          >
            <i className={`bi ${theme === "light" ? "bi-moon-stars" : "bi-brightness-high"}`}></i>
          </button>
        </div>

        <form className="admin-login-form" onSubmit={handleSubmit}>
          <label>
            Email
            <input
              type="email"
              placeholder="admin@arivelle.com"
              value={form.email}
              onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
            />
          </label>

          <label>
            Password
            <input
              type="password"
              placeholder="Enter your password"
              value={form.password}
              onChange={(event) =>
                setForm((current) => ({ ...current, password: event.target.value }))
              }
            />
          </label>

          {error ? <p className="admin-login-error">{error}</p> : null}

          <button type="submit" className="admin-login-submit">
            Login
          </button>
        </form>

        <div className="admin-login-help">
          Demo login: enter any email and password to continue.
        </div>
      </div>
    </div>
  );
}
