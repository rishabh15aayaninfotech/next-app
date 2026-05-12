import { products } from "../../data/dashboardData";

export default function BestSellingProducts() {
  return (
    <div className="admin-panel">
      <div className="admin-panel__head">
        <h3>Best selling product</h3>
        <button type="button" className="admin-filter-button">
          Filter
          <i className="bi bi-funnel"></i>
        </button>
      </div>

      <div className="table-responsive admin-table-wrap">
        <table className="table admin-table admin-products-table">
          <thead>
            <tr>
              <th>PRODUCT</th>
              <th>TOTAL ORDER</th>
              <th>STATUS</th>
              <th>PRICE</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.name}>
                <td>
                  <div className="admin-product-cell">
                    <div className={`admin-thumb admin-thumb--${product.icon}`}></div>
                    <span>{product.name}</span>
                  </div>
                </td>
                <td>{product.orders}</td>
                <td>
                  <span className={`admin-status admin-status--${product.tone}`}>
                    <span className="admin-status__dot"></span>
                    {product.status}
                  </span>
                </td>
                <td className="admin-price">{product.price}</td>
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
