"use client";

import { useEffect, useRef, useState } from "react";

type GoogleCredentialResponse = { credential: string };

type GoogleAccountsId = {
  initialize: (config: {
    client_id: string;
    callback: (response: GoogleCredentialResponse) => void;
  }) => void;
  renderButton: (
    parent: HTMLElement,
    options: {
      theme: "outline" | "filled_black";
      size: "large";
      width: number;
      text: "signin_with";
      shape: "rectangular";
    },
  ) => void;
};

declare global {
  interface Window {
    google?: { accounts: { id: GoogleAccountsId } };
  }
}

const GIS_SCRIPT_SRC = "https://accounts.google.com/gsi/client";

type GoogleButtonProps = {
  clientId: string;
  pending: boolean;
  onCredential: (credential: string) => void;
};

export function GoogleButton({ clientId, pending, onCredential }: GoogleButtonProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const onCredentialRef = useRef(onCredential);
  const [scriptFailed, setScriptFailed] = useState(false);

  useEffect(() => {
    onCredentialRef.current = onCredential;
  }, [onCredential]);

  useEffect(() => {
    if (!clientId) return;
    let cancelled = false;

    const render = () => {
      if (cancelled || !window.google?.accounts?.id || !containerRef.current) return;
      window.google.accounts.id.initialize({
        client_id: clientId,
        callback: (response) => onCredentialRef.current(response.credential),
      });
      window.google.accounts.id.renderButton(containerRef.current, {
        theme: document.documentElement.classList.contains("dark") ? "filled_black" : "outline",
        size: "large",
        width: 320,
        text: "signin_with",
        shape: "rectangular",
      });
    };

    if (window.google?.accounts?.id) {
      render();
      return;
    }

    const existing = document.querySelector<HTMLScriptElement>(`script[src="${GIS_SCRIPT_SRC}"]`);
    const script =
      existing ??
      Object.assign(document.createElement("script"), {
        src: GIS_SCRIPT_SRC,
        async: true,
        defer: true,
      });
    script.addEventListener("load", render);
    script.addEventListener("error", () => {
      if (!cancelled) setScriptFailed(true);
    });
    if (!existing) document.head.appendChild(script);

    return () => {
      cancelled = true;
      script.removeEventListener("load", render);
    };
  }, [clientId]);

  if (!clientId) {
    return (
      <p role="alert" className="text-center text-sm text-danger">
        Google sign-in isn&apos;t configured. Set GOOGLE_CLIENT_ID in .env.
      </p>
    );
  }

  if (scriptFailed) {
    return (
      <p role="alert" className="text-center text-sm text-danger">
        Could not load Google sign-in. Check your connection and try again.
      </p>
    );
  }

  return (
    <div
      aria-busy={pending}
      className={`flex w-full items-center justify-center py-0.5 transition-opacity ${
        pending ? "pointer-events-none opacity-50" : ""
      }`}
    >
      <div ref={containerRef} />
    </div>
  );
}
