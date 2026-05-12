"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { sidebarSections } from "../../data/dashboardData";

export default function Sidebar({ collapsed = false, onToggleCollapse, onLogout }) {
  const pathname = usePathname();

  return (
    <aside className="admin-sidebar">
      <div className="admin-sidebar__header">
        <div className="admin-brand-row">
          <h1>Arivelle</h1>
          <button
            className="admin-icon-button"
            type="button"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            onClick={onToggleCollapse}
          >
            <i className={`bi ${collapsed ? "bi-layout-sidebar" : "bi-layout-sidebar-inset"}`}></i>
          </button>
        </div>
      </div>

      <div className="admin-sidebar__content">
        {sidebarSections.map((section) => (
          <div key={section.title} className="admin-sidebar__section">
            <span className="admin-sidebar__label">{section.title}</span>
            <div className="admin-nav-list">
              {section.items.map((item) => (
                <Link
                  key={item.label}
                  href={item.href || "#"}
                  className={`admin-nav-item ${pathname === item.href ? "is-active" : ""} ${!item.href ? "is-disabled" : ""}`}
                  title={collapsed ? item.label : undefined}
                >
                  <i className={`bi ${item.icon}`}></i>
                  <span>{item.label}</span>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="admin-sidebar__footer">
        <div className="admin-profile">
          <div className="admin-avatar">AK</div>
          <div>
            <div className="admin-profile__name">Aditya Kumar</div>
            <div className="admin-profile__mail">aditya@gmail.com</div>
          </div>
          <button
            type="button"
            className="admin-profile__logout"
            aria-label="Logout"
            onClick={onLogout}
          >
            <i className="bi bi-box-arrow-right"></i>
          </button>
        </div>

        <button type="button" className="admin-shop-card">
          <div className="admin-shop-card__left">
            <i className="bi bi-shop"></i>
            <span>Your Shop</span>
          </div>
          <i className="bi bi-arrow-up-right-square"></i>
        </button>
      </div>
    </aside>
  );
}
