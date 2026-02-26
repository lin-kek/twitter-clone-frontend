"use client";

import NavItem from "@/components/nav/nav-item";
import Logo from "@/components/ui/logo";
import { House, User } from "lucide-react";
import NavLogout from "./nav-logout";
import NavUserProfile from "./nav-user-profile";

export default function NavSidebar() {
  return (
    <section className="hidden lg:flex flex-col sticky top-0 h-screen w-72 px-3 border-r-2 border-gray-900">
      <div className="flex-1 mt-6">
        <Logo size={24} />
        <nav className="mt-11">
          <NavItem href="/home" icon={House} label="Home" />
          <NavItem href="/profile" icon={User} label="Profile" />
        </nav>
      </div>
      <div className="mb-6 flex flex-col gap-4">
        <NavLogout />
        <NavUserProfile />
      </div>
    </section>
  );
}
