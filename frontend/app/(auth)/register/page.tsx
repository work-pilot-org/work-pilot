import { AuthShell } from "@/components/auth/AuthShell";
import RegisterForm from "@/components/auth/RegisterForm";

export const metadata = { title: "Create a workspace | WorkPilot" };

export default function RegisterPage() {
  return <AuthShell scene="register"><RegisterForm /></AuthShell>;
}
