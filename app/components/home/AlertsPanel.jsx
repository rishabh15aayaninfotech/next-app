import { alerts } from "../../data/dashboardData";

export default function AlertsPanel() {
  return (
    <div className="admin-panel admin-alerts-panel">
      <div className="admin-panel__head">
        <h3>Actionable Alerts</h3>
        <a href="#" className="admin-text-link">
          View all notification
        </a>
      </div>

      <div className="admin-alert-list">
        {alerts.map((alert) => (
          <div key={alert.title + alert.action} className="admin-alert-card">
            <div className={`admin-alert-icon is-${alert.color}`}>
              <i className={`bi ${alert.icon}`}></i>
            </div>
            <div>
              <div className={`admin-alert-title is-${alert.color}`}>{alert.title}</div>
              <p>{alert.description}</p>
              <a href="#" className={`admin-alert-link is-${alert.color}`}>
                {alert.action}
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
