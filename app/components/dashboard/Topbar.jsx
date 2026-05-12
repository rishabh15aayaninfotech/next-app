export default function Topbar({ title = "Dashboard", theme = "light", onToggleTheme }) {
  return (
    <header className="admin-topbar">
      <h2 className="admin-page-title">{title}</h2>

      <div className="admin-topbar__actions">
        <div className="admin-search">
          <input type="text" placeholder="Search data, users, or reports" />
          <i className="bi bi-search"></i>
        </div>

        <div className="admin-header-icons">
          <button type="button" className="admin-icon-button" aria-label="Notifications">
            <i className="bi bi-bell"></i>
            <span className="admin-dot"></span>
          </button>
          <button
            type="button"
            className="admin-icon-button admin-theme-button"
            aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
            onClick={onToggleTheme}
          >
            <i className={`bi ${theme === "light" ? "bi-moon-stars" : "bi-brightness-high"}`}></i>
          </button>
          <div className="admin-avatar is-large">AK</div>
        </div>
      </div>
    </header>
  );
}
