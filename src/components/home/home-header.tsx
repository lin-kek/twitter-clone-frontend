"use client";

import { Menu } from "lucide-react";
import Logo from "../ui/logo";
import { useState } from "react";
import HomeMenu from "./home-menu";

export default function HomeHeader() {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <header className="sticky top-0 z-20 flex items-center justify-between border-b border-[var(--border)] bg-[rgba(10,15,23,0.82)] px-5 py-4 backdrop-blur-md md:px-6">
      <div className="lg:hidden">
        <Logo size={24} />
      </div>
      <div className="hidden lg:block">
        <div className="text-xl font-semibold">Home</div>
        <div className="text-sm text-[var(--muted)]">
          Fresh posts from your network
        </div>
      </div>

      <div
        onClick={() => setShowMenu(true)}
        className="cursor-pointer rounded-full border border-[var(--border)] p-3 lg:hidden"
      >
        <Menu />
      </div>

      {showMenu && <HomeMenu closeAction={() => setShowMenu(false)} />}
    </header>
  );
}
