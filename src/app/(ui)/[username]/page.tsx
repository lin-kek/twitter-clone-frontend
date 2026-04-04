import ProfileFeed from "@/components/profile/profile-feed";
import Button from "@/components/ui/button";
import GeneralHeader from "@/components/ui/general-header";
import { user } from "@/data/user";
import { Link2 } from "lucide-react";
import Link from "next/link";

export default function Page() {
  const currentUser = true;

  return (
    <div>
      <GeneralHeader backHref="/">
        <div className="text-lg font-semibold">{user.name}</div>
        <div className="text-xs text-[var(--muted)]">{user.postCount} posts</div>
      </GeneralHeader>
      <section className="border-b border-[var(--border)]">
        <div
          className="h-40 bg-cover bg-center bg-no-repeat md:h-52"
          style={{ backgroundImage: "url(" + user.cover + ")" }}
        />

        <div className="-mt-14 flex items-end justify-between px-5 md:px-6">
          <img
            src={user.avatar}
            alt={user.name}
            className="size-24 rounded-full border-4 border-[#0c1119] object-cover shadow-[0_10px_35px_rgba(0,0,0,0.35)] md:size-28"
          />
          <div className="w-32">
            {currentUser && (
              <Link href={`/${user.username}/edit`}>
                <Button label="Edit Profile" size="md" variant="secondary" />
              </Link>
            )}
            {!currentUser && <Button label="Follow" size="md" />}
          </div>
        </div>
        <div className="mt-4 px-5 md:px-6">
          <div className="text-2xl font-semibold">{user.name}</div>
          <div className="text-[var(--muted)]">@{user.username}</div>
          <div className="py-5 text-[16px] leading-7 text-[var(--muted-soft)]">
            {user.bio}
          </div>
          {user.link && (
            <div className="flex items-center gap-2 text-[var(--muted)]">
              <Link2 className="size-5" />
              <Link
                href={user.link}
                target="_blank"
                className="truncate text-[var(--accent)] hover:underline"
              >
                {user.link}
              </Link>
            </div>
          )}

          <div className="my-5 flex gap-6">
            <div className="text-base text-[var(--muted)]">
              <span className="font-semibold text-[var(--text)]">
                {user.followingCount}
              </span>{" "}
              Following
            </div>
            <div className="text-base text-[var(--muted)]">
              <span className="font-semibold text-[var(--text)]">
                {user.followerCount}
              </span>{" "}
              Followers
            </div>
          </div>
        </div>
      </section>
      <ProfileFeed />
    </div>
  );
}
