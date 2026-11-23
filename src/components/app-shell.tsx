"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Compass, Footprints, Map, Trophy } from "lucide-react";
import { cn } from "@/lib/utils";

const tabs = [
  { href: "/", label: "Map", icon: Map },
  { href: "/visits", label: "Visits", icon: Compass },
  { href: "/journal", label: "Journal", icon: BookOpen },
  { href: "/stats", label: "Stats", icon: Trophy },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-dvh justify-center bg-[radial-gradient(1200px_circle_at_20%_-10%,#f3d5b5_0%,transparent_45%),linear-gradient(180deg,#1c1410_0%,#2a1d16_100%)] px-0 py-0 sm:px-6 sm:py-8">
      <div className="relative flex min-h-dvh w-full max-w-md flex-col overflow-hidden bg-[#f7f1e8] text-[#2a2118] shadow-[0_30px_80px_rgba(0,0,0,0.35)] sm:min-h-[760px] sm:max-h-[860px] sm:rounded-[2rem] sm:border sm:border-[#e4d4c2]">
        <header className="flex items-center justify-between px-5 pb-3 pt-5">
          <div className="flex items-center gap-2">
            <div className="flex size-9 items-center justify-center rounded-full bg-[#8b3a2a] text-[#f7f1e8]">
              <Footprints className="size-4" />
            </div>
            <div>
              <p className="font-heading text-lg leading-none tracking-tight">
                Footprints
              </p>
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#8a7462]">
                Personal travel journal
              </p>
            </div>
          </div>
        </header>
        <main className="flex min-h-0 flex-1 flex-col overflow-hidden">
          {children}
        </main>
        <nav className="grid grid-cols-4 border-t border-[#eadccb] bg-[#f3eadf] px-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2">
          {tabs.map((tab) => {
            const active =
              tab.href === "/"
                ? pathname === "/"
                : pathname.startsWith(tab.href);
            const Icon = tab.icon;
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className={cn(
                  "flex flex-col items-center gap-1 rounded-xl py-2 text-[11px] font-medium",
                  active ? "text-[#8b3a2a]" : "text-[#8a7462]"
                )}
              >
                <Icon className="size-5" />
                {tab.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
