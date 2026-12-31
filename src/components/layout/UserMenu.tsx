"use client";

import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useAccessToken } from "@/hooks/useAccessToken";
import { clearAccessToken, getCurrentUser } from "@/lib/authApi";
import { dangerButton } from "@/lib/ui";

export function UserMenu() {
  const router = useRouter();
  const token = useAccessToken();

  const { data: user, isError } = useQuery({
    queryKey: ["me", token],
    queryFn: () => getCurrentUser(token!),
    enabled: Boolean(token),
    retry: false,
  });

  useEffect(() => {
    if (!isError) return;
    clearAccessToken();
    router.replace("/signin");
  }, [isError, router]);

  if (!user) return null;

  return (
    <div className="flex min-w-0 items-center gap-2">
      <span
        aria-hidden
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-sm font-medium text-white"
      >
        {(user.name || user.email).charAt(0).toUpperCase()}
      </span>
      <span className="truncate text-sm text-body max-sm:sr-only" title={user.email}>
        {user.name || user.email}
      </span>
      <button
        type="button"
        onClick={() => {
          clearAccessToken();
          router.replace("/signin");
          router.refresh();
        }}
        className={`${dangerButton} whitespace-nowrap`}
      >
        Sign out
      </button>
    </div>
  );
}
