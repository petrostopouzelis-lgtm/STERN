import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/admin-auth";
import LoginForm from "../_components/LoginForm";

export const instant = false; // behind the login, rendered per request

export const metadata = { title: "Anmelden / Log in" };

export default async function AdminLoginPage() {
  if (await isAdmin()) redirect("/admin");
  return (
    <main className="admin-login">
      <h1 style={{ marginBottom: 24 }}>STERN Admin</h1>
      <LoginForm />
    </main>
  );
}
