import Image from "next/image";

// Placeholder for the full-launch site, rendered when COMING_SOON_MODE is false.
export function LaunchHome() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-8 bg-ivory px-6 text-center">
      <Image src="/logo.png" alt="Sovrano — Gourmet Kitchen, Pizza, Breakfast, Pro Catering" width={6000} height={6000} priority className="h-auto w-[260px]" />
      <p className="text-sm font-semibold tracking-[0.3em] text-charcoal">NOW OPEN · NEWARK, DELAWARE</p>
    </main>
  );
}
