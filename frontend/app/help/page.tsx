import Link from "next/link";
import { ArrowUpRight, KeyRound, Mail, LogIn, Users } from "lucide-react";
import { PublicPage } from "@/components/layout/PublicPage";

const resources = [
  { label: "Create a workspace", href: "/register", icon: Users, detail: "Set up your organization and its first admin account." },
  { label: "Sign in", href: "/login", icon: LogIn, detail: "Open your existing workspace with your work email." },
  { label: "Reset your password", href: "/forgot-password", icon: KeyRound, detail: "Request a password reset link by email." },
  { label: "Contact support", href: "/contact", icon: Mail, detail: "Find contact details for the WorkPilot team." },
];

export default function HelpPage() {
  return (
    <PublicPage title="Help center">
      <p className="mb-8 text-muted-foreground">Get started with WorkPilot or recover access to your account.</p>
      <div className="grid gap-4 sm:grid-cols-2">
        {resources.map(({ label, href, icon: Icon, detail }) => (
          <Link key={href} href={href} className="group rounded-2xl border border-border p-5 transition-colors hover:border-primary/40 hover:bg-muted/50">
            <div className="mb-4 flex items-center justify-between">
              <Icon className="size-10 rounded-xl bg-muted p-2.5 text-primary" />
              <ArrowUpRight className="size-4 text-muted-foreground group-hover:text-primary" />
            </div>
            <h2 className="font-semibold tracking-tight">{label}</h2>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{detail}</p>
          </Link>
        ))}
      </div>
    </PublicPage>
  );
}
