import { Leaf, User } from "lucide-react";

interface ConsumerHeaderProps {
  fullName: string;
  circularPoints: number;
}

export function ConsumerHeader({
  fullName,
  circularPoints,
}: ConsumerHeaderProps) {
  return (
    <div className="z-10 shrink-0 rounded-b-[2rem] bg-brand-600 px-6 pb-4 pt-12 text-white shadow-lg">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="mb-1 text-xs font-medium text-brand-100">
            Assalamualaikum,
          </p>
          <h1 className="text-lg font-bold">{fullName}</h1>
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/20 backdrop-blur-md">
          <User className="h-5 w-5" />
        </div>
      </div>

      <div className="mt-2 flex items-center justify-between rounded-2xl border border-white/20 bg-white/10 p-4 shadow-inner backdrop-blur-md">
        <div>
          <p className="mb-1 text-xs text-brand-100">
            Poin Sirkular (Hifz al-Biah)
          </p>
          <div className="flex items-center gap-2">
            <Leaf className="h-5 w-5 text-gold-400" />
            <span className="text-2xl font-bold">{circularPoints}</span>
          </div>
        </div>
        <button className="rounded-xl bg-white px-4 py-2 text-xs font-bold text-brand-700 shadow-sm transition hover:bg-brand-50">
          Tukar Poin
        </button>
      </div>
    </div>
  );
}
