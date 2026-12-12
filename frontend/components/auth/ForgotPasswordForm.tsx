"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { forgotPasswordUseCase } from "@/use-cases/auth/forgotPassword";
import Link from "next/link";
import { AuthField, AuthSubmit } from "./AuthFields";

const forgotPasswordSchema = z.object({
  email: z.string().trim().min(1, "Email is required").email("Invalid email address"),
});

type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;

export default function ForgotPasswordForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: "" },
  });

  const onSubmit = async (data: ForgotPasswordFormData) => {
    if (isLoading) return;
    setIsLoading(true);
    setError(null);
    setSuccessMsg(null);

    const result = await forgotPasswordUseCase(data);

    if (!result.success) {
      setError(result.error || "An error occurred");
    } else {
      setSuccessMsg(result.data?.message || "If an account exists, a password reset email has been sent.");
    }
    setIsLoading(false);
  };

  return (
    <form noValidate className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
      <AuthField id="email" label="Work email" type="email" autoComplete="email"
        placeholder="you@company.com" error={errors.email?.message} {...register("email")} />
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
      {successMsg && <p role="status" className="rounded-xl bg-teal-50 p-4 text-sm text-primary">{successMsg}</p>}
      <AuthSubmit loading={isLoading}>{isLoading ? "Sending…" : successMsg ? "Send another link" : "Send reset link"}</AuthSubmit>
      <Link href="/login" className="block text-center text-sm font-medium text-primary hover:underline">Back to sign in</Link>
    </form>
  );
}
