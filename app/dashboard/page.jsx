import DashboardPage from "../components/home/DashboardPage";

export const metadata = {
  title: "Dashboard",
  description: "Arivelle admin dashboard with analytics, transactions, inventory, and alerts.",
};

export default function DashboardRoute() {
  return <DashboardPage />;
}
