"use client";

import { User } from "@/types/user";
import Link from "next/link";
import Button from "./button";
import { useState } from "react";

type Props = {
  user: User;
};

export default function RecommendationItem({ user }: Props) {
  const [following, setFollowing] = useState(false);

  function handleFollowButton() {
    setFollowing(true);
  }

  return (
    <div className="flex items-center gap-3 rounded-2xl border border-transparent px-3 py-3 transition-colors hover:border-[var(--border)] hover:bg-[rgba(255,255,255,0.02)]">
      <div className="size-12 overflow-hidden rounded-full">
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
      <div className="w-24 pl-2">
        {!following && (
          <Button label="Follow" onClick={handleFollowButton} size="sm" />
        )}
        {following && (
          <Button label="Following" size="sm" variant="secondary" />
        )}
      </div>
    </div>
  );
}
