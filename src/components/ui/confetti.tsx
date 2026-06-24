'use client';

const COLORS = ['#00e676', '#58ff9a', '#2bff8c', '#ffe066', '#ffffff'];

export type ConfettiPiece = {
  left: number;
  delay: number;
  duration: number;
  color: string;
  rotate: number;
  width: number;
  height: number;
  drift: number;
};

/**
 * Build a randomized confetti burst. Call this from an event handler (not during
 * render) so the randomness stays out of React's pure render path, then pass the
 * result to <Confetti />.
 */
export function makeConfettiPieces(count = 64): ConfettiPiece[] {
  return Array.from({ length: count }).map(() => ({
    left: Math.random() * 100,
    delay: Math.random() * 0.25,
    duration: 1.6 + Math.random() * 1.3,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    rotate: Math.random() * 360,
    width: 6 + Math.random() * 5,
    height: 9 + Math.random() * 7,
    drift: (Math.random() - 0.5) * 160
  }));
}

/**
 * Lightweight, dependency-free confetti. The parent controls mount/unmount and
 * supplies the pieces; rendering stays pure. Falls + fades via CSS and respects
 * the global prefers-reduced-motion guard.
 */
export function Confetti({ pieces }: { pieces: ConfettiPiece[] }) {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[120] overflow-hidden">
      {pieces.map((item, index) => (
        <span
          className="absolute top-[-12%] block rounded-[2px]"
          key={index}
          style={
            {
              left: `${item.left}%`,
              width: `${item.width}px`,
              height: `${item.height}px`,
              background: item.color,
              transform: `rotate(${item.rotate}deg)`,
              animation: `confetti-fall ${item.duration}s ${item.delay}s cubic-bezier(0.2, 0.6, 0.3, 1) forwards`,
              '--drift': `${item.drift}px`
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
