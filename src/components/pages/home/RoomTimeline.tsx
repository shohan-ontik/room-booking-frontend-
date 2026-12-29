import { CLOSE, OPEN, SLOT, toPercent, type BookingDraft, type RoomDay } from "@/lib/booking";
import { formatTime } from "@/lib/time";

type RoomTimelineProps = {
  schedule: RoomDay;
  liveTime: number | null;
  onBook: (draft: BookingDraft) => void;
};

const hourLines = {
  backgroundImage: "linear-gradient(to right, var(--line) 1px, transparent 1px)",
  backgroundSize: `${(60 / (CLOSE - OPEN)) * 100}% 100%`,
};

function span(start: number, end: number) {
  return { left: `${toPercent(start)}%`, width: `${toPercent(end) - toPercent(start)}%` };
}

export function RoomTimeline({ schedule, liveTime, onBook }: RoomTimelineProps) {
  const { room, bookings, freeStarts } = schedule;

  return (
    <div
      className="relative h-12 overflow-hidden rounded-lg border border-line bg-background"
      style={hourLines}
    >
      {liveTime !== null && (
        <div className="cal-weekend absolute inset-y-0 opacity-50 dark:opacity-100" style={span(OPEN, liveTime)} />
      )}

      {/* Pointer shortcut. Keyboard users get the same times from the Book button. */}
      {freeStarts.map((start) => (
        <button
          key={start}
          type="button"
          tabIndex={-1}
          title={`Book from ${formatTime(start)}`}
          aria-label={`Book ${room.name} from ${formatTime(start)}`}
          className="absolute inset-y-0 cursor-pointer transition-colors hover:bg-indigo-500/20"
          style={span(start, start + SLOT)}
          onClick={() => onBook({ roomId: room.id, start })}
        />
      ))}

      {/* Drawn before the bookings so it never crosses their titles. */}
      {liveTime !== null && (
        <div
          className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-rose-500"
          style={{ left: `${toPercent(liveTime)}%` }}
        />
      )}

      {bookings.map((booking) => (
        <div
          key={booking.id}
          title={`${booking.title}, ${formatTime(booking.start)} to ${formatTime(booking.end)}`}
          className="absolute inset-y-1 px-px"
          style={span(booking.start, booking.end)}
        >
          <div
            className={`flex h-full items-center overflow-hidden rounded-md border px-2 text-xs font-medium ${
              booking.mine
                ? "border-indigo-500 bg-indigo-600 text-white"
                : "border-line-strong bg-muted text-body"
            }`}
          >
            <span
              className={
                booking.end - booking.start < 60 ? "sr-only" : "truncate max-sm:sr-only"
              }
            >
              {booking.title}
            </span>
            <span className="sr-only">
              , {formatTime(booking.start)} to {formatTime(booking.end)}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
