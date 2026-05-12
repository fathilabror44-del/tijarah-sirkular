import { getRepository } from "@/lib/repositories";
import { cn, formatIDR } from "@/lib/utils";

const statusColors: Record<string, string> = {
  Diproses: "text-orange-600 bg-orange-50",
  Dikirim: "text-blue-600 bg-blue-50",
  Selesai: "text-brand-700 bg-brand-50",
  Batal: "text-rose-600 bg-rose-50",
};

export default async function TransactionsPage() {
  const repo = getRepository();
  const transactions = await repo.listTransactions();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-800">Catatan Penjualan</h1>

      <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-[11px] uppercase tracking-wider text-slate-500">
            <tr>
              <th className="px-4 py-3 font-semibold">ID Ref</th>
              <th className="px-4 py-3 font-semibold">Tanggal</th>
              <th className="px-4 py-3 font-semibold">Pelanggan</th>
              <th className="px-4 py-3 font-semibold">Produk</th>
              <th className="px-4 py-3 text-right font-semibold">Total (Rp)</th>
              <th className="px-4 py-3 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {transactions.map((t) => (
              <tr key={t.id} className="hover:bg-slate-50">
                <td className="px-4 py-3 font-mono text-xs text-slate-400">
                  {t.id}
                </td>
                <td className="px-4 py-3 text-slate-600">{t.date}</td>
                <td className="px-4 py-3 font-semibold text-slate-800">
                  {t.user}
                </td>
                <td className="px-4 py-3 text-slate-600">{t.productName}</td>
                <td className="px-4 py-3 text-right font-bold text-slate-800">
                  {formatIDR(t.amount)}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={cn(
                      "rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider",
                      statusColors[t.status] ?? "bg-slate-100 text-slate-600",
                    )}
                  >
                    {t.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
