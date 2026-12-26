const PETALS = Array.from({ length: 12 }, (_, i) => ({
  left: (i * 37 + 5) % 100,
  size: 10 + ((i * 7) % 10),
  duration: 14 + ((i * 5) % 12),
  delay: -((i * 3.3) % 18),
}));

export function Petals() {
  return (
    <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden" aria-hidden>
      {PETALS.map((p, i) => (
        <span
          key={i}
          className="petal"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
