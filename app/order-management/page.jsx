import OrderManagementPage from "../components/orders/OrderManagementPage";

export const metadata = {
  title: "Order Management",
  description: "Arivelle order management screen with order summary cards, order table, filters, and actions.",
};

export default function OrderManagementRoute() {
  return <OrderManagementPage />;
}
