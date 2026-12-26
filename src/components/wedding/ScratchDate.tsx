import { useEffect, useRef, useState, type PointerEvent } from "react";
import { Countdown } from "./Countdown";

export function reachedScratchThreshold(pixels: Uint8ClampedArray) {
  let cleared = 0;
  const total = pixels.length / 4;
  for (let i = 3; i < pixels.length; i += 4) {
    if ((pixels[i] ?? 255) < 128) cleared++;
  }
  return total > 0 && cleared / total >= 0.1;
}

export function ScratchDate() {
  const [revealed, setRevealed] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const previous = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d", { willReadFrequently: true });
    if (!canvas || !ctx) return;
    const styles = getComputedStyle(canvas);
    ctx.fillStyle = styles.getPropertyValue("--gold").trim();
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = styles.getPropertyValue("--foreground").trim();
    ctx.textAlign = "center";
    ctx.font = "italic 26px Georgia, serif";
    ctx.fillText("A date to remember", 200, 56);
    ctx.font = "14px Georgia, serif";
    ctx.fillText("Scratch here to reveal", 200, 88);
  }, []);

  function scratch(event: PointerEvent<HTMLButtonElement>) {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d", { willReadFrequently: true });
    if (!canvas || !ctx) return;
    const rect = canvas.getBoundingClientRect();
    const point = {
      x: (event.clientX - rect.left) * canvas.width / rect.width,
      y: (event.clientY - rect.top) * canvas.height / rect.height,
    };
    const start = previous.current ?? point;
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineWidth = 32;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(start.x, start.y);
    ctx.lineTo(point.x, point.y);
    ctx.stroke();
    previous.current = point;
    if (reachedScratchThreshold(ctx.getImageData(0, 0, canvas.width, canvas.height).data)) {
      previous.current = null;
      setRevealed(true);
    }
  }

  return (
    <div className="mx-auto mt-8 max-w-md" data-testid="scratch-date" data-revealed={revealed}>
      <div className="relative flex min-h-32 items-center justify-center overflow-hidden rounded-xl border border-gold/70 bg-card shadow-soft">
        <div aria-hidden={!revealed} className="px-2 py-5">
          <p className="font-display text-2xl tracking-wide text-foreground sm:text-3xl">
            15 – 19 January 2027
          </p>
          <p className="eyebrow mt-3 text-muted-foreground">Kantabanji</p>
        </div>
        {!revealed && (
          <button
            type="button"
            aria-label="Scratch to reveal the wedding date"
            className="absolute inset-0 touch-none cursor-crosshair focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-ring"
            onClick={(event) => { if (event.detail === 0) setRevealed(true); }}
            onPointerDown={(event) => {
              previous.current = null;
              event.currentTarget.setPointerCapture(event.pointerId);
              scratch(event);
            }}
            onPointerMove={(event) => { if (previous.current) scratch(event); }}
            onPointerUp={() => { previous.current = null; }}
            onPointerCancel={() => { previous.current = null; }}
          >
            <canvas ref={canvasRef} width={400} height={130} className="h-full w-full" aria-hidden="true" />
          </button>
        )}
      </div>
      <p className="mt-3 text-xs tracking-wide text-muted-foreground" aria-live="polite">
        {revealed ? "Let the countdown begin" : "Scratch a little to uncover our date · Keyboard: press Enter"}
      </p>
      {revealed && <div className="mt-6"><Countdown /></div>}
    </div>
  );
}