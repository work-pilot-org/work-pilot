"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, CalendarDays, Check, Headphones, Users } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { useAuthStore } from "@/store/authStore";
import { getBaseDomainUrl } from "@/lib/auth";

const examples = [
  { icon: CalendarDays, title: "Annual leave", detail: "Time off", status: "Approved" },
  { icon: Headphones, title: "Laptop setup", detail: "IT support", status: "In progress" },
  { icon: Users, title: "New hire checklist", detail: "Onboarding", status: "Completed" },
];

export default function Home() {
  const { isAuthenticated, isInitialized } = useAuthStore();
  const router = useRouter();
  useEffect(() => {
    if (isInitialized && isAuthenticated) router.replace("/dashboard");
  }, [isInitialized, isAuthenticated, router]);

  if (!isInitialized || isAuthenticated) {
    return <div role="status" className="m-auto py-20 text-muted-foreground">Loading workspace…</div>;
  }

  return (
    <div className="flex min-h-dvh flex-col bg-[#fcfdfb]">
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-6 sm:px-10">
        <div className="flex items-center gap-2 text-xl font-bold tracking-tight"><BrandMark />WorkPilot</div>
        <a href={getBaseDomainUrl("/login")} className="flex items-center gap-2 rounded-lg border border-border bg-white px-4 py-2 text-sm font-semibold hover:bg-muted">
          Sign in <ArrowRight className="size-4" />
        </a>
      </header>

      <main className="mx-auto grid w-full max-w-7xl flex-1 items-center gap-12 px-5 py-10 sm:px-10 lg:grid-cols-2 lg:gap-16 lg:py-16">
        <section>
          <p className="mb-5 text-sm font-semibold text-primary">HR &amp; IT workspace</p>
          <h1 className="text-[clamp(2.75rem,5.3vw,4.75rem)] font-semibold leading-[1.04] tracking-[-0.055em]">
            Your team’s work,<br /><span className="text-primary">in one place.</span>
          </h1>
          <p className="mt-6 max-w-md text-lg leading-8 text-muted-foreground">
            Request time off, get IT support, and track approvals. Ask WorkPilot AI when you need a quick answer about company policy.
          </p>
          <a href={getBaseDomainUrl("/register")} className="mt-8 inline-flex items-center gap-4 rounded-xl bg-primary px-6 py-3.5 font-semibold text-white hover:bg-primary-hover">
            Create a workspace <ArrowRight className="size-5" />
          </a>
        </section>

        <figure className="relative isolate overflow-hidden rounded-[2rem] bg-[#cdebe3] px-4 pb-8 pt-32 sm:px-12 sm:pb-16 sm:pt-44">
          <svg aria-hidden="true" className="absolute inset-0 -z-10 size-full" viewBox="0 0 560 540" preserveAspectRatio="xMidYMid slice">
            <circle cx="423" cy="107" r="58" fill="#fff2c4"/>
            <path d="M0 212Q80 94 176 168T358 190T560 104V540H0Z" fill="#8ccfc1"/>
            <path d="M0 136Q78 137 201 231T560 178V540H0Z" fill="#4fa896"/>
            <path d="M0 403Q86 279 278 323T560 226V540H0Z" fill="#19786e"/>
            <path d="M0 458Q148 408 325 458T560 396V540H0Z" fill="#09544f"/>
            <path d="M-14 144C80 136 194 46 187 98S101 119 162 101Q209 89 280 87" stroke="#146960" strokeWidth="2" strokeDasharray="6 7" fill="none"/>
            <path d="M263 64L371 37 301 119 299 88Z" fill="white"/>
            <path d="M299 88L371 37 301 119Z" fill="#79baaf"/>
            <path d="M309 92L371 37 338 121Z" fill="#f7fffd"/>
          </svg>
          <div className="rounded-2xl bg-white px-4 py-2 shadow-xl sm:px-6">
            <figcaption className="flex items-center justify-between gap-2 py-4 font-semibold tracking-tight">
              My requests <span className="text-xs font-normal text-muted-foreground">Example workspace</span>
            </figcaption>
            {examples.map(({ icon: Icon, title, detail, status }, i) => (
              <div key={title} className="flex items-center gap-3 border-t border-border py-4">
                <span className="hidden size-10 shrink-0 place-items-center rounded-xl bg-muted text-primary min-[400px]:grid"><Icon className="size-5" /></span>
                <div className="flex-1 text-sm font-semibold">{title}<p className="text-xs font-normal text-muted-foreground">{detail}</p></div>
                <span className={`flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium ${i === 1 ? "bg-amber-50 text-amber-900" : "bg-teal-50 text-teal-800"}`}>
                  {i !== 1 && <Check className="size-3" />}{status}
                </span>
              </div>
            ))}
          </div>
        </figure>
      </main>
      <footer className="mx-auto flex w-full max-w-7xl flex-wrap justify-between gap-5 px-5 py-7 text-sm text-muted-foreground sm:px-10">
        <span>© {new Date().getFullYear()} WorkPilot</span>
        <nav className="flex gap-5">{["Privacy", "Terms", "Contact", "Help"].map(label => (
          <Link key={label} href={"/" + label.toLowerCase()} className="hover:text-primary hover:underline">{label}</Link>
        ))}</nav>
      </footer>
    </div>
  );
}
