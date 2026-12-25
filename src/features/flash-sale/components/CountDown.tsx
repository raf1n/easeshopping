'use client';

import { useEffect, useState } from 'react';
import { endOfShopDay } from '@/lib/shopDay';
import { timeLeft } from '../timeLeft';

export function CountDown({ lastDay }: { lastDay: string }) {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);

  // The server's clock differs from the visitor's, so the time is only shown in the browser.
  if (now === null) return <div className="h-20" />;
  const left = timeLeft(endOfShopDay(lastDay), now);
  if (!left) return <p className="flex h-20 items-center font-semibold">This sale has ended</p>;

  return (
    <dl role="timer" className="flex h-20 gap-3">
      {Object.entries(left).map(([unit, amount]) => (
        <div key={unit} className="flex min-w-18 px-2 flex-col-reverse items-center justify-center rounded bg-white">
          <dt className="text-xs text-muted capitalize">{unit}</dt>
          <dd className="text-2xl font-bold tabular-nums">{String(amount).padStart(2, '0')}</dd>
        </div>
      ))}
    </dl>
  );
}
