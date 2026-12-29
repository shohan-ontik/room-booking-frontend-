import { RoomRow, rowGrid } from "@/components/pages/home/RoomRow";
import { TimeAxis } from "@/components/pages/home/TimeAxis";
import type { BookingDraft, RoomDay } from "@/lib/booking";
import { card, outlineButton } from "@/lib/ui";

type RoomScheduleProps = {
  schedules: RoomDay[];
  liveTime: number | null;
  onBook: (draft: BookingDraft) => void;
  onClearFilters: () => void;
};

export function RoomSchedule({ schedules, liveTime, onBook, onClearFilters }: RoomScheduleProps) {
  if (schedules.length === 0) {
    return (
      <div className={`${card} flex flex-col items-center gap-3 px-4 py-16 text-center`}>
        <p className="text-sm text-body">No rooms match these filters.</p>
        <button type="button" className={outlineButton} onClick={onClearFilters}>
          Clear filters
        </button>
      </div>
    );
  }

  return (
    <section aria-label="Rooms" className={card}>
      <div className={`${rowGrid} hidden border-b border-line px-4 py-2`}>
        <span className="text-xs font-medium text-helper">Room</span>
        <TimeAxis everyHours={1} />
      </div>
      <ul className="divide-y divide-line">
        {schedules.map((schedule) => (
          <RoomRow key={schedule.room.id} schedule={schedule} liveTime={liveTime} onBook={onBook} />
        ))}
      </ul>
    </section>
  );
}
