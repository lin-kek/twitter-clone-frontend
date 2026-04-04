"use client";

import NavItem from "@/components/nav/nav-item";
import Logo from "@/components/ui/logo";
import { House, User } from "lucide-react";
import NavLogout from "./nav-logout";
import NavUserProfile from "./nav-user-profile";

export default function NavSidebar() {
  return (
    <section className="sticky top-0 hidden h-screen w-72 overflow-hidden lg:flex">
      <div className="no-scrollbar -mr-6 flex h-full w-[calc(100%+24px)] flex-col overflow-y-auto px-4 pr-10">
        <div className="mt-6 flex-1">
          <Logo size={24} />
          <nav className="mt-11">
            <NavItem href="/home" icon={House} label="Home" />
            <NavItem href="/profile" icon={User} label="Profile" />
          </nav>
        </div>
        <div className="mb-6 flex flex-col gap-3">
          <NavLogout />
          <NavUserProfile />
        </div>
      </div>
    </section>
  );
}
