import { user } from "@/data/user";
import Link from "next/link";

export default function NavUserProfile() {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--panel)] px-3 py-3">
      <div className="size-11 overflow-hidden rounded-full">
        <Link href={`/${user.username}`}>
          <img src={user.avatar} alt={user.name} className="size-full" />
        </Link>
      </div>
      <div className="flex-1 overflow-hidden">
        <Link href={`/${user.username}`} className="block truncate font-medium">
          {user.name}
        </Link>
        <div className="truncate text-sm text-[var(--muted)]">
          @{user.username}
        </div>
      </div>
    </div>
  );
}
