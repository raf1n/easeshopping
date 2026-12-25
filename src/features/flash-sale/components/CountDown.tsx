'use client';

import { useEffect, useState } from 'react';
import { formatDate } from '@/lib/format';
import { endOfShopDay } from '@/lib/shopDay';
import { timeLeft } from '../timeLeft';

/** Longer than this, a ticking clock says less than the date does. */
const LONGEST_COUNTDOWN_DAYS = 30;
const twoDigits = (amount: number) => String(amount).padStart(2, '0');

export function CountDown({ lastDay }: { lastDay: string }) {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);

  // The server's clock differs from the visitor's, so the time is only shown in the browser.
  if (now === null) return <p className="h-7" />;
  const left = timeLeft(endOfShopDay(lastDay), now);
  if (!left) return <p className="h-7 font-semibold">This sale has ended</p>;
  if (left.days > LONGEST_COUNTDOWN_DAYS) return <p className="h-7">Ends on {formatDate(lastDay)}</p>;

  const { days, hours, minutes, seconds } = left;
  return (
    <p role="timer" className="h-7 text-lg tabular-nums">
      Ends in{' '}
      <span className="font-semibold">
        {days > 0 && `${days} ${days === 1 ? 'day' : 'days'} `}
        {[hours, minutes, seconds].map(twoDigits).join(':')}
      </span>
    </p>
  );
}
