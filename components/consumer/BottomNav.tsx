"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Store, QrCode, UserCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const items: Array<{
  href: string;
  label: string;
  match: (path: string) => boolean;
  icon: React.ReactNode;
}> = [
  {
    href: "/app",
    label: "Katalog",
    match: (p) => p === "/app",
    icon: <Store className="h-5 w-5" />,
  },
  {
    href: "/app/scan",
    label: "Pindai",
    match: (p) => p.startsWith("/app/scan"),
    icon: <QrCode className="h-7 w-7" />,
  },
  {
    href: "/app/profile",
    label: "Profil",
    match: (p) => p.startsWith("/app/profile"),
    icon: <UserCircle className="h-5 w-5" />,
  },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <div className="absolute bottom-0 z-20 flex w-full justify-between rounded-b-[2rem] border-t border-slate-200 bg-white/90 px-6 pb-6 pt-3 backdrop-blur-xl md:pb-6">
      {items.map((it) => {
        const active = it.match(pathname);
        if (it.href === "/app/scan") {
          return (
            <Link
              key={it.href}
              href={it.href}
              className="group relative -top-8 flex flex-col items-center"
            >
              <div
                className={cn(
                  "flex h-16 w-16 items-center justify-center rounded-full border-4 border-slate-50 shadow-xl transition-all group-hover:scale-105",
                  active
                    ? "bg-brand-600 text-white shadow-brand-500/40"
                    : "bg-slate-800 text-white",
                )}
              >
                {it.icon}
              </div>
              <span
                className={cn(
                  "absolute -bottom-5 text-[10px] font-bold",
                  active ? "text-brand-600" : "text-slate-500",
                )}
              >
                {it.label}
              </span>
            </Link>
          );
        }
        return (
          <Link
            key={it.href}
            href={it.href}
            className={cn(
              "flex flex-col items-center gap-1.5 transition-colors",
              active
                ? "text-brand-600"
                : "text-slate-400 hover:text-slate-600",
            )}
          >
            {it.icon}
            <span className="text-[10px] font-bold">{it.label}</span>
          </Link>
        );
      })}
    </div>
  );
}
