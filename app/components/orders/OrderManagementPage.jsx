import { orderRows, orderStats, orderTabs } from "../../data/dashboardData";
import AdminShell from "../shared/AdminShell";

function OrderStats() {
  return (
    <div className="row g-3">
      {orderStats.map((card) => (
        <div key={card.title} className="col-12 col-xl-3">
          <div className="admin-panel admin-order-stat-card">
            <div className="admin-panel__head">
              <h3>{card.title}</h3>
              <button type="button" className="admin-menu-button" aria-label={`More options for ${card.title}`}>
                <i className="bi bi-three-dots-vertical"></i>
              </button>
            </div>
            <div className="admin-order-stat-card__value">
              {card.value}
              <span className={`admin-change ${card.tone === "up" ? "is-up" : "is-down"}`}>
                <i className={`bi ${card.tone === "up" ? "bi-arrow-up" : "bi-arrow-down"}`}></i>
                {card.change}
              </span>
            </div>
            <p>Last 7 days</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function productClass(icon) {
  return `admin-order-thumb admin-order-thumb--${icon}`;
}

function statusClass(tone) {
  return `admin-order-status admin-order-status--${tone}`;
}

function OrdersTableCard() {
  return (
    <div className="admin-panel admin-orders-panel">
      <div className="admin-orders-toolbar">
        <div className="admin-orders-tabs">
          {orderTabs.map((tab) => (
            <button key={tab.label} type="button" className={tab.active ? "is-active" : ""}>
              {tab.label}
            </button>
          ))}
        </div>

        <div className="admin-orders-tools">
          <div className="admin-orders-search">
            <input type="text" placeholder="Search order report" />
            <i className="bi bi-search"></i>
          </div>
          <button type="button" className="admin-square-button" aria-label="Filter">
            <i className="bi bi-funnel"></i>
          </button>
          <button type="button" className="admin-square-button" aria-label="Sort">
            <i className="bi bi-arrow-down-up"></i>
          </button>
          <button type="button" className="admin-square-button" aria-label="More actions">
            <i className="bi bi-three-dots"></i>
          </button>
        </div>
      </div>

      <div className="table-responsive admin-order-table-wrap">
        <table className="table admin-table admin-order-table">
          <thead>
            <tr>
              <th>No.</th>
              <th>Order Id</th>
              <th>Product</th>
              <th>Date</th>
              <th>Price</th>
              <th>Payment</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {orderRows.map((row) => (
              <tr key={row.orderId}>
                <td>
                  <div className="admin-order-number">
                    <input type="checkbox" />
                    <span>{row.id}</span>
                  </div>
                </td>
                <td>{row.orderId}</td>
                <td>
                  <div className="admin-order-product">
                    <div className={productClass(row.productIcon)}></div>
                    <span>{row.product}</span>
                  </div>
                </td>
                <td>{row.date}</td>
                <td>{row.price}</td>
                <td>
                  <span className={`admin-status admin-status--${row.paymentTone}`}>
                    <span className="admin-status__dot"></span>
                    {row.payment}
                  </span>
                </td>
                <td>
                  <span className={statusClass(row.statusTone)}>
                    <i className={`bi ${row.statusIcon}`}></i>
                    {row.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="admin-orders-pagination">
        <button type="button" className="admin-pagination-button">
          <i className="bi bi-arrow-left"></i>
          Previous
        </button>

        <div className="admin-pagination-pages">
          <button type="button" className="is-active">1</button>
          <button type="button">2</button>
          <button type="button">3</button>
          <button type="button">4</button>
          <button type="button">5</button>
          <button type="button">.....</button>
          <button type="button">24</button>
        </div>

        <button type="button" className="admin-pagination-button">
          Next
          <i className="bi bi-arrow-right"></i>
        </button>
      </div>
    </div>
  );
}

export default function OrderManagementPage() {
  return (
    <AdminShell title="Order Management">
      <div className="admin-section-head">
        <h2>Order List</h2>
        <div className="admin-section-head__actions">
          <button type="button" className="admin-primary-button">
            <i className="bi bi-plus-circle"></i>
            Add Order
          </button>
          <button type="button" className="admin-secondary-button">
            More Action
            <i className="bi bi-three-dots-vertical"></i>
          </button>
        </div>
      </div>

      <OrderStats />

      <div className="row g-3 mt-1">
        <div className="col-12">
          <OrdersTableCard />
        </div>
      </div>
    </AdminShell>
  );
}
