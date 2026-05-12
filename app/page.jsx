import LoginPage from "./components/auth/LoginPage";

export const metadata = {
  title: "Login",
  description: "Login to access the Arivelle admin dashboard.",
};

export default function Home() {
  return <LoginPage />;
}
