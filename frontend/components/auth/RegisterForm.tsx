"use client";

import { useState, useEffect } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Check, Circle, Sparkles, CircleCheck } from "lucide-react";
import { registerUseCase } from "@/use-cases/auth/register";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";
import { AuthField, AuthHeading, AuthSubmit, SwitchAuth } from "./AuthFields";

const rules = [
  { label: "8–128 characters", test: (s: string) => s.length >= 8 && s.length <= 128 },
  { label: "Upper & lowercase", test: (s: string) => /\p{Lu}/u.test(s) && /\p{Ll}/u.test(s) },
  { label: "Number", test: (s: string) => /\p{Nd}/u.test(s) },
  { label: "Symbol", test: (s: string) => /[^\p{L}\p{N}]/u.test(s) },
];

const registerSchema = z.object({
  company_name: z.string().trim().max(255).min(2, "Company name must be at least 2 characters"),
  full_name: z.string().trim().max(255).min(2, "Full name must be at least 2 characters"),
  email: z.string().trim().email("Please enter a valid email address"),
  password: z.string().refine(value => rules.every(rule => rule.test(value)), "Meet all four password requirements."),
  confirm_password: z.string().min(1, "Please confirm your password"),
}).refine((data) => data.password === data.confirm_password, {
  message: "Passwords do not match",
  path: ["confirm_password"],
});

type RegisterFormData = z.infer<typeof registerSchema>;

export default function RegisterForm() {
  const router = useRouter();
  const { isInitialized, isAuthenticated } = useAuthStore();
  
  useEffect(() => {
    if (isInitialized && isAuthenticated) {
      router.replace("/dashboard");
    }
  }, [isInitialized, isAuthenticated, router]);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: { company_name: "", full_name: "", email: "", password: "", confirm_password: "" },
  });

  const password = useWatch({ control, name: "password" });

  const generateAndSetPassword = () => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+";
    const bytes = crypto.getRandomValues(new Uint8Array(18));
    const pwd = Array.from(bytes, byte => chars[byte % chars.length]).join("") + "aA1!";
    setValue("password", pwd, { shouldValidate: true });
    setValue("confirm_password", pwd, { shouldValidate: true });
    setShowPassword(false);
    setShowConfirmPassword(false);
  };

  const clearPassword = () => {
    setValue("password", "", { shouldValidate: true });
    setValue("confirm_password", "", { shouldValidate: true });
    setShowPassword(false);
    setShowConfirmPassword(false);
  };

  const onSubmit = async (data: RegisterFormData) => {
    setIsLoading(true);
    setError(null);
    setSuccessMsg(null);

    const result = await registerUseCase(data);

    if (!result.success) {
      setError(result.error || "An error occurred");
      setIsLoading(false);
    } else {
      setSuccessMsg(result.data?.company_name
        ? `${result.data.company_name} is ready. Sign in with your work email to continue.`
        : "Your workspace is ready.");
      setTimeout(() => {
        router.push("/login");
      }, 3000);
    }
  };

  if (successMsg) {
    return (
      <div role="status">
        <CircleCheck className="mb-5 size-10 text-primary" />
        <AuthHeading title="Workspace created">{successMsg}</AuthHeading>
        <p className="text-sm text-muted-foreground">Taking you to sign in…</p>
      </div>
    );
  }

  return (
    <>
      <AuthHeading title="Create your workspace">Set up your company and your admin account.</AuthHeading>
      <form noValidate className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        <div className="grid gap-4 sm:grid-cols-2">
          <AuthField id="full_name" label="Full name" autoComplete="name" placeholder="Alex Morgan"
            error={errors.full_name?.message} {...register("full_name")} />
          <AuthField id="company_name" label="Company name" autoComplete="organization" placeholder="Acme"
            error={errors.company_name?.message} {...register("company_name")} />
        </div>
        <AuthField id="email" label="Work email" type="email" autoComplete="email" autoCapitalize="none"
          placeholder="you@company.com" error={errors.email?.message} {...register("email")} />
        <div>
          <AuthField id="password" label="Password" type={showPassword ? "text" : "password"}
            autoComplete="new-password" placeholder="Create a password" aria-describedby="password-rules"
            reveal={showPassword} onReveal={() => setShowPassword(!showPassword)}
            action={<div className="flex items-center gap-3 text-[13px]">
              {password && <button type="button" onClick={clearPassword} className="text-muted-foreground hover:underline">Clear</button>}
              <button type="button" onClick={generateAndSetPassword} className="flex items-center gap-1 text-primary hover:underline">
                <Sparkles className="size-3.5" /> Generate
              </button>
            </div>}
            error={errors.password?.message} {...register("password", { deps: ["confirm_password"] })} />
          <ul id="password-rules" className="mt-2.5 grid grid-cols-2 gap-x-2 gap-y-1.5 text-xs">
            {rules.map(({ label, test }) => {
              const met = test(password);
              return (
                <li key={label} className={`flex items-center gap-1.5 ${met ? "font-medium text-primary" : "text-muted-foreground"}`}>
                  {met ? <Check className="size-3.5" /> : <Circle className="mx-0.5 size-2.5" />}
                  <span className="sr-only">{met ? "Met" : "Required"}</span>{label}
                </li>
              );
            })}
          </ul>
        </div>
        <AuthField id="confirm_password" label="Confirm password" type={showConfirmPassword ? "text" : "password"}
          autoComplete="new-password" placeholder="Re-enter your password" error={errors.confirm_password?.message}
          reveal={showConfirmPassword} onReveal={() => setShowConfirmPassword(!showConfirmPassword)}
          {...register("confirm_password")} />
        {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-destructive">{error}</p>}
        <AuthSubmit loading={isLoading}>{isLoading ? "Creating workspace…" : "Create workspace"}</AuthSubmit>
      </form>
      <SwitchAuth register />
    </>
  );
}
