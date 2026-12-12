"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, Headphones, MailPlus, Sparkles, Users, Workflow, ChartColumn } from "lucide-react";
import { hrRepository } from "@/repositories/hrRepository";
import { itRepository } from "@/repositories/itRepository";
import { useAuthStore } from "@/store/authStore";

const shortcuts = [
  { label: "Workflows", detail: "Review requests and approvals", href: "/dashboard/workflows", icon: Workflow },
  { label: "Analytics", detail: "View organization reports", href: "/dashboard/organization/analytics", icon: ChartColumn },
  { label: "AI assistant", detail: "Ask about company policies", href: "/dashboard/chat", icon: Sparkles },
];

export function AdminDashboard() {
  const { user } = useAuthStore();
  const [counts, setCounts] = useState<(number | null)[]>([]);

  useEffect(() => {
    let active = true;
    Promise.allSettled([
      hrRepository.getEmployees().then(rows => rows.length),
      itRepository.getTickets().then(rows => rows.filter(t => ["OPEN", "IN_PROGRESS"].includes(t.status)).length),
    ]).then(results => {
      if (active) setCounts(results.map(result => result.status === "fulfilled" ? result.value : null));
    });
    return () => { active = false; };
  }, []);

  return (
    <div className="mx-auto max-w-7xl space-y-7">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Organization overview</h1>
          <p className="mt-1 text-sm text-muted-foreground">Welcome back, {user?.name || "Administrator"}</p>
        </div>
        <Link href="/dashboard/organization/invitations" className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-primary-hover">
          <MailPlus className="size-4" /> Invite people
        </Link>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {[
          { title: "Employees", icon: Users, href: "/dashboard/organization/employees" },
          { title: "Active IT tickets", icon: Headphones, href: "/dashboard/it/tickets" },
        ].map(({ title, icon: Icon, href }, index) => (
          <Link key={href} href={href} className="group rounded-xl border border-border bg-card p-5 shadow-subtle hover:border-primary/50">
            <div className="flex items-center gap-3 text-sm font-medium">
              <Icon className="size-5 text-primary" /> {title}
              <ArrowUpRight className="ml-auto size-4 text-muted-foreground group-hover:text-primary" />
            </div>
            <div className="mt-5 text-3xl font-semibold tabular-nums" aria-live="polite">
              {counts[index] ?? <span className="text-sm font-normal text-muted-foreground">{counts.length ? "Count unavailable" : "Loading…"}</span>}
            </div>
          </Link>
        ))}
      </div>
      <section>
        <h2 className="mb-3 text-base font-semibold">Quick links</h2>
        <div className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
          {shortcuts.map(({ label, detail, href, icon: Icon }) => (
            <Link key={href} href={href} className="flex items-center gap-4 p-4 hover:bg-surface-hover sm:px-5">
              <Icon className="size-5 shrink-0 text-primary" />
              <div className="text-sm font-semibold">{label}<p className="mt-0.5 font-normal text-muted-foreground">{detail}</p></div>
              <ArrowUpRight className="ml-auto size-4 text-muted-foreground" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
