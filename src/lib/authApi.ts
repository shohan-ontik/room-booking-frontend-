import { ACCESS_TOKEN_COOKIE, clearAccessToken, readAccessToken, saveAccessToken } from "@/lib/authToken";

export { ACCESS_TOKEN_COOKIE, clearAccessToken, readAccessToken, saveAccessToken };

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:5001";

export type ApiUser = {
  id: string;
  google_sub: string;
  email: string;
  name: string | null;
  picture: string | null;
  created_at: string;
  last_login_at: string;
};

export type GoogleAuthResponse = {
  access_token: string;
  token_type: string;
  expires_in: number;
  is_new_user: boolean;
  user: ApiUser;
};

async function readError(response: Response, fallback: string): Promise<string> {
  const body = await response.json().catch(() => null);
  const detail = body && typeof body.detail === "string" ? body.detail : null;
  return detail ?? fallback;
}

/** Exchange a Google Identity Services ID token for a backend access token. */
export async function signInWithGoogleCredential(
  credential: string,
): Promise<GoogleAuthResponse> {
  const response = await fetch(`${API_BASE_URL}/api/v1/auth/google`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ credential }),
  });
  if (!response.ok) {
    throw new Error(await readError(response, "Google sign-in failed. Please try again."));
  }
  return response.json();
}

export async function getCurrentUser(accessToken: string): Promise<ApiUser> {
  const response = await fetch(`${API_BASE_URL}/api/v1/auth/me`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!response.ok) {
    throw new Error(await readError(response, "Could not load your profile."));
  }
  return response.json();
}
