import Link from "next/link";
import { Suspense } from "react";
import { BrandMark } from "@/components/BrandMark";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { UserMenu } from "@/components/layout/UserMenu";

export function TopBar() {
  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between gap-2 border-b border-line bg-slate-50/80 px-3 backdrop-blur sm:gap-4 sm:px-6 dark:bg-slate-950/80">
      <Link href="/" className="flex shrink-0 items-center gap-2.5 font-semibold text-heading">
        <BrandMark className="h-8 w-8" />
        Room Booking
      </Link>
      <div className="flex min-w-0 items-center gap-1 sm:gap-2">
        <Suspense>
          <UserMenu />
        </Suspense>
        <ThemeToggle />
      </div>
    </header>
  );
}
