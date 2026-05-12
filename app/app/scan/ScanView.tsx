"use client";

import Image from "next/image";
import { useState } from "react";
import {
  Camera,
  Check,
  ListChecks,
  QrCode,
  Recycle,
  ShieldCheck,
} from "lucide-react";
import type { Product } from "@/types";

type ScanStatus = "idle" | "scanning" | "result";

export function ScanView({ products }: { products: Product[] }) {
  const [status, setStatus] = useState<ScanStatus>("idle");
  // For the demo, the first product is the "scanned" result.
  const scanned = products[0];

  const startScan = () => {
    setStatus("scanning");
    setTimeout(() => setStatus("result"), 1800);
  };

  return (
    <div className="flex animate-fade-in flex-col items-center pt-4">
      <div className="mb-8 text-center">
        <h2 className="text-2xl font-bold text-slate-800">Cek Halal &amp; Kemasan</h2>
        <p className="mt-1 text-sm text-slate-500">
          Pindai QR pada produk UMKM
        </p>
      </div>

      {status === "idle" && (
        <div className="mt-4 flex w-full flex-col items-center justify-center">
          <div className="relative flex h-64 w-64 items-center justify-center overflow-hidden rounded-[2rem] border-4 border-slate-800 bg-slate-900 shadow-2xl">
            <div className="absolute h-48 w-48 rounded-2xl border-2 border-brand-500/50">
              <span className="absolute left-0 top-0 h-4 w-4 rounded-tl-xl border-l-2 border-t-2 border-brand-400" />
              <span className="absolute right-0 top-0 h-4 w-4 rounded-tr-xl border-r-2 border-t-2 border-brand-400" />
              <span className="absolute bottom-0 left-0 h-4 w-4 rounded-bl-xl border-b-2 border-l-2 border-brand-400" />
              <span className="absolute bottom-0 right-0 h-4 w-4 rounded-br-xl border-b-2 border-r-2 border-brand-400" />
            </div>
            <QrCode className="h-14 w-14 animate-pulse-slow text-slate-600" />
          </div>
          <button
            onClick={startScan}
            className="mt-10 flex transform items-center gap-3 rounded-2xl bg-brand-600 px-8 py-3.5 font-bold text-white shadow-lg shadow-brand-500/30 transition hover:scale-105 hover:bg-brand-700"
          >
            <Camera className="h-5 w-5" /> Mulai Pemindaian
          </button>
        </div>
      )}

      {status === "scanning" && scanned && (
        <div className="mt-4 flex w-full animate-fade-in flex-col items-center justify-center">
          <div className="relative flex h-64 w-64 items-center justify-center overflow-hidden rounded-[2rem] border-4 border-brand-500 bg-slate-900 shadow-2xl">
            <Image
              src={scanned.img}
              alt={scanned.name}
              fill
              className="object-cover opacity-50 blur-sm"
              sizes="256px"
            />
            <div className="animate-scan-laser absolute left-0 h-0.5 w-full bg-brand-400 shadow-[0_0_15px_#34d399]" />
          </div>
          <p className="mt-8 animate-pulse font-bold text-brand-600">
            Memverifikasi sertifikat halal...
          </p>
        </div>
      )}

      {status === "result" && scanned && (
        <div className="relative w-full animate-slide-up overflow-hidden rounded-3xl border border-brand-100 bg-white p-6 shadow-xl">
          <ShieldCheck className="absolute -bottom-6 -right-6 h-32 w-32 rotate-12 text-brand-50" />
          <div className="relative z-10">
            <div className="mb-6 flex items-start justify-between">
              <div>
                <span className="rounded-md bg-brand-50 px-2 py-1 text-[10px] font-bold uppercase tracking-widest text-brand-600">
                  Terverifikasi
                </span>
                <h3 className="mt-2 text-xl font-bold leading-tight text-slate-800">
                  {scanned.name}
                </h3>
              </div>
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-green-200 bg-green-100 text-green-600">
                <Check className="h-6 w-6" />
              </div>
            </div>

            <div className="space-y-4 text-sm">
              <div className="flex gap-4 rounded-xl border border-slate-100 bg-slate-50 p-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-brand-600 shadow-sm">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <span className="mb-0.5 block text-xs text-slate-400">
                    Sertifikat Halal (MUI)
                  </span>
                  <span className="font-mono font-bold text-slate-700">
                    {scanned.halalCertId ?? "—"}
                  </span>
                </div>
              </div>

              <div className="flex gap-4 rounded-xl border border-slate-100 bg-slate-50 p-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-blue-500 shadow-sm">
                  <ListChecks className="h-5 w-5" />
                </div>
                <div>
                  <span className="mb-0.5 block text-xs text-slate-400">
                    Thayyib (Komposisi)
                  </span>
                  <span className="text-xs font-medium leading-relaxed text-slate-700">
                    {scanned.composition ?? "—"}
                  </span>
                </div>
              </div>

              <div className="mt-6 border-t border-dashed border-slate-200 pt-5">
                <div className="mb-3 flex items-center justify-between">
                  <h4 className="flex items-center gap-2 font-bold text-slate-800">
                    <Recycle className="h-5 w-5 text-brand-500" /> Siklus Kemasan
                  </h4>
                  <span className="rounded bg-brand-50 px-2 py-1 text-xs font-bold text-brand-600">
                    +{scanned.points} Poin
                  </span>
                </div>
                <div className="rounded-xl bg-gradient-to-r from-brand-500 to-brand-600 p-4 text-white shadow-md">
                  <p className="mb-1 font-bold">{scanned.packaging}</p>
                  <p className="text-xs leading-relaxed text-brand-50 opacity-90">
                    Jaga lingkungan (Hifz al-Biah). Kembalikan kemasan kosong ke {" "}
                    {scanned.umkm} untuk didaur ulang dan klaim poin Anda.
                  </p>
                </div>
              </div>
            </div>

            <button
              onClick={() => setStatus("idle")}
              className="mt-6 w-full rounded-xl bg-slate-100 py-3.5 font-bold text-slate-600 transition hover:bg-slate-200"
            >
              Selesai
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
