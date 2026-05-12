import { topCategories, vendors } from "../../data/dashboardData";

export default function TopPerformerPanel() {
  return (
    <div className="admin-panel admin-top-performer">
      <div className="admin-panel__head">
        <h3>Top Performer</h3>
      </div>

      <div className="admin-side-block">
        <span className="admin-side-block__label">Categories</span>
        <div className="admin-category-list">
          {topCategories.map((item) => (
            <button key={item.title} type="button" className="admin-category-card">
              <div className="admin-category-card__left">
                <div className="admin-category-icon">
                  <i className={`bi ${item.icon}`}></i>
                </div>
                <span>{item.title}</span>
              </div>
              <i className="bi bi-chevron-right"></i>
            </button>
          ))}
        </div>
        <a href="#" className="admin-side-link">
          See more
        </a>
      </div>

      <div className="admin-side-block">
        <span className="admin-side-block__label">Vendor</span>
        <div className="admin-vendor-list">
          {vendors.map((vendor) => (
            <div key={vendor.image} className="admin-vendor-row">
              <div className="admin-vendor-row__left">
                <div className={`admin-vendor-image admin-vendor-image--${vendor.image}`}></div>
                <div>
                  <strong>{vendor.name}</strong>
                  <span>{vendor.category}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <a href="#" className="admin-side-link">
          See more
        </a>
      </div>
    </div>
  );
}
