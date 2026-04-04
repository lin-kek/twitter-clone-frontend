"use client";

import NavItem from "@/components/nav/nav-item";
import Logo from "@/components/ui/logo";
import { House, User } from "lucide-react";
import NavLogout from "./nav-logout";
import NavUserProfile from "./nav-user-profile";

export default function NavSidebar() {
  return (
    <section className="sticky top-0 hidden h-screen w-72 flex-col border-r border-[var(--border)] px-4 lg:flex">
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
    </section>
  );
}
