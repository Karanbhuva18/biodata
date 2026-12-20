import { useEffect, useState } from 'react';
import { biodataConfig } from '../data/biodataConfig';

interface AgeBreakdown {
  years: number;
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export function calculateLiveAge(
  birthYear: number,
  birthMonth: number, // 1-12
  birthDay: number,
  now: Date = new Date()
): AgeBreakdown {
  let years = now.getFullYear() - birthYear;
  let months = now.getMonth() + 1 - birthMonth;
  let days = now.getDate() - birthDay;

  if (days < 0) {
    months -= 1;
    // Days in the previous calendar month
    const prevMonthLastDay = new Date(
      now.getFullYear(),
      now.getMonth(),
      0
    ).getDate();
    days += prevMonthLastDay;
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  return {
    years: Math.max(0, years),
    months: Math.max(0, months),
    days: Math.max(0, days),
    hours: now.getHours(),
    minutes: now.getMinutes(),
    seconds: now.getSeconds(),
  };
}

interface LiveAgeProps {
  compact?: boolean;
}

export function LiveAge({ compact = false }: LiveAgeProps) {
  const { year, month, day } = biodataConfig.birthDateParts;
  const [age, setAge] = useState<AgeBreakdown>(() =>
    calculateLiveAge(year, month, day)
  );

  useEffect(() => {
    const update = () => setAge(calculateLiveAge(year, month, day));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, [year, month, day]);

  const pad = (n: number) => String(n).padStart(2, '0');

  if (compact) {
    return (
      <span className="inline-flex flex-col leading-snug tabular-nums">
        <span>
          {age.years} yrs {age.months} mos {age.days} days
        </span>
        <span className="text-xs font-medium text-[#702C3B]">
          {age.hours} hrs {pad(age.minutes)}m {pad(age.seconds)}s
        </span>
      </span>
    );
  }

  return (
    <span className="inline-flex flex-wrap items-baseline gap-x-1.5 leading-snug tabular-nums">
      <span>
        {age.years} years {age.months} months {age.days} days,
      </span>
      <span className="font-semibold text-[#702C3B]">
        {age.hours} hrs {pad(age.minutes)}m {pad(age.seconds)}s
      </span>
    </span>
  );
}
