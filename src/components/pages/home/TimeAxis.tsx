import { CLOSE, OPEN, toPercent } from "@/lib/booking";
import { formatHour } from "@/lib/time";

export function TimeAxis({ everyHours }: { everyHours: number }) {
  const hours: number[] = [];
  for (let time = OPEN; time < CLOSE; time += everyHours * 60) hours.push(time);

  return (
    <div className="relative h-4 text-xs tabular-nums text-helper" aria-hidden>
      {hours.map((time) => (
        <span key={time} className="absolute whitespace-nowrap" style={{ left: `${toPercent(time)}%` }}>
          {formatHour(time)}
        </span>
      ))}
    </div>
  );
}
