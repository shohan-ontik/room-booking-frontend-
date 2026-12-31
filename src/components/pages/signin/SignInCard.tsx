import type { ReactNode } from "react";
import { BrandMark } from "@/components/BrandMark";
import { GoogleSignIn } from "@/components/pages/signin/GoogleSignIn";
import { card } from "@/lib/ui";

/** `children` is the slot for an error message. */
export function SignInCard({ children }: { children: ReactNode }) {
  return (
    <div className={`${card} w-full max-w-sm p-6 sm:p-8`}>
      <BrandMark className="mx-auto h-12 w-12" />
      <h1 className="mt-5 text-center text-xl font-semibold tracking-tight text-heading">
        Sign in to book a room
      </h1>
      <p className="mt-1.5 text-center text-sm text-helper">Use your work Google account.</p>
      {children}
      <GoogleSignIn clientId={process.env.GOOGLE_CLIENT_ID ?? ""} />
    </div>
  );
}
