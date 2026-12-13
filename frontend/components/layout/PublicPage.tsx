import Link from "next/link";
import type { ReactNode } from "react";
import { BrandMark } from "@/components/BrandMark";

export function PublicPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-surface">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-10">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold tracking-tight">
            <BrandMark /> WorkPilot
          </Link>
          <Link href="/login" className="rounded-xl border border-border px-4 py-2 text-sm font-semibold hover:bg-muted">
            Sign in
          </Link>
        </div>
      </header>
      <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-10 sm:px-10 sm:py-16">
        <h1 className="auth-title mb-4">{title}</h1>
        {children}
      </main>
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-4 px-5 py-6 text-sm text-muted-foreground sm:px-10">
          <span>© {new Date().getFullYear()} WorkPilot</span>
          <nav className="flex gap-5">
            {["Privacy", "Terms", "Contact", "Help"].map(label => (
              <Link key={label} href={"/" + label.toLowerCase()} className="hover:text-primary hover:underline">{label}</Link>
            ))}
          </nav>
        </div>
      </footer>
    </div>
  );
}
