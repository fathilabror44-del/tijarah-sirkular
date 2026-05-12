import {
  ChartPie,
  Globe,
  History,
  PackageCheck,
  RefreshCw,
  ShoppingBag,
  Trash2,
} from "lucide-react";
import { getRepository } from "@/lib/repositories";

export default async function ProfilePage() {
  const repo = getRepository();
  const user = await repo.getCurrentUser();
  if (!user) return null;

  const levelMax = 500;
  const pct = Math.min(100, Math.round((user.ecoImpactGrams / levelMax) * 100));

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 to-slate-800 p-6 text-white shadow-xl">
        <Globe className="absolute -bottom-10 -right-10 h-36 w-36 text-white/5" />
        <div className="relative z-10">
          <h3 className="mb-6 flex items-center gap-2 text-sm font-bold text-slate-300">
            <ChartPie className="h-4 w-4" /> Dampak Lingkungan Anda
          </h3>

          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-sm">
              <Trash2 className="mb-2 h-5 w-5 text-brand-400" />
              <p className="text-3xl font-bold">
                {user.ecoImpactGrams}{" "}
                <span className="text-sm font-normal text-slate-300">gr</span>
              </p>
              <p className="mt-1 text-[10px] uppercase tracking-wider text-slate-400">
                Limbah Dicegah
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-sm">
              <PackageCheck className="mb-2 h-5 w-5 text-blue-400" />
              <p className="text-3xl font-bold">{user.packagingReturned}</p>
              <p className="mt-1 text-[10px] uppercase tracking-wider text-slate-400">
                Kemasan Kembali
              </p>
            </div>
          </div>

          <div className="mt-6">
            <div className="mb-2 flex justify-between text-xs">
              <span className="text-slate-300">Level Pahlawan Bumi</span>
              <span className="font-bold text-brand-400">
                {user.ecoImpactGrams} / {levelMax} gr
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-700">
              <div
                className="h-full rounded-full bg-gradient-to-r from-brand-400 to-brand-500"
                style={{ width: `${pct}%` }}
              />
            </div>
            <p className="mt-2 text-center text-[10px] text-slate-400">
              Sedikit lagi untuk mendapatkan Badge Emas!
            </p>
          </div>
        </div>
      </div>

      <div>
        <h3 className="mb-4 flex items-center gap-2 font-bold text-slate-800">
          <History className="h-4 w-4 text-slate-400" /> Riwayat Aktivitas
        </h3>
        <div className="space-y-3">
          <div className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600">
              <RefreshCw className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <h4 className="text-sm font-bold text-slate-800">
                Kembalikan Botol Kaca
              </h4>
              <p className="text-xs text-slate-500">
                UMKM Lebah Berkah · 12 Mar 2026
              </p>
            </div>
            <span className="text-sm font-bold text-brand-600">+50 Poin</span>
          </div>
          <div className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-50 text-orange-600">
              <ShoppingBag className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <h4 className="text-sm font-bold text-slate-800">
                Beli Sabun Herbal
              </h4>
              <p className="text-xs text-slate-500">
                Nisa Kosmetik · 05 Mar 2026
              </p>
            </div>
            <span className="text-sm font-bold text-orange-600">—</span>
          </div>
        </div>
      </div>
    </div>
  );
}
