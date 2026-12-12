import { AuthShell } from "@/components/auth/AuthShell";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata = { title: "Sign in | WorkPilot" };

export default function LoginPage() {
  return <AuthShell scene="login"><LoginForm /></AuthShell>;
}
