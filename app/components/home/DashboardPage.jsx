import AdminShell from "../shared/AdminShell";
import AlertsPanel from "./AlertsPanel";
import BestSellingProducts from "./BestSellingProducts";
import InsightsPanel from "./InsightsPanel";
import RevenueChart from "./RevenueChart";
import StatCards from "./StatCards";
import TopPerformerPanel from "./TopPerformerPanel";
import TransactionsPanel from "./TransactionsPanel";

export default function DashboardPage() {
  return (
    <AdminShell title="Dashboard">
      <StatCards />

      <div className="row g-3 mt-1">
        <div className="col-12 col-xxl-8">
          <RevenueChart />
        </div>
        <div className="col-12 col-xxl-4">
          <InsightsPanel />
        </div>
      </div>

      <div className="row g-3 mt-1">
        <div className="col-12 col-xxl-9">
          <TransactionsPanel />
        </div>
        <div className="col-12 col-xxl-3">
          <AlertsPanel />
        </div>
      </div>

      <div className="row g-3 mt-1">
        <div className="col-12 col-xxl-8">
          <BestSellingProducts />
        </div>
        <div className="col-12 col-xxl-4">
          <TopPerformerPanel />
        </div>
      </div>
    </AdminShell>
  );
}
