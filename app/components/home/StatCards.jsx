import { statCards } from "../../data/dashboardData";

export default function StatCards() {
  return (
    <div className="row g-3">
      {statCards.map((card) => (
        <div key={card.title} className="col-12 col-xl-4">
          <div className="admin-panel admin-stat-card">
            <div className="admin-panel__head">
              <div>
                <h3>{card.title}</h3>
                <p>{card.period}</p>
              </div>
              <button type="button" className="admin-menu-button" aria-label={`More options for ${card.title}`}>
                <i className="bi bi-three-dots-vertical"></i>
              </button>
            </div>

            {!card.split ? (
              <>
                <div className="admin-stat-card__value-row">
                  <div className="admin-stat-card__value">{card.mainValue}</div>
                  <div className="admin-stat-card__meta">
                    <span>{card.suffix}</span>
                    <span className={`admin-change is-${card.changeDirection}`}>
                      <i className={`bi ${card.changeDirection === "up" ? "bi-arrow-up" : "bi-arrow-down"}`}></i>
                      {card.change}
                    </span>
                  </div>
                </div>
                <div className="admin-stat-card__foot">
                  <span>{card.previousLabel}</span>
                  <strong>{card.previousValue}</strong>
                </div>
              </>
            ) : (
              <div className="admin-stat-split">
                <div>
                  <span className="admin-stat-split__label">Pending</span>
                  <div className="admin-stat-split__row">
                    <strong>{card.pending.value}</strong>
                    <span>{card.pending.sub}</span>
                  </div>
                </div>
                <div className="admin-stat-split__divider"></div>
                <div>
                  <span className="admin-stat-split__label">Canceled</span>
                  <div className="admin-stat-split__row">
                    <strong className="is-danger">{card.canceled.value}</strong>
                    <span className="admin-change is-down">
                      <i className="bi bi-arrow-down"></i>
                      {card.canceled.change}
                    </span>
                  </div>
                </div>
              </div>
            )}

            <div className="admin-panel__actions">
              <button type="button" className="admin-outline-button">
                Details
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
