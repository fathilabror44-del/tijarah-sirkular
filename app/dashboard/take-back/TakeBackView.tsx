"use client";

import { Camera, Loader2, QrCode } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/components/ui/ToastProvider";

export function TakeBackView() {
  const [isValidating, setIsValidating] = useState(false);
  const { showToast } = useToast();

  const onValidate = async () => {
    setIsValidating(true);
    // swap with: await fetch("/api/packaging/return", { method: "POST" })
    await new Promise((r) => setTimeout(r, 1500));
    setIsValidating(false);
    showToast("Validasi berhasil! Botol masuk inventaris & poin dikirim.");
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-800">Sistem Take-Back Kemasan</h1>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-100 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto mb-6 flex h-44 w-44 items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50">
            <QrCode className="h-10 w-10 text-slate-400" />
          </div>
          <h3 className="text-lg font-bold text-slate-800">Pindai Botol Kosong</h3>
          <p className="mx-auto mt-1 max-w-xs text-sm text-slate-500">
            Arahkan kamera ke QR Code pada botol kaca atau HP pelanggan untuk
            memvalidasi pengembalian.
          </p>
          <button
            onClick={onValidate}
            disabled={isValidating}
            className="mx-auto mt-6 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 font-bold text-white transition hover:bg-slate-800 disabled:opacity-70"
          >
            {isValidating ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <Camera className="h-5 w-5" />
            )}
            {isValidating ? "Memvalidasi..." : "Simulasikan Pemindaian"}
          </button>
        </div>

        <div className="rounded-2xl border border-brand-100 bg-brand-50/40 p-6 shadow-sm">
          <h4 className="mb-3 flex items-center gap-2 font-bold text-brand-700">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-500 text-xs font-bold text-white">
              i
            </span>{" "}
            Cara Kerja
          </h4>
          <ol className="space-y-3 text-sm text-slate-700">
            {[
              "Pelanggan membawa botol kosong.",
              "Anda memindai botol tersebut.",
              "Botol tercatat di inventaris.",
              "Pelanggan otomatis dapat poin.",
            ].map((step, i) => (
              <li key={i} className="flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-xs font-bold text-brand-700 shadow-sm">
                  {i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
