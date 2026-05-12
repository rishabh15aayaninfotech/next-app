"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { usePathname, useRouter } from "next/navigation";
import Sidebar from "../dashboard/Sidebar";
import Topbar from "../dashboard/Topbar";
import {
  ADMIN_AUTH_KEY,
  ADMIN_EMAIL_KEY,
  ADMIN_SIDEBAR_KEY,
  ADMIN_THEME_KEY,
} from "../../lib/auth";

export default function AdminShell({ title, children }) {
  const pathname = usePathname();
  const router = useRouter();
  const isClient = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const [authenticated, setAuthenticated] = useState(() => {
    if (typeof window === "undefined") {
      return false;
    }

    return window.localStorage.getItem(ADMIN_AUTH_KEY) === "true";
  });
  const [collapsed, setCollapsed] = useState(() => {
    if (typeof window === "undefined") {
      return false;
    }

    return window.localStorage.getItem(ADMIN_SIDEBAR_KEY) === "true";
  });
  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") {
      return "light";
    }

    const savedTheme = window.localStorage.getItem(ADMIN_THEME_KEY);
    return savedTheme === "dark" ? "dark" : "light";
  });

  useEffect(() => {
    if (!isClient) {
      return;
    }

    window.localStorage.setItem(ADMIN_SIDEBAR_KEY, String(collapsed));
  }, [collapsed, isClient]);

  useEffect(() => {
    if (!isClient) {
      return;
    }

    if (!authenticated) {
      router.replace("/");
    }
  }, [authenticated, isClient, pathname, router]);

  useEffect(() => {
    if (!isClient) {
      return;
    }

    window.localStorage.setItem(ADMIN_THEME_KEY, theme);
    document.body.dataset.theme = theme;

    return () => {
      delete document.body.dataset.theme;
    };
  }, [isClient, theme]);

  function handleLogout() {
    window.localStorage.removeItem(ADMIN_AUTH_KEY);
    window.localStorage.removeItem(ADMIN_EMAIL_KEY);
    setAuthenticated(false);
    router.replace("/");
  }

  if (!isClient || !authenticated) {
    return <div className="admin-auth-loading">Loading...</div>;
  }

  return (
    <div
      className={`admin-dashboard ${collapsed ? "is-collapsed" : ""}`}
      data-theme={theme}
    >
      <Sidebar
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed((value) => !value)}
        onLogout={handleLogout}
      />

      <div className="admin-main">
        <Topbar
          title={title}
          theme={theme}
          onToggleTheme={() =>
            setTheme((currentTheme) => (currentTheme === "light" ? "dark" : "light"))
          }
        />
        <div className="admin-content container-fluid">{children}</div>
      </div>
    </div>
  );
}
