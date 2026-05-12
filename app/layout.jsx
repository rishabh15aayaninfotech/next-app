import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./globals.css";
import "./styles/admin-dashboard.css";

export const metadata = {
  title: {
    default: "Arivelle Admin",
    template: "%s | Arivelle Admin",
  },
  description: "Structured admin dashboard built with Next.js and Bootstrap.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
