import { Boxes, Lightbulb, Package, Wine } from "lucide-react";
import { getRepository } from "@/lib/repositories";

export default async function InventoryPage() {
  const repo = getRepository();
  const inv = await repo.getInventory();

  const cards = [
    { icon: <Wine />, color: "text-blue-500 bg-blue-50", label: "Botol Kaca", value: inv.botolKaca },
    { icon: <Package />, color: "text-orange-500 bg-orange-50", label: "Kardus", value: inv.kardus },
    { icon: <Boxes />, color: "text-brand-600 bg-brand-50", label: "Pouch Plastik", value: inv.pouch },
  ];

  const savings = inv.botolKaca * 2500;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-800">
        Manajemen Inventaris Sirkular
      </h1>

      <div className="grid gap-4 md:grid-cols-3">
        {cards.map((c) => (
          <div
            key={c.label}
            className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"
          >
            <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${c.color}`}>
              {c.icon}
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                {c.label}
              </p>
              <p className="text-3xl font-bold text-slate-800">{c.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-brand-100 bg-brand-50/50 p-6 shadow-sm">
        <div className="flex gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-500 text-white">
            <Lightbulb className="h-5 w-5" />
          </div>
          <div className="flex-1">
            <h4 className="font-bold text-slate-800">
              Tindakan Cerdas (Rekomendasi)
            </h4>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">
              Alhamdulillah, Anda telah mengumpulkan{" "}
              <b>{inv.botolKaca} botol kaca</b>. Jumlah ini sudah cukup optimal
              untuk dilakukan proses pencucian (sterilisasi) secara massal agar
              bisa diguna-ulang (reuse) pada batch produksi minggu depan.
              Estimasi penghematan biaya produksi:{" "}
              <b>Rp {savings.toLocaleString("id-ID")}</b>.
            </p>
            <button className="mt-4 rounded-xl bg-brand-600 px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-brand-700">
              Tandai Sebagai &quot;Telah Dicuci&quot;
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
