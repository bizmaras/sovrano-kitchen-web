"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type RefObject,
} from "react";

const STORAGE_KEY = "sovrano-intro-seen";
const VIDEO_SRC = "/videos/sovrano-intro.mp4";
const POSTER_SRC = "/videos/sovrano-intro-poster.jpg";
/** Brand mark lands ~7s — unlock Skip just before that. */
const SKIP_UNLOCK_SECONDS = 6.5;
const EXIT_FADE_MS = 700;

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function readSeen(): boolean {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function writeSeen(): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, "1");
  } catch {
    // Private mode / blocked storage — treat as session-only.
  }
}

function useFocusTrap(
  active: boolean,
  containerRef: RefObject<HTMLElement | null>,
) {
  useEffect(() => {
    if (!active) return;
    const root = containerRef.current;
    if (!root) return;

    const focusables = () =>
      Array.from(
        root.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], video, [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((el) => !el.hasAttribute("disabled") && el.tabIndex !== -1);

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const initial = focusables()[0] ?? root;
    initial.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Tab") return;
      const items = focusables();
      if (items.length === 0) {
        event.preventDefault();
        root?.focus();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    root.addEventListener("keydown", onKeyDown);
    return () => {
      root.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus?.();
    };
  }, [active, containerRef]);
}

export function IntroVideo() {
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const exitTimerRef = useRef<number | null>(null);
  /** True when the visitor opened the intro themselves (rewatch). */
  const manualOpenRef = useRef(false);

  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [muted, setMuted] = useState(true);
  const [skipUnlocked, setSkipUnlocked] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [showPlayCue, setShowPlayCue] = useState(false);

  useEffect(() => {
    const reduced = prefersReducedMotion();
    setReducedMotion(reduced);
    setReady(true);
    // First visit: auto-open only when motion is OK. Reduced-motion visitors
    // land on Coming Soon; they can still open via Watch Intro.
    if (!reduced && !readSeen()) {
      setOpen(true);
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  useFocusTrap(open && !exiting, dialogRef);

  useEffect(() => {
    return () => {
      if (exitTimerRef.current !== null) {
        window.clearTimeout(exitTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!open || !ready) return;
    const video = videoRef.current;
    if (!video) return;

    setExiting(false);
    setMuted(true);
    video.muted = true;
    video.currentTime = 0;
    // Rewatch / reduced-motion manual open: Skip available immediately.
    setSkipUnlocked(manualOpenRef.current || reducedMotion);
    setShowPlayCue(reducedMotion);

    if (reducedMotion) {
      video.pause();
      return;
    }

    const playPromise = video.play();
    if (playPromise) {
      playPromise.catch(() => {
        // Autoplay blocked — show an explicit play cue.
        setShowPlayCue(true);
      });
    }
  }, [open, ready, reducedMotion]);

  const finishClose = useCallback(() => {
    const video = videoRef.current;
    if (video) {
      video.pause();
    }
    writeSeen();
    manualOpenRef.current = false;
    setOpen(false);
    setExiting(false);
  }, []);

  const close = useCallback(
    (opts?: { fade?: boolean }) => {
      const video = videoRef.current;
      if (video) {
        video.pause();
      }

      const shouldFade = opts?.fade !== false && !prefersReducedMotion();
      if (!shouldFade) {
        finishClose();
        return;
      }

      setExiting(true);
      if (exitTimerRef.current !== null) {
        window.clearTimeout(exitTimerRef.current);
      }
      exitTimerRef.current = window.setTimeout(() => {
        finishClose();
        exitTimerRef.current = null;
      }, EXIT_FADE_MS);
    },
    [finishClose],
  );

  const openIntro = useCallback(() => {
    manualOpenRef.current = true;
    setExiting(false);
    setOpen(true);
  }, []);

  const toggleMute = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    const next = !video.muted;
    video.muted = next;
    setMuted(next);
  }, []);

  const playFromPoster = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    video
      .play()
      .then(() => setShowPlayCue(false))
      .catch(() => {});
  }, []);

  const onTimeUpdate = useCallback(() => {
    const video = videoRef.current;
    if (!video || skipUnlocked) return;
    if (video.currentTime >= SKIP_UNLOCK_SECONDS) {
      setSkipUnlocked(true);
    }
  }, [skipUnlocked]);

  const onEnded = useCallback(() => {
    // Play once — fade into Coming Soon (no loop).
    close({ fade: true });
  }, [close]);

  const onDialogKeyDown = useCallback(
    (event: ReactKeyboardEvent<HTMLDivElement>) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        // Escape always available for a11y, even before Skip unlocks.
        close({ fade: true });
      }
    },
    [close],
  );

  if (!ready) return null;

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={openIntro}
          className="fixed bottom-4 left-4 z-40 inline-flex items-center gap-2 rounded-full border border-brass/50 bg-charcoal/80 px-4 py-2 text-[10px] font-semibold tracking-[0.28em] text-ivory/90 shadow-[0_10px_30px_-16px_rgba(0,0,0,0.7)] backdrop-blur-sm transition hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:bottom-6 sm:left-6 sm:text-[11px]"
          aria-label="Watch Sovrano Kitchen intro video"
        >
          <PlayGlyph className="size-3.5 text-gold" />
          <span className="pl-[0.28em]">WATCH INTRO</span>
        </button>
      )}

      {open && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          tabIndex={-1}
          onKeyDown={onDialogKeyDown}
          className={`intro-overlay fixed inset-0 z-50 flex items-center justify-center bg-charcoal/92 p-3 sm:p-6 lg:p-10 ${
            exiting ? "intro-overlay-exit" : ""
          }`}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 olive-depth opacity-40"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 grain"
          />

          <div
            className={`intro-panel relative flex w-full max-w-6xl flex-col gap-4 outline-none ${
              exiting ? "intro-panel-exit" : ""
            }`}
          >
            <div className="flex items-start justify-between gap-4 px-1">
              <div>
                <p
                  id={titleId}
                  className="text-[11px] font-extrabold tracking-[0.42em] text-gold sm:text-sm"
                >
                  SOVRANO
                </p>
                <p className="mt-1.5 text-[9px] font-semibold tracking-[0.22em] text-ivory/75 sm:text-[10px]">
                  GOURMET KITCHEN · PIZZA · BREAKFAST · PRO CATERING
                </p>
              </div>

              {skipUnlocked ? (
                <button
                  type="button"
                  onClick={() => close({ fade: true })}
                  className="inline-flex shrink-0 items-center gap-2 rounded-full border border-gold/50 bg-white/[0.04] px-4 py-2 text-[10px] font-semibold tracking-[0.28em] text-ivory transition hover:border-gold hover:bg-gold/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:text-[11px]"
                  aria-label="Skip intro and continue to Coming Soon"
                >
                  <span className="pl-[0.28em]">SKIP</span>
                  <CloseGlyph className="size-3.5" />
                </button>
              ) : (
                <p
                  className="shrink-0 self-center text-[9px] font-medium tracking-[0.24em] text-ivory/45 sm:text-[10px]"
                  aria-live="polite"
                >
                  INTRO
                </p>
              )}
            </div>

            <div className="relative overflow-hidden rounded-sm border border-brass/55 bg-black shadow-[0_30px_80px_-30px_rgba(0,0,0,0.85)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10 rounded-sm ring-1 ring-inset ring-brass/25"
              />

              <video
                ref={videoRef}
                className="aspect-video h-auto w-full bg-black object-contain"
                src={VIDEO_SRC}
                poster={POSTER_SRC}
                playsInline
                muted={muted}
                preload="metadata"
                controls={false}
                onTimeUpdate={onTimeUpdate}
                onEnded={onEnded}
                aria-label="Sovrano Kitchen brand intro video"
              />

              {showPlayCue && (
                <div className="absolute inset-0 z-20 flex items-center justify-center bg-charcoal/35">
                  <button
                    type="button"
                    onClick={playFromPoster}
                    className="inline-flex items-center gap-3 rounded-full border border-gold/70 bg-charcoal/75 px-6 py-3 text-xs font-bold tracking-[0.28em] text-gold backdrop-blur-sm transition hover:bg-charcoal/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                    aria-label="Play intro video"
                  >
                    <PlayGlyph className="size-4" />
                    <span className="pl-[0.28em]">PLAY INTRO</span>
                  </button>
                </div>
              )}

              <div className="absolute inset-x-0 bottom-0 z-20 flex items-end justify-start bg-gradient-to-t from-charcoal/80 via-charcoal/25 to-transparent p-3 sm:p-4">
                <button
                  type="button"
                  onClick={toggleMute}
                  className="inline-flex items-center gap-2 rounded-full border border-ivory/25 bg-charcoal/55 px-3.5 py-2 text-[10px] font-semibold tracking-[0.24em] text-ivory backdrop-blur-sm transition hover:border-gold/70 hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:text-[11px]"
                  aria-label={muted ? "Unmute intro video" : "Mute intro video"}
                  aria-pressed={!muted}
                >
                  {muted ? (
                    <MuteGlyph className="size-4" />
                  ) : (
                    <UnmuteGlyph className="size-4" />
                  )}
                  <span className="pl-[0.24em]">{muted ? "UNMUTE" : "MUTE"}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function PlayGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M8.5 5.8v12.4L18.2 12 8.5 5.8Z" />
    </svg>
  );
}

function CloseGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

function MuteGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
      <path d="M4 10v4h3.2L12 18.5V5.5L7.2 10H4Z" />
      <path d="m16 9 5 6M21 9l-5 6" />
    </svg>
  );
}

function UnmuteGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
      <path d="M4 10v4h3.2L12 18.5V5.5L7.2 10H4Z" />
      <path d="M15.2 9.2a3.6 3.6 0 0 1 0 5.6" />
      <path d="M17.6 6.6a7 7 0 0 1 0 10.8" />
    </svg>
  );
}
