import { Sidebar } from "@/components/merchant/Sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-dvh bg-slate-100 p-0 md:p-6">
      <div className="mx-auto flex min-h-[calc(100dvh-3rem)] max-w-6xl flex-col overflow-hidden rounded-none border border-slate-200 bg-white shadow-2xl md:flex-row md:rounded-3xl">
        <Sidebar />
        <main className="flex-1 overflow-y-auto p-6 md:p-8">{children}</main>
      </div>
    </div>
  );
}
