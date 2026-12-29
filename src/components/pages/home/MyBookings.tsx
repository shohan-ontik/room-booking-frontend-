import type { Booking, Room } from "@/lib/booking";
import { formatTime } from "@/lib/time";
import { card, dangerButton } from "@/lib/ui";

type MyBookingsProps = {
  bookings: Booking[];
  rooms: Room[];
  onCancel: (id: string) => void;
};

export function MyBookings({ bookings, rooms, onCancel }: MyBookingsProps) {
  return (
    // The live region stays mounted so new bookings are announced.
    <div aria-live="polite" className="empty:hidden">
      {bookings.length > 0 && (
        <section className={`${card} motion-tab-in p-4`}>
          <h2 className="text-sm font-semibold text-heading">Your bookings</h2>
          <ul className="mt-2 divide-y divide-line">
            {bookings.map((booking) => (
              <li key={booking.id} className="flex items-center justify-between gap-3 py-2 last:pb-0">
                <div className="min-w-0 text-sm">
                  <p className="truncate font-medium text-heading">{booking.title}</p>
                  <p className="text-helper">
                    {rooms.find((room) => room.id === booking.roomId)?.name},{" "}
                    {formatTime(booking.start)} to {formatTime(booking.end)}
                  </p>
                </div>
                <button
                  type="button"
                  className={dangerButton}
                  aria-label={`Cancel ${booking.title}`}
                  onClick={() => onCancel(booking.id)}
                >
                  Cancel
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
