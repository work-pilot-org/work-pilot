import { AuthShell } from "@/components/auth/AuthShell";
import { AuthHeading } from "@/components/auth/AuthFields";
import ResetPasswordForm from "@/components/auth/ResetPasswordForm";

export const metadata = { title: "Reset password | WorkPilot" };

export default async function ResetPasswordPage({ searchParams }: {
  searchParams: Promise<{ token?: string | string[] }>;
}) {
  const { token } = await searchParams;
  const value = typeof token === "string" ? token : "";
  return (
    <AuthShell>
      <AuthHeading title={value ? "Reset your password" : "Reset link missing"}>
        {value ? "Choose a new password for your WorkPilot account." : "A recovery link is required to change your password."}
      </AuthHeading>
      <ResetPasswordForm token={value} />
    </AuthShell>
  );
}
