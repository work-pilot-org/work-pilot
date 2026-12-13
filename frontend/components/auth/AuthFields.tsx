import { ArrowRight, Eye, EyeOff, LoaderCircle } from "lucide-react";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

export function AuthHeading({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mb-7">
      <h1 className="text-[2rem] leading-tight font-semibold tracking-[-0.045em] sm:text-4xl">{title}</h1>
      <p className="mt-2 text-[15px] leading-6 text-muted-foreground">{children}</p>
    </div>
  );
}

type FieldProps = ComponentProps<"input"> & {
  id: string;
  label: string;
  error?: string;
  action?: ReactNode;
  reveal?: boolean;
  onReveal?: () => void;
};

export function AuthField({ label, error, id, action, reveal, onReveal, className = "", ...input }: FieldProps) {
  return (
    <div className="min-w-0">
      <div className="mb-2 flex items-center justify-between gap-2 text-sm font-medium">
        <label htmlFor={id}>{label}</label>
        {action}
      </div>
      <div className="relative">
        <input {...input} id={id} required aria-invalid={!!error}
          aria-describedby={error ? id + "-error" : input["aria-describedby"]}
          className={`h-12 w-full rounded-xl border bg-white px-3.5 text-base shadow-subtle transition-colors placeholder:text-[#798689] focus:border-primary focus:ring-3 focus:ring-primary/10 focus:outline-none aria-invalid:border-destructive sm:text-[15px] ${error ? "border-destructive" : "border-[#cbd8d7]"} ${onReveal ? "pr-12" : ""} ${className}`} />
        {onReveal && (
          <button type="button" onClick={onReveal} aria-label={`${reveal ? "Hide" : "Show"} ${label.toLowerCase()}`}
            className="absolute inset-y-0 right-0 grid w-12 place-items-center rounded-lg text-muted-foreground hover:text-primary">
            {reveal ? <EyeOff className="size-[18px]" /> : <Eye className="size-[18px]" />}
          </button>
        )}
      </div>
      {error && <p role="alert" id={id + "-error"} className="mt-1.5 text-sm text-destructive">{error}</p>}
    </div>
  );
}

export function AuthSubmit({ loading, children }: { loading: boolean; children: ReactNode }) {
  return (
    <button type="submit" disabled={loading} aria-busy={loading}
      className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 text-[15px] font-semibold text-white shadow-sm transition-colors hover:bg-primary-hover disabled:cursor-wait disabled:opacity-70">
      {children}
      {loading ? <LoaderCircle className="size-4 motion-safe:animate-spin" /> : <ArrowRight className="size-[18px]" />}
    </button>
  );
}

export function SwitchAuth({ register = false }: { register?: boolean }) {
  return (
    <p className="mt-6 text-center text-sm text-muted-foreground">
      {register ? "Already have an account?" : "New to WorkPilot?"}{" "}
      <Link href={register ? "/login" : "/register"} className="font-semibold text-primary hover:underline">
        {register ? "Sign in" : "Create a workspace"}
      </Link>
    </p>
  );
}
