/**
 * Ninsoarea și dunga de baston din header-ul de Crăciun (lib/christmas.ts). Doar CSS, fără JavaScript: fulgii au poziții
 * fixe (aceleași pe server și în browser), cad doar peste header și nu prind click-uri. La „reduce motion” stau pe loc.
 */
const FLAKES = Array.from({ length: 30 }, (_, i) => ({
  left: (i * 37 + 11) % 100,
  size: 2 + ((i * 7) % 4),
  duration: 6 + ((i * 13) % 7),
  delay: -((i * 17) % 11),
  drift: ((i * 29) % 25) - 12,
  opacity: 0.55 + ((i * 11) % 40) / 100,
}));

export function Snowfall() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <style>{`
        @keyframes ninsoare { from { transform: translate3d(0, -10px, 0); } to { transform: translate3d(var(--drift), 90px, 0); } }
        .fulg { position: absolute; top: 0; border-radius: 9999px; background: #fff; animation: ninsoare linear infinite; }
        @media (prefers-reduced-motion: reduce) { .fulg { animation: none; top: var(--still); } }
      `}</style>
      {FLAKES.map((f, i) => (
        <span
          key={i}
          className="fulg"
          style={
            {
              left: `${f.left}%`,
              width: f.size,
              height: f.size,
              opacity: f.opacity,
              animationDuration: `${f.duration}s`,
              animationDelay: `${f.delay}s`,
              "--drift": `${f.drift}px`,
              "--still": `${(i * 23) % 60}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

/** Dunga roșu cu alb de sub header, ca un baston de Crăciun. */
export function ChristmasStripe() {
  return (
    <div
      aria-hidden="true"
      className="h-1.5 w-full"
      style={{ background: "repeating-linear-gradient(135deg, #ffffff 0 10px, #b3121f 10px 20px)" }}
    />
  );
}
