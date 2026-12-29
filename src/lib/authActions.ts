"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

export async function signInWithGoogle() {
  if (!process.env.GOOGLE_CLIENT_ID || !process.env.GOOGLE_CLIENT_SECRET) {
    redirect("/signin?error=not_configured");
  }

  const { url } = await auth.api.signInSocial({
    headers: await headers(),
    body: { provider: "google", callbackURL: "/", errorCallbackURL: "/signin" },
  });
  redirect(url ?? "/signin?error=unknown");
}

export async function signOut() {
  await auth.api.signOut({ headers: await headers() });
  redirect("/signin");
}
