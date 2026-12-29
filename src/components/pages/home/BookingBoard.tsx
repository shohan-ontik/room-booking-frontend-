"use client";

import { useState } from "react";
import { BoardSkeleton } from "@/components/pages/home/BoardSkeleton";
import { BoardToolbar } from "@/components/pages/home/BoardToolbar";
import { BookingDialog } from "@/components/pages/home/BookingDialog";
import { MyBookings } from "@/components/pages/home/MyBookings";
import { RoomSchedule } from "@/components/pages/home/RoomSchedule";
import { useNow } from "@/hooks/useNow";
import {
  CLOSE,
  OPEN,
  SLOT,
  getFreeStarts,
  isFreeAt,
  type Booking,
  type BookingDraft,
  type Room,
} from "@/lib/booking";
import { getSampleBookings } from "@/lib/sampleData";
import { addDays, formatDate, toDateKey } from "@/lib/time";
import { primaryButton } from "@/lib/ui";

export function BookingBoard({ rooms }: { rooms: Room[] }) {
  const now = useNow();
  const [pickedDate, setPickedDate] = useState<string | null>(null);
  const [minCapacity, setMinCapacity] = useState(0);
  const [freeNowOnly, setFreeNowOnly] = useState(false);
  const [myBookings, setMyBookings] = useState<Booking[]>([]);
  const [draft, setDraft] = useState<BookingDraft | null>(null);

  if (!now) return <BoardSkeleton rows={rooms.length} />;

  const today = toDateKey(now);
  const minutes = now.getHours() * 60 + now.getMinutes();
  // After closing time there is nothing left to book today, so start on tomorrow.
  const firstDate = minutes >= CLOSE ? addDays(today, 1) : today;
  const date = pickedDate && pickedDate > firstDate ? pickedDate : firstDate;

  const liveTime = date === today && minutes >= OPEN ? minutes : null;
  const earliest = liveTime === null ? OPEN : Math.floor(liveTime / SLOT) * SLOT;

  const myDay = myBookings.filter((b) => b.date === date).sort((a, b) => a.start - b.start);
  const bookings = [...getSampleBookings(date), ...myDay];
  const schedules = rooms.map((room) => {
    const roomBookings = bookings.filter((b) => b.roomId === room.id);
    return {
      room,
      bookings: roomBookings,
      freeStarts: getFreeStarts(roomBookings, earliest),
      freeNow: liveTime !== null && isFreeAt(roomBookings, liveTime),
    };
  });

  const visible = schedules.filter(
    (s) => s.room.capacity >= minCapacity && (!freeNowOnly || liveTime === null || s.freeNow),
  );
  const freeCount = schedules.filter((s) => s.freeNow).length;
  // The smallest room that opens up first, so big rooms stay free for big groups.
  const soonest = visible
    .filter((s) => s.freeStarts.length > 0)
    .sort(
      (a, b) => a.freeStarts[0] - b.freeStarts[0] || a.room.capacity - b.room.capacity,
    )[0];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-heading">
            {liveTime === null
              ? "Find a room"
              : `${freeCount} of ${rooms.length} rooms ${freeCount === 1 ? "is" : "are"} free right now`}
          </h1>
          <p className="mt-1 text-sm text-helper">{formatDate(date)}</p>
        </div>
        <button
          type="button"
          className={primaryButton}
          disabled={!soonest}
          onClick={() => setDraft({ roomId: soonest.room.id, start: soonest.freeStarts[0] })}
        >
          Book a room
        </button>
      </div>

      <BoardToolbar
        date={date}
        firstDate={firstDate}
        firstDateLabel={firstDate === today ? "Today" : "Tomorrow"}
        onDateChange={setPickedDate}
        minCapacity={minCapacity}
        onMinCapacityChange={setMinCapacity}
        freeNowOnly={freeNowOnly}
        onFreeNowOnlyChange={setFreeNowOnly}
        showFreeNow={liveTime !== null}
      />

      <MyBookings
        bookings={myDay}
        rooms={rooms}
        onCancel={(id) => setMyBookings((all) => all.filter((b) => b.id !== id))}
      />

      <RoomSchedule
        schedules={visible}
        liveTime={liveTime}
        onBook={setDraft}
        onClearFilters={() => {
          setMinCapacity(0);
          setFreeNowOnly(false);
        }}
      />

      {draft && (
        <BookingDialog
          draft={draft}
          date={date}
          schedules={schedules}
          onClose={() => setDraft(null)}
          onConfirm={(booking) => {
            setMyBookings((all) => [...all, booking]);
            setDraft(null);
          }}
        />
      )}
    </div>
  );
}
