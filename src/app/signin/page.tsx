import type { Metadata } from "next";
import { Suspense } from "react";
import { SignInCard } from "@/components/pages/signin/SignInCard";
import { SignInError } from "@/components/pages/signin/SignInError";

export const metadata: Metadata = { title: "Sign in | Room Booking" };

export default function SignInPage({ searchParams }: PageProps<"/signin">) {
  return (
    <main className="flex flex-1 items-center justify-center px-3 py-12 sm:px-6">
      <SignInCard>
        <Suspense>
          <SignInError searchParams={searchParams} />
        </Suspense>
      </SignInCard>
    </main>
  );
}
