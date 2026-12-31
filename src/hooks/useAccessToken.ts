"use client";

import { useSyncExternalStore } from "react";
import { readAccessToken, subscribeAuthChange } from "@/lib/authToken";

/** Reads the auth cookie on the client without causing a hydration mismatch. */
export function useAccessToken(): string | null {
  return useSyncExternalStore(subscribeAuthChange, readAccessToken, () => null);
}
