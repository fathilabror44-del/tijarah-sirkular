import { DeviceFrame } from "@/components/consumer/DeviceFrame";
import { ConsumerHeader } from "@/components/consumer/ConsumerHeader";
import { BottomNav } from "@/components/consumer/BottomNav";
import { getRepository } from "@/lib/repositories";

export default async function ConsumerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const repo = getRepository();
  const user = await repo.getCurrentUser();
  const fullName = user?.fullName ?? "Tamu";
  const points = user?.circularPoints ?? 0;

  return (
    <DeviceFrame>
      <ConsumerHeader fullName={fullName} circularPoints={points} />
      <main className="flex-1 overflow-y-auto px-5 pb-28 pt-6 scroll-smooth">
        {children}
      </main>
      <BottomNav />
    </DeviceFrame>
  );
}
