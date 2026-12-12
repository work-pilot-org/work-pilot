import { AuthShell } from "@/components/auth/AuthShell";
import { AuthHeading } from "@/components/auth/AuthFields";
import ForgotPasswordForm from "@/components/auth/ForgotPasswordForm";

export const metadata = { title: "Forgot password | WorkPilot" };

export default function ForgotPasswordPage() {
  return (
    <AuthShell>
      <AuthHeading title="Forgot your password?">Enter your work email to request a reset link.</AuthHeading>
      <ForgotPasswordForm />
    </AuthShell>
  );
}
