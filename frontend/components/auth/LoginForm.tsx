"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { ArrowLeft } from "lucide-react";
import { executeLogin } from "@/use-cases/auth/login";
import { executeMfaLogin } from "@/use-cases/auth/mfa";
import { useAuthStore } from "@/store/authStore";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { getTenantDomainUrl } from "@/lib/auth";
import { AuthField, AuthHeading, AuthSubmit, SwitchAuth } from "./AuthFields";

const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid work email address."),
  password: z.string().min(1, "Enter your password."),
  totpCode: z.string().optional().or(z.literal("")),
});

type LoginFormData = z.infer<typeof loginSchema>;

export const LoginForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [preAuthToken, setPreAuthToken] = useState<string | null>(null);
  const router = useRouter();
  const { isLoading, error, isAuthenticated, isInitialized } = useAuthStore();

  useEffect(() => {
    if (isInitialized && isAuthenticated) {
      router.replace("/dashboard");
    }
  }, [isInitialized, isAuthenticated, router]);

  const {
    register,
    handleSubmit,
    setValue,
    setError,
    clearErrors,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "", totpCode: "" },
  });

  const onSubmit = async (data: LoginFormData) => {
    try {
      if (preAuthToken) {
        if (!data.totpCode || !/^\d{6}$/.test(data.totpCode)) {
          setError("totpCode", { message: "Enter all six digits." }, { shouldFocus: true });
          return;
        }
        const result = await executeMfaLogin({ preauth_token: preAuthToken, code: data.totpCode });
        handleLoginSuccess({ ...result, requires_mfa: false });
      } else {
        if (!data.email || !data.password) return;
        const result = await executeLogin({ email: data.email, password: data.password });
        
        if ("mfa_required" in result && result.mfa_required) {
          setShowPassword(false);
          setPreAuthToken(result.preauth_token);
          return;
        }
        
        handleLoginSuccess(result as any);
      }
    } catch {
      // The login use cases expose the error through the auth store.
    }
  };

  const handleLoginSuccess = (result: any) => {
    if (result.user?.domain) {
      let url = getTenantDomainUrl(result.user.domain, "/dashboard");
      if (result.ssoToken) {
        url += `?sso_token=${result.ssoToken}`;
      }
      window.location.assign(url);
    } else {
      router.push("/dashboard");
    }
  };

  return (
    <>
      <AuthHeading title={preAuthToken ? "Verify your identity" : "Welcome back"}>
        {preAuthToken ? "Enter the six-digit code from your authenticator app." : "Sign in to your WorkPilot workspace."}
      </AuthHeading>
      <form className="space-y-5" noValidate onSubmit={handleSubmit(onSubmit)}>
        {preAuthToken ? (
          <AuthField key="code" id="totpCode" label="Verification code" type="text" inputMode="numeric"
            autoComplete="one-time-code" autoFocus maxLength={6} placeholder="000000"
            className="text-center tabular-nums tracking-[0.3em]" error={errors.totpCode?.message}
            {...register("totpCode", {
              onChange: e => setValue("totpCode", e.target.value.replace(/\D/g, "")),
            })} />
        ) : (
          <>
            <AuthField id="email" label="Work email" type="email" autoComplete="username" autoCapitalize="none"
              placeholder="you@company.com" error={errors.email?.message} {...register("email")} />
            <AuthField id="password" label="Password" type={showPassword ? "text" : "password"}
              autoComplete="current-password" placeholder="Enter your password" error={errors.password?.message}
              reveal={showPassword} onReveal={() => setShowPassword(!showPassword)}
              action={<Link href="/forgot-password" className="text-[13px] text-primary hover:underline">Forgot password?</Link>}
              {...register("password")} />
          </>
        )}
        {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-destructive">{error}</p>}
        <AuthSubmit loading={isLoading}>
          {preAuthToken ? (isLoading ? "Verifying…" : "Verify and sign in") : (isLoading ? "Signing in…" : "Sign in")}
        </AuthSubmit>
      </form>
      {preAuthToken ? (
        <button type="button" disabled={isLoading} className="mx-auto mt-6 flex items-center gap-2 text-sm font-medium text-primary hover:underline"
          onClick={() => {
            setPreAuthToken(null);
            setValue("totpCode", "");
            clearErrors();
            useAuthStore.getState().setError(null);
          }}>
          <ArrowLeft className="size-4" /> Back to sign in
        </button>
      ) : <SwitchAuth />}
    </>
  );
};
