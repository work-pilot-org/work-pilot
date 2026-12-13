"use client";

import { useAuthStore } from "@/store/authStore";
import Link from "next/link";
import Sidebar from "./Sidebar";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import { LogOut, User, ChevronDown, Menu, X } from "lucide-react";
import { NotificationCenter } from "@/components/layout/NotificationCenter";

function getContextualInfo(pathname: string) {
  if (pathname.includes("/dashboard/hr")) return { title: "Human Resources" };
  if (pathname.includes("/dashboard/it")) return { title: "IT Service & Helpdesk" };
  if (pathname.includes("/dashboard/workflows")) return { title: "Workflows & Approvals" };
  if (pathname.includes("/dashboard/chat")) return { title: "WorkPilot AI" };
  if (pathname.includes("/dashboard/organization")) return { title: "Organization" };
  if (pathname.includes("/dashboard/employee/")) return { title: "My workspace" };
  if (pathname.endsWith("/notifications")) return { title: "Notifications" };
  if (pathname.endsWith("/settings")) return { title: "Settings" };
  return { title: "Dashboard" };
}

export default function Header() {
  const { user, logout } = useAuthStore();
  const drawer = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  const context = getContextualInfo(pathname || "");

  const handleLogout = async () => {
    try {
      setIsLoggingOut(true);
      await logout();
      const { getBaseDomainUrl } = await import("@/lib/auth");
      window.location.href = getBaseDomainUrl("/login?logout=true");
    } catch (error) {
      console.error("Logout failed", error);
      setIsLoggingOut(false);
    }
  };

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header className="h-16 shrink-0 gap-2 bg-surface border-b border-border flex items-center justify-between px-3 sm:px-5 sticky top-0 z-30">

      <button className="md:hidden p-2" aria-label="Open navigation" onClick={() => drawer.current?.showModal()}>
        <Menu className="size-5" />
      </button>
      <dialog ref={drawer} aria-label="Workspace navigation"
        className="m-0 h-dvh max-h-none bg-background text-foreground backdrop:bg-black/40"
        onClick={event => { if (event.target === event.currentTarget) drawer.current?.close(); }}>
        <button className="absolute right-2 top-3 p-2" aria-label="Close navigation" onClick={() => drawer.current?.close()}>
          <X className="size-5" />
        </button>
        <Sidebar onNavigate={() => drawer.current?.close()} />
      </dialog>
      <div className="flex min-w-0 flex-col justify-center">
        <div className="truncate text-sm font-semibold text-foreground leading-tight tracking-tight">
          {context.title}
        </div>

      </div>

      {/* Right side actions */}
      <div className="flex items-center gap-1 sm:gap-3 ml-auto shrink-0">
        <NotificationCenter />

        <div className="h-5 w-px bg-border/60 hidden sm:block"></div>

        {/* Profile Dropdown */}
        <div className="relative" ref={profileRef}>
          <button
            aria-label="Account menu" aria-expanded={isProfileOpen}
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className="flex items-center gap-3 hover:bg-surface p-1 pr-2 rounded-full transition-colors border border-transparent hover:border-border/60 hover:shadow-[var(--shadow-subtle)] group"
          >
            <div className="w-8 h-8 rounded-full bg-primary/5 flex items-center justify-center text-primary font-bold text-sm border border-primary/10">
              {user?.name?.charAt(0).toUpperCase() || "U"}
            </div>
            <div className="text-sm hidden lg:flex flex-col items-start mr-1">
              <span className="max-w-36 truncate font-semibold text-foreground">{user?.name || "User"}</span>
              <span className="max-w-36 truncate text-[11px] text-muted-foreground mt-0.5 font-medium">{user?.domain || "Admin"}</span>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-muted-foreground hidden sm:block group-hover:text-foreground transition-colors" />
          </button>

          {isProfileOpen && (
            <div className="absolute right-0 mt-2 w-56 max-w-[90vw] bg-surface rounded-xl shadow-lg border border-border py-1 z-50">
              <div className="px-4 py-3 border-b border-border/40 bg-surface-hover/50 rounded-t-xl mx-1 mt-1 mb-1">
                <p className="text-sm font-semibold text-foreground truncate">{user?.name}</p>
                <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
              </div>
              <div className="py-1">
                <Link href="/dashboard/settings" onClick={() => setIsProfileOpen(false)} className="w-full text-left px-4 py-2 text-sm text-foreground hover:bg-surface-hover flex items-center gap-2 font-medium transition-colors">
                  <User className="w-4 h-4 text-muted-foreground" />
                  Settings
                </Link>
              </div>
              <div className="py-1 border-t border-border/40">
                <button
                  onClick={handleLogout}
                  disabled={isLoggingOut}
                  className="w-full text-left px-4 py-2 text-sm text-destructive hover:bg-destructive/5 flex items-center gap-2 font-medium disabled:opacity-50 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  {isLoggingOut ? "Signing out..." : "Sign out"}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
