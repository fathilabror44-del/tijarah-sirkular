"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { Search, CheckCircle2, Loader2 } from "lucide-react";
import type { Product } from "@/types";
import { ProductCard } from "@/components/consumer/ProductCard";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/ToastProvider";
import { formatIDR } from "@/lib/utils";

export function CatalogView({ products }: { products: Product[] }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<Product | null>(null);
  const [isBuying, setIsBuying] = useState(false);
  const { showToast } = useToast();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.umkm.toLowerCase().includes(q),
    );
  }, [query, products]);

  const handleBuy = async () => {
    if (!active) return;
    setIsBuying(true);
    // simulate network — swap with await fetch("/api/transactions", ...)
    await new Promise((r) => setTimeout(r, 900));
    setIsBuying(false);
    setActive(null);
    showToast(`Pembelian ${active.name} Berhasil!`);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="relative">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari produk halal lokal..."
          className="w-full rounded-2xl border border-slate-200 bg-white py-3.5 pl-11 pr-4 text-sm shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
        />
      </div>

      <div>
        <div className="mb-4 flex items-end justify-between">
          <h3 className="text-lg font-bold text-slate-800">UMKM Halal Terpilih</h3>
          <span className="text-xs font-bold text-brand-600">Lihat Semua</span>
        </div>

        {filtered.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-slate-200 bg-white/60 p-6 text-center text-sm text-slate-500">
            Produk tidak ditemukan.
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            {filtered.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onClick={() => setActive(p)}
              />
            ))}
          </div>
        )}
      </div>

      <Modal
        isOpen={Boolean(active)}
        onClose={() => setActive(null)}
        title="Konfirmasi Pesanan"
      >
        {active && (
          <div>
            <div className="mb-6 flex gap-4">
              <div className="relative h-20 w-20 overflow-hidden rounded-xl border border-slate-200">
                <Image src={active.img} alt={active.name} fill className="object-cover" sizes="80px" />
              </div>
              <div>
                <h4 className="font-bold leading-tight text-slate-800">{active.name}</h4>
                <p className="mt-1 text-xs text-slate-500">{active.umkm}</p>
                <p className="mt-2 font-bold text-brand-600">{formatIDR(active.price)}</p>
              </div>
            </div>
            <button
              onClick={handleBuy}
              disabled={isBuying}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 py-3.5 font-bold text-white transition hover:bg-slate-800 disabled:opacity-70"
            >
              {isBuying ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <CheckCircle2 className="h-5 w-5" />
              )}
              {isBuying ? "Memproses..." : "Beli Sekarang"}
            </button>
          </div>
        )}
      </Modal>
    </div>
  );
}
