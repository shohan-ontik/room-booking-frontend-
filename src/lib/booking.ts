import { formatDuration, formatTime } from "@/lib/time";

export type Room = {
  id: string;
  name: string;
  floor: string;
  capacity: number;
  features: string[];
};

export type Booking = {
  id: string;
  roomId: string;
  date: string;
  start: number;
  end: number;
  title: string;
  mine: boolean;
};

/** One room's bookings, and the start times still open, for the day shown. */
export type RoomDay = {
  room: Room;
  bookings: Booking[];
  freeStarts: number[];
};

/** What the booking dialog opens with. */
export type BookingDraft = { roomId: string; start: number };

export type RoomStatus = { tone: "success" | "warning"; label: string };

export const OPEN = 9 * 60;
export const CLOSE = 19 * 60;
export const SLOT = 30;

/** Position of a time on the day timeline, in percent. */
export function toPercent(minutes: number): number {
  return ((minutes - OPEN) / (CLOSE - OPEN)) * 100;
}

/** Every slot that can still be booked, from `earliest` until closing time. */
export function getFreeStarts(bookings: Booking[], earliest: number): number[] {
  const starts: number[] = [];
  for (let start = OPEN; start < CLOSE; start += SLOT) {
    const taken = bookings.some((b) => start < b.end && start + SLOT > b.start);
    if (start >= earliest && !taken) starts.push(start);
  }
  return starts;
}

/** The latest a booking from `start` can run: the next booking, or closing time. */
export function getLatestEnd(bookings: Booking[], start: number): number {
  return Math.min(CLOSE, ...bookings.filter((b) => b.start >= start).map((b) => b.start));
}

export function isFreeAt(bookings: Booking[], minutes: number): boolean {
  return !bookings.some((b) => b.start <= minutes && minutes < b.end);
}

/** `now` is null when the day shown isn't in progress. */
export function getRoomStatus(
  bookings: Booking[],
  now: number | null,
  freeStarts: number[],
): RoomStatus {
  if (now === null) {
    return freeStarts.length === 0
      ? { tone: "warning", label: "No time left" }
      : { tone: "success", label: `${formatDuration(freeStarts.length * SLOT)} free` };
  }

  if (isFreeAt(bookings, now)) {
    const until = getLatestEnd(bookings, now);
    return {
      tone: "success",
      label: until === CLOSE ? "Free for the rest of the day" : `Free until ${formatTime(until)}`,
    };
  }

  // Follow back-to-back bookings to the time the room really opens up.
  let until = now;
  for (const booking of [...bookings].sort((a, b) => a.start - b.start)) {
    if (booking.start <= until && booking.end > until) until = booking.end;
  }
  return {
    tone: "warning",
    label: until >= CLOSE ? "In use until closing" : `In use until ${formatTime(until)}`,
  };
}
