import Link from "next/link";
import { Leaf, ShieldCheck, Recycle, Smartphone, Store } from "lucide-react";

export default function LandingPage() {
  return (
    <main className="min-h-dvh bg-gradient-to-br from-brand-50 via-white to-emerald-50">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 font-bold text-white shadow-lg shadow-brand-500/30">
            TS
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight">
              Tijarah Sirkular
            </h1>
            <p className="text-[10px] font-medium uppercase tracking-widest text-slate-500">
              Halal · Green · UMKM
            </p>
          </div>
        </div>
        <Link
          href="/login"
          className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
        >
          Masuk
        </Link>
      </header>

      <section className="mx-auto max-w-6xl px-6 pb-16 pt-8 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
          <Leaf className="h-3 w-3" /> Hifz al-Biah · menjaga lingkungan
        </span>
        <h2 className="mx-auto mt-6 max-w-3xl text-balance text-4xl font-bold tracking-tight text-slate-900 md:text-6xl">
          Marketplace halal dengan{" "}
          <span className="text-brand-600">kemasan sirkular</span>.
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-pretty text-base text-slate-600 md:text-lg">
          Beli produk UMKM halal terverifikasi, kembalikan kemasannya, dapatkan
          poin Hifz al-Biah. Mengurangi sampah kemasan sambil mendukung ekonomi
          syariah lokal.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            href="/app"
            className="inline-flex items-center gap-2 rounded-2xl bg-brand-600 px-6 py-3.5 font-bold text-white shadow-lg shadow-brand-500/30 transition hover:bg-brand-700"
          >
            <Smartphone className="h-5 w-5" /> Buka App Pembeli
          </Link>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-6 py-3.5 font-bold text-white shadow-lg transition hover:bg-slate-800"
          >
            <Store className="h-5 w-5" /> Dasbor UMKM
          </Link>
        </div>

        <div className="mx-auto mt-16 grid max-w-4xl gap-4 md:grid-cols-3">
          {[
            {
              icon: <ShieldCheck className="h-5 w-5" />,
              title: "Verifikasi Halal",
              body: "Setiap produk membawa sertifikat MUI/BPJPH yang dapat dipindai.",
            },
            {
              icon: <Recycle className="h-5 w-5" />,
              title: "Kemasan Sirkular",
              body: "Botol kaca, kardus, pouch — kembalikan, kami daur ulang, Anda dapat poin.",
            },
            {
              icon: <Leaf className="h-5 w-5" />,
              title: "Poin Hifz al-Biah",
              body: "Sistem reward yang mengkonversi tindakan hijau jadi nilai ekonomi.",
            },
          ].map((f) => (
            <div
              key={f.title}
              className="rounded-2xl border border-slate-100 bg-white p-5 text-left shadow-sm"
            >
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                {f.icon}
              </div>
              <h3 className="font-bold text-slate-800">{f.title}</h3>
              <p className="mt-1 text-sm text-slate-600">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white/60 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-6 text-sm text-slate-500 md:flex-row">
          <p>© {new Date().getFullYear()} Tijarah Sirkular · Demo MVP</p>
          <p>Built with Next.js + Supabase</p>
        </div>
      </footer>
    </main>
  );
}
