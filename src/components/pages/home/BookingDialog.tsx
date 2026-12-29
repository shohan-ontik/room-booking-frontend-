"use client";

import { useEffect, useRef, useState } from "react";
import { CloseIcon } from "@/components/icons";
import { SLOT, getLatestEnd, type Booking, type BookingDraft, type RoomDay } from "@/lib/booking";
import { formatDate, formatDuration, formatTime } from "@/lib/time";
import { field, ghostButton, outlineButton, primaryButton } from "@/lib/ui";

type BookingDialogProps = {
  draft: BookingDraft;
  date: string;
  schedules: RoomDay[];
  onClose: () => void;
  onConfirm: (booking: Booking) => void;
};

const label = "mb-1.5 block text-sm font-medium text-body";

export function BookingDialog({ draft, date, schedules, onClose, onConfirm }: BookingDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleRef = useRef<HTMLInputElement>(null);
  const [title, setTitle] = useState("");
  const [roomId, setRoomId] = useState(draft.roomId);
  const [pickedStart, setPickedStart] = useState(draft.start);
  const [pickedEnd, setPickedEnd] = useState<number | null>(null);

  useEffect(() => {
    dialogRef.current?.showModal();
    titleRef.current?.focus();
  }, []);

  // Only free times are offered, so a booking can't overlap another one. If the
  // room or start changes, fall back to the nearest choice that still works.
  const { bookings, freeStarts } = schedules.find((s) => s.room.id === roomId)!;
  const start = freeStarts.includes(pickedStart) ? pickedStart : freeStarts[0];
  const latestEnd = start === undefined ? 0 : getLatestEnd(bookings, start);
  const ends: number[] = [];
  for (let end = start + SLOT; end <= latestEnd; end += SLOT) ends.push(end);
  const end =
    pickedEnd !== null && ends.includes(pickedEnd) ? pickedEnd : Math.min(start + 60, latestEnd);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="booking-title"
      onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
      className="motion-modal m-auto w-[calc(100%-1.5rem)] max-w-md rounded-xl border border-line bg-card text-body shadow-2xl backdrop:bg-slate-950/60"
    >
      <form
        className="space-y-4 p-5"
        onSubmit={(event) => {
          event.preventDefault();
          if (start === undefined || !title.trim()) return;
          onConfirm({
            id: `${roomId}-${date}-${start}`,
            roomId,
            date,
            start,
            end,
            title: title.trim(),
            mine: true,
          });
        }}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 id="booking-title" className="text-lg font-semibold text-heading">
              Book a room
            </h2>
            <p className="text-sm text-helper">{formatDate(date)}</p>
          </div>
          <button
            type="button"
            aria-label="Close"
            className={ghostButton}
            onClick={() => dialogRef.current?.close()}
          >
            <CloseIcon />
          </button>
        </div>

        <label className="block">
          <span className={label}>Meeting name</span>
          <input
            ref={titleRef}
            required
            maxLength={80}
            className={field}
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />
        </label>

        <label className="block">
          <span className={label}>Room</span>
          <select className={field} value={roomId} onChange={(event) => setRoomId(event.target.value)}>
            {schedules.map(({ room, freeStarts: free }) => (
              <option key={room.id} value={room.id} disabled={free.length === 0}>
                {room.name} ({room.capacity} {room.capacity === 1 ? "person" : "people"})
              </option>
            ))}
          </select>
        </label>

        <div className="grid grid-cols-2 gap-3">
          <label className="block">
            <span className={label}>From</span>
            <select className={field} value={start} onChange={(event) => setPickedStart(Number(event.target.value))}>
              {freeStarts.map((time) => (
                <option key={time} value={time}>
                  {formatTime(time)}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className={label}>To</span>
            <select className={field} value={end} onChange={(event) => setPickedEnd(Number(event.target.value))}>
              {ends.map((time) => (
                <option key={time} value={time}>
                  {formatTime(time)} ({formatDuration(time - start)})
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="flex justify-end gap-2 pt-1">
          <button type="button" className={outlineButton} onClick={() => dialogRef.current?.close()}>
            Cancel
          </button>
          <button type="submit" className={primaryButton} disabled={start === undefined}>
            Book room
          </button>
        </div>
      </form>
    </dialog>
  );
}
