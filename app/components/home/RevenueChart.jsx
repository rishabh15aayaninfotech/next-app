export default function RevenueChart() {
  return (
    <div className="admin-panel admin-revenue-panel">
      <div className="admin-panel__head">
        <h3>Revenue Overview</h3>
        <div className="admin-panel__tools">
          <div className="admin-segmented">
            <button type="button" className="is-active">
              This week
            </button>
            <button type="button">Last week</button>
          </div>
          <button type="button" className="admin-menu-button" aria-label="Revenue options">
            <i className="bi bi-three-dots-vertical"></i>
          </button>
        </div>
      </div>

      <div className="admin-chart-wrapper">
        <div className="admin-chart-axis">
          <span>$50k</span>
          <span>$40k</span>
          <span>$30k</span>
          <span>$20k</span>
          <span>$10k</span>
          <span>$0k</span>
        </div>

        <div className="admin-chart-canvas">
          <svg viewBox="0 0 760 340" preserveAspectRatio="none" className="admin-revenue-svg">
            <defs>
              <linearGradient id="chartGradient" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="rgba(38, 42, 50, 0.30)" />
                <stop offset="100%" stopColor="rgba(255, 255, 255, 0)" />
              </linearGradient>
            </defs>
            <path
              d="M10 175
              C45 165, 35 40, 92 58
              S155 115, 188 98
              S227 228, 280 86
              S342 256, 388 190
              S454 130, 501 136
              S556 307, 620 276
              S684 46, 748 26
              L748 340 L10 340 Z"
              fill="url(#chartGradient)"
            />
            <path
              d="M10 175
              C45 165, 35 40, 92 58
              S155 115, 188 98
              S227 228, 280 86
              S342 256, 388 190
              S454 130, 501 136
              S556 307, 620 276
              S684 46, 748 26"
              fill="none"
              stroke="#686868"
              strokeWidth="3.4"
              strokeLinecap="round"
            />
          </svg>

          <div className="admin-chart-days">
            <span>Sun</span>
            <span>Mon</span>
            <span>Tue</span>
            <span className="is-active">Wed</span>
            <span>Thu</span>
            <span>Fri</span>
            <span>Sat</span>
          </div>
        </div>
      </div>
    </div>
  );
}
