"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Boxes,
  ChartLine,
  QrCode,
  ScanLine,
} from "lucide-react";
import { cn } from "@/lib/utils";

type SidebarItem = {
  href: string;
  label: string;
  icon: typeof ChartLine;
  exact?: boolean;
};

const items: SidebarItem[] = [
  { href: "/dashboard", label: "Ringkasan", icon: ChartLine, exact: true },
  { href: "/dashboard/transactions", label: "Transaksi (POS)", icon: ScanLine },
  { href: "/dashboard/take-back", label: "Terima Kemasan", icon: QrCode },
  { href: "/dashboard/inventory", label: "Gudang Daur Ulang", icon: Boxes },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="relative flex w-full shrink-0 flex-col overflow-hidden bg-slate-900 text-slate-300 md:w-72">
      <div className="absolute right-0 top-0 h-64 w-64 -translate-y-1/2 translate-x-1/2 rounded-full bg-brand-500/10 blur-3xl" />
      <div className="relative z-10 p-6 md:p-8">
        <div className="mb-1 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 font-bold text-white shadow-lg shadow-brand-500/30">
            TS
          </div>
          <h1 className="text-xl font-bold tracking-tight text-white">
            Tijarah Sirkular
          </h1>
        </div>
        <p className="ml-13 text-[10px] uppercase tracking-widest text-slate-400">
          Mitra UMKM
        </p>
      </div>

      <nav className="no-scrollbar relative z-10 flex flex-1 gap-2 overflow-x-auto px-4 pb-4 md:flex-col md:overflow-visible md:pb-0">
        {items.map((it) => {
          const active = it.exact
            ? pathname === it.href
            : pathname.startsWith(it.href);
          const Icon = it.icon;
          return (
            <Link
              key={it.href}
              href={it.href}
              className={cn(
                "flex items-center gap-3 whitespace-nowrap rounded-2xl px-4 py-3.5 transition",
                active
                  ? "border border-brand-500/20 bg-brand-500/15 font-bold text-brand-400"
                  : "font-medium text-slate-400 hover:bg-slate-800",
              )}
            >
              <Icon className="h-5 w-5" />
              <span>{it.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="hidden border-t border-slate-800 p-6 md:block">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 text-slate-400">
            <Boxes className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-semibold text-white">UMKM Lebah Berkah</p>
            <p className="text-[10px] uppercase tracking-wider text-brand-400">
              Akun Terverifikasi
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
