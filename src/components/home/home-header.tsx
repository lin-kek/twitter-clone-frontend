"use client";

import { Menu } from "lucide-react";
import Logo from "../ui/logo";
import { useState } from "react";
import HomeMenu from "./home-menu";

export default function HomeHeader() {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <header className="flex justify-between p-6 border-b-2 border-gray-900">
      <div className="lg:hidden">
        <Logo size={24} />
      </div>
      <div className="hidden lg:block text-2xl">Home page</div>

      <div
        onClick={() => setShowMenu(true)}
        className="cursor-pointer lg:hidden"
      >
        <Menu />
      </div>

      {showMenu && <HomeMenu closeAction={() => setShowMenu(false)} />}
    </header>
  );
}
