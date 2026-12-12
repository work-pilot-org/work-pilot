"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import { resetPasswordUseCase } from "@/use-cases/auth/resetPassword";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AuthField, AuthSubmit } from "./AuthFields";

const resetPasswordSchema = z
  .object({
    new_password: z.string().min(8, "Password must be at least 8 characters long"),
    confirm_password: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.new_password === data.confirm_password, {
    message: "Passwords do not match",
    path: ["confirm_password"],
  });

type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>;

interface ResetPasswordFormProps {
  token: string;
}

export default function ResetPasswordForm({ token }: ResetPasswordFormProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { new_password: "", confirm_password: "" },
  });

  const onSubmit = async (data: ResetPasswordFormData) => {
    if (isLoading) return;
    if (!token) {
      setError("Reset token is missing. Please check your recovery email link.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setSuccessMsg(null);

    const result = await resetPasswordUseCase({
      token,
      new_password: data.new_password,
    });

    if (!result.success) {
      setError(result.error || "An error occurred");
      setIsLoading(false);
    } else {
      setSuccessMsg(result.data?.message || "Your password has been updated.");
      setTimeout(() => {
        router.replace("/login");
      }, 2500);
    }
  };

  if (!token || successMsg) {
    return (
      <div className="space-y-4 text-sm">
        <p role="status">{successMsg || "Open the link from your recovery email or request a new one."}</p>
        <Link className="inline-block font-semibold text-primary hover:underline" href={successMsg ? "/login" : "/forgot-password"}>
          {successMsg ? "Sign in" : "Request a new link"}
        </Link>
      </div>
    );
  }

  return (
    <form noValidate className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
      <AuthField id="new_password" label="New password" autoComplete="new-password" placeholder="At least 8 characters"
        type={showPassword ? "text" : "password"} reveal={showPassword} onReveal={() => setShowPassword(!showPassword)}
        error={errors.new_password?.message} {...register("new_password")} />
      <AuthField id="confirm_password" label="Confirm password" autoComplete="new-password" placeholder="Re-enter your password"
        type={showConfirmPassword ? "text" : "password"} reveal={showConfirmPassword} onReveal={() => setShowConfirmPassword(!showConfirmPassword)}
        error={errors.confirm_password?.message} {...register("confirm_password")} />
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
      <AuthSubmit loading={isLoading}>{isLoading ? "Updating…" : "Update password"}</AuthSubmit>
      <Link href="/forgot-password" className="block text-center text-sm font-medium text-primary hover:underline">Request a new link</Link>
    </form>
  );
}
