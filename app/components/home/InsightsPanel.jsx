import { activityBars, countries } from "../../data/dashboardData";

export default function InsightsPanel() {
  return (
    <div className="admin-panel admin-insights-panel">
      <div className="admin-panel__head">
        <div>
          <a href="#" className="admin-mini-link">
            Users in last 30 minutes
          </a>
          <div className="admin-insight-value">21.5K</div>
        </div>
        <button type="button" className="admin-menu-button" aria-label="Insight options">
          <i className="bi bi-three-dots-vertical"></i>
        </button>
      </div>

      <div className="admin-insight-subtitle">Users per minute</div>
      <div className="admin-bars">
        {activityBars.map((height, index) => (
          <span key={`${height}-${index}`} style={{ height: `${height}%` }}></span>
        ))}
      </div>

      <div className="admin-country-header">
        <h4>User by Country</h4>
        <span>Sales</span>
      </div>

      <div className="admin-country-list">
        {countries.map((country) => (
          <div key={country.label} className="admin-country-item">
            <div className="admin-country-meta">
              <div className={`admin-flag admin-flag--${country.flag}`}></div>
              <div>
                <strong>{country.sales}</strong>
                <span>{country.label}</span>
              </div>
            </div>
            <div className="admin-country-bars">
              <div className="admin-country-track">
                <div className="admin-country-fill" style={{ width: country.width }}></div>
              </div>
              <span className={`admin-change ${country.trend === "up" ? "is-up" : "is-down"}`}>
                <i className={`bi ${country.trend === "up" ? "bi-arrow-up" : "bi-arrow-down"}`}></i>
                {country.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      <button type="button" className="admin-outline-button admin-full-button">
        View Insight
      </button>
    </div>
  );
}
