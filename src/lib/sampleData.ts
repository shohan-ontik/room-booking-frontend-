// Placeholder rooms and bookings. Replace with real data once there is a backend.
import type { Booking, Room } from "@/lib/booking";

export const rooms: Room[] = [
  { id: "boardroom", name: "Boardroom", floor: "Floor 3", capacity: 14, features: ["Video call", "Display"] },
  { id: "meeting-a", name: "Meeting Room A", floor: "Floor 2", capacity: 8, features: ["Video call", "Whiteboard"] },
  { id: "meeting-b", name: "Meeting Room B", floor: "Floor 2", capacity: 6, features: ["Display"] },
  { id: "training", name: "Training Room", floor: "Floor 1", capacity: 24, features: ["Projector", "Whiteboard"] },
  { id: "focus", name: "Focus Room", floor: "Floor 2", capacity: 4, features: ["Whiteboard"] },
  { id: "call-booth", name: "Call Booth", floor: "Floor 3", capacity: 1, features: ["Video call"] },
];

type Slot = [startHour: number, endHour: number, title: string];

const dayPatterns: Slot[][] = [
  [[9.5, 11, "Leadership sync"], [13, 14, "Client review"], [16, 17.5, "Quarterly planning"]],
  [[9, 9.5, "Standup"], [11, 12.5, "Design review"], [14, 16, "Sprint planning"]],
  [[10, 11, "Interview"], [15.5, 16.5, "Product demo"]],
  [[9, 12, "Onboarding"], [13.5, 15, "Workshop"], [15, 16, "Team retro"]],
  [[12, 13, "One-on-one"], [17, 18, "Project handover"]],
  [[9.5, 10, "Vendor call"], [11.5, 12, "Phone screen"], [14, 14.5, "Support call"]],
];

export function getSampleBookings(date: string): Booking[] {
  const day = Number(date.slice(-2));
  return rooms.flatMap((room, index) =>
    dayPatterns[(index + day) % dayPatterns.length].map(([start, end, title]) => ({
      id: `${room.id}-${date}-${start * 60}`,
      roomId: room.id,
      date,
      start: start * 60,
      end: end * 60,
      title,
      mine: false,
    })),
  );
}
