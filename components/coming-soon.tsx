import Image from "next/image";
import { site } from "@/lib/config";
import { FacebookIcon, InstagramIcon, PinIcon } from "@/components/icons";
import { IntroVideo } from "@/components/intro-video";

export function ComingSoon() {
  return (
    <>
      <IntroVideo />
      <main className="grid min-h-dvh grid-cols-1 lg:grid-cols-2">
      <section
        aria-label="Sovrano Kitchen"
        className="relative flex min-h-[62svh] items-center justify-center bg-gradient-to-b from-white to-ivory px-6 py-14 lg:min-h-dvh lg:bg-gradient-to-br"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 rounded-sm border border-brass/45 sm:inset-5 lg:inset-7"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[18px] rounded-sm border border-brass/15 sm:inset-[26px] lg:inset-[34px]"
        />

        <div className="rise relative flex flex-col items-center gap-9 lg:gap-12">
          <Image
            src="/logo.png"
            alt="Sovrano — Gourmet Kitchen, Pizza, Breakfast, Pro Catering"
            width={6000}
            height={6000}
            priority
            className="h-auto w-[220px] sm:w-[280px] lg:w-[340px] xl:w-[380px]"
          />
          <p className="inline-flex items-center gap-2 rounded-full border border-brass/70 bg-white/70 px-5 py-2 text-[11px] font-semibold tracking-[0.32em] text-charcoal shadow-[0_6px_20px_-10px_rgba(245,180,23,0.6)] sm:text-xs">
            <PinIcon className="size-4 text-ember" />
            <span className="pl-[0.32em]">NEWARK, DELAWARE</span>
          </p>
        </div>
      </section>

      <section
        aria-labelledby="headline"
        className="olive-depth grain relative isolate flex flex-col overflow-hidden px-6 pt-16 pb-8 lg:min-h-dvh text-ivory sm:px-12 lg:px-16 xl:px-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 -right-32 size-[420px] rounded-full bg-gold/[0.06] blur-3xl"
        />

        <div className="relative flex flex-1 items-center">
          <div className="w-full max-w-xl">
            <p className="rise flex items-center gap-3 text-xs font-semibold tracking-[0.38em] text-gold sm:text-sm">
              <span aria-hidden="true" className="h-px w-8 bg-gold" />
              A NEW ERA OF FLAVOR
            </p>

            <h1
              id="headline"
              className="rise mt-6 text-[2.6rem] leading-[1.02] font-extrabold tracking-[0.04em] text-white [animation-delay:80ms] sm:text-6xl xl:text-7xl"
            >
              EXCITING
              <br />
              REBRANDING
            </h1>

            <div
              aria-hidden="true"
              className="rise mt-8 h-px w-28 bg-gradient-to-r from-gold via-gold/70 to-transparent [animation-delay:160ms]"
            />

            <div className="rise mt-8 space-y-2 text-sm font-semibold tracking-[0.28em] text-gold [animation-delay:220ms] sm:text-base">
              <p>TEMPORARILY CLOSED</p>
              <p>SOFT OPENING COMING SOON.</p>
            </div>

            <div className="rise group relative mt-12 overflow-hidden rounded-2xl border border-gold/30 bg-white/[0.06] p-6 shadow-[0_20px_50px_-25px_rgba(0,0,0,0.55)] backdrop-blur-sm transition duration-300 [animation-delay:300ms] hover:-translate-y-1 hover:border-gold/60 hover:shadow-[0_32px_60px_-24px_rgba(0,0,0,0.65)] sm:p-8">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-ember via-gold to-ember"
              />
              <p className="text-[11px] font-semibold tracking-[0.34em] text-ivory/80 sm:text-xs">
                FOLLOW OUR NEW JOURNEY
              </p>
              <p className="mt-2 text-2xl font-bold tracking-[0.08em] text-gold sm:text-3xl">
                {site.handle.toUpperCase()}
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={site.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram (opens in a new tab)"
                  className="inline-flex flex-1 items-center justify-center gap-2.5 rounded-full bg-ember px-6 py-3.5 text-xs font-bold tracking-[0.22em] text-white shadow-[0_10px_24px_-10px_rgba(234,100,32,0.9)] transition hover:-translate-y-0.5 hover:bg-[#f2732f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  <InstagramIcon className="size-[18px]" />
                  INSTAGRAM
                </a>
                <a
                  href={site.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook (opens in a new tab)"
                  className="inline-flex flex-1 items-center justify-center gap-2.5 rounded-full border border-gold/80 px-6 py-3.5 text-xs font-bold tracking-[0.22em] text-gold transition hover:-translate-y-0.5 hover:bg-gold hover:text-charcoal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  <FacebookIcon className="size-[18px]" />
                  FACEBOOK
                </a>
              </div>
            </div>
          </div>
        </div>

        <footer className="relative mt-14 border-t border-ivory/15 pt-6 text-[10px] leading-relaxed font-medium tracking-[0.24em] text-ivory/70 sm:text-[11px]">
          TURNKEY CONCEPT, DESIGN &amp; CULINARY DEVELOPMENT BY{" "}
          <span className="font-semibold whitespace-nowrap text-gold">UNITED GASTRONOMY</span>
        </footer>
      </section>
    </main>
    </>
  );
}
