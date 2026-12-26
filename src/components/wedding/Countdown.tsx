import { useEffect, useState } from "react";
import { WEDDING_TIME_UTC } from "@/lib/wedding";

function parts(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return [
    { label: "Days", value: Math.floor(s / 86400) },
    { label: "Hours", value: Math.floor((s % 86400) / 3600) },
    { label: "Minutes", value: Math.floor((s % 3600) / 60) },
    { label: "Seconds", value: s % 60 },
  ];
}

export function Countdown() {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  const items = parts(now === null ? 0 : WEDDING_TIME_UTC - now);

  return (
    <div className="grid grid-cols-4 gap-2 sm:gap-4" role="timer" aria-label="Countdown to the wedding">
      {items.map((it) => (
        <div
          key={it.label}
          className="rounded-lg border border-gold/50 bg-card/70 px-1 py-3 text-center backdrop-blur-sm sm:px-4 sm:py-4"
        >
          <div className="font-display text-3xl font-medium tabular-nums text-primary sm:text-4xl">
            {now === null ? "–" : String(it.value).padStart(2, "0")}
          </div>
          <div className="mt-1 text-[0.6rem] uppercase tracking-[0.2em] text-muted-foreground sm:text-[0.68rem]">
            {it.label}
          </div>
        </div>
      ))}
    </div>
  );
}
