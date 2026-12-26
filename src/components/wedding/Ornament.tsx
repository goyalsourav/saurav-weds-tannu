import { cn } from "@/lib/utils";

export function Ornament({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center justify-center gap-3 text-gold", className)} aria-hidden>
      <span className="h-px w-14 bg-gold/70 sm:w-24" />
      <svg width="34" height="14" viewBox="0 0 34 14" fill="none">
        <path d="M17 1l6 6-6 6-6-6 6-6z" stroke="currentColor" strokeWidth="1" />
        <circle cx="3" cy="7" r="1.5" fill="currentColor" />
        <circle cx="31" cy="7" r="1.5" fill="currentColor" />
      </svg>
      <span className="h-px w-14 bg-gold/70 sm:w-24" />
    </div>
  );
}

export function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="eyebrow text-gold-deep">{eyebrow}</p>
      <h2 className="mt-4 font-display text-4xl font-medium text-primary sm:text-5xl md:text-6xl">
        {title}
      </h2>
      <Ornament className="mt-6" />
    </div>
  );
}
