import { useEffect, useRef, useState, type ReactNode } from "react";
import { useHydrated } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Volume2, VolumeX } from "lucide-react";
import weddingPiano from "@/assets/wedding-piano.mp3.asset.json";

export function EnvelopeEntrance({ children }: { children: ReactNode }) {
  const [stage, setStage] = useState<"closed" | "opening" | "revealed">("closed");
  const hydrated = useHydrated();
  const content = useRef<HTMLDivElement>(null);
  const audio = useRef<HTMLAudioElement>(null);
  const [soundOn, setSoundOn] = useState(false);

  function playMusic() {
    const player = audio.current;
    if (!player) return;
    player.muted = false;
    player.volume = 0.45;
    void player.play().then(() => setSoundOn(!player.muted)).catch(() => setSoundOn(false));
  }

  function toggleMusic() {
    if (soundOn && audio.current) {
      audio.current.muted = true;
      setSoundOn(false);
    } else {
      playMusic();
    }
  }

  useEffect(() => {
    if (stage !== "revealed") return;
    window.scrollTo({ top: 0, behavior: "instant" });
    content.current?.focus({ preventScroll: true });
  }, [stage]);

  return (
    <>
      <audio ref={audio} src={weddingPiano.url} loop preload="none" data-testid="wedding-music" />
      {stage === "revealed" && (
        <Button
          type="button"
          variant="outline"
          onClick={toggleMusic}
          aria-label={soundOn ? "Mute music" : "Unmute music"}
          className="fixed bottom-5 right-5 z-50 h-11 rounded-full border-gold/60 bg-card px-4 text-primary shadow-soft"
          style={{ bottom: "calc(1.25rem + env(safe-area-inset-bottom))" }}
        >
          {soundOn ? <Volume2 aria-hidden="true" /> : <VolumeX aria-hidden="true" />}
          <span>{soundOn ? "Mute" : "Unmute"}</span>
        </Button>
      )}
      <div ref={content} hidden={stage !== "revealed"} tabIndex={-1} className="outline-none">
        {children}
      </div>
      {stage !== "revealed" && (
        <div
          className="envelope-entrance"
          data-stage={stage}
          data-testid="envelope-entrance"
          onAnimationEnd={(event) => {
            if (event.target === event.currentTarget && stage === "opening") setStage("revealed");
          }}
        >
          <div className="envelope-intro text-center">
            <p className="eyebrow text-gold-deep">A celebration of love</p>
            <p className="mt-5 font-script text-5xl text-primary sm:text-7xl"><span className="font-display">Saurav</span> &amp; <span className="font-display">Tannu</span></p>
            <p className="mt-4 font-display text-lg italic text-muted-foreground">An invitation, just for you</p>
          </div>
          <Button
            type="button"
            variant="ghost"
            className="envelope-button"
            aria-label="Open wedding invitation"
            disabled={!hydrated || stage !== "closed"}
            onClick={() => {
              playMusic();
              setStage("opening");
            }}
          >
            <span className="envelope-paper" aria-hidden="true">
              <span className="envelope-letter">
                <span className="font-script text-4xl text-primary sm:text-5xl">You're invited</span>
                <span className="eyebrow mt-4 text-gold-deep">With love &amp; blessings</span>
              </span>
              <span className="envelope-fold envelope-fold-left" />
              <span className="envelope-fold envelope-fold-right" />
              <span className="envelope-fold envelope-fold-bottom" />
              <span className="envelope-flap" data-testid="envelope-flap" />
              <span className="envelope-seal"><span className="font-display italic">S<span className="mx-0.5 text-xs">&amp;</span>T</span></span>
            </span>
          </Button>
          <div className="envelope-caption text-center" aria-live="polite">
            <p className="eyebrow text-gold-deep">{stage === "closed" ? "Tap the seal to open" : "Opening your invitation…"}</p>
            <p className="mt-4 font-display text-lg text-muted-foreground">15 – 19 January 2027 · Kantabanji</p>
          </div>
        </div>
      )}
    </>
  );
}