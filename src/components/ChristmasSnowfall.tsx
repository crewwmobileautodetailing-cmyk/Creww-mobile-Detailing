import React from 'react';

interface SnowflakeSpec {
  id: number;
  leftPercent: number;
  sizePx: number;
  durationSec: number;
  delaySec: number;
  opacity: number;
  driftPx: number;
  desktopOnly?: boolean;
}

// Deterministic lightweight set of subtle snowflakes (24 total; 14 on narrow mobile screens)
const SNOWFLAKES: SnowflakeSpec[] = [
  { id: 1, leftPercent: 4, sizePx: 4, durationSec: 13, delaySec: -2, opacity: 0.45, driftPx: 18 },
  { id: 2, leftPercent: 9, sizePx: 3, durationSec: 16, delaySec: -9, opacity: 0.3, driftPx: -14, desktopOnly: true },
  { id: 3, leftPercent: 14, sizePx: 5, durationSec: 12, delaySec: -5, opacity: 0.5, driftPx: 22 },
  { id: 4, leftPercent: 19, sizePx: 3, durationSec: 17, delaySec: -11, opacity: 0.35, driftPx: -18, desktopOnly: true },
  { id: 5, leftPercent: 24, sizePx: 4, durationSec: 14, delaySec: -3, opacity: 0.42, driftPx: 14 },
  { id: 6, leftPercent: 29, sizePx: 3, durationSec: 15, delaySec: -7, opacity: 0.28, driftPx: -20, desktopOnly: true },
  { id: 7, leftPercent: 34, sizePx: 5, durationSec: 11.5, delaySec: -1, opacity: 0.48, driftPx: 16 },
  { id: 8, leftPercent: 39, sizePx: 3, durationSec: 18, delaySec: -12, opacity: 0.32, driftPx: -12, desktopOnly: true },
  { id: 9, leftPercent: 44, sizePx: 4, durationSec: 13.5, delaySec: -6, opacity: 0.4, driftPx: 20 },
  { id: 10, leftPercent: 49, sizePx: 3, durationSec: 16.5, delaySec: -14, opacity: 0.3, driftPx: -16, desktopOnly: true },
  { id: 11, leftPercent: 54, sizePx: 5, durationSec: 12.5, delaySec: -4, opacity: 0.46, driftPx: 15 },
  { id: 12, leftPercent: 59, sizePx: 3, durationSec: 15.5, delaySec: -8, opacity: 0.34, driftPx: -22, desktopOnly: true },
  { id: 13, leftPercent: 64, sizePx: 4, durationSec: 14.5, delaySec: -10, opacity: 0.42, driftPx: 18 },
  { id: 14, leftPercent: 69, sizePx: 3, durationSec: 17.5, delaySec: -3, opacity: 0.28, driftPx: -14, desktopOnly: true },
  { id: 15, leftPercent: 74, sizePx: 5, durationSec: 12, delaySec: -7, opacity: 0.48, driftPx: 22 },
  { id: 16, leftPercent: 79, sizePx: 3, durationSec: 16, delaySec: -13, opacity: 0.32, driftPx: -18, desktopOnly: true },
  { id: 17, leftPercent: 84, sizePx: 4, durationSec: 13, delaySec: -2, opacity: 0.44, driftPx: 14 },
  { id: 18, leftPercent: 89, sizePx: 3, durationSec: 15, delaySec: -9, opacity: 0.3, driftPx: -16, desktopOnly: true },
  { id: 19, leftPercent: 93, sizePx: 5, durationSec: 12.5, delaySec: -5, opacity: 0.46, driftPx: 16 },
  { id: 20, leftPercent: 97, sizePx: 3, durationSec: 17, delaySec: -11, opacity: 0.34, driftPx: -12, desktopOnly: true },
  { id: 21, leftPercent: 22, sizePx: 4, durationSec: 14.5, delaySec: -8, opacity: 0.38, driftPx: -16 },
  { id: 22, leftPercent: 47, sizePx: 4, durationSec: 15.5, delaySec: -12, opacity: 0.36, driftPx: 18 },
  { id: 23, leftPercent: 71, sizePx: 4, durationSec: 13.5, delaySec: -6, opacity: 0.4, driftPx: -15 },
  { id: 24, leftPercent: 86, sizePx: 4, durationSec: 16, delaySec: -14, opacity: 0.36, driftPx: 12 },
];

export const ChristmasSnowfall: React.FC<{ active: boolean }> = ({ active }) => {
  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      className="christmas-snowfall-layer fixed inset-0 pointer-events-none z-30 overflow-hidden select-none"
    >
      {SNOWFLAKES.map((flake) => (
        <span
          key={flake.id}
          className={`christmas-snowflake absolute -top-3 rounded-full bg-sky-100/90 shadow-[0_0_6px_rgba(186,230,253,0.45)] ${
            flake.desktopOnly ? 'hidden sm:block' : 'block'
          }`}
          style={{
            left: `${flake.leftPercent}%`,
            width: `${flake.sizePx}px`,
            height: `${flake.sizePx}px`,
            opacity: flake.opacity,
            animationDuration: `${flake.durationSec}s`,
            animationDelay: `${flake.delaySec}s`,
            ['--snow-drift' as string]: `${flake.driftPx}px`,
          }}
        />
      ))}
    </div>
  );
};
