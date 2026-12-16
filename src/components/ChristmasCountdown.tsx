import React from 'react';
import { CountdownRemaining } from '../config/christmasConfig';

interface ChristmasCountdownProps {
  countdown: CountdownRemaining;
}

function padTwo(value: number): string {
  return String(Math.max(0, value)).padStart(2, '0');
}

export const ChristmasCountdown: React.FC<ChristmasCountdownProps> = ({ countdown }) => {
  const segments = [
    { label: 'Days', value: padTwo(countdown.days) },
    { label: 'Hours', value: padTwo(countdown.hours) },
    { label: 'Minutes', value: padTwo(countdown.minutes) },
    { label: 'Seconds', value: padTwo(countdown.seconds) },
  ];

  return (
    <div
      aria-label="Christmas offer countdown timer"
      className="rounded-2xl bg-[#0a0d15]/90 border border-rose-500/30 p-3.5 sm:p-4 shadow-lg shadow-rose-950/20 max-w-md"
    >
      <div className="flex items-center justify-between gap-2 mb-2.5">
        <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.16em] text-rose-300 flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-pulse" aria-hidden="true" />
          <span>CHRISTMAS OFFER ENDS IN</span>
        </span>
        <span className="text-[10px] font-mono text-sky-400/90 uppercase tracking-wider">
          Dec 25 EST
        </span>
      </div>

      <div className="grid grid-cols-4 gap-2 sm:gap-2.5">
        {segments.map((segment) => (
          <div
            key={segment.label}
            className="rounded-xl bg-[#06070a] border border-neutral-800 px-2 py-2 sm:py-2.5 text-center"
          >
            <span className="font-mono text-xl sm:text-2xl font-black text-white tabular-nums block leading-none">
              {segment.value}
            </span>
            <span className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider text-neutral-400 block mt-1">
              {segment.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
