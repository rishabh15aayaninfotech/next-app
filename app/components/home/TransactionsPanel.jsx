import { transactions } from "../../data/dashboardData";

export default function TransactionsPanel() {
  return (
    <div className="admin-panel">
      <div className="admin-panel__head">
        <h3>Transaction</h3>
        <button type="button" className="admin-filter-button">
          Filter
          <i className="bi bi-funnel"></i>
        </button>
      </div>

      <div className="table-responsive admin-table-wrap">
        <table className="table admin-table">
          <thead>
            <tr>
              <th>No</th>
              <th>Id Customer</th>
              <th>Order Date</th>
              <th>Status</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((item) => (
              <tr key={`${item.customer}-${item.no}`}>
                <td>{item.no}</td>
                <td className="fw-semibold">{item.customer}</td>
                <td>{item.date}</td>
                <td>
                  <span className={`admin-status admin-status--${item.tone}`}>
                    <span className="admin-status__dot"></span>
                    {item.status}
                  </span>
                </td>
                <td className="fw-semibold">{item.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="admin-panel__actions">
        <button type="button" className="admin-outline-button">
          Details
        </button>
      </div>
    </div>
  );
}
