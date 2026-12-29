type SignInErrorProps = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

const messages: Record<string, string> = {
  access_denied: "Google sign-in was cancelled. Try again when you're ready.",
  unable_to_get_user_info: "That account can't be used here. Choose your work Google account.",
  not_configured:
    "Google sign-in isn't set up yet. Add GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET to the .env file.",
};

export async function SignInError({ searchParams }: SignInErrorProps) {
  const { error } = await searchParams;
  if (typeof error !== "string") return null;

  return (
    <p
      role="alert"
      className="mt-5 rounded-lg border border-rose-500/20 bg-rose-500/10 px-3 py-2 text-sm text-danger"
    >
      {messages[error] ?? "Sign-in didn't work. Please try again."}
    </p>
  );
}
