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
        <div className="font-bold text-lg">{user.name}</div>
        <div className="text-xs text-gray-500">{user.postCount}</div>
      </GeneralHeader>
      <section className="border-b-2 border-gray-900">
        <div
          className="bg-gray-500 h-28 bg-no-repeat bg-cover bg-center"
          style={{ backgroundImage: "url(" + user.cover + ")" }}
        ></div>

        <div className="-mt-12 flex justify-between items-end px-6">
          <img
            src={user.avatar}
            alt={user.name}
            className="size-24 rounded-full"
          />
          <div className="w-32">
            {currentUser && (
              <Link href={`/${user.username}/edit`}>
                <Button label="Edit Profile" size="md" />
              </Link>
            )}
            {!currentUser && <Button label="Follow" size="md" />}
          </div>
        </div>
        <div className="px-6 mt-4">
          <div className="text-xl font-bold">{user.name}</div>
          <div className="text-gray-500">@{user.username}</div>
          <div className="py-5 text-lg text-gray-500">{user.bio}</div>
          {user.link && (
            <div className="flex gap-2 items-center">
              <Link2 className="size-5" />
              <Link href={user.link} target="_blank" className="text-blue-300">
                {user.link}
              </Link>
            </div>
          )}

          <div className="my-5 flex gap-6">
            <div className="text-xl text-gray-500">
              <span className="text-white">99</span> Following
            </div>
            <div className="text-xl text-gray-500">
              <span className="text-white">99</span> Followers
            </div>
          </div>
        </div>
      </section>
      <ProfileFeed />
    </div>
  );
}
