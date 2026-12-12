import Link from "next/link";
import Image from "next/image";
import { BrandMark } from "@/components/BrandMark";
import { FlightLandscape } from "./FlightLandscape";
import type { ReactNode } from "react";

const artwork = {
  login: "/workspace-login.webp",
  register: "/team-register.webp",
};

export function AuthShell({ children, scene }: { children: ReactNode; scene?: keyof typeof artwork }) {
  return (
    <main className="grid min-h-dvh bg-white lg:grid-cols-[minmax(34rem,1fr)_1fr]">
      <div className="flex min-w-0 flex-col px-6 sm:px-12 xl:px-16">
        <header className="flex items-center justify-between py-6 sm:py-8">
          <Link href="/" className="inline-flex items-center gap-2.5 text-xl font-bold tracking-tight">
            <BrandMark /> WorkPilot
          </Link>
          <Link href="/help" className="text-sm text-muted-foreground hover:text-primary hover:underline">Help center</Link>
        </header>
        <div className="mx-auto my-auto w-full max-w-[420px] py-6">
          {scene && (
            <div className="relative mb-6 h-28 overflow-hidden rounded-2xl bg-muted sm:h-36 lg:hidden">
              <Image src={artwork[scene]} alt="" fill unoptimized
                className={scene === "login" ? "object-cover object-[50%_39%]" : "object-cover object-[50%_30%]"} />
            </div>
          )}
          {children}
        </div>
        <footer className="flex flex-wrap items-center justify-between gap-4 py-6 text-xs text-muted-foreground">
          <span>© {new Date().getFullYear()} WorkPilot</span>
          <div className="flex gap-5">
            <Link href="/privacy" className="hover:text-primary hover:underline">Privacy</Link>
            <Link href="/terms" className="hover:text-primary hover:underline">Terms</Link>
            <Link href="/contact" className="hover:text-primary hover:underline">Contact</Link>
          </div>
        </footer>
      </div>
      <div className="relative my-5 mr-5 hidden overflow-hidden rounded-[28px] bg-[#cdebe3] lg:block">
        {scene ? (
          <Image src={artwork[scene]} alt="" fill unoptimized
            className={scene === "register" ? "object-cover object-[40%_37%]" : "object-cover"} />
        ) : <FlightLandscape />}
      </div>
    </main>
  );
}
