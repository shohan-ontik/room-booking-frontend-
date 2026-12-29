import { RoomTimeline } from "@/components/pages/home/RoomTimeline";
import { TimeAxis } from "@/components/pages/home/TimeAxis";
import { getRoomStatus, type BookingDraft, type RoomDay } from "@/lib/booking";
import { badgeTone, outlineButton } from "@/lib/ui";

export const rowGrid = "lg:grid lg:grid-cols-[15rem_1fr_5rem] lg:items-center lg:gap-6";

type RoomRowProps = {
  schedule: RoomDay;
  liveTime: number | null;
  onBook: (draft: BookingDraft) => void;
};

export function RoomRow({ schedule, liveTime, onBook }: RoomRowProps) {
  const { room, bookings, freeStarts } = schedule;
  const status = getRoomStatus(bookings, liveTime, freeStarts);

  const bookButton = (className: string) => (
    <button
      type="button"
      className={`${outlineButton} ${className}`}
      aria-label={`Book ${room.name}`}
      disabled={freeStarts.length === 0}
      onClick={() => onBook({ roomId: room.id, start: freeStarts[0] })}
    >
      Book
    </button>
  );

  return (
    <li className={`${rowGrid} p-4`}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="font-medium text-heading">{room.name}</h2>
          <p className="mt-0.5 text-xs text-helper">
            {room.capacity} {room.capacity === 1 ? "person" : "people"}, {room.floor}
          </p>
          <p className="text-xs text-helper">{room.features.join(", ")}</p>
          <span className={`${badgeTone[status.tone]} mt-2`}>{status.label}</span>
        </div>
        {bookButton("lg:hidden")}
      </div>
      <div className="mt-3 space-y-1 lg:mt-0">
        <RoomTimeline schedule={schedule} liveTime={liveTime} onBook={onBook} />
        <div className="lg:hidden">
          <TimeAxis everyHours={2} />
        </div>
      </div>
      {bookButton("hidden lg:block")}
    </li>
  );
}
