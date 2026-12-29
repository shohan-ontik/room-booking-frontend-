import { signOut } from "@/lib/authActions";
import { getCurrentUser } from "@/lib/session";
import { dangerButton } from "@/lib/ui";

export async function UserMenu() {
  const user = await getCurrentUser();
  if (!user) return null;

  return (
    <div className="flex min-w-0 items-center gap-2">
      <span
        aria-hidden
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-sm font-medium text-white"
      >
        {user.name.charAt(0).toUpperCase()}
      </span>
      <span className="truncate text-sm text-body max-sm:sr-only" title={user.email}>
        {user.name}
      </span>
      <form action={signOut}>
        <button type="submit" className={`${dangerButton} whitespace-nowrap`}>
          Sign out
        </button>
      </form>
    </div>
  );
}
