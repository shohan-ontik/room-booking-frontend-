import { BookingBoard } from "@/components/pages/home/BookingBoard";
import { rooms } from "@/lib/sampleData";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-3 py-6 sm:px-6 sm:py-8">
      <BookingBoard rooms={rooms} />
    </main>
  );
}
