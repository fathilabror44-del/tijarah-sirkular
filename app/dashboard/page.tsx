import { CalendarDays, Recycle, Users, Wallet } from "lucide-react";
import { getRepository } from "@/lib/repositories";
import { cn, formatIDR } from "@/lib/utils";

const statusColors: Record<string, string> = {
  Diproses: "text-orange-600 bg-orange-50",
  Dikirim: "text-blue-600 bg-blue-50",
  Selesai: "text-brand-700 bg-brand-50",
  Batal: "text-rose-600 bg-rose-50",
};

export default async function DashboardSummaryPage() {
  const repo = getRepository();
  const [transactions, inventory] = await Promise.all([
    repo.listTransactions(),
    repo.getInventory(),
  ]);
  const todayRevenue = 185_000;
  const customersThisMonth = 42;

  return (
    <div className="space-y-6">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-800">Ringkasan Bisnis</h1>
        <button className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-600 shadow-sm">
          <CalendarDays className="h-4 w-4" /> Hari Ini
        </button>
      </header>

      <div className="grid gap-4 md:grid-cols-3">
        <Card icon={<Wallet />} label="Pendapatan Hari Ini">
          <p className="text-3xl font-bold text-slate-800">
            {formatIDR(todayRevenue)}
          </p>
          <p className="mt-1 text-xs font-semibold text-brand-600">
            ↑ +12% dari kemarin
          </p>
        </Card>
        <Card icon={<Recycle />} label="Kemasan Kembali" highlight>
          <p className="text-3xl font-bold">
            {inventory.botolKaca + inventory.kardus + inventory.pouch}{" "}
            <span className="text-base font-normal">unit</span>
          </p>
          <p className="mt-1 text-xs">Sirkularitas berjalan baik</p>
        </Card>
        <Card icon={<Users />} label="Pelanggan Aktif">
          <p className="text-3xl font-bold text-slate-800">
            {customersThisMonth}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Menukarkan poin bulan ini
          </p>
        </Card>
      </div>

      <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-800">Transaksi Terbaru</h2>
          <span className="text-xs font-bold text-brand-600">Lihat Semua</span>
        </div>
        <div className="divide-y divide-slate-100">
          {transactions.slice(0, 4).map((t) => (
            <div
              key={t.id}
              className="flex items-center gap-4 py-3 first:pt-0 last:pb-0"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-500">
                {t.user.charAt(0)}
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold text-slate-800">{t.user}</p>
                <p className="text-xs text-slate-500">{t.productName}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-slate-800">
                  {formatIDR(t.amount)}
                </p>
                <span
                  className={cn(
                    "mt-0.5 inline-block rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider",
                    statusColors[t.status] ?? "bg-slate-100 text-slate-600",
                  )}
                >
                  {t.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Card({
  icon,
  label,
  children,
  highlight = false,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
  highlight?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border p-5 shadow-sm",
        highlight
          ? "border-transparent bg-gradient-to-br from-brand-500 to-brand-600 text-white"
          : "border-slate-100 bg-white",
      )}
    >
      <div
        className={cn(
          "mb-3 flex h-10 w-10 items-center justify-center rounded-xl",
          highlight ? "bg-white/15 text-white" : "bg-slate-100 text-slate-500",
        )}
      >
        {icon}
      </div>
      <p
        className={cn(
          "text-[11px] font-semibold uppercase tracking-wider",
          highlight ? "text-white/80" : "text-slate-400",
        )}
      >
        {label}
      </p>
      <div className="mt-1">{children}</div>
    </div>
  );
}
