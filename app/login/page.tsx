import Link from "next/link";
import { LoginForm } from "./LoginForm";

export default function LoginPage() {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-gradient-to-br from-brand-50 via-white to-emerald-50 p-6">
      <div className="w-full max-w-sm rounded-3xl border border-slate-100 bg-white p-8 shadow-xl">
        <Link href="/" className="mb-6 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 font-bold text-white shadow-lg shadow-brand-500/30">
            TS
          </div>
          <span className="text-lg font-bold tracking-tight">
            Tijarah Sirkular
          </span>
        </Link>
        <h1 className="text-2xl font-bold tracking-tight text-slate-800">
          Masuk
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Akses akun pembeli atau dasbor UMKM Anda.
        </p>

        <LoginForm />

        <p className="mt-6 text-center text-xs text-slate-500">
          Belum punya akun?{" "}
          <Link href="#" className="font-semibold text-brand-600">
            Daftar UMKM
          </Link>
        </p>
      </div>
    </main>
  );
}
