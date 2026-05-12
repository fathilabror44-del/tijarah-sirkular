export function DeviceFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-slate-100 p-0 md:p-6">
      <div className="device-mockup flex flex-col">
        <div className="device-notch hidden md:block" />
        {children}
      </div>
    </div>
  );
}
