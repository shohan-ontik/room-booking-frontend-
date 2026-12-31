"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { signInWithGoogleCredential, saveAccessToken } from "@/lib/authApi";
import { GoogleButton } from "@/components/pages/signin/GoogleButton";

export function GoogleSignIn({ clientId }: { clientId: string }) {
  const router = useRouter();
  const mutation = useMutation({
    mutationFn: signInWithGoogleCredential,
    onSuccess: ({ access_token, expires_in }) => {
      saveAccessToken(access_token, expires_in);
      router.replace("/");
      router.refresh();
    },
  });

  return (
    <div className="mt-6">
      <GoogleButton
        clientId={clientId}
        pending={mutation.isPending}
        onCredential={(credential) => mutation.mutate(credential)}
      />
      {mutation.isPending && (
        <p className="mt-3 text-center text-sm text-helper">Signing you in…</p>
      )}
      {mutation.isError && (
        <p
          role="alert"
          className="mt-5 rounded-lg border border-rose-500/20 bg-rose-500/10 px-3 py-2 text-sm text-danger"
        >
          {mutation.error.message}
        </p>
      )}
    </div>
  );
}
