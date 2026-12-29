import "server-only";
import { betterAuth } from "better-auth";
import { nextCookies } from "better-auth/next-js";

// There is no database yet, so Better Auth keeps the session in an encrypted
// cookie. User ids are temporary until one is added: identify people by email.
export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL,
  secret: process.env.BETTER_AUTH_SECRET,
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID ?? "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
      prompt: "select_account",
      // When set, accounts outside this Google Workspace domain are rejected.
      hd: process.env.GOOGLE_WORKSPACE_DOMAIN || undefined,
    },
  },
  // Google is only used to sign in, so don't keep its access tokens.
  account: { storeAccountCookie: false },
  onAPIError: { errorURL: "/signin" },
  plugins: [nextCookies()], // Must stay last.
});
